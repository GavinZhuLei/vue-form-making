import { tabsField, tabPaneField } from '@form-making/element-plus'
import { defineConfig } from '@form-making/core'
import { builtinActions, builtinExpressionFunctions } from '@form-making/renderer'
import {
  buttonField,
  buttonGroupField,
  inputField,
  inlineSubFormField,
  cardSubFormField,
  textareaField,
  numberInputField,
  selectField,
  radioGroupField,
  checkboxGroupField,
  checkboxField,
  datePickerField,
  dateRangePickerField,
  timePickerField,
  switchField,
  cascaderField,
  treeSelectField,
  sliderField,
  rateField,
  colorPickerField,
  alertField,
  cardField,
} from '@form-making/element-plus'
import {
  flexField,
  gridField,
  gridItemField,
  groupField,
  tableCellField,
  tableLayoutField,
} from '@form-making/shadcn'
import { paletteT } from '../../locale'
import './theme.css'

export const contentClass = 'playground-element-plus'

export const config = defineConfig({
  expressionFunctions: builtinExpressionFunctions,
  fields: [
    tabsField,
    tabPaneField,
    groupField,
    cardField,

    flexField,
    gridField,
    gridItemField,
    tableLayoutField,
    tableCellField,

    inputField,
    inlineSubFormField,
    cardSubFormField,

    textareaField,
    numberInputField,
    selectField,
    radioGroupField,
    checkboxGroupField,
    checkboxField,
    datePickerField,
    dateRangePickerField,
    timePickerField,
    switchField,
    cascaderField,
    treeSelectField,
    sliderField,
    rateField,
    colorPickerField,
    alertField,
    cardField,
    buttonField,
    buttonGroupField,
  ],
  actions: builtinActions,
  palette: [
    {
      key: 'container',
      title: paletteT('palette.container'),
      fields: ['group', 'grid', 'card', 'flex', 'tabs', 'table-layout'],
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
        'slider',
        'rate',
        'colorPicker',
      ],
    },
    {
      key: 'general',
      title: paletteT('palette.general'),
      fields: ['alert', 'button', 'button-group'],
    },
    {
      key: 'sub-form',
      title: paletteT('palette.subForm'),
      fields: ['sub-form-inline', 'sub-form-card'],
    },
  ],
})
