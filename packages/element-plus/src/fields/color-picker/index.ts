import { methods } from '../../controlMethods'
import { defineField, useFieldLocale } from '@form-making/core'
import { valueEvents } from '@form-making/renderer/shared'
import { Palette } from 'lucide-vue-next'
import PresetColorsSetter from './PresetColorsSetter.vue'
import ColorPickerControl from './ColorPickerControl.vue'
import type { ColorPickerFieldProps } from './types'
import { colorPickerLocale } from './locale'

export type { ColorPickerFieldProps } from './types'

const { t } = useFieldLocale(colorPickerLocale)

export const colorPickerField = defineField<ColorPickerFieldProps>({
  type: 'colorPicker',
  title: t('title'),
  icon: { kind: 'component', component: Palette },
  component: ColorPickerControl,
  events: valueEvents,
  defaultSchema: {
    name: 'colorPicker',
    meta: { label: t('title') },
    props: {
      showAlpha: false,
      colorFormat: 'hex',
      predefine: [],
      defaultValue: null,
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    methodsConfig: {
      focus: methods.focus,
      blur: methods.blur,
      show: methods.show,
      hide: methods.hide,
    },
    propsConfig: {
      showAlpha: { label: t('props.showAlpha'), setter: 'boolean' },
      colorFormat: {
        label: t('props.colorFormat'),
        setter: 'enum',
        setterProps: {
          options: [
            { label: t('values.colorFormat.0'), value: 'hex' },
            { label: t('values.colorFormat.1'), value: 'rgb' },
            { label: t('values.colorFormat.2'), value: 'hsl' },
            { label: t('values.colorFormat.3'), value: 'hsv' },
          ],
        },
      },
      predefine: { label: t('props.predefine'), setter: PresetColorsSetter },
      defaultValue: {
        setter: ColorPickerControl,
        setterProps: {
          showAlpha: ({ field }) => field.props?.showAlpha as ColorPickerFieldProps['showAlpha'],

          colorFormat: ({ field }) =>
            field.props?.colorFormat as ColorPickerFieldProps['colorFormat'],

          predefine: ({ field }) => field.props?.predefine as ColorPickerFieldProps['predefine'],
        },
      },
    },
    validatorsConfig: { required: true, custom: true },
  },
})
