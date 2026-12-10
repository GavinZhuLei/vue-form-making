/**
 * 断点定义: 与 Tailwind 默认断点一致 (min-width).
 * xs 兜底 (< 640px), 其余为 sm/md/lg/xl 的 min-width 阈值.
 */
export const GRID_BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const

export type GridBreakpoint = keyof typeof GRID_BREAKPOINTS

/** 断点从大到小, 用于 "当前宽度命中的最大断点" 判定. */
const ORDERED_BREAKPOINTS: GridBreakpoint[] = ['xl', 'lg', 'md', 'sm', 'xs']

/**
 * 把像素宽度映射到命中的最大断点 key.
 *
 * 填写页与设计器的共享布局规则通过此函数选择断点。
 */
export function widthToBreakpoint(width: number): GridBreakpoint {
  for (const key of ORDERED_BREAKPOINTS) {
    if (width >= GRID_BREAKPOINTS[key]) return key
  }

  return 'xs'
}

/**
 * 从断点配置中选取当前应生效的值.
 *
 * 命中当前断点时, 从当前断点向下找第一个已配置 (非 undefined) 的值;
 * 都没有则回退 defaultValue. 与 antd-vue / naive Row 的响应式语义一致.
 */
export function resolveBreakpointValue<T>(
  configs: Partial<Record<GridBreakpoint, T>>,
  current: GridBreakpoint,
  defaultValue: T,
): T {
  const order: GridBreakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl']
  const startIdx = order.indexOf(current)

  for (let i = startIdx; i >= 0; i--) {
    const key = order[i]
    if (!key) continue

    const v = configs[key]
    if (v !== undefined) return v
  }

  return defaultValue
}
