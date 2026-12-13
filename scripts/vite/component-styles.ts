import { createHash } from 'node:crypto'
import { existsSync, readdirSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile, optimize } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'
import MagicString from 'magic-string'
import postcss from 'postcss'
import ts from 'typescript'
import type { Plugin, ResolvedConfig } from 'vite'

const repository = fileURLToPath(new URL('../../', import.meta.url))
const defaultUiSource = resolve(repository, 'packages/ui/src')
const prefix = '/__form_making_styles__/'
const baseId = `${prefix}base.css`
const utilitiesId = `${prefix}utilities.css`
const packages = readdirSync(resolve(repository, 'packages')).map((name) =>
  resolve(repository, `packages/${name}/src`),
)

async function uiCandidateFiles(
  directory: string,
): Promise<{ content: string; extension: string }[]> {
  const files = await readdir(directory, { withFileTypes: true })

  return (
    await Promise.all(
      files.map(async (file): Promise<{ content: string; extension: string }[]> => {
        const path = resolve(directory, file.name)
        if (file.isDirectory()) return uiCandidateFiles(path)

        return /\.(vue|ts)$/.test(file.name)
          ? [
              {
                content: await readFile(path, 'utf8'),
                extension: file.name.endsWith('.vue') ? 'vue' : 'ts',
              },
            ]
          : []
      }),
    )
  ).flat()
}

/** 从唯一的主题源派生产物，不在其他包复制主题声明。 */
async function themeParts(uiSource: string, published = false) {
  const themeFile = resolve(uiSource, published ? 'tailwind.css' : 'style.css')
  const files = new Set([themeFile])
  const root = postcss.parse(await readFile(themeFile, 'utf8'))
  const metadata = postcss.root()
  const components = postcss.root()
  let base: postcss.Root

  if (published) {
    // 社区版只读取 npm 公开的主题元数据与基础规则，不需要 UI 源码。
    metadata.append(root.nodes.map((node) => node.clone()))
    const baseFile = resolve(uiSource, 'base.css')
    files.add(baseFile)
    base = postcss.parse(await readFile(baseFile, 'utf8'))
  } else {
    root.walkAtRules('import', (rule) => {
      if (rule.params.includes('tailwindcss')) {
        metadata.append("@import 'tailwindcss/theme.css';")
        rule.params = "'tailwindcss' source(none) theme(static)"
      } else if (rule.params.includes('tw-animate-css')) {
        metadata.append(rule.clone())
      } else if (rule.params.includes('./sonner/style.css')) {
        rule.remove()
      }
    })

    root.walkAtRules((rule) => {
      if (rule.name === 'theme' || rule.name === 'custom-variant') metadata.append(rule.clone())
      // 独立组件 CSS 也会直接引用语义变量，不能按当前候选类裁掉这些公共 token。
      if (rule.name === 'theme' && !rule.params.includes('static')) rule.params += ' static'
      if (rule.name === 'layer' && rule.params === 'components') {
        const owned = rule.clone()
        owned.removeAll()
        rule.walkRules((child) => {
          if (!/\.fm-(?:rich-text-|form-item)/.test(child.selector)) return
          owned.append(child.clone())
          child.remove()
        })
        if (owned.nodes?.length) components.append(owned)
        if (!rule.nodes?.some((child) => child.type !== 'comment')) rule.remove()
      }
    })

    const compiler = await compile(root.toString(), {
      base: uiSource,

      onDependency: (file) => {
        files.add(file)
      },
    })
    base = postcss.parse(
      compiler.build(new Scanner({}).scanFiles(await uiCandidateFiles(uiSource))),
    )

    // 公共层仅保留主题、reset、动画与 Tailwind 属性基础设施，不携带组件工具类。
    base.walkAtRules('layer', (rule) => {
      if (rule.params === 'utilities') rule.remove()
    })
  }

  const properties = new Set<string>()
  const defaults = new Map<string, string>()
  const keyframes = new Map<string, string>()

  base.walkAtRules('property', (rule) => {
    properties.add(rule.params)
  })
  base.walkAtRules('keyframes', (rule) => {
    keyframes.set(rule.params, rule.toString())
  })
  base.walkAtRules('layer', (rule) => {
    if (rule.params === 'properties')
      rule.walkDecls((decl) => {
        defaults.set(decl.prop, decl.value)
      })
  })

  return {
    base: optimize(base.toString(), { file: themeFile }).code,
    metadata: metadata.toString(),
    components,
    properties,
    defaults,
    keyframes,
    files,
  }
}

