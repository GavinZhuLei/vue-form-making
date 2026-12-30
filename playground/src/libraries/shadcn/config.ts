import { defineConfig, defineScriptApi, type ScriptRuntime } from '@form-making/core'
import { builtinActions, builtinExpressionFunctions } from '@form-making/renderer'
import {
  alertField,
  dividerField,
  textField,
  buttonField,
  buttonGroupField,
  cascaderField,
  checkboxField,
  checkboxGroupField,
  colorPickerField,
  datePickerField,
  dateRangePickerField,
  flexField,
  gridField,
  gridItemField,
  tableLayoutField,
  tableCellField,
  groupField,
  cardLayoutField,
  accordionField,
  accordionItemField,
  tabsField,
  tabPaneField,
  inlineSubFormField,
  cardSubFormField,
  inputField,
  numberInputField,
  radioGroupField,
  rateField,
  selectField,
  paginationField,
  sliderField,
  switchField,
  textareaField,
  timePickerField,
  treeSelectField,
} from '@form-making/shadcn'
import { deviceSelectField } from './custom-fields/device-select'
import { dynamicLocalizedInputField } from './custom-fields/dynamic-localized-input'
import { panelSectionField, sectionPanelField } from './custom-fields/section-panel'
import { paletteT } from '../../locale'
import { playgroundDataSources } from '../dataSources'
import { customActions } from './custom-actions'

const scriptApi = defineScriptApi({
  getToken: {
    kind: 'function',

    handler: async () => 'demo-token',

    parameters: [],
    returns: 'Promise<string>',
    description: '获取当前登录凭证',
  },
})

type AsyncFunctionConstructor = new (
  ...parameters: string[]
) => (...values: unknown[]) => Promise<unknown>

const AsyncFunction = Object.getPrototypeOf(async () => undefined)
  .constructor as AsyncFunctionConstructor

/**
 * 仅用于本地示例的可信宿主执行器。生产环境应替换为 Worker、隔离页面或服务端沙箱，
 * 不要用 AsyncFunction 执行不可信用户输入。
 */
export const scriptRuntime: ScriptRuntime = {
  api: scriptApi,

  execute: ({ code, parameters }) => {
    const fn = new AsyncFunction(...parameters.map((item) => item.name), code)

    return fn(...parameters.map((item) => item.value))
  },
}

export const designerFields = [
  inputField,
  numberInputField,
  textareaField,
  selectField,
  cascaderField,
  treeSelectField,
  radioGroupField,
  checkboxGroupField,
  checkboxField,
  switchField,
  paginationField,
  sliderField,
  rateField,
  colorPickerField,
  datePickerField,
  dateRangePickerField,
  groupField,
  cardLayoutField,
  accordionField,
  accordionItemField,
  tabsField,
  tabPaneField,

  inlineSubFormField,

  cardSubFormField,

  flexField,
  gridField,
  // 栅格列通过栅格的列管理添加。此处注册供画布和渲染器识别，物料库不单独展示。
  gridItemField,
  tableLayoutField,
  tableCellField,
  alertField,
  dividerField,
  textField,
  buttonField,
  buttonGroupField,
  timePickerField,
  dynamicLocalizedInputField,
  deviceSelectField,
  sectionPanelField,
  panelSectionField,
]

export const actions = [...builtinActions, ...customActions]

export const designerConfig = defineConfig({
  dataSources: playgroundDataSources,
  expressionFunctions: builtinExpressionFunctions,
  fields: designerFields,
  actions,
  canvasLoadingMask: `${import.meta.env.BASE_URL}brand/favicon.svg`,
  palette: [
    {
      key: 'container',
      title: paletteT('palette.container'),
      fields: ['group', 'grid', 'card-layout', 'flex', 'tabs', 'accordion', 'table-layout'],
    },
    {
      key: 'basic',
      title: paletteT('palette.basic'),
      fields: [
        'input',
        'textarea',
        'numberInput',
        'select',
        'radioGroup',
        'checkboxGroup',
        'checkbox',
        'datePicker',
        'dateRangePicker',
        'timePicker',
        'switch',
        'cascader',
        'treeSelect',
        'pagination',
        'slider',
        'rate',
        'colorPicker',
      ],
    },
    {
      key: 'general',
      title: paletteT('palette.general'),
      fields: ['text', 'alert', 'divider', 'button', 'button-group'],
    },
    {
      key: 'sub-form',
      title: paletteT('palette.subForm'),
      fields: ['sub-form-inline', 'sub-form-card'],
    },
    {
      key: 'custom',
      title: paletteT('palette.custom'),
      fields: ['dynamicLocalizedInput', 'device-select', 'section-panel'],
    },
  ],
  history: { capacity: 50 },
  scripts: { runtime: scriptRuntime },
  behavior: {
    selectAfterDrag: false,
    // 关闭基于像素距离的空间滞回；临界点的高频反向切换由设计器内部冷却机制稳定。
    nestedDropHysteresis: 0,
  },
})
