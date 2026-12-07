<script setup lang="ts">
import type { ButtonProps } from 'element-plus/es/components/button/index'
import ElButton from 'element-plus/es/components/button/src/button2'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-button.css'
import { elementSizes, type FieldSize } from '../../utils/size'

withDefaults(
  defineProps<
    { invalid?: boolean } & {
      modelValue?: unknown
      id?: string
      label?: string
      type?: ButtonProps['type']
      plain?: boolean
      round?: boolean
      circle?: boolean
      text?: boolean
      link?: boolean
      size?: FieldSize
      disabled?: boolean
    }
  >(),
  { modelValue: undefined, id: undefined, label: '', type: 'default', size: 'md' },
)

const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <ElButton
    :id="id"
    native-type="button"
    :type="type"
    :plain="plain"
    :round="round"
    :circle="circle"
    :text="text"
    :link="link"
    :size="elementSizes[size]"
    :disabled="disabled"
    @click="emit('click', $event)"
  >
    <slot>{{ label }}</slot>
  </ElButton>
</template>
