<script setup lang="ts">
import type { ActionButton } from '@form-making/core'
import { ButtonGroup, ButtonGroupSeparator, type ButtonSize } from '@form-making/ui'
import ButtonControl from '../button/ButtonControl.vue'
import type { ButtonFieldProps } from '../button'
import type { ButtonGroupFieldProps } from './index'

defineOptions({ name: 'FmButtonGroupControl' })
defineProps<
  ButtonGroupFieldProps & {
    actionButtons?: ActionButton[]
    size?: ButtonSize
    disabled?: boolean
  }
>()

const emit = defineEmits<{ actionClick: [buttonId: string] }>()

function buttonProps(action: ActionButton): ButtonFieldProps {
  return action.props ?? {}
}

function needsSeparator(previous: ActionButton | undefined, current: ActionButton): boolean {
  const isSolid = (action: ActionButton) =>
    ['default', 'secondary', 'destructive'].includes(String(action.props?.variant ?? 'default'))

  return previous !== undefined && isSolid(previous) && isSolid(current)
}
</script>

<template>
  <ButtonGroup :orientation="orientation">
    <template v-for="(action, index) in actionButtons" :key="action.id">
      <ButtonGroupSeparator
        v-if="needsSeparator(actionButtons?.[index - 1], action)"
        :orientation="orientation === 'vertical' ? 'horizontal' : 'vertical'"
      />
      <ButtonControl
        v-bind="buttonProps(action)"
        :size="size"
        :disabled="disabled"
        @click="!disabled && emit('actionClick', action.id)"
      />
    </template>
  </ButtonGroup>
</template>
