# @form-making/shadcn

简体中文 | [English](./README.md)

FormMaking 的 shadcn 风格字段包，可供表单渲染器和可视化设计器共用。

你可以按需选择输入框、下拉选择、日期等字段，以及分组、Flex、栅格、基础子表和卡片子表。每份字段定义包含控件、默认配置和设计器属性配置，设计与填写使用同一组定义。

## 安装

```sh
pnpm add @form-making/shadcn@latest @form-making/renderer@latest vue@^3.5.0
```

安装命令使用 `latest` 标签。以下示例适用于 Vue 3 + Vite 等支持 CSS 导入的工程。

## 快速开始

将以下内容放入 `App.vue`，按需使用输入框和下拉选择字段：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FormRenderer, type FormSchema } from '@form-making/renderer'
import { inputField, selectField } from '@form-making/shadcn'

const fields = [inputField, selectField]
const values = ref<Record<string, unknown>>({ name: '', department: 'engineering' })

const schema: FormSchema = {
  version: '1.0',
  form: {},
  fields: [
    {
      id: 'name',
      type: 'input',
      name: 'name',
      meta: { label: '姓名' },
      props: { placeholder: '请输入姓名' },
    },
    {
      id: 'department',
      type: 'select',
      name: 'department',
      meta: { label: '部门' },
      props: {
        options: [
          { label: '研发', value: 'engineering' },
          { label: '产品', value: 'product' },
        ],
      },
    },
  ],
}
</script>

<template>
  <FormRenderer v-model="values" :schema="schema" :fields="fields" />
  <pre>{{ JSON.stringify(values, null, 2) }}</pre>
</template>
```

## 接入注意

- 字段不会自动注册，需将选中的字段定义传给 `FormRenderer` 的 `fields`。
- 在设计器中使用时，将同一组定义传给 `defineConfig({ fields, palette })`；`palette` 决定物料库展示的字段和分组。
- 导入字段会自动加载所需的预编译 CSS，无需手动引入样式或配置 Tailwind。
- 字段控件不包含表单项外壳，标签、说明和错误提示由宿主统一呈现。

## 修改字段源码

社区源码仓库包含本包实现。修改字段后，在仓库根目录运行 `pnpm dev` 查看效果，使用 `pnpm --filter @form-making/shadcn typecheck` 检查类型，使用 `pnpm --filter @form-making/shadcn build` 构建本包。通过 npm 安装时无需执行这些开发命令。

## 相关包

- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer)：独立渲染表单。
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer)：可视化设计表单。
- [@form-making/core](https://www.npmjs.com/package/@form-making/core)：字段定义与设计器配置工具。
