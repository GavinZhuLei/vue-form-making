# Host language and messages

## Select a language

Use the caller's requested application language first, followed by the project's i18n or page locale, its existing `ConfigProvider`, and its visible UI language. If the host has no language setting, use the request's language for a new Chinese or English example. The language of the conversation may differ from the target application's language.

Share the host's `ConfigProvider` across the designer, preview, and fill page. Pass a locale object. Pages with the designer can import `@form-making/designer/locale/zh-CN` or `@form-making/designer/locale/en-US`. An application using only the renderer can use the objects under `@form-making/ui/locale/`. For other languages, use the host's `defineLocale()` configuration with the corresponding messages and fallback.

The [bilingual example](../../assets/vue/index.vue) accepts a `language` prop that can follow the host's locale state. With no prop, it uses the page's `lang`, the browser language, and then the Simplified Chinese default, in that order. The example maps English locales to the English language pack and uses Simplified Chinese otherwise. Pass the host's reactive language as `language` for in-app switching.

```vue
<OrderFormDemo :language="locale" />
```

## Localize new content consistently

- Use the selected language for field titles, palette groups, default labels, placeholders, option labels, setter labels, action titles and parameters, validation feedback, and formula display labels and help.
- For multilingual hosts, use `defineMessages()` or `defineFieldLocale()` with `useFieldLocale()` to provide deferred translations. Use them in field definitions, default node templates, action definitions, and formula metadata. Keep `type`, binding `name`, formula call names, setter identifiers, API names, and data values aligned with their public contracts.
- When constructing and saving a Schema directly, use plain strings in the selected language. The designer resolves template messages as it creates nodes from materials. Saved instance strings such as `meta.label` and `props.placeholder` travel with the Schema. [Example messages](../../assets/vue/locale.ts) · [Example Schema](../../assets/vue/form-config.ts)

Open the designer in the target language and check the palette, property panel, actions, and formula help. Add a field from the palette and save it. Check that the new Schema entries contain localized instance strings and that the fill page can read them.
