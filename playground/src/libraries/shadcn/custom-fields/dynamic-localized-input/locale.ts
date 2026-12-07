import { defineFieldLocale } from '@form-making/core'

/** 应用侧自定义字段独立维护自己的配置文案。 */
export const dynamicLocalizedInputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '动态多语言输入',
      label: '动态输入',
      placeholder: '请输入动态组件内容',
      hint: '这个控件通过动态 import 加载',
      props: {
        placeholder: '占位提示',
        hint: '控件说明',
      },
    },
    'en-US': {
      title: 'Async localized input',
      label: 'Async input',
      placeholder: 'Enter content for the async component',
      hint: 'This control is loaded through a dynamic import',
      props: {
        placeholder: 'Placeholder',
        hint: 'Control hint',
      },
    },
  },
})
