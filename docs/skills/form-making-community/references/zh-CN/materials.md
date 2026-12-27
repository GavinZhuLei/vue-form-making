# 新增物料规范

在宿主 Vue 项目中开发字段组件和容器组件。两种物料都通过 `defineField()` 定义，通过 `defineConfig()` 接入设计器。

## 先查内置物料并核对类型

从宿主的 `fields` 和[内置字段清单](../catalog.md)查询可用物料。例如普通数字输入直接用宿主组件库的 `numberInputField`，只需要调整展示或默认值时，可以修改对应的节点配置。某个 `type` 已注册时，继续使用现有定义。

确实需要新增字段时，检查宿主的组合注册、共享 Schema 的其他库配置及已保存节点。新 `type` 使用稳定的项目或组织前缀，并避开内置和保留类型。每份最终注册列表只允许一个定义占用同一 `type`。多个 UI 库可各自提供 `input`，切换库时使用各自独立的注册列表。示例在创建配置时检测重复类型。[示例配置](../../assets/vue/form-config.ts)

## 注册和分组

1. 为物料建一个模块。此示例各用一个 `index.vue` 作为控件入口，在同目录的 `index.ts` 中导出定义。`type` 使用稳定、唯一的业务标识，`title` 用于物料展示，`icon` 可选。
2. 定义 `defaultSchema`，提供 `meta`、`props`、`events`、`validators` 和 `styles`。顶层 `type` 取自字段定义，模板里的子节点声明各自的 `type`。每次添加时，设计器为所有实例节点生成 `id`。普通绑定字段在模板中填写非空 `name` 作为生成绑定名的种子。
3. 把定义添加到 `config.fields`，然后把允许从物料库拖入的 `type` 加到 `palette[].fields`。分组和类型顺序决定展示顺序。专属子类型可只注册到 `config.fields`，由父容器的默认模板或编辑器添加。
4. 向填写页传递同一份 `fields`，让 `FormRenderer` 根据已保存节点的 `type` 找到组件。

[完整注册示例](../../assets/vue/form-config.ts)

## 开发输入字段

[订单编号控件](../../assets/vue/materials/order-reference/index.vue)接受 `modelValue`，通过 `update:modelValue` 发出字符串。控件把 `id`、`aria-describedby`、无效、禁用和只读状态传给实际输入组件。普通输入由设计器和渲染器提供 `FormItem`，控件负责自身输入交互。

[字段定义](../../assets/vue/materials/order-reference/index.ts)声明 `valueType: 'string'`，在 `defaultSchema.props` 中提供可序列化的占位文案、前缀和默认值。业务对象或数组值应使用适合的值类型，并按实际结构提供 `validateValue`。公共禁用状态保存在节点 `state`，由宿主计算并注入控件。可编辑属性和自定义 setter 的完整示例见[扩展属性](./extensions.md#字段属性和-setter)。

## 开发布局容器

[订单分区控件](../../assets/vue/materials/order-panel/index.vue)透传根节点的 `class`、`style`、`id` 等属性，并渲染一次默认插槽。设计器在插槽处提供投放区，填写页在同一位置渲染子字段。[容器定义](../../assets/vue/materials/order-panel/index.ts)使用 `defaultSchema.children: []` 创建可投放的空容器，用 `formItem: false` 自行展示标题，并用 `bindable: false` 关闭设计器中的数据绑定配置。

- `allowedChildren` 限制直接子节点，可以是类型列表，也可以是同步判断函数。订单分区只接收 `order-reference`。子字段可用 `allowedParents` 限制直接父类型，两种限制同时生效。
- 让 `children` 容器保持透明时，在 Schema 节点上省略 `name` 或设置 `bind: false`。订单分区示例省略了 `name`，子字段沿用当前数据作用域，例如 `{ "orderReference": "PO-1001" }`。
- 需要对象作用域时，在字段定义中允许绑定（省略 `bindable` 或设置 `bindable: true`），并在 Schema 节点上设置有效的 `name`（例如 `order`），省略 `bind` 或设置 `bind: true`。这样，公式编辑器提示 `$values.order.orderReference`，提交数据中的对应路径为 `order.orderReference`。
- `items` 是记录数组模板，遵循独立的子表契约。
- 常规容器使用默认投放区。当子字段必须直接参与容器的 CSS 布局时，用 `design.sortableHost` 指向组件根节点或唯一的直接子元素，并在该元素中直接渲染默认插槽。投放、排序和结构校验由 SDK 处理。

## 接入自检

| 现象                 | 检查项                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| 物料库没有显示       | `config.fields` 注册了定义，且 `palette[].fields` 中的字符串与定义的 `type` 一致。                |
| 物料无法投放到容器   | 节点包含 `children`，控件渲染了默认插槽，父子类型同时通过 `allowedChildren` 和 `allowedParents`。 |
| 预览或填写页缺少字段 | 核对保存节点的 `type` 和填写页注册的字段定义，包括容器专属子类型。                                |
| 提交数据层级不符     | 核对容器的绑定配置，以及字段实例实际使用的 `name`。                                               |

将两种物料拖入画布，检查空容器能接收允许的字段且拒绝不匹配的字段。再移动、排序和重新加载一次，核对保存的子节点结构和提交路径。
