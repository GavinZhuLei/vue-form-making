# Field, setter, and Schema APIs

[API index](../README.md) · [Add a material](../../skills/form-making-community/references/en/materials.md) · [Designer configuration](./designer.md#defineconfig)

## `defineField()`

Import from `@form-making/core`. `defineField<Props, Comp, Events, Styles, ContainerStyles>(definition)` returns a `FieldDefinition` of the same shape with generic type inference. `type`, `title`, `component`, and `defaultSchema` are required. Check the [catalog](../catalog.md) and the host registry to keep types unique within each `fields` list.

| Member                               | Type and behavior                                                                                                                                                                                                                                 |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`, `title`                      | Strings. `type` matches Schema nodes. `title` is a display string and can use deferred localization.                                                                                                                                              |
| `component`                          | Base Vue control, also used when a mobile or canvas implementation falls back to it.                                                                                                                                                              |
| `defaultSchema`                      | Instantiation template without an ID. The top-level `type` comes from the definition. See below.                                                                                                                                                  |
| `valueType`                          | `'string' \| 'boolean' \| 'number' \| 'object'` or `(node) => FieldValueType`. Defaults to `string`. Use `object` for complex values, including arrays.                                                                                           |
| `validateValue(value, node)`         | Optional synchronous Boolean check for the actual value shape.                                                                                                                                                                                    |
| `validateStructure(node)`            | Optional synchronous structure check returning `string[]`. An empty array means valid.                                                                                                                                                            |
| `icon`                               | `FieldIcon`, either `{ kind: 'component', component, props? }` or `{ kind: 'image', src, alt? }`.                                                                                                                                                 |
| `canvasComponent`, `mobileComponent` | `canvasComponent` overrides the desktop canvas control. `mobileComponent`, when configured, serves both the mobile canvas and renderer. Otherwise, mobile uses desktop controls and props.                                                        |
| `propScopes`                         | `FieldPropScopes<Props>` assigns a `FieldPropScope` of `shared`, `pc`, or `mobile` per control property. Defaults to `shared`. All configured values stay in the same `props` object.                                                             |
| `bindable`, `formItem`               | Both default to `true`. Control whether the designer allows binding and whether the host wraps the control with `FormItem`, respectively.                                                                                                         |
| `events`                             | `{ [key]: { label, componentEvent } }` declares configurable events and their corresponding Vue event names. Instance actions live in `node.events`.                                                                                              |
| `design`                             | Optional `FieldDesign` for property rows, validation, styles, node operations, and sections.                                                                                                                                                      |
| `allowedParents`, `allowedChildren`  | Constrain direct parent-child relationships. Both checks apply. Omission or an empty array leaves the relationship unrestricted. `allowedChildren` can also be `(child: FieldChildCandidate) => boolean`.                                         |
| `sortableHost`                       | `#id` or `.class` identifying the control root or its direct child that hosts the default-slot drop area. Omit to use the framework's drop area.                                                                                                  |
| `dragPreview`                        | `{ enter?, leave? }` for `preserve` or `placeholder` when moving across containers. Preserves appearance by default.                                                                                                                              |
| `resolveLayout(context)`             | Returns `FieldNodeLayout` (`{ class?, style? }`) or `undefined`. `FieldNodeLayoutContext` has `node`, `parent?`, `index`, `parentWidth?`, `device?`, and `surface?`.                                                                              |
| `actionArea`                         | Configures a container action area. `ActionAreaDefinition` requires `button` and optionally sets `createBy`, `defaultProps`, `propsConfig`, and `group(props)`. `ActionButtonDefinition` provides `component`, `defaultProps`, and `propsConfig`. |

Controls use `modelValue` and `update:modelValue`. Forward the ID, `aria-describedby`, disabled, readonly, and validation state to the actual input. The host provides `FormItem`. Keep component definitions in ordinary constants or use `markRaw()` or `shallowRef()`. `FieldDevice` is `pc` or `mobile`. `resolveFieldControlProps(node, { definition?, device? })` builds the control props, filtering initial values, shared disabled state, data source metadata, and props outside the device scope. `resolveFieldPresentation(definition, device)` returns the components and effective device. `isFieldPropApplicable(name, definition, device)` checks one prop.

### Shared types and edition limits

- `surface: 'dialog'` and `childrenLayout: 'absolute'` are part of the shared custom field contract. The Community field packages ship without matching built-in materials.
- The SDK retains `virtualization`, `FieldChildrenVirtualization`, and `FieldVirtualizationContext` for shared field definitions. The Community canvas and fill page render all fields without virtualization.
- The shared types retain `printComponent` and `FieldPrintProps` (`{ value, fieldProps, options }`). Community has no printing support and never mounts `printComponent`.

See the [Community catalog](../catalog.md#community-edition) for edition limits.

## Default templates and instances

`defaultSchema` requires `meta`, `props`, `events`, `validators`, and `styles`, using `{}` or `[]` for empty configuration. Use `name` as a seed for a generated binding name. Nested `children` and `items` use `FieldNodeTemplate` entries with their own `type` and no ID. The designer generates an ID for each instance node and action button. An application constructing a new Schema directly can use `createFieldId()`. Preserve stable IDs in saved instances.

| Persisted type      | Members                                                                                                                                                                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FormSchema`        | Required `version: string`, `form: FormConfig`, and `fields: FieldNode[]`. Optional `dataSources` and `styleSheet`. The current example uses `version: '1.0'`.                                                                                                                                      |
| `FormConfig`        | `events`, `labelAlign`, `labelWidth`, `contentJustify`, `contentAlign`, `size`, `styles`, `css`, `styleClass`, `virtualRender`, and legacy `width` and `padding`. Use `styles.width` and `styles.padding` for new configuration. The current Community build disables `virtualRender`.              |
| `FieldNode`         | Required `id` and `type`. Optional `name`, `bind`, `submit`, `state`, `dynamicValue`, `meta`, `props`, `events`, `validators`, `children`, `items`, `actionChildren`, `position`, `styles`, `css`, `styleClass`, `containerStyles`, `containerCss`, and `containerStyleClass`.                      |
| `FieldMeta`         | `label`, `hideLabel`, `description`, `helpText`, `labelAlign`, `contentJustify`, `contentAlign`, `labelWidth`, `size`, and `customForm`. Enable `customForm` to use field layout overrides.                                                                                                         |
| `FieldState`        | `hidden` and `disabled` accept Booleans or `{ enabled, mode: 'static' \| 'expression', expression }`. Default is visible and editable.                                                                                                                                                              |
| `FieldDynamicValue` | `{ enabled: boolean, expression: string }`. Evaluates on initialization and dependency changes. A user or action can subsequently write the value.                                                                                                                                                  |
| `FieldPosition`     | Absolute layout data. `width` is a required positive number. Optional `height`, `offsetX`, `offsetY`, `anchor`, `zIndex`, and `locked`. `FieldPositionAnchor` is `top-left`, `top-center`, `top-right`, `center-left`, `center`, `center-right`, `bottom-left`, `bottom-center`, or `bottom-right`. |
| `ActionButton`      | `{ id, props?, actions? }` in `actionChildren`, interpreted by a field that declares `actionArea`.                                                                                                                                                                                                  |
| `FormStyleSheet`    | `{ classes: FormStyleClass[] }`. Each `className` must be unique within the sheet.                                                                                                                                                                                                                  |
| `FormStyleClass`    | `{ className: string, cssText: string }`. Use `&` for the current class inside the scoped CSS.                                                                                                                                                                                                      |

`FormLabelAlign` supports `left`, `right`, and `top`. `FormContentJustify` supports `start` and `end`. `FormContentAlign` supports `top`, `center`, and `bottom`. `FormSize` supports `sm`, `md`, and `lg`. `FormLabelWidth` takes `number | string`, with numeric widths in px. `props.defaultValue` supplies the initial value and `state.disabled` supplies shared disabled state. `bind` defaults to whether there is a valid `name`. `submit` defaults to `true`. A `children` container can be transparent or establish a named object scope. An `items` template establishes an array of records and requires a valid binding name.

`validateSchema(input: unknown): ValidateResult` returns `{ ok: true, value }` or `{ ok: false, errors: SchemaIssue[] }`. A throwing host can construct `SchemaValidationError(errors)` and read `.issues`. Separately, `validateFieldChildren(nodes, definitions): string[]` checks field-specific structure, parent-child constraints, and configured action areas against the registered definitions. To reject unregistered field types on import, also check the root nodes and the nodes in `children` and `items` against your registry. [Example import flow](../../skills/form-making-community/assets/vue/index.vue)

## Validation rules

Every `ValidatorRule` variant can include an optional `message`.

| `kind`                                 | Parameters                                                                                                                                                |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `required`                             | Optional `condition` with the same object shape as `FieldState`. Omit for static required.                                                                |
| `min`, `max`, `minLength`, `maxLength` | `value: number`.                                                                                                                                          |
| `minItems`, `maxItems`                 | Non-negative integer `value`.                                                                                                                             |
| `pattern`                              | `regex: string` and `flags?: string`.                                                                                                                     |
| `custom`                               | `expr: string` executed by the host `ScriptRuntime`. Return `true` or leave the return value empty to pass, and return a non-empty error message to fail. |

`BuiltinValidatorKind` excludes `custom`. `VALIDATOR_KIND_ORDER` gives the stable rule order. `normalizeValidators()` returns a stably sorted array, and `hasRequiredValidator()` checks for a configured required rule. Core's `createInitialFormValues(schema, model?)` initializes missing values. `createSubmitPayload(schema, model)` uses bindings, `submit`, and container scopes to build the payload.

## Property panel configuration

`design.metaConfig`, `propsConfig`, `validatorsConfig`, `stylesConfig`, and `containerStylesConfig` edit their corresponding Schema domains. `containerStylesConfig: false` hides the separate container style panel. `ValidatorsConfig` maps rule names to a Boolean or `ValidatorDesignItem` with `label`, `description`, `visible`, and `defaultRule`.

`PanelConfig<T>` uses property names as keys. A `PanelConfigEntry` configures one property row.

- `label`, `labelAlign: 'left' | 'right' | 'top'`, `description`, `section`, and `order` for presentation.
- `setter` takes a `SetterComponent`, either a built-in identifier or a Vue component. `setterProps: PanelSetterProps` takes values or context functions per key. `PanelSetterPropStaticValue` describes its static values.
- `visible` and `disabled` as Booleans or `PanelConfigResolver` callbacks. `normalize(context)` returns the value to write. `PanelConfigContext` has `device?`, `field`, `domain`, `name`, `value`, and `addedField?`. `PanelConfigResolvable<T>` is a value or resolver. `PanelSetterPropValue` is the corresponding setter prop shape.
- `StylePanelConfig` and `StylePanelConfigEntry` additionally support `group`, `editor`, and `defaultVisible`. See [styles](./extensions.md#styles) for override order.

`FieldDesign.userSections` takes `PropSection[]`. Each section has `key`, `title`, and optional `icon`, `type` (`collapsible` or `display`), `placement`, `order`, and `defaultCollapsed`. `SectionPlacement` defaults to `after-meta` and uses `before-` or `after-` plus one of the six `BuiltinSectionAnchorKey` values: `meta`, `props`, `events`, `validators`, `styles`, or `containerStyles`. `BuiltinSectionKey` also includes `opts`. `PanelSectionKey` allows user sections, and `PanelConfigDomain` denotes domains available to the generic editor. `defineFieldDesign<Props>()(sections, config)` infers `section` names from the section literals.

`uniqueProps` checks sibling uniqueness for string props. `nodeActions` configures ordinary `move`, `copy`, and `remove` operations. `removeConfirmCount(node)` returns the descendant count for the deletion confirmation. `childMetaDefaults` applies when a direct child is inserted or moves in from another container.

## Setter

Setters edit via `modelValue` and `update:modelValue`, and use `focus` and `blur` for edit history. Choose identifiers from the [catalog](../catalog.md). The table lists public components exported by `@form-making/designer`. Action parameters can use the same setter contract, and specialized setters can require designer context. Reference custom components through `design.propsConfig` or action `parameters`.

| Component               | Configuration                                                                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `StringSetter`          | String, `trim`, `allowEmpty`, `disabled`, and `size`.                                                                                                      |
| `TextSetter`            | Expandable text, `placeholder`, `editing`, `autofocus`, `disabled`, and `size`.                                                                            |
| `NumberSetter`          | `min`, `max`, `integer`, `controls`, `step`, `inlineStart`, `inlineEnd`, `restoreDefaultOnEmpty`, `defaultValue`, `disabled`, and `size`.                  |
| `LengthSetter`          | `id`, `min`, `integer`, `units` (defaults to `px`, `%`, `auto`), `disabled`, and `size`.                                                                   |
| `BooleanSetter`         | `defaultValue`, `disabled`, and `size`. The fallback value is used for display.                                                                            |
| `OptionsSetter`         | Options can contain `label`, `value`, `description`, and `disabled`. Supports `showDescription`, `dataSourceOnly`, `showChildren`, and `size`.             |
| `EnumSetter`            | `options`, `defaultValue`, `mode` (`select`, `button`, or `segmented`), `placeholder`, and `size`.                                                         |
| `TreeMultiSelectSetter` | `options`, `placeholder`, and `size`.                                                                                                                      |
| `ChildListSetter`       | `childType`, `createProps`, `properties`, `minCount`, `maxCount`, `sortable`, `disabled`, `size`, and `defaultItem`. The host manages the direct children. |

## Container extension context

An ordinary `children` container renders its default slot. For a custom record UI, inject the core `FIELD_CONTAINER_CONTEXT_KEY` in Vue to access `FieldContainerContext`. Its `surface` is `design` or `runtime`. It provides `device`, `node`, `fields`, `disabled`, `generation`, `records`, `activeDraft`, `canAdd`, `canRemove`, and `getChildState(fieldId)`. A `FieldContainerRecord` is `{ key, value }`. Record methods are `add()`, `copy(key)`, `remove(key)`, `move(key, index)`, `beginDraft(key?)`, `saveDraft(key)`, `cancelDraft(key)`, and `errorCount(key)`.

`FieldContainerSlotProps` supports `recordKey`, `fieldId`, `hosted`, `cell`, and the design-only `itemComponent`. `FieldContainerDesignContext` provides `selectedNodeId`, `select(id, options?)`, `apply(patch)`, `beginEdit()`, `preview(patch)`, `commit()`, `cancel()`, `remove()`, and optional `registerToolbarAction()`. A `FieldContainerPatch` updates `props` or `children` atomically. `collectContainerSummaryFields(nodes, prefix?)` gathers `{ path, field }` through transparent or object containers, stopping at array scopes. A `ContainerSummaryColumn` is `{ path, title? }`.
