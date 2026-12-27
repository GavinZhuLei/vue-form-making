import { LayoutGrid } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import type { FormSize } from '@form-making/ui'
import GridControl from './GridControl.vue'
import { gridLocale } from './locale'

export interface GridFieldProps {
  /** 栅格间距 (px), 同时作为行列间距 (gap). 未配置时为 0. */
  gutter?: number
  /** 子列垂直对齐. */
  verticalAlign?: 'top' | 'center' | 'bottom' | 'stretch'
  /**
   * 列管理哨兵 prop. 不存真实数据, 仅为属性面板 ColumnsSetter 提供挂载位.
   * 列的真相在 grid.children 的 grid-item 子节点中, ColumnsSetter 直接操作 children.
   * 运行时 GridControl 忽略此 prop.
   */
  columns?: unknown
  /** 控件尺寸 (透明布局容器一般不使用, 仅满足公共 prop 契约). */
  size?: FormSize
}

const { t } = useFieldLocale(gridLocale)

export const gridField = defineField<GridFieldProps>({
  virtualization: { children: 'layout' },
  type: 'grid',
  title: t('title'),
  icon: { kind: 'component', component: LayoutGrid },
  component: GridControl,
  printComponent: GridControl,
  formItem: false,
  // 子节点必须是 grid-item，列由 ChildListSetter 管理。
  allowedChildren: ['grid-item'],
  /** 默认不设置 name，子字段共用父级数据作用域；设置 name 后建立对象作用域。 */
  defaultSchema: {
    meta: {},
    props: {
      // 保留数值默认值，供属性面板推断 NumberSetter。
      gutter: 0,
      verticalAlign: 'top',
      // 仅用于挂载子节点编辑器。
      columns: undefined,
    },
    events: {},
    validators: [],
    styles: {},
    children: [
      {
        type: 'grid-item',
        props: { span: 12, offset: 0, xsSpan: 24 },
        meta: {},
        events: {},
        validators: [],
        styles: {},
        children: [],
      },
      {
        type: 'grid-item',
        props: { span: 12, offset: 0, xsSpan: 24 },
        meta: {},
        events: {},
        validators: [],
        styles: {},
        children: [],
      },
    ],
  },
  design: {
    sortableHost: '.fm-grid-control',
    // columns 是哨兵 prop, 仅占位让属性面板生成一行.
    // 用字符串标记 'childList' 引用 designer 内置的 ChildListSetter, 由 resolvePanelRow
    // 渲染时查 BUILTIN_SETTERS 解析, 避免 字段包导入 designer (依赖方向红线).
    propsConfig: {
      columns: {
        label: '',
        setter: 'childList',
        setterProps: {
          childType: 'grid-item',

          properties: ({ device }) => [
            {
              name: device === 'mobile' ? 'xsSpan' : 'mdSpan',
              label: t('props.span'),
              setter: 'number',
              setterProps: {
                min: 1,
                max: 24,
                integer: true,
                controls: true,
                restoreDefaultOnEmpty: true,
                defaultValue: 1,
                inlineStart: t('props.span'),
                inlineEnd: '/ 24',
              },
              fallbackProps: ['span'],
            },
          ],

          minCount: 1,
        },
      },
      gutter: {
        label: t('props.gutter'),
        setter: 'number',
        setterProps: { min: 0 },
      },
      verticalAlign: {
        label: t('props.verticalAlign'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('option.top'), value: 'top' },
            { label: t('option.center'), value: 'center' },
            { label: t('option.bottom'), value: 'bottom' },
            { label: t('option.stretch'), value: 'stretch' },
          ],
        },
      },
    },
  },
})

export { default as GridControl } from './GridControl.vue'
