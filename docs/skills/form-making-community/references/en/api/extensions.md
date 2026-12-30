# Action, expression, and host APIs

[API index](./README.md) · [Built-in action parameters and formula signatures](../../builtin-api.md) · [Built-in catalog](../../catalog.md)

## Actions

Import `defineAction<Params, Form>(definition)` from `@form-making/core`. It returns an `ActionDefinition`. `type`, `title`, and `execute(params, context)` are required. Each registered `type` must be unique. `ActionRuntimeDefinition` is the runtime shape with `type`, `execute`, and optional `validate`.

| Member                                  | Purpose                                                                                                |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `defaultParams?: Params`                | Serializable JSON object for initial action parameters. `ActionParams` is `Record<string, JsonValue>`. |
| `description`, `group?: { key, title }` | Display help and grouping.                                                                             |
| `parameters`                            | An `ActionParameterDefinition` for each configurable parameter.                                        |
| `validate(params, context)`             | Synchronous or asynchronous validation. Return normally on success and throw on failure.               |
| `summary(params, context)`              | Optional editor summary.                                                                               |
| `resultVariable(params)`                | Names an action result for editor completion in subsequent steps.                                      |
| `execute(params, context)`              | Allows asynchronous work and can return `false` to end the current action chain normally.              |

`ActionParameterDefinition` requires `label` and supports `description`, `setter`, `setterProps`, `required`, `visible`, and `defaultValue(context)`. `description`, individual `setterProps`, and `visible` can use `ActionParameterContext` callbacks. `defaultValue` applies when creating an action. `required` rejects missing values, `null`, blank strings, and empty arrays. `0` and `false` qualify as values.

`ActionValidationContext` has `schema`, `targets`, `node?`, `fields?`, `source?`, `locale?`, `api?`, `translate?`, and `resultVariables?`. An `ActionTarget` is `{ id, label, bound }`. `ActionValidationMessage` is the message key used by `translate`. `ActionEditorContext` adds `scriptContext`. `ActionParameterContext` adds `params`, `name`, and `value`. `ActionExecutionContext` has `form`, `actionId`, `signal?`, `field?`, `event`, `results?`, materialized `api`, `validation`, and `runScript(code, actionId)`. The event contains `type`, `value`, `previousValue`, and optional `path`.

`FieldEventAction` persists `{ id, type, params, condition?, onError? }`. `condition` is a Boolean expression source. `onError` accepts `stop` or `continue` and defaults to stopping the chain. `FieldEventConfig` is `{ actions: FieldEventAction[] }`. `FORM_EVENT_NAMES` lists `ready`, `reset`, `change`, `submit`, and `validateFailed` (`FormEventName`), and `FormEvents` maps those keys to event configurations. Field event names come from their definition. `EventSource` is `{ kind: 'form' }` or `{ kind: 'field', fieldId }`.

