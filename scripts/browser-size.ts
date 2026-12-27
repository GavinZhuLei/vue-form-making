import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { gzipSync } from 'node:zlib'

// 按最终交付文件计算体积，包含打包阶段追加的许可头。
export async function writeBrowserSize(path: string) {
  const script = await readFile(path)
  const size = { bytes: script.length, gzipBytes: gzipSync(script).length }
  await writeFile(join(dirname(path), 'size.json'), JSON.stringify(size, null, 2) + '\n')

  return size
}
