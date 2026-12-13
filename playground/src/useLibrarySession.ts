import { ref, shallowReactive, shallowRef, toRaw, watch } from 'vue'
import { validateSchema, type FormSchema } from '@form-making/core'
import type { PlaygroundLibrary, PlaygroundLibraryRegistration } from './libraries/types'

export function schemaCacheKey(id: string): string {
  return `form-making:playground:${id}:schema:v1`
}

function emptySchema(): FormSchema {
  return {
    version: '1.0',
    form: { size: 'md', labelAlign: 'left', contentJustify: 'start', contentAlign: 'center' },
    fields: [],
  }
}

function restoreSchema(id: string): FormSchema {
  try {
    const key = schemaCacheKey(id)
    let raw = window.localStorage.getItem(key)
    const legacy = raw === null && id === 'shadcn'
    if (legacy) raw = window.localStorage.getItem('form-making:example-shadcn:schema:v1')
    if (!raw) return emptySchema()

    const result = validateSchema(JSON.parse(raw) as unknown)
    if (result.ok) {
      // 迁移只补充新缓存，原缓存保留；存储失败仍恢复已读出的设计稿。
      if (legacy) saveSchema(id, result.value)

      return result.value
    }
  } catch {
    // 缓存不可读或内容损坏时从空白表单开始。
  }

  return emptySchema()
}

function saveSchema(id: string, schema: FormSchema): void {
  try {
    // Schema 按不可变根对象保存；序列化时逐层解包，避免千字段的响应式代理遍历。
    const snapshot = JSON.stringify(toRaw(schema), (_key, value: unknown) => toRaw(value))

    window.localStorage.setItem(schemaCacheKey(id), snapshot)
  } catch {
    // 隐私模式和空间不足不影响当前页面编辑。
  }
}

interface LibraryState {
  schema: FormSchema
}

interface LibrarySession extends PlaygroundLibrary {
  id: string
  state: LibraryState
}

export function useLibrarySession(registrations: PlaygroundLibraryRegistration[]) {
  const sessions = new Map<string, LibrarySession>()
  const pendingSessions = new Map<string, Promise<LibrarySession>>()
  const active = shallowRef<LibrarySession>()
  const loading = ref(false)
  const error = ref('')
  const requestedId = ref(registrations[0]?.id ?? '')
  let request = 0

  // 设计器操作会替换 Schema 根对象，无需深度遍历千字段样本。
  watch(
    () => active.value?.state.schema,
    (schema) => {
      if (schema && active.value) saveSchema(active.value.id, schema)
    },
    { flush: 'sync' },
  )

  async function selectLibrary(id: string): Promise<boolean> {
    if (loading.value && requestedId.value === id) return false

    // 浏览器前进或后退可以打断加载，只让最新请求更新当前会话。
    const currentRequest = ++request

    requestedId.value = id
    loading.value = false
    error.value = ''
    if (active.value?.id === id) return true

    const registration = registrations.find((item) => item.id === id)
    if (!registration) {
      error.value = '找不到所选 UI 库'

      return false
    }

    const cached = sessions.get(id)
    if (cached) {
      active.value = cached

      return true
    }

    loading.value = true
    try {
      let pending = pendingSessions.get(id)
      if (!pending) {
        pending = registration
          .load()
          .then((library) => {
            const session: LibrarySession = {
              ...library,
              id,
              // 缓存由当前会话统一管理，避免设计器再读写一遍。
              config: { ...library.config, schemaCache: { enabled: false } },
              state: shallowReactive<LibraryState>({
                schema: restoreSchema(id),
              }),
            }

            sessions.set(id, session)

            return session
          })
          .finally(() => pendingSessions.delete(id))
        pendingSessions.set(id, pending)
      }

      const session = await pending
      if (currentRequest !== request) return false

      active.value = session

      return true
    } catch {
      if (currentRequest === request) error.value = `${registration.label} 加载失败，请重试`

      return false
    } finally {
      if (currentRequest === request) loading.value = false
    }
  }

  return {
    active,
    loading,
    error,
    requestedId,
    selectLibrary,
  }
}
