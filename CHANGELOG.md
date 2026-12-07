# Changelog

## v0.3.0

[compare changes](https://github.com/tklsn/fobos/compare/v0.2.0...v0.3.0)

### 🚀 Enhancements

- **components:** Alert, StatusBadge, ProgressCard, Skeleton e EmptyState ([47c91af](https://github.com/tklsn/fobos/commit/47c91af))
- **components:** Accordion, BottomNav, Pager, TocList e count/icon no Tab ([7132769](https://github.com/tklsn/fobos/commit/7132769))
- **playground:** Seções Estados e Conteúdo com os novos componentes ([92ee416](https://github.com/tklsn/fobos/commit/92ee416))

### 📖 Documentation

- Componentes novos na tabela do README ([e67e20d](https://github.com/tklsn/fobos/commit/e67e20d))

### ✅ Tests

- Componentes de estado, navegação e conteúdo (SSR) ([66eb38d](https://github.com/tklsn/fobos/commit/66eb38d))

### ❤️ Contributors

- Sidney Alex <silvercenturion2@gmail.com>

## v0.2.0


### 🚀 Enhancements

- Fobos v0.1.0 — moon para Nuxt 4/5 sobre Reka UI ([b6a8f9f](https://github.com/tklsn/fobos/commit/b6a8f9f))
- **ui:** Refinamento visual completo ([4996424](https://github.com/tklsn/fobos/commit/4996424))

### 🤖 CI

- Publicação de pacote no mesmo estilo do moon ([01fb50c](https://github.com/tklsn/fobos/commit/01fb50c))

### ❤️ Contributors

- Silvercent011 ([@silvercent011](https://github.com/silvercent011))

## Refinamento visual (notas detalhadas do PR #1)

### Visual
- Tokens semânticos (`surface`, `muted`, `border`, `ring`, `primary-soft`...) que trocam sozinhos no dark mode; o dark mode foi revisto por inteiro.
- Escala de tamanhos única: botões, inputs, selects e itens de menu com 36px por padrão.
- Foco visível e consistente (`ring`) em todos os elementos interativos.
- Ícones internos em SVG embutido (sem depender da API do Iconify e sem flash no SSR).
- Animações de entrada/saída para modal, sheet, popover, tooltip e select; respeita `prefers-reduced-motion`.
- Restyle de todos os componentes: abas com indicador animado, segmented control estilo iOS, sidebar com item ativo suave, steps com estados concluído/atual/próximo, upload com lista de arquivos, tabela com cabeçalho e linhas mais legíveis.
- Fontes do Google reduzidas aos pesos realmente usados.

### Novas props
- `Button`: variante `link`. `Input`/`Select`/`SelectMenu`: `size`. `Label`: `required`. `FormGroup`: `hint` e `error`.
- `Tabs`: `variant="line" | "pills"`. `SegmentedControl`: `block`. `PinInput`: `size`. `Avatar`: tamanho `xs`.
- `PopoverBase`: `unstyled`. `Sheet`: `show-close`. `FileUpload`: `hint`. `Table`: `striped`. `Loading`: `label`.

### Mudanças que podem afetar a aplicação
- `foreground`/`background` agora são tokens que se invertem no dark mode: troque `dark:text-background` por `text-foreground`.
- Variantes de `CardBase` (`primary`, `danger`, `success`, `warning`) agora usam fundos suaves em vez de cores sólidas.
- `PopoverBase` com slot `content` agora tem painel próprio; use `unstyled` para o comportamento anterior.
- `Th`/`Td` alinham à esquerda.
- O `<body>` recebe fundo, cor de texto e fonte do tema por padrão.

## v0.1.0

Primeira versão do Fobos — sucessor do `@tklsn/moon` para Nuxt 4/5, construído sobre o [Reka UI](https://reka-ui.com/).

- Porta de todos os componentes e composables do moon `v2.13.0`.
- Primitivos interativos migrados de `zag-js` para Reka UI (Dialog, Tooltip, Popover, HoverCard, Tabs, RadioGroup, PinInput, Splitter, Stepper, Avatar, Label, Select).
- Novos componentes: `Modal`, `Sheet`, `SelectMenu`, `Steps`, `TabContent`.
- i18n interno sem dependência obrigatória de `@nuxtjs/i18n`.
- Opção `prefix` para os componentes e opção `reka` para registrar os primitivos do Reka UI.
- Testado com Nuxt 4.7 e Nuxt 5 nightly (`compatibilityVersion: 5`).
