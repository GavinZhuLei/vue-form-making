import assert from 'node:assert/strict'
import { readdir, rm } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { rollup } from 'rollup'
import { dts } from 'rollup-plugin-dts'
import { manifest, names, repository } from './community-shared'

const name = process.argv[2]
assert(names.includes(name as (typeof names)[number]), '请指定要构建声明的 SDK 包')

const root = resolve(repository, 'packages', name!)
const raw = join(root, 'node_modules/.cache/form-making/declarations')
const output = join(root, 'dist/types')
const inputs: Record<string, string> = {}

for (const value of Object.values(manifest(name!).exports)) {
  if (!value || typeof value !== 'object') continue

  const entry = value as Record<string, string>
  const source = entry['form-making-source']
  if (!source?.endsWith('.ts') || !entry.types) continue

  const input = resolve(raw, source.replace(/^\.\/src\//, '').replace(/\.ts$/, '.d.ts'))
  const key = relative(output, resolve(root, entry.types)).replace(/\.d\.ts$/, '')
  assert(!key.startsWith('..'), '声明入口必须位于 dist/types')

  if (!source.includes('*')) inputs[key] = input
  else {
    const directory = input.slice(0, input.lastIndexOf('/'))
    const [prefix, suffix] = input.slice(input.lastIndexOf('/') + 1).split('*')

    for (const file of await readdir(directory)) {
      if (!file.startsWith(prefix!) || !file.endsWith(suffix!)) continue

      const code = file.slice(prefix!.length, file.length - suffix!.length)
      inputs[key.replace('*', code)] = join(directory, file)
    }
  }
}

assert(Object.keys(inputs).length, `${name} 没有可构建的类型入口`)
await rm(output, { recursive: true, force: true })

const bundle = await rollup({
  input: inputs,

  // SDK 间仅保留包级引用，不把上游声明复制到下游或关联到工作区源码。
  external: (id) => !id.startsWith('.') && !id.startsWith('/') && !id.startsWith('\0'),

  plugins: [dts({ respectExternal: true })],
})

try {
  await bundle.write({
    dir: output,
    format: 'es',
    entryFileNames: '[name].d.ts',
    chunkFileNames: 'shared/[hash].d.ts',
  })
} finally {
  await bundle.close()
}

await rm(raw, { recursive: true, force: true })
console.log(`${name}：公共入口声明已合并到 dist/types`)
