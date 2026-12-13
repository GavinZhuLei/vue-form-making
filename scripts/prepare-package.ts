import assert from 'node:assert/strict'
import { rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { names, repository } from './community-shared'

const name = process.argv[2]
assert(names.includes(name as (typeof names)[number]), '请指定要清理的 SDK 包')

const root = resolve(repository, 'packages', name!)

// 完整删除旧产物（包括隐藏文件），避免打包工具只清理已知输出而遗留缓存。
await rm(resolve(root, 'dist'), { recursive: true, force: true })
await rm(resolve(root, 'node_modules/.cache/form-making/declarations'), {
  recursive: true,
  force: true,
})