- `isFieldEventConfig(value)` checks one event configuration. `collectEventBindings(schema)` returns `EventBinding[]` with `source`, `event`, and `config`. `readEventConfig(schema, source, event)` looks one up. `updateEventConfig(schema, source, event, config)` returns a new Schema. Pass `undefined` to remove the configuration.
- `validateActionParams(definition, params, context)` checks JSON, required parameters, and the definition's `validate`. `createActionExecutor(actions?, { expressionFunctions? })` returns an `ActionExecutor`. Its `execute(action, context)` validates and evaluates the condition before running one action. `ActionExecutorOptions` sets the available functions. Register actions according to the form's needs. [Extension example](../extensions.md#events-and-actions)

## Expressions

`defineExpressionFunction(definition)` creates an `ExpressionFunctionDefinition`. Its metadata includes `name` (an uppercase identifier), `label`, `group`, `description`, `parameters`, `returns`, and `examples`. `returns` is an `ExpressionType` or a function of the argument types. Provide either a synchronous `handler(args, context)` or a `lazyHandler(getters, context)`. An eager handler can use synchronous `validate(args, context)`. A lazy handler calls the argument getters as needed. `ExpressionFunctionContext` carries `parameters` and the current evaluation's UTC milliseconds in `now`.

| Type or function                                           | Configuration                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ExpressionType`, `ExpressionValue`                        | Type tags are `string`, `number`, `boolean`, `object`, `array`, `null`, and `unknown`. Values can use ordinary JSON shapes and `undefined`.                                                                                                                       |
| `ExpressionParameterDefinition`                            | `name`, `type` (one type or an array), optional `description`, `optional`, and `variadic`. The variadic parameter comes last.                                                                                                                                     |
| `ExpressionVariableDefinition`                             | `id`, `label`, `path` (string or numeric segments), `type`, optional `description`, `group`, `children`, and `items`.                                                                                                                                             |
| `ExpressionContext`                                        | `variables` and `functions`, with optional `expectedType`.                                                                                                                                                                                                        |
| `ExpressionEvaluationOptions`                              | Inject `parameters` and `now()`, which returns UTC milliseconds.                                                                                                                                                                                                  |
| `createExpressionEngine(context)`                          | Returns an `ExpressionEngine`. `analyze(source)` returns `ExpressionAnalysis` (`type`, `diagnostics`, `references`). `evaluate(source, values, options?)` returns `ExpressionEvaluationResult` with a `value` and `type` on success, or `diagnostics` on failure. |
| `ExpressionDiagnostic`, `ExpressionReference`              | A diagnostic has `code: ExpressionDiagnosticCode`, `from`, `to`, `message`, and optional `name`. A reference has `from`, `to`, and `variable`.                                                                                                                    |
| `createFormExpressionVariables({ schema, fields, root? })` | Derives variable metadata from a Schema and field definitions for the editor or engine.                                                                                                                                                                           |

Pass the same `expressionFunctions` list to the designer configuration and renderer prop. See [formula signatures](../../builtin-api.md) for built-ins and individual exports.

## Data sources

Use `mergeDataSources(registered?, local?)` to combine the registered and form-local lists. Both arguments accept `readonly DataSource[]` and default to empty arrays. A local entry replaces the entire registered entry with the same ID. Local-only entries come last. The function validates each list and checks the merged names for conflicts. It returns a new `DataSource[]` without changing the schema.

`FormSchema.dataSources` holds `DataSource[]` with unique IDs and names. `DataSourceBase` contains `id` and `name`. Use `createDataSourceId()` for a stable ID. `JsonValue` is JSON-serializable data.

| Type                                     | Shape                                                                                                                                                                                                                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `StaticDataSource`                       | `{ id, name, type: 'static', data: JsonValue }`.                                                                                                                                                                                                                                      |
| `HttpDataSource`                         | `{ id, name, type: 'http', request, extraction?, handlers? }`. `request` has `method` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) and `url`, with optional `query`, `headers`, and `body`. `GET` and `HEAD` have no body.                                            |
| `ConfigValue<T extends string = string>` | `{ type: 'string', value: T }` represents a configured string value.                                                                                                                                                                                                                  |
| `RequestEntry`                           | `{ enabled: boolean, name: string, value: ConfigValue, description?: string }` for headers, query parameters, and form body entries.                                                                                                                                                  |
| `HttpBody`                               | `{ type: 'json', value: JsonValue }`, `{ type: 'text', value: string }`, or `{ type: 'form-data' \| 'form-urlencoded', entries: RequestEntry[] }`.                                                                                                                                    |
| `ScriptHandler`                          | `{ enabled: boolean, code: string }` for `handlers.beforeRequest`, `handlers.afterResponse`, or `handlers.onError`.                                                                                                                                                                   |
| `extraction`                             | `{ type: 'jsonpath', expression: string }`. Supports `$`, property paths, and non-negative array indexes.                                                                                                                                                                             |
| Option binding                           | `OptionsMode` is `manual` or `dataSource` in `props.optionsMode`. `props.optionsSource` holds an `OptionsDataSource` with `dataSourceId` and `mapping`. `OptionsDataSourceMapping` provides `label` and `value` paths, with optional `description`, `disabled`, and `children` paths. |

`DataSourceProvider` supplies `fetch` and `timeoutMs` (default `30_000`) to the designer or renderer. `createDataSourceResolver(provider?, runtime?)` returns a `DataSourceResolver`. `load(source, options?)` caches and returns JSON with optional `force`, `signal`, `form`, and `ignoreScripts`. `execute(source, options?)` returns `DataSourceExecutionResult` with `status` and optional `data`, `scriptedData`, `rawResponse`, and `extractionError`. `invalidate(dataSourceId?)` clears one or all caches. `dispose()` releases requests and cache state.

`execute()` can return `success`, `recovered`, `cancelled`, `extractionError`, `httpError`, or `invalidJson` as its `status`. A non-2xx response that the `onError` script does not recover from returns `httpError`. An unrecovered network failure or timeout rejects the Promise with `OptionDataSourceError` and a `code` of `networkError` or `timeout`, respectively. Handle both returned statuses and Promise rejections. `load()` returns JSON from successful or recovered requests and rejects for other statuses and exceptions.

Core's `parseDataPath(expression)` returns path segments. `extractData(data, expression)` reports `found` and supplies a `value` when found. `inspectOptionsData(data)` returns `OptionsDataInspection` with the data kind and `OptionPropertySuggestion[]`. `mapOptionsData(data, mapping?)` returns `ResolvedOptionsData` with `DataSourceOption[]`. Handling failures can use `OptionDataSourceError` and its `OptionDataErrorCode`.

## Script runtime

`ScriptRuntime` provides `execute: ScriptExecutor` and optional `api: ScriptApiRegistry`. `ScriptExecutor(input: ScriptExecutionInput)` receives `code`, `parameters: { name, value }[]`, `source`, and optional `signal`. It may return a value or a Promise. `source.kind` is `formEvent`, `fieldEvent`, `fieldValidation`, or `dataSource`. A data source `ScriptStage` is `beforeRequest`, `afterResponse`, or `onError`. Use `config.scripts.runtime` in the designer and `scriptRuntime` in the renderer. `ScriptValuePath` is an array of string and numeric segments.

`defineScriptApi(registry)` preserves host registration types. `ScriptApiRegistry` allows nested namespaces. Each `ScriptApiEntry` is either a `ScriptApiFunctionEntry` (`kind: 'function'`, `handler`, `parameters: ScriptApiParameter[]`, `returns`, optional `description`) or a `ScriptApiValueEntry` (`kind: 'value'`, `value`, `type`, optional `description`). These are exposed under `$api`. `ScriptContextDefinition` and `ScriptParameterDefinition` describe editor-visible parameters and nested properties.

HTTP stages also use `HttpScriptRequest` (method, URL, query, headers, optional body), `HttpScriptResponse` (status, headers, text, optional JSON), and `HttpScriptError` (code, message, stage, optional status). `ScriptExecutionError(code, stage, message?)` represents script failures. `ScriptExecutionErrorCode` covers `executorMissing`, `executionFailed`, `invalidResult`, and `unsupportedContext`.

## Styles

`StyleSystemConfig` accepts `groups?: Record<string, StyleGroupDefinition>` and `properties?: Record<string, StylePropertyDefinition>`. Overrides apply in this order: built-in catalog, `config.styleSystem`, and field `stylesConfig` or `containerStylesConfig`. `StyleGroupDefinition` has `key` plus optional `title`, `order`, and `visible`. `StylePropertyDefinition` supports `label`, `description`, `group`, `targets`, `editor`, `properties`, `order`, `visible`, `defaultVisible`, `setter`, and `setterProps`. `StyleTarget` is `form`, `field`, or `container`. `StylePropertyEditor` is `length`, `box`, `color`, `border`, `radius`, `opacity`, `shadow`, or `custom`. `CssProperties` supports standard CSS completion and `--` custom properties.

| Core function                                                                                        | Purpose                                                                                            |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `resolveFormStyles(form, device?)`, `resolveFieldStyles(styles?)`, `resolveContainerStyles(styles?)` | Resolve defaults and applicable CSS to `ResolvedStyles`, a `Record<string, string \| number>`.     |
| `serializeStyleDeclarations(styles)`                                                                 | Convert structured styles to CSS declarations.                                                     |
| `compileFormStyleSheet(styleSheet, scopeSelector, schema?)`                                          | Compile CSS scoped to one form instance.                                                           |
| `compileFormStyleChunks(styleSheet, scopeSelector, schema?, fields?, device?)`                       | Produce incremental style chunks containing at least `key` and `css`.                              |
| `styleSheetInlineStyles(styles?, device?)`, `resolveLocalStyleClass(id, target?)`                    | Extract enforced inline layout styles or produce a stable scoped class for `field` or `container`. |

## Locales and icons

Import `ConfigProvider` from `@form-making/ui` or `@form-making/ui/provider`. It takes a default slot plus `theme` (`light`, `dark`, `system`), `size`, `primary`, `locale`, `applyClass`, and `overlayContainer`. Values inherit by default. A root provider enables `applyClass` by default. `primary` accepts a color, `{ primary, primaryForeground? }`, or light and dark objects. `overlayContainer: null` uses the page viewport. `useConfigProvider()` reads the active configuration. `defineLocale()`, `resolveLocaleChain()`, and `resolveUiMessages()` define a locale and resolve its fallbacks and messages. `DesignerLocale` and `RendererLocale` can override their respective message domains. [Host language guide](../localization.md)

Core's `defineMessages()` takes `defaultLocale` and `messages` and provides deferred `t()`. A field can create a `FieldLocaleDefinition` with `defineFieldLocale()` and call `useFieldLocale()` for `t()`. `defineIcons()` takes an `IconCatalog` keyed by stable IDs. An `IconOption` provides `label`, optional `category`, and either a `component` or `src`. Register the catalog through the component's `icons` prop.
