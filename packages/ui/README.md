# @form-making/ui

[简体中文](./README.zh-CN.md) | English

FormMaking develops and maintains this Vue 3 component library. Its visual design follows [shadcn/ui](https://ui.shadcn.com/). The components use Reka UI primitives for interaction and accessibility and Tailwind CSS v4 for styling.

Import components such as Button, Input, and Dialog as needed. Use ConfigProvider to share theme, size, and language settings. Common components can be used directly; primitives let you customize their structure. This library primarily serves FormMaking itself, so its APIs may change as the project evolves.

## Install

```sh
pnpm add @form-making/ui@latest vue@^3.5.0
```

The command uses the `latest` tag. Use a project with Vue single-file component and CSS import support, such as Vue with Vite.

## Quick start

Put this example in `App.vue`, enter some text, and select **Save**:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, ConfigProvider, Input } from '@form-making/ui'
import enUS from '@form-making/ui/locale/en-US'

const text = ref('')
const savedText = ref('')

function save() {
  savedText.value = text.value
}
</script>

<template>
  <ConfigProvider theme="system" size="md" :locale="enUS">
    <label for="example-text">Text</label>
    <Input id="example-text" v-model="text" placeholder="Enter text" />
    <Button @click="save">Save</Button>
    <p>Saved: {{ savedText }}</p>
  </ConfigProvider>
</template>
```

## Integration notes

- Component imports load compiled CSS. You do not need to import styles manually, install Tailwind, or scan package source.
- `theme` accepts `light`, `dark`, or `system`. The example follows the system theme.
- `size` accepts `xs`, `sm`, `md`, or `lg`. A component's own size takes precedence over the provider setting.
- For theme or language configuration alone, use the lightweight `@form-making/ui/provider` entry.
- In an SSR application, configure the framework or bundler to handle CSS from component entries.

## Related packages

- [vue](https://www.npmjs.com/package/vue): Component runtime.
- [reka-ui](https://www.npmjs.com/package/reka-ui): Interaction primitives.
