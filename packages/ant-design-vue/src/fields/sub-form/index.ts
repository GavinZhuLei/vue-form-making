import { Table2 } from 'lucide-vue-next'
import { createSubFormField } from './factory'
import { CardSubFormIcon } from './icons'
import InlineSubFormControl from './InlineSubFormControl.vue'
import CardSubFormControl from './CardSubFormControl.vue'

export const inlineSubFormField = createSubFormField('inline', InlineSubFormControl, {
  icon: Table2,
})

export const cardSubFormField = createSubFormField('card', CardSubFormControl, {
  icon: CardSubFormIcon,
})
export { InlineSubFormControl, CardSubFormControl }
export type { InlineSubFormProps, CardSubFormProps } from './types'
