# Community integration conventions

## Public entry points and edition support

- Import definition helpers and Schema types from `@form-making/core`, and the components from `@form-making/designer` and `@form-making/renderer`. Import built-in actions and formulas from the renderer's root entry. Use `@form-making/renderer/shared` for field support such as standard events.
- Use the public exports of the installed version. The example uses ordinary fields and a `children` container. Check [Community availability](../catalog.md#community-edition) before choosing fields and actions.
- Keep the designer, default preview, and standalone fill page on the same capabilities. If you provide a custom preview wrapper, forward its `fields`, `actions`, and `expressionFunctions` to the renderer. Explicitly combine the built-in and custom definitions your application needs.

## Schema and data

- `FormSchema` describes structure and configuration. The renderer's `v-model` holds entered values. Schema stores JSON data such as node properties, action parameters, and expression strings. Store Vue components, setters, action handlers, and configuration callbacks in the host code.
- Distinguish the definition's `type`, node `id`, and binding `name`. The `type` determines the rendered component, the `id` identifies the node, and the `name` determines the data path. Saved forms rely on stable field types, action types, and formula names.
- Parse imported JSON and replace the current form only after [Schema and field structure validation](./api/fields.md#default-templates-and-instances) passes.

## Host code

- Keep business controls and actions in host modules. Keep field definition collections stable or use `shallowRef` so Vue components remain outside deep reactivity.
- When adding a material, check its defaults, label association, disabled and readonly state, property editing, save and reload, and submission. For containers, check eligible drops, rejected drops, and data scope. [Add a palette material](./materials.md)
- Keep formula functions synchronous and repeatable. Use actions where you need application interaction, requests, or form writes. Verify action targets and calculated results in both preview and the fill page. [Extend properties, event actions, and formulas](./extensions.md)
