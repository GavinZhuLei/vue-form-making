<script setup lang="ts">
import type { FormSize } from '@form-making/ui'

defineOptions({
  name: 'FmGroupControl',
  inheritAttrs: false,
})

defineProps<
  { invalid?: boolean } & {
    id?: string
    modelValue?: unknown
    size?: FormSize
  }
>()
</script>

<template>
  <div :id="id" v-bind="$attrs" role="group" class="w-full fm-item-list">
    <slot />
  </div>
</template>
