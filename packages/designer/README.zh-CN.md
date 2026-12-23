# @form-making/designer

简体中文 | [English](./README.md)

Vue 3 可视化表单设计器，通过拖拽和属性配置生成 FormMaking Schema。

在 Vue 页面中嵌入设计器后，你可以添加字段、编辑属性并预览填写效果。通过 `v-model:schema` 取得设计结果，保存后交给渲染器使用。字段由你注册，设计器提供物料库、画布、属性面板、大纲和撤销重做。

## 安装

```sh
pnpm add @form-making/designer@latest @form-making/core@latest vue@^3.5.0
```

示例使用[社区工程](https://github.com/GavinZhuLei/vue-form-making/tree/v4)中 `packages/shadcn` 的字段源码。请先在工程根目录运行 `pnpm install`，再在 `playground/` 中使用示例。

## 快速开始

将以下内容放入 `App.vue`，从左侧拖入“输入框”，编辑属性后展开查看 Schema：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { defineConfig, type FormSchema } from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import { inputField } from '@form-making/shadcn'

const schema = ref<FormSchema>({
  version: '1.0',
  form: {},
  fields: [],
})

const config = defineConfig({
  fields: [inputField],
  palette: [{ key: 'basic', title: '基础字段', fields: ['input'] }],
  schemaCache: { enabled: false },
})
</script>

<template>
  <div style="height: 600px">
    <FormDesigner v-model:schema="schema" :config="config" />
  </div>
  <details>
    <summary>当前 Schema</summary>
    <pre>{{ JSON.stringify(schema, null, 2) }}</pre>
  </details>
</template>
```

## 接入注意

设计器界面默认使用中文。如需英文，可通过 [UI 包的 ConfigProvider](https://www.npmjs.com/package/@form-making/ui) 配置语言。

- 通过 `v-model:schema` 接收设计结果，填写页面可将它交给 `FormRenderer`。
- `config.fields` 提供字段能力，`config.palette` 决定物料库的分组、顺序和可见字段。
- 默认启用 `localStorage` 缓存，挂载时优先恢复有效缓存；示例通过 `schemaCache: { enabled: false }` 关闭。
- 多表单应用启用缓存时，应通过 `schemaCache.key` 为每个表单设置稳定且唯一的键。
- 预览默认使用公共 `FormRenderer`，无需额外配置 `previewComponent`。
- 导入组件会自动加载预编译 CSS，无需配置 Tailwind；容器需有明确高度。
- 事件动作通过 `config.actions` 显式提供，未配置时没有可用动作。

## 相关包

- [@form-making/core](https://www.npmjs.com/package/@form-making/core)：字段定义、Schema 类型与配置工具。
- [@form-making/shadcn](https://github.com/GavinZhuLei/vue-form-making/tree/v4/packages/shadcn)：shadcn 风格字段。
- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer)：独立填写页面的表单渲染器。
