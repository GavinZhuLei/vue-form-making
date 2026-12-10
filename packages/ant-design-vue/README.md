# Ant Design Vue fields

[简体中文](./README.zh-CN.md)

Register 17 basic Ant Design Vue field types and a card container in a FormMaking designer or form built with Vue 3.

## Install from source

This field library is provided as source in `packages/ant-design-vue` in the main and community repositories. It is no longer published to npm. Among the field libraries, only shadcn has an official npm package.

Install dependencies and start the example from the repository root:

```sh
pnpm install
pnpm --filter playground dev
```

Select Ant Design Vue in the example. Workspace applications reference the local field package with `"@form-making/ant-design-vue": "workspace:*"` and use the repository's Vite and TypeScript source resolution settings. Standalone projects need the field sources and matching build configuration, or a package they build themselves.

## Register fields

Pass field definitions to your renderer or designer configuration:

```ts
import { inputField, selectField, datePickerField } from "@form-making/ant-design-vue"

const fields = [inputField, selectField, datePickerField]
```

Dates use formatted strings; ranges use two strings. Clearing a date produces `null`. Date modes include date, date and time, year, and month. Options support manual configuration and existing data sources.

Controls use `modelValue` and `update:modelValue`. Theme and language follow the FormMaking ConfigProvider. No global Ant Design Vue installation or reset stylesheet is required.

In this repository, run `pnpm --filter playground dev`, select Ant Design Vue, drag in an input, and open the preview to verify value updates.

The full edition also includes a dialog container. Color pickers are outside this package. Compose other layouts with the existing shadcn layout fields.

## Field settings and localization

Each field owns its props, Vue control, designer configuration, and Chinese and English messages. Default values use the designer's built-in text, number, boolean, or JSON editor. JSON values are checked against the field contract.

For dates, `format` controls both display and string storage. When omitted, the date mode determines the format. Validation uses the same Dayjs version as Ant, while form values remain serializable strings.

New fields explicitly provide stable native property defaults in `defaultSchema.props`. Global settings such as size and virtualization, dynamic search, popup placement, date formats, and automatic tooltips remain unset. Text and limits without a natural default also remain unset. Existing, imported, and copied fields are not backfilled. Input's `clearable` remains unset because passing `false` explicitly adds a native wrapper element.

Field sources use `src/fields/<field-name>/index.ts`, `XxxControl.vue`, and `locale.ts`. Complex types belong in a field-local `types.ts`. Declare and read messages through core's `defineFieldLocale()` and `useFieldLocale()`.

## Containers

Register `cardField` alongside the fields used in its body. Cards are included in both editions. They are transparent by default; set a field name and enable binding to submit children as an object.

```ts
import { cardField, inputField } from '@form-making/ant-design-vue'

const fields = [cardField, inputField]
const card = {
  id: 'profile', type: 'card', props: { title: 'Profile', padding: 16 },
  children: [{ id: 'name', type: 'input', name: 'name' }],
  actionChildren: [{
    id: 'save', props: { label: 'Save', position: 'footer', type: 'primary' },
    actions: [{ id: 'submit', type: 'submit', params: {} }],
  }],
}
```

Card settings include `title`, `description`, `padding`, `footer`, `bordered`, `hoverable`, `headerActionsCollapse`, and `footerActionsLayout`. Footer layouts are `vertical`, `horizontal`, `left`, `center`, and `right`. Actions reuse this package's Button appearance settings (`type`, `shape`, `danger`, `ghost`). Block width, loading, and size settings are hidden; sizes follow the host and widths follow the action area layout. Circle buttons are restricted to the header. Actions are inactive in the canvas and omitted from printing.

The full edition exports `dialogField`, `DialogControl`, and `DialogFieldProps`. Register a root dialog with a name and `children`, and open it through `form.openDialog(id)` or the existing `openDialog` action. Cancel discards the draft; confirm validates before merging changes once. Failed validation keeps the dialog open.

Dialogs use Ant Modal on desktop and mobile. Settings are `title`, `description`, `bodyMaxHeight`, `showClose`, `alignCenter`, `cancelText`, and `confirmText`; desktop width comes from `styles.width`. Mobile and local previews constrain dialogs to their viewport. Dragging and fullscreen are not provided. Dialog exports, sources, and Playground entries are removed from the community edition.

The full Playground composes the existing shadcn `absoluteLayoutField` at the application level. It can contain Ant fields and is excluded from the community edition; this package does not depend on shadcn.

## Tabs layout

Register both `tabsField` and `tabPaneField` from this package in `fields`; add only `tabs` to the container palette. New layouts include two tabs. Use the tab manager to edit titles, order, and the default tab.

`tabPosition` supports `top` (default), `bottom`, `left`, and `right`. `type` supports `line` (default) and `card`.

`defaultActiveValue` references the unique `value` of a child pane. Switching tabs preserves visited content and form values. Printing expands all visible panes in order.

Tabs inherits the form size (`sm` / `md` / `lg`), mapped to native `small` / `middle` / `large`.

## Subforms

Register `inlineSubFormField` or `cardSubFormField` together with their child fields. Use `sub-form-inline` or `sub-form-card`, define the record template in `items`, and bind an array of objects. Both support adding, copying, deleting, and moving records. Inline subforms also support selection, batch operations, vertical borders, and cell alignment.

The full edition provides `dialogSubFormField` (`sub-form-dialog`) with `summaryColumns`, `dialogWidth`, and `bodyMaxHeight`. Editing creates a draft; cancel discards it, and save validates before updating the record. The community edition excludes this field.

## Accordion

Register both `accordionField` and `accordionItemField`, and add only `accordion` to the container palette. New containers have two panels with the first expanded. Use the property panel to manage titles, order, expansion mode, and default expanded panels.

`type` accepts `single` or `multiple`; `defaultExpandedValues` contains panel `props.value` identifiers. Panels contain fields through `children` without adding a data scope. Expansion does not update form data. Printing expands every visible panel.
