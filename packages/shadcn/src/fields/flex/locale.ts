import { defineFieldLocale } from '@form-making/core'

export const flexLocale = defineFieldLocale({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      title: '弹性布局',
      props: {
        direction: '排列方向',
        wrap: '自动换行',
        gap: '间距 (px)',
        justify: '主轴对齐',
        align: '交叉轴对齐',
      },
      option: {
        row: '横向',
        column: '纵向',
        flexStart: '起点',
        center: '居中',
        flexEnd: '终点',
        spaceBetween: '两端对齐',
        spaceAround: '环绕分布',
        spaceEvenly: '均匀分布',
        stretch: '拉伸',
      },
    },
    'en-US': {
      title: 'Flex',
      props: {
        direction: 'Direction',
        wrap: 'Wrap',
        gap: 'Gap (px)',
        justify: 'Justify content',
        align: 'Align items',
      },
      option: {
        row: 'Row',
        column: 'Column',
        flexStart: 'Flex start',
        center: 'Center',
        flexEnd: 'Flex end',
        spaceBetween: 'Space between',
        spaceAround: 'Space around',
        spaceEvenly: 'Space evenly',
        stretch: 'Stretch',
      },
    },
  },
})
