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

## Install from npm

For a fill-only page in a Vue 3.5+ app, install the renderer and one field library.

```bash
pnpm add @form-making/renderer @form-making/shadcn
```

For the designer and fill-page examples below, install all four direct imports.

```bash
pnpm add @form-making/core @form-making/designer @form-making/renderer @form-making/shadcn
```

The default tag is `latest`. Community releases promote newer beta builds to `latest`. For reproducible installs, pin each package to its version from the same release.

## Supported UI libraries

| UI library     | Integration                                                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| shadcn | `@form-making/shadcn` · [Playground configuration](./playground/src/libraries/shadcn/config.ts) |
| Element Plus   | `@form-making/element-plus` · [Playground configuration](./playground/src/libraries/element-plus/index.ts) |
| Ant Design Vue | `@form-making/ant-design-vue` · [Playground configuration](./playground/src/libraries/ant-design-vue/index.ts) |

The Element Plus and Ant Design Vue Playground configurations also import groups, grids, and other layouts from `@form-making/shadcn`. Install it too if you reuse those layouts.

Support for more UI libraries is planned. Wrap your existing Vue controls as custom fields, or [open an issue](https://github.com/GavinZhulei/vue-form-making/issues) with the library, the controls you need, and your use case.

## Features

- **Visual design** - Drag and drop fields, edit their properties, and preview the form. Undo and redo edits or import and export the schema.

- **Field library** - Use built-in fields or register Vue components from your application as fields.

- **Responsive layouts** - Build forms that adapt to different screen sizes.

- **Mobile support** - Assign a mobile component to the same field to adapt its interaction to the device.

- **Layout containers** - Organize complex forms with grids, cards, tabs, accordions, and table layouts.

- **Property extensions** - Add configurable properties and property editors to fields.

- **Data sources** - Connect backend data to forms, for example to populate a dropdown.

- **Event configuration** - Configure actions in the event panel to set values, fetch data, or submit a form.

- **Expressions** - Use built-in functions for calculations, conditions, and dynamic values, or register your own functions.

## Quick start with Vue

To run the Playground or edit field source, use these commands at the community repository root. The Playground uses four local ESM core packages and three field libraries from source under `packages/`.

```sh
pnpm install
pnpm dev
```

In your own Vue app, install the designer and fill-page dependencies above. Register the field definitions shared by the designer and the business page in `src/form-fields.ts`.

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

Pass the saved schema to `FormPage` and import the same `fields` array from `src/form-fields.ts` in the page. `FormRenderer` looks up definitions by field `type` in the schema. Fields with missing definitions cannot render correctly. Add new field definitions, including custom fields, to the shared list.

```vue
<!-- src/FormPage.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import type { FormSchema } from '@form-making/core'
import { FormRenderer, type FormRendererExpose, type ValidateOutcome } from '@form-making/renderer'
import { fields } from './form-fields'

defineProps<{ schema: FormSchema }>()

const emit = defineEmits<{
  submit: [data: Record<string, unknown>]
  'validate-failed': [outcome: ValidateOutcome]
}>()
const renderer = ref<FormRendererExpose | null>(null)
const values = ref<Record<string, unknown>>({})
</script>

<template>
  <FormRenderer
    ref="renderer"
    v-model="values"
    :schema="schema"
    :fields="fields"
    @submit="(data) => emit('submit', data)"
    @validate-failed="(outcome) => emit('validate-failed', outcome)"
  />
  <button type="button" @click="renderer?.submit()">Submit</button>
</template>
```

`submit()` validates the entire form. Save the payload in `@submit` and read errors in `@validate-failed`. For a submit button configured in the designer, register the same action list containing `submitAction` in both the designer and the renderer.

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
