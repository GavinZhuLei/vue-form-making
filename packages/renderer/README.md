# @form-making/renderer

[简体中文](./README.zh-CN.md) | English

A Schema-driven Vue 3 form renderer that turns form configuration into an interface people can fill in.

Pass a Schema and field definitions to `FormRenderer`, then receive form values through `v-model`. The renderer handles field display, validation, and submission. Your application saves the data. A standalone form page does not need the designer.

## Install

```sh
pnpm add @form-making/renderer@latest vue@^3.5.0
```

The example uses the local `packages/shadcn` source in the [community workspace](https://github.com/GavinZhuLei/vue-form-making/tree/v4). Run `pnpm install` at the workspace root and use the example in `playground/`.

## Quick start

Put this example in `App.vue`. Enter a name to see the model update:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FormRenderer, type FormSchema } from '@form-making/renderer'
import { inputField } from '@form-making/shadcn'

const fields = [inputField]
const values = ref<Record<string, unknown>>({ name: '' })

const schema: FormSchema = {
  version: '1.0',
  form: {},
  fields: [
    {
      id: 'name',
      type: 'input',
      name: 'name',
      meta: { label: 'Name' },
      props: { placeholder: 'Enter your name' },
      validators: [{ kind: 'required', message: 'Enter your name' }],
    },
  ],
}
</script>

<template>
  <FormRenderer v-model="values" :schema="schema" :fields="fields" />
  <pre>{{ JSON.stringify(values, null, 2) }}</pre>
</template>
```

## Integration notes

- This package does not register fields for you. Include every field type used by the Schema in `fields`.
- Component and field imports load compiled CSS. No Tailwind setup or manual style import is needed.
- `v-model` synchronizes form values. Use a component ref to call `validate()`, `submit()`, or `reset()`.
- Supply event actions explicitly through `actions`. Import `builtinActions` from this package to compose the actions you need.
- A standalone form page does not need the designer.

## Related packages

- [@form-making/core](https://www.npmjs.com/package/@form-making/core): Schema types and validation utilities.
- [@form-making/shadcn](https://github.com/GavinZhuLei/vue-form-making/tree/v4/packages/shadcn): shadcn-style fields.
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer): Visual form designer.

The community edition excludes the open and close dialog actions from `builtinActions` and does not export `openDialogAction` or `closeDialogAction`. Both remain available in the full edition.
