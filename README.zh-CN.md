<h1 align="center">
  <img src="./docs/assets/readme-logo.svg" alt="" width="48" height="42" align="absmiddle" />
  FormMaking
</h1>

<p align="center">
  简体中文 | <a href="./README.md">English</a>
</p>

FormMaking 是基于 Vue 3 和 TypeScript 的可视化表单设计器，支持拖拽设计、预览和表单渲染。

**[在线体验](https://gavinzhulei.github.io/vue-form-making)**

项目采用 pnpm monorepo 管理，设计器、渲染器和各 UI 库的字段包独立组织。设计器与渲染器共用字段定义，支持扩展字段、容器、属性编辑器、动作和样式。

## 通过 npm 安装

在 Vue 3.5+ 项目中，只需填写表单时，安装渲染器和一套字段库即可。

```bash
pnpm add @form-making/renderer @form-making/shadcn
```

运行下方设计器和填写页示例时，安装示例直接导入的四个包。

```bash
pnpm add @form-making/core @form-making/designer @form-making/renderer @form-making/shadcn
```

不指定标签时默认安装 `latest`。当前社区版发布流程会将较新的 beta 版本同步到 `latest`。如需固定版本，请按包锁定同一批次的版本号。

## 支持的 UI 库

| UI 库          | 接入方式                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| shadcn         | `@form-making/shadcn` · [Playground 注册配置](./playground/src/libraries/shadcn/config.ts)                |
| Element Plus   | `@form-making/element-plus` · [Playground 注册配置](./playground/src/libraries/element-plus/index.ts)     |
| Ant Design Vue | `@form-making/ant-design-vue` · [Playground 注册配置](./playground/src/libraries/ant-design-vue/index.ts) |

Element Plus 和 Ant Design Vue 的 Playground 配置还从 `@form-making/shadcn` 导入分组、栅格等布局。复用这些布局时，请同时安装该包。

后续会扩展更多 UI 库。你可以将项目已有的 Vue 控件封装为自定义字段，也可以[提交 Issue](https://github.com/GavinZhulei/vue-form-making/issues)，说明希望接入的 UI 库、所需控件和使用场景。

## 特性

- **可视化** - 拖拽字段并设置属性，通过预览检查表单效果，支持撤销、重做和 Schema 导入导出。

- **丰富的字段** - 使用内置字段，或将项目已有的 Vue 组件注册到表单中。

- **多终端适配** - 使用响应式布局，适配不同尺寸的终端。

- **移动端支持** - 为同一字段配置移动端组件，按终端切换交互方式。

- **灵活的布局容器** - 使用栅格、卡片、标签页、折叠面板、表格布局等容器组织复杂表单。

- **属性扩展** - 为字段扩展可配置属性和属性编辑器。

- **数据源** - 通过数据源管理接入后端数据，例如为下拉字段加载选项。

- **事件配置** - 在事件面板配置动作，完成赋值、请求数据和提交表单等操作。

- **表达式** - 使用内置公式函数进行计算、条件判断和动态赋值，也可注册自定义函数。

## 在 Vue 项目中快速使用

如需运行仓库示例或修改字段源码，在社区仓库根目录执行以下命令。`playground/` 使用 `packages/` 中的四个本地 ESM 核心包和三套字段库源码。

```sh
pnpm install
pnpm dev
```

在自己的 Vue 项目中，先按上方说明安装设计器和填写页依赖。在 `src/form-fields.ts` 中集中注册设计器和业务页面共用的字段定义。

```ts
import {
  flexField,
  groupField,
  inputField,
  selectField,
  switchField,
  textareaField,
} from '@form-making/shadcn'

export const containerFields = [groupField, flexField]
export const basicFields = [inputField, textareaField, selectField, switchField]
export const fields = [...containerFields, ...basicFields]
```

将以下代码放入 `src/App.vue`。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { defineConfig, type FormSchema } from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import { basicFields, containerFields, fields } from './form-fields'
// 安装 @form-making/renderer 后，可按需引入内置动作和公式函数。
// import { showMessageAction, builtinExpressionFunctions } from '@form-making/renderer'

// 设计器通过 v-model:schema 同步设计结果，可用 JSON.stringify(schema.value) 保存。
const schema = ref<FormSchema>({ version: '1.0', form: {}, fields: [] })

const config = defineConfig({
  fields,
  // 物料库按分组和字段 type 的顺序展示。
  palette: [
    { key: 'container', title: '容器字段', fields: containerFields.map((field) => field.type) },
    { key: 'basic', title: '基础字段', fields: basicFields.map((field) => field.type) },
  ],
  // actions: [showMessageAction],
  // expressionFunctions: builtinExpressionFunctions,
  // 关闭 localStorage 缓存，刷新时使用传入的 Schema。
  schemaCache: { enabled: false },
})
</script>

<template>
  <!-- 为设计器容器设置明确高度。 -->
  <div style="height: 100dvh">
    <FormDesigner v-model:schema="schema" :config="config" />
  </div>
</template>
```

### 在业务页面填写表单

将保存的 Schema 传给 `FormPage`，并在页面中导入上面 `src/form-fields.ts` 导出的同一份 `fields`。`FormRenderer` 根据 Schema 中的字段 `type` 查找对应的字段定义，缺少定义的字段无法正常渲染。新增字段时（包括自定义字段），请将其定义加入共享列表。

```vue
<!-- src/FormPage.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import type { FormSchema } from '@form-making/core'
import { FormRenderer, type FormRendererExpose, type ValidateOutcome } from '@form-making/renderer'
import { fields } from './form-fields'

defineProps<{ schema: FormSchema }>()

const emit = defineEmits<{
  submit: [data: Record<string, unknown>]
  'validate-failed': [outcome: ValidateOutcome]
}>()
const renderer = ref<FormRendererExpose | null>(null)
const values = ref<Record<string, unknown>>({})
</script>

<template>
  <FormRenderer
    ref="renderer"
    v-model="values"
    :schema="schema"
    :fields="fields"
    @submit="(data) => emit('submit', data)"
    @validate-failed="(outcome) => emit('validate-failed', outcome)"
  />
  <button type="button" @click="renderer?.submit()">提交</button>
</template>
```

`submit()` 会执行整表校验。校验通过后在 `@submit` 中保存数据，失败时通过 `@validate-failed` 读取错误。若使用设计器配置的提交按钮，请在设计器和渲染器中注册同一份包含 `submitAction` 的动作列表。

## API 参考

查看设计器、渲染器、字段配置和扩展接口的[社区版 API 文档](./docs/api/README.zh-CN.md)。

## 安装 Skill

[`form-making-community`](./docs/skills/form-making-community/SKILL.md) 可在 Codex 和 Claude Code 中使用，帮助你在自己的 Vue 项目里接入设计器和渲染器，或扩展物料、动作和公式。

在 Codex 中可以直接发送以下安装请求。

```text
$skill-installer 请安装 https://github.com/GavinZhulei/vue-form-making/tree/v4/docs/skills/form-making-community
```

也可以下载或克隆[社区仓库的 `v4` 分支](https://github.com/GavinZhulei/vue-form-making/tree/v4)，将整个 Skill 目录复制到自己的项目。在项目根目录运行对应工具的两行命令，并将 `/path/to/vue-form-making` 替换为社区仓库的本地路径。

```sh
# Codex
mkdir -p .agents/skills
cp -R "/path/to/vue-form-making/docs/skills/form-making-community" .agents/skills/

# Claude Code
mkdir -p .claude/skills
cp -R "/path/to/vue-form-making/docs/skills/form-making-community" .claude/skills/
```

更新已有 Skill 时，替换同名目录中的整套文件。安装后，在项目中使用 Codex 的 `$form-making-community` 或 Claude Code 的 `/form-making-community`。如未看到 Skill，可以在该项目中新开会话。

## 许可证

社区版采用 [Apache-2.0](./LICENSE)，可按协议免费商用。如需完整版功能或商业服务，见[商业授权协议](https://form.making.link/license/#/zh-CN/)。
