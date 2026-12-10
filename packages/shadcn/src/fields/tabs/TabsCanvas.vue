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
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from '@form-making/ui'
import { paneProps } from './structure'
import { measureTabOutline } from './canvasOutline'
import type { TabsFieldProps } from './types'
import { useTabsDesignLocale } from './useTabsDesignLocale'

defineOptions({ name: 'FmTabsCanvas' })
const props = defineProps<TabsFieldProps>()
defineSlots<{ default?: (request: FieldContainerSlotProps) => unknown }>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!

const design = context.design

const t = useTabsDesignLocale()

const current = ref<string>()
const root = ref<HTMLElement | null>(null)
const viewport = ref<HTMLElement | null>(null)
const outline = ref<{ paneId: string; path: string; viewBox: string }>()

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
const selectedPaneId = computed(
  () =>
    panes.value.find((pane) => pane.id === design?.selectedNodeId && pane.value === active.value)
      ?.id,
)
const selectedOutline = computed(() =>
  outline.value?.paneId === selectedPaneId.value ? outline.value : undefined,
)

watch(
  [root, viewport, selectedPaneId, panes, () => props.orientation, () => props.variant],
  ([element, strip, paneId], _, onCleanup) => {
    if (!element || !strip || !paneId) {
      outline.value = undefined

      return
    }

    const trigger = Array.from(
      strip.querySelectorAll<HTMLElement>('[data-canvas-hover-proxy]'),
    ).find((tab) => tab.dataset.canvasHoverProxy === paneId)
    const panel = Array.from(
      element.querySelectorAll<HTMLElement>(':scope > [data-slot="tabs"] > [data-canvas-tab-pane]'),
    ).find((tab) => tab.dataset.canvasTabPane === paneId)
    if (!trigger || !panel) {
      outline.value = undefined

      return
    }

    let frame = 0

    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const pane = panel.querySelector<HTMLElement>('.fm-tab-pane')
        if (panel.hidden || !pane) {
          outline.value = undefined

          return
        }

        resize?.observe(pane)
        presentation.observe(pane, attributes)
        const measured = measureTabOutline(
          element,
          strip,
          trigger,
          pane,
          props.orientation === 'vertical',
        )

        outline.value = measured && { paneId, ...measured }
      })
    }

    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : undefined

    for (const observed of [element, strip, trigger.parentElement, trigger, panel]) {
      if (observed) resize?.observe(observed)
    }

    // 系统圆角变化可能不改变布局尺寸，也要刷新描边曲线。
    const presentation = new MutationObserver(schedule)
    const attributes = { attributeFilter: ['class', 'style'] }

    for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
      presentation.observe(ancestor, attributes)
    }

    presentation.observe(trigger, attributes)
    // 切换时正文插槽和可见状态可能分开提交，提交后再测量同一个页签。
    presentation.observe(panel, { childList: true, attributeFilter: ['hidden'] })
    strip.addEventListener('scroll', schedule, { passive: true })
    schedule()
    onCleanup(() => {
      cancelAnimationFrame(frame)
      resize?.disconnect()
      presentation.disconnect()
      strip.removeEventListener('scroll', schedule)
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

function select(value: string | number): void {
  const pane = panes.value.find((item) => item.value === value)
  if (!pane) return

  current.value = pane.value
  if (design?.selectedNodeId !== pane.id) design?.select(pane.id)
}
</script>

<template>
  <div ref="root" class="fm-tabs-layout relative min-w-0" :data-variant="variant ?? 'default'">
    <TabsRoot
      :model-value="active"
      :orientation="orientation"
      :unmount-on-hide="false"
      appearance="shadcn"
      @update:model-value="select"
    >
      <div
        ref="viewport"
        data-slot="tabs-viewport"
        data-canvas-interactive
        :data-variant="variant ?? 'default'"
        class="pointer-events-auto"
      >
        <TabsList :variant="variant" :aria-label="t('title')">
          <TabsTrigger
            v-for="pane in panes"
            :key="pane.id"
            :value="pane.value"
            :data-canvas-hover-proxy="pane.id"
            :data-canvas-tab-selected="pane.id === selectedOutline?.paneId ? '' : undefined"
            @click.stop="select(pane.value)"
          >
            <span class="truncate">{{ pane.label }}</span>
            <EyeOff v-if="pane.hidden" class="fm-tabs-state-icon" :size="14" aria-hidden="true" />
            <span v-if="pane.hidden" class="sr-only">{{ pane.hidden }}</span>
            <LockKeyhole
              v-if="pane.disabled"
              class="fm-tabs-state-icon"
              :size="14"
              aria-hidden="true"
            />
            <span v-if="pane.disabled" class="sr-only">{{ pane.disabled }}</span>
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent
        v-for="pane in panes"
        :key="pane.id"
        :value="pane.value"
        class="pointer-events-auto"
        :data-canvas-tab-pane="pane.id"
        :data-canvas-hover-proxy="pane.id"
        :data-canvas-custom-selection-outline="pane.id === selectedOutline?.paneId ? '' : undefined"
        @click.self.stop="select(pane.value)"
      >
        <slot v-if="pane.value === active" :field-id="pane.id" />
      </TabsContent>
    </TabsRoot>
    <svg
      v-if="selectedOutline"
      data-canvas-tab-outline
      aria-hidden="true"
      focusable="false"
      class="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
      :viewBox="selectedOutline.viewBox"
      preserveAspectRatio="none"
    >
      <path
        :d="selectedOutline.path"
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
  [data-slot='tabs-trigger'][data-canvas-hover-proxy][data-hovered='true']:not(
      [data-canvas-tab-selected]
    )
),
:deep([data-canvas-tab-pane][data-hovered='true']:not([data-canvas-custom-selection-outline])) {
  outline: 1px dashed var(--ring);
  outline-offset: -1px;
}
.fm-tabs-state-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
</style>
