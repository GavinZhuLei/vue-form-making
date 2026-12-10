<h1 align="center">
  <img src="./docs/assets/readme-logo.svg" alt="" width="48" height="42" align="absmiddle" />
  FormMaking
</h1>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a> | English
</p>

FormMaking is a visual form designer for Vue 3 and TypeScript. Drag fields onto the canvas, configure properties and interactions, and generate a form Schema. Pass it to the renderer to display the form, collect values, and submit data in your application.

**[Try it online](https://gavinzhulei.github.io/vue-form-making)**

[![FormMaking demo showing how to drag fields, edit settings, preview the form, and submit it](./docs/assets/designer-en.gif)](https://gavinzhulei.github.io/vue-form-making)

The project uses a pnpm monorepo. Extend fields, containers, property editors, event actions, and styles. Use the provided fields or integrate your own Vue components.

The following UI libraries are supported:

- **shadcn**: The project's built-in shadcn-style UI and fields.
- **Element Plus**: Fields built with Element Plus controls.

To request another UI library, [open an issue](https://github.com/GavinZhulei/vue-form-making/issues) describing the library and your use case. Requests help inform future integrations.

## Features

The designer and renderer use the same field definitions. Designs and entered values are stored separately, so you can integrate form configuration into your existing business workflows:

- **Visual design**: Drag-and-drop field creation and nested sorting, property editing, a form outline, undo and redo, and Schema import and export.
- **Fields and layouts**: Input, selection, and date fields with groups, Flex, grids, and cards to organize forms.
- **Repeated records**: Inline and card subforms with record creation, deletion, copying, and nesting.
- **Data and validation**: Defaults, data source options, required and format rules, and custom asynchronous validation.
- **Expressions and actions**: Calculate values and control field states with expressions. Use event actions to assign values, request data, or submit a form.
- **Themes and devices**: Desktop and mobile design previews, light and dark themes, primary colors, English and Chinese, and custom language resources.
- **Custom extensions**: Register fields, containers, property editors, and actions, and combine controls from different libraries.

## Edit the source

The community repository contains three field packages and an example application. Base packages such as the designer and renderer are installed from npm. Among the field libraries, only shadcn has an official npm package; Element Plus and Ant Design Vue are provided as source. See the [Playground README](playground/README.md) for startup instructions and source entry points.

```text
packages/shadcn/        shadcn field source
packages/element-plus/  Element Plus field source
playground/            Designer and form examples
scripts/               Build tools
```

After editing a field, inspect the result in the example. Run checks or build from the repository root:

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

## License

The community edition uses [Apache-2.0](./LICENSE), which permits commercial use under its terms. For full-edition features or commercial services, see the [commercial license agreement](https://form.making.link/license/#/en-US/).
