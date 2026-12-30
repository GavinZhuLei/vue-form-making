# 动作、表达式与宿主 API

[API 索引](../README.zh-CN.md) · [内置动作参数与公式签名](../builtin-api.md) · [内置能力清单](../catalog.md)

## 动作

`defineAction<Params, Form>(definition)` 从 `@form-making/core` 导入，返回 `ActionDefinition`。`type`、`title` 和 `execute(params, context)` 必填，`type` 在同一个注册列表中唯一。`ActionRuntimeDefinition` 是运行时最小形状，包含 `type`、`execute` 和可选 `validate`。

| 定义成员                                | 用途                                                                                          |
| --------------------------------------- | --------------------------------------------------------------------------------------------- |
| `defaultParams?: Params`                | 可序列化的 JSON 对象，作为创建动作的初始参数。`ActionParams` 为 `Record<string, JsonValue>`。 |
| `description`、`group?: { key, title }` | 展示说明和分组。                                                                              |
| `parameters`                            | 每个参数可配置 `ActionParameterDefinition`。                                                  |
| `validate(params, context)`             | 同步或异步验证。无返回值表示通过，失败时抛错。                                                |
| `summary(params, context)`              | 可选的编辑器摘要。                                                                            |
| `resultVariable(params)`                | 声明一个动作结果变量名，供编辑器后续提供提示。                                                |
| `execute(params, context)`              | 支持异步，返回 `false` 正常结束当前动作链。                                                   |

`ActionParameterDefinition` 要求 `label`，可设 `description`、`setter`、`setterProps`、`required`、`visible`、`defaultValue(context)`。`description`、`setterProps` 中各值及 `visible` 可由 `ActionParameterContext` 动态决定。`defaultValue` 只在新建时使用。`required` 拒绝缺失、`null`、空白字符串和空数组，`0`、`false` 是有效值。

`ActionValidationContext` 公开 `schema`、`targets`、`node?`、`fields?`、`source?`、`locale?`、`api?`、`translate?`、`resultVariables?`。`ActionTarget` 是 `{ id, label, bound }`；`ActionValidationMessage` 是传给 `translate` 的校验消息键。`ActionEditorContext` 增加 `scriptContext`；`ActionParameterContext` 再增加 `params`、`name`、`value`。`ActionExecutionContext` 提供 `form`、`actionId`、`signal?`、`field?`、`event`、`results?`、物化后的 `api`、`validation` 与 `runScript(code, actionId)`。事件携带 `type`、`value`、`previousValue`、可选 `path`。

`FieldEventAction` 保存 `{ id, type, params, condition?, onError? }`。`condition` 是布尔表达式源码，`onError` 支持 `stop` / `continue`，默认停止动作链。`FieldEventConfig` 为 `{ actions: FieldEventAction[] }`。`FORM_EVENT_NAMES` 为 `ready`、`reset`、`change`、`submit`、`validateFailed`（`FormEventName`），`FormEvents` 从它们映射到事件配置。字段事件名来自字段定义。`EventSource` 为 `{ kind: 'form' }` 或 `{ kind: 'field', fieldId }`。

