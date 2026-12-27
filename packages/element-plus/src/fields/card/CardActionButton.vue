<script setup lang="ts">
import { computed } from 'vue'
import type { ActionButton } from '@form-making/core'
import ButtonControl from '../button/ButtonControl.vue'
import 'element-plus/theme-chalk/el-button.css'
import type { FieldSize } from '../../utils/size'

defineOptions({ name: 'FmElementCardActionButton' })
const props = defineProps<{
  action: ActionButton
  label: string
  size?: FieldSize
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

  return props.footer ? { ...appearance, circle: false } : appearance
})
</script>
<template>
  <ButtonControl
    v-bind="appearance"
    native-type="button"
    :size="size ?? 'md'"
    :label="label"
    :disabled="disabled"
    :data-card-action-id="action.id"
    :aria-label="label"
    ><span
      :class="!footer && action.props?.circle === true ? 'fm-card-circle-label' : undefined"
      :title="label"
      >{{ label }}</span
    ></ButtonControl
  >
</template>
<style scoped>
.fm-card-circle-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
