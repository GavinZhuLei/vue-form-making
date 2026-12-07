import { Languages } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import { defineAsyncComponent } from 'vue'
import { dynamicLocalizedInputLocale } from './locale'

export interface DynamicLocalizedInputProps {
  placeholder?: string
  hint?: string
  defaultValue?: string
}

const { t } = useFieldLocale(dynamicLocalizedInputLocale)

/** 控件代码只有字段真正出现在画布或运行时表单中时才会加载。 */
const DynamicLocalizedInputControl = defineAsyncComponent(
  () => import('./DynamicLocalizedInputControl.vue'),
)

/** 应用侧通过公共 defineField API 注册的异步多语言字段。 */
export const dynamicLocalizedInputField = defineField<DynamicLocalizedInputProps>({
  type: 'dynamicLocalizedInput',
  title: t('title'),
  icon: { kind: 'component', component: Languages },
  component: DynamicLocalizedInputControl,
  defaultSchema: {
    name: 'dynamicLocalizedInput',
    meta: {
      label: t('label'),
    },
    props: {
      placeholder: t('placeholder'),
      hint: t('hint'),
    },
    events: {},
    validators: [],
    styles: {},
  },
  design: {
    propsConfig: {
      placeholder: { label: t('props.placeholder') },
      hint: { label: t('props.hint') },
    },
    validatorsConfig: {
      required: true,
      minLength: true,
      maxLength: true,
    },
  },
})
