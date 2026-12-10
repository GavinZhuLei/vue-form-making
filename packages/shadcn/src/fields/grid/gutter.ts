/** 行列共用间距解析：保留小数，非法值与负数按 0 处理。 */
export function resolveGridGutter(value: unknown): number {
  const gutter = Number(value ?? 0)

  return Number.isFinite(gutter) ? Math.max(0, gutter) : 0
}
