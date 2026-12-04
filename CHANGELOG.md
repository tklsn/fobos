# Changelog

## v0.1.0

Primeira versão do Fobos — sucessor do `@tklsn/moon` para Nuxt 4/5, construído sobre o [Reka UI](https://reka-ui.com/).

- Porta de todos os componentes e composables do moon `v2.13.0`.
- Primitivos interativos migrados de `zag-js` para Reka UI (Dialog, Tooltip, Popover, HoverCard, Tabs, RadioGroup, PinInput, Splitter, Stepper, Avatar, Label, Select).
- Novos componentes: `Modal`, `Sheet`, `SelectMenu`, `Steps`, `TabContent`.
- i18n interno sem dependência obrigatória de `@nuxtjs/i18n`.
- Opção `prefix` para os componentes e opção `reka` para registrar os primitivos do Reka UI.
- Testado com Nuxt 4.7 e Nuxt 5 nightly (`compatibilityVersion: 5`).
