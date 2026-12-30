import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { appendFileSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const registry = 'https://registry.npmjs.org/'

interface Package {
  name: string
  version: string
  file: string
  core: boolean
}

interface Metadata {
  versions: Record<string, { dist: { integrity: string } }>
  'dist-tags': Record<string, string>
}

function parse(version: string) {
  const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-beta\.(0|[1-9]\d*))?$/.exec(version)
  assert(match, '不支持的版本号 ' + version)

  return { tag: match[4] ? 'beta' : 'latest', parts: match.slice(1, match[4] ? 5 : 4).map(Number) }
}

function newer(version: string, current?: string) {
  if (!current) return true

  // 同一主、次、修订版本下，正式版排在所有 beta 之后。
  const next = parse(version).parts
  const previous = parse(current).parts
  for (let i = 0; i < 4; i++) {
    const a = next[i] ?? Infinity
    const b = previous[i] ?? Infinity
    if (a !== b) return a > b
  }

  return false
}

export function pending(version: string, data: Metadata) {
  const { tag } = parse(version)
  if (Object.hasOwn(data.versions, version)) return false

  return newer(version, data['dist-tags'][tag])
}

function needsLatest(version: string, data: Metadata) {
  const tags = data['dist-tags']

  return parse(version).tag === 'beta' && tags.beta === version && newer(version, tags.latest)
}

async function metadata(name: string): Promise<Metadata> {
  const response = await fetch(registry + name.replace('/', '%2F'), {
    signal: AbortSignal.timeout(30000),
    headers: { 'Cache-Control': 'no-cache' },
  })
  if (response.status === 404) return { versions: {}, 'dist-tags': {} }
  assert(response.ok, name + ' 查询失败 ' + response.status)

  const data = (await response.json()) as Metadata
  assert(data.versions && data['dist-tags'], name + ' 缺少 npm 元数据')

  return data
}

function integrityOf(file: string) {
  return 'sha512-' + createHash('sha512').update(readFileSync(file)).digest('base64')
}

function packages(preflight: boolean): Package[] {
  const names: string[] = JSON.parse(readFileSync('scripts/npm-packages.json', 'utf8'))
  // 社区根工程直接依赖的工作区包即为随仓库提供安装包的核心 SDK。
  const { devDependencies } = JSON.parse(readFileSync('package.json', 'utf8'))
  assert.equal(new Set(names).size, names.length)

  return names.map((id) => {
    const { name, version } = JSON.parse(readFileSync('packages/' + id + '/package.json', 'utf8'))
    assert.equal(name, '@form-making/' + id)
    parse(version)

    const core = devDependencies[name] === 'workspace:*'
    const directory = preflight && core ? 'npm/' : 'dist/npm/'

    return { name, version, core, file: directory + id + '.tgz' }
  })
}

function versionsChanged(batch: Package[]) {
  const before = process.env.BEFORE
  assert(before && /^[0-9a-f]{40}$/.test(before), '缺少有效的推送前提交')
  if (/^0+$/.test(before)) return false

  // 比较整次推送的两个端点，忽略仅修改依赖或描述的提交。
  const files = batch.map(({ name }) => 'packages/' + name.split('/')[1] + '/package.json')
  const diff = execFileSync(
    'git',
    ['diff', '--name-only', '--diff-filter=M', before, 'HEAD', '--', ...files],
    {
      encoding: 'utf8',
    },
  )
  const modified = new Set(diff.split('\n'))

  const changed = batch.some(({ name, version }, index) => {
    const path = files[index]!
    if (!modified.has(path)) return false

    const previous = JSON.parse(
      execFileSync('git', ['show', before + ':' + path], { encoding: 'utf8' }),
    )
    if (previous.version === version) return false

    console.log(name, previous.version, '→', version)

    return true
  })
  if (!changed) console.log('未检测到包版本变化，跳过 npm 发布')

  return changed
}

