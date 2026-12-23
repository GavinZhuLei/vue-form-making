# @form-making/designer

[简体中文](./README.zh-CN.md) | English

A visual form designer for Vue 3 that produces a FormMaking Schema through drag-and-drop editing and property configuration.

Embed the designer in a Vue page to add fields, edit properties, and preview a form. Receive the design through `v-model:schema`, save it, and pass it to the renderer. You register the fields; the designer provides the palette, canvas, property panel, outline, undo, and redo.

## Install

```sh
pnpm add @form-making/designer@latest @form-making/core@latest vue@^3.5.0
```

The example uses the local `packages/shadcn` source in the [community workspace](https://github.com/GavinZhuLei/vue-form-making/tree/v4). Run `pnpm install` at the workspace root and use the example in `playground/`.

## Quick start

Put this example in `App.vue`. Drag **输入框** (Input) from the palette, edit its properties, and expand **Current Schema** to inspect the result:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { defineConfig, type FormSchema } from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import { inputField } from '@form-making/shadcn'

const schema = ref<FormSchema>({
  version: '1.0',
  form: {},
  fields: [],
})

const config = defineConfig({
  fields: [inputField],
  palette: [{ key: 'basic', title: 'Basic fields', fields: ['input'] }],
  schemaCache: { enabled: false },
})
</script>

<template>
  <div style="height: 600px">
    <FormDesigner v-model:schema="schema" :config="config" />
  </div>
  <details>
    <summary>Current Schema</summary>
    <pre>{{ JSON.stringify(schema, null, 2) }}</pre>
  </details>
</template>
```

## Integration notes

The designer interface defaults to Chinese. To use English, configure the locale through [ConfigProvider in the UI package](https://www.npmjs.com/package/@form-making/ui).

- Receive the design through `v-model:schema` and pass it to `FormRenderer` on a form page.
- `config.fields` supplies field definitions. `config.palette` controls palette groups, order, and visible fields.
- The design toolbar’s right side is empty by default. Render your own controls in `#toolbar`. Use `useDesigner(designerRef)` in the parent or `useDesigner()` in a toolbar child to open the data source, stylesheet, import and export dialogs or read and replace the Schema.
- The designer enables `localStorage` caching by default and restores a valid cached Schema on mount. The example disables caching with `schemaCache: { enabled: false }`.
- If your application edits multiple forms, assign each form a stable, unique `schemaCache.key` when caching is enabled.
- The default preview uses `FormRenderer`; no `previewComponent` configuration is required.
- Component imports load compiled CSS without Tailwind setup. Give the designer container an explicit height.
- Supply actions through `config.actions`. Without configuration, no actions are available.

## Related packages

- [@form-making/core](https://www.npmjs.com/package/@form-making/core): Field definitions, Schema types, and configuration utilities.
- [@form-making/shadcn](https://github.com/GavinZhuLei/vue-form-making/tree/v4/packages/shadcn): shadcn-style fields.
- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer): Render standalone form pages.
