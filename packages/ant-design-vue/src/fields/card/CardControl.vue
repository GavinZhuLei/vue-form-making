<script setup lang="ts">
import { computed, inject, type CSSProperties } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type ActionButton,
} from '@form-making/core'
import { useConfigProvider } from '@form-making/ui/provider'
import { useRendererLocale } from '@form-making/renderer/shared'
import NativeCard from 'ant-design-vue/es/card'
import NativeButton from 'ant-design-vue/es/button'
import NativeDropdown from 'ant-design-vue/es/dropdown'
import NativeMenu, { MenuItem } from 'ant-design-vue/es/menu'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import NativeText from 'ant-design-vue/es/typography/Text'
import { Ellipsis } from 'lucide-vue-next'
import { useAntTheme, useAntSize } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'
import CardActionButton from './CardActionButton.vue'
import type { CardFieldProps } from './types'

defineOptions({ name: 'AntCardControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    CardFieldProps & {
      invalid?: boolean
      modelValue?: unknown
      disabled?: boolean
      // eslint-disable-next-line vue/require-default-prop -- 保留宿主的可选按钮契约，避免默认值推断展开 SDK 内部 Schema 类型。
      actionButtons?: ActionButton[]
      style?: CSSProperties
    }
  >(),
  {
    bordered: undefined,
    hoverable: undefined,
    modelValue: undefined,
    style: undefined,
  },
)
const emit = defineEmits<{ actionClick: [buttonId: string] }>()

const context = inject<FieldContainerContext | undefined>(FIELD_CONTAINER_CONTEXT_KEY, undefined)

const designing = computed(() => context?.surface === 'design')

const antTheme = useAntTheme()
const antLocale = useAntLocale()
const antSize = useAntSize(() => props.size)
const { overlayContainer } = useConfigProvider()

const getPopupContainer = () => overlayContainer?.value ?? document.body

const { t } = useRendererLocale()

const headerActions = computed(
  () => props.actionButtons?.filter((action) => action.props?.position === 'header') ?? [],
)
const footerActions = computed(
  () => props.actionButtons?.filter((action) => action.props?.position === 'footer') ?? [],
)

const actionLabel = (action: ActionButton) =>
  (typeof action.props?.label === 'string' ? action.props.label.trim() : '') || t('event.button')

function runAction(id: string) {
  if (!props.disabled && !designing.value) emit('actionClick', id)
}

const padding = computed(() =>
  typeof props.padding === 'number' && Number.isFinite(props.padding)
    ? Math.max(0, props.padding)
    : 16,
)
const shellStyle = computed(() => ({
  ...Object.fromEntries(
    Object.entries(props.style ?? {}).filter(([name]) => !/^padding(?:$|[A-Z-])/.test(name)),
  ),
  // 字段样式类可能仍包含通用缺省内边距；卡片分区由 padding 属性统一管理。
  padding: 0,
}))
</script>

<template>
  <NativeConfigProvider :theme="antTheme" :locale="antLocale">
    <NativeCard
      v-bind="$attrs"
      class="fm-ant-card"
      role="group"
      :aria-label="
        typeof $attrs['aria-label'] === 'string' ? $attrs['aria-label'] : title || undefined
      "
      :style="shellStyle"
      :bordered="bordered"
      :hoverable="hoverable"
      :size="antSize === 'small' ? 'small' : 'default'"
      :head-style="{ padding: `${padding}px` }"
      :body-style="{ padding: 0 }"
    >
      <template v-if="title || description || headerActions.length" #title>
        <div class="fm-ant-card-header">
          <div v-if="title || description" class="fm-ant-card-heading">
            <div v-if="title">{{ title }}</div>
            <NativeText v-if="description" type="secondary" class="fm-ant-card-description">{{
              description
            }}</NativeText>
          </div>
          <div
            v-if="headerActions.length"
            class="fm-ant-card-header-actions"
            :inert="designing || undefined"
          >
            <NativeDropdown
              v-if="headerActionsCollapse"
              :trigger="['click']"
              :disabled="disabled || designing"
              :get-popup-container="getPopupContainer"
              :overlay-class-name="`fm-ant-card-menu fm-ant-card-menu-${antSize}`"
            >
              <NativeButton
                type="text"
                html-type="button"
                :size="antSize"
                :disabled="disabled || designing"
                :aria-label="t('event.moreActions')"
                data-card-more
                ><Ellipsis :size="16" aria-hidden="true"
              /></NativeButton>
              <template #overlay>
                <NativeMenu :selectable="false" @click="({ key }) => runAction(String(key))">
                  <MenuItem
                    v-for="action in headerActions"
                    :key="action.id"
                    :disabled="disabled || Boolean(action.props?.loading)"
                    :danger="action.props?.danger === true"
                    :data-card-action-id="action.id"
                    ><span class="fm-ant-card-menu-label">{{ actionLabel(action) }}</span></MenuItem
                  >
                </NativeMenu>
              </template>
            </NativeDropdown>
            <CardActionButton
              v-for="action in headerActionsCollapse ? [] : headerActions"
              :key="action.id"
              :action="action"
              :label="actionLabel(action)"
              :size="size"
              :disabled="disabled"
              @click="runAction(action.id)"
            />
          </div>
        </div>
      </template>
      <div class="fm-item-list" :style="{ padding: `${padding}px` }"><slot /></div>
      <div
        v-if="footer || footerActions.length"
        class="fm-ant-card-footer"
        :style="{ padding: `${padding}px` }"
      >
        <div v-if="footer" class="fm-ant-card-footer-text">{{ footer }}</div>
        <div
          v-if="footerActions.length"
          class="fm-ant-card-footer-actions"
          :data-footer-layout="footerActionsLayout ?? 'vertical'"
          :inert="designing || undefined"
        >
          <CardActionButton
            v-for="action in footerActions"
            :key="action.id"
            :action="action"
            :label="actionLabel(action)"
            :size="size"
            :disabled="disabled"
            footer
            @click="runAction(action.id)"
          />
        </div>
      </div>
    </NativeCard>
  </NativeConfigProvider>
