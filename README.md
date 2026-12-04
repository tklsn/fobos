# Fobos

UI da The Koala Solution para **Nuxt 4 e Nuxt 5**, construída sobre o [Reka UI](https://reka-ui.com/) e Tailwind CSS v4.

O Fobos é o sucessor do [`@tklsn/moon`](https://github.com/tklsn/moon): mantém os mesmos nomes de componentes, o mesmo visual e quase a mesma API, mas troca o `zag-js` pelos primitivos acessíveis do Reka UI e remove a dependência obrigatória do `@nuxtjs/i18n`.

- ✅ Nuxt `>=4.0.0`, testado com Nuxt 4.7 e Nuxt 5 nightly (`future.compatibilityVersion: 5`)
- ♿ Acessibilidade (foco, teclado, ARIA) herdada do Reka UI
- 🎨 Tailwind CSS v4 com tokens de tema sobrescrevíveis
- 🌐 Textos internos em pt-BR/en, seguindo o `@nuxtjs/i18n` quando ele estiver instalado
- 🌗 Dark mode por classe (`.dark`)

## Instalação

O pacote é publicado no GitHub Packages. No `.npmrc` do projeto:

```ini
@tklsn:registry=https://npm.pkg.github.com
```

```bash
pnpm add @tklsn/fobos
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@tklsn/fobos'],
  fobos: {
    // todas as opções são opcionais
    prefix: '',          // 'F' → <FButton>, <FModal>...
    css: true,           // injeta o CSS do Fobos (Tailwind + tokens)
    tailwind: 'vite',    // 'vite' | 'postcss' | false
    dark: false,         // classes de dark mode no <body>
    locale: 'pt-BR',     // 'pt-BR' | 'en'
    messages: {},        // ex.: { en: { addFile: 'Upload' } }
    reka: false,         // true → registra os primitivos como <RekaDialogRoot>...
  },
})
```

Para antecipar o comportamento do Nuxt 5 no Nuxt 4:

```ts
export default defineNuxtConfig({
  future: { compatibilityVersion: 5 },
})
```

## Componentes

| Componente | Base | Observações |
| --- | --- | --- |
| `Button` | `Primitive` | variantes `default`, `solid`, `opaque`, `outlined`, `danger`, `ghost`; `sending`; `as` / `as-child` |
| `Input`, `Textarea`, `Select` | nativo | `v-model`, variantes |
| `SelectMenu` | `Select` | select acessível a partir de `options` |
| `Label` | `Label` | |
| `PinInput` | `PinInput` | `v-model: string[]`, `length`, `otp`, `mask`, evento `complete` |
| `SegmentedControl` + `SegmentControlItem` | `RadioGroup` | `v-model` |
| `Tabs` + `Tab` + `TabContent` | `Tabs` | `v-model`; painéis no slot `content` |
| `SideBarTabs`, `SideBarButton`, `SideBarBase` | `Tabs` | |
| `Modal` | `Dialog` | `v-model:open`, `title`, `description`, `size`, slots `trigger` e `footer` |
| `ModalBase` | `Dialog` | compatibilidade com o moon (`:is-open` + `@close`) |
| `Sheet` | `Dialog` | painel lateral (`side="left" \| "right"`) |
| `Tooltip` | `Tooltip` | `message` ou slot `content` |
| `PopoverBase` | `Popover` | gatilho no slot padrão, conteúdo no slot `content`, `placement="bottom-end"` |
| `ScreenMapButton` | `HoverCard` | slot opcional `preview` |
| `Steps` | `Stepper` | `v-model` base 0, slot `complete` |
| `Splitter` | `Splitter` | slots `a` e `b`, `direction`, `auto-save-id` |
| `Avatar` | `Avatar` | imagem com fallback de iniciais, `size` |
| `FileUpload` | nativo | arrastar e soltar, `max-files`, `accept`, `v-model: File[]` |
| `ButtonTheme` | — | alterna dark / light / sistema |
| `Breadcrumb`, `CardBase`, `ArticleBase`, `FormGroup`, `Icon`, `Loading` | — | |
| `AppBaseLayout`, `LoginBaseLayout`, `NewNav` | — | layouts |
| `Table`, `Tr`, `Th`, `Td` | — | tabela |

### Composables (auto-importados)

| Composable | Retorno |
| --- | --- |
| `useModal()` | `{ Component, open, openModal, closeModal, toggleModal }` |
| `useSideBarModal()` | `{ Component, open, openModal, closeModal }` |
| `usePopover(id?, placement?)` | `{ Popover, open, toggle, show, hide }` |
| `useSteps(steps, { linear? })` | `{ StepsComponent, actualStep, nextStep, prevStep, goToStep, reset, hasNextStep, hasPrevStep, isComplete }` |
| `useFobosLocale()` | `{ locale, messages, t }` |
| `useFooterDate(startYear?)` | `ComputedRef<string>` |
| `cn(...classes)` | `clsx` + `tailwind-merge` |

```vue
<script setup lang="ts">
const { Component: ConfirmModal, openModal, closeModal } = useModal()
</script>

<template>
  <Button @click="openModal">Excluir</Button>
  <ConfirmModal title="Tem certeza?">
    Esta ação não pode ser desfeita.
    <template #footer>
      <Button variant="outlined" @click="closeModal">Cancelar</Button>
      <Button variant="danger">Excluir</Button>
    </template>
  </ConfirmModal>
</template>
```

## Tema

Os tokens ficam em `@theme` (`--color-primary-*`, `--color-neutral-*`, `--color-background`, `--color-foreground`, `--font-*`). Para personalizar, sobrescreva no CSS da aplicação:

```css
:root {
  --color-primary-600: #0ea5e9;
}
```

Se a aplicação já registra o Tailwind por conta própria, use `fobos: { tailwind: false }` e importe o CSS do Fobos (ou só os tokens) no seu CSS.

## Migrando do moon

1. Troque `@tklsn/moon` por `@tklsn/fobos` e a chave `moon:` por `fobos:` no `nuxt.config`.
2. `tailwindMode` passou a se chamar `tailwind`; a opção `lab` foi removida.
3. O `@nuxtjs/i18n` não é mais instalado automaticamente. Os textos internos seguem `fobos.locale` ou o idioma ativo do i18n, se ele existir.
4. Mudanças de API:
   - `SegmentedControl`, `Tabs`, `SideBarTabs`: continuam com `v-model`; os `keys/` de injeção deixaram de existir.
   - `PinInput`: aceita `length` (padrão 6); o `v-model` continua `string[]`.
   - `PopoverBase`: agora é um popover de verdade. Coloque o conteúdo no slot `content`; `tooltip-message` ainda funciona para conteúdo em texto.
   - `ModalBase`: continua com `:is-open` e `@close`; para código novo, prefira `<Modal v-model:open>`.
   - `useSteps`: `actualStep` continua base 0; o passo atual vem no slot padrão (`#default="{ step }"`).
   - `NewNav`: o logo vem do slot `logo`; não existe mais fallback para `<Logo />`.
   - `SideBarButton`: a variante `inative` virou `inactive` (`inative` ainda é aceita).
   - `FileUpload`: `@on-file-change` continua; agora também tem `v-model` e o evento `reject`.

## Desenvolvimento

```bash
pnpm install
pnpm dev:prepare   # gera stubs e tipos
pnpm dev           # playground (Nuxt com compatibilityVersion 5)
pnpm lint
pnpm test:types
pnpm test          # testes SSR (fixtures pt-BR e en/prefixo)
pnpm prepack       # build do módulo
```

O CI roda lint, tipos, testes e build contra o Nuxt 4 e o Nuxt 5 nightly.
