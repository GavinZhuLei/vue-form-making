<h1 align="center">
  <img src="./docs/assets/readme-logo.svg" alt="" width="48" height="42" align="absmiddle" />
  FormMaking
</h1>

<p align="center">
  简体中文 | <a href="./README.md">English</a>
</p>

FormMaking 是基于 Vue 3 和 TypeScript 的可视化表单设计器。你可以拖拽字段、设置属性和交互，生成表单 Schema，再将它交给渲染器在业务页面中展示、填写和提交。

**[在线体验](https://gavinzhulei.github.io/vue-form-making)**

[![FormMaking 设计器演示：拖拽字段、编辑属性、预览填写并提交表单](./docs/assets/designer-zh.gif)](https://gavinzhulei.github.io/vue-form-making)

项目采用 pnpm monorepo 管理。字段、容器、属性编辑器、事件动作和样式都支持扩展，你可以使用内置字段，也可以接入自己的 Vue 业务控件。

支持以下 UI 库：

- **shadcn**：项目内置的 shadcn 风格 UI 与字段。
- **Element Plus**：基于 Element Plus 控件的字段。

如果你希望接入其他 UI 库，可以[提交 Issue](https://github.com/GavinZhulei/vue-form-making/issues)，说明组件库和使用场景，供后续适配时参考。

## 特性

设计器与渲染器使用同一组字段定义。设计结果与填写数据分开保存，便于将表单配置接入已有业务流程：

- **可视化设计**：拖拽添加与嵌套排序、属性编辑、表单大纲、撤销重做，以及 Schema 导入导出。
- **字段与布局**：输入、选择、日期等常用字段，搭配分组、Flex、栅格和卡片组织表单。
- **重复记录**：基础子表与卡片子表，支持记录增删、复制和嵌套。
- **数据与校验**：默认值、数据源选项、必填与格式规则，以及自定义异步校验。
- **联动与动作**：使用表达式计算值、控制字段状态，通过事件动作赋值、请求数据或提交表单。
- **主题与双端**：电脑与手机设计预览、浅色与深色主题、主色设置，以及中英文和自定义语言资源。
- **自定义扩展**：注册字段、容器、属性编辑器和动作，按需组合不同组件库的控件。

## 修改源码

社区仓库包含三个字段包和一个示例应用，设计器、渲染器等基础包通过 npm 引入。字段库中只有 shadcn 提供官方 npm 包，Element Plus 和 Ant Design Vue 通过源码接入。启动方式与修改入口见 [Playground 说明](playground/README.zh-CN.md)。

```text
packages/shadcn/        shadcn 字段源码
packages/element-plus/  Element Plus 字段源码
playground/            设计器与填写示例
scripts/               构建工具
```

修改字段后，可在示例中查看效果。在仓库根目录执行检查或构建：

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

## 许可证

社区版采用 [Apache-2.0](./LICENSE)，可按协议免费商用。如需完整版功能或商业服务，见[商业授权协议](https://form.making.link/license/#/zh-CN/)。
