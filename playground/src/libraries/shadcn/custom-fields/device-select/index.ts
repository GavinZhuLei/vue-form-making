import { defineField, useFieldLocale } from '@form-making/core'
import { Smartphone } from 'lucide-vue-next'
import PcSelectControl from './PcSelectControl.vue'
import MobileSelectControl from './MobileSelectControl.vue'
import { deviceSelectLocale } from './locale'
import type { DeviceSelectProps } from './types'

const { t } = useFieldLocale(deviceSelectLocale)

/** 同一个字段在电脑使用下拉框，在手机使用可直接点击的选项列表。 */
export const deviceSelectField = defineField<DeviceSelectProps>({
  type: 'device-select',
  title: t('title'),
  icon: { kind: 'component', component: Smartphone },
  component: PcSelectControl,
  mobileComponent: MobileSelectControl,
  propScopes: { clearable: 'pc', mobileTitle: 'mobile' },

  validateValue: (value) => value == null || typeof value === 'string',

  defaultSchema: {
    name: 'city',
    meta: { label: t('title') },
    props: {
      defaultValue: null,
      placeholder: t('placeholder'),
      clearable: true,
      mobileTitle: t('mobileTitle'),
      options: [
        { label: t('shanghai'), value: 'shanghai' },
        { label: t('beijing'), value: 'beijing' },
        { label: t('hangzhou'), value: 'hangzhou' },
      ],
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      placeholder: { label: t('placeholderLabel') },
      clearable: { label: t('clearable') },
      mobileTitle: { label: t('mobileTitleLabel') },
    },
    validatorsConfig: { required: true },
  },
})
