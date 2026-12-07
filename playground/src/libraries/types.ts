import type { DesignerConfig, IconCatalog } from '@form-making/core'
import type { Component } from 'vue'

/** 每个组件库提供自己的字段配置。 */
export interface PlaygroundLibrary {
  config: DesignerConfig
  icons?: IconCatalog<Component>
  contentClass?: string
}

export interface PlaygroundLibraryRegistration {
  id: string
  label: string
  load: () => Promise<PlaygroundLibrary>
}
