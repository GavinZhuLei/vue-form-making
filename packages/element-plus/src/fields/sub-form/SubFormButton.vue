<script setup lang="ts">
import { ElButton } from 'element-plus/es/components/button/index'
import 'element-plus/theme-chalk/el-button.css'
import { elementSizes, type FieldSize } from '../../utils/size'

defineProps<{ size?: FieldSize; variant?: string; disabled?: boolean; iconOnly?: boolean }>()
</script>
<template>
  <ElButton
    :size="elementSizes[size ?? 'md']"
    :style="
      iconOnly
        ? { width: `${{ xs: 24, sm: 28, md: 32, lg: 36 }[size ?? 'md']}px`, padding: 0 }
        : undefined
    "
    text
    :disabled="disabled"
    native-type="button"
    ><slot
  /></ElButton>
</template>
<style scoped>
.el-button {
  margin-left: 0;
}
.el-button :deep(svg) {
  width: 1em;
  height: 1em;
}
</style>
