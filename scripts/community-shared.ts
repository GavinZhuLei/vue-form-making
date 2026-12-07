import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fieldPackageNames } from './field-packages'

export const repository = fileURLToPath(new URL('../', import.meta.url))
export const names = fieldPackageNames
export function manifest(name: string) {
  return JSON.parse(readFileSync(resolve(repository, 'packages', name, 'package.json'), 'utf8'))
}
