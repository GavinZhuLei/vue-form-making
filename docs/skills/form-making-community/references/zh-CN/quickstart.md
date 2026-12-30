# 安装和使用

## 安装 SDK

在已有的 Vue 3.5+ 项目中运行以下命令。订单示例直接导入四个核心包和 shadcn 字段包。

```bash
pnpm add @form-making/core @form-making/ui @form-making/renderer @form-making/designer @form-making/shadcn
```

不指定标签时默认安装 `latest`。当前社区版发布流程会将较新的 beta 版本同步到 `latest`。如需固定版本，请按包锁定同一批次的版本号。

在 Vue 3.5+ 项目中，只需填写表单时，安装渲染器和一套字段库即可。

```bash
pnpm add @form-making/renderer @form-making/shadcn
```

如果项目使用 Element Plus 或 Ant Design Vue，请改用 `@form-making/element-plus` 或 `@form-making/ant-design-vue`。按下方配置核对字段导出和物料分组，订单示例仍使用 shadcn。

[Element Plus 配置](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/element-plus/index.ts) · [Ant Design Vue 配置](https://github.com/GavinZhulei/vue-form-making/blob/v4/playground/src/libraries/ant-design-vue/index.ts)

Element Plus 和 Ant Design Vue 的 Playground 配置还从 `@form-making/shadcn` 导入分组、栅格等布局。复用这些布局时，请同时安装该包。

如需修改字段源码，在[社区工程](https://github.com/GavinZhuLei/vue-form-making/tree/v4)根目录运行 `pnpm install` 和 `pnpm dev`。Playground 通过 `workspace:*` 使用本地包。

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
- 填写页把同一份字段、动作和函数列表传给 `FormRenderer`。`v-model` 绑定填写数据，`submit` 事件处理校验后的结果。调用一次 `submit()` 即可完成校验。用 `@submit` 接收提交数据，用 `@validate-failed` 读取错误。按钮配置了「提交表单」动作时，两端都要注册 `submitAction`。

设计器和填写页的完整参数、事件与方法见 [API 参考](./api/README.md)。如有自己的语言配置，按[宿主语言指南](./localization.md)把它传给设计器和填写页。可以先查[内置能力](../catalog.md)，再按需[新增物料](./materials.md)或[扩展属性、动作和公式](./extensions.md)。
