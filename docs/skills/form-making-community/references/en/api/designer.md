# Designer API

[API index](./README.md) · [Fields and Schema](./fields.md) · [Renderer](./renderer.md)

## `defineConfig()`

Import `defineConfig(config: DesignerConfig): DesignerConfig` from `@form-making/core`. It type-checks the configuration and checks the action and expression registrations. Assemble one field definition per `type` in the host.

| Member                          | Type and default                                                          | Purpose                                                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fields`                        | Required `FieldDefinition[]`                                              | All field definitions used by the canvas and preview, including child types used only by parent containers.                                                    |
| `palette`                       | Required `PaletteGroupDefinition[]`                                       | Ordered groups of materials users can add directly. Pass `[]` for an empty palette.                                                                            |
| `actions`                       | `ActionDefinition[]`, empty by default                                    | Explicit action registration. Combine built-in and custom actions as needed.                                                                                   |
| `expressionFunctions`           | `readonly ExpressionFunctionDefinition[]`, empty by default               | Functions available to expression editors, trial evaluation, and preview.                                                                                      |
| `canvasLoadingMask`             | `string`, built-in image by default                                       | Image URL for the canvas and preview loading indicator.                                                                                                        |
| `history.capacity`              | `number`, defaults to `50`, rounded down and clamped to `1` through `200` | Maximum undo history.                                                                                                                                          |
| `schemaCache.enabled`           | `boolean`, defaults to `true`                                             | Valid local cache can supply the initial Schema. Set `false` for host-managed persistence.                                                                     |
| `schemaCache.key`               | `string`, defaults to `form-making:designer:schema:v1`                    | Browser localStorage key.                                                                                                                                      |
| `styleSystem`                   | `StyleSystemConfig`, built-in catalog by default                          | Override style panel groups and properties. [Styles](./extensions.md#styles)                                                                                   |
| `dataSources`                   | Optional `readonly DataSource[]`                                          | Host-provided sources. The built-in preview receives this list automatically.                                                                                  |
| `dataSourceProvider`            | Optional `DataSourceProvider`                                             | `fetch?: typeof globalThis.fetch` and `timeoutMs?: number`. Defaults to global `fetch` and `30_000` milliseconds. [Data sources](./extensions.md#data-sources) |
| `scripts.runtime`               | Optional `ScriptRuntime`                                                  | Provides execution and host APIs for action scripts, validation, and HTTP stages. [Scripts](./extensions.md#script-runtime)                                    |
| `behavior.selectAfterDrag`      | `boolean`, defaults to `true`                                             | Select the field after a drop.                                                                                                                                 |
| `behavior.nestedDropHysteresis` | `number` in pixels, defaults to `0`                                       | Distance threshold when switching drop targets between parent and child containers. `0` disables the distance threshold.                                       |
| `previewComponent`              | Vue `Component`, defaults to `FormRenderer`                               | Custom designer preview component. See the contract below.                                                                                                     |

`PaletteGroupDefinition` requires `key`, `title`, and `fields`. Its optional `icon` is a PascalCase Lucide icon name. `fields` is an ordered array of registered `type` strings. Field types registered only in `config.fields` can still render.

The designer reads its cache when the instance initializes. Changing `schemaCache.key` on a mounted designer writes the current Schema to the new key and may overwrite that form's draft. When several forms share a design page, give each form its own cache key and use `<FormDesigner :key="formId">` to create a fresh instance when the active form changes. For host-managed persistence, set `schemaCache.enabled: false` and save and restore each form in your application.

```ts
import { defineConfig } from '@form-making/core'
import { inputField } from '@form-making/shadcn'

