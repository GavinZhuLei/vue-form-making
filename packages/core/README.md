# @form-making/core

[简体中文](./README.zh-CN.md) | English

FormMaking's types and utilities for defining fields, building form Schemas, and validating their structure.

Use this package in Node.js or the browser to check a Schema, or to define fields and designer configuration for a Vue application. It has no Vue or DOM runtime dependency. To display a form, combine the renderer with a field package.

## Install

```sh
pnpm add @form-making/core@latest
```

The command uses the `latest` tag.

## Quick start

Define a Schema with a name field and check its structure:

```ts
import { validateSchema, type FormSchema } from '@form-making/core'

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

const result = validateSchema(schema)

if (result.ok) {
  console.log('Valid Schema structure', result.value)
} else {
  console.error('Invalid Schema structure', result.errors)
}
```

## Integration notes

- `validateSchema` checks Schema structure. The renderer validates entered values, including required and length rules.
- A Schema stores serializable configuration. Supply components and action functions through field definitions or application configuration.
- `name` binds a field to a form value; `id` identifies a node. Every node needs a unique `id`.
- To display a form, use the renderer and a field package.

## Related packages

- [@form-making/renderer](https://www.npmjs.com/package/@form-making/renderer): Render a form from a Schema.
- [@form-making/shadcn](https://github.com/GavinZhuLei/vue-form-making/tree/v4/packages/shadcn): Use shadcn-style fields.
- [@form-making/designer](https://www.npmjs.com/package/@form-making/designer): Edit a Schema visually.
