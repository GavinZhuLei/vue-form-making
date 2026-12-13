# Extend properties, event actions, and formulas

This chapter uses the fields, actions, and functions from the [order form example](../../assets/vue/). Check the [built-in catalog](../catalog.md) for an existing setter, form method, action, or formula. Use the [host language](./localization.md) for new editor and property descriptions.

## Field properties and setters

In the [order reference definition](../../assets/vue/materials/order-reference/index.ts), `placeholder` and `prefix` both have a control prop and a default value. Add them to the property panel through `design.propsConfig`. The `placeholder` uses the built-in `'text'` setter. The `prefix` uses [ReferencePrefixSetter.vue](../../assets/vue/materials/order-reference/ReferencePrefixSetter.vue).

- A setter reads the current property from `modelValue` and returns a new value through `update:modelValue`. Pass editor options through `setterProps`. The property value goes into the node's `props`. In this example, the prefix changes the visible placeholder, while the user-entered reference stays intact.
- The prefix setter emits `focus` before updating the value and `blur` afterward so the designer records each dropdown selection as one undo step.
- Use the Schema domain that owns the setting. Control parameters belong in `props`, field presentation in `meta`, visibility and disabled state in `state`, and validation rules in `validators`. Use `section` and `order` to arrange property panel rows.
- In the designer, select the existing **Order reference** field and change **Reference prefix** to `WEB-`. Open the fill page and check for the placeholder `WEB- Enter a reference`.

## Events and actions

A field definition's `events` specifies the events available in the designer and their `componentEvent` names. Emit the corresponding Vue event from the control. A field instance's `events` stores configured actions. Form-level events use `form.events`. The example uses the built-in button's `click` event.

The [custom action](../../assets/vue/extensions.ts) uses `defineAction()` to provide a stable `type`, a title, default parameters, parameter editors, and `execute()`. Stored parameters are ordinary JSON. The example calls `context.form.setValue(['orderReference'], params.value)` to update the existing order reference field. The action editor's `value` parameter controls what gets written.

To target a newly added top-level field, check its `name` and replace the first argument to `setValue()` in `extensions.ts`. For example, use `['orderReference2']` for a field whose `name` is `orderReference2`.

Combine the custom action with any required built-ins and supply the resulting `actions` to `defineConfig({ actions })` and `FormRenderer`. In the button's event panel, add **Fill order reference** to `click`, or use the example's existing configuration. In preview or fill mode, select **Fill reference** and check that the order reference becomes `PO-1001`.

## Formula functions

The [formula definition](../../assets/vue/extensions.ts) uses `defineExpressionFunction()` with an uppercase name, parameter and return types, and a synchronous `handler`. Set `label`, `description`, and `examples` so users can find and try the function in the editor. Use formulas for calculations and conditions. Event actions can handle requests and other external operations.

Combine `DOUBLE` with any required built-ins in one `expressionFunctions` list and pass it to `defineConfig()` and the renderer's `expression-functions` prop. Built-ins require explicit registration too. Function names must be unique within the list.

Enable the dynamic value in a numeric field's data settings and set it to `DOUBLE($values.quantity)`. In preview or fill mode, set quantity to `3` and check that the result is `6`. The Schema stores the expression source. The host registers the implementation. Action conditions require a Boolean expression, such as `DOUBLE($values.quantity) >= 6`.
