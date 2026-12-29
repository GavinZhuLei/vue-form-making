<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import {
  Button,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  type UiTheme,
  useConfigProvider,
} from '@form-making/ui'
import { ArrowUpRight, Check, ChevronDown, Languages, Menu } from 'lucide-vue-next'
import RepositoryLinks from './RepositoryLinks.vue'
import BrandLogo from './BrandLogo.vue'
import { headerMessages } from '../locale'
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
const menuOpen = ref(false)
const zh = computed(() => props.localeCode === 'zh-CN')
const labels = computed(() => headerMessages[zh.value ? 'zh-CN' : 'en-US'])

const coreVersion = import.meta.env.FM_CORE_VERSION
const stage = coreVersion?.match(/^\d+\.\d+\.\d+-(beta|rc)(?:[.+]|$)/)?.[1]
const badge = stage === 'beta' ? 'Beta' : stage === 'rc' ? 'RC' : null

const currentPrimary = computed(() => {
  const preset = primaryPresets.find((item) => item.key === props.primaryKey)

  return zh.value ? preset?.label : preset?.title
})

function colorName(preset: (typeof primaryPresets)[number]) {
  return zh.value ? `${preset.title} · ${preset.label}` : preset.title
}

const siteUrl = import.meta.env.DEV ? 'http://127.0.0.1:5004' : 'https://form.making.link'
const docsUrl = import.meta.env.DEV ? 'http://127.0.0.1:5003' : siteUrl + '/v4/docs'

const premiumLink = computed(() => ({
  href: `https://form.making.link/v4/sample/${props.libraryId}`,
  target: '_blank',
  rel: 'noopener noreferrer',
}))

const siteLinks = computed(() => {
  const home = siteUrl + (zh.value ? '/zh-CN/' : '/en/')

  return [
    { label: zh.value ? '首页' : 'Home', href: home },
    {
      label: zh.value ? '文档' : 'Docs',
      href: docsUrl + '/' + (zh.value ? 'zh' : 'en') + '/guide/introduction',
    },
    { label: zh.value ? '价格' : 'Pricing', href: home + 'pricing/' },
    { label: zh.value ? '联系我们' : 'Contact Us', href: home + 'contact/' },
    {
      label: zh.value ? 'V3 旧版' : 'V3 Legacy',
      href: 'https://form.making.link/v3/sample/',
      icon: ArrowUpRight,
    },
  ]
})

const themeOptions = ['system', 'light', 'dark'] as const

const languageLabel = computed(() => (zh.value ? 'English' : '中文'))
const libraryDisabled = computed(() => {
  return props.loading
})
</script>

