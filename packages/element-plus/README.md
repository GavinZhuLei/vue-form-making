# @form-making/element-plus

[简体中文](./README.zh-CN.md) | English

Use Element Plus fields in your Vue application. Each definition works with both the FormMaking designer and renderer and includes a control, defaults, and property editor options.

This package provides input, selection, date, and time fields, as well as cards, inline subforms, and card subforms. Available definitions are exposed through the package's public exports.

## Install

Use a Vue 3.5+ project with CSS import support, such as Vue with Vite. Install from the `beta` tag:

```sh
pnpm add @form-making/element-plus@beta @form-making/renderer@beta vue@^3.5.0
```

Element Plus is a dependency of this package; this example does not require a separate installation. Component entries load the required styles.

## Render a form

Put this example in `App.vue`. Enter a name to see the values update:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FormRenderer, type FormSchema } from '@form-making/renderer'
import { inputField } from '@form-making/element-plus'

const fields = [inputField]
const values = ref<Record<string, unknown>>({ name: '' })
const schema: FormSchema = {
  version: '1.0',
  form: {},
  fields: [{ id: 'name', type: 'input', name: 'name', meta: { label: 'Name' } }],
}
</script>

<template>
  <FormRenderer v-model="values" :schema="schema" :fields="fields" />
  <pre>{{ JSON.stringify(values, null, 2) }}</pre>
</template>
```

The Schema describes the form structure; `values` stores entered data. Register every field type used by the Schema in `fields`.

## Use with the designer

Pass the same definitions to `defineConfig({ fields, palette })`, then pass the configuration to `FormDesigner`. The palette determines which fields and groups appear.

You do not need to register the entire library. You can combine definitions from other field packages, but register each field type only once. To share theme and language settings, install and use [ConfigProvider from the UI package](https://www.npmjs.com/package/@form-making/ui). The minimal example uses the default appearance. Element Plus dark mode and primary color scales need additional application theme configuration.

## Related packages

Choose packages for your use case:

- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer): Render form pages.
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer): Embed the visual designer.
- [@form-making/core](https://www.npmjs.com/package/@form-making/core): Define fields and designer configuration.
