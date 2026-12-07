# @form-making/element-plus

简体中文 | [English](./README.md)

在 Vue 业务页面中使用 Element Plus 风格的表单字段。字段定义同时供 FormMaking 设计器和渲染器使用，包含控件、默认配置和属性编辑选项。

本包提供输入、选择、日期时间等字段，以及卡片、基础子表和卡片子表等容器；可用定义以包的公共导出为准。

## 安装

在 Vue 3.5+、支持 CSS 导入的工程中安装，例如 Vue + Vite。安装命令使用 `beta` 标签：

```sh
pnpm add @form-making/element-plus@beta @form-making/renderer@beta vue@^3.5.0
```

Element Plus 是本包的依赖，无需为这个示例另行安装。组件入口自动加载所需样式。

## 渲染一个表单

将以下内容放入 `App.vue`，输入姓名后，下方数据随输入更新：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FormRenderer, type FormSchema } from '@form-making/renderer'
import { inputField } from '@form-making/element-plus'

const fields = [inputField]
const values = ref<Record<string, unknown>>({ name: '' })
const schema: FormSchema = {
  version: '1.0',
  form: {},
  fields: [{ id: 'name', type: 'input', name: 'name', meta: { label: '姓名' } }],
}
</script>

<template>
  <FormRenderer v-model="values" :schema="schema" :fields="fields" />
  <pre>{{ JSON.stringify(values, null, 2) }}</pre>
</template>
```

Schema 描述表单结构，`values` 保存填写数据。Schema 使用的每种字段类型都需要在 `fields` 中注册。

## 在设计器中使用

将相同的字段定义传给 `defineConfig({ fields, palette })`，再把配置交给 `FormDesigner`。`palette` 决定物料库显示哪些字段及其分组。

字段不要求整库注册。你也可以组合其他字段包的定义，但每个字段类型只注册一次。如需统一主题和语言，安装并使用 [UI 包的 ConfigProvider](https://www.npmjs.com/package/@form-making/ui)。上述最小示例使用默认外观；Element Plus 的明暗与主色色阶适配属于应用主题接入，需要另外配置。

## 相关包

按使用场景选择配套包：

- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer)：渲染填写页面。
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer)：嵌入可视化设计器。
- [@form-making/core](https://www.npmjs.com/package/@form-making/core)：定义字段与设计器配置。
