<script setup lang="ts">
import { usePaginationField, type PaginationFieldProps } from '@form-making/renderer/shared'
import { Pagination } from '@form-making/ui'

defineOptions({ name: 'PaginationControl', inheritAttrs: false })
const props = withDefaults(
  defineProps<
    Omit<PaginationFieldProps, 'defaultValue'> & {
      id?: string
      modelValue?: Record<string, number> | null
      disabled?: boolean
      size?: 'xs' | 'sm' | 'md' | 'lg'
    }
  >(),
  { id: undefined, modelValue: undefined, size: undefined, showTotal: true, showSizeChanger: true },
)
const emit = defineEmits<{
  'update:modelValue': [value: Record<string, number>]
  pageChange: [page: number]
  pageSizeChange: [pageSize: number]
  blur: []
}>()

const {
  current,
  pageSize,
  total,
  displayTotal,
  options,
  setPage,
  setPageSize,
  setTotal,
  vPaginationBlur,
} = usePaginationField(props, emit)

defineExpose({ setPage, setPageSize, setTotal })
</script>

<template>
  <Pagination
    :id="id"
    v-pagination-blur
    :page="current"
    :page-size="pageSize"
    :total="displayTotal"
    :disabled="disabled"
    :size="size"
    :page-size-options="options"
    :show-total="showTotal && total != null"
    :show-size-changer="showSizeChanger"
    :show-quick-jumper="showQuickJumper"
    @update:page="setPage"
    @update:page-size="setPageSize"
  />
</template>
