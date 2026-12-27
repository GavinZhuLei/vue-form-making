import assert from 'node:assert/strict'
import { sdkLicense } from './release/shared'

function licenseBanner(name: string, version: string, license: string) {
  return `/*! ${name} v${version} | ${license} | https://form.making.link */\n`
}

// 完整版权署名保留在随包分发的 LICENSE 中。
export function communityBanner(name: string, version: string, license: string) {
  assert(/^\s*Copyright \(c\) [^\r\n]+/m.test(license), '社区版许可证缺少版权署名')

  return licenseBanner(name, version, `${sdkLicense} License`)
}
