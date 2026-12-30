# 设计器 API

[API 索引](../README.zh-CN.md) · [字段与 Schema](./fields.md) · [渲染器](./renderer.md)

## `defineConfig()`

`defineConfig(config: DesignerConfig): DesignerConfig` 从 `@form-making/core` 导入。它保留配置对象的类型校验，创建动作和表达式注册检查。字段列表由宿主组装，每个 `type` 使用一个定义。

| 配置成员                        | 类型和默认行为                                    | 作用                                                                                                                                   |
| ------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `fields`                        | 必填 `FieldDefinition[]`                          | 注册画布和预览使用的全部字段，包括只供父容器创建的子类型。                                                                             |
| `palette`                       | 必填 `PaletteGroupDefinition[]`                   | 按数组顺序组织可从物料库添加的字段。可传 `[]`。                                                                                        |
| `actions`                       | `ActionDefinition[]`，默认空                      | 显式注册动作，按需组合内置和扩展定义。                                                                                                 |
| `expressionFunctions`           | `readonly ExpressionFunctionDefinition[]`，默认空 | 显式注册编辑器、试算和预览使用的函数。                                                                                                 |
| `canvasLoadingMask`             | `string`，默认内置标识                            | 覆盖画布和预览的加载标识，传图片 URL。                                                                                                 |
| `history.capacity`              | `number`，默认 `50`，取整并限制在 `1` 到 `200`    | 设置撤销快照的上限。                                                                                                                   |
| `schemaCache.enabled`           | `boolean`，默认 `true`                            | 有效的本地缓存可作为初始 Schema。设为 `false` 时，宿主负责保存和恢复。                                                                 |
| `schemaCache.key`               | `string`，默认 `form-making:designer:schema:v1`   | 浏览器 localStorage 的存储键。                                                                                                         |
| `styleSystem`                   | `StyleSystemConfig`，默认使用内置目录             | 按分组和属性覆盖样式面板能力。[样式配置](./extensions.md#样式)                                                                         |
| `dataSources`                   | `readonly DataSource[]`，可选                     | 宿主注册的数据源列表。内置预览自动接收该列表。                                                                                         |
| `dataSourceProvider`            | `DataSourceProvider`，可选                        | 提供 `fetch?: typeof globalThis.fetch` 和 `timeoutMs?: number`。默认全局 `fetch`，超时 `30_000` 毫秒。[数据源](./extensions.md#数据源) |
| `scripts.runtime`               | `ScriptRuntime`，可选                             | 为脚本动作、校验和 HTTP 阶段脚本提供执行器与 API。[脚本](./extensions.md#脚本运行器)                                                   |
| `behavior.selectAfterDrag`      | `boolean`，默认 `true`                            | 拖放完成后自动选中目标字段。                                                                                                           |
| `behavior.nestedDropHysteresis` | `number`，单位像素，默认 `0`                      | 控制父子容器之间切换落点所需的距离，`0` 关闭距离限制。                                                                                 |
| `previewComponent`              | Vue `Component`，默认 `FormRenderer`              | 替换设计器内置预览内容，契约见下文。                                                                                                   |

`PaletteGroupDefinition` 的 `key`、`title`、`fields` 必填，`icon` 可选，为 PascalCase 的 Lucide 图标名称。`fields` 是有序的 `type` 字符串数组，引用已注册定义；只登记在 `config.fields` 的类型依然可渲染。

设计器在实例初始化时读取缓存。对已挂载的实例切换 `schemaCache.key` 会把当前 Schema 写入新键，可能覆盖该表单的草稿。多表单共用设计页面时，为每张表单设置独立的缓存键，并绑定 `<FormDesigner :key="formId">`，让切换表单时创建新实例。也可以设置 `schemaCache.enabled: false`，由宿主保存和恢复各表单。

```ts
import { defineConfig } from '@form-making/core'
import { inputField } from '@form-making/shadcn'

const config = defineConfig({
  fields: [inputField],
  palette: [{ key: 'basic', title: '基础字段', fields: [inputField.type] }],
  schemaCache: { key: 'form-making:customer-profile' },
})
```

## `FormDesigner`

从 `@form-making/designer` 导入。为外层容器提供明确高度，使用 `v-model:schema` 跟随设计结果。`schema: FormSchema`、`config: DesignerConfig` 必填，`icons?: IconCatalog<Component>` 为属性面板、画布和预览提供图标。主题和语言由上层 `ConfigProvider` 提供。

| 接口                                 | 类型和行为                                                                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `update:schema(schema)`              | `FormSchema` 更新，供 `v-model:schema` 使用。                                                                                   |
| `change(schema)`                     | 同步通知 Schema 变化。初次恢复的缓存内容与传入值不同时也会通知。                                                                |
| `preview-submit({ value, outcome })` | 预览提交校验通过后提供数据快照和校验结果。                                                                                      |
| `scrollToSelected(options?)`         | `FormDesignerExpose` 上的方法。`CanvasScrollToOptions` 可设置 `behavior`、`block`、`inline`。返回是否找到可滚动定位的选中节点。 |

## `useDesigner()` 与 `DesignerApi`

在父组件的 `<script setup>` 中，将模板引用传给 `useDesigner(designer)`。在已有的 `<FormDesigner>` 上添加 `ref="designer"`，挂载后即可调用 `api.getSchema()` 等方法。

```ts
import { shallowRef } from 'vue'
import { useDesigner, type DesignerApi, type FormDesignerExpose } from '@form-making/designer'

const designer = shallowRef<FormDesignerExpose | null>(null)
const api: DesignerApi = useDesigner(designer)
```

可以提前解构方法。每次调用时，方法都会读取引用当前指向的实例。设计器尚未挂载或已卸载时，调用会抛出异常。

在设计器的子组件（例如放入 `#toolbar` 插槽的独立工具栏）中，在 `setup()` 内调用 `const { openImport, openExport } = useDesigner()`，即可操作最近的 `FormDesigner` 祖先。没有该祖先且未传引用时，`useDesigner()` 会抛出异常。

两种用法都返回 `DesignerApi`。也可以通过 `FormDesignerExpose` 的只读属性 `api` 访问以下方法。

| 方法                                                                                  | 行为                                                                                         |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `openDataSource(): void`                                                              | 打开数据源管理。                                                                             |
| `openStyleSheet(): void`                                                              | 打开样式表编辑器。                                                                           |
| `openImport(): void`                                                                  | 打开 Schema 导入对话框。                                                                     |
| `openExport(): void`                                                                  | 打开 Schema 导出对话框。                                                                     |
| `getSchema(): FormSchema`                                                             | 提交当前属性编辑并返回独立快照。修改快照不会改变设计器中的表单。                             |
| `setSchema(schema: FormSchema, options?: { clearHistory?: boolean }): ValidateResult` | 校验通过后替换表单，默认可撤销。传入 `{ clearHistory: true }` 会在成功后清空撤销和重做记录。 |

用 `result.ok` 判断 `setSchema()` 是否成功。成功时 `result.value` 为通过校验的 Schema。失败时可读取 `result.errors`，当前表单和历史记录保持不变。

## 自定义预览

`previewComponent` 会接收 `schema`、`fields`、`device`、`disabled`、`actions`、`expressionFunctions`、`dataSources`、`dataSourceProvider`、`dataSourceResolver`、`scriptRuntime` 和 `modelValue`。包装 `FormRenderer` 时保留这些输入并转发 `update:modelValue`、`submit(value)` 和 `validate-failed(outcome)`。透传 `dataSourceResolver` 可复用画布的数据源请求和缓存。保持包装器处于宿主的语言和图标配置范围内。

要支持预览工具栏，包装器应暴露 `submit()`、`validate()` 和 `reset()`，返回值沿用 [FormRendererExpose](./renderer.md#实例与脚本方法)。社区版不支持打印。配置自定义预览时，设计器隐藏内置打印入口。

## `ActionConfigDialog`

从 `@form-making/designer` 导入。独立使用时提供 `open: boolean`、`schema: FormSchema`、`targets: ActionTarget[]`。`ActionTarget` 为 `{ id, label, bound }`。

| 可选 prop                                                                                       | 用途                                                   |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `action?: FieldEventAction`                                                                     | 编辑现有动作，省略时新建。                             |
| `node?: FieldNode`、`eventLabel?: string`                                                       | 来源字段与事件描述。                                   |
| `fields?: FieldDefinition[]`                                                                    | 用于选择、验证目标字段，在设计器内部可继承字段注册。   |
| `api?: ScriptApiRegistry`                                                                       | 提供脚本 API 文档和提示。                              |
| `actions?: ActionDefinition[]`、`expressionFunctions?: readonly ExpressionFunctionDefinition[]` | 提供动作注册和条件表达式函数。                         |
| `previousActions?: FieldEventAction[]`                                                          | 提供当前事件的前序动作，供编辑器推导可引用的结果变量。 |

`update:open(boolean)` 支持 `v-model:open`。`save(action, options?)` 返回可保存的动作实例，第二参数的 `dataSources: HttpDataSource[]` 用于联合保存弹窗内修改的数据源。调用方将结果写入相应表单或字段事件。[动作契约](./extensions.md#动作)

## 表达式组件

三个组件均从 `@form-making/designer` 导入。`ExpressionEditorProps` 的 `modelValue: string`、`context: ExpressionContext` 必填，`values?: Readonly<Record<string, ExpressionValue>>`、`evaluationOptions?: ExpressionEvaluationOptions` 可选。[表达式契约](./extensions.md#表达式)

| 组件                     | 接口                                                                                                                                                                                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ExpressionEditor`       | 内嵌编辑器。发出 `update:modelValue`、`update:valid`、`save`，暴露 `validate()` 和 `focus()`。                                                                                                                                                                  |
| `ExpressionEditorDialog` | `ExpressionEditorDialogProps` 额外要求 `open: boolean`，支持 `title?: string`、`width?: string \| number` 和 `trigger` 插槽。`update:open` 用于开关，确认时发出 `update:modelValue` 与 `confirm`。                                                              |
| `ExpressionInput`        | `ExpressionInputProps` 继承弹窗的输入配置，由组件管理 `open`。支持 `placeholder`、`ariaLabel`、`size`、`disabled`、`readonly`、`clearable`（默认 `true`）、`maxRows`（`1`、`2`、`3`，默认 `1`）。发出 `update:modelValue`、`confirm`、`clear`，暴露 `focus()`。 |

## 属性面板上下文

`useFieldContext(): ComputedRef<FieldContext>` 用于设计器字段属性区的自定义 setter。`node` 是当前节点，`path` 是所在数组路径，`index` 是数组下标。例子为 `path: ['fields', '0', 'children']` 与 `index: 1`。调用 `applyOp(op)` 写入 Schema 并记录历史；连续输入可用 `beginPropEdit()`、`previewOp(op)`、`flushPropEdit()` 合并历史。异步回调重新读取 `.value`。

`DesignerOp` 按 `kind` 区分操作。定位字段时使用 `path`、`index`，移动操作使用 `fromPath`、`fromIndex`、`toPath`、`toIndex` 和可选 `position`。

| 操作                                                                                                            | 数据                                                                                                                                                                                    |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `insert`、`remove`、`move`                                                                                      | 插入附 `node`，删除只需定位，移动使用源与目标位置。                                                                                                                                     |
| `update-props`、`update-meta`、`update-validators`、`update-events`、`update-styles`、`update-container-styles` | 对应传 `props`、`meta`、`validators`、`events`、`styles`、`containerStyles`。                                                                                                           |
| `update-field`、`update-state`、`update-position`                                                               | 分别传 `field`、`state`、`position`。`field` 可更新 `name`、`bind`、`submit`、`dynamicValue`、`styles`、`containerStyles`、`css`、`containerCss`、`styleClass`、`containerStyleClass`。 |
| `update-container`、`update-action-children`                                                                    | 容器传 `FieldContainerPatch` 中的 `props` 或 `children`，操作区传 `actionChildren`。                                                                                                    |
| `update-form`、`update-style-sheet`、`save-data-source`、`remove-data-source`、`replace`                        | 分别传 `form`、`styleSheet`、`source`、`id`、`schema`。                                                                                                                                 |

公共 setter 组件及字符串标识见[字段 API](./fields.md#setter)和[内置清单](../catalog.md)。`DesignerLocale` 是可扩展的 UI 语言对象，见[宿主语言](./extensions.md#语言与图标)。
