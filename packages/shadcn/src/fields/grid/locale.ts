import { defineFieldLocale } from '@form-making/core'

export const gridLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '栅格',
      props: {
        gutter: '间距 (px)',
        span: '列宽',
        verticalAlign: '垂直对齐',
      },
      option: {
        top: '顶部对齐',
        center: '垂直居中',
        bottom: '底部对齐',
        stretch: '拉伸',
      },
    },
    'en-US': {
      title: 'Grid',
      props: {
        gutter: 'Gap (px)',
        span: 'Span',
        verticalAlign: 'Vertical align',
      },
      option: {
        top: 'Top',
        center: 'Center',
        bottom: 'Bottom',
        stretch: 'Stretch',
      },
    },
  },
})
