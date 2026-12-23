<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import { EyeOff, LockKeyhole } from 'lucide-vue-next'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type FieldContainerSlotProps,
  type FieldNode,
} from '@form-making/core'
import { normalizeFieldState } from '@form-making/core/internal/expression'
import {
  ElTabs as NativeTabs,
  ElTabPane as NativePane,
} from 'element-plus/es/components/tabs/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-tabs.css'
import 'element-plus/theme-chalk/el-tab-pane.css'
import { useElementTheme } from '../../utils/useElementTheme'

import { useCardDivider } from './useCardDivider'
import { paneProps } from './structure'
import type { TabsFieldProps } from './types'
import { measureTabOutline } from './canvasOutline'
import { useTabsDesignLocale } from './useTabsDesignLocale'

defineOptions({ name: 'FmTabsCanvas' })
const props = defineProps<TabsFieldProps>()
defineSlots<{ default?: (request: FieldContainerSlotProps) => unknown }>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!

const design = context.design

const t = useTabsDesignLocale()

const current = ref<string>()
const root = ref<HTMLElement>()
const outline = ref<{ path: string; viewBox: string; paneId: string }>()

const { themeClass, themeStyle } = useElementTheme()

const panes = computed(() =>
  context.fields.map((node) => {
    const hidden = normalizeFieldState(node.state?.hidden)
    const disabled = normalizeFieldState(node.state?.disabled)

    return {
      id: node.id,
      ...paneProps(node),
      hidden: hidden.enabled
        ? t(hidden.mode === 'expression' ? 'conditionalHidden' : 'hidden')
        : undefined,
      disabled: disabled.enabled
        ? t(disabled.mode === 'expression' ? 'conditionalDisabled' : 'disabled')
        : undefined,
    }
  }),
)
const active = computed(
  () =>
    panes.value.find((pane) => pane.value === current.value)?.value ??
    panes.value.find((pane) => pane.value === props.defaultActiveValue)?.value ??
    panes.value[0]?.value,
)

useCardDivider(
  root,
  () => props.type,
  () => props.tabPosition,
  () => active.value,
)

const selectedPaneId = computed(
  () =>
    panes.value.find((pane) => pane.id === design?.selectedNodeId && pane.value === active.value)
      ?.id,
)

watch(
  [root, selectedPaneId, () => props.tabPosition, () => props.type, () => panes.value],
  ([element, paneId], _, onCleanup) => {
    outline.value = undefined
    if (!element || !paneId) return

    let frame = 0

    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const label = Array.from(element.querySelectorAll<HTMLElement>('[data-tab-label]')).find(
          (el) => el.dataset.tabLabel === paneId,
        )
        const trigger = label?.closest<HTMLElement>('.el-tabs__item, .ant-tabs-tab')
        const pane = Array.from(
          element.querySelectorAll<HTMLElement>('[data-canvas-tab-pane]'),
        ).find((el) => el.dataset.canvasTabPane === paneId)
        const viewport = trigger?.closest<HTMLElement>('.el-tabs__nav-scroll, .ant-tabs-nav-wrap')
        if (!trigger || !pane || !viewport || !pane.getClientRects().length) {
          outline.value = undefined

          return
        }

        resize?.observe(trigger)
        resize?.observe(pane)
        const content = pane.querySelector<HTMLElement>('[data-tab-pane-content]') ?? pane
        const tabs = trigger.closest<HTMLElement>('.el-tabs')
        const card = props.type === 'card' || props.type === 'border-card'
        // 卡片描边包含原生正文分区的内边距，圆角仍取字段实际呈现值。
        const bounds = card
          ? tabs?.querySelector<HTMLElement>(':scope > .el-tabs__content')
          : content
        const titleShape = card
          ? tabs?.querySelector<HTMLElement>(
              props.type === 'card'
                ? ':scope > .el-tabs__header .el-tabs__nav'
                : ':scope > .el-tabs__header',
            )
          : trigger
        if (bounds) resize?.observe(bounds)

        const result = measureTabOutline(
          element,
          viewport,
          trigger,
          bounds ?? content,
          props.tabPosition,
          content,
          titleShape ?? trigger,
        )

        outline.value = result && { ...result, paneId }
      })
    }

    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : undefined

    resize?.observe(element)
    const mutation = new MutationObserver(measure)
    // 只监听原生布局与正文，避免 SVG 路径更新反复触发自身。
    const native = element.querySelector('.el-tabs, .ant-tabs')
    if (native)
      mutation.observe(native, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['style', 'class', 'hidden'],
      })

    const theme = new MutationObserver(measure)

    for (let parent: HTMLElement | null = element; parent; parent = parent.parentElement)
      theme.observe(parent, { attributes: true, attributeFilter: ['class', 'style'] })

    element.addEventListener('scroll', measure, true)
    measure()
    onCleanup(() => {
      cancelAnimationFrame(frame)
      resize?.disconnect()
      mutation.disconnect()
      theme.disconnect()
      element.removeEventListener('scroll', measure, true)
    })
  },
  { flush: 'post' },
)

