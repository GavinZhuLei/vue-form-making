<script setup lang="ts">
import { computed } from 'vue'
import type { ActionButton } from '@form-making/core'
import ButtonControl from '../button/ButtonControl.vue'
import type { CardFieldProps } from './types'

defineOptions({ name: 'AntCardActionButton' })
const props = defineProps<{
  action: ActionButton
  label: string
  size?: CardFieldProps['size']
  disabled?: boolean
  footer?: boolean
}>()

const appearance = computed(() => {
  const {
    label: _label,
    position: _position,
    size: _size,
    disabled: _disabled,
    ...appearance
  } = props.action.props ?? {}

  return props.footer && appearance.shape === 'circle'
    ? { ...appearance, shape: 'default' }
    : appearance
})
</script>

<template>
  <ButtonControl
    v-bind="appearance"
    html-type="button"
    :size="size"
    :label="label"
    :disabled="disabled"
    :aria-label="label"
    :data-card-action-id="action.id"
  />
</template>
