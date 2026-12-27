<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { FormDesigner } from '@form-making/designer'
import { Alert, Button, ConfigProvider } from '@form-making/ui'
import type { UiTheme } from '@form-making/ui'
import { playgroundLibraries } from './libraries'
import { useLibrarySession } from './useLibrarySession'
import { exampleEnUS, exampleZhCN } from './locale'
import DesignerToolbar from './components/DesignerToolbar.vue'
import PlaygroundHeader from './header/index.vue'
import { defaultPrimaryKey, resolvePrimaryPreset } from './primary-presets'

const { active, loading, error, selectLibrary } = useLibrarySession(playgroundLibraries)
const route = useRoute()
const router = useRouter()

const libraryId = computed(() => String(route.name))

// 等设计器骨架或错误提示渲染后再移除首屏标志，避免交接时闪白。
watch(
  () => Boolean(active.value || error.value),
  () => document.getElementById('playground-splash')?.remove(),
  { flush: 'post', once: true },
)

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

const primary = computed(() => resolvePrimaryPreset(primaryKey.value))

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
    <div
      class="flex h-screen min-h-screen w-full min-w-0 flex-col overflow-hidden bg-background text-foreground"
    >
      <PlaygroundHeader
        v-model:theme="theme"
        v-model:primary-key="primaryKey"
        :library-id="libraryId"
        :library-options="libraryOptions"
        v-bind="headerStatus"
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
        >
          <template #toolbar><DesignerToolbar :messages="locale.designer" /></template>
        </FormDesigner>
      </section>
    </div>
  </ConfigProvider>
</template>
