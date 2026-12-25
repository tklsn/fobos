# Contribuindo com o Fobos

Obrigado por querer ajudar! Issues e pull requests são bem-vindos, em português ou inglês.

## Antes de começar

- **Bug:** abra uma [issue](https://github.com/tklsn/fobos/issues) com as versões do Fobos e do Nuxt, os passos para reproduzir e, se possível, um exemplo mínimo.
- **Componente novo ou mudança de API:** abra uma issue antes de escrever o código, para combinarmos a proposta.
- **Correção pequena:** pode abrir o pull request direto.
- **Falha de segurança:** não abra issue. Siga o [SECURITY.md](SECURITY.md).

## Preparando o ambiente

Você precisa do Node.js 22.12 ou superior e do pnpm (a versão está no `package.json`; `corepack enable` cuida disso).

```bash
pnpm install
pnpm dev:prepare   # gera stubs e tipos
pnpm dev           # abre o playground
```

## Onde fica cada coisa

| Caminho                             | Conteúdo                                      |
| ----------------------------------- | --------------------------------------------- |
| `src/module.ts`                     | módulo Nuxt e suas opções                     |
| `src/runtime/components/`           | componentes                                   |
| `src/runtime/composables/`          | composables auto-importados                   |
| `src/runtime/locale/`               | textos internos em pt-BR e inglês             |
| `src/runtime/assets/css/fobos.css`  | tokens de tema                                |
| `playground/`                       | vitrine dos componentes                       |
| `test/`                             | testes SSR e as aplicações usadas por eles    |

## Convenções

- **Acessibilidade:** quando houver um primitivo do [Reka UI](https://reka-ui.com/) para o caso, use-o. Confira a navegação por teclado e o foco visível.
- **Cores:** use os tokens semânticos (`bg-surface`, `text-muted`, `border-border`…) em vez de cores fixas ou `dark:`. Teste nos temas claro e escuro.
- **Textos internos:** nada fixo no componente. Adicione a chave em `pt-BR.ts`, em `en.ts` e no tipo `FobosMessageKey` de `src/module.ts`.
- **SSR:** o componente precisa renderizar no servidor sem erros de hidratação.
- **Compatibilidade:** o código precisa funcionar no Nuxt 4 e no Nuxt 5.

Ao criar ou alterar um componente, atualize também o playground, os testes e a tabela de componentes do [README](README.md).

## Commits

Seguimos o [Conventional Commits](https://www.conventionalcommits.org/), porque o changelog é gerado a partir das mensagens:

```text
feat(tabs): adiciona a variante pills
fix(button): não repassa disabled com asChild
docs: corrige o exemplo do Modal
```

Se preferir um assistente, use `pnpm commit`. O lint roda automaticamente antes de cada commit.

## Pull requests

1. Crie uma branch a partir do `main`.
2. Rode as mesmas verificações do CI:

   ```bash
   pnpm dev:prepare
   pnpm lint
   pnpm test:types
   pnpm test
   pnpm prepack
   ```

3. Abra o pull request explicando o que mudou e por quê. Em mudanças visuais, inclua capturas nos temas claro e escuro.
4. Avise se a mudança quebra a compatibilidade com quem já usa o Fobos.

Não altere a versão no `package.json` nem o `CHANGELOG.md`: os dois são atualizados automaticamente quando o pull request entra no `main`, o que também publica uma nova versão.

## Licença

Ao contribuir, você concorda que sua contribuição será distribuída sob a licença MIT, a mesma do projeto.