- `isFieldEventConfig(value)` 检查单个事件配置。`collectEventBindings(schema)` 返回 `EventBinding[]`，每项有 `source`、`event`、`config`。`readEventConfig(schema, source, event)` 查找配置。`updateEventConfig(schema, source, event, config)` 返回新 Schema，传 `undefined` 可删除配置。
- `validateActionParams(definition, params, context)` 校验 JSON、必填和定义的 `validate`。`createActionExecutor(actions?, { expressionFunctions? })` 返回 `ActionExecutor`，其 `execute(action, context)` 处理单个动作（参数校验、条件和执行）。`ActionExecutorOptions` 控制可用公式列表。宿主按表单配置注册动作；示例见[扩展指南](../../skills/form-making-community/references/zh-CN/extensions.md#事件和动作)。

## 表达式

`defineExpressionFunction(definition)` 创建 `ExpressionFunctionDefinition`。元数据包括 `name`（大写标识符）、`label`、`group`、`description`、`parameters`、`returns`、`examples`。`returns` 是 `ExpressionType` 或从参数类型推导返回类型的函数。同步的 `handler(args, context)` 与 `lazyHandler(getters, context)` 二选一。普通 `handler` 可搭配同步 `validate(args, context)`，惰性函数按需调用取值函数。`ExpressionFunctionContext` 提供 `parameters` 与本次求值的 UTC 毫秒值 `now`。

| 类型或函数                                                 | 配置                                                                                                                                                                                                                                    |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ExpressionType`、`ExpressionValue`                        | 类型标记为 `string`、`number`、`boolean`、`object`、`array`、`null`、`unknown`。值支持普通 JSON 形状和 `undefined`。                                                                                                                    |
| `ExpressionParameterDefinition`                            | `name`、`type`（单个或数组），可加 `description`、`optional`、`variadic`。可变参数放在最后。                                                                                                                                            |
| `ExpressionVariableDefinition`                             | `id`、`label`、`path`（字符串或数字分段）、`type`，可加 `description`、`group`、`children`、`items`。                                                                                                                                   |
| `ExpressionContext`                                        | `variables`、`functions`，可加 `expectedType`。                                                                                                                                                                                         |
| `ExpressionEvaluationOptions`                              | 可注入 `parameters` 和 `now()`，后者返回 UTC 毫秒时间戳。                                                                                                                                                                               |
| `createExpressionEngine(context)`                          | 返回 `ExpressionEngine`。`analyze(source)` 返回 `ExpressionAnalysis`（`type`、`diagnostics`、`references`）；`evaluate(source, values, options?)` 返回 `ExpressionEvaluationResult`（成功时 `value` 和 `type`，失败时 `diagnostics`）。 |
| `ExpressionDiagnostic`、`ExpressionReference`              | 诊断含 `code: ExpressionDiagnosticCode`、`from`、`to`、`message`、可选 `name`；引用含 `from`、`to`、`variable`。                                                                                                                        |
| `createFormExpressionVariables({ schema, fields, root? })` | 从当前字段定义和 Schema 派生变量说明，供编辑器和引擎使用。                                                                                                                                                                              |

向设计器 `expressionFunctions` 和渲染器同名 prop 显式传入同一列表。内置函数与单独导出见[公式签名](../builtin-api.md)。

## 数据源

调用 `mergeDataSources(registered?, local?)` 合并注册列表与表单列表。两个参数均为 `readonly DataSource[]`，默认空数组。同 ID 的表单副本完整替换注册项，表单独有项追加到末尾。函数校验两份列表及合并后的名称冲突，返回新的 `DataSource[]`，不写回 Schema。

`FormSchema.dataSources` 保存 `DataSource[]`，每项的 `id` 和 `name` 唯一。`DataSourceBase` 包含 `id`、`name`，可用 `createDataSourceId()` 生成 ID。`JsonValue` 表示 JSON 可序列化的数据。

| 类型                                     | 结构                                                                                                                                                                                                                                                       |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `StaticDataSource`                       | `{ id, name, type: 'static', data: JsonValue }`。                                                                                                                                                                                                          |
| `HttpDataSource`                         | `{ id, name, type: 'http', request, extraction?, handlers? }`。`request` 含 `method`（`GET`、`POST`、`PUT`、`PATCH`、`DELETE`、`HEAD`、`OPTIONS`）、`url`，可加 `query`、`headers`、`body`。`GET` 和 `HEAD` 无请求体。                                     |
| `ConfigValue<T extends string = string>` | `{ type: 'string', value: T }`，表示一个字符串配置值。                                                                                                                                                                                                     |
| `RequestEntry`                           | `{ enabled: boolean, name: string, value: ConfigValue, description?: string }`，供请求头、查询参数和请求体的表单项使用。                                                                                                                                   |
| `HttpBody`                               | `{ type: 'json', value: JsonValue }`、`{ type: 'text', value: string }`，或 `{ type: 'form-data' \| 'form-urlencoded', entries: RequestEntry[] }`。                                                                                                        |
| `ScriptHandler`                          | `{ enabled: boolean, code: string }`，可放到 `handlers.beforeRequest`、`handlers.afterResponse`、`handlers.onError`。                                                                                                                                      |
| `extraction`                             | `{ type: 'jsonpath', expression: string }`。支持 `$`、属性路径及非负数组下标。                                                                                                                                                                             |
| 选项绑定                                 | `OptionsMode` 为 `manual` 或 `dataSource`，保存在 `props.optionsMode`。`props.optionsSource` 为 `OptionsDataSource`，包含 `dataSourceId` 与 `mapping`。`OptionsDataSourceMapping` 提供 `label`、`value`，可加 `description`、`disabled`、`children` 路径。 |

`DataSourceProvider` 可设 `fetch` 和 `timeoutMs`（默认 `30_000`），由宿主传给设计器或渲染器。`createDataSourceResolver(provider?, runtime?)` 返回 `DataSourceResolver`。`load(source, options?)` 使用缓存并返回 JSON，可传 `force`、`signal`、`form`、`ignoreScripts`；`execute(source, options?)` 返回 `DataSourceExecutionResult`（`status`、可选 `data`、`scriptedData`、`rawResponse`、`extractionError`）。`invalidate(dataSourceId?)` 清指定或全部缓存，`dispose()` 释放请求与缓存。

`execute()` 返回的 `status` 可以是 `success`、`recovered`、`cancelled`、`extractionError`、`httpError` 或 `invalidJson`。例如，未由 `onError` 脚本恢复的非 2xx 响应会返回 `httpError`。未恢复的网络故障或超时会使 Promise 以 `OptionDataSourceError` 拒绝，`code` 分别为 `networkError` 或 `timeout`。调用方需要同时处理返回状态和 Promise 异常。`load()` 返回成功或恢复后的 JSON，其他状态和异常均通过 Promise 拒绝报告。

Core 的 `parseDataPath(expression)` 返回路径分段；`extractData(data, expression)` 返回 `found` 和找到的 `value`；`inspectOptionsData(data)` 返回 `OptionsDataInspection`，包含数据种类和 `OptionPropertySuggestion[]`；`mapOptionsData(data, mapping?)` 返回 `ResolvedOptionsData` 和 `DataSourceOption[]`。解析或请求失败可抛出 `OptionDataSourceError`，通过 `OptionDataErrorCode` 判断原因。

## 脚本运行器

`ScriptRuntime` 包含 `execute: ScriptExecutor` 和可选 `api: ScriptApiRegistry`。`ScriptExecutor(input: ScriptExecutionInput)` 接收 `code`、`parameters: { name, value }[]`、`source` 和可选 `signal`，可返回普通值或 Promise。`source.kind` 为 `formEvent`、`fieldEvent`、`fieldValidation` 或 `dataSource`；数据源 `ScriptStage` 为 `beforeRequest`、`afterResponse`、`onError`。设计器使用 `config.scripts.runtime`，渲染器使用 `scriptRuntime`。`ScriptValuePath` 是由字符串和数字组成的分段路径。

`defineScriptApi(registry)` 保留宿主注册类型。`ScriptApiRegistry` 支持嵌套命名空间，`ScriptApiEntry` 为 `ScriptApiFunctionEntry`（`kind: 'function'`, `handler`, `parameters: ScriptApiParameter[]`, `returns`, 可选 `description`）或 `ScriptApiValueEntry`（`kind: 'value'`, `value`, `type`, 可选 `description`）。执行时通过 `$api` 暴露。`ScriptContextDefinition` 和 `ScriptParameterDefinition` 描述编辑器可见的参数及嵌套属性。

HTTP 各阶段另有 `HttpScriptRequest`（方法、URL、查询、头、可选 body）、`HttpScriptResponse`（状态、头、文本和可选 JSON）及 `HttpScriptError`（错误代码、消息、阶段、可选状态）。`ScriptExecutionError(code, stage, message?)` 表达脚本处理错误，`ScriptExecutionErrorCode` 包含 `executorMissing`、`executionFailed`、`invalidResult` 与 `unsupportedContext`。

## 样式

`StyleSystemConfig` 包含 `groups?: Record<string, StyleGroupDefinition>` 和 `properties?: Record<string, StylePropertyDefinition>`。配置顺序为内置目录、`config.styleSystem`、字段 `stylesConfig` / `containerStylesConfig`。`StyleGroupDefinition` 使用 `key`、可选 `title`、`order`、`visible`。`StylePropertyDefinition` 支持 `label`、`description`、`group`、`targets`、`editor`、`properties`、`order`、`visible`、`defaultVisible`、`setter` 和 `setterProps`。`StyleTarget` 为 `form`、`field`、`container`；`StylePropertyEditor` 为 `length`、`box`、`color`、`border`、`radius`、`opacity`、`shadow`、`custom`。`CssProperties` 支持 CSS 属性补全与 `--` 自定义属性。

| Core 函数                                                                                            | 用途                                                                                          |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `resolveFormStyles(form, device?)`、`resolveFieldStyles(styles?)`、`resolveContainerStyles(styles?)` | 返回 `ResolvedStyles`，即 `Record<string, string \| number>`。解析默认值及可应用的 CSS 属性。 |
| `serializeStyleDeclarations(styles)`                                                                 | 将结构化样式转换成 CSS 声明字符串。                                                           |
| `compileFormStyleSheet(styleSheet, scopeSelector, schema?)`                                          | 编译单个表单范围的 CSS 文本。                                                                 |
| `compileFormStyleChunks(styleSheet, scopeSelector, schema?, fields?, device?)`                       | 生成用于增量应用的样式片段，片段至少含 `key`、`css`。                                         |
| `styleSheetInlineStyles(styles?, device?)`、`resolveLocalStyleClass(id, target?)`                    | 提取需内联的布局约束，或为 `field` / `container` 生成稳定的局部 CSS 类。                      |

## 语言与图标

`ConfigProvider` 从 `@form-making/ui` 或 `@form-making/ui/provider` 导入，提供默认插槽和配置 `theme`（`light`、`dark`、`system`）、`size`、`primary`、`locale`、`applyClass`、`overlayContainer`。配置默认继承祖先，顶层 `applyClass` 默认开启。`primary` 支持颜色字符串、`{ primary, primaryForeground? }` 或 `light` / `dark` 两套对象。`overlayContainer: null` 使用页面视口。`useConfigProvider()` 读取当前配置。`defineLocale()`、`resolveLocaleChain()`、`resolveUiMessages()` 用于声明、展开回退链和读取 UI 语言对象，`DesignerLocale` 与 `RendererLocale` 可分别覆盖各自消息域。[宿主语言指南](../../skills/form-making-community/references/zh-CN/localization.md)

Core 的 `defineMessages()` 接收 `defaultLocale` 和 `messages` 并返回延迟 `t()`。字段可用 `defineFieldLocale()` 创建 `FieldLocaleDefinition`，通过 `useFieldLocale()` 取得 `t()`。`defineIcons()` 接收 `IconCatalog`，以稳定 ID 为键。每个 `IconOption` 提供 `label`、可选 `category`，并选择 `component` 或 `src`，再通过组件的 `icons` prop 注册。
