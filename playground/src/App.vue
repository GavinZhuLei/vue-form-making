<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { FormDesigner } from '@form-making/designer'
import { Alert, Button, ConfigProvider, Sonner } from '@form-making/ui'
import type { UiPrimaryTheme, UiTheme } from '@form-making/ui'
import { playgroundLibraries } from './libraries'
import { useLibrarySession } from './useLibrarySession'
import { exampleEnUS, exampleZhCN } from './locale'
import PlaygroundHeader from './header/index.vue'
import { defaultPrimaryKey, primaryPresets } from './primary-presets'
const { active, loading, error, selectLibrary } = useLibrarySession(playgroundLibraries)
const route = useRoute()
const router = useRouter()
const libraryId = computed(() => String(route.name))
watch(
  libraryId,
  (id, previousId, onCleanup) => {
    if (previousId === undefined) {
      void selectLibrary(id)
      return
    }
    // 先让下拉框关闭并完成一帧绘制，再加载组件库或恢复缓存设计器。
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => void selectLibrary(id))
    })
    onCleanup(() => cancelAnimationFrame(frame))
  },
  { immediate: true, flush: 'sync' },
)

const theme = ref<UiTheme>('system')
const locale = shallowRef<typeof exampleZhCN | typeof exampleEnUS>(exampleZhCN)

async function switchLibrary(id: string | null): Promise<void> {
  if (id) await router.push({ name: id })
}

const primaryKey = ref(defaultPrimaryKey)
const hostPrimaryPresets = primaryPresets.map(({ key, label, light, dark = light }) => ({
  key,
  label,
  // 石墨使用宿主默认配色，沿用原有焦点色与前景色。
  value:
    key === defaultPrimaryKey
      ? undefined
      : {
          light: { primary: light },
          dark: { primary: dark },
        },
}))
const primary = computed<UiPrimaryTheme | undefined>(
  () => hostPrimaryPresets.find((preset) => preset.key === primaryKey.value)?.value,
)
const libraryOptions = playgroundLibraries.map(({ id, label }) => ({ value: id, label }))

const headerStatus = computed(() => ({
  loading: loading.value,
}))

function toggleLocale(): void {
  locale.value = locale.value.code === 'zh-CN' ? exampleEnUS : exampleZhCN
}
</script>

<template>
  <ConfigProvider :theme="theme" size="md" :primary="primary" :locale="locale">
    <Sonner />
    <div
      class="flex h-screen min-h-screen w-full min-w-0 flex-col overflow-hidden bg-background text-foreground"
    >
      <PlaygroundHeader
        v-model:theme="theme"
        v-model:primary-key="primaryKey"
        :library-id="libraryId"
        :library-options="libraryOptions"
        v-bind="headerStatus"
        :primary-presets="hostPrimaryPresets"
        :locale-code="locale.code"
        @update:library-id="switchLibrary"
        @toggle-locale="toggleLocale"
      />
      <Alert v-if="error" type="error" :title="error" show-icon class="mx-5 mt-3 w-auto shrink-0">
        <template #action
          ><Button size="sm" variant="outline" :disabled="loading" @click="selectLibrary(libraryId)"
            >重试</Button
          ></template
        >
      </Alert>
      <section
        v-if="active"
        :key="active.id"
        :class="active.contentClass"
        :data-primary-key="primaryKey"
        class="flex min-h-0 min-w-0 flex-1 overflow-hidden px-3 pb-4 pt-2 sm:px-6"
      >
        <FormDesigner
          v-model:schema="active.state.schema"
          :config="active.config"
          :icons="active.icons"
          class="flex-1"
        />
      </section>
    </div>
  </ConfigProvider>
</template>
