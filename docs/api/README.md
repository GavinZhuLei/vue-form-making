# FormMaking Community API reference

English | [简体中文](./README.zh-CN.md)

In a Vue 3 project, `FormDesigner` creates a form Schema, and `FormRenderer` displays the form, collects values, and validates submissions. Both use the same field definitions. Try the example below, then look up the configuration you need.

The Community edition has no printing or form virtualization support. See the [Community availability list](./catalog.md#community-edition) for built-in fields and actions.

## Find an API

| What you want to do                                                          | Reference                                                                                                      |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Register fields, organize the palette, save drafts, or customize the preview | [Designer and `defineConfig()`](./en/designer.md)                 |
| Render a Schema, read form values, validate, or submit                       | [Renderer, events, and form methods](./en/renderer.md)            |
| Build a field or container, configure its properties, or add setters         | [Field definitions, Schema, and setters](./en/fields.md)          |
| Configure actions, formulas, data sources, scripts, themes, or locales       | [Application extension APIs](./en/extensions.md)                  |
| Find existing fields and capabilities you can register                       | [Community built-in catalog](./catalog.md)                            |
| Look up action parameters or formula calls                                   | [Built-in action parameters and formula signatures](./builtin-api.md) |

## Design and fill a form in Vue

Install the Community SDK in a Vue 3.5+ project with TypeScript. This example uses the shadcn field package from npm.

```sh
pnpm add @form-making/core @form-making/designer @form-making/renderer @form-making/shadcn @form-making/ui
```

Use this component in an application page. Drag a text input onto the design canvas, enter a value in the fill section, and click **Submit**.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { defineConfig, type FormSchema } from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import enUS from '@form-making/designer/locale/en-US'
import { FormRenderer, type FormRendererExpose, type ValidateOutcome } from '@form-making/renderer'
import { inputField } from '@form-making/shadcn'
import { ConfigProvider } from '@form-making/ui'

const fields = [inputField]
const config = defineConfig({
  fields,
  palette: [{ key: 'basic', title: 'Basic fields', fields: [inputField.type] }],
  schemaCache: { enabled: false },
})

const schema = ref<FormSchema>({ version: '1.0', form: {}, fields: [] })
const values = ref<Record<string, unknown>>({})
const renderer = ref<FormRendererExpose | null>(null)
const submitted = ref<Record<string, unknown>>()

function onSubmit(data: Record<string, unknown>, outcome: ValidateOutcome) {
  submitted.value = outcome.valid ? data : undefined
}
</script>

<template>
  <ConfigProvider :locale="enUS">
    <div style="height: 600px">
      <FormDesigner v-model:schema="schema" :config="config" />
    </div>
    <FormRenderer
      ref="renderer"
      v-model="values"
      :schema="schema"
      :fields="fields"
      @submit="onSubmit"
    />
    <button type="button" @click="renderer?.submit()">Submit</button>
    <pre v-if="submitted">{{ JSON.stringify(submitted, null, 2) }}</pre>
  </ConfigProvider>
</template>
```

## Configuration, Schema, and entered values

- `defineConfig({ fields, palette })` configures the designer. `fields` registers the supported field types, and `palette` controls which materials appear and in what order.
- `defineField()` defines a reusable field type with its control, default template, and editable properties. Check the built-in catalog and choose a unique `type` before adding a new field.
- `v-model:schema` holds the current form definition. Save it as JSON in your application. When loading a form, parse the JSON and run [Schema and field structure validation](./en/fields.md#default-templates-and-instances).
- The renderer's `v-model` contains entered values. The `submit` event provides a payload and validation outcome. Check `outcome.valid` before calling your application's save API.
- Pass the corresponding actions, formulas, data source providers, or scripts to both the designer and fill page when your form uses them. See the chapters above for their parameters.

Public exports and Community capabilities can vary by SDK version. Consult the installed package declarations and the edition notes in each chapter.
