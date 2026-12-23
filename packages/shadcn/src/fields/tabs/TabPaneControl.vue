<script setup lang="ts">
import type { TabPaneProps } from './types'

defineOptions({ name: 'FmTabPaneControl' })
defineProps<TabPaneProps>()
</script>

<template>
  <div class="fm-tab-pane min-w-0 fm-item-list"><slot /></div>
</template>

<style>
/* 每层布局独立决定正文外观，避免内层下划线页签继承外层分段页签的底色和边框。 */
.fm-tabs-layout {
  --fm-tab-pane-background: transparent;
  --fm-tab-pane-border-width: 0px;
}

.fm-tabs-layout[data-variant='default'] {
  /* 直接读取当前主题的变量，避免继承在页面根节点解析的颜色别名。 */
  --fm-tab-pane-background: var(--card);
  --fm-tab-pane-border-width: 1px;
}

@layer components {
  .fm-tab-pane {
    background-color: var(--fm-tab-pane-background, transparent);
    border: var(--fm-tab-pane-border-width, 0px) solid var(--border);
  }
}

/* 页签正文使用系统圆角，显式字段圆角仍由作用域样式表覆盖。 */
.fm-tab-pane {
  border-radius: var(--radius);
}
</style>
