# @form-making/element-plus

[简体中文](./README.zh-CN.md) | English

Use Element Plus fields in your Vue application. Each definition works with both the FormMaking designer and renderer and includes a control, defaults, and property editor options.

This package provides input, selection, date, and time fields, as well as cards, inline subforms, and card subforms. Available definitions are exposed through the package's public exports.

## Install from source

This field library is provided as source in `packages/element-plus` in the main and community repositories. It is no longer published to npm. Among the field libraries, only shadcn has an official npm package.

Install dependencies and start the example from the repository root:

```sh
pnpm install
pnpm --filter playground dev
```

Select Element Plus in the example. Workspace applications reference the local field package with `"@form-making/element-plus": "workspace:*"` and use the repository's Vite and TypeScript source resolution settings. Standalone projects need the field sources and matching build configuration, or a package they build themselves.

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

## Tabs layout

Register both `tabsField` and `tabPaneField` from this package in `fields`; add only `tabs` to the container palette. New layouts include two tabs. Use the tab manager to edit titles, order, and the default tab.

`tabPosition` supports `top` (default), `bottom`, `left`, and `right`. `type` supports `""` (default), `card`, and `border-card`.

`defaultActiveValue` references the unique `value` of a child pane. Switching tabs preserves visited content and form values. Printing expands all visible panes in order.

The default underline style stores `type: ''`; the property panel maps its empty option to this native value. Element Plus Tabs has no native size property.

## Accordion

Register both `accordionField` and `accordionItemField`, and add only `accordion` to the container palette. New containers have two panels with the first expanded. Use the property panel to manage titles, order, expansion mode, and default expanded panels.

`type` accepts `single` or `multiple`; `defaultExpandedValues` contains panel `props.value` identifiers. Panels contain fields through `children` without adding a data scope. Expansion does not update form data. Printing expands every visible panel.

## Button group

Register `buttonGroupField` and add `button-group` to the general palette. New groups contain two buttons. `direction` accepts `horizontal` (default) or `vertical`, using native Element Plus styling. The action area manages button properties, order, and actions using this package's Button configuration. The host supplies size and disabled state. Groups expose plain and round options; circle, text, and link parameters are not configured. Groups do not contribute form values and are hidden in print. `ButtonGroupControl` and `ButtonGroupFieldProps` are also exported.
