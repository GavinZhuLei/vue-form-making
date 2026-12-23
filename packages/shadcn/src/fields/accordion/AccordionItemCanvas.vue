<script setup lang="ts">
import { computed, inject } from 'vue'
import { FIELD_CONTAINER_CONTEXT_KEY, type FieldContainerContext } from '@form-making/core'
import { normalizeFieldState } from '@form-making/core/internal/expression'
import { AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent } from '@form-making/ui'
import { EyeOff, LockKeyhole } from 'lucide-vue-next'
import { ACCORDION_LAST_ITEM } from './canvasContext'
import { useAccordionDesignLocale } from './useAccordionDesignLocale'
import type { AccordionItemProps } from './types'

defineOptions({ name: 'FmAccordionItemCanvas', inheritAttrs: false })
defineProps<AccordionItemProps>()

const context = inject<FieldContainerContext>(FIELD_CONTAINER_CONTEXT_KEY)!
const t = useAccordionDesignLocale()
const lastItem = inject(ACCORDION_LAST_ITEM)

const hidden = computed(() => normalizeFieldState(context.node.state?.hidden).enabled)
const disabled = computed(() => normalizeFieldState(context.node.state?.disabled).enabled)
</script>
<template>
  <AccordionItem :value="value" :class="lastItem === context.node.id ? undefined : 'last:border-b'">
    <!-- 标题按面板宽度排版，避免不换行文本参与画布的固有宽度计算。 -->
    <AccordionHeader class="pointer-events-auto [contain:inline-size]">
      <AccordionTrigger
        class="[&>span]:flex-1 [&>span]:overflow-hidden"
        @click.stop="context.design?.select(context.node.id)"
      >
        <span class="flex min-w-0 items-center gap-1.5">
          <span class="truncate">{{ label }}</span>
          <EyeOff v-if="hidden" class="shrink-0" :size="14" :aria-label="t('hidden')" />
          <LockKeyhole v-if="disabled" class="shrink-0" :size="14" :aria-label="t('disabled')" />
        </span>
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>
      <!-- 实例样式继续作用于正文，标题不继承正文的内边距等配置。 -->
      <div v-bind="$attrs" class="fm-accordion-item min-w-0"><slot /></div>
    </AccordionContent>
  </AccordionItem>
</template>
