# 字段、Setter 与 Schema API

[API 索引](../README.zh-CN.md) · [新增物料示例](../../skills/form-making-community/references/zh-CN/materials.md) · [设计器配置](./designer.md#defineconfig)

## `defineField()`

从 `@form-making/core` 导入。`defineField<Props, Comp, Events, Styles, ContainerStyles>(definition)` 返回同形状的 `FieldDefinition` 并保留泛型提示。`type`、`title`、`component` 和 `defaultSchema` 必填。先查[内置能力](../catalog.md)和宿主注册表，确保每份 `fields` 中的 `type` 唯一。

| 字段定义成员                         | 类型和行为                                                                                                                                                                                               |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`、`title`                      | `string`。`type` 用于匹配 Schema；`title` 用于展示，支持延迟文案。                                                                                                                                       |
| `component`                          | 字段的基础 Vue 控件，省略移动端或画布分支时复用。                                                                                                                                                        |
| `defaultSchema`                      | 生成实例的无 ID 模板。外层 `type` 取自字段定义，详细规则见下文。                                                                                                                                         |
| `valueType`                          | `'string' \| 'boolean' \| 'number' \| 'object'`，或 `(node) => FieldValueType`。默认 `string`，复杂对象和数组用 `object`。                                                                               |
| `validateValue(value, node)`         | 可选同步布尔检查，验证实际值的形状。                                                                                                                                                                     |
| `validateStructure(node)`            | 可选同步结构检查，返回 `string[]`，空数组表示通过。                                                                                                                                                      |
| `icon`                               | `FieldIcon`，取 `{ kind: 'component', component, props? }` 或 `{ kind: 'image', src, alt? }`。                                                                                                           |
| `canvasComponent`、`mobileComponent` | `canvasComponent` 用于电脑画布。若 `mobileComponent` 已配置，移动画布与移动填写均使用它；否则沿用电脑控件和电脑属性。                                                                                    |
| `propScopes`                         | `FieldPropScopes<Props>`，按控件属性指定 `FieldPropScope`（`shared`、`pc`、`mobile`），默认 `shared`。设备属性共用同一份 `props` 数据。                                                                  |
| `bindable`、`formItem`               | 均默认 `true`。分别控制设计器是否允许设置绑定、以及宿主是否包裹 `FormItem`。                                                                                                                             |
| `events`                             | `{ [key]: { label, componentEvent } }`，定义可配置事件及它对应的控件 Vue 事件名。实例动作保存于 `node.events`。                                                                                          |
| `design`                             | 可选 `FieldDesign`，配置属性区、校验、样式、操作和分区。                                                                                                                                                 |
| `allowedParents`、`allowedChildren`  | 约束直接父子关系，两边须同时满足。省略或空数组表示不限。`allowedChildren` 也可为 `(child: FieldChildCandidate) => boolean`。                                                                             |
| `sortableHost`                       | `#id` 或 `.class`，用于让容器本身或其直接子元素承接默认插槽投放。省略时用框架生成的投放区。                                                                                                              |
| `dragPreview`                        | `{ enter?, leave? }`，跨容器拖入或拖出时可选择 `preserve` 或 `placeholder`；默认保留外观。                                                                                                               |
| `resolveLayout(context)`             | 返回 `FieldNodeLayout`（`{ class?, style? }`）或 `undefined`。`FieldNodeLayoutContext` 提供 `node`、`parent?`、`index`、`parentWidth?`、`device?`、`surface?`。                                          |
| `actionArea`                         | 为容器提供操作按钮。`ActionAreaDefinition` 要求 `button`，可设置 `createBy`、`defaultProps`、`propsConfig` 和 `group(props)`。`ActionButtonDefinition` 提供 `component`、`defaultProps`、`propsConfig`。 |

控件用 `modelValue` 和 `update:modelValue` 交互，向实际输入透传 `id`、`aria-describedby`、禁用、只读与校验状态。宿主负责 `FormItem`。组件定义可用普通常量、`markRaw()` 或 `shallowRef()` 管理。`FieldDevice` 为 `pc` 或 `mobile`。`resolveFieldControlProps(node, { definition?, device? })` 构造控件属性，过滤初始化值、公共禁用、数据源元数据及不适用的设备属性。`resolveFieldPresentation(definition, device)` 返回组件和有效设备，`isFieldPropApplicable(name, definition, device)` 判定单项属性。

### 共享类型与版本限制

- `surface: 'dialog'` 和 `childrenLayout: 'absolute'` 属于共享的自定义字段契约。社区字段包没有对应的内置物料。
- SDK 保留 `virtualization`、`FieldChildrenVirtualization` 和 `FieldVirtualizationContext` 供共享字段定义使用。社区版画布和填写页始终完整渲染字段。
- `printComponent` 和 `FieldPrintProps`（`{ value, fieldProps, options }`）保留在共享类型中。社区版不支持打印，也不会挂载 `printComponent`。

完整限制见[社区版内置能力清单](../catalog.md#community-edition)。

## 默认模板与实例

`defaultSchema` 要求 `meta`、`props`、`events`、`validators`、`styles`，空配置写 `{}` 或 `[]`。可用 `name` 作为生成绑定名的种子。嵌套 `children` / `items` 使用无 ID 的 `FieldNodeTemplate`，其子节点声明自己的 `type`。设计器从模板创建节点并为每个实例和操作按钮生成 ID。Schema 直接由应用构造时可用 `createFieldId()`，保留已保存的稳定 ID。

| 持久化类型          | 成员                                                                                                                                                                                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FormSchema`        | 必填 `version: string`、`form: FormConfig`、`fields: FieldNode[]`。可加 `dataSources`、`styleSheet`。当前示例用 `version: '1.0'`。                                                                                                                               |
| `FormConfig`        | `events`、`labelAlign`、`labelWidth`、`contentJustify`、`contentAlign`、`size`、`styles`、`css`、`styleClass`、`virtualRender`，以及用于旧数据的 `width`、`padding`。新配置使用 `styles.width`、`styles.padding`。`virtualRender` 在当前社区构建关闭。           |
| `FieldNode`         | 必填 `id`、`type`；可选 `name`、`bind`、`submit`、`state`、`dynamicValue`、`meta`、`props`、`events`、`validators`、`children`、`items`、`actionChildren`、`position`、`styles`、`css`、`styleClass`、`containerStyles`、`containerCss`、`containerStyleClass`。 |
| `FieldMeta`         | `label`、`hideLabel`、`description`、`helpText`、`labelAlign`、`contentJustify`、`contentAlign`、`labelWidth`、`size`、`customForm`。`customForm` 开启时使用字段级布局覆盖。                                                                                     |
| `FieldState`        | `hidden`、`disabled` 可为布尔值或 `{ enabled, mode: 'static' \| 'expression', expression }`。默认可见、可编辑。                                                                                                                                                  |
| `FieldDynamicValue` | `{ enabled: boolean, expression: string }`。初始化与依赖变化时计算，支持后续人工或动作赋值。                                                                                                                                                                     |
| `FieldPosition`     | 绝对定位数据。`width` 为必填正数，可传 `height`、`offsetX`、`offsetY`、`anchor`、`zIndex`、`locked`。`FieldPositionAnchor` 为 `top-left`、`top-center`、`top-right`、`center-left`、`center`、`center-right`、`bottom-left`、`bottom-center`、`bottom-right`。   |
| `ActionButton`      | `{ id, props?, actions? }`，存在于 `actionChildren`，由已声明 `actionArea` 的字段解释。                                                                                                                                                                          |
| `FormStyleSheet`    | `{ classes: FormStyleClass[] }`，同一张样式表内的 `className` 必须唯一。                                                                                                                                                                                         |
| `FormStyleClass`    | `{ className: string, cssText: string }`。CSS 内用 `&` 表示当前类。                                                                                                                                                                                              |

`FormLabelAlign` 为 `left`、`right`、`top`，`FormContentJustify` 为 `start`、`end`，`FormContentAlign` 为 `top`、`center`、`bottom`，`FormSize` 为 `sm`、`md`、`lg`。`FormLabelWidth` 接收 `number | string`，数字按 px。`props.defaultValue` 只用于初始值，公共禁用由 `state.disabled` 控制。`bind` 默认由有效 `name` 决定，`submit` 默认 `true`。对象容器 `children` 可保持透明或通过绑定名建立对象作用域，`items` 建立记录数组模板并要求有效绑定名。

`validateSchema(input: unknown): ValidateResult` 返回 `{ ok: true, value }` 或 `{ ok: false, errors: SchemaIssue[] }`。需要抛错的宿主可构造 `SchemaValidationError(errors)`，通过 `.issues` 读取明细。`validateFieldChildren(nodes, definitions): string[]` 按已注册定义单独校验父子关系、操作区配置和字段结构约束。要在导入时拒绝未注册的字段类型，另行核对根节点以及 `children` 和 `items` 中的节点类型。[示例加载流程](../../skills/form-making-community/assets/vue/index.vue)

## 校验规则

`ValidatorRule` 所有分支都允许可选 `message`。

| `kind`                                 | 参数                                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------------------- |
| `required`                             | 可选 `condition`，同 `FieldState` 的条件对象，省略时静态必填。                           |
| `min`、`max`、`minLength`、`maxLength` | `value: number`。                                                                        |
| `minItems`、`maxItems`                 | `value` 为非负整数。                                                                     |
| `pattern`                              | `regex: string`，`flags?: string`。                                                      |
| `custom`                               | `expr: string`，由宿主 `ScriptRuntime` 执行。可返回 `true`、无返回值或返回非空错误文案。 |

`BuiltinValidatorKind` 排除 `custom`。`VALIDATOR_KIND_ORDER` 是规则的稳定顺序，`normalizeValidators()` 按规则种类返回稳定排序的新数组，`hasRequiredValidator()` 检查是否配置必填规则。Core 的 `createInitialFormValues(schema, model?)` 初始化缺失值，`createSubmitPayload(schema, model)` 按 `bind`、`submit` 和容器作用域构建提交数据。

## 属性面板配置

`design` 的 `metaConfig`、`propsConfig`、`validatorsConfig`、`stylesConfig`、`containerStylesConfig` 各自编辑对应 Schema 域。`containerStylesConfig: false` 隐藏独立容器样式面板。`ValidatorsConfig` 将规则名映射为布尔开关或 `ValidatorDesignItem`（`label`、`description`、`visible`、`defaultRule`）。

`PanelConfig<T>` 的 key 对应域中的属性。每个 `PanelConfigEntry` 控制一行配置。

- `label`、`labelAlign: 'left' | 'right' | 'top'`、`description`、`section`、`order` 控制展示和排序。
- `setter` 的 `SetterComponent` 接受内置标识或 Vue 组件。`setterProps: PanelSetterProps` 按键提供值或接收上下文的函数，静态值用 `PanelSetterPropStaticValue` 表示。
- `visible`、`disabled` 支持布尔值和 `PanelConfigResolver`。`normalize(context)` 的结果写回属性。`PanelConfigContext` 含 `device?`、`field`、`domain`、`name`、`value`、`addedField?`。`PanelConfigResolvable<T>` 表示直接值或 resolver，`PanelSetterPropValue` 为 setter 参数的对应形状。
- `StylePanelConfig` / `StylePanelConfigEntry` 额外支持 `group`、`editor`、`defaultVisible`。样式配置合并见[宿主样式](./extensions.md#样式)。

`FieldDesign.userSections` 是 `PropSection[]`，每项有 `key`、`title`、可选 `icon`、`type`（`collapsible` 或 `display`）、`placement`、`order`、`defaultCollapsed`。`SectionPlacement` 默认放在 `after-meta`，也可使用 `before-` 或 `after-` 加上内置锚点。六个 `BuiltinSectionAnchorKey` 为 `meta`、`props`、`events`、`validators`、`styles`、`containerStyles`。`BuiltinSectionKey` 还包括 `opts`，`PanelSectionKey` 允许自定义区，`PanelConfigDomain` 表示可用通用面板配置的域。`defineFieldDesign<Props>()(sections, config)` 可从区块字面量推导 `section`。

`uniqueProps` 检查同级字符串属性的唯一性；`nodeActions` 控制普通的 `move`、`copy`、`remove`；`removeConfirmCount(node)` 返回需要删除确认的后代数量；`childMetaDefaults` 在新增或跨容器移入直接子字段时应用。

## Setter

值编辑通过 `modelValue` 和 `update:modelValue`；用 `focus` 和 `blur` 接入编辑历史。选择时对照[内置标识](../catalog.md)。下表列出 `@form-making/designer` 的公共组件，动作参数可以复用相同 setter 契约（部分专用 setter 需要设计器上下文）。自定义组件从 `design.propsConfig` 或动作 `parameters` 引用。

| 组件                    | 可配置项                                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `StringSetter`          | 字符串、`trim`、`allowEmpty`、`disabled`、`size`。                                                                                     |
| `TextSetter`            | 可展开文本、`placeholder`、`editing`、`autofocus`、`disabled`、`size`。                                                                |
| `NumberSetter`          | `min`、`max`、`integer`、`controls`、`step`、`inlineStart`、`inlineEnd`、`restoreDefaultOnEmpty`、`defaultValue`、`disabled`、`size`。 |
| `LengthSetter`          | `id`、`min`、`integer`、`units`（默认 `px`、`%`、`auto`）、`disabled`、`size`。                                                        |
| `BooleanSetter`         | `defaultValue`、`disabled`、`size`。回退值用于展示。                                                                                   |
| `OptionsSetter`         | 选项数组项目可含 `label`、`value`、`description`、`disabled`。支持 `showDescription`、`dataSourceOnly`、`showChildren`、`size`。       |
| `EnumSetter`            | `options`、`defaultValue`、`mode`（`select`、`button`、`segmented`）、`placeholder`、`size`。                                          |
| `TreeMultiSelectSetter` | `options`、`placeholder`、`size`。                                                                                                     |
| `ChildListSetter`       | `childType`、`createProps`、`properties`、`minCount`、`maxCount`、`sortable`、`disabled`、`size`、`defaultItem`。宿主管理直接子节点。  |

## 容器扩展上下文

普通 `children` 容器渲染默认插槽。需要自定义记录 UI 时，通过 Vue 注入 core 的 `FIELD_CONTAINER_CONTEXT_KEY` 读取 `FieldContainerContext`。`surface` 区分 `design` 和 `runtime`，`device`、`node`、`fields`、`disabled`、`generation`、`records`、`activeDraft`、`canAdd`、`canRemove` 和 `getChildState(fieldId)` 描述当前容器。`FieldContainerRecord` 为 `{ key, value }`。记录 API 包括 `add()`、`copy(key)`、`remove(key)`、`move(key, index)`、`beginDraft(key?)`、`saveDraft(key)`、`cancelDraft(key)`、`errorCount(key)`。

`FieldContainerSlotProps` 支持 `recordKey`、`fieldId`、`hosted`、`cell` 和设计态 `itemComponent`。`FieldContainerDesignContext` 提供 `selectedNodeId`、`select(id, options?)`、`apply(patch)`、`beginEdit()`、`preview(patch)`、`commit()`、`cancel()`、`remove()`、可选 `registerToolbarAction()`。`FieldContainerPatch` 原子更新 `props` / `children`。`collectContainerSummaryFields(nodes, prefix?)` 收集透明或对象容器下的 `{ path, field }`，不进入数组作用域；`ContainerSummaryColumn` 为 `{ path, title? }`。