function contains(node: FieldNode, id: string): boolean {
  return node.id === id || (node.children ?? node.items ?? []).some((child) => contains(child, id))
}

watch(
  () => design?.selectedNodeId,
  (id) => {
    if (!id) return

    const pane = context.fields.find((node) => contains(node, id))
    if (pane) current.value = paneProps(pane).value
  },
  { immediate: true },
)

function markTabControl(event: Event): void {
  // 只过滤页签和滚动按钮，页签栏留白可用于拖动画布上的整个布局。
  const control = (event.target as Element).closest(
    '.el-tabs__item, .el-tabs__nav-prev, .el-tabs__nav-next',
  )
  control?.setAttribute('data-canvas-interactive', '')
}

function onTabClick(event: MouseEvent): void {
  const trigger = (event.target as HTMLElement).closest('.el-tabs__item, .ant-tabs-tab')
  const label = trigger?.querySelector<HTMLElement>('[data-tab-label]')
  const pane = panes.value.find((item) => item.id === label?.dataset.tabLabel)
  if (!pane) return

  // 原生标签的留白也属于页签，不能冒泡后被宿主重新选中整个布局。
  event.stopPropagation()
  select(pane.value)
}

function select(value: string | number): void {
  const pane = panes.value.find((item) => item.value === value)
  if (!pane) return

  current.value = pane.value
  if (design?.selectedNodeId !== pane.id) design?.select(pane.id)
}
</script>

<template>
  <div
    ref="root"
    class="fm-tabs-layout fm-native-tabs-canvas relative min-w-0"
    @pointerdown.capture="markTabControl"
    @mousedown.capture="markTabControl"
    @touchstart.capture="markTabControl"
    @click.capture="onTabClick"
  >
    <NativeTabs
      class="fm-element-tabs min-w-0 pointer-events-auto"
      :class="themeClass"
      :style="themeStyle"
      :model-value="active"
      :type="type"
      :tab-position="tabPosition"
      @update:model-value="select"
    >
      <NativePane v-for="pane in panes" :key="pane.value" :name="pane.value">
        <template #label>
          <span
            :data-tab-label="pane.id"
            :data-canvas-hover-proxy="pane.id"
            :data-canvas-custom-selection-outline="outline?.paneId === pane.id ? '' : undefined"
            class="inline-flex items-center gap-1.5"
            @click.stop="select(pane.value)"
          >
            {{ pane.label }}
            <EyeOff
              v-if="pane.hidden"
              class="fm-tabs-state-icon"
              :size="14"
              aria-hidden="true"
            /><span v-if="pane.hidden" class="sr-only">{{ pane.hidden }}</span>
            <LockKeyhole
              v-if="pane.disabled"
              class="fm-tabs-state-icon"
              :size="14"
              aria-hidden="true"
            /><span v-if="pane.disabled" class="sr-only">{{ pane.disabled }}</span>
          </span>
        </template>
        <div
          v-if="pane.value === active"
          :data-canvas-tab-pane="pane.id"
          :data-canvas-hover-proxy="pane.id"
          :data-canvas-custom-selection-outline="outline?.paneId === pane.id ? '' : undefined"
          @click.self.stop="select(pane.value)"
        >
          <slot :field-id="pane.id" />
        </div>
      </NativePane>
    </NativeTabs>
    <svg
      v-if="outline"
      data-canvas-tab-outline
      aria-hidden="true"
      focusable="false"
      class="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
      :viewBox="outline.viewBox"
      preserveAspectRatio="none"
    >
      <path
        :d="outline.path"
        fill="none"
        stroke="var(--ring)"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  </div>
</template>
<style scoped>
:deep(
  :is(.el-tabs__item, .ant-tabs-tab):has([data-hovered='true']):not(
      :has([data-canvas-custom-selection-outline])
    )
),
[data-canvas-tab-pane][data-hovered='true']:not([data-canvas-custom-selection-outline]) {
  outline: 1px dashed var(--ring);
  outline-offset: -1px;
}
/* 高于宿主的缺省圆角，低于字段显式样式。 */
:where(.fm-native-tabs-canvas) :deep([data-tab-pane-content]) {
  border-radius: var(--radius);
}
.fm-tabs-state-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
</style>

<style>
@import './nativeTabs.css';
</style>
