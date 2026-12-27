# 社区版内置能力 / Community built-ins

先查宿主当前注册，再按用途查表。表中的字段 `type`、动作 `type`、函数名和 setter 名称是代码标识，使用原始拼写。以宿主已安装版本的公共导出为准。

Check the host's registrations first, then use this catalog to find existing capabilities. Keep identifiers exactly as shown and verify the public exports of the installed version.

[内置动作参数与公式签名 / Built-in signatures](./builtin-api.md) · [中文 API](./zh-CN/api/README.md) · [English API](./en/api/README.md)

## Community edition

| 能力 / Capability                  | 社区版范围 / Community availability                                                                                                                                                                                                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 表单打印 / Form printing           | 社区版不支持打印。SDK 保留的打印入口只显示版本提示。 / Form printing is unavailable. The SDK's compatibility entry only displays an edition notice.                                                                                                                                                                                  |
| 表单虚拟渲染 / Form virtualization | 设计器画布和填写页均关闭虚拟渲染，`form.virtualRender` 不会启用它。 / Virtualization is disabled in both the designer canvas and the fill page, regardless of `form.virtualRender`.                                                                                                                                                  |
| 内置物料 / Built-in materials      | 社区版提供标签页、折叠面板、基础子表和卡片子表。自由布局、表单弹窗和弹窗子表不随社区版交付。 / Tabs, accordions, inline and card subforms are included. Free layout, form dialogs and dialog subforms are excluded.                                                                                                                  |
| 表单弹窗动作 / Form dialog actions | 社区构建不提供 `openDialog` 和 `closeDialog` 内置动作。旧版 npm 渲染器可能仍导出这两项，接入社区版时请按本清单的事件动作表选取。 / The Community build omits the `openDialog` and `closeDialog` built-in actions. Older npm builds may export them. Select actions from this catalog's event action list when integrating Community. |

## 字段 / Fields

“字段包”列标明哪些库导出该字段，包括 shadcn、Element Plus（EP）和 Ant Design Vue（Ant）。将同一 `type` 的字段从当前宿主使用的库导入，设计器与渲染器共享同一份定义。表格中的 `全部` 指这三个字段包。

The Library column identifies which packages export each field: shadcn, Element Plus (EP), or Ant Design Vue (Ant). Select one definition per `type` for each form. “全部 / All” covers the three libraries.

| 字段 / Field              | `type`            | 导出 / Export          | 字段包 / Library |
| ------------------------- | ----------------- | ---------------------- | ---------------- |
| 单行输入 / Text input     | `input`           | `inputField`           | 全部 / All       |
| 多行输入 / Textarea       | `textarea`        | `textareaField`        | 全部 / All       |
| 数字输入 / Number input   | `numberInput`     | `numberInputField`     | 全部 / All       |
| 下拉选择 / Select         | `select`          | `selectField`          | 全部 / All       |
| 单选组 / Radio group      | `radioGroup`      | `radioGroupField`      | 全部 / All       |
| 多选组 / Checkbox group   | `checkboxGroup`   | `checkboxGroupField`   | 全部 / All       |
| 复选框 / Checkbox         | `checkbox`        | `checkboxField`        | 全部 / All       |
| 开关 / Switch             | `switch`          | `switchField`          | 全部 / All       |
| 日期 / Date picker        | `datePicker`      | `datePickerField`      | 全部 / All       |
| 日期范围 / Date range     | `dateRangePicker` | `dateRangePickerField` | 全部 / All       |
| 时间 / Time picker        | `timePicker`      | `timePickerField`      | 全部 / All       |
| 级联选择 / Cascader       | `cascader`        | `cascaderField`        | 全部 / All       |
| 树选择 / Tree select      | `treeSelect`      | `treeSelectField`      | 全部 / All       |
| 滑块 / Slider             | `slider`          | `sliderField`          | 全部 / All       |
| 评分 / Rating             | `rate`            | `rateField`            | 全部 / All       |
| 颜色 / Color picker       | `colorPicker`     | `colorPickerField`     | shadcn, EP       |
| 提示 / Alert              | `alert`           | `alertField`           | 全部 / All       |
| 展示文本 / Display text   | `text`            | `textField`            | shadcn           |
| 分页 / Pagination         | `pagination`      | `paginationField`      | 全部 / All       |
| 分割线 / Divider          | `divider`         | `dividerField`         | 全部 / All       |
| 按钮 / Button             | `button`          | `buttonField`          | 全部 / All       |
| 按钮组 / Button group     | `button-group`    | `buttonGroupField`     | shadcn, EP       |
| 分组 / Group              | `group`           | `groupField`           | shadcn           |
| 弹性布局 / Flex layout    | `flex`            | `flexField`            | shadcn           |
| 栅格 / Grid               | `grid`            | `gridField`            | shadcn           |
| 栅格列 / Grid item        | `grid-item`       | `gridItemField`        | shadcn           |
| 标签页 / Tabs             | `tabs`            | `tabsField`            | 全部 / All       |
| 标签页项 / Tab pane       | `tab-pane`        | `tabPaneField`         | 全部 / All       |
| 折叠面板 / Accordion      | `accordion`       | `accordionField`       | 全部 / All       |
| 面板项 / Accordion item   | `accordion-item`  | `accordionItemField`   | 全部 / All       |
| 表格布局 / Table layout   | `table-layout`    | `tableLayoutField`     | shadcn           |
| 表格单元格 / Table cell   | `table-cell`      | `tableCellField`       | shadcn           |
| 卡片布局 / Card layout    | `card-layout`     | `cardLayoutField`      | shadcn           |
| 原生卡片 / Native card    | `card`            | `cardField`            | EP, Ant          |
| 基础子表 / Inline subform | `sub-form-inline` | `inlineSubFormField`   | 全部 / All       |
| 卡片子表 / Card subform   | `sub-form-card`   | `cardSubFormField`     | 全部 / All       |

