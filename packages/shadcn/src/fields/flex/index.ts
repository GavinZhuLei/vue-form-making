import { AlignHorizontalDistributeCenter } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import type { FormSize } from '@form-making/ui'
import FlexControl from './FlexControl.vue'
import FlexCanvasControl from './FlexCanvasControl.vue'
import { flexLocale } from './locale'

export interface FlexFieldProps {
  direction?: 'row' | 'column'
  wrap?: boolean
  gap?: number
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch'
  size?: FormSize
}

const { t } = useFieldLocale(flexLocale)

/** 默认按内容宽度横排的透明布局容器，子字段沿用当前数据作用域。 */
export const flexField = defineField<FlexFieldProps>({
  virtualization: {
    children: ({ props }) =>
      (props.direction ?? 'row') === 'column' && (props.align ?? 'flex-start') === 'stretch'
        ? 'layout'
        : false,
  },
  type: 'flex',
  title: t('title'),
  icon: { kind: 'component', component: AlignHorizontalDistributeCenter },
  component: FlexControl,
  printComponent: FlexControl,
  formItem: false,
  defaultSchema: {
    meta: {},
    props: {
      direction: 'row',
      wrap: true,
      gap: 12,
      justify: 'flex-start',
      align: 'flex-start',
    },
    events: {},
    validators: [],
    styles: {},
    children: [],
  },
  design: {
    canvasComponent: FlexCanvasControl,
    sortableHost: '.fm-flex-control',
    propsConfig: {
      direction: {
        label: t('props.direction'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('option.row'), value: 'row' },
            { label: t('option.column'), value: 'column' },
          ],
        },
      },
      wrap: { label: t('props.wrap') },
      gap: { label: t('props.gap'), setter: 'number', setterProps: { min: 0 } },
      justify: {
        label: t('props.justify'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('option.flexStart'), value: 'flex-start' },
            { label: t('option.center'), value: 'center' },
            { label: t('option.flexEnd'), value: 'flex-end' },
            { label: t('option.spaceBetween'), value: 'space-between' },
            { label: t('option.spaceAround'), value: 'space-around' },
            { label: t('option.spaceEvenly'), value: 'space-evenly' },
          ],
        },
      },
      align: {
        label: t('props.align'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('option.flexStart'), value: 'flex-start' },
            { label: t('option.center'), value: 'center' },
            { label: t('option.flexEnd'), value: 'flex-end' },
            { label: t('option.stretch'), value: 'stretch' },
          ],
        },
      },
    },
  },
})

export { default as FlexControl } from './FlexControl.vue'
