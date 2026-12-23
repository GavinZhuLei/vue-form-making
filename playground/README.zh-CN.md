# FormMaking Playground

[GitHub](https://github.com/GavinZhuLei/vue-form-making) · [Gitee](https://gitee.com/gavinzhulei/vue-form-making)

简体中文 | [English](./README.md)

在这个示例中，你可以设计表单、切换到填写页面，再查看 Schema 和提交结果。它也演示如何在一个 Vue 应用中组合设计器、渲染器与字段包。

## 启动

准备 Node.js 20+ 和 `pnpm@11.7.0`，在仓库根目录运行：

```sh
pnpm install
pnpm dev
```

打开终端显示的地址，即可进入示例页面。

## 修改示例

从你要修改的内容找到对应入口：

| 修改内容                      | 源码入口                                                     |
| ----------------------------- | ------------------------------------------------------------ |
| 设计器、填写与数据展示        | [src/App.vue](src/App.vue)                                   |
| shadcn 的字段、物料与动作注册 | [shadcn/config.ts](src/libraries/shadcn/config.ts)           |
| Element Plus 的接入配置       | [element-plus/index.ts](src/libraries/element-plus/index.ts) |
| 自定义字段                    | [shadcn/custom-fields](src/libraries/shadcn/custom-fields)   |
| 自定义动作                    | [shadcn/custom-actions](src/libraries/shadcn/custom-actions) |
| 注册其他组件库示例            | [libraries/index.ts](src/libraries/index.ts)                 |

修改 `packages/` 下的字段源码后，开发服务器会更新示例。新增字段时，需将字段定义加入相应配置的 `fields`，并通过 `palette` 将它放入物料库，设计器与填写端才能使用同一份定义。