const config = defineConfig({
  fields: [inputField],
  palette: [{ key: 'basic', title: 'Basic fields', fields: [inputField.type] }],
  schemaCache: { key: 'form-making:customer-profile' },
})
```

## `FormDesigner`

Import from `@form-making/designer`. Give the surrounding container an explicit height. Use `v-model:schema` to keep the design result in sync. The `schema: FormSchema` and `config: DesignerConfig` props are required. Optional `icons?: IconCatalog<Component>` supplies icons to the property panel, canvas, and preview. Theme and language come from the surrounding `ConfigProvider`.

| API                                  | Type and behavior                                                                                                                                            |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `update:schema(schema)`              | A `FormSchema` update for `v-model:schema`.                                                                                                                  |
| `change(schema)`                     | Notification of a Schema change. Also emitted when a restored cache differs from the supplied Schema.                                                        |
| `preview-submit({ value, outcome })` | A valid preview submission provides the payload snapshot and validation result.                                                                              |
| `scrollToSelected(options?)`         | Method on `FormDesignerExpose`. `CanvasScrollToOptions` supports `behavior`, `block`, and `inline`. Returns whether a selected node was found for scrolling. |

## `useDesigner()` and `DesignerApi`

In the parent component's `<script setup>`, pass a template ref to `useDesigner(designer)`. Add `ref="designer"` to the existing `<FormDesigner>` and call methods such as `api.getSchema()` after it mounts.

```ts
import { shallowRef } from 'vue'
import { useDesigner, type DesignerApi, type FormDesignerExpose } from '@form-making/designer'

const designer = shallowRef<FormDesignerExpose | null>(null)
const api: DesignerApi = useDesigner(designer)
```

You can destructure the methods before mounting. Each call resolves the current instance from the ref. Calling a method before the designer mounts or after it unmounts throws an error.

In a child component, such as a toolbar component rendered in the `#toolbar` slot, call `const { openImport, openExport } = useDesigner()` in `setup()` to control the nearest `FormDesigner` ancestor. Calling `useDesigner()` without a ref or a matching ancestor throws an error.

Both forms return `DesignerApi`. The read-only `api` property of `FormDesignerExpose` also provides these methods.

| Method                                                                                | Behavior                                                                                                                                               |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `openDataSource(): void`                                                              | Opens the data source manager.                                                                                                                         |
| `openStyleSheet(): void`                                                              | Opens the style sheet editor.                                                                                                                          |
| `openImport(): void`                                                                  | Opens the Schema import dialog.                                                                                                                        |
| `openExport(): void`                                                                  | Opens the Schema export dialog.                                                                                                                        |
| `getSchema(): FormSchema`                                                             | Commits the active property edit and returns an independent snapshot. Editing the snapshot leaves the form unchanged.                                  |
| `setSchema(schema: FormSchema, options?: { clearHistory?: boolean }): ValidateResult` | Validates and replaces the form. The replacement is undoable by default. Pass `{ clearHistory: true }` to clear both undo and redo history on success. |

Check `result.ok` after calling `setSchema()`. On success, `result.value` contains the validated Schema. On failure, inspect `result.errors`. The current form and its history remain unchanged.

## Custom preview

`previewComponent` receives `schema`, `fields`, `device`, `disabled`, `actions`, `expressionFunctions`, `dataSources`, `dataSourceProvider`, `dataSourceResolver`, `scriptRuntime`, and `modelValue`. When wrapping `FormRenderer`, forward those inputs and relay `update:modelValue`, `submit(value)`, and `validate-failed(outcome)`. Forward `dataSourceResolver` to share the canvas's data source requests and cache. Keep the wrapper inside the host's locale and icon configuration.

