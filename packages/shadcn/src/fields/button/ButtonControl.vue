<script setup lang="ts">
import { computed, shallowRef, toRaw, useTemplateRef, watch } from 'vue'
import { Button, type ButtonShape, type ButtonSize, type ButtonVariant } from '@form-making/ui'
import { useCatalogIcon, useRendererLocale } from '@form-making/renderer/shared'

/**
 * 按钮仅触发点击事件；提交表单由事件动作配置。
 *
 * FormRenderer 会把 meta 中的 label 用 FormItem 的 label 表达; 按钮上的文字直接读 props.label,
 * 因为按钮的 label 不同于表单项的 label (前者是按钮上的可见文本, 后者是字段说明).
 */
const props = defineProps<
  { invalid?: boolean } & {
    modelValue?: unknown
    id?: string
    label?: string
    icon?: string
    variant?: ButtonVariant
    shape?: ButtonShape
    size?: ButtonSize
    disabled?: boolean
  }
>()
const emit = defineEmits<{ (e: 'click', event: MouseEvent): void }>()

const { t } = useRendererLocale()
const selectedIcon = useCatalogIcon(() => props.icon)

const iconComponent = computed(() => toRaw(selectedIcon.value?.component))

const iconImage = useTemplateRef<HTMLImageElement>('iconImage')

const loadedImage = shallowRef<HTMLImageElement | null>(null)

watch(iconImage, (image) => {
  // 已完成的图片可能在客户端接管前就触发了加载事件。
  loadedImage.value = image?.complete && image.naturalWidth > 0 ? image : null
})

const showIcon = computed(
  () =>
    !!iconComponent.value || (iconImage.value !== null && iconImage.value === loadedImage.value),
)
const displayLabel = computed(() =>
  props.icon && !selectedIcon.value && !props.label?.trim() ? t('event.button') : props.label,
)
const iconOnly = computed(() =>
  selectedIcon.value ? props.shape === 'circle' || !props.label?.trim() : undefined,
)
const iconOnlyLabel = computed(() =>
  iconOnly.value
    ? props.label?.trim() || selectedIcon.value?.label.trim() || t('event.button')
    : undefined,
)
</script>

<template>
  <Button
    :id="id"
    type="button"
    :variant="variant ?? 'default'"
    :shape="shape"
    :size="size ?? 'md'"
    :disabled="disabled"
    :icon-only="iconOnly"
    :aria-label="iconOnlyLabel"
    :title="iconOnlyLabel"
    @click="(event: MouseEvent) => emit('click', event)"
  >
    <span
      v-if="selectedIcon"
      v-show="showIcon"
      data-slot="catalog-icon"
      aria-hidden="true"
      class="pointer-events-none inline-flex size-4 shrink-0 items-center justify-center empty:hidden [&>svg]:size-full"
      :class="{ peer: showIcon }"
    >
      <component :is="iconComponent" v-if="iconComponent" focusable="false" />
      <img
        v-else
        :key="selectedIcon.src"
        ref="iconImage"
        :src="selectedIcon.src"
        alt=""
        class="size-full object-contain"
        draggable="false"
        @load="loadedImage = iconImage"
        @error="loadedImage = null"
      />
    </span>
    <template v-if="!iconOnly">
      <span v-if="shape === 'circle'" class="min-w-0 truncate" :title="displayLabel">{{
        displayLabel
      }}</span>
      <template v-else>{{ displayLabel }}</template>
    </template>
    <!-- 异步组件的占位注释会使图标容器匹配 :empty。 -->
    <span v-else class="min-w-0 truncate peer-not-empty:hidden">{{ iconOnlyLabel }}</span>
  </Button>
</template>