- 标签页项和折叠面板项只在 `fields` 中注册，物料组只加入 `tabs` 和 `accordion`。Register both child fields in `fields` and add only `tabs` and `accordion` to the palette.
- 栅格列和表格单元格通常只登记在 `fields`，由对应父容器维护。Grid items and table cells usually belong in `fields` only and are managed by their parent definitions.
- 社区示例可在 EP 或 Ant 页面复用 shadcn 的通用布局。复用时只引入需要的布局及子类型，保持宿主自己的输入字段实现。Community applications can reuse shadcn layouts in EP or Ant pages while retaining the host's chosen input implementations.
- 旧版字段包可能缺少 `buttonGroupField` 等导出。请核对已安装的版本，按需升级同批 SDK。Older packages may lack exports such as `buttonGroupField`. Check installed versions and upgrade related packages together.
- 保留类型 / Reserved types · `absolute-layout`, `dialog`, `sub-form-dialog`。

## 事件动作 / Event actions

从 `@form-making/renderer` 导入所需动作，显式传给 `defineConfig({ actions })` 与 `FormRenderer`。如果直接使用 `builtinActions`，先按下表核对所装版本的动作列表。 Import the actions you need from `@form-making/renderer` and pass them to the designer and renderer. If you use `builtinActions`, check the installed version's list against this table.

| 用途 / Purpose                            | 动作 `type` → 导出 / Export                                                                                                              |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 页面导航 / Navigation                     | `navigate` → `navigateAction`, `refreshPage` → `refreshPageAction`, `backPage` → `backPageAction`                                        |
| 消息与确认 / Message and confirmation     | `showMessage` → `showMessageAction`, `confirm` → `confirmAction`                                                                         |
| 赋值和字段状态 / Value and field state    | `setValue` → `setValueAction`, `setHidden` → `setHiddenAction`, `setDisabled` → `setDisabledAction`                                      |
| 表单操作 / Form operations                | `submit` → `submitAction`, `reset` → `resetAction`, `validate` → `validateAction`, `refreshDynamicValues` → `refreshDynamicValuesAction` |
| 数据源和下载 / Data sources and downloads | `request` → `requestAction`, `download` → `downloadAction`                                                                               |
| 剪贴板与脚本 / Clipboard and scripts      | `copy` → `copyAction`, `runScript` → `runScriptAction`                                                                                   |

## 表单方法 / Form methods

