# Add a palette material

Build field components and container components in the host Vue application. Define both kinds with `defineField()` and register them with the designer through `defineConfig()`.

## Reuse built-ins and check field types

Check the host's `fields` and the [built-in field catalog](../catalog.md) for suitable materials. For example, use `numberInputField` from the host's chosen field library for a numeric input, and use the node configuration to change presentation or defaults. Reuse the existing definition when a `type` is already registered.

For a new field, check the assembled host registration, other library configurations that share the Schema, and saved nodes. Use a stable project or organization prefix and avoid built-in and reserved types. Each final registry should contain one definition per `type`. Multiple UI libraries can each supply an `input` in their own separate registries. The example checks for duplicate types when it creates its configuration. [Example configuration](../../assets/vue/form-config.ts)

## Register and group materials

1. Give each material its own module. The example uses an `index.vue` control entry and exports the definition from `index.ts` in the same directory. Use a stable, unique `type`, a visible `title`, and an optional `icon`.
2. Define `defaultSchema` with `meta`, `props`, `events`, `validators`, and `styles`. The root `type` comes from the field definition. Nested templates specify their own `type`. The designer generates new `id` values for all nodes each time it adds a material. For a bound input field, provide a non-empty template `name` as the seed for the generated binding name.
3. Add definitions to `config.fields` and draggable material types to `palette[].fields`. The group and type order determine what appears in the palette. Register container-specific child definitions in `config.fields` so a parent template or its editor can use them without placing them in the palette.
4. Pass the same `fields` to the fill page. `FormRenderer` uses each saved node's `type` to find its component.

[Complete registration example](../../assets/vue/form-config.ts)

## Build an input field

The [order reference control](../../assets/vue/materials/order-reference/index.vue) accepts `modelValue` and emits a string through `update:modelValue`. It forwards `id`, `aria-describedby`, invalid, disabled, and readonly state to the actual input. The designer and renderer wrap ordinary inputs with `FormItem`. The control handles its own input interaction.

The [field definition](../../assets/vue/materials/order-reference/index.ts) declares `valueType: 'string'` and provides a serializable placeholder, prefix, and default value in `defaultSchema.props`. For a business object or an array, choose the appropriate value type and implement `validateValue` for the actual structure where needed. The host derives disabled state from the node's `state` and passes it to the control. The [extensions guide](./extensions.md#field-properties-and-setters) shows the editable properties and custom setter.

## Build a layout container

The [order panel control](../../assets/vue/materials/order-panel/index.vue) forwards `class`, `style`, `id`, and other attributes to its root and renders one default slot. The designer provides a drop area at the slot. The fill page renders child fields in the same position. The [container definition](../../assets/vue/materials/order-panel/index.ts) creates an empty drop target with `defaultSchema.children: []`, provides its own heading with `formItem: false`, and disables the designer's data binding settings with `bindable: false`.

- `allowedChildren` constrains direct children using a list of types or a synchronous predicate. The order panel accepts only `order-reference`. A child can also constrain direct parents with `allowedParents`. A drop must satisfy both rules.
- To keep a `children` container transparent, omit `name` or set `bind: false` on its Schema node. The order panel example omits `name`, so its children stay in the current data scope, for example `{ "orderReference": "PO-1001" }`.
- To create an object scope, allow binding in the field definition by omitting `bindable` or setting `bindable: true`. Give the Schema node a valid `name`, such as `order`, and omit `bind` or set `bind: true`. The formula editor then suggests `$values.order.orderReference`, and the corresponding path in submitted data is `order.orderReference`.
- `items` describes a record array template and follows the separate subform contract.
- Use the default drop area for an ordinary container. When children must participate directly in the container's CSS layout, use `design.sortableHost` to identify the component root or a unique direct child and render the default slot directly in that element. The SDK handles drops, ordering, and structure checks.

## Check the integration

| Symptom                                          | What to check                                                                                                         |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| The material is missing from the palette         | `config.fields` contains the definition and the entry in `palette[].fields` matches its `type`.                       |
| A material cannot be dropped into a container    | The node has `children`, the control renders its default slot, and both `allowedChildren` and `allowedParents` match. |
| A field is missing from preview or the fill page | Check the saved node's `type` and the registered field definitions, including container-specific child types.         |
| The submitted data has the wrong nesting         | Check the container's binding configuration and the actual field instance `name`.                                     |

Drag both materials onto the canvas. Confirm that an empty container accepts eligible fields and rejects incompatible ones. Move and reorder fields, reload the saved design, and check the nested Schema and submitted value paths.
