<h1 align="center">
  <img src="./docs/assets/readme-logo.svg" alt="" width="48" height="42" align="absmiddle" />
  FormMaking
</h1>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a> | English
</p>

FormMaking is a visual form designer for Vue 3 and TypeScript. Drag and drop fields to build forms, preview them, and render them in your application.

**[Try it online](https://gavinzhulei.github.io/vue-form-making)**

The project uses a pnpm monorepo with separate packages for the designer, renderer, and each UI library's fields. The designer and renderer share field definitions. You can extend fields, containers, property editors, actions, and styles.

## Supported UI libraries

| UI library     | Integration                                                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| shadcn         | Use the `@form-making/shadcn` npm package or the `FormMakingShadcn` browser global. See the quick start below.                               |
| Element Plus   | Use the field package from the community repository. See the [Playground configuration](./playground/src/libraries/element-plus/index.ts).   |
| Ant Design Vue | Use the field package from the community repository. See the [Playground configuration](./playground/src/libraries/ant-design-vue/index.ts). |

Support for more UI libraries is planned. Wrap your existing Vue controls as custom fields, or [open an issue](https://github.com/GavinZhulei/vue-form-making/issues) with the library, the controls you need, and your use case.

## Features

- **Visual design** - Drag and drop fields, edit their properties, and preview the form. Undo and redo edits or import and export the schema.

- **Field library** - Use built-in fields or register Vue components from your application as fields.

- **Responsive layouts** - Build forms that adapt to different screen sizes.

- **Mobile support** - Assign a mobile component to the same field to adapt its interaction to the device.

- **Layout containers** - Organize complex forms with grids, tabs, and table layouts.

- **Property extensions** - Add configurable properties and property editors to fields.

- **Data sources** - Connect backend data to forms, for example to populate a dropdown.

- **Event configuration** - Configure actions in the event panel to set values, fetch data, or submit a form.

- **Expressions** - Use built-in functions for calculations, conditions, and dynamic values, or register your own functions.

## Quick start with Vue

Use pnpm to install the latest community SDK in a project running Vue 3.5 or a later Vue 3 release. The SDK uses APIs introduced in Vue 3.5 and supports `^3.5.0`. This example uses Vite. Components load their styles automatically without additional Tailwind CSS configuration.

```sh
pnpm add @form-making/core @form-making/designer @form-making/shadcn
```

Register the field definitions shared by the designer and the business page in `src/form-fields.ts`.

```ts
import {
  flexField,
  groupField,
  inputField,
  selectField,
  switchField,
  textareaField,
} from '@form-making/shadcn'

export const containerFields = [groupField, flexField]
export const basicFields = [inputField, textareaField, selectField, switchField]
export const fields = [...containerFields, ...basicFields]
```

Put the following code in `src/App.vue`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { defineConfig, type FormSchema } from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import { basicFields, containerFields, fields } from './form-fields'
// Install @form-making/renderer to import built-in actions and expression functions as needed.
// import { showMessageAction, builtinExpressionFunctions } from '@form-making/renderer'

// The designer syncs changes through v-model:schema. Use JSON.stringify(schema.value) to save the schema.
const schema = ref<FormSchema>({ version: '1.0', form: {}, fields: [] })

const config = defineConfig({
  fields,
  // The palette lists groups and field types in the order defined here.
  palette: [
    {
      key: 'container',
      title: 'Layout fields',
      fields: containerFields.map((field) => field.type),
    },
    { key: 'basic', title: 'Basic fields', fields: basicFields.map((field) => field.type) },
  ],
  // actions: [showMessageAction],
  // expressionFunctions: builtinExpressionFunctions,
  // Disable localStorage caching so the designer uses the supplied schema after a reload.
  schemaCache: { enabled: false },
})
</script>

<template>
  <!-- Give the designer container an explicit height. -->
  <div style="height: 100dvh">
    <FormDesigner v-model:schema="schema" :config="config" />
  </div>
</template>
```

### Render a fillable form

```sh
pnpm add @form-making/renderer
```

Pass the saved schema to `FormPage` and import the same `fields` array from `src/form-fields.ts` in the page. `FormRenderer` looks up definitions by field `type` in the schema. Fields with missing definitions cannot render correctly. Add new field definitions, including custom fields, to the shared list.

```vue
<!-- src/FormPage.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import type { FormSchema } from '@form-making/core'
import { FormRenderer, type FormRendererExpose } from '@form-making/renderer'
import { fields } from './form-fields'

defineProps<{ schema: FormSchema }>()

const emit = defineEmits<{ submit: [data: Record<string, unknown>] }>()
const renderer = ref<FormRendererExpose | null>(null)
const values = ref<Record<string, unknown>>({})
</script>

<template>
  <FormRenderer
    ref="renderer"
    v-model="values"
    :schema="schema"
    :fields="fields"
    @submit="(data, outcome) => outcome.valid && emit('submit', data)"
  />
  <button type="button" @click="renderer?.submit()">Submit</button>
</template>
```

## Use in plain HTML

Save the following as `designer.html` and open it in a browser. The page loads Vue `^3.5.0` and the latest SDK from a CDN without npm installation or a build step. Load Vue first, followed by the renderer, field package, and designer. The SDK injects its styles automatically.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>FormMaking Form Designer</title>
  </head>
  <body style="margin: 0">
    <div id="app"></div>

    <script src="https://cdn.jsdelivr.net/npm/vue@^3.5.0/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@form-making/renderer@latest/dist/browser/renderer.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@form-making/shadcn@latest/dist/browser/shadcn.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@form-making/designer@latest/dist/browser/designer.global.prod.js"></script>
    <script>
      const { createApp, h, ref } = Vue
      const { flexField, groupField, inputField, selectField, switchField, textareaField } =
        FormMakingShadcn
      const { FormDesigner, defineConfig } = FormMakingDesigner
      // const { showMessageAction, builtinExpressionFunctions } = FormMakingRenderer

      // Pick the fields you need from FormMakingShadcn and add them to the matching palette groups.
      const containerFields = [groupField, flexField]
      const basicFields = [inputField, textareaField, selectField, switchField]

      const config = defineConfig({
        fields: [...containerFields, ...basicFields],
        palette: [
          {
            key: 'container',
            title: 'Layout fields',
            fields: containerFields.map((field) => field.type),
          },
          { key: 'basic', title: 'Basic fields', fields: basicFields.map((field) => field.type) },
        ],
        // actions: [showMessageAction],
        // expressionFunctions: builtinExpressionFunctions,
        schemaCache: { enabled: false },
      })

      createApp({
        setup() {
          const schema = ref({ version: '1.0', form: {}, fields: [] })

          return () =>
            h('div', { style: 'height: 100dvh' }, [
              h(FormDesigner, {
                schema: schema.value,
                config,
                'onUpdate:schema': (value) => {
                  // Use JSON.stringify(value) to save the updated schema.
                  schema.value = value
                },
              }),
            ])
        },
      }).mount('#app')
    </script>
  </body>
</html>
```

## API reference

See the [Community API documentation](./docs/api/README.md) for the designer, renderer, field configuration, and extension APIs.

## Install the skill

Use [`form-making-community`](./docs/skills/form-making-community/SKILL.md) in Codex or Claude Code to add the designer and renderer to your Vue project or extend its materials, actions, and formulas.

In Codex, send this installation request.

```text
$skill-installer Install https://github.com/GavinZhulei/vue-form-making/tree/v4/docs/skills/form-making-community
```

To install the skill per project, download or clone the [community repository's `v4` branch](https://github.com/GavinZhulei/vue-form-making/tree/v4). Run the pair of commands for your tool from your project root. Replace `/path/to/vue-form-making` with the local path to the community repository.

```sh
# Codex
mkdir -p .agents/skills
cp -R "/path/to/vue-form-making/docs/skills/form-making-community" .agents/skills/

# Claude Code
mkdir -p .claude/skills
cp -R "/path/to/vue-form-making/docs/skills/form-making-community" .claude/skills/
```

To update an existing installation, replace the entire skill folder. In your project, invoke `$form-making-community` in Codex or `/form-making-community` in Claude Code. If the skill does not appear, start a new session in that project.

## License

The community edition uses [Apache-2.0](./LICENSE), which permits commercial use under its terms. For full-edition features or commercial services, see the [commercial license agreement](https://form.making.link/license/#/en-US/).
