import { Group } from 'lucide-vue-next'
import { defineField, useFieldLocale, type FieldDefinition } from '@form-making/core'
import { isObjectRecord } from '@form-making/renderer/shared'
import GroupControl from './GroupControl.vue'
import { groupLocale } from './locale'

const { t } = useFieldLocale(groupLocale)

/**
 * 对象分组字段。外层由 FormItem 展示标签与描述，内容区递归渲染 children。
 */
// 保留组件类型引用，避免声明生成时展开 Vue 内部实例泛型。
export const groupField: FieldDefinition<
  Record<string, unknown>,
  typeof GroupControl,
  Record<never, never>,
  Record<never, never>
> = defineField({
  virtualization: { children: 'list' },
  type: 'group',
  valueType: 'object',
  validateValue: isObjectRecord,
  title: t('title'),
  icon: { kind: 'component', component: Group },
  component: GroupControl,
  defaultSchema: {
    name: 'group',
    meta: {
      label: t('title'),
    },
    props: {},
    events: {},
    validators: [],
    styles: {},
    children: [],
  },
})

export { default as GroupControl } from './GroupControl.vue'
