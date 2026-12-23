<script setup lang="ts">
import { computed, inject, type CSSProperties } from 'vue'
import {
  FIELD_CONTAINER_CONTEXT_KEY,
  type FieldContainerContext,
  type ActionButton,
} from '@form-making/core'
import { useConfigProvider } from '@form-making/ui/provider'
import { useRendererLocale } from '@form-making/renderer/shared'
import { Ellipsis } from 'lucide-vue-next'
import { ElCard } from 'element-plus/es/components/card/index'
import { ElButton } from 'element-plus/es/components/button/index'
import {
  ElDropdown,
  ElDropdownMenu,
  ElDropdownItem,
} from 'element-plus/es/components/dropdown/index'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-card.css'
import 'element-plus/theme-chalk/el-button.css'
import 'element-plus/theme-chalk/el-dropdown.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import { elementSizes } from '../../utils/size'
import { useElementTheme } from '../../utils/useElementTheme'
import { useElementLocale } from '../../utils/useElementLocale'
import CardActionButton from './CardActionButton.vue'
import type { CardFieldProps } from './types'

defineOptions({ name: 'FmElementCardControl', inheritAttrs: false })
const props = defineProps<
  { invalid?: boolean } & CardFieldProps & {
      style?: CSSProperties
      modelValue?: unknown
      disabled?: boolean
      actionButtons?: ActionButton[]
    }
>()
const emit = defineEmits<{ actionClick: [buttonId: string] }>()

const context = inject<FieldContainerContext | undefined>(FIELD_CONTAINER_CONTEXT_KEY, undefined)

const designing = computed(() => context?.surface === 'design')

const { t } = useRendererLocale()
const elementLocale = useElementLocale()
const { themeClass, themeStyle } = useElementTheme()
const { overlayContainer } = useConfigProvider()

const menuOptions = computed(() =>
  overlayContainer?.value
    ? {
        modifiers: ['preventOverflow', 'flip'].map((name) => ({
          name,
          options: { boundary: overlayContainer.value, padding: 8 },
        })),
      }
    : undefined,
)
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

const cardPadding = computed(() =>
  typeof props.padding === 'number' && Number.isFinite(props.padding)
    ? Math.max(0, props.padding)
    : 16,
)
const shellStyle = computed(() => ({
  // 与 shadcn 一样由字段属性统一管理内边距，排除通用样式的重复叠加。
  ...Object.fromEntries(
    Object.entries(props.style ?? {}).filter(([name]) => !/^padding(?:$|[A-Z-])/.test(name)),
  ),
  // 原生分区共享内边距，底栏仍由 ElCard 铺满，不需要外层打印补偿。
  '--el-card-padding': `${cardPadding.value}px`,
  padding: 0,
}))
</script>
<template>
  <ElCard
    v-bind="$attrs"
    class="fm-element-card"
    :class="themeClass"
    role="group"
    :aria-label="$attrs['aria-label'] || title || undefined"
    :shadow="shadow ?? 'always'"
    :style="{ ...themeStyle, ...shellStyle }"
  >
    <template v-if="title || description || headerActions.length" #header>
      <ElConfigProvider :locale="elementLocale">
        <div class="fm-card-header">
          <div v-if="title || description" class="fm-card-heading">
            <div v-if="title" class="fm-card-title">{{ title }}</div>
            <div v-if="description" class="fm-card-description">{{ description }}</div>
          </div>
          <div
            v-if="headerActions.length"
            class="fm-card-header-actions"
            :inert="designing || undefined"
          >
            <ElDropdown
              v-if="headerActionsCollapse"
              trigger="click"
              :disabled="disabled || designing"
              :teleported="true"
              :append-to="overlayContainer ?? 'body'"
              :popper-class="['fm-element-card-menu', themeClass]"
              :popper-options="menuOptions"
              :popper-style="{
                ...themeStyle,
                ...(overlayContainer ? { maxWidth: 'min(320px, calc(100% - 16px))' } : {}),
              }"
              @command="runAction"
            >
              <ElButton
                text
                :size="elementSizes[size ?? 'md']"
                :disabled="disabled"
                :aria-label="t('event.moreActions')"
                native-type="button"
                data-card-more
                ><Ellipsis :size="16" aria-hidden="true"
              /></ElButton>
              <template #dropdown>
                <ElDropdownMenu>
                  <ElDropdownItem
                    v-for="action in headerActions"
                    :key="action.id"
                    :command="action.id"
                    :disabled="disabled"
                    :data-card-action-id="action.id"
                    :class="{ 'fm-card-action-danger': action.props?.type === 'danger' }"
                    >{{ actionLabel(action) }}</ElDropdownItem
                  >
                </ElDropdownMenu>
              </template>
            </ElDropdown>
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
      </ElConfigProvider>
    </template>
    <div class="fm-item-list"><slot /></div>
    <template v-if="footer || footerActions.length" #footer>
      <div v-if="footer" class="fm-card-footer-text">{{ footer }}</div>
      <div
        v-if="footerActions.length"
        class="fm-card-footer-actions"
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
    </template>
  </ElCard>
</template>
<style scoped>
.fm-element-card {
  min-width: 0;
  width: 100%;
}
/* 原生标题栏和底栏默认减去 2px；统一取配置值，确保 0px 也不会产生负值。 */
.fm-element-card :deep(> .el-card__header),
.fm-element-card :deep(> .el-card__footer) {
  padding: var(--el-card-padding);
}
.fm-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
}
.fm-card-heading {
  min-width: 0;
  flex: 1;
  overflow-wrap: anywhere;
}
.fm-card-title {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
}
.fm-card-description {
  margin-top: 4px;
  color: var(--el-text-color-secondary);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.fm-card-header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  max-width: 50%;
  margin-left: auto;
}
.fm-card-header-actions :deep(.el-button) {
  max-width: 100%;
}
.fm-card-header-actions :deep(.el-button:not(.is-circle)) {
  height: auto;
  min-height: var(--el-component-size);
  white-space: normal;
  overflow-wrap: anywhere;
}
.fm-element-card :deep(.el-button + .el-button) {
  margin-left: 0;
}
.fm-card-footer-text {
  overflow-wrap: anywhere;
}
.fm-card-footer-text + .fm-card-footer-actions {
  margin-top: 12px;
}
.fm-card-footer-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}
.fm-card-footer-actions :deep(.el-button) {
  height: auto;
  min-height: var(--el-component-size);
  max-width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;
}
.fm-card-footer-actions[data-footer-layout='vertical'] {
  flex-direction: column;
}
.fm-card-footer-actions[data-footer-layout='vertical'] :deep(.el-button) {
  width: 100%;
}
.fm-card-footer-actions[data-footer-layout='horizontal'] :deep(.el-button) {
  flex: 1 1 80px;
  min-width: 0;
}
.fm-card-footer-actions[data-footer-layout='left'] {
  justify-content: flex-start;
}
.fm-card-footer-actions[data-footer-layout='center'] {
  justify-content: center;
}
.fm-card-footer-actions[data-footer-layout='right'] {
  justify-content: flex-end;
}
</style>

<style>
/* 菜单传送到浮层宿主后，使用专属类保持宽度与文案样式。 */
.fm-element-card-menu {
  width: max-content;
  max-width: min(320px, calc(100vw - 32px));
}
.fm-element-card-menu .el-dropdown-menu__item {
  white-space: normal;
  overflow-wrap: anywhere;
}
.fm-element-card-menu .fm-card-action-danger {
  color: var(--el-color-danger);
}
</style>
