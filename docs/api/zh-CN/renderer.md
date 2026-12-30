# 渲染器 API

[API 索引](../README.zh-CN.md) · [设计器](./designer.md) · [字段与 Schema](./fields.md)

## `FormRenderer`

从 `@form-making/renderer` 导入。`Model` 为 `Record<string, unknown>` 或你的业务模型。组件使用 `schema.fields` 的 `type` 匹配字段定义，并通过上层 `ConfigProvider` 继承语言和主题。

| Prop                  | 类型和默认行为                                                                   |
| --------------------- | -------------------------------------------------------------------------------- |
| `schema`              | 必填 `FormSchema`。结构配置与填写值分别传入。                                    |
| `fields`              | 必填 `FieldDefinition[]`。使用设计该 Schema 的同一组定义。                       |
| `modelValue`          | 可选 `Model`，支持 `v-model`。缺少的键按节点 `props.defaultValue` 初始化。       |
| `device`              | 可选 `'pc'` 或 `'mobile'`。省略时依据视口宽度决定，低于 `640px` 使用移动端。     |
| `disabled`            | 可选 `boolean`，默认 `false`。禁用整表可与字段和容器状态叠加。                   |
| `icons`               | 可选 `IconCatalog<Component>`。省略时可继承上层图标目录。                        |
| `actions`             | 可选 `ActionDefinition[]`。省略时没有注册动作。                                  |
| `expressionFunctions` | 可选 `readonly ExpressionFunctionDefinition[]`。显式传入可在表达式中使用的函数。 |
| `dataSources`         | 可选 `readonly DataSource[]`。传入设计器注册的列表，表单内同 ID 的数据源优先。   |
| `dataSourceProvider`  | 可选 `DataSourceProvider`，配置请求能力和超时。                                  |
| `dataSourceResolver`  | 可选 `DataSourceResolver`。自定义预览可转发设计器提供的 resolver，复用加载结果。 |
| `scriptRuntime`       | 可选 `ScriptRuntime`。宿主为脚本动作、脚本校验及 HTTP 脚本提供执行器。           |

