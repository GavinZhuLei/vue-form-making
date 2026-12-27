<script setup lang="ts">
import { usePaginationField, type PaginationFieldProps } from '@form-making/renderer/shared'
import NativeConfigProvider from 'ant-design-vue/es/config-provider'
import NativePagination from 'ant-design-vue/es/pagination'
import { resolveUiMessages, useConfigProvider } from '@form-making/ui/provider'
import { useAntTheme } from '../../utils/useAntTheme'
import { useAntLocale } from '../../utils/useAntLocale'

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
const theme = useAntTheme()
const locale = useAntLocale()
const provider = useConfigProvider()

function formatTotal(count: number) {
  return resolveUiMessages(provider.locale.value).pagination.total.replace('{total}', String(count))
}

function change(page: number, size: number) {
  if (size !== pageSize.value) setPageSize(size)
  else setPage(page)
}

defineExpose({ setPage, setPageSize, setTotal })
</script>

<template>
  <NativeConfigProvider :theme="theme" :locale="locale">
    <NativePagination
      :id="id"
      v-pagination-blur
      :disabled="disabled"
      :size="size === 'sm' || size === 'xs' ? 'small' : 'default'"
      :current="current"
      :page-size="pageSize"
      :page-size-options="options.map(String)"
      :total="displayTotal"
      :show-total="showTotal && total != null ? formatTotal : undefined"
      :show-size-changer="showSizeChanger"
      :show-quick-jumper="showQuickJumper"
      @change="change"
    />
  </NativeConfigProvider>
</template>
