import { Columns3 } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import type { FormSize } from '@form-making/ui'
import GridItemControl from './GridItemControl.vue'
import { resolveGridItemLayout } from './resolveLayout'
import { gridItemLocale } from './locale'
import { GRID_BREAKPOINTS } from '../../utils/useMediaQuery'

export interface GridItemFieldProps {
  /** PC 默认列宽 (1-24)，隐藏由 state.hidden 控制。 */
  span?: number
  /** PC 默认偏移 (0-23)。 */
  offset?: number
  /** 手机 (<640px) 列宽与偏移，未配置时沿用默认值。 */
  xsSpan?: number
  xsOffset?: number
  /** 平板 (640-767px) 列宽与偏移。 */
  smSpan?: number
  smOffset?: number
  /** PC (≥768px) 显式列宽与偏移，保留已有配置。 */
  mdSpan?: number
  mdOffset?: number
  /** 大屏 (≥1024px) 列宽与偏移。 */
  lgSpan?: number
  lgOffset?: number
  /** 超大屏 (≥1280px) 列宽与偏移。 */
  xlSpan?: number
  xlOffset?: number
  /** 控件尺寸，透明布局容器一般不使用。 */
  size?: FormSize
}

const { t } = useFieldLocale(gridItemLocale)
const spanSetter = { min: 1, max: 24, integer: true, inlineEnd: '/ 24' }
const offsetSetter = { min: 0, max: 23, integer: true }

const groups = (['sm', 'lg', 'xl'] as const).map((key) => ({
  key,
  title: t(`breakpoint.${key}`, {
    min: GRID_BREAKPOINTS[key],
    ...(key === 'sm' ? { max: GRID_BREAKPOINTS.md - 1 } : {}),
  }),
  properties: [
    {
      name: `${key}Span`,
      label: t('props.span'),
      min: 1,
      max: 24,
      inlineEnd: '/ 24',
      fallbackProps: key === 'xl' ? ['lgSpan', 'mdSpan', 'span'] : ['mdSpan', 'span'],
      defaultValue: 24,
    },
    {
      name: `${key}Offset`,
      label: t('props.offset'),
      min: 0,
      max: 23,
      fallbackProps: key === 'xl' ? ['lgOffset', 'mdOffset', 'offset'] : ['mdOffset', 'offset'],
      defaultValue: 0,
    },
  ],
}))

export const gridItemField = defineField<GridItemFieldProps>({
  virtualization: { children: 'list' },
  type: 'grid-item',
  title: t('title'),
  icon: { kind: 'component', component: Columns3 },
  component: GridItemControl,
  printComponent: GridItemControl,
  resolveLayout: resolveGridItemLayout,
  formItem: false,
  bindable: false,
  allowedParents: ['grid'],
  defaultSchema: {
    meta: {},
    props: {
      span: 12,
      offset: 0,
      xsSpan: 24,
      xsOffset: undefined,
      smSpan: undefined,
      smOffset: undefined,
      mdSpan: undefined,
      mdOffset: undefined,
      lgSpan: undefined,
      lgOffset: undefined,
      xlSpan: undefined,
      xlOffset: undefined,
    },
    events: {},
    validators: [],
    styles: {},
    children: [],
  },
  design: {
    userSections: [
      {
        key: 'responsive',
        title: t('section.responsive'),
        placement: 'after-props',
        defaultCollapsed: false,
      },
    ],
    propsConfig: {
      span: {
        label: t('props.span'),

        visible: ({ device, field }) => device !== 'mobile' && field.props?.mdSpan == null,

        order: 10,
        setter: 'number',
        setterProps: { ...spanSetter, defaultValue: 24 },
      },
      offset: {
        label: t('props.offset'),

        visible: ({ device, field }) => device !== 'mobile' && field.props?.mdOffset == null,

        order: 11,
        setter: 'number',
        setterProps: { ...offsetSetter, defaultValue: 0 },
      },
      xsSpan: {
        label: t('props.span'),

        visible: ({ device }) => device === 'mobile',

        order: 10,
        setter: 'number',
        setterProps: {
          ...spanSetter,

          defaultValue: ({ field }) => Number(field.props?.span ?? 24),
        },
      },
      xsOffset: {
        label: t('props.offset'),

        visible: ({ device }) => device === 'mobile',

        order: 11,
        setter: 'number',
        setterProps: {
          ...offsetSetter,

          defaultValue: ({ field }) => Number(field.props?.offset ?? 0),
        },
      },
      // 已有 md 配置就是 PC 的配置入口，避免隐藏值覆盖控件设置。
      mdSpan: {
        label: t('props.span'),

        visible: ({ device, field }) => device !== 'mobile' && field.props?.mdSpan != null,

        order: 10,
        setter: 'number',
        setterProps: spanSetter,
      },
      mdOffset: {
        label: t('props.offset'),

        visible: ({ device, field }) => device !== 'mobile' && field.props?.mdOffset != null,

        order: 11,
        setter: 'number',
        setterProps: offsetSetter,
      },
      // 借已有断点属性挂载卡片编辑器；卡片仍直接读写原有扁平属性。
      smSpan: {
        label: '',
        section: 'responsive',
        setter: 'propertyCards',
        setterProps: {
          groups,
          addLabel: t('addBreakpoint'),
          removeLabel: t('removeBreakpoint'),
        },
      },
      smOffset: { visible: false },
      lgSpan: { visible: false },
      lgOffset: { visible: false },
      xlSpan: { visible: false },
      xlOffset: { visible: false },
    },
  },
})

export { default as GridItemControl } from './GridItemControl.vue'
