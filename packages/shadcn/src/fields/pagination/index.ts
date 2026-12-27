import { defineField, useFieldLocale } from '@form-making/core'
import {
  paginationRules,
  valueEvents,
  type PaginationFieldProps,
} from '@form-making/renderer/shared'
import { ChevronsLeftRight } from 'lucide-vue-next'
import PaginationControl from './PaginationControl.vue'
import { paginationLocale } from './locale'

const { t } = useFieldLocale(paginationLocale)

export const paginationField = defineField<PaginationFieldProps>({
  type: 'pagination',
  title: t('title'),
  icon: { kind: 'component', component: ChevronsLeftRight },
  component: PaginationControl,
  printComponent: paginationRules.printComponent,
  valueType: 'object',
  validateValue: paginationRules.validValue,
  normalizeValue: paginationRules.normalizeValue,
  validateStructure: (node) =>
    paginationRules.validKeys(node.props) ? [] : ['分页标识必须合法、非空且不同'],
  events: {
    ...valueEvents,
    pageChange: { label: t('pageChange'), componentEvent: 'pageChange' },
    pageSizeChange: { label: t('pageSizeChange'), componentEvent: 'pageSizeChange' },
  },
  defaultSchema: {
    name: 'pagination',
    meta: { label: '', customForm: true, contentJustify: 'end' },
    props: {
      pageKey: 'page',
      pageSizeKey: 'pageSize',
      total: undefined,
      pageSizeOptions: [10, 20, 50, 100],
      showTotal: true,
      showSizeChanger: true,
      showQuickJumper: false,
      defaultValue: { page: 1, pageSize: 10 },
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      setTotal: { label: t('setTotal'), parameters: [{ name: 'total', type: 'number' }] },
      setPage: { label: t('setPage'), parameters: [{ name: 'page', type: 'number' }] },
      setPageSize: { label: t('setPageSize'), parameters: [{ name: 'pageSize', type: 'number' }] },
    },
    propsConfig: {
      pageKey: {
        label: t('pageKey'),
        setter: 'string',
        setterProps: {
          trim: true,
          allowEmpty: false,
          excludedValues: ({ field }) => [field.props?.pageSizeKey ?? 'pageSize'],
        },
        normalize: paginationRules.normalizeKey,
      },
      pageSizeKey: {
        label: t('pageSizeKey'),
        setter: 'string',
        setterProps: {
          trim: true,
          allowEmpty: false,
          excludedValues: ({ field }) => [field.props?.pageKey ?? 'page'],
        },
        normalize: paginationRules.normalizeKey,
      },
      defaultValue: {
        setter: 'numberRecord',
        normalize: paginationRules.normalizeDefault,
        setterProps: {
          entries: ({ field }) => [
            { key: field.props?.pageKey ?? 'page', label: t('page'), defaultValue: 1 },
            { key: field.props?.pageSizeKey ?? 'pageSize', label: t('pageSize'), defaultValue: 10 },
          ],
        },
      },
      total: { label: t('total'), setter: 'number', setterProps: { min: 0, integer: true } },
      pageSizeOptions: {
        label: t('pageSizeOptions'),
        setter: 'json',
        normalize: ({ value }) => (paginationRules.validOptions(value) ? value : [10, 20, 50, 100]),
      },
      showTotal: { label: t('showTotal'), setter: 'boolean' },
      showSizeChanger: { label: t('showSizeChanger'), setter: 'boolean' },
      showQuickJumper: { label: t('showQuickJumper'), setter: 'boolean' },
    },
    validatorsConfig: { required: true, custom: true },
  },
})

export { PaginationControl }
export type { PaginationFieldProps }
