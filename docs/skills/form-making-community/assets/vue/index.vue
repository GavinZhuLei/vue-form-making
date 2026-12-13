<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  validateFieldChildren,
  validateSchema,
  type FieldNode,
  type FormSchema,
} from '@form-making/core'
import { FormDesigner } from '@form-making/designer'
import { FormRenderer, type FormRendererExpose } from '@form-making/renderer'
import { Button, ConfigProvider } from '@form-making/ui'
import { createDemoSchema, createDesignerConfig } from './form-config'
import { demoLocales, demoMessages, resolveDemoLanguage } from './locale'

defineOptions({ name: 'OrderFormDemo' })
const props = defineProps<{ language?: string }>()

const language = computed(() => resolveDemoLanguage(props.language))
const messages = computed(() => demoMessages[language.value].page)
const designerConfig = createDesignerConfig(language.value)
const registeredFieldTypes = new Set(designerConfig.fields.map(({ type }) => type))
const schema = ref<FormSchema>(createDemoSchema(language.value))
const mode = ref<'design' | 'fill'>('design')
const savedSchema = ref('')
const schemaError = ref<
  'invalidJson' | 'invalidSchema' | 'unregisteredFieldType' | 'invalidFieldStructure'
>()
const values = ref<Record<string, unknown>>({})
const renderer = ref<FormRendererExpose | null>(null)
const submitted = ref('')

function saveSchema() {
  savedSchema.value = JSON.stringify(schema.value, null, 2)
  schemaError.value = undefined
}

function hasUnregisteredField(nodes: readonly FieldNode[]): boolean {
  return nodes.some(
    (node) =>
      !registeredFieldTypes.has(node.type) ||
      hasUnregisteredField(node.children ?? node.items ?? []),
  )
}

function loadSchema() {
  let input: unknown
  try {
    input = JSON.parse(savedSchema.value)
  } catch {
    schemaError.value = 'invalidJson'
    return
  }

  const result = validateSchema(input)
  if (!result.ok) {
    schemaError.value = 'invalidSchema'
    return
  }

  if (hasUnregisteredField(result.value.fields)) {
    schemaError.value = 'unregisteredFieldType'
    return
  }

  if (validateFieldChildren(result.value.fields, designerConfig.fields).length > 0) {
    schemaError.value = 'invalidFieldStructure'
    return
  }

  schema.value = result.value
  values.value = {}
  submitted.value = ''
  schemaError.value = undefined
}
</script>

<template>
  <ConfigProvider :locale="demoLocales[language]">
    <div class="demo-toolbar">
      <Button :aria-pressed="mode === 'design'" @click="mode = 'design'">{{
        messages.design
      }}</Button>
      <Button :aria-pressed="mode === 'fill'" @click="mode = 'fill'">{{ messages.fill }}</Button>
      <Button @click="saveSchema">{{ messages.save }}</Button>
      <Button @click="loadSchema">{{ messages.load }}</Button>
    </div>

    <label for="order-schema-json">{{ messages.schema }}</label>
    <textarea id="order-schema-json" v-model="savedSchema" rows="4" />
    <p v-if="schemaError" role="alert">{{ messages[schemaError] }}</p>

    <div v-if="mode === 'design'" class="demo-designer">
      <FormDesigner v-model:schema="schema" :config="designerConfig" />
    </div>
    <div v-else class="demo-fill">
      <FormRenderer
        ref="renderer"
        v-model="values"
        :schema="schema"
        :fields="designerConfig.fields"
        :actions="designerConfig.actions"
        :expression-functions="designerConfig.expressionFunctions"
        @submit="
          (data, outcome) => (submitted = outcome.valid ? JSON.stringify(data, null, 2) : '')
        "
      />
      <Button @click="renderer?.submit()">{{ messages.submit }}</Button>
      <pre v-if="submitted" role="status">{{ submitted }}</pre>
    </div>
  </ConfigProvider>
</template>

<style scoped>
.demo-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

textarea {
  display: block;
  width: 100%;
  margin-block: 0.25rem 0.75rem;
}

.demo-designer {
  height: 75dvh;
  min-height: 32rem;
}

.demo-fill {
  max-width: 40rem;
}
</style>
