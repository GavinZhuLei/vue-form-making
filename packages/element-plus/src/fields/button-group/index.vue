<script setup lang="ts">
import type { ActionButton } from '@form-making/core'
import { ElButtonGroup } from 'element-plus/es/components/button/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-button-group.css'
import type { FieldSize } from '../../utils/size'
import ButtonControl from '../button/ButtonControl.vue'
import type { ButtonGroupFieldProps } from './index'

defineOptions({ name: 'FmElementButtonGroupControl' })
defineProps<
  ButtonGroupFieldProps & {
    actionButtons?: ActionButton[]
    size?: FieldSize
    disabled?: boolean
  }
>()

const emit = defineEmits<{ actionClick: [buttonId: string] }>()
</script>

<template>
  <ElButtonGroup :direction="direction">
    <ButtonControl
      v-for="action in actionButtons"
      :key="action.id"
      v-bind="action.props ?? {}"
      :size="size"
      :disabled="disabled"
      @click="!disabled && emit('actionClick', action.id)"
    />
  </ElButtonGroup>
</template>
