# @form-making/renderer

简体中文 | [English](./README.md)

基于 Schema 的 Vue 3 表单渲染器，用于将表单配置转换为可填写的界面。

在 Vue 业务页面中，把 Schema 和字段定义交给 `FormRenderer`，通过 `v-model` 接收填写值。它负责字段显示、校验与提交；数据保存由你的业务接口处理，独立填写页面无需安装设计器。

## 安装

```sh
pnpm add @form-making/renderer @form-making/shadcn vue@^3.5.0
```

## 快速开始

将以下内容放入 `App.vue`，填写姓名即可看到模型更新：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FormRenderer, type FormSchema } from '@form-making/renderer'
import { inputField } from '@form-making/shadcn'

const fields = [inputField]
const values = ref<Record<string, unknown>>({ name: '' })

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
      validators: [{ kind: 'required', message: '请输入姓名' }],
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

- 本包不内置字段；Schema 中使用的字段类型必须包含在 `fields` 中。
- 导入组件和字段会自动加载预编译 CSS，无需配置 Tailwind 或手动引入样式。
- `v-model` 同步填写值；校验、提交和重置可通过组件 ref 的 `validate()`、`submit()`、`reset()` 调用。
- 事件动作需要通过 `actions` 显式提供；可从本包导入 `builtinActions` 按需组合。
- 独立填写页面无需安装设计器。

## 相关包

- [@form-making/core](https://www.npmjs.com/package/@form-making/core)：Schema 类型与校验工具。
- [@form-making/shadcn](https://github.com/GavinZhuLei/vue-form-making/tree/v4/packages/shadcn)：shadcn 风格字段。
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer)：可视化设计器。

完整版可使用 `printAction` 或在事件脚本中调用 `await $form.print()` 和 `await $form.print(["group"])`。社区版的脚本不提供打印方法，`builtinActions` 和具名导出均不包含 `printAction`、`openDialogAction` 和 `closeDialogAction`。
