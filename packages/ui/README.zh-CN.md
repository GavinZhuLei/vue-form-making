# @form-making/ui

简体中文 | [English](./README.md)

FormMaking 自行开发和维护这套 Vue 3 基础组件库。组件外观参考 [shadcn/ui 官网](https://ui.shadcn.com/)，样式使用 Tailwind CSS v4 实现。组件按需复用 Reka UI 原语，提供键盘操作和无障碍支持。

你可以按需使用 Button、Input、Dialog 等组件，也可以通过 ConfigProvider 统一主题、尺寸与语言。常用组件提供聚合入口，复杂交互可用原语组合。它主要服务 FormMaking 项目内部，API 稳定性以内部使用需求为准。

## 安装

```sh
pnpm add @form-making/ui@latest vue@^3.5.0
```

安装命令使用 `latest` 标签。请在支持 Vue 单文件组件和 CSS 导入的工程中使用，例如 Vue 3 + Vite。

## 快速开始

将以下内容放入 `App.vue`，输入文本并点击“保存”：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, ConfigProvider, Input } from '@form-making/ui'
import zhCN from '@form-making/ui/locale/zh-CN'

const text = ref('')
const savedText = ref('')

function save() {
  savedText.value = text.value
}
</script>

<template>
  <ConfigProvider theme="system" size="md" :locale="zhCN">
    <label for="example-text">文本</label>
    <Input id="example-text" v-model="text" placeholder="请输入文本" />
    <Button @click="save">保存</Button>
    <p>已保存：{{ savedText }}</p>
  </ConfigProvider>
</template>
```

## 接入注意

- 导入组件会自动加载预编译 CSS，无需手动引入样式、安装 Tailwind 或扫描包内源码。
- `theme` 支持 `light`、`dark` 和 `system`；示例使用跟随系统的主题。
- `size` 支持 `xs`、`sm`、`md` 和 `lg`，单个组件的设置优先于 Provider。
- 仅使用主题或语言配置时，可从轻量入口 `@form-making/ui/provider` 导入。
- SSR 工程需要由框架或构建工具处理组件入口的 CSS。

## 相关包

- [Vue](https://www.npmjs.com/package/vue)：组件运行时。
- [Reka UI](https://www.npmjs.com/package/reka-ui)：交互原语。
