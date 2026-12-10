# Ant Design Vue 字段

[English](./README.md)

使用 Vue 3 和 FormMaking 构建设计器或填写页面时，可通过本包注册 17 类 Ant Design Vue 基础字段及卡片容器。

## 安装与源码接入

本字段库通过主仓库和社区仓库的 `packages/ant-design-vue` 提供源码，不再发布 npm 包。字段库中只有 shadcn 提供官方 npm 包。

在仓库根目录安装依赖并启动示例：

```sh
pnpm install
pnpm --filter playground dev
```

在示例中选择 Ant Design Vue。工作区应用通过 `"@form-making/ant-design-vue": "workspace:*"` 引用本地字段包，沿用仓库的 Vite 和 TypeScript 源码解析配置。独立项目需要接入字段源码及相应构建配置，或自行构建分发。

## 注册字段

将字段传给渲染器或设计器配置：

```ts
import { inputField, selectField, datePickerField } from '@form-making/ant-design-vue'

const fields = [inputField, selectField, datePickerField]
```

日期默认保存格式化字符串，范围保存两个字符串，清空后为 `null`。日期类型包括日期、日期时间、年份和月份。选项支持手动设置和现有数据源机制。

控件通过 `modelValue` 和 `update:modelValue` 接入，主题和语言跟随 FormMaking ConfigProvider。无需全局安装 Ant Design Vue 或导入其 reset 样式。

在仓库中运行 `pnpm --filter playground dev`，选择 Ant Design Vue，再拖入输入框并打开预览验证数据更新。

完整版另提供弹窗容器。本包不包含颜色选择器；其他布局可组合已有 shadcn 布局字段。

## 容器字段

卡片 `cardField` 同时进入社区版和完整版。将它与正文用到的字段一同注册；默认透明绑定，在数据设置中开启绑定并指定字段名后，子字段按对象提交。

```ts
import { cardField, inputField } from '@form-making/ant-design-vue'

const fields = [cardField, inputField]
const card = {
  id: 'profile',
  type: 'card',
  props: { title: '资料', padding: 16 },
  children: [{ id: 'name', type: 'input', name: 'name' }],
  actionChildren: [
    {
      id: 'save',
      props: { label: '保存', position: 'footer', type: 'primary' },
      actions: [{ id: 'submit', type: 'submit', params: {} }],
    },
  ],
}
```

卡片提供标题、说明、内边距、页脚文字、原生边框与悬停效果。`headerActionsCollapse` 折叠标题按钮；`footerActionsLayout` 支持 `vertical`、`horizontal`、`left`、`center`、`right`。操作按钮复用本包 Button 的 `type/shape/danger/ghost` 外观配置，不提供撑满宽度、加载中和尺寸设置；尺寸跟随宿主，宽度由操作区布局控制，圆形仅用于标题按钮。设计态不可执行动作，打印排除操作按钮。

完整版导出 `dialogField`、`DialogControl` 和 `DialogFieldProps`。将弹窗作为带字段名和 `children` 的根级字段注册，通过 `form.openDialog(id)` 或已有 `openDialog` 动作打开。取消丢弃草稿，确认先校验，成功后一次合并；校验失败保持打开。

电脑与手机均采用 Ant Modal。属性包含标题、描述、正文最大高度、关闭图标、垂直居中和确认/取消文案；电脑宽度使用 `styles.width`，手机及局部预览约束在当前视口内。本次不提供拖动和全屏。社区生成流程排除弹窗源码、导出和 Playground 入口。

完整版 Playground 在应用层组合 shadcn 的 `absoluteLayoutField`，可放置 Ant 字段，社区版排除该入口；Ant 字段包本身不依赖 shadcn。

## 字段设置与多语言

各字段独立维护 Props、控件、设计器配置和中英文语言配置。属性面板中的默认值使用设计器内置编辑器：字符串为文本、数字为数字输入、布尔为开关，数组为 JSON，并按字段契约校验。

日期的 `format` 同时决定展示和字符串存储格式；省略时按日期模式选择格式。字段校验使用与 Ant 相同版本的 Dayjs，不向填写数据暴露 Dayjs 对象。

新建字段的 `defaultSchema.props` 显式提供固定的原生属性默认值。尺寸、虚拟滚动等全局配置，以及搜索、弹层方向、日期格式和自动提示等动态默认继续保持缺省。无自然值的文本和限制属性也保留缺省；已有表单、导入和复制的字段不会自动补齐属性。Input 的 `clearable` 保留缺省，避免原生组件因显式传入 `false` 而增加外层结构。

字段源文件按 `src/fields/<字段名>/index.ts`、`XxxControl.vue`、`locale.ts` 组织，复杂类型单独放在字段目录的 `types.ts`。新增文案通过 core 的 `defineFieldLocale()` 和 `useFieldLocale()` 声明与读取。

## 标签页布局

在 `fields` 中同时注册本包的 `tabsField` 和 `tabPaneField`，仅将 `tabs` 加入 `palette` 的容器组。拖入后包含两个空页签，通过管理页签调整标题、顺序和默认页。页签内字段沿用父级数据作用域。

属性面板的 `tabPosition` 支持上、下、左、右，默认顶部。`type` 支持 `line`（默认）和 `card`。

`defaultActiveValue` 引用页签的 `value`，同一布局内的 `value` 必须唯一。填写时隐藏页签不显示，禁用页签不可选择；已访问的内容在切换后保留。打印按顺序展开全部可见页签。

标签页尺寸跟随表单的 `sm / md / lg`，映射为原生 `small / middle / large`，不提供独立尺寸设置。

## 子表单

将 `inlineSubFormField`、`cardSubFormField` 与子字段一同注册，分别使用 `sub-form-inline` 和 `sub-form-card`，通过 `items` 定义记录模板，数据为对象数组。两者均支持新增、复制、删除和上下移动。基础子表还支持勾选批量操作、竖向边框和单元格垂直对齐。

完整版另提供 `dialogSubFormField`（`sub-form-dialog`），支持摘要列 `summaryColumns`、弹窗宽度 `dialogWidth` 和正文最大高度 `bodyMaxHeight`。编辑时创建草稿，取消丢弃修改，保存通过校验后更新记录。社区版不包含此字段。

## 折叠面板

同时注册 `accordionField` 和 `accordionItemField`，仅将 `accordion` 加入容器物料组。新建容器包含两个面板，默认多项展开且首项展开。通过属性面板管理标题、顺序、展开模式和默认展开项。

`accordion.props.type` 支持 `single` 和 `multiple`，`defaultExpandedValues` 保存面板项 `props.value` 的数组。面板项使用 `children` 承载字段，不增加表单数据层级。展开状态不写入填写数据；打印按顺序展开全部可见面板。
