import type { FieldNodeLayoutContext, FieldNodeLayout } from '@form-making/core'
import { resolveGridGutter } from '../grid/gutter'
import { widthToBreakpoint, type GridBreakpoint } from '../../utils/useMediaQuery'

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback

  return Math.max(min, Math.min(max, Math.floor(number)))
}

function resolveValue(
  props: Record<string, unknown>,
  suffix: 'Span' | 'Offset',
  breakpoint: GridBreakpoint,
): unknown {
  const fallback = suffix === 'Span' ? (props.span ?? 24) : (props.offset ?? 0)
  // 手机是独立配置，不向 PC 或其他宽度继承；已有 md 配置仍作为 PC 基准。
  if (breakpoint === 'xs') return props[`xs${suffix}`] ?? fallback

  const pc = props[`md${suffix}`] ?? fallback
  if (breakpoint === 'sm') return props[`sm${suffix}`] ?? pc
  if (breakpoint === 'lg') return props[`lg${suffix}`] ?? pc
  if (breakpoint === 'xl') return props[`xl${suffix}`] ?? props[`lg${suffix}`] ?? pc

  return pc
}

/** 栅格列的外层布局由填写页布局节点和设计器 canvas-node 共用。 */
export function resolveGridItemLayout({
  node,
  parent,
  parentWidth,
  device,
  surface,
}: FieldNodeLayoutContext): FieldNodeLayout {
  const props = node.props ?? {}
  // 画布显示正在编辑的设备基准，不能让父容器宽度命中的断点覆盖面板配置。
  // 运行时手机始终使用手机配置；PC 的窄嵌套容器也不能被误判为手机。
  const widthBreakpoint = parentWidth === undefined ? 'md' : widthToBreakpoint(parentWidth)
  const breakpoint =
    device === 'mobile'
      ? 'xs'
      : surface === 'design' || (device === 'pc' && widthBreakpoint === 'xs')
        ? 'md'
        : widthBreakpoint
  const span = clamp(resolveValue(props, 'Span', breakpoint), 1, 24, 24)
  const offset = clamp(resolveValue(props, 'Offset', breakpoint), 0, 23, 0)
  const gutter = resolveGridGutter(parent?.props?.gutter)

  return {
    class: 'flex min-w-0 flex-col',
    style: {
      // 间距只出现在列之间；按含一个虚拟间距的总宽度分配 24 份，再扣去列尾间距。
      flex: `0 0 calc(${span} / 24 * 100% - ${24 - span} / 24 * ${gutter}px)`,
      width: '100%',
      minWidth: '0',
      marginRight: '0',
      // 先计算无单位比例，避免依赖浏览器对 calc 内乘除法的支持。
      marginLeft: offset > 0 ? `calc(${(offset * 100) / 24}% + ${(offset * gutter) / 24}px)` : '0',
      marginBottom: '0',
    },
  }
}
