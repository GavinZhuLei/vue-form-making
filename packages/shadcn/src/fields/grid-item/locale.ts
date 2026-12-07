import { defineFieldLocale } from '@form-making/core'

export const gridItemLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '栅格列',
      section: {
        responsive: '响应式',
      },
      props: {
        span: '列宽',
        spanDescription: '1-24，控制列宽；隐藏请使用状态设置',
        offset: '偏移',
        offsetDescription: '0-23, 左侧留白',
        xsSpan: '手机 跨度',
        xsOffset: '手机 偏移',
        smSpan: '平板 跨度',
        smOffset: '平板 偏移',
        mdSpan: '桌面 跨度',
        mdOffset: '桌面 偏移',
        lgSpan: '大屏 跨度',
        lgOffset: '大屏 偏移',
        xlSpan: '超大屏 跨度',
        xlOffset: '超大屏 偏移',
      },
      breakpoint: {
        sm: '平板（{min}–{max}px）',
        lg: '大屏（≥{min}px）',
        xl: '超大屏（≥{min}px）',
      },
      addBreakpoint: '添加断点',
      removeBreakpoint: '删除断点',
    },
    'en-US': {
      title: 'Grid column',
      section: {
        responsive: 'Responsive',
      },
      props: {
        span: 'Column width',
        spanDescription: '1-24, controls column width; use state settings to hide the column',
        offset: 'Offset',
        offsetDescription: '0-23, left gap',
        xsSpan: 'Mobile span',
        xsOffset: 'Mobile offset',
        smSpan: 'Tablet span',
        smOffset: 'Tablet offset',
        mdSpan: 'Desktop span',
        mdOffset: 'Desktop offset',
        lgSpan: 'Large span',
        lgOffset: 'Large offset',
        xlSpan: 'XL span',
        xlOffset: 'XL offset',
      },
      breakpoint: {
        sm: 'Tablet ({min}–{max}px)',
        lg: 'Large (≥{min}px)',
        xl: 'Extra large (≥{min}px)',
      },
      addBreakpoint: 'Add breakpoint',
      removeBreakpoint: 'Remove breakpoint',
    },
  },
})
