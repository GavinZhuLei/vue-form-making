<script setup lang="ts">
import { vSectionPadding } from '../../utils/section-padding'
import { computed, inject, normalizeStyle, useAttrs } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  resolveLocalStyleClass,
  resolveContainerStyles,
  type FieldContainerContext,
  type FieldContainerSlotProps,
} from '@form-making/core'
import { CONTROL_TEXT_SIZE_CLASS, useConfigProvider, VirtualList } from '@form-making/ui'
import NativeCard from 'ant-design-vue/es/card'
import Button from './SubFormButton.vue'
import { useAntTheme } from '../../utils/useAntTheme'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import type { CardSubFormProps } from './types'
import SubFormRowActions from './SubFormRowActions.vue'
import { useRendererLocale } from '@form-making/renderer/shared'

defineOptions({ name: 'AntCardSubFormControl', inheritAttrs: false })

const props = withDefaults(defineProps<{ invalid?: boolean } & CardSubFormProps>(), {
  allowAdd: true,
  allowDelete: true,
  allowCopy: true,
  allowSort: true,
})
defineSlots<{
  default?: (props: FieldContainerSlotProps) => unknown
  record?: (props: FieldContainerSlotProps) => unknown
}>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!
const attrs = useAttrs()
const antTheme = useAntTheme()
const { t } = useRendererLocale()
const { size: contextSize } = useConfigProvider()

const emptyTextSizeClass = computed(() => CONTROL_TEXT_SIZE_CLASS[props.size ?? contextSize.value])
const designing = computed(() => context.surface === 'design')
const containerPadding = computed(
  () => resolveContainerStyles(context.node.containerStyles).padding,
)
const cardClasses = computed(() =>
  [
    ...(context.node.containerStyleClass ?? []),
    resolveLocalStyleClass(context.node.id, 'container'),
  ].join(' '),
)
const groupClasses = computed(() => {
  const classes = attrs.class
  const containerClasses = [
    ...(context.node.containerStyleClass ?? []),
    resolveLocalStyleClass(context.node.id, 'container'),
  ]

  return typeof classes === 'string'
    ? classes
        .split(/\s+/)
        .filter((name) => !containerClasses.includes(name))
        .join(' ')
    : classes
})
const appearance = computed(() => {
  const normalized = normalizeStyle(attrs.style)
  const styles: Record<string, string | number> = typeof normalized === 'object' ? normalized : {}
  const resolved: Record<string, string | number> = {
    ...resolveContainerStyles(context.node.containerStyles),
    ...styles,
  }
  const { width, minWidth, maxWidth, 'min-width': cssMinWidth, 'max-width': cssMaxWidth } = resolved

  // 卡片由样式表决定尺寸，新增按钮使用同一父容器作为百分比计算基准。
  return {
    size: { width, minWidth: cssMinWidth ?? minWidth, maxWidth: cssMaxWidth ?? maxWidth },
    // 卡片尺寸遵循样式表级联，不能以内联默认值覆盖类样式和条件规则。
    card: styles,
  }
})
// 设计态只展示一份模板，填写态按稳定记录标识复用卡片和内部控件。
const records = computed(() =>
  designing.value ? [{ key: 'template', value: {} }] : context.records,
)

const measurementFields = computed<FieldContainerContext['fields']>((previous) => {
  const next = context.fields

  return previous &&
    previous.length === next.length &&
    next.every((field, index) => field === previous[index])
    ? previous
    : next
})
const measurementVersion = computed(() => [
  props.size,
  measurementFields.value,
  context.node.containerStyles,
  cardClasses.value,
])
</script>

<template>
  <div
    v-bind="{ ...$attrs, class: groupClasses, style: undefined }"
    class="w-full min-w-0 space-y-3"
    role="group"
    data-sub-form="card"
  >
    <NativeConfigProvider :theme="antTheme">
      <VirtualList
        as="template"
        :items="records"
        :measurement-version="measurementVersion"
        :item-key="(record) => record.key"
        :enabled="!designing"
        :estimate-size="200"
        :gap="12"
      >
        <template #default="{ item: record, index }">
          <NativeCard
            v-section-padding
            size="small"
            class="fm-record-card w-full max-w-full min-w-0"
            :class="cardClasses"
            :style="{
              ...appearance.card,
            }"
            :data-record-key="designing ? undefined : record.key"
          >
            <template #title>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span>{{ t('subForm.recordTitle', { index: index + 1 }) }}</span>
                <SubFormRowActions
                  v-if="allowCopy || allowDelete || allowSort"
                  data-canvas-hover-ignore
                  size="sm"
                  :allow-copy="allowCopy"
                  :allow-delete="allowDelete"
                  :allow-sort="allowSort"
                  :can-add="context.canAdd"
                  :can-remove="context.canRemove"
                  :disabled="designing || context.disabled"
                  :first="index === 0"
                  :last="index === records.length - 1"
                  @copy="context.copy(record.key)"
                  @remove="context.remove(record.key)"
                  @up="context.move(record.key, index - 1)"
                  @down="context.move(record.key, index + 1)"
                />
              </div>
            </template>
            <div class="fm-item-list">
              <slot v-if="designing" />
              <slot v-else name="record" :record-key="record.key" />
            </div>
          </NativeCard>
        </template>
      </VirtualList>
      <div
        v-if="!records.length"
        :style="appearance.size"
        class="max-w-full px-6 py-3 text-center text-muted-foreground"
        :class="emptyTextSizeClass"
      >
        {{ t('subForm.empty') }}
      </div>
      <Button
        v-if="allowAdd"
        variant="outline"
        class="w-full max-w-full"
        :style="appearance.size"
        :size="size"
        :disabled="designing || !context.canAdd"
        @click="context.add()"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        {{ addText }}
      </Button>
    </NativeConfigProvider>
  </div>
</template>

<style scoped>
/* 从 Schema 和公共解析器获取内边距，保持低优先级以允许用户样式覆盖。 */
:deep(:where(.fm-record-card)) {
  padding: v-bind(containerPadding);
}

/* 保留父级 space-y 和调用方显式外边距，不重复写入固定间距。 */
:deep(.fm-record-card) {
  margin-block: revert-layer;
}

/* 根节点保留真实级联，分区抵消外壳重复留白，不影响边框和原生尺寸。 */
:deep(.fm-record-card > .ant-card-head),
:deep(.fm-record-card > .ant-card-body) {
  padding: var(--fm-section-padding-top, 0px) var(--fm-section-padding-right, 0px)
    var(--fm-section-padding-bottom, 0px) var(--fm-section-padding-left, 0px);
  margin-left: calc(-1 * var(--fm-section-padding-left, 0px));
  margin-right: calc(-1 * var(--fm-section-padding-right, 0px));
}
:deep(.fm-record-card > .ant-card-head) {
  margin-top: calc(-1 * var(--fm-section-padding-top, 0px));
}
:deep(.fm-record-card > .ant-card-body) {
  margin-bottom: calc(-1 * var(--fm-section-padding-bottom, 0px));
}
</style>
