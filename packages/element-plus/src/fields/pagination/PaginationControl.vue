<script setup lang="ts">
import { usePaginationField, type PaginationFieldProps } from '@form-making/renderer/shared'
import { computed } from 'vue'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import { ElPagination } from 'element-plus/es/components/pagination/index'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-config-provider.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-option.css'
import 'element-plus/theme-chalk/el-select.css'
import 'element-plus/theme-chalk/el-pagination.css'
import { useElementLocale } from '../../utils/useElementLocale'
import { useElementPopperTheme } from '../../utils/useElementTheme'
import { elementSizes } from '../../utils/size'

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
const locale = useElementLocale()
const { themeClass, themeStyle, popperProps } = useElementPopperTheme()
const layout = computed(() =>
  [
    props.showTotal && total.value != null && 'total',
    props.showSizeChanger && 'sizes',
    'prev',
    'pager',
    'next',
    props.showQuickJumper && 'jumper',
  ]
    .filter(Boolean)
    .join(','),
)

defineExpose({ setPage, setPageSize, setTotal })
</script>

<template>
  <ElConfigProvider :locale="locale">
    <ElPagination
      v-bind="popperProps()"
      :id="id"
      v-pagination-blur
      class="flex-wrap"
      :class="themeClass"
      :style="themeStyle"
      :layout="layout"
      :size="elementSizes[size ?? 'md']"
      :disabled="disabled"
      :current-page="current"
      :page-size="pageSize"
      :page-sizes="options"
      :total="displayTotal"
      @update:current-page="setPage"
      @update:page-size="setPageSize"
    />
  </ElConfigProvider>
</template>
