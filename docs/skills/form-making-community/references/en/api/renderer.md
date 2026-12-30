# Renderer API

[API index](./README.md) · [Designer](./designer.md) · [Fields and Schema](./fields.md)

## `FormRenderer`

Import from `@form-making/renderer`. `Model` is `Record<string, unknown>` or your application model. The renderer resolves each node's `type` against `fields` and inherits locale and theme from the host `ConfigProvider`.

| Prop                  | Type and default behavior                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| `schema`              | Required `FormSchema`. Supply form structure and entered values separately.                                    |
| `fields`              | Required `FieldDefinition[]`. Use the same field registrations as the designer for this Schema.                |
| `modelValue`          | Optional `Model` for `v-model`. Missing keys initialize from the instance's `props.defaultValue`.              |
| `device`              | Optional `'pc'` or `'mobile'`. Defaults to the viewport-based mode, with mobile below `640px`.                 |
| `disabled`            | Optional `boolean`, defaults to `false`. Applies to the whole form in addition to field and container states.  |
| `icons`               | Optional `IconCatalog<Component>`. Can inherit a parent catalog.                                               |
| `actions`             | Optional `ActionDefinition[]`. Omission means no registered actions.                                           |
| `expressionFunctions` | Optional `readonly ExpressionFunctionDefinition[]`. Explicitly declare the functions available to expressions. |
| `dataSources`         | Optional `readonly DataSource[]`. Pass the designer’s registered list. Local entries take precedence by ID.    |
| `dataSourceProvider`  | Optional `DataSourceProvider`, configures request handling and timeouts.                                       |
| `dataSourceResolver`  | Optional `DataSourceResolver`. A custom preview can forward the designer's resolver to share loaded results.   |
| `scriptRuntime`       | Optional `ScriptRuntime`. Host executor for action scripts, script validation, and HTTP scripts.               |

