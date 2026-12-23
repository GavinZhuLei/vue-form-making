<script setup lang="ts">
import { computed, inject } from 'vue'
import { FIELD_CONTAINER_CONTEXT_KEY, type FieldContainerContext } from '@form-making/core'
import { normalizeFieldState } from '@form-making/core/internal/expression'
import { EyeOff, LockKeyhole } from 'lucide-vue-next'
import { NATIVE_ACCORDION_STATE } from './canvasContext'
import { useAccordionDesignLocale } from './useAccordionDesignLocale'
import type { AccordionItemProps } from './types'
import NativeCollapse, { CollapsePanel as NativePanel } from 'ant-design-vue/es/collapse'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'

defineOptions({ name: 'FmAccordionItemCanvas', inheritAttrs: false })
const props = defineProps<AccordionItemProps>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!
const state = inject(NATIVE_ACCORDION_STATE)!
const t = useAccordionDesignLocale()

const first = computed(() => state.itemIds.value[0] === context.node.id)
const last = computed(() => state.itemIds.value.at(-1) === context.node.id)
const hidden = computed(() => normalizeFieldState(context.node.state?.hidden).enabled)
const disabled = computed(() => normalizeFieldState(context.node.state?.disabled).enabled)

const antTheme = useAntTheme()
const antLocale = useAntLocale()

function update(value: string | number | (string | number)[] | undefined) {
  const values = Array.isArray(value) ? value : value === undefined ? [] : [value]

  state.updatePanel(props.value, values.includes(props.value))
}

function select(event: MouseEvent) {
  const header = (event.target as HTMLElement).closest(
    '.el-collapse-item__header, .ant-collapse-header',
  )
  if (!header) return

  event.stopPropagation()
  if (context.design?.selectedNodeId !== context.node.id) context.design?.select(context.node.id)
}
</script>
<template>
  <div
    class="fm-accordion-item-canvas min-w-0"
    :data-first="first"
    :data-last="last"
    @click="select"
  >
    <NativeConfigProvider :theme="antTheme" :locale="antLocale">
      <NativeCollapse
        class="fm-native-accordion min-w-0 pointer-events-auto"
        :data-fm-accordion-background="state.background.value || undefined"
        :active-key="state.active.value"
        :destroy-inactive-panel="false"
        @update:active-key="update"
      >
        <NativePanel :key="value" :force-render="true">
          <template #header>
            <span class="flex min-w-0 items-center gap-1.5 [contain:inline-size] flex-1">
              <span class="truncate">{{ label }}</span>
              <EyeOff v-if="hidden" class="shrink-0" :size="14" :aria-label="t('hidden')" />
              <LockKeyhole
                v-if="disabled"
                class="shrink-0"
                :size="14"
                :aria-label="t('disabled')"
              />
            </span>
          </template>
          <!-- 字段实例样式只作用于正文，与填写态和 shadcn 保持一致。 -->
          <div v-bind="$attrs" class="fm-accordion-item min-w-0"><slot /></div>
        </NativePanel>
      </NativeCollapse>
    </NativeConfigProvider>
  </div>
</template>