Expose `submit()`, `validate()`, and `reset()` to support the preview toolbar. See [FormRendererExpose](./renderer.md#instance-and-script-methods) for return values. The Community edition has no printing support. With a custom preview, the designer hides its built-in print entry.

## `ActionConfigDialog`

Import from `@form-making/designer`. In standalone use, provide `open: boolean`, `schema: FormSchema`, and `targets: ActionTarget[]`. An `ActionTarget` is `{ id, label, bound }`.

| Optional prop                                                                                   | Purpose                                                                                               |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `action?: FieldEventAction`                                                                     | Edit an existing action. Omit to create one.                                                          |
| `node?: FieldNode`, `eventLabel?: string`                                                       | Source field and event label.                                                                         |
| `fields?: FieldDefinition[]`                                                                    | Used to select and validate target fields. Can inherit the designer's registration inside a designer. |
| `api?: ScriptApiRegistry`                                                                       | Script API documentation and completion.                                                              |
| `actions?: ActionDefinition[]`, `expressionFunctions?: readonly ExpressionFunctionDefinition[]` | Action definitions and functions for condition expressions.                                           |
| `previousActions?: FieldEventAction[]`                                                          | Earlier actions in this event, used to infer available result variables.                              |

`update:open(boolean)` supports `v-model:open`. `save(action, options?)` returns the saved action instance. The second argument's `dataSources: HttpDataSource[]` supports saving data source edits made inside the dialog together with the action. Write the result into the relevant form or field event. [Action contract](./extensions.md#actions)

## Expression components

All three components come from `@form-making/designer`. `ExpressionEditorProps` requires `modelValue: string` and `context: ExpressionContext`. `values?: Readonly<Record<string, ExpressionValue>>` and `evaluationOptions?: ExpressionEvaluationOptions` are optional. [Expression contract](./extensions.md#expressions)

| Component                | API                                                                                                                                                                                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ExpressionEditor`       | Inline editor. Emits `update:modelValue`, `update:valid`, and `save`. Exposes `validate()` and `focus()`.                                                                                                                                                                                                   |
| `ExpressionEditorDialog` | `ExpressionEditorDialogProps` additionally requires `open: boolean`. Optional `title?: string`, `width?: string \| number`, and `trigger` slot. Emits `update:open`, plus `update:modelValue` and `confirm` on confirmation.                                                                                |
| `ExpressionInput`        | `ExpressionInputProps` takes the dialog's input settings and manages `open` itself. Supports `placeholder`, `ariaLabel`, `size`, `disabled`, `readonly`, `clearable` (default `true`), and `maxRows` (`1`, `2`, or `3`, default `1`). Emits `update:modelValue`, `confirm`, and `clear`. Exposes `focus()`. |

## Property panel context

Use `useFieldContext(): ComputedRef<FieldContext>` inside a designer field's custom setter. `node` is the current node, `path` identifies its containing array, and `index` is its array index. For example, `path: ['fields', '0', 'children']` with `index: 1`. Call `applyOp(op)` to write to the Schema and record history. To group continuous edits, use `beginPropEdit()`, `previewOp(op)`, and `flushPropEdit()`. Read `.value` again in async callbacks.

`DesignerOp` is discriminated by `kind`. Target a field using `path` and `index`. A move uses `fromPath`, `fromIndex`, `toPath`, `toIndex`, and optional `position`.

| Operation                                                                                                       | Data                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `insert`, `remove`, `move`                                                                                      | Insert supplies `node`. Remove uses the target position. Move uses the source and destination positions.                                                                                                        |
| `update-props`, `update-meta`, `update-validators`, `update-events`, `update-styles`, `update-container-styles` | Supply `props`, `meta`, `validators`, `events`, `styles`, or `containerStyles`, respectively.                                                                                                                   |
| `update-field`, `update-state`, `update-position`                                                               | Supply `field`, `state`, or `position`, respectively. `field` can update `name`, `bind`, `submit`, `dynamicValue`, `styles`, `containerStyles`, `css`, `containerCss`, `styleClass`, and `containerStyleClass`. |
| `update-container`, `update-action-children`                                                                    | Supply `props` or `children` from `FieldContainerPatch`, or `actionChildren` for an action area.                                                                                                                |
| `update-form`, `update-style-sheet`, `save-data-source`, `remove-data-source`, `replace`                        | Supply `form`, `styleSheet`, `source`, `id`, or `schema`, respectively.                                                                                                                                         |

For public setter components and string identifiers, see the [field API](./fields.md#setter) and [catalog](../../catalog.md). `DesignerLocale` is an extensible UI locale object. [Host locale](./extensions.md#locales-and-icons)