export function verify(batch: Package[]) {
  assert.deepEqual(
    readdirSync('dist/npm')
      .map((file) => 'dist/npm/' + file)
      .sort(),
    batch.map((pkg) => pkg.file).sort(),
  )
  for (const { name, version, file } of batch) {
    const files = execFileSync('tar', ['-tzf', file], { encoding: 'utf8' }).trim().split('\n')
    const text = execFileSync('tar', ['-xOzf', file, 'package/package.json'], { encoding: 'utf8' })
    const pkg = JSON.parse(text)
    assert.equal(pkg.name, name)
    assert.equal(pkg.version, version)
    assert.equal(pkg.formMakingEdition, 'community')
    assert.equal(pkg.license, 'Apache-2.0')
    assert(!pkg.private && !pkg.scripts)
    assert.equal(pkg.publishConfig.registry, registry)
    assert.equal(pkg.repository.url, 'git+https://github.com/GavinZhuLei/vue-form-making.git')
    assert.doesNotMatch(text, /workspace:|form-making-source/)
    for (const path of files) {
      assert(path.startsWith('package/'), name + ' 非法路径 ' + path)
      assert.doesNotMatch(
        path,
        /(?:^|\/)\.\.\/|^package\/(?:src|dist)\/|\.(?:vue|map|tsbuildinfo|log)$|(?<!\.d)\.ts$/,
        name + ' 禁止发布 ' + path,
      )
    }

    for (const path of ['LICENSE', 'index.js', 'index.cjs', 'index.d.ts']) {
      assert(files.includes('package/' + path), name + ' 缺少 ' + path)
    }
    const entry = pkg.exports['.']
    assert.equal(entry.import, './index.js')
    assert.equal(entry.require, './index.cjs')
    assert.equal(entry.types, './index.d.ts')
    if (name === '@form-making/renderer' || name === '@form-making/designer') {
      const browser = pkg.exports['./browser'].default
      assert.equal(browser, pkg.jsdelivr)
      assert.equal(browser, pkg.unpkg)
      assert(files.includes('package/' + browser.slice(2)), name + ' 缺少浏览器入口')
    }

    for (const [id, range] of Object.entries(pkg.dependencies ?? {})) {
      if (id.startsWith('@form-making/')) {
        assert.equal(
          range,
          batch.find((item) => item.name === id)?.version,
          name + ' 依赖版本不符 ' + id,
        )
      }
    }
  }
}

export async function plan(batch: Package[], confirm = false) {
  const uploads: (Package & { first: boolean })[] = []
  const promotions: (Package & { first: boolean })[] = []
  for (const pkg of batch) {
    const data = await metadata(pkg.name)
    if (pending(pkg.version, data)) {
      console.log('待发布', pkg.name, pkg.version)
      uploads.push({ ...pkg, first: !Object.keys(data.versions).length })
    } else {
      assert(Object.hasOwn(data.versions, pkg.version), pkg.name + ' 不允许回退 npm 标签')
      const promote = needsLatest(pkg.version, data)
      if (confirm) {
        const channel = parse(pkg.version).tag
        assert.equal(
          data['dist-tags'][channel],
          pkg.version,
          pkg.name + ' ' + channel + ' 标签已变化，停止本批发布',
        )
      }
      // 构建前只有核心包可供比对，构建后所有已发布版本都必须与本批安装包一致。
      if (pkg.core || confirm) {
        assert.equal(
          data.versions[pkg.version]?.dist?.integrity,
          integrityOf(pkg.file),
          `${pkg.name}@${pkg.version} 已存在，但安装包摘要不一致，请递增版本后重新构建`,
        )
      }
      if (promote) {
        const first = !data['dist-tags'].latest && Object.keys(data.versions).length === 1
        promotions.push({ ...pkg, first })
        console.log('待更新 latest', pkg.name, pkg.version)
      } else {
        console.log('跳过已发布版本', pkg.name, pkg.version)
      }
    }
  }

  return { uploads, promotions }
}

function npmEnvironment(first: boolean) {
  const env = { ...process.env }
  // 仅首发包及其首次标签设置使用临时授权。
  if (first && env.NPM_BOOTSTRAP_TOKEN) {
    assert(env.RUNNER_TEMP)
    env.NPM_CONFIG_USERCONFIG = resolve(env.RUNNER_TEMP, 'bootstrap.npmrc')
    writeFileSync(
      env.NPM_CONFIG_USERCONFIG,
      '//registry.npmjs.org/:_authToken=${NPM_BOOTSTRAP_TOKEN}\n',
      { mode: 0o600 },
    )
    delete env.ACTIONS_ID_TOKEN_REQUEST_URL
    delete env.ACTIONS_ID_TOKEN_REQUEST_TOKEN
  } else {
    delete env.NPM_BOOTSTRAP_TOKEN
  }

  return env
}

