# 宿主语言与文案

## 选定语言

从调用者指定的语言、项目的 i18n 或页面语言、已有 `ConfigProvider` 和界面文案识别目标语言，按这个顺序采用第一个明确的值。宿主没有语言设置时，使用请求里的中文或英文作为新示例的语言。这样即使交流使用中文，面向英文用户的宿主项目也可以继续生成英文表单和文案。

设计器、预览和填写页共用宿主的 `ConfigProvider`。`locale` 接收语言对象。含设计器的页面从 `@form-making/designer/locale/zh-CN` 或 `@form-making/designer/locale/en-US` 导入，单独使用渲染器时可以用 `@form-making/ui/locale/` 提供的对象。其他语言可复用宿主已有的 `defineLocale()` 配置，接入相应的文案和回退语言。

[双语示例](../../assets/vue/index.vue)接收 `language` 参数，可直接绑定宿主的语言状态。省略时依次使用页面 `lang`、浏览器语言和简体中文默认值。示例对 `en` 系列使用英文语言包，其余使用简体中文语言包。跟随应用内语言切换时，以响应式 `language` 参数传入宿主语言。

```vue
<OrderFormDemo :language="locale" />
```

## 统一新增内容的语言

- 字段标题、物料分组、默认标签、占位提示、选项文案、属性编辑器标签、动作标题及参数、校验或提示消息、公式名的显示标签与说明，都使用选定语言。
- 多语言宿主可使用 `defineMessages()` 或 `defineFieldLocale()` 与 `useFieldLocale()` 为 SDK 定义提供延迟文案。将这类引用用于字段定义、默认模板、动作定义和公式元数据。`type`、`name`、公式调用名、setter 名、API 名和数据值按公共契约保留。
- 直接构造并保存 Schema 时，使用选定语言的普通字符串。设计器从物料新建实例时会解析模板文案。已有实例的 `meta.label`、`props.placeholder` 等持久化字段随 Schema 保留。[示例语言资源](../../assets/vue/locale.ts) · [示例 Schema](../../assets/vue/form-config.ts)

用目标语言打开设计器，检查物料、属性编辑器、动作和公式的展示。再从物料新建字段并保存，确认 JSON 中的实例文案使用所选语言，填写页可以加载它。
