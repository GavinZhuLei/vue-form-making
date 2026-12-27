// 字段能力由调用方显式组合，设计器与渲染器共用同一份定义。
export { inputField, InputControl } from './fields/input'
export { numberInputField, NumberInputControl } from './fields/number-input'
export { paginationField, PaginationControl, type PaginationFieldProps } from './fields/pagination'
export { sliderField, SliderControl } from './fields/slider'
export { rateField, RateControl } from './fields/rate'
export { colorPickerField, ColorPickerControl } from './fields/color-picker'
export { datePickerField, DatePickerControl } from './fields/date-picker'
export { dateRangePickerField, DateRangePickerControl } from './fields/date-range-picker'
export { textareaField, TextareaControl } from './fields/textarea'
export { selectField, SelectControl } from './fields/select'
export { cascaderField, CascaderControl } from './fields/cascader'
export { treeSelectField, TreeSelectControl } from './fields/tree-select'
export { radioGroupField, RadioGroupControl } from './fields/radio-group'
export { checkboxGroupField, CheckboxGroupControl } from './fields/checkbox-group'
export { checkboxField, CheckboxControl } from './fields/checkbox'
export { switchField, SwitchControl } from './fields/switch'
export { timePickerField, TimePickerControl } from './fields/time-picker'
export { groupField, GroupControl } from './fields/group'
export { cardLayoutField, CardLayoutControl } from './fields/card-layout'
export type { CardLayoutProps } from './fields/card-layout'
export { flexField, FlexControl } from './fields/flex'
export { gridField, GridControl } from './fields/grid'
export { gridItemField, GridItemControl } from './fields/grid-item'
export {
  tableLayoutField,
  tableCellField,
  TableLayoutControl,
  TableCellControl,
} from './fields/table-layout'
export type { TableLayoutProps, TableCellProps } from './fields/table-layout'
export { buttonField, ButtonControl } from './fields/button'
export { dividerField, DividerControl, type DividerFieldProps } from './fields/divider'
export { alertField, AlertControl } from './fields/alert'
export {
  inlineSubFormField,
  cardSubFormField,
  InlineSubFormControl,
  CardSubFormControl,
} from './fields/sub-form'
export type { InlineSubFormProps, CardSubFormProps } from './fields/sub-form'

export { tabsField, tabPaneField, TabsControl, TabPaneControl } from './fields/tabs'
export type { TabsFieldProps, TabPaneProps } from './fields/tabs'
export {
  accordionField,
  accordionItemField,
  AccordionControl,
  AccordionItemControl,
} from './fields/accordion'
export type { AccordionFieldProps, AccordionItemProps } from './fields/accordion'

export { buttonGroupField, ButtonGroupControl } from './fields/button-group'
export type { ButtonGroupFieldProps } from './fields/button-group'

export { textField, TextControl } from './fields/text'
export type { TextFieldProps } from './fields/text'
