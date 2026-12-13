# @form-making/shadcn

[简体中文](./README.zh-CN.md) | English

The shadcn-style field package for FormMaking's renderer and visual designer.

Choose input, select, date, and other fields as needed, together with groups, Flex, grids, inline subforms, and card subforms. Each field definition includes its control, defaults, and designer property configuration. The designer and renderer use the same definitions.

## Install

```sh
pnpm add @form-making/shadcn@latest @form-making/renderer@latest vue@^3.5.0
```

The command uses the `latest` tag. The example targets Vue 3 with Vite or another bundler that supports CSS imports.

## Quick start

Put this example in `App.vue` to use an input and a select field:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FormRenderer, type FormSchema } from '@form-making/renderer'
import { inputField, selectField } from '@form-making/shadcn'

const fields = [inputField, selectField]
const values = ref<Record<string, unknown>>({ name: '', department: 'engineering' })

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
    },
    {
      id: 'department',
      type: 'select',
      name: 'department',
      meta: { label: 'Department' },
      props: {
        options: [
          { label: 'Engineering', value: 'engineering' },
          { label: 'Product', value: 'product' },
        ],
      },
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

- Importing a field does not register it. Pass the selected definitions to `FormRenderer` through `fields`.
- For the designer, pass the same definitions to `defineConfig({ fields, palette })`. The palette controls which fields and groups appear.
- Field imports load compiled CSS without manual style imports or Tailwind setup.
- Field controls do not include the form item wrapper. The host displays labels, descriptions, and errors.

## Edit field source

The community source repository includes this package's implementation. After editing a field, run `pnpm dev` from the repository root to inspect the result. Use `pnpm --filter @form-making/shadcn typecheck` to check types and `pnpm --filter @form-making/shadcn build` to build the package. These development commands are not needed when you install from npm.

## Related packages

- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer): Render forms.
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer): Design forms visually.
- [@form-making/core](https://www.npmjs.com/package/@form-making/core): Define fields and designer configuration.
