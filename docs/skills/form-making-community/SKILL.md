---
name: form-making-community
description: Install FormMaking Community packages from npm, integrate them in Vue 3 projects, and extend the designer or renderer with palette fields, containers, property setters, event actions, and formula functions. 通过 npm 在 Vue 项目中接入 FormMaking 社区版，或扩展物料、容器、属性、事件动作和公式函数。
---

# FormMaking Community

Work in the user's application using the public SDK. Inspect the package manager, installed SDK versions, UI library, and design and fill entry points. Preserve the project's organization and extend existing registrations.

## Choose packages

- In a standalone Vue 3.5+ app, use npm packages. For fill-only use `@form-making/renderer` and one field library. Match the host with `@form-making/element-plus` or `@form-making/ant-design-vue`, defaulting to `@form-making/shadcn` when unspecified. Check the catalog before switching libraries. The Element Plus and Ant Design Vue Playground examples also import shared layouts from shadcn. Include that package when reusing those definitions.
- Install every direct import. The bundled order demo also needs `@form-making/core`, `@form-making/ui`, and `@form-making/designer` and uses shadcn. Follow the quickstart for the exact command.
- Preserve existing pins. The default `latest` tag can point to a beta. Check the installed exports and match release batches across packages, even when their major versions differ.
- In the community workspace, keep the local ESM SDKs and field sources linked via `workspace:*`. Run the Playground from the repository root.

## Select the host language

Use the language explicitly requested for the application's output. Otherwise inspect the host's i18n configuration, route or page locale, `ConfigProvider`, and existing UI language in that order. When the host has no language signal, use the language of the request for zh/en and the SDK's `zh-CN` default otherwise. Read the Chinese guide for a Chinese surface and the English guide for other surfaces. The language of the conversation can differ from the host language.

Use the same host locale for the designer, preview, and renderer. New user-visible field labels, property names, action parameters and messages, validation feedback, and function labels, descriptions, and examples follow the selected host language. Preserve API names, field and action types, formula names, data keys, and values shared with other systems. For a multilingual host use its message resources and an SDK locale object. For other languages use the host's locale extension and fallback. Preserve text already saved in Schema and use resolved strings when explicitly creating a new Schema instance.

## Reuse built-ins and prevent collisions

Check [Community edition availability](./references/catalog.md#community-edition) before recommending an action or field. If an installed npm version exports additional actions, use the Community event action list to decide which ones to register.

Before adding a definition or method, inspect the active host registry and [community catalog](./references/catalog.md) for a suitable field, public form method, action, formula, or setter. Prefer the registered definition. When the capability exists but is unregistered, import it from the active field library or public SDK entry and add it once. Register field definitions in `fields`, and place a type in `palette` only when users should be able to insert it directly.

For a genuinely new field, inspect `FieldDefinition.type` across the host's effective `fields`, spread lists, library variants that share Schemas, and the existing Schema. Check the proposed type against the catalog's field and reserved types, including unregistered built-ins. Use a stable project or organization prefix for new types. If a requested type is occupied, reuse the matching capability or choose an available type for the new field while preserving existing Schema identifiers. Verify that each assembled field list has one definition per `type` before handing it to the designer and renderer. Keep separate registries when the host switches between UI libraries that implement the same types. Check action types and function names for duplicates in their respective registries.

## Guides and validation

The complete [Vue example](./assets/vue/) shows language selection, shared registration, Schema persistence, and custom definitions. Adapt the parts required by the request.

| Task                                                            | English                                           | 中文                                                         |
| --------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------ |
| Install the SDK, design, save, or fill a form                   | [Quickstart](./references/en/quickstart.md)       | [安装和使用](./references/zh-CN/quickstart.md)               |
| Look up a public API, required prop, or default                 | [API reference](./references/en/api/README.md)    | [API 参考](./references/zh-CN/api/README.md)                 |
| Select a host language and localize new capabilities            | [Localization](./references/en/localization.md)   | [宿主语言与文案](./references/zh-CN/localization.md)         |
| Add a draggable input, layout container, or palette entry       | [Palette materials](./references/en/materials.md) | [新增物料规范](./references/zh-CN/materials.md)              |
| Add editable properties, setters, actions, or formula functions | [Extensions](./references/en/extensions.md)       | [扩展属性、事件动作和公式](./references/zh-CN/extensions.md) |
| Review a Schema or integration                                  | [Conventions](./references/en/conventions.md)     | [接入规范](./references/zh-CN/conventions.md)                |

- Keep the same registered fields, actions, and expression functions in the designer, custom preview wrappers, and standalone renderer.
- Store instance data and expression source in Schema JSON. Keep Vue components, setters, action handlers, and formula implementations in the host application. Use public imports for the installed community SDK version.
- For submission, check the installed renderer’s event signatures. With the split events, call `submit()` once, save the filtered snapshot from `@submit`, and handle failed whole-form validation in `@validate-failed`. Register `submitAction` in both the designer and renderer for a configured submit button. Verify invalid input stops later button actions and valid input reaches the host once. Vue does not await asynchronous listeners.
- Run the target project's relevant checks. Confirm reused capabilities keep their existing identifiers and new types are unique. For a new material, verify palette placement, drop behavior, persistence, and fill-page rendering. Verify changes in the selected host language and check the actual effect of any setter, action, or function.
