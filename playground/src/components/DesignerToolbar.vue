<script setup lang="ts">
import { computed, onMounted, onScopeDispose, ref } from 'vue'
import { Database, Download, MoreHorizontal, Upload } from 'lucide-vue-next'
import { useDesigner } from '@form-making/designer'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  ScrollArea,
} from '@form-making/ui'
import type { exampleZhCN } from '../locale'
import StyleSheetIcon from './StyleSheetIcon.vue'

const props = defineProps<{ messages: typeof exampleZhCN.designer }>()
const { openDataSource, openStyleSheet, openImport, openExport } = useDesigner()
const actions = computed(() => [
  {
    id: 'data-sources',
    label: props.messages.dataSource.title,
    icon: Database,
    run: openDataSource,
  },
  {
    id: 'style-sheet',
    label: props.messages.toolbar.styleSheet,
    icon: StyleSheetIcon,
    run: openStyleSheet,
  },
  { id: 'import', label: props.messages.toolbar.import, icon: Upload, run: openImport },
  { id: 'export', label: props.messages.toolbar.export, icon: Download, run: openExport },
])

const container = ref<HTMLElement>()
const measurements = ref<HTMLElement>()
const visibleCount = ref(actions.value.length)
const visible = computed(() => actions.value.slice(0, visibleCount.value))
const hidden = computed(() => actions.value.slice(visibleCount.value))
let observer: ResizeObserver | undefined

// 测量完整按钮行，避免折叠后因宽度变化反复展开。
function measure() {
  const row = measurements.value
  const available = container.value?.clientWidth
  if (!row || !available) return

  const more = row.lastElementChild as HTMLElement
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0
  const full = row.offsetWidth - more.offsetWidth - gap
  const second = row.children[1] as HTMLElement
  const partial = second.offsetLeft + second.offsetWidth + gap + more.offsetWidth

  visibleCount.value = available >= full ? actions.value.length : available >= partial ? 2 : 0
}

onMounted(() => {
  observer = new ResizeObserver(measure)
  observer.observe(container.value!)
  observer.observe(measurements.value!)
})

onScopeDispose(() => observer?.disconnect())
</script>

<template>
  <div ref="container" class="relative flex min-w-0 flex-1 items-center justify-end gap-1">
    <Button
      v-for="action in visible"
      :key="action.id"
      variant="outline"
      size="sm"
      :data-toolbar-action="action.id"
      :data-toolbar-data-sources="action.id === 'data-sources' ? '' : undefined"
      :data-toolbar-style-sheet="action.id === 'style-sheet' ? '' : undefined"
      @click="action.run()"
    >
      <component :is="action.icon" class="size-4" aria-hidden="true" />
      {{ action.label }}
    </Button>
    <DropdownMenu v-if="hidden.length">
      <DropdownMenuTrigger as-child>
        <Button variant="outline" size="sm" data-toolbar-more>
          <MoreHorizontal aria-hidden="true" />{{ messages.toolbar.more }}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" :side-offset="6">
        <ScrollArea orientation="vertical" viewport-class="max-h-80">
          <DropdownMenuItem
            v-for="action in hidden"
            :key="action.id"
            :text-value="action.label"
            :data-toolbar-menu-action="action.id"
            @select="action.run()"
          >
            <component :is="action.icon" class="size-4" aria-hidden="true" />
            {{ action.label }}
          </DropdownMenuItem>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
    <div class="invisible absolute left-0 top-0 h-0 w-0 overflow-hidden" aria-hidden="true" inert>
      <div ref="measurements" class="flex w-max items-center gap-1">
        <Button v-for="action in actions" :key="action.id" variant="outline" size="sm">
          <component :is="action.icon" class="size-4" aria-hidden="true" />
          {{ action.label }}
        </Button>
        <Button variant="outline" size="sm">
          <MoreHorizontal aria-hidden="true" />{{ messages.toolbar.more }}
        </Button>
      </div>
    </div>
  </div>
</template>
