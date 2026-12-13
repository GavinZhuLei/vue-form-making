# 安装和使用

## 安装 SDK

在使用 Vue 3.5+ 和 TypeScript 的项目中安装社区版。示例以 Vite 和 shadcn 为基础，npm 组件会自动加载样式。

```sh
pnpm add @form-making/core@latest @form-making/designer@latest @form-making/renderer@latest @form-making/shadcn@latest @form-making/ui@latest
```

使用 npm 时，将 `pnpm add` 改为 `npm install`。示例直接使用 `@form-making/ui` 的控件，因此将它声明为应用依赖。仓库已使用 FormMaking 时，沿用锁文件和兼容的版本组合。各包的版本号可以不同。

shadcn 字段包通过 npm 发布。Element Plus 和 Ant Design Vue 字段包以社区仓库源码交付。接入这两套库时参考社区 Playground 的注册配置和字段包依赖。[Element Plus 配置](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/element-plus/index.ts) · [Ant Design Vue 配置](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/ant-design-vue/index.ts)

## 跑通设计和填写

1. 将 [Vue 示例目录](../../assets/vue/) 复制为应用内的 `src/form-making-demo/`。保留目录结构。
2. 在应用页面中渲染下面的组件。对于新建项目，可以将此代码放到 `src/App.vue`。
3. 启动项目。在 **设计** 页面从 **订单物料** 拖入订单编号或订单分区，点击设计器的预览入口即可试填。完整示例已包含一个订单分区及其子字段。
4. 点击 **保存 Schema**，将文本框中的 JSON 作为设计结果保存。把这份 JSON 粘贴回文本框，点击 **加载 Schema**。
5. 点击 **填写** 打开独立的 `FormRenderer`。**填入编号** 将订单编号设为 `PO-1001`，数量初始值为 `3`，计算结果为 `6`。点击 **提交** 查看通过校验的提交数据。

```vue
<script setup lang="ts">
import OrderFormDemo from './form-making-demo/index.vue'
</script>

<template>
  <OrderFormDemo language="zh-CN" />
</template>
```

## 合入现有页面

- [共享注册](../../assets/vue/form-config.ts)调用 `defineConfig({ fields, palette, actions, expressionFunctions })`。设计页使用 `<FormDesigner v-model:schema="schema" :config="config" />`，并为设计器容器设置明确的高度。
- [示例页面](../../assets/vue/index.vue)用 `JSON.stringify()` 导出 Schema。导入时先检查 [Schema、字段注册和字段结构](./api/fields.md#默认模板与实例)，全部通过才替换当前表单。业务应用可以把 JSON 保存到自己的接口或存储。示例关闭设计器的 localStorage 缓存，加载时以显式传入的 Schema 为准。
- 填写页把同一份字段、动作和函数列表传给 `FormRenderer`。`v-model` 绑定填写数据，`submit` 事件处理校验后的结果。按项目需求调用表单实例的 `submit()`，将通过校验的数据交给业务接口。

设计器和填写页的完整参数、事件与方法见 [API 参考](./api/README.md)。如有自己的语言配置，按[宿主语言指南](./localization.md)把它传给设计器和填写页。可以先查[内置能力](../catalog.md)，再按需[新增物料](./materials.md)或[扩展属性、动作和公式](./extensions.md)。
