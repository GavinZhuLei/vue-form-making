<script setup lang="ts">
defineOptions({ name: 'FmInlineTableFrame' })
import { computed } from 'vue'
import { Form, ScrollArea, type FormSize } from '@form-making/ui'
import type { InlineSubFormProps } from './types'

const props = withDefaults(
  defineProps<{
    size?: FormSize
    verticalBorder?: boolean
    verticalAlign?: InlineSubFormProps['verticalAlign']
    canvas?: boolean
    fixedColumns?: boolean
  }>(),
  {
    size: 'md',
    verticalBorder: false,
    verticalAlign: 'top',
    canvas: false,
    fixedColumns: false,
  },
)

const density = computed(
  () =>
    ({
      // 表头高度与 footer 的按钮高度加上下各 4px 留白一致，字号跟随 FormItem 标签。
      xs: { header: '32px', padding: '2px', font: '12px', labelFont: '12px', spacing: '6px' },
      sm: { header: '36px', padding: '4px', font: '12px', labelFont: '13px', spacing: '7px' },
      md: { header: '40px', padding: '6px', font: '14px', labelFont: '14px', spacing: '8px' },
      lg: { header: '44px', padding: '8px', font: '14px', labelFont: '14px', spacing: '9px' },
    })[props.size],
)
</script>
<template>
  <Form
    tag="div"
    :size="size"
    class="fm-inline-table w-full min-w-0"
    :class="
      [
        verticalBorder ? 'rounded-md border' : undefined,
        canvas || fixedColumns ? 'grid grid-cols-[auto_minmax(0,1fr)_auto]' : undefined,
        canvas ? 'el-table' : undefined,
      ]
        .filter(Boolean)
        .join(' ')
    "
    :data-canvas="canvas"
    :data-has-footer="Boolean($slots.footer)"
    :data-fixed-columns="fixedColumns"
    role="group"
    data-sub-form="inline"
    :data-size="size"
    :data-vertical-border="verticalBorder"
    :data-vertical-align="verticalAlign"
    :style="{
      '--fm-sub-table-header-height': density.header,
      '--fm-sub-table-cell-padding': density.padding,
      '--fm-sub-table-font-size': density.font,
      '--fm-sub-table-label-font-size': density.labelFont,
      '--fm-sub-table-spacing': density.spacing,
      '--fm-sub-table-body-vertical-align': verticalAlign === 'center' ? 'middle' : verticalAlign,
      '--fm-sub-table-body-justify': { top: 'flex-start', center: 'center', bottom: 'flex-end' }[
        verticalAlign
      ],
    }"
  >
    <slot v-if="canvas || fixedColumns" name="leading" />
    <ScrollArea
      v-if="canvas || fixedColumns"
      orientation="horizontal"
      type="hover"
      class="fm-sub-table-viewport w-full min-w-0 pointer-events-auto"
      :data-canvas-drop-feedback="canvas ? '' : undefined"
      :class="
        fixedColumns
          ? 'col-start-2 row-span-full grid grid-rows-subgrid'
          : canvas
            ? 'col-start-2'
            : undefined
      "
      :viewport-class="fixedColumns ? 'row-span-full grid grid-rows-subgrid !h-auto' : undefined"
      :as-child="canvas || fixedColumns"
    >
      <div
        v-if="canvas"
        class="fm-sub-form-columns flex min-w-full items-stretch"
        data-sortable-direction="horizontal"
      >
        <slot />
      </div>
      <slot v-else />
    </ScrollArea>
    <!-- 填写态由原生 ElTable 管理横向滚动，避免外层内容宽度破坏固定列定位。 -->
    <slot v-else />
    <slot v-if="canvas || fixedColumns" name="trailing" />
    <div
      v-if="$slots.footer"
      class="border-t border-border"
      :class="canvas || fixedColumns ? 'col-span-full' : undefined"
    >
      <slot name="footer" />
    </div>
  </Form>