/** 仅递归本地 TS 依赖，Vue 子组件会独立生成自己的 CSS。 */
async function sourceGraph(file: string, roots: string[], sources = new Map<string, string>()) {
  if (sources.has(file)) return sources

  const source = await readFile(file, 'utf8')
  sources.set(file, source)

  const scriptSource = file.endsWith('.vue')
    ? [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
        .map((match) => match[1])
        .join('\n')
    : source
  const script = ts.createSourceFile(file, scriptSource, ts.ScriptTarget.Latest, true)
  const imports = new Set<string>()

  for (const node of script.statements) {
    if (
      (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) ||
      !node.moduleSpecifier ||
      !ts.isStringLiteral(node.moduleSpecifier)
    )
      continue
    if (ts.isImportDeclaration(node) && node.importClause?.isTypeOnly) continue
    if (ts.isExportDeclaration(node) && node.isTypeOnly) continue
    if (node.moduleSpecifier.text.startsWith('.')) imports.add(node.moduleSpecifier.text)
  }

  for (const imported of imports) {
    if (imported.endsWith('.vue') || imported.endsWith('.css')) continue

    const path = resolve(dirname(file), imported.replace(/\.js$/, ''))

    for (const candidate of [
      path.endsWith('.ts') ? path : `${path}.ts`,
      resolve(path, 'index.ts'),
    ]) {
      if (!roots.some((root) => candidate.startsWith(`${root}/`))) continue

      try {
        await sourceGraph(candidate, roots, sources)
        break
      } catch (error) {
        if (
          (error as NodeJS.ErrnoException).code !== 'ENOENT' &&
          (error as NodeJS.ErrnoException).code !== 'EISDIR'
        )
          throw error
      }
    }
  }

  return sources
}

/** 库构建和工作区源码开发共用同一条样式生成链路。 */
export function componentStyles(
  options: { sourceRoots?: string[]; uiSource?: string; publishedUi?: boolean } = {},
): Plugin[] {
  const published = options.publishedUi ?? false
  const uiSource =
    options.uiSource ??
    (published
      ? dirname(
          createRequire(resolve(repository, 'package.json')).resolve(
            '@form-making/ui/tailwind.css',
          ),
        )
      : defaultUiSource)
  const themeFile = resolve(uiSource, published ? 'tailwind.css' : 'style.css')

  // 包重命名后可能只留下 dist 或依赖缓存，不应把缺少源码的目录交给扫描器。
  const roots = (options.sourceRoots ?? packages).filter((root) => existsSync(root))

  let config: ResolvedConfig
  let parts: ReturnType<typeof themeParts> | undefined
  const owners = new Map<string, string>()
  const scopedImports = new Map<string, string[]>()
  const dependencies = new Map<string, Set<string>>()
  const cache = new Map<string, Promise<{ css: string; files: Set<string> }>>()

  const getParts = () => (parts ??= themeParts(uiSource, published))

  const changesBaseCandidates = (file: string) =>
    !published && file.startsWith(`${uiSource}/`) && /\.(vue|ts)$/.test(file)

  // 开发态工具类由 utilities 统一提供，只有这些来源还需要独立的组件样式。
  // 导入与生成共用此判定，避免为普通组件创建只有层顺序声明的空样式表。
  function ownerStyleSources(owner: string) {
    const relative = owner.startsWith(`${uiSource}/`) ? owner.slice(uiSource.length + 1) : ''
    const component =
      relative === 'rich-text-editor/RichTextEditorRoot.vue'
        ? 'rich-text'
        : relative.startsWith('form-item/')
          ? 'form-item'
          : undefined
    const cssFile =
      relative === 'sonner/index.vue'
        ? resolve(uiSource, 'sonner/style.css')
        : owner === resolve(repository, 'packages/designer/src/index.vue')
          ? resolve(dirname(owner), 'style.css')
          : undefined

    return { component, cssFile }
  }

  const utilitySource = () =>
    `@layer theme, base, components, utilities;\n@reference ${JSON.stringify(themeFile)};\n@import 'tailwindcss/utilities.css' layer(utilities) source(none);\n`

  async function buildCss(css: string, candidates: string[] = []) {
    const key = createHash('sha256').update(css).update(candidates.join('\n')).digest('hex')
    let result = cache.get(key)

    if (!result) {
      result = (async () => {
        const files = new Set<string>()
        const compiler = await compile(css, {
          base: uiSource,

          onDependency: (file) => {
            files.add(file)
          },
        })

        const output = postcss.parse(compiler.build(candidates))
        const shared = await getParts()

        // 注册与默认值集中加载，避免每个组件重复数千字节的 Tailwind 基础设施。
        output.walkAtRules('property', (rule) => {
          if (shared.properties.has(rule.params)) rule.remove()
        })
        output.walkAtRules('keyframes', (rule) => {
          if (shared.keyframes.get(rule.params) === rule.toString()) rule.remove()
        })
        output.walkAtRules('layer', (layer) => {
          if (layer.params !== 'properties') return
          layer.walkDecls((decl) => {
            if (shared.defaults.get(decl.prop) === decl.value) decl.remove()
          })
          layer.walkRules((rule) => {
            if (!rule.nodes?.length) rule.remove()
          })
          layer.walkAtRules((rule) => {
            if (!rule.nodes?.length) rule.remove()
          })
          if (!layer.nodes?.length) layer.remove()
        })

        return { css: optimize(output.toString(), { file: themeFile, minify: false }).code, files }
      })()

      cache.set(key, result)
    }

    return result
  }

  return [
    {
      name: 'form-making-component-style-resolver',
      enforce: 'pre',

      resolveId(id) {
        if (id.startsWith(prefix)) return id
        if (id === '@form-making/ui/base.css' && !published && !config.build.lib) return baseId
      },

      transform(code, id) {
        if (!/\.css(?:\?|$)/.test(id)) return

        const output = new MagicString(code)
        const pattern = /@reference\s+(['"])@form-making\/ui\/tailwind\.css\1/g
        let changed = false

        // Tailwind 的 CSS 解析器不读取 Vite 的自定义导出条件；源码模式下显式引用唯一主题源。
        for (const match of code.matchAll(pattern)) {
          output.overwrite(
            match.index!,
            match.index! + match[0].length,
            `@reference ${JSON.stringify(themeFile)}`,
          )
          changed = true
        }

        if (changed) {
          this.addWatchFile(themeFile)

          return { code: output.toString(), map: output.generateMap({ hires: true }) }
        }
      },
    },
    {
      name: 'form-making-component-styles',
      enforce: 'post',

      configResolved(resolved) {
        config = resolved
      },

      config(_, environment) {
        if (environment.command !== 'build') return

        return { build: { cssCodeSplit: true } }
      },

      configureServer(server) {
        // 新增和删除文件不会进入 handleHotUpdate，也要刷新共享工具类候选。
        const refreshUtilities = async (file: string) => {
          if (!/\.(vue|ts)$/.test(file) || !roots.some((root) => file.startsWith(`${root}/`)))
            return

          const baseChanged = changesBaseCandidates(file)
          if (baseChanged) parts = undefined
          cache.clear()

          // 基础层包含按 UI 候选生成的关键帧，必须和引用它们的工具类一起刷新。
          for (const id of baseChanged ? [baseId, utilitiesId] : [utilitiesId]) {
            const module = server.moduleGraph.getModuleById(id)
            if (module) {
              server.moduleGraph.invalidateModule(module)
              await server.reloadModule(module)
            }
          }
        }

        server.watcher.on('add', refreshUtilities)
        server.watcher.on('unlink', refreshUtilities)
        server.httpServer?.once('close', () => {
          server.watcher.off('add', refreshUtilities)
          server.watcher.off('unlink', refreshUtilities)
        })
      },

      buildStart() {
        // 每轮持续构建重新读取主题与 CSS 导入，避免跨构建保留旧产物。
        parts = undefined
        cache.clear()
      },

      watchChange() {
        parts = undefined
        cache.clear()
      },

      shouldTransformCachedModule({ id }) {
        if (id.startsWith(prefix)) return true
      },

      async load(id) {
        if (!id.startsWith(prefix)) return

        this.addWatchFile(themeFile)

        const theme = await getParts()

        if (id === baseId) {
          for (const file of theme.files) this.addWatchFile(file)
          dependencies.set(id, new Set(theme.files))

          return theme.base
        }

        if (id === utilitiesId) {
          // 开发态共用一份按 Tailwind 顺序生成的工具类，避免每个组件重复注入相同选择器。
          // 发布构建仍按组件生成，保持按需加载与样式裁剪边界。
          const sources = (await Promise.all(roots.map((root) => uiCandidateFiles(root)))).flat()
          const candidates = new Scanner({}).scanFiles(sources)
          const result = await buildCss(utilitySource(), candidates)
          for (const file of [...theme.files, ...result.files]) this.addWatchFile(file)

          return result.css
        }

        const owner = owners.get(id)
        if (!owner) throw new Error(`样式模块缺少来源：${id}`)

        const sources =
          config.command === 'serve' ? new Map<string, string>() : await sourceGraph(owner, roots)
        for (const file of sources.keys()) this.addWatchFile(file)
        dependencies.set(id, new Set(sources.keys()))

        const scanner = new Scanner({})
        const candidates = scanner.scanFiles(
          [...sources].map(([file, content]) => ({
            content,
            extension: file.endsWith('.vue') ? 'vue' : 'ts',
          })),
        )

        // 始终放在 utilities 层，保持现有主题、组件规则与应用覆盖的层级关系。
        let css =
          config.command === 'serve'
            ? `@layer theme, base, components, utilities;\n@reference ${JSON.stringify(themeFile)};\n`
            : utilitySource()
        const { component, cssFile } = ownerStyleSources(owner)
        const owned = theme.components.clone()
        owned.walkRules((rule) => {
          const isRichText = rule.selector.includes('.fm-rich-text-')
          if (
            !(component === 'rich-text' && isRichText) &&
            !(component === 'form-item' && !isRichText)
          )
            rule.remove()
        })
        css += owned.toString()
        if (cssFile) {
          this.addWatchFile(cssFile)
          dependencies.get(id)!.add(cssFile)
          css += `\n@import ${JSON.stringify(cssFile)};`
        }

        const result = await buildCss(css, candidates)
        for (const file of [...theme.files, ...result.files]) {
          this.addWatchFile(file)
          dependencies.get(id)!.add(file)
        }

        return result.css
      },

      transform(code, id) {
        const file = id.split('?')[0]!
        if (file.startsWith(`${uiSource}/provider/`)) return
        if (!file.endsWith('.vue') || !roots.some((root) => file.startsWith(`${root}/`))) return
        if (id.includes('?') && !id.includes('type=script')) return

        if (!id.includes('?') && code.includes('?vue&type=script')) {
          if (!config.build.lib) return

          // Vue 将脚本与样式放在外层转导出模块；把 scoped CSS 关联到有实现的脚本，
          // 防止 Rollup 将它提升到包主入口，导致未使用的组件也带入样式。
          const imports: string[] = []
          const output = new MagicString(code)
          const pattern = /import\s+["']([^"']+\?vue&type=style[^"']*)["'];?/g

          for (const match of code.matchAll(pattern)) {
            imports.push(match[1]!)
            output.remove(match.index!, match.index! + match[0].length)
          }

          scopedImports.set(file, imports)

          return { code: output.toString(), map: output.generateMap({ hires: true }) }
        }

        const key = createHash('sha256')
          .update(file.slice(repository.length))
          .digest('hex')
          .slice(0, 16)
        const cssId = `${prefix}${key}.css`
        const { component, cssFile } = ownerStyleSources(file)
        const needsOwnerStyle = config.command !== 'serve' || component || cssFile
        if (needsOwnerStyle) owners.set(cssId, file)

        const output = new MagicString(code)
        output.prepend(
          (scopedImports.get(file) ?? [])
            .map((style) => `import ${JSON.stringify(style)};\n`)
            .join(''),
        )
        output.prepend(
          `import '@form-making/ui/base.css';\n${config.command === 'serve' ? `import ${JSON.stringify(utilitiesId)};\n` : ''}${needsOwnerStyle ? `import ${JSON.stringify(cssId)};\n` : ''}`,
        )

        return {
          code: output.toString(),
          map: output.generateMap({ hires: true }),
          moduleSideEffects: true,
        }
      },

      async generateBundle() {
        if (config.root === resolve(repository, 'packages/designer')) {
          this.emitFile({
            type: 'asset',
            fileName: 'style.css',
            source: await readFile(resolve(config.root, 'src/style.css'), 'utf8'),
          })
        }

        if (config.root !== resolve(uiSource, '..')) return

        const theme = await getParts()
        for (const file of theme.files) this.addWatchFile(file)
        this.emitFile({ type: 'asset', fileName: 'base.css', source: theme.base })
        this.emitFile({ type: 'asset', fileName: 'tailwind.css', source: theme.metadata })
      },

      async handleHotUpdate(context) {
        const theme = parts ? await parts : undefined
        const sharedChanged = context.file === themeFile || !!theme?.files.has(context.file)
        const baseChanged = sharedChanged || changesBaseCandidates(context.file)
        const affected = [...dependencies].filter(
          ([, files]) => sharedChanged || files.has(context.file),
        )

        // 缓存键中的 CSS 导入路径没有变化，文件内容变化仍必须淘汰旧编译结果。
        if (baseChanged || affected.length) cache.clear()
        if (baseChanged) parts = undefined

        const modules = new Set(context.modules)
        for (const [id] of affected) {
          const module = context.server.moduleGraph.getModuleById(id)
          if (module) {
            context.server.moduleGraph.invalidateModule(module)
            modules.add(module)
          }
        }
        if (baseChanged) {
          const base = context.server.moduleGraph.getModuleById(baseId)
          if (base) {
            context.server.moduleGraph.invalidateModule(base)
            modules.add(base)
          }
        }
        if (sharedChanged || roots.some((root) => context.file.startsWith(`${root}/`))) {
          cache.clear()
          const utilities = context.server.moduleGraph.getModuleById(utilitiesId)
          if (utilities) {
            context.server.moduleGraph.invalidateModule(utilities)
            modules.add(utilities)
          }
        }

        return [...modules]
      },
    },
  ]
}