<template>
  <header class="z-30 shrink-0 bg-background" data-playground-header>
    <nav
      :aria-label="labels.navigation"
      class="playground-header-nav flex min-w-0 items-center gap-2 px-3 sm:gap-4 sm:px-6"
    >
      <div class="playground-identity flex min-w-0 shrink-0 items-center gap-3 sm:gap-5">
        <div
          :aria-label="labels.brand"
          class="playground-brand inline-flex shrink-0 items-center gap-2 rounded-sm text-[18px] leading-7 font-[650]"
        >
          <BrandLogo class="size-7 text-primary" />
          <span class="playground-wide-text">FormMaking Community</span>
          <span class="sr-only">{{ labels.brand }}</span>
          <span
            v-if="badge"
            class="-ms-1 -translate-y-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] leading-4 font-semibold text-foreground"
            :title="`v${coreVersion} · ${stage === 'beta' ? labels.beta : labels.rc}`"
            >{{ badge }}</span
          >
        </div>
        <Button
          as="a"
          v-bind="premiumLink"
          class="playground-premium-link hidden gap-1 has-[>svg]:px-3 lg:inline-flex"
        >
          {{ labels.tryPremium }} <ArrowUpRight class="size-[15px]" aria-hidden="true" />
        </Button>
      </div>

      <div class="playground-desktop ms-auto items-center gap-4 text-sm font-medium xl:gap-6">
        <a
          v-for="link in siteLinks"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="whitespace-nowrap hover:text-primary"
        >
          {{ link.label }}
          <component
            :is="link.icon"
            v-if="link.icon"
            class="inline-block size-3.5"
            aria-hidden="true"
          />
        </a>
        <span aria-hidden="true" class="h-4 w-px bg-border" />
      </div>
      <div class="playground-tools ms-auto lg:ms-0 flex min-w-0 items-center gap-1 sm:gap-2">
        <Label for="playground-library" class="sr-only">{{ labels.library }}</Label>
        <Select
          id="playground-library"
          :aria-label="labels.library"
          size="sm"
          trigger-class="h-8 w-max gap-2 border-transparent bg-muted/50 px-2.5 shadow-none [&_[data-slot=select-chevron]]:shrink-0"
          :model-value="libraryId"
          :options="libraryOptions"
          :disabled="libraryDisabled"
          @update:model-value="emit('update:libraryId', $event)"
        />
        <span v-if="loading" role="status" class="sr-only">{{ labels.loading }}</span>

        <div class="playground-desktop items-center gap-2">
          <span aria-hidden="true" class="mx-1 h-4 w-px bg-border" />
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
        </div>
        <Popover>
          <PopoverTrigger as-child>
            <Button
              variant="outline"
              class="h-8 gap-2 px-2.5 shadow-none"
              :icon-only="false"
              :aria-label="labels.appearance"
            >
              <span class="size-3.5 rounded-full bg-primary" aria-hidden="true" />
              {{ labels.appearance }}
              <ChevronDown class="size-3.5 max-[360px]:hidden" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            :side-offset="8"
            :collision-padding="8"
            class="w-[268px] rounded-xl"
            :aria-label="labels.settings"
          >
            <div class="mb-2.5 text-sm font-medium">{{ labels.mode }}</div>
            <div
              role="group"
              :aria-label="labels.theme"
              class="flex items-center rounded-md border border-border bg-background p-0.5"
            >
              <button
                v-for="mode in themeOptions"
                :key="mode"
                type="button"
                :aria-label="labels[mode]"
                :title="labels[mode]"
                :aria-pressed="theme === mode"
                :class="[
                  'inline-flex h-7 flex-1 items-center justify-center whitespace-nowrap rounded px-2.5 py-1 text-xs transition-colors outline-none focus-visible:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-hidden focus-visible:ring-inset focus-visible:-outline-offset-2',
                  theme === mode
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                ]"
                @click="emit('update:theme', mode)"
              >
                {{ labels[mode] }}
              </button>
            </div>
            <div class="mt-4 mb-2.5 flex items-center justify-between text-sm font-medium">
              {{ labels.primary }}
              <span class="text-xs text-muted-foreground">{{ currentPrimary }}</span>
            </div>
            <div
              id="playground-primary"
              role="radiogroup"
              :aria-label="labels.primary"
              class="flex items-center justify-between gap-1.5"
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
                  :aria-label="colorName(preset)"
                  :title="colorName(preset)"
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
          </PopoverContent>
        </Popover>
        <div class="playground-desktop gap-2"><RepositoryLinks /></div>
        <Popover v-model:open="menuOpen">
          <PopoverTrigger as-child>
            <Button variant="ghost" class="size-8 lg:hidden" :aria-label="labels.menu"
              ><Menu class="size-5"
            /></Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            :aria-label="labels.site"
            class="flex w-48 flex-col gap-1 p-2 text-sm"
            @click="menuOpen = false"
          >
            <Button as="a" v-bind="premiumLink" class="gap-1">
              {{ labels.tryPremium }} <ArrowUpRight class="size-[15px]" aria-hidden="true" />
            </Button>
            <a
              v-for="link in siteLinks"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-md px-2 py-2 hover:bg-accent"
            >
              {{ link.label }}
              <component
                :is="link.icon"
                v-if="link.icon"
                class="inline-block size-3.5"
                aria-hidden="true"
              />
            </a>
            <div class="my-1 h-px bg-border" />
            <Button variant="ghost" class="justify-start px-2" @click="emit('toggleLocale')"
              ><Languages class="size-4" />{{ languageLabel }}</Button
            >
            <div class="flex gap-2"><RepositoryLinks /></div>
          </PopoverContent>
        </Popover>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.playground-header-nav {
  height: 56px;
}

.playground-desktop,
.playground-wide-text {
  display: none;
}

@media (width >= 640px) {
  .playground-header-nav {
    height: 64px;
  }

  .playground-wide-text {
    display: inline;
  }
}

@media (1024px <= width < 1152px) {
  .playground-brand .playground-wide-text {
    display: none;
  }
}

@media (width >= 1024px) {
  .playground-desktop {
    display: flex;
  }
}
</style>

<style scoped>
@media (1024px <= width < 1360px) {
  .playground-header-nav {
    gap: 8px;
    padding-inline: 12px;
  }

  .playground-identity,
  .playground-header-nav > .playground-desktop {
    gap: 10px;
  }

  .playground-premium-link {
    padding-inline: 8px;
    font-size: 13px;
  }

  .playground-tools {
    gap: 4px;
  }

  .playground-tools .playground-wide-text {
    display: none;
  }
}
</style>
