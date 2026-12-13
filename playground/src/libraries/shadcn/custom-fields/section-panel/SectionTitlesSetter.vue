<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { useFieldContext, type FieldContext } from '@form-making/designer'
import { Input } from '@form-making/ui'

defineOptions({ name: 'SectionTitlesSetter' })
defineProps<{
  modelValue?: unknown
  size?: 'xs' | 'sm' | 'md' | 'lg'
  titleLabel?: string
}>()

const context = useFieldContext()

let editing: FieldContext | undefined

function begin(): void {
  if (editing) return

  editing = context.value
  editing.beginPropEdit()
}

function finish(): void {
  const previous = editing

  editing = undefined
  previous?.flushPropEdit()
}

function updateTitle(childId: string, value: string | number): void {
  const current = context.value
  // 每次按稳定 ID 查找最新位置，避免排序或切换节点后写入旧索引。
  const index = current.node.children?.findIndex((child) => child.id === childId) ?? -1
  if (index < 0) return

  begin()
  current.previewOp({
    kind: 'update-props',
    path: [...current.path, String(current.index), 'children'],
    index,
    props: { title: String(value) },
  })
}

// 切换节点或卸载时也提交连续编辑，避免焦点丢失时遗留历史基线。
watch(() => context.value.node.id, finish, { flush: 'sync' })

onBeforeUnmount(finish)
</script>

<template>
  <div class="flex w-full flex-col gap-2" data-section-titles-setter>
    <Input
      v-for="(child, index) in context.node.children ?? []"
      :key="child.id"
      :data-section-title-id="child.id"
      :model-value="String(child.props?.title ?? '')"
      :aria-label="`${titleLabel ?? ''} ${index + 1}`"
      :size="size"
      @focus="begin"
      @update:model-value="(value) => updateTitle(child.id, value)"
      @blur="finish"
    />
  </div>
</template>
