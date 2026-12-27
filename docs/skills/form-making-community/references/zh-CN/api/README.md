# 社区版 API 参考

以宿主安装版本的公共入口和 TypeScript 声明为准。本参考按接入任务组织 API，社区构建有能力差异时在对应章节标明。

| 章节 | 可查配置 |
| --- | --- |
| [设计器](./designer.md) | `FormDesigner`、`defineConfig()`、自定义预览、动作配置弹窗、表达式组件、属性编辑上下文 |
| [渲染器](./renderer.md) | `FormRenderer`、组件事件、实例方法、动作上下文方法、字段包共享入口 |
| [字段与 Schema](./fields.md) | `defineField()`、默认模板、控件契约、容器、setter、属性面板和持久化结构 |
| [宿主扩展](./extensions.md) | 动作、公式、数据源、脚本、样式系统、国际化和图标 |
| [内置能力](../../catalog.md) | SDK 自带字段、方法、动作、公式和 setter 的注册标识与导出 |

`defineConfig()` 配置一套设计器能力，`defineField()` 定义一类字段，`FormSchema` 保存一张表单的实例。`FormRenderer` 接收实例 Schema 和宿主提供的能力列表。第一次使用可从[安装和使用](../quickstart.md)开始。

## 公共入口

| 入口 | 内容 |
| --- | --- |
| `@form-making/core` | 配置函数、Schema、扩展类型和值处理工具 |
| `@form-making/designer` | 设计器、设计态编辑组件与公开类型 |
| `@form-making/designer/locale/zh-CN`、`@form-making/designer/locale/en-US` | 包含 UI 文案的设计器语言对象 |
| `@form-making/designer/style.css` | 设计器样式入口，常规 npm 组件接入会自动加载样式 |
| `@form-making/renderer` | 填写组件、动作和公式定义 |
| `@form-making/renderer/shared` | 字段包可复用的事件、值、图标、语言和样式支持 |
| `@form-making/ui`、`@form-making/ui/provider` | `ConfigProvider`、主题与语言工具 |
| `@form-making/shadcn`、`@form-making/element-plus`、`@form-making/ant-design-vue` | 按需导入并注册字段定义，设计器和渲染器共用 |
| `@form-making/designer/browser`、`@form-making/renderer/browser` | npm 包中的浏览器全局脚本和类型。社区仓库的本地 ESM 包不提供这两个入口 |

字段库按[内置字段清单](../../catalog.md)选择。自行开发的字段模块使用 renderer 的 `shared` 入口获得复用能力。
