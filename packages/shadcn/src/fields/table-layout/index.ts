import { Grid3x3, Square } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import TableLayoutControl from './TableLayoutControl.vue'
import TableCellControl from './TableCellControl.vue'
import TableLayoutCanvas from './TableLayoutCanvas.vue'
import TableBorderColorSetter from './TableBorderColorSetter.vue'
import { tableLayoutLocale } from './locale'
import { cellTemplate, tableFieldCount, validateTable, validateTableCell } from './structure'
import type { TableLayoutProps, TableCellProps } from './types'

const { t } = useFieldLocale(tableLayoutLocale)
// 兼容此前拖宽表格保存的旧属性，宽度统一在样式页配置，不再提供属性编辑入口。
const legacyTablePropsConfig = { width: { visible: false } }

export const tableLayoutField = defineField<TableLayoutProps>({
  // 两端保留原生表格骨架，由同一布局策略挂载格内控件。
  virtualization: { children: 'layout' },
  type: 'table-layout',
  title: t('title'),
  icon: { kind: 'component', component: Grid3x3 },
  component: TableLayoutControl,
  printComponent: TableLayoutControl,
  formItem: false,
  bindable: false,
  allowedChildren: ['table-cell'],
  validateStructure: validateTable,
  defaultSchema: {
    bind: false,
    meta: {},
    props: { rowCount: 3, columnWidths: [1, 1, 1], borderWidth: 1, borderColor: '' },
    styles: { padding: 5, borderRadius: 8 },
    events: {},
    validators: [],
    children: Array.from({ length: 9 }, (_, index) =>
      cellTemplate(Math.floor(index / 3), index % 3),
    ),
  },
  design: {
    canvasComponent: TableLayoutCanvas,
    removeConfirmCount: tableFieldCount,
    // 行列结构只能通过原子命令编辑，不能单独修改数字造成空洞。
    propsConfig: {
      ...legacyTablePropsConfig,
      rowCount: { visible: false },
      columnWidths: { visible: false },
      borderWidth: {
        label: t('borderWidth'),
        setter: 'number',
        setterProps: { min: 1, inlineEnd: 'px', defaultValue: 1 },
      },
      borderColor: {
        label: t('borderColor'),
        setter: TableBorderColorSetter,
        setterProps: { placeholder: t('themeBorderColor') },
      },
    },
  },
})

export const tableCellField = defineField<TableCellProps>({
  virtualization: { estimateSize: 50 },
  type: 'table-cell',
  title: t('cell'),
  icon: { kind: 'component', component: Square },
  component: TableCellControl,
  printComponent: TableCellControl,
  formItem: false,
  bindable: false,
  allowedParents: ['table-layout'],
  validateStructure: validateTableCell,
  defaultSchema: {
    bind: false,
    meta: {},
    events: {},
    validators: [],
    styles: { padding: 5, borderRadius: 0 },
    children: [],
    props: {
      row: 0,
      column: 0,
      rowSpan: 1,
      colSpan: 1,
      header: false,
      direction: 'column',
      wrap: false,
      gap: 12,
      horizontalAlign: 'stretch',
      verticalAlign: 'top',
    },
  },
  design: {
    sortableHost: '.fm-table-cell-content',
    childMetaDefaults: { hideLabel: true },
    nodeActions: { move: false, copy: false, remove: false },
    propsConfig: {
      row: { visible: false },
      column: { visible: false },
      rowSpan: { visible: false },
      colSpan: { visible: false },
      header: { visible: false },
      direction: {
        label: t('direction'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('column'), value: 'column' },
            { label: t('row'), value: 'row' },
          ],
        },
      },
      wrap: { label: t('wrap'), setter: 'boolean' },
      gap: { label: t('gap'), setter: 'number', setterProps: { min: 0 } },
      horizontalAlign: {
        label: t('horizontalAlign'),
        setter: 'enum',
        setterProps: {
          options: (['start', 'center', 'end', 'stretch'] as const).map((value) => ({
            label: t(value),
            value,
          })),
        },
      },
      verticalAlign: {
        label: t('verticalAlign'),
        setter: 'enum',
        setterProps: {
          options: (['top', 'middle', 'bottom'] as const).map((value) => ({
            label: t(value),
            value,
          })),
        },
      },
    },
    stylesConfig: {
      width: { visible: false },
      minWidth: { visible: false },
      maxWidth: { visible: false },
      borderRadius: { visible: false },
    },
  },
})

export { TableLayoutControl, TableCellControl }
export type { TableLayoutProps, TableCellProps }
