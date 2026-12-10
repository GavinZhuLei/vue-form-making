<script setup lang="ts">
defineOptions({ name: 'AntSubFormRowActions' })
import type { FormSize } from '@form-making/ui'
import Button from './SubFormButton.vue'
import { useRendererLocale } from '@form-making/renderer/shared'

withDefaults(
  defineProps<{
    size?: FormSize
    allowEdit?: boolean
    allowCopy?: boolean
    allowDelete?: boolean
    allowSort?: boolean
    canAdd?: boolean
    canRemove?: boolean
    disabled?: boolean
    first?: boolean
    last?: boolean
  }>(),
  { size: 'md' },
)
const emit = defineEmits<{ edit: []; copy: []; remove: []; up: []; down: [] }>()

const { t } = useRendererLocale()
</script>
<template>
  <div class="flex items-center justify-end gap-1">
    <Button
      v-if="allowEdit"
      variant="ghost"
      :size="size"
      icon-only
      :disabled="disabled"
      :aria-label="t('subForm.edit')"
      @click="emit('edit')"
      ><svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="m16 3 5 5-12 12-6 1 1-6Z" /></svg
    ></Button>
    <Button
      v-if="allowCopy"
      variant="ghost"
      :size="size"
      icon-only
      :disabled="disabled || !canAdd"
      :aria-label="t('subForm.copy')"
      @click="emit('copy')"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V4H4v12h4" /></svg
      ><span class="sr-only">{{ t('subForm.copy') }}</span>
    </Button>
    <template v-if="allowSort">
      <Button
        variant="ghost"
        :size="size"
        icon-only
        :disabled="disabled || first"
        :aria-label="t('subForm.up')"
        @click="emit('up')"
        ><svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="m6 12 6-6 6 6M12 6v14" /></svg
      ></Button>
      <Button
        variant="ghost"
        :size="size"
        icon-only
        :disabled="disabled || last"
        :aria-label="t('subForm.down')"
        @click="emit('down')"
        ><svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="m6 12 6 6 6-6M12 18V4" /></svg
      ></Button>
    </template>
    <Button
      v-if="allowDelete"
      variant="ghost"
      :size="size"
      icon-only
      :disabled="disabled || !canRemove"
      :aria-label="t('subForm.remove')"
      @click="emit('remove')"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" /></svg
      ><span class="sr-only">{{ t('subForm.remove') }}</span>
    </Button>
  </div>
</template>
