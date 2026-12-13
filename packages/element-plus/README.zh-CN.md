# @form-making/element-plus

简体中文 | [English](./README.md)

在 Vue 业务页面中使用 Element Plus 风格的表单字段。字段定义同时供 FormMaking 设计器和渲染器使用，包含控件、默认配置和属性编辑选项。

本包提供输入、选择、日期时间等字段，以及卡片、基础子表和卡片子表等容器；可用定义以包的公共导出为准。

## 安装与源码接入

本字段库通过主仓库和社区仓库的 `packages/element-plus` 提供源码，不再发布 npm 包。字段库中只有 shadcn 提供官方 npm 包。

在仓库根目录安装依赖并启动示例：

```sh
pnpm install
pnpm --filter playground dev
```

在示例中选择 Element Plus。工作区应用通过 `"@form-making/element-plus": "workspace:*"` 引用本地字段包，沿用仓库的 Vite 和 TypeScript 源码解析配置。独立项目需要接入字段源码及相应构建配置，或自行构建分发。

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

## 标签页布局

在 `fields` 中同时注册本包的 `tabsField` 和 `tabPaneField`，仅将 `tabs` 加入 `palette` 的容器组。拖入后包含两个空页签，通过管理页签调整标题、顺序和默认页。页签内字段沿用父级数据作用域。

属性面板的 `tabPosition` 支持上、下、左、右，默认顶部。`type` 支持默认（空字符串）、`card` 和 `border-card`。

`defaultActiveValue` 引用页签的 `value`，同一布局内的 `value` 必须唯一。填写时隐藏页签不显示，禁用页签不可选择；已访问的内容在切换后保留。打印按顺序展开全部可见页签。

默认下划线仍保存为 `type: ''`；属性面板将默认选项映射为这个原生值。Element Plus Tabs 不提供原生 size 属性。

## 折叠面板

同时注册 `accordionField` 和 `accordionItemField`，仅将 `accordion` 加入容器物料组。新建容器包含两个面板，默认多项展开且首项展开。通过属性面板管理标题、顺序、展开模式和默认展开项。

`accordion.props.type` 支持 `single` 和 `multiple`，`defaultExpandedValues` 保存面板项 `props.value` 的数组。面板项使用 `children` 承载字段，不增加表单数据层级。展开状态不写入填写数据；打印按顺序展开全部可见面板。

## 按钮组

注册 `buttonGroupField`，将 `button-group` 加入通用物料组。默认包含两个按钮，`direction` 支持 `horizontal`（默认）和 `vertical`，采用 Element Plus 原生拼接样式。通过操作区管理按钮属性、顺序和动作；按钮复用本包 Button 配置，尺寸和禁用状态由宿主统一传入。按钮组保留朴素和圆角配置，不配置圆形、文字和链接按钮参数。不绑定填写数据，打印时隐藏。公开 `ButtonGroupControl` 和 `ButtonGroupFieldProps` 供独立使用。
