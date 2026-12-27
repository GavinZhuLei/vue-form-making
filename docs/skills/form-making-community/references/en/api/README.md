# Community API reference

Use the public entry points and TypeScript declarations of the installed SDK. This reference groups APIs by integration task and identifies edition-specific limitations where they apply.

| Chapter | APIs |
| --- | --- |
| [Designer](./designer.md) | `FormDesigner`, `defineConfig()`, custom previews, action dialog, expression components, property editor context |
| [Renderer](./renderer.md) | `FormRenderer`, component events, instance methods, action-context methods, shared field entry point |
| [Fields and Schema](./fields.md) | `defineField()`, templates, control contracts, containers, setters, property panel, persisted structures |
| [Host extensions](./extensions.md) | Actions, formulas, data sources, scripts, style catalog, localization, and icons |
| [Built-in catalog](../../catalog.md) | Registration identifiers and exports for built-in fields, methods, actions, functions, and setters |

`defineConfig()` assembles a designer's capabilities. `defineField()` defines a field type. `FormSchema` persists an individual form's instances. `FormRenderer` takes that Schema and the capability lists from the host. Start with [install and use](../quickstart.md) for the first integration.

## Public entry points

| Entry point | Purpose |
| --- | --- |
| `@form-making/core` | Configuration functions, Schema, extension types, and value utilities |
| `@form-making/designer` | Designer, design-time editors, and public types |
| `@form-making/designer/locale/zh-CN`, `@form-making/designer/locale/en-US` | Designer locale objects that include UI messages |
| `@form-making/designer/style.css` | Designer stylesheet entry. The standard npm components load their styles automatically. |
| `@form-making/renderer` | Fill component, action definitions, and formula definitions |
| `@form-making/renderer/shared` | Field support for events, values, icons, locales, and styles |
| `@form-making/ui`, `@form-making/ui/provider` | `ConfigProvider`, theming, and locale utilities |
| `@form-making/shadcn`, `@form-making/element-plus`, `@form-making/ant-design-vue` | Import and register the same field definitions for design and rendering |
| `@form-making/designer/browser`, `@form-making/renderer/browser` | Browser globals and types in the npm packages. These entries are absent from the local ESM packages in the community workspace. |

Choose a field library from the [built-in catalog](../../catalog.md). Use the renderer's `shared` entry for reusable support inside custom field modules.