| Event                    | Payload and timing                                                                                                                                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue`      | `(value: Model)`, synchronizes entered data and runtime updates.                                                                                                             |
| `submit`                 | `(value: Partial<Model>)` on valid submission only.                                                                                                                          |
| `validate-failed`        | `(outcome: ValidateOutcome)` on failed whole-form validation.                                                                                                                |
| `event-error`            | `{ source?: 'form', fieldId?: string, event: string, actionId?: string, message: string }`, a runtime event diagnostic.                                                      |
| `state-expression-error` | `{ fieldId, property: 'hidden' \| 'disabled', scopePath: Array<string \| null>, diagnostics: ExpressionDiagnostic[] }` for errors evaluating hidden or disabled expressions. |

Errors evaluating conditional required rules are reported to the host console.

`ValidateOutcome` is `{ valid: boolean, errors: ValidationError[] }`. A `ValidationError` has a `path: string[]`, a `message`, and a `kind` equal to a validation rule kind or `dataSource`. Form Schema events use the `ready`, `reset`, `change`, `submit`, and `validateFailed` keys. `ready` runs after initial dynamic values settle. [Event configuration](./extensions.md#actions)

### Submit button execution order

Register `submitAction` in both the designer and the renderer and assign it to the button’s click event. It calls `submit()`, which already validates the form.

- On success, the renderer runs `form.events.submit`, emits `@submit(value)`, then continues the button’s actions. The payload is the validated snapshot filtered by field submission settings.
- On failure, the renderer runs `form.events.validateFailed`, emits `@validate-failed(outcome)`, then stops the button’s actions. Ordinary validation failures do not emit `event-error`.
- Form actions read the payload or validation result from `$event.value`. The renderer waits for these actions to finish. It does not wait for save requests in Vue listeners.

Standalone `validate()` also reports whole-form failures. Single-field checks emit neither event. When upgrading, move failure handling from the second argument of `submit` to `@validate-failed`.

## Instance and script methods

Use `FormRendererExpose<Model>` on a component template ref. For custom actions, `context.form` supplies `FormApi`. `RendererFormApi` aliases `FieldEventFormApi`. Both support paths and `{ id }` targets. Data paths can be strings or `Array<string | number>`, such as `['orders', 0, 'amount']`. Use numeric segments for array indexes.

Import `FieldTarget` and `FieldConfigResult<T>` from `@form-making/core`. A target accepts a binding path or `{ id }`. Configuration readers such as `getProps(target)` return a value, `undefined`, or nested arrays, with one array level per omitted subform index.

`callMethod<T>(target, method, args?)` invokes a single control and returns `Promise<T | undefined>`. Use a full path such as `rows.0.name` or a field ID. For ID targets, supply zero-based `rowIndexes` from outermost to innermost for levels outside the current event scope. Virtualized controls mount on demand.

| Member                                                       | Behavior                                                                                                                                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `values`                                                     | Read-only current model. Use `v-model` or write methods to change the form.                                                                                                    |
| `getValue(target)`                                           | Read a current value.                                                                                                                                                          |
| `setValue(target, value)`                                    | Write by path or ID. The component method returns `void`; an action context can return a Promise and can be awaited. Omitting an array index writes to matching existing rows. |
| `setHidden(target, hidden)`, `setDisabled(target, disabled)` | Override runtime state by path or ID. Target one row with an index or all rows through a path with no index. Reset clears overrides.                                           |
| `reset()`                                                    | Restore initial values and runtime state, and clear validation errors.                                                                                                         |
| `validate()`                                                 | Validate all fields. The component method returns `Promise<ValidateOutcome>`.                                                                                                  |
| `submit()`                                                   | Emit `submit` only on success. The component method returns `Promise<ValidateOutcome>`.                                                                                        |
| `refreshDynamicValues()`                                     | Recalculate enabled dynamic values in the current form or draft. Returns `void` or `Promise<void>`.                                                                            |
| `requestDataSource(id)`                                      | Force load a configured source and return `Promise<JsonValue>`.                                                                                                                |
| `setValue({ id }, value)`                                    | `RendererFormApi` writes a JSON value by Schema node ID. Shared subform levels use the current row. Other levels update existing rows.                                         |
| `setHidden({ id }, hidden)`, `setDisabled({ id }, disabled)` | `RendererFormApi` changes state by node ID. Shared subform levels target the current row, while other target levels cover all rows.                                            |

To construct a form API outside the renderer, use `createFormApi(implementation, { base?, active? })` or `createFieldEventFormApi(...)`. `base` delegates unimplemented members. `active()` guards writes from invalidated contexts. Unsupported methods throw a context error. `createFormApiDefinition(valueProperties?, scope?)` creates the `$form` editor metadata for `form`, `fieldEvent`, or `readonly` scope. These helpers come from `@form-making/core`, which also exports `FormScriptApi` as an alias for `FormApi`.

The shared SDK contract also declares `print(): Promise<void>`, `print(fieldIds: string[]): Promise<void>`, `openDialog(id)`, `closeDialog(id)`, and `closeCurrentDialog()`. In Community, only the component instance exposes the print method, which displays an edition notice. Scripts have no `$form.print` method, and its built-in palette has no form dialogs or dialog subforms. See the [Community catalog](../../catalog.md#community-edition) for available actions.

## Shared field entry point

Field implementations can reuse these exports from `@form-making/renderer/shared`. The host imports the form component and built-in actions and formulas from the renderer root.

Use `PaginationFieldProps` to configure the page and page-size keys, which default to `page` and `pageSize`. The `paginationRules` object provides validation rules. The `usePaginationField` composable returns pagination state and the `setPage`, `setPageSize`, and `setTotal` methods.

Call `useForwardMethods({ include?, exclude? })` in the wrapper’s setup and bind the returned function to the inner control’s ref. By default it forwards explicitly exposed methods. For ordinary setup components, list method names in `include`. The `exclude` list filters methods, and the wrapper’s own exposed members take precedence.

| Export                                                                       | Usage                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `valueEvents`, `focusValueEvents`, `clickEvents`, `dialogEvents`             | Common registrations for `FieldDefinition.events`. Value uses `update:modelValue`. Focus adds `focusin` and `focusout`. Buttons use `click`, while dialogs use `open`, `confirm`, `cancel`, and `close`.                                |
| `createDefaultOptions(labelFor, count = 2)`                                  | `labelFor` receives a one-based index. Returns `{ label, value }[]` with stable values such as `option1` and `option2`.                                                                                                                 |
| `optionValueType(options)`                                                   | Infers a common value type from flat or nested options. Empty or mixed input resolves to `object`.                                                                                                                                      |
| `isOptionValue(value)`, `isOptionValueArray(value)`, `isObjectRecord(value)` | Check a string or finite number, an array of such values, or a non-null non-array object, respectively.                                                                                                                                 |
| `useFormResetKey(): Readonly<Ref<number>>`                                   | Returns a read-only counter. Watch it to clear temporary control state when the form resets or its external data is replaced.                                                                                                           |
| `rendererComposer`, `useRendererLocale()`                                    | Renderer message resource and the hook that returns `{ t, locale }` from the active `ConfigProvider`. The root and shared entry points both export `RendererLocale`, `RendererMessages`, `RendererMessageKey`, and `RendererTranslate`. |
| `provideIconCatalog(getIcons)`, `useIconCatalog()`, `useCatalogIcon(getId)`  | Provide or inherit an icon catalog. The hooks return computed, localized catalogs or entries.                                                                                                                                           |
| `reportRuntimeError(title, detail)`                                          | Report diagnostics through the host console.                                                                                                                                                                                            |
| `useScopedStyleChunks(getSchema, scope, getFields, getDevice)`               | Generates computed scoped style chunks from a Schema, a `FieldDefinition` map, and a device.                                                                                                                                            |
| `createStyleSheetDirective()`, `STYLE_SHEET_CHANGE_EVENT`                    | Incrementally update chunks on a `<style>` element. Listen for `fm-style-sheet-change` with changed keys in `detail.keys`.                                                                                                              |

## Built-in exports

See the [catalog](../../catalog.md) for `builtinActions`, `builtinExpressionFunctions`, and each individual action and formula export. A host can combine built-in and custom definitions in the same list. The renderer root also re-exports `FieldDefinition`, `FieldPrintProps`, `FormSchema`, `FieldNode`, `FieldMeta`, and `ValidatorRule`. See [fields and Schema](./fields.md) for those types. Import `defineField()` and `defineConfig()` from core.
