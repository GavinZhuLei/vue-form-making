# FormMaking 社区版指南

简体中文 | [English](./README.md)

在 Vue 项目里接入可视化表单设计器，或将自己的组件做成可拖入画布的物料。

## 开发指南

- [安装和使用](../skills/form-making-community/references/zh-CN/quickstart.md)通过 npm 接入设计器和字段库，或运行社区源码示例，验证表单保存和填写。
- [API 参考](../api/README.zh-CN.md)查阅设计器、渲染器、字段、Schema 和宿主扩展接口。
- [新增物料规范](../skills/form-making-community/references/zh-CN/materials.md)开发输入字段或布局容器，接入物料库、画布和填写页。
- [内置能力清单](../skills/form-making-community/references/catalog.md)按组件库和用途查找字段、表单方法、动作、公式和 setter。
- [宿主语言与文案](../skills/form-making-community/references/zh-CN/localization.md)选择 SDK 语言，让新增物料和配置文案跟随宿主项目。
- [扩展属性、事件动作和公式](../skills/form-making-community/references/zh-CN/extensions.md)配置属性编辑器，给事件添加动作，在表达式中注册函数。
- [接入规范](../skills/form-making-community/references/zh-CN/conventions.md)维护 Schema、标识和设计端与填写端的共享配置。

## 安装 Skill

按[社区版 README 中的安装说明](../../README.zh-CN.md#安装-skill)将 `form-making-community` 安装到 Codex 或 Claude Code，再用下面的请求开始接入。

```text
请在当前 Vue 项目中接入 FormMaking 社区版，提供设计和独立填写入口，并验证 Schema 能保存后重新加载。
```

已有 FormMaking 接入的项目也可以直接提出扩展需求。

```text
请新增一个可从物料库拖入的订单分区容器和一个订单编号字段。容器只接收订单编号，提交时保持订单编号在原数据路径上。
```

[Codex Skills 安装说明](https://learn.chatgpt.com/docs/build-skills) · [Claude Code Skills 安装说明](https://code.claude.com/docs/en/skills)
