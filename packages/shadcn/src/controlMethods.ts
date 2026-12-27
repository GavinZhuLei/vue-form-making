import { defineMessages } from '@form-making/core'
const { t } = defineMessages({
  defaultLocale: 'zh-CN',
  messages: {
    'zh-CN': {
      focus: '获取焦点',
      blur: '失去焦点',
      select: '选中文本',
      clear: '清空内容',
      open: '打开面板',
      close: '关闭面板',
      getHTML: '获取 HTML',
      getJSON: '获取 JSON',
      getText: '获取文本',
      openFileDialog: '选择文件',
      upload: '上传文件',
      abort: '取消上传',
    },
    'en-US': {
      focus: 'Focus',
      blur: 'Blur',
      select: 'Select',
      clear: 'Clear',
      open: 'Open',
      close: 'Close',
      getHTML: 'Get HTML',
      getJSON: 'Get JSON',
      getText: 'Get Text',
      openFileDialog: 'Open File Dialog',
      upload: 'Upload',
      abort: 'Abort',
    },
  },
})

export const methods = {
  focus: { label: t('focus') },
  blur: { label: t('blur') },
  select: { label: t('select') },
  clear: { label: t('clear') },
  open: { label: t('open') },
  close: { label: t('close') },
  getHTML: { label: t('getHTML') },
  getJSON: { label: t('getJSON') },
  getText: { label: t('getText') },
  openFileDialog: { label: t('openFileDialog') },
  upload: { label: t('upload'), parameters: [{ name: 'uid', type: 'string', optional: true }] },
  abort: { label: t('abort'), parameters: [{ name: 'uid', type: 'string', optional: true }] },
} as const
