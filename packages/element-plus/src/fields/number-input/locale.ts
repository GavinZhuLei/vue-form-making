import { defineFieldLocale } from '@form-making/core'

export const numberInputLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '数字输入',
      placeholder: '请输入',
      startPlaceholder: '开始日期',
      endPlaceholder: '结束日期',
      props: {
        min: '最小值',
        max: '最大值',
        step: '步长',
        stepStrictly: '严格步进',
        precision: '小数精度',
        controls: '显示增减按钮',
        controlsPosition: '按钮位置',
        placeholder: '占位提示',
        readonly: '只读',
      },
      values: {
        controlsPosition: {
          '0': '两侧',
          '1': '右侧',
        },
      },
    },
    'en-US': {
      title: 'Number input',
      placeholder: 'Enter a value',
      startPlaceholder: 'Start date',
      endPlaceholder: 'End date',
      props: {
        min: 'Minimum',
        max: 'Maximum',
        step: 'Step',
        stepStrictly: 'Strict step',
        precision: 'Precision',
        controls: 'Show controls',
        controlsPosition: 'Control position',
        placeholder: 'Placeholder',
        readonly: 'Read only',
      },
      values: {
        controlsPosition: {
          '0': 'Both sides',
          '1': 'Right',
        },
      },
    },
  },
})