| 事件                     | 载荷和时机                                                                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue`      | `(value: Model)`，同步填写数据和运行时更新。                                                                                                       |
| `submit`                 | `(value: Partial<Model>)`，仅提交校验通过后触发。                                                                                                  |
| `validate-failed`        | `(outcome: ValidateOutcome)`，整表校验失败时触发。                                                                                                 |
| `event-error`            | `{ source?: 'form', fieldId?: string, event: string, actionId?: string, message: string }`，运行时事件诊断。                                       |
| `state-expression-error` | `{ fieldId, property: 'hidden' \| 'disabled', scopePath: Array<string \| null>, diagnostics: ExpressionDiagnostic[] }`，隐藏或禁用表达式求值失败。 |

条件必填的求值错误写入宿主控制台。

`ValidateOutcome` 为 `{ valid: boolean, errors: ValidationError[] }`。`ValidationError` 的 `path` 为 `string[]`，`message` 为字符串，`kind` 为校验规则种类或 `dataSource`。表单事件 `ready` 在初始化动态值后运行，`reset`、`change`、`submit`、`validateFailed` 是 Schema 内的事件名。[事件配置](./extensions.md#动作)

### 提交按钮的执行顺序

在设计器和填写页注册 `submitAction` 后，可将它配置到按钮的点击事件。动作调用 `submit()`，无需先调用 `validate()`。

- 校验通过后，先执行 `form.events.submit`，再触发 `@submit(value)`，然后继续按钮后续动作。`value` 是按字段提交配置过滤的校验快照。
- 校验失败后，先执行 `form.events.validateFailed`，再触发 `@validate-failed(outcome)`，并结束按钮动作链。正常校验失败不触发 `event-error`。
- 表单事件动作可通过 `$event.value` 读取对应的提交快照或校验结果。渲染器等待动作完成，但不会等待 Vue 监听器内的保存请求。

单独调用 `validate()` 也会通知整表校验失败。单字段校验不会触发上述事件。升级时将原来依赖 `submit` 第二个参数的错误处理移到 `@validate-failed`。

## 实例与脚本方法

通过组件模板 ref 使用 `FormRendererExpose<Model>`。执行自定义动作时，`context.form` 提供 `FormApi`。`RendererFormApi` 是 `FieldEventFormApi` 的别名，公共方法统一支持路径和 `{ id }`。数据路径可传字符串或 `Array<string | number>`，例如 `['orders', 0, 'amount']`。数字指定行索引。

从 `@form-making/core` 导入类型 `FieldTarget` 和 `FieldConfigResult<T>`。前者支持绑定路径和 `{ id }`，后者表示单个结果、`undefined` 或嵌套数组。每省略一层子表下标，结果就多一层数组。`getProps(target)` 等配置读取方法使用这一结果类型。

`callMethod<T>(target, method, args?)` 只调用单个控件，返回 `Promise<T | undefined>`。传完整路径（如 `rows.0.name`）或字段 ID。按 ID 调用时，`rowIndexes` 从外到内补齐当前事件未确定的行，索引从 0 开始。虚拟离屏控件按需挂载。

| 成员                                                         | 行为                                                                                                              |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `values`                                                     | 只读的当前模型。用 `v-model` 或写入方法修改表单。                                                                 |
| `getValue(target)`                                           | 读取当前值。                                                                                                      |
| `setValue(target, value)`                                    | 按路径或 ID 写入。实例方法返回 `void`，动作上下文可能返回 Promise，可用 `await`。省略数组索引时写入匹配的现有行。 |
| `setHidden(target, hidden)`、`setDisabled(target, disabled)` | 按路径或 ID 设置运行时隐藏或禁用，可定位单行，或以省略索引的路径覆盖整列。重置会清除这些运行时覆盖。              |
| `reset()`                                                    | 恢复初始值及运行时状态，清理校验错误。                                                                            |
| `validate()`                                                 | 实例返回 `Promise<ValidateOutcome>`，执行全表校验。                                                               |
| `submit()`                                                   | 实例返回 `Promise<ValidateOutcome>`，校验通过后发出 `submit`。                                                    |
| `refreshDynamicValues()`                                     | 重新计算当前表单或草稿中启用的动态值，返回 `void` 或 `Promise<void>`。                                            |
| `requestDataSource(id)`                                      | 强制加载已配置的数据源并返回 `Promise<JsonValue>`。                                                               |
| `setValue({ id }, value)`                                    | `RendererFormApi` 按 Schema 节点 ID 写入 JSON 值；共享子表层级使用当前行，其他层级更新所有已有记录。              |
| `setHidden({ id }, hidden)`、`setDisabled({ id }, disabled)` | `RendererFormApi` 按节点 ID 控制状态，共享子表层级作用于当前行，其他目标层级覆盖所有行。                          |

如果在运行时之外构造表单能力，使用 `createFormApi(implementation, { base?, active? })` 或 `createFieldEventFormApi(...)`。`base` 提供委托，`active()` 用于阻止失效上下文继续写入，不支持的方法会抛出上下文错误。`createFormApiDefinition(valueProperties?, scope?)` 生成 `$form` 编辑器元数据，`scope` 可为 `form`、`fieldEvent` 或 `readonly`。这些函数来自 `@form-making/core`，`FormScriptApi` 是 `FormApi` 的类型别名。

共享 SDK 契约还声明 `print(): Promise<void>`、`print(fieldIds: string[]): Promise<void>`、`openDialog(id)`、`closeDialog(id)` 和 `closeCurrentDialog()`。社区版仅组件实例保留打印方法，调用时显示版本提示，脚本不提供 `$form.print`，内置物料库也没有表单弹窗和弹窗子表。可用动作见[社区版内置能力清单](../catalog.md#community-edition)。

## 共享字段入口

自定义字段或字段包从 `@form-making/renderer/shared` 导入以下可复用能力。实际表单组件和内置动作、公式由宿主从 renderer 根入口导入。

分页控件使用 `PaginationFieldProps` 配置页码和每页条数的键名，默认分别为 `page` 和 `pageSize`。`paginationRules` 提供校验规则，`usePaginationField` 返回分页状态及 `setPage`、`setPageSize`、`setTotal` 方法。

在封装组件的 setup 中调用 `useForwardMethods({ include?, exclude? })`，将返回的函数绑定到内部控件的 ref。默认转发控件显式公开的方法，普通 setup 组件用 `include` 指定方法名。`exclude` 排除指定方法，封装组件自己公开的同名成员优先。

| 导出                                                                         | 用法                                                                                                                                                                                              |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `valueEvents`、`focusValueEvents`、`clickEvents`、`dialogEvents`             | 可组合到 `FieldDefinition.events` 的事件定义。值事件映射到 `update:modelValue`，增加焦点时映射到 `focusin`、`focusout`，按钮映射到 `click`，弹窗事件映射到 `open`、`confirm`、`cancel`、`close`。 |
| `createDefaultOptions(labelFor, count = 2)`                                  | `labelFor` 接收从 `1` 开始的序号，生成 `{ label, value }[]`，值为 `option1`、`option2` 等稳定标识。                                                                                               |
| `optionValueType(options)`                                                   | 根据选项及嵌套选项推断统一值类型，空或混合类型返回 `object`。                                                                                                                                     |
| `isOptionValue(value)`、`isOptionValueArray(value)`、`isObjectRecord(value)` | 分别检查字符串或有限数字、这样的数组、非空且非数组对象。                                                                                                                                          |
| `useFormResetKey(): Readonly<Ref<number>>`                                   | 返回只读的重置计数。表单重置或替换外部数据时，控件可监听该值的变化，清理独立于模型值的临时状态。                                                                                                  |
| `rendererComposer`、`useRendererLocale()`                                    | 前者定义渲染器消息资源，后者返回跟随 `ConfigProvider` 的 `{ t, locale }`。`RendererLocale`、`RendererMessages`、`RendererMessageKey` 和 `RendererTranslate` 在根入口和共享入口均可导入。          |
| `provideIconCatalog(getIcons)`、`useIconCatalog()`、`useCatalogIcon(getId)`  | 提供或继承图标目录，按当前语言读取目录或单个图标。`use*` 返回计算引用。                                                                                                                           |
| `reportRuntimeError(title, detail)`                                          | 将诊断交给宿主控制台。                                                                                                                                                                            |
| `useScopedStyleChunks(getSchema, scope, getFields, getDevice)`               | 根据 `FieldDefinition` 映射和设备生成响应式的作用域样式片段。                                                                                                                                     |
| `createStyleSheetDirective()`、`STYLE_SHEET_CHANGE_EVENT`                    | 在 `<style>` 上按片段增量维护 CSS，更新后可监听 `fm-style-sheet-change`，`detail.keys` 为变化键。                                                                                                 |

## 内置能力导出

`builtinActions`、`builtinExpressionFunctions`、所有单项动作和公式的导出名见[内置能力清单](../catalog.md)。传自定义动作时可沿用同一组内置定义。`FieldDefinition`、`FieldPrintProps`、`FormSchema`、`FieldNode`、`FieldMeta`、`ValidatorRule` 也由 renderer 根入口转出，契约见[字段和 Schema](./fields.md)；`defineField()` 和 `defineConfig()` 使用 core 入口。
