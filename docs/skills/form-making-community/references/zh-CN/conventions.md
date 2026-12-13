# 社区版接入规范

## 公共入口和能力版本

- 从 `@form-making/core` 导入定义函数与 Schema 类型，从 `@form-making/designer` 和 `@form-making/renderer` 导入组件。内置动作和公式从 renderer 根入口获取。字段需要标准事件等共享能力时，使用 `@form-making/renderer/shared`。
- 使用安装版本提供的公共导出。社区版示例采用普通字段和 `children` 容器。选择字段和动作前，查阅[社区版功能范围](../catalog.md#community-edition)。
- 维持设计器、默认预览和独立填写页的能力一致。自定义预览包装组件时，将收到的 `fields`、`actions` 和 `expressionFunctions` 继续传给渲染器。按需显式合并内置和自定义定义。

## Schema 和数据

- `FormSchema` 描述结构与配置，渲染器 `v-model` 保存填写值。Schema 保存 JSON 数据，例如节点属性、动作参数和表达式字符串。组件、setter、执行函数与动态配置回调保存在宿主代码中。
- 区分字段定义的 `type`、节点 `id` 和数据绑定 `name`。`type` 决定渲染组件，`id` 标识设计节点，`name` 决定数据路径。已保存 Schema 依赖字段类型、动作类型和公式名的稳定性。
- 导入 JSON 时，解析并通过 [Schema 校验和字段结构校验](./api/fields.md#默认模板与实例)后再替换当前表单。

## 宿主代码

- 将业务控件与动作留在宿主模块。使用稳定的对象或 `shallowRef` 维护字段定义集合，避免对 Vue 组件做深层响应式代理。
- 新增物料时验证默认值、标签关联、禁用与只读状态、设计器属性编辑、保存重载和填写提交。新增容器时检查合法投放、非法投放与数据作用域。[新增物料规范](./materials.md)
- 公式函数保持同步和可重复计算。涉及业务交互、请求和表单写入时，按场景使用动作。检查两个运行入口的动作目标与公式结果。[扩展属性、事件动作和公式](./extensions.md)
