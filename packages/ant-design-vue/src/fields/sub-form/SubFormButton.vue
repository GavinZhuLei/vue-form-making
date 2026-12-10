<script setup lang="ts">
defineOptions({ inheritAttrs: false })
import NativeButton from 'ant-design-vue/es/button'
import { useAntSize } from '../../utils/useAntTheme'
import type { FormSize } from '@form-making/ui'

const props = defineProps<{
  size?: FormSize
  variant?: string
  disabled?: boolean
  iconOnly?: boolean
}>()

const size = useAntSize(() => (props.size === 'xs' ? 'sm' : props.size))
</script>
<template>
  <NativeButton
    v-bind="$attrs"
    class="fm-ant-sub-form-button"
    :size="size"
    :type="variant === 'ghost' ? 'text' : 'default'"
    :disabled="disabled"
    html-type="button"
    :style="
      iconOnly
        ? { width: `${{ xs: 24, sm: 28, md: 32, lg: 36 }[props.size ?? 'md']}px`, padding: 0 }
        : undefined
    "
    ><slot
  /></NativeButton>
</template>
<style scoped>
.fm-ant-sub-form-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
:deep(svg) {
  width: 1em;
  height: 1em;
}
</style>