| 调用位置 / Entry point                                                              | 方法 / Methods                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FormRendererExpose`、动作中的 `context.form` / renderer instance or action context | `getValue(target)`, `setValue(target, value)`, `setHidden(target, hidden)`, `setDisabled(target, disabled)`, `reset()`, `validate()`, `submit()`, `refreshDynamicValues()`, `requestDataSource(id)` |
| 字段 ID 调用示例 / examples using field IDs                                         | `setValue({ id }, value)`, `setHidden({ id }, hidden)`, `setDisabled({ id }, disabled)`                                                                                                             |
| `FormDesignerExpose` / designer instance                                            | `scrollToSelected(options?)`                                                                                                                                                                        |

参数和返回值见[实例与脚本方法](./zh-CN/api/renderer.md#实例与脚本方法)。 For signatures and return values, see [instance and script methods](./en/api/renderer.md#instance-and-script-methods).

## 公式 / Formula functions

通过 `@form-making/renderer` 的 `builtinExpressionFunctions` 注册内置公式。按需导入示例包括 `sumFunction`、`pluckFunction`、`countIfFunction`。公式名区分固定拼写，多个定义共用同一份 `expressionFunctions` 时必须唯一。

Register built-ins through `builtinExpressionFunctions` from `@form-making/renderer`, or import individual definitions such as `sumFunction`, `pluckFunction`, or `countIfFunction`. Keep names unique within the registered list.

| 类别 / Category   | 函数名 / Names                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| 逻辑 / Logic      | `IF`, `AND`, `OR`, `NOT`, `ISEMPTY`, `COALESCE`                                                        |
| 数学 / Math       | `ROUND`, `CEIL`, `FLOOR`, `ABS`, `MIN`, `MAX`, `SUM`, `AVERAGE`                                        |
| 文本 / Text       | `CONCAT`, `LEN`, `TRIM`, `CONTAINS`, `STARTSWITH`, `ENDSWITH`, `SUBSTRING`, `REPLACE`, `SPLIT`, `JOIN` |
| 日期 / Dates      | `TODAY`, `DATEADD`, `DATEDIFF`, `FORMATDATE`                                                           |
| 数组 / Arrays     | `COUNT`, `COUNTIF`, `SUMIF`, `INCLUDES`, `UNIQUE`, `PLUCK`                                             |
| 转换 / Conversion | `TONUMBER`, `TOSTRING`                                                                                 |

## 属性编辑器 / Setters

在 `design.propsConfig` 或动作的 `parameters` 中可按用途填写字符串 `setter`。专用 setter 依赖相应的设计器上下文，优先复用现成字段的配置。设计器根入口还导出组件，适用于应用中直接使用。

Use the string identifier in `design.propsConfig` or action `parameters` where appropriate. Specialized setters rely on the matching designer context. Reuse the equivalent built-in field configuration for those. The designer's root entry also exports components for direct use.

| `setter` 名称 / Name | 用途 / Purpose                                   | 公共组件 / Public component |
| -------------------- | ------------------------------------------------ | --------------------------- |
| `string`             | 单行字符串 / Single-line text                    | `StringSetter`              |
| `text`               | 可展开文本 / Expandable text                     | `TextSetter`                |
| `number`             | 数值 / Number                                    | `NumberSetter`              |
| `length`             | 带单位的长度 / Length with units                 | `LengthSetter`              |
| `boolean`            | 布尔值 / Boolean                                 | `BooleanSetter`             |
| `enum`               | 固定候选项 / Enumerated choice                   | `EnumSetter`                |
| `treeMultiSelect`    | 树形多选 / Tree multi-select                     | `TreeMultiSelectSetter`     |
| `childList`          | 容器子节点管理 / Container child management      | `ChildListSetter`           |
| `json`               | JSON 对象或数组 / JSON object or array           |                             |
| `object`             | 键值对象 / Key-value object                      |                             |
| `script`             | 脚本编辑 / Script editor                         |                             |
| `icon`               | 宿主图标目录 / Host icon catalog                 |                             |
| `httpDataSource`     | HTTP 数据源配置 / HTTP data source configuration |                             |
| `treeOptions`        | 级联或树选择的层级数据 / Hierarchical options    |                             |
| `summaryColumns`     | 子表摘要列 / Subform summary columns             |                             |
| `propertyCards`      | 多组属性卡片 / Repeated property groups          |                             |
|                      | 通用选项列表 / Options list                      | `OptionsSetter`             |