</template>

<style scoped>
.fm-ant-card {
  /* 原生 margin 重置不能覆盖宿主的纵向字段间距。 */
  margin-block: revert-layer;
  min-width: 0;
  width: 100%;
}
.fm-ant-card:not(:where([data-ant-card-print])) {
  height: 100%;
}
.fm-ant-card :deep(.ant-card-head-title) {
  padding: 0;
  white-space: normal;
}
.fm-ant-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
}
.fm-ant-card-heading {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.fm-ant-card-description {
  display: block;
  margin-top: 4px;
  font-weight: normal;
}
.fm-ant-card-header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  max-width: 50%;
  margin-left: auto;
}
:is(.fm-ant-card-header-actions, .fm-ant-card-footer-actions) > :deep(.ant-btn) {
  max-width: 100%;
}
:is(.fm-ant-card-header-actions, .fm-ant-card-footer-actions) > :deep(.ant-btn-circle > span) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
:is(.fm-ant-card-header-actions, .fm-ant-card-footer-actions)
  > :deep(.ant-btn:not(.ant-btn-circle)) {
  height: auto;
  min-height: 32px;
  white-space: normal;
  overflow-wrap: anywhere;
}
:is(.fm-ant-card-header-actions, .fm-ant-card-footer-actions)
  > :deep(.ant-btn-sm:not(.ant-btn-circle)) {
  min-height: 24px;
}
:is(.fm-ant-card-header-actions, .fm-ant-card-footer-actions)
  > :deep(.ant-btn-lg:not(.ant-btn-circle)) {
  min-height: 40px;
}
.fm-ant-card-footer {
  margin-top: 16px;
}
.fm-ant-card-footer-text {
  overflow-wrap: anywhere;
}
.fm-ant-card-footer-text + .fm-ant-card-footer-actions {
  margin-top: 12px;
}
.fm-ant-card-footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.fm-ant-card-footer-actions[data-footer-layout='vertical'] {
  flex-direction: column;
}
.fm-ant-card-footer-actions[data-footer-layout='vertical'] :deep(.ant-btn) {
  width: 100%;
}
.fm-ant-card-footer-actions[data-footer-layout='horizontal'] :deep(.ant-btn) {
  flex: 1 1 80px;
  min-width: 0;
}
.fm-ant-card-footer-actions[data-footer-layout='left'] {
  justify-content: flex-start;
}
.fm-ant-card-footer-actions[data-footer-layout='center'] {
  justify-content: center;
}
.fm-ant-card-footer-actions[data-footer-layout='right'] {
  justify-content: flex-end;
}
</style>

<style>
.fm-ant-card-menu {
  max-width: min(320px, calc(100% - 16px));
}
.fm-ant-card-menu-label {
  white-space: normal;
  overflow-wrap: anywhere;
}
.fm-ant-card-menu .ant-dropdown-menu-item {
  min-height: 32px;
}
.fm-ant-card-menu-small .ant-dropdown-menu-item {
  min-height: 28px;
  font-size: 12px;
}
.fm-ant-card-menu-large .ant-dropdown-menu-item {
  min-height: 36px;
}
</style>
