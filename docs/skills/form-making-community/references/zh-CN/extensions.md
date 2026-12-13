# 扩展属性、事件动作和公式

本章使用[订单表单示例](../../assets/vue/)中的字段、动作与函数。遇到常见需求时，可先查[内置能力清单](../catalog.md)，直接复用相应的 setter、表单方法、动作或公式。新增面板和编辑器文案时，沿用[宿主语言](./localization.md)。

## 字段属性和 Setter

在 [订单编号定义](../../assets/vue/materials/order-reference/index.ts)中，`placeholder` 和 `prefix` 都有控件 prop 和默认值。通过 `design.propsConfig` 将它们加到属性面板。`placeholder` 使用内置的 `'text'` setter，`prefix` 使用 [ReferencePrefixSetter.vue](../../assets/vue/materials/order-reference/ReferencePrefixSetter.vue)。

- Setter 从 `modelValue` 读取当前属性，通过 `update:modelValue` 交回新值。选项等编辑器配置通过 `setterProps` 传入，属性值保存到该节点的 `props`。订单编号示例只用前缀改变占位文案，填写值保持为用户输入的字符串。
- 前缀选择器在写入新值前发出 `focus`，写入后发出 `blur`，让设计器把一次下拉选择记为一步撤销。
- 按配置归属选择 Schema 域。控件参数放 `props`，字段展示信息放 `meta`，隐藏和禁用放 `state`，校验放 `validators`。面板分区和顺序通过 `section`、`order` 管理。
- 在简体中文设计器中选中预置的 **订单编号**，在属性中将 **订单编号前缀** 改为 `WEB-`，再打开填写页。输入框的占位文案应变成 `WEB- 请输入订单编号`。

## 事件和动作

字段定义的 `events` 声明设计器里可选的事件及其 `componentEvent`。控件发出的 Vue 事件名要与 `componentEvent` 一致。字段实例的 `events` 保存已配置的动作，表单级事件保存到 `form.events`。示例复用内置按钮的 `click` 事件。

[自定义动作](../../assets/vue/extensions.ts)通过 `defineAction()` 声明稳定的 `type`、标题、默认参数、参数编辑器和 `execute()`。参数持久化为普通 JSON。`execute()` 调用 `context.form.setValue(['orderReference'], params.value)`，将值写入预置的订单编号。动作面板中的 `value` 只设置写入的值。

要改为填写新拖入的顶层字段，查看该字段实例的 `name`，再替换 `extensions.ts` 中 `setValue()` 的第一个参数。例如新字段的 `name` 为 `orderReference2`，就将路径改为 `['orderReference2']`。

注册时将自定义动作与所需内置动作组成 `actions`，交给 `defineConfig({ actions })` 和 `FormRenderer` 的 `actions`。在按钮的事件面板为 `click` 添加 **填入订单编号**，或使用示例已有的动作配置。预览或填写时点击 **填入编号**，订单编号应变成 `PO-1001`。

## 公式函数

[公式定义](../../assets/vue/extensions.ts)使用 `defineExpressionFunction()` 声明大写函数名、参数类型、返回类型以及同步的 `handler`。`label`、`description` 和 `examples` 帮助使用者在编辑器里查找并试算。公式适用于动态计算与条件判断，业务请求和其他外部操作可以放在事件动作中。

把 `DOUBLE` 与需要的内置函数组成一份 `expressionFunctions`，同时传给 `defineConfig()` 与 `FormRenderer` 的 `expression-functions`。内置函数也需要显式注册。同一个列表中函数名须唯一。

在数值字段的数据设置中开启动态值，配置 `DOUBLE($values.quantity)`。预览或填写时将数量设为 `3`，结果应为 `6`。Schema 保存表达式字符串，求值实现由宿主注册。动作条件需要返回布尔值，例如 `DOUBLE($values.quantity) >= 6`。
