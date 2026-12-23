<script setup lang="ts">
import { computed, useId } from 'vue'
import { Button, Label, Select, type UiTheme, useConfigProvider } from '@form-making/ui'
import { Check, Languages, Monitor, Moon, Sun } from 'lucide-vue-next'
import RepositoryLinks from './RepositoryLinks.vue'
import BrandLogo from './BrandLogo.vue'
import { primaryPresets } from '../primary-presets'

defineOptions({ name: 'PlaygroundHeader' })

const props = defineProps<{
  libraryId: string
  libraryOptions: readonly { value: string; label: string }[]
  loading: boolean
  theme: UiTheme
  primaryKey: string
  localeCode: string
}>()
const emit = defineEmits<{
  'update:libraryId': [value: string | null]
  'update:theme': [value: UiTheme]
  'update:primaryKey': [value: string]
  toggleLocale: []
}>()

const { resolvedTheme } = useConfigProvider()

const primaryGroupName = useId()

const themeOptions = [
  { key: 'system', label: '跟随系统', icon: Monitor },
  { key: 'light', label: '浅色', icon: Sun },
  { key: 'dark', label: '深色', icon: Moon },
] as const

const languageLabel = computed(() => (props.localeCode === 'zh-CN' ? 'English' : '中文'))
const libraryDisabled = computed(() => {
  return props.loading
})
</script>

<template>
  <header class="z-30 shrink-0 bg-background" data-playground-header>
    <nav
      aria-label="设计器示例导航"
      class="playground-header-nav flex min-w-0 items-center gap-3 px-3 sm:gap-5 sm:px-6"
    >
      <div class="flex min-w-0 shrink-0 items-center gap-3 sm:gap-5">
        <div
          aria-label="设计器示例"
          class="playground-brand inline-flex shrink-0 items-center gap-2 rounded-sm text-[18px] leading-7 font-[650]"
        >
          <BrandLogo class="size-7 text-primary" />
          <span class="playground-wide-text">FormMaking Community</span>
          <span class="sr-only">设计器示例</span>
        </div>
      </div>

      <div class="playground-tools ms-auto flex min-w-0 items-center gap-1 sm:gap-2">
        <Label for="playground-library" class="sr-only">UI 库</Label>
        <Select
          id="playground-library"
          aria-label="UI 库"
          size="sm"
          trigger-class="h-8 w-max gap-2 border-transparent bg-muted/50 px-2.5 shadow-none [&_[data-slot=select-chevron]]:shrink-0"
          :model-value="libraryId"
          :options="libraryOptions"
          :disabled="libraryDisabled"
          @update:model-value="emit('update:libraryId', $event)"
        />
        <span v-if="loading" role="status" class="sr-only">加载 UI 库中…</span>

        <span aria-hidden="true" class="playground-tools-divider mx-1 h-4 w-px bg-border" />
        <Button
          variant="ghost"
          class="h-8 gap-1.5 px-2 text-muted-foreground"
          :icon-only="false"
          :aria-label="languageLabel"
          @click="emit('toggleLocale')"
        >
          <Languages class="size-4" aria-hidden="true" /><span class="playground-wide-text">{{
            languageLabel
          }}</span>
        </Button>
        <RepositoryLinks />
      </div>
      <div class="playground-appearance flex shrink-0 items-center gap-3">
        <div
          role="group"
          aria-label="主题"
          class="flex items-center rounded-md border border-border bg-background p-0.5"
        >
          <button
            v-for="item in themeOptions"
            :key="item.key"
            type="button"
            :aria-label="item.label"
            :title="item.label"
            :aria-pressed="theme === item.key"
            :class="[
              'inline-flex items-center justify-center whitespace-nowrap rounded px-2.5 py-1 text-xs transition-colors outline-none focus-visible:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-hidden focus-visible:ring-inset focus-visible:-outline-offset-2',
              theme === item.key
                ? 'bg-secondary text-secondary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            ]"
            @click="emit('update:theme', item.key)"
          >
            <component :is="item.icon" class="playground-theme-icon size-3.5" aria-hidden="true" />
            <span class="playground-theme-text">{{ item.label }}</span>
          </button>
        </div>
        <div
          id="playground-primary"
          role="radiogroup"
          aria-label="主色"
          class="flex shrink-0 items-center gap-1.5"
        >
          <label
            v-for="preset in primaryPresets"
            :key="preset.key"
            class="relative size-6 shrink-0"
          >
            <input
              type="radio"
              :name="primaryGroupName"
              :value="preset.key"
              :checked="primaryKey === preset.key"
              :aria-label="`${preset.title} · ${preset.label}`"
              :title="`${preset.title} · ${preset.label}`"
              class="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
              @change="emit('update:primaryKey', preset.key)"
            />
            <span
              aria-hidden="true"
              class="flex size-full items-center justify-center rounded-[4px] border border-black/10 text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring dark:border-white/10"
              :style="{ backgroundColor: preset[resolvedTheme].primary }"
            >
              <Check v-if="primaryKey === preset.key" class="size-4" :stroke-width="2.5" />
            </span>
          </label>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
/* 单独约束响应式入口，避免按需加载的公共工具类影响显示优先级。 */
.playground-header-nav {
  height: 64px;
}

.playground-theme-icon {
  display: none;
}

.playground-wide-text,
.playground-tools-divider {
  display: none;
}

@media (width >= 640px) {
  .playground-wide-text {
    display: inline;
  }

  .playground-tools-divider {
    display: block;
  }
}

@media (width < 1024px) {
  .playground-header-nav {
    height: auto;
    min-height: 64px;
    flex-wrap: wrap;
    row-gap: 8px;
    padding-block: 8px;
  }

  .playground-appearance {
    width: 100%;
    justify-content: flex-end;
  }
}

@media (width < 360px) {
  .playground-appearance {
    flex-wrap: wrap;
    row-gap: 8px;
  }
}

@media (width < 480px) {
  .playground-theme-icon {
    display: inline-block;
  }

  .playground-theme-text {
    display: none;
  }
}
</style>
