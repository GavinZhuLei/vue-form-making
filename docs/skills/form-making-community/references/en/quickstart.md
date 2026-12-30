# Install and use

## Install the SDK

Run this in an existing Vue 3.5+ app. The order demo imports all four core packages and the shadcn field library.

```bash
pnpm add @form-making/core @form-making/ui @form-making/renderer @form-making/designer @form-making/shadcn
```

The default tag is `latest`. Community releases promote newer beta builds to `latest`. For reproducible installs, pin each package to its version from the same release.

For a fill-only page in a Vue 3.5+ app, install the renderer and one field library.

```bash
pnpm add @form-making/renderer @form-making/shadcn
```

For Element Plus or Ant Design Vue, use `@form-making/element-plus` or `@form-making/ant-design-vue`. Check the exports and palette in the configurations below. The order demo uses shadcn.

[Element Plus configuration](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/element-plus/index.ts) · [Ant Design Vue configuration](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/ant-design-vue/index.ts)

The Element Plus and Ant Design Vue Playground configurations also import groups, grids, and other layouts from `@form-making/shadcn`. Install it too if you reuse those layouts.

To edit field source, run `pnpm install` and `pnpm dev` at the [community workspace](https://github.com/GavinZhuLei/vue-form-making/tree/v4) root. The Playground uses local packages via `workspace:*`.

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
- Pass the same fields, actions, and function lists to `FormRenderer` on the fill page. Bind the form data with `v-model` and handle the validated result in the `submit` event. Call `submit()` once. Save the payload from `@submit` and read errors from `@validate-failed`. Register `submitAction` in both places for a configured submit button.

See the [API reference](./api/README.md) for designer and renderer props, events, and methods. For an application with its own locale, follow the [host language guide](./localization.md). Check the [built-in catalog](../catalog.md) before you [add a palette material](./materials.md) or [extend properties, actions, and formulas](./extensions.md).
