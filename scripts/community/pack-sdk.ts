import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { writeBrowserSize } from '../browser-size'
import { compactEsm } from '../vite/compact-esm'
import { publishNames, sdkLicense } from '../release/shared'
import { communityBanner } from '../license-banner'

// 公共声明随入口移动，只有共享声明留在 types 下。声明间的相对引用也要同步更新。
function flatPath(path: string) {
  return path.startsWith('types/shared/')
    ? path.replace('types/shared/', 'types/')
    : path.replace(/^types\//, '')
}

export async function packSdk(source: string, tarball: string) {
  const pkg = JSON.parse(await readFile(join(source, 'package.json'), 'utf8'))
  assert.equal(pkg.formMakingEdition, 'community')
  assert.equal(pkg.license, sdkLicense)
  const banner = communityBanner(
    pkg.name,
    pkg.version,
    await readFile(join(source, 'LICENSE'), 'utf8'),
  )
  pkg.repository = {
    type: 'git',
    url: 'git+https://github.com/GavinZhuLei/vue-form-making.git',
    directory: 'packages/' + pkg.name.split('/')[1],
  }
  delete pkg.private
  pkg.exports = pkg.publishConfig.exports
  delete pkg.publishConfig.exports
  delete pkg.devDependencies
  delete pkg.scripts
  delete pkg.files

  for (const id of Object.keys(pkg.dependencies ?? {})) {
    if (!id.startsWith('@form-making/')) continue
    const name = publishNames.find((item) => id === '@form-making/' + item)
    assert(name, '核心包不能依赖字段库：' + id)
    pkg.dependencies[id] = JSON.parse(
      await readFile(join(source, '..', name, 'package.json'), 'utf8'),
    ).version
  }

  // npm 在待打包目录中执行，缓存必须使用绝对路径，避免日志被一起打包。
  const stage = await mkdtemp(resolve(dirname(tarball), '.pack-'))
  const target = join(stage, 'package')
  const dist = join(source, 'dist')

  try {
    await mkdir(target)
    for (const file of ['LICENSE', 'README.md', 'README.zh-CN.md', 'THIRD_PARTY_NOTICES.md']) {
      if (existsSync(join(source, file))) await cp(join(source, file), join(target, file))
    }

    for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue
      const input = join(entry.parentPath, entry.name)
      const file = relative(dist, input).split(sep).join('/')
      const output = join(target, flatPath(file))
      await mkdir(dirname(output), { recursive: true })
      assert(!existsSync(output), '重复的交付文件：' + file)
      if (!/\.(?:js|cjs|css|d\.ts)$/.test(file)) {
        await cp(input, output)
        continue
      }

      let code = await readFile(input, 'utf8')
      if (file.endsWith('.d.ts'))
        code = code.replace(/(['"](?:\.\.\/|\.\/))shared\/(?=[\w-]{8}\.js['"])/g, '$1types/')
      else if (file.endsWith('.js') && !file.startsWith('browser/')) code = compactEsm(code, file)

      // 压缩完成后再写入许可头，内部哈希文件保持原有内容。
      if (!/^(?:chunks|styles|assets|types)\//.test(flatPath(file))) code = banner + code
      await writeFile(output, code)
    }

    const json = JSON.stringify(
      pkg,
      (_, value) =>
        typeof value === 'string' && value.startsWith('./dist/')
          ? './' + flatPath(value.slice(7))
          : value,
      2,
    )
    await writeFile(join(target, 'package.json'), json + '\n')

    if (pkg.jsdelivr) await writeBrowserSize(join(target, JSON.parse(json).jsdelivr))

    const [result] = JSON.parse(
      execFileSync('npm', ['pack', '--offline', '--ignore-scripts', '--json'], {
        cwd: target,
        encoding: 'utf8',
        env: { ...process.env, npm_config_cache: join(stage, 'cache') },
        maxBuffer: 8 * 1024 * 1024,
      }),
    )
    await cp(join(target, result.filename), tarball)
  } finally {
    await rm(stage, { recursive: true, force: true })
  }
}
