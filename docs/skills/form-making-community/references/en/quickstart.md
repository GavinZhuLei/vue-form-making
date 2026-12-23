# Install and use

## Install the SDK

The example uses the local `packages/shadcn` source in the [community workspace](https://github.com/GavinZhuLei/vue-form-making/tree/v4). Run `pnpm install` at the workspace root and use the example in `playground/`.

[Element Plus configuration](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/element-plus/index.ts) · [Ant Design Vue configuration](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/ant-design-vue/index.ts)

## Design and fill a form

1. Copy the [Vue example directory](../../assets/vue/) to `src/form-making-demo/` in your application. Keep its directory structure.
2. Render the component below in an application page. In a new project, you can put this code in `src/App.vue`.
3. Start the application. Open **Design**, drag an order reference or order panel from **Order materials**, and use the designer's preview to try filling the form. The complete example starts with an order panel and one child field.
4. Select **Save Schema** and keep the JSON from the text area. Paste it back into the text area and select **Load Schema**.
5. Select **Fill** to open the standalone `FormRenderer`. **Fill reference** sets the order reference to `PO-1001`. The initial quantity is `3` and the calculated value is `6`. Select **Submit** to see the validated payload.

```vue
<script setup lang="ts">
import OrderFormDemo from './form-making-demo/index.vue'
</script>

<template>
  <OrderFormDemo language="en-US" />
</template>
```

## Integrate with your pages

- The [shared registration](../../assets/vue/form-config.ts) calls `defineConfig({ fields, palette, actions, expressionFunctions })`. Use `<FormDesigner v-model:schema="schema" :config="config" />` on the design page and give its container an explicit height.
- The [example page](../../assets/vue/index.vue) exports the Schema with `JSON.stringify()`. It replaces the current form only after checking the [Schema, field registration, and field structure](./api/fields.md#default-templates-and-instances). Save that JSON through your own storage or API. The example disables the designer's localStorage cache and loads the explicitly supplied Schema.
- Pass the same fields, actions, and function lists to `FormRenderer` on the fill page. Bind the form data with `v-model` and handle the validated result in the `submit` event. Call the renderer instance's `submit()` where needed and pass valid data to your application's API.

See the [API reference](./api/README.md) for designer and renderer props, events, and methods. For an application with its own locale, follow the [host language guide](./localization.md). Check the [built-in catalog](../catalog.md) before you [add a palette material](./materials.md) or [extend properties, actions, and formulas](./extensions.md).