</template>
<style scoped>
.fm-inline-table {
  font-size: var(--fm-sub-table-font-size);
  border-color: var(--el-border-color-lighter);
}
/* 固定栏与滚动列共同沿外框圆角裁切，字段操作栏由画布的裁剪补偿保持可见。 */
.fm-inline-table[data-canvas='true'],
.fm-inline-table[data-fixed-columns='true'] {
  overflow: hidden;
}
/* 虚线包住固定宽度的滚动视口，宽列始终在框内滚动。 */
.fm-inline-table[data-canvas='true'] > .fm-sub-table-viewport {
  border: 1px dashed var(--color-border);
  border-radius: var(--radius);
}
.fm-inline-table :deep(.fm-sub-form-columns.canvas-control-sortable-host::after) {
  display: none;
}
.fm-inline-table[data-canvas='true'] > .fm-sub-table-viewport[data-drop-allowed='true'] {
  border-color: color-mix(in oklab, var(--color-ring) 70%, var(--color-border));
}
/* 滚动区域沿外框圆角裁切，避免勾选列表头背景覆盖边框。 */
.fm-inline-table > .fm-sub-table-viewport {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.fm-inline-table > .fm-sub-table-viewport:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}
.fm-inline-table :deep(.fm-sub-table-header) {
  height: var(--fm-sub-table-header-height);
  padding: 0 var(--fm-sub-table-spacing);
  font-size: var(--fm-sub-table-label-font-size);
  font-weight: 600;
  line-height: 23px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--el-table-header-text-color);
  /* 画布继承原生 ElTable 的主题变量，与填写态保持一致。 */
  background: var(--el-table-header-bg-color);
}
/* 设计器与填写页共用 footer 密度，提示文字继承当前尺寸，图标由 Button 管理。 */
.fm-inline-table :deep(.fm-sub-table-footer) {
  min-height: var(--fm-sub-table-header-height);
  padding: 4px 0;
  gap: var(--fm-sub-table-spacing);
  font-size: var(--fm-sub-table-font-size);
}
.fm-inline-table :deep(.fm-sub-table-cell) {
  padding: var(--fm-sub-table-cell-padding) 8px;
}
/* 字段根已经消费 styles.padding，单元格不再叠加留白。 */
.fm-inline-table :deep(.fm-sub-table-field-cell) {
  padding: 0;
}
/* 填写页按整行高度对齐；画布将正文列拉伸后使用相同的对齐配置。 */
.fm-inline-table :deep(td.fm-sub-table-cell) {
  vertical-align: var(--fm-sub-table-body-vertical-align);
}
.fm-inline-table[data-canvas='true'] :deep(.fm-sub-table-canvas-cell) {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: var(--fm-sub-table-body-justify);
}
/* 勾选框在与操作按钮等高的区域内居中，让两侧中心线随 size 和正文对齐同步。 */
.fm-inline-table :deep(.fm-sub-table-selection-control) {
  display: flex;
  height: calc(var(--fm-sub-table-header-height) - 8px);
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
}
.fm-inline-table[data-vertical-border='true'] :deep(.fm-sub-table-column) {
  border-right: 1px solid var(--el-table-border-color);
}
.fm-inline-table :deep(.fm-sub-form-columns > .canvas-node) {
  flex: 1 0 160px;
  margin-bottom: 0;
  min-width: 0;
}
/* 拖入的物料占位不沿用按钮高度和画布行间距，沿表格整行拉伸。 */
.fm-inline-table
  :deep(.fm-sub-form-columns > .fm-sortable-placeholder[data-drag-preview='placeholder']),
.fm-inline-table :deep(.fm-sub-form-columns > .palette-item.fm-sortable-placeholder) {
  height: auto !important;
  min-height: 2rem;
  width: 160px;
  flex: 1 0 160px;
  align-self: stretch;
  margin-block: 0 !important;
}
.fm-inline-table :deep(.fm-sub-form-columns > .canvas-node[data-sub-table-fixed-width='true']) {
  flex: 0 0 auto;
}

/* 列宽由表格管理，限制字段根宽度，防止显式宽度叠加单元格内边距后越界。 */
.fm-inline-table :deep(.fm-sub-table-cell [data-slot='form-item']) {
  max-width: 100%;
}

.fm-inline-table[data-canvas='true'] :deep(.fm-sub-table-header),
.fm-inline-table > .border-t {
  border-color: var(--el-border-color-lighter);
}
.fm-inline-table[data-canvas='true'] :deep(.fm-sub-table-actions) {
  position: relative;
  z-index: 1;
  background: var(--el-table-bg-color);
  border-left: var(--el-table-border);
}
</style>
