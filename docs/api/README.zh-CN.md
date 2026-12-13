# FormMaking 社区版 API 参考

简体中文 | [English](./README.md)

在 Vue 3 项目中，`FormDesigner` 负责生成表单 Schema，`FormRenderer` 负责显示表单、收集填写值和校验提交。两个页面使用同一份字段定义。可以先跑通下面的例子，再按需查阅配置项。

社区版不支持打印和表单虚拟渲染。内置物料与动作的版本范围见[社区版功能清单](./catalog.md#community-edition)。

## 查阅 API

| 你要做什么                                       | 参考文档                                                                                      |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 注册字段、组织物料、保存草稿或接入自定义预览     | [设计器与 `defineConfig()`](./zh-CN/designer.md) |
| 渲染 Schema、读取填写值、校验或提交              | [渲染器、事件与表单方法](./zh-CN/renderer.md)    |
| 开发自定义字段或容器、配置属性面板和 setter      | [字段定义、Schema 与 setter](./zh-CN/fields.md)  |
| 接入事件动作、公式、数据源、宿主脚本、主题或语言 | [应用扩展接口](./zh-CN/extensions.md)            |
| 查找已有字段和可直接注册的能力                   | [社区版内置能力清单](./catalog.md)                   |
| 查某个动作的参数或某个公式的调用方式             | [内置动作参数和公式签名](./builtin-api.md)           |

## 在 Vue 页面里设计和填写

在使用 Vue 3.5+ 和 TypeScript 的项目中安装社区版 SDK。这段示例通过 npm 接入 shadcn 字段包。

```sh
pnpm add @form-making/core @form-making/designer @form-making/renderer @form-making/shadcn @form-making/ui
```

将下面的组件放入应用页面。先把文本输入拖入设计器，在填写区输入值，再点击提交。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { defineConfig, type FormSchema } from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import zhCN from '@form-making/designer/locale/zh-CN'
import { FormRenderer, type FormRendererExpose, type ValidateOutcome } from '@form-making/renderer'
import { inputField } from '@form-making/shadcn'
import { ConfigProvider } from '@form-making/ui'

const fields = [inputField]
const config = defineConfig({
  fields,
  palette: [{ key: 'basic', title: '基础字段', fields: [inputField.type] }],
  schemaCache: { enabled: false },
})

const schema = ref<FormSchema>({ version: '1.0', form: {}, fields: [] })
const values = ref<Record<string, unknown>>({})
const renderer = ref<FormRendererExpose | null>(null)
const submitted = ref<Record<string, unknown>>()

function onSubmit(data: Record<string, unknown>, outcome: ValidateOutcome) {
  submitted.value = outcome.valid ? data : undefined
}
</script>

<template>
  <ConfigProvider :locale="zhCN">
    <div style="height: 600px">
      <FormDesigner v-model:schema="schema" :config="config" />
    </div>
    <FormRenderer
      ref="renderer"
      v-model="values"
      :schema="schema"
      :fields="fields"
      @submit="onSubmit"
    />
    <button type="button" @click="renderer?.submit()">提交</button>
    <pre v-if="submitted">{{ JSON.stringify(submitted, null, 2) }}</pre>
  </ConfigProvider>
</template>
```

## 区分设计配置、Schema 和填写值

- `defineConfig({ fields, palette })` 配置设计器。`fields` 注册可识别的字段类型，`palette` 决定物料库展示和顺序。
- `defineField()` 定义一种可复用字段，包含控件、默认模板和可编辑属性。新增独立字段前，先查内置能力并确认 `type` 唯一。
- `v-model:schema` 保存具体表单。业务页面可将 Schema 序列化为 JSON，导入时先解析，再执行 [Schema 校验和字段结构校验](./zh-CN/fields.md#默认模板与实例)。
- `FormRenderer` 的 `v-model` 保存填写值，`submit` 事件提供提交数据和校验结果。调用业务保存接口时先检查 `outcome.valid`。
- 使用动作、公式、数据源或脚本时，分别给设计器和填写页传入同一份宿主能力，具体参数见上面的章节。

不同 SDK 版本的公开导出和社区能力可能不同。查看与项目实际安装版本对应的类型声明和章节里的社区版说明。
