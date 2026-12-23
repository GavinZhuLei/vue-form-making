# FormMaking Playground

[GitHub](https://github.com/GavinZhuLei/vue-form-making) · [Gitee](https://gitee.com/gavinzhulei/vue-form-making)

[简体中文](./README.zh-CN.md) | English

Use this example to design a form, fill it in, and inspect its Schema and submitted values. It also shows how to combine the designer, renderer, and field packages in a Vue application.

## Start the application

Install Node.js 20+ and `pnpm@11.7.0`, then run from the repository root:

```sh
pnpm install
pnpm dev
```

Open the address printed in the terminal to view the example.

## Edit the example

Choose an entry point based on what you want to change:

| Task                                              | Source                                                       |
| ------------------------------------------------- | ------------------------------------------------------------ |
| Change the designer, form, or data views          | [src/App.vue](src/App.vue)                                   |
| Register shadcn fields, palette items, or actions | [shadcn/config.ts](src/libraries/shadcn/config.ts)           |
| Configure Element Plus                            | [element-plus/index.ts](src/libraries/element-plus/index.ts) |
| Explore custom fields                             | [shadcn/custom-fields](src/libraries/shadcn/custom-fields)   |
| Explore custom actions                            | [shadcn/custom-actions](src/libraries/shadcn/custom-actions) |
| Register another library example                  | [libraries/index.ts](src/libraries/index.ts)                 |

The development server updates the example after you edit field source under `packages/`. Register a field definition in `fields` and add it to `palette` to make it available in the designer. The designer and form view use the same definitions.
