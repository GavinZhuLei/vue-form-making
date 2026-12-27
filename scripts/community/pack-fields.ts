import { cp, mkdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { fieldPackageNames } from '../field-packages'
import { packSdk } from './pack-sdk'

// 只在生成的社区工作区执行，四个核心包沿用同批原始文件。
const output = 'dist/npm'
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await cp('npm', output, { recursive: true })

for (const name of fieldPackageNames) {
  await packSdk(join('packages', name), join(output, name + '.tgz'))
}
