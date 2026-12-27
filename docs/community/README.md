# FormMaking Community Guide

English | [简体中文](./README.zh-CN.md)

Add a visual form designer to a Vue application or turn your own Vue components into materials that users can drag onto the canvas.

## Developer guides

- [Install and use](../skills/form-making-community/references/en/quickstart.md) Install the SDK and fields from npm or run the community workspace, then design, save, and fill a form.
- [API reference](../api/README.md) Look up designer, renderer, field, Schema, and host extension APIs.
- [Add a palette material](../skills/form-making-community/references/en/materials.md) Build an input field or a layout container for the palette, canvas, and fill page.
- [Built-in catalog](../skills/form-making-community/references/catalog.md) Look up fields, form methods, actions, formula functions, and setters by library or purpose.
- [Host language and messages](../skills/form-making-community/references/en/localization.md) Choose the SDK language and keep new materials and settings aligned with the host.
- [Extend properties, event actions, and formulas](../skills/form-making-community/references/en/extensions.md) Configure property editors, attach actions to events, and register expression functions.
- [Integration conventions](../skills/form-making-community/references/en/conventions.md) Maintain Schema, identifiers, and shared configuration for design and fill pages.

## Install the skill

Follow the [installation instructions in the community README](../../README.md#install-the-skill) to install `form-making-community` in Codex or Claude Code, then try this prompt.

```text
Add FormMaking Community to this Vue project. Provide a design page and a standalone fill page, and verify that a saved Schema can be loaded again.
```

For an existing integration, ask for an extension directly.

```text
Add a draggable order panel and an order reference field. The panel should accept only order references, and the reference should retain its current data path on submit.
```

[Codex Skills installation](https://learn.chatgpt.com/docs/build-skills) · [Claude Code Skills installation](https://code.claude.com/docs/en/skills)
