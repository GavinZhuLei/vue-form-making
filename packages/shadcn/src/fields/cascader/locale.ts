import { defineFieldLocale } from '@form-making/core'

export const cascaderLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '级联选择',
      placeholder: '请选择',
      props: {
        placeholder: '占位提示',
        multiple: '多选',
        emitPath: '返回完整路径',
        checkStrictly: '父子节点独立选择',
        changeOnSelect: '选择父级时即可确定',
        filterable: '允许搜索',
        clearable: '允许清空',
        maxTagCount: '标签上限',
      },
    },
    'en-US': {
      title: 'Cascader',
      placeholder: 'Select an option',
      props: {
        placeholder: 'Placeholder',
        multiple: 'Multiple',
        emitPath: 'Return full path',
        checkStrictly: 'Select parent independently',
        changeOnSelect: 'Select on parent',
        filterable: 'Searchable',
        clearable: 'Clearable',
        maxTagCount: 'Tag limit',
      },
    },
  },
})
