# @form-making/core

简体中文 | [English](./README.md)

FormMaking 的核心契约与工具包，用于定义字段能力、组织表单 Schema 和校验结构。

你可以用它在 Node.js 或浏览器中检查 Schema，也可以为 Vue 应用定义字段与设计器配置。本包没有 Vue 或 DOM 运行时依赖；需要展示表单时，再搭配 renderer 和字段包。

## 安装

```sh
pnpm add @form-making/core@latest
```

安装命令使用 `latest` 标签。

## 快速开始

定义一个包含姓名字段的 Schema，并检查结构是否合法：

```ts
import { validateSchema, type FormSchema } from '@form-making/core'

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

const result = validateSchema(schema)

if (result.ok) {
  console.log('Schema 结构有效', result.value)
} else {
  console.error('Schema 结构错误', result.errors)
}
```

## 接入注意

- `validateSchema` 检查 Schema 结构；填写值的必填、长度等校验由渲染器执行。
- Schema 保存可序列化的配置，组件和动作执行函数通过字段定义或应用配置提供。
- `name` 用于绑定表单值，`id` 用于标识节点；每个节点的 `id` 必须唯一。
- 本包提供契约与工具，展示表单需要搭配渲染器和字段包。

## 相关包

- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer)：根据 Schema 渲染表单。
- [@form-making/shadcn](https://github.com/GavinZhuLei/vue-form-making/tree/v4/packages/shadcn)：提供 shadcn 风格字段。
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer)：可视化编辑 Schema。