async function waitForTag(pkg: Package, tag: string) {
  const { name, version, file } = pkg
  const integrity = integrityOf(file)
  // npm 接受上传后仍可能处理数分钟，版本与标签也可能分别同步。
  const deadline = Date.now() + 300_000
  let observed: string
  while (true) {
    const data = await metadata(name)
    const remote = data.versions[version]
    if (remote) {
      assert.equal(remote.dist.integrity, integrity, name + ' npm 摘要不一致')
      if (data['dist-tags'][tag] === version) return
    }
    observed = `版本${remote ? '已可见' : '尚不可见'}，${tag}=${data['dist-tags'][tag] ?? '未设置'}`
    const remaining = deadline - Date.now()
    if (remaining <= 0) break

    console.log(`${name}@${version} 等待 npm 同步：${observed}`)
    await delay(Math.min(5000, remaining))
  }

  throw new Error(
    `${name}@${version} npm 已接受变更，但等待 5 分钟后仍未确认版本或标签：${observed}；请核对摘要和标签后重跑工作流续发`,
  )
}

async function publish(pkg: Package & { first: boolean }) {
  const { file, version, first } = pkg
  const { tag } = parse(version)
  execFileSync(
    'npm',
    [
      'publish',
      file,
      '--access',
      'public',
      '--tag',
      tag,
      '--registry',
      registry,
      '--ignore-scripts',
    ],
    { stdio: 'inherit', env: npmEnvironment(first) },
  )

  await waitForTag(pkg, tag)
}

// 先完成整批上传与回读，再逐包移动标签。重跑只处理尚未完成的部分。
export async function releaseBatch(batch: Package[]) {
  const { uploads } = await plan(batch, true)
  const firstUploads = new Set<string>()
  for (const pkg of uploads) {
    // 等待前序包回读期间，其他发布流程可能已更新当前包的版本或标签。
    const {
      uploads: [current],
    } = await plan([pkg], true)
    if (!current) continue

    await publish(current)
    if (current.first) firstUploads.add(current.name)
  }

  const ready = await plan(batch, true)
  assert(!ready.uploads.length, '仍有版本未在 npm 可见，停止更新 latest')

  for (const pkg of ready.promotions) {
    const data = await metadata(pkg.name)
    assert(needsLatest(pkg.version, data), pkg.name + ' 标签已变化，请重新预检')
    const first = pkg.first || firstUploads.has(pkg.name)
    const spec = pkg.name + '@' + pkg.version
    execFileSync('npm', ['dist-tag', 'add', spec, 'latest', '--registry', registry], {
      stdio: 'inherit',
      env: npmEnvironment(first),
    })
    await waitForTag(pkg, 'latest')
    console.log('已更新 latest', spec)
  }
}

async function needsPublish(batch: Package[]) {
  const { uploads, promotions } = await plan(batch)
  const changed = uploads.length + promotions.length > 0
  console.log(changed ? '需要发布或更新 latest' : '版本及标签未变化')

  return changed
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2]
  const batch = packages(mode === 'plan' || mode === 'versions')
  if (mode === 'versions' || mode === 'plan') {
    const changed = mode === 'versions' ? versionsChanged(batch) : await needsPublish(batch)

    if (process.env.GITHUB_OUTPUT)
      appendFileSync(process.env.GITHUB_OUTPUT, 'changed=' + changed + '\n')
  } else {
    assert(mode === 'verify' || mode === 'publish')
    verify(batch)
    console.log(
      '安装包校验通过',
      batch.map((pkg) => pkg.name),
    )
    if (mode === 'publish') {
      assert.equal(process.env.GITHUB_REF, 'refs/heads/v4')
      assert.equal(process.env.GITHUB_REPOSITORY?.toLowerCase(), 'gavinzhulei/vue-form-making')
      await releaseBatch(batch)
    }
  }
}
