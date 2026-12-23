<script setup lang="ts">
import { computed, inject } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type ActionButton,
} from '@form-making/core'
import { Ellipsis } from 'lucide-vue-next'
import { Button, Card, DropdownMenuItem } from '@form-making/ui'
import { useRendererLocale } from '@form-making/renderer/shared'
import { cardActionButton } from './actionArea'
import type { CardLayoutProps } from './index'

defineOptions({ name: 'FmCardLayoutControl', inheritAttrs: false })

const props = defineProps<
  CardLayoutProps & {
    id?: string
    modelValue?: unknown
    disabled?: boolean
    actionButtons?: ActionButton[]
  }
>()
const emit = defineEmits<{ actionClick: [buttonId: string] }>()

const { t } = useRendererLocale()
const context = inject<FieldContainerContext | undefined>(FIELD_CONTAINER_CONTEXT_KEY, undefined)

const headerActions = computed(() =>
  props.actionButtons?.filter(({ props }) => props?.position === 'header'),
)
const footerActions = computed(() =>
  props.actionButtons?.filter(({ props }) => props?.position === 'footer'),
)

function buttonProps(action: ActionButton) {
  const { position: _position, ...buttonProps } = action.props ?? {}

  return buttonProps
}

const actionLabel = (action: ActionButton) =>
  (typeof action.props?.label === 'string' ? action.props.label.trim() : '') || t('event.button')

const designing = computed(() => context?.surface === 'design')
const cardPadding = computed(() => (Number.isFinite(props.padding) ? props.padding : 16))
</script>

<template>
  <Card
    v-bind="$attrs"
    :id="id"
    :title="title"
    :description="description"
    :size="size"
    role="group"
    :aria-label="$attrs['aria-label'] || title || undefined"
    class="fm-card-layout w-full"
    :padding="cardPadding"
    :header-actions-collapse="headerActionsCollapse ?? false"
    :footer-actions-layout="footerActionsLayout ?? 'vertical'"
  >
    <template v-if="headerActions?.length" #extra-trigger="{ size: actionSize }">
      <Button
        variant="ghost"
        data-card-more
        :size="actionSize"
        :disabled="disabled"
        :inert="designing || undefined"
        :aria-label="t('event.moreActions')"
      >
        <Ellipsis aria-hidden="true" />
      </Button>
    </template>
    <template v-if="headerActions?.length" #extra="{ mode, size: actionSize }">
      <template v-for="action in headerActions" :key="action.id">
        <DropdownMenuItem
          v-if="mode === 'menu'"
          :data-card-action-id="action.id"
          :disabled="disabled"
          :variant="action.props?.variant === 'destructive' ? 'destructive' : 'default'"
          class="whitespace-normal break-words"
          @select="emit('actionClick', action.id)"
        >
          {{ actionLabel(action) }}
        </DropdownMenuItem>
        <component
          :is="cardActionButton.component"
          v-else
          v-bind="buttonProps(action)"
          :label="actionLabel(action)"
          :as="mode === 'measure' ? 'span' : undefined"
          :data-card-action-id="mode === 'inline' ? action.id : undefined"
          :data-card-action-measure="mode === 'measure' ? action.id : undefined"
          :size="actionSize"
          :disabled="disabled"
          :inert="designing || undefined"
          @click="mode === 'inline' && emit('actionClick', action.id)"
        />
      </template>
    </template>
    <div class="fm-item-list">
      <slot />
    </div>
    <template v-if="footerActions?.length" #footer="{ size: actionSize }">
      <component
        :is="cardActionButton.component"
        v-for="action in footerActions"
        v-bind="buttonProps(action)"
        :key="action.id"
        :label="actionLabel(action)"
        :data-card-action-id="action.id"
        :shape="action.props?.shape === 'circle' ? 'default' : action.props?.shape"
        :size="actionSize"
        :disabled="disabled"
        :inert="designing || undefined"
        @click="emit('actionClick', action.id)"
      />
    </template>
  </Card>
</template>
