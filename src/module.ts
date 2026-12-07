import {
  addComponentsDir,
  addImportsDir,
  addVitePlugin,
  createResolver,
  defineNuxtModule,
  installModule,
  logger,
} from '@nuxt/kit'
import { defu } from 'defu'

export type FobosLocaleCode = 'pt-BR' | 'en' | (string & {})
export type FobosMessageKey
  = | 'theme' | 'sending' | 'loading' | 'close' | 'dropHere' | 'or' | 'addFile'
    | 'delete' | 'selectPlaceholder' | 'breadcrumb' | 'previous' | 'next'
    | 'bottomNav' | 'generating' | 'pagination' | 'toc'
export type FobosMessages = Record<FobosMessageKey, string>

export interface ModuleOptions {
  /**
   * Prefixo adicionado aos componentes registrados automaticamente.
   * Ex.: `prefix: 'F'` registra `<FButton>`, `<FModal>`...
   * @default ''
   */
  prefix: string
  /**
   * Injeta o CSS do Fobos (tokens de tema + Tailwind) em `nuxt.options.css`.
   * @default true
   */
  css: boolean
  /**
   * Como o Tailwind CSS v4 é integrado. `false` desativa a integração
   * (útil quando a aplicação já registra o Tailwind por conta própria).
   * `postcss` exige `@tailwindcss/postcss` instalado na aplicação.
   * @default 'vite'
   */
  tailwind: 'vite' | 'postcss' | false
  /**
   * Suaviza a troca de tema (transição de cores no `<body>`).
   * Fundo e texto do `<body>` já vêm dos tokens `background`/`foreground`.
   * @default false
   */
  dark: boolean
  /**
   * Idioma padrão dos textos internos dos componentes.
   * Se `@nuxtjs/i18n` estiver instalado, o idioma ativo dele tem prioridade.
   * @default 'pt-BR'
   */
  locale: FobosLocaleCode
  /**
   * Sobrescreve/estende as mensagens internas por idioma.
   */
  messages: Partial<Record<string, Partial<FobosMessages>>>
  /**
   * Registra também os primitivos do Reka UI via `reka-ui/nuxt`.
   * `true` usa o prefixo `Reka` (ex.: `<RekaDialogRoot>`).
   * @default false
   */
  reka: boolean | { prefix?: string }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@tklsn/fobos',
    configKey: 'fobos',
    compatibility: {
      nuxt: '>=4.0.0',
    },
  },
  defaults: {
    prefix: '',
    css: true,
    tailwind: 'vite',
    dark: false,
    locale: 'pt-BR',
    messages: {},
    reka: false,
  },
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const runtimeDir = resolve('./runtime')

    nuxt.options.runtimeConfig.public.fobos = defu(
      nuxt.options.runtimeConfig.public.fobos as Record<string, unknown> | undefined,
      { locale: options.locale, messages: options.messages },
    )

    // CSS + Tailwind
    if (options.css) {
      nuxt.options.css.unshift(resolve('./runtime/assets/css/fobos.css'))
    }

    if (options.tailwind === 'vite') {
      const { default: tailwindcss } = await import('@tailwindcss/vite')
      addVitePlugin(() => tailwindcss())
    }
    else if (options.tailwind === 'postcss') {
      nuxt.options.postcss.plugins = {
        ...nuxt.options.postcss.plugins,
        '@tailwindcss/postcss': {},
      }
    }

    if (options.dark) {
      const bodyClass = 'transition-colors duration-300'
      const head = nuxt.options.app.head
      head.bodyAttrs = {
        ...head.bodyAttrs,
        class: `${head.bodyAttrs?.class ?? ''} ${bodyClass}`.trim(),
      }
    }

    // Componentes e composables
    addComponentsDir({
      path: resolve('./runtime/components'),
      prefix: options.prefix,
      pathPrefix: false,
      ignore: ['**/*.test.*'],
    })

    addImportsDir(resolve('./runtime/composables'))

    // Primitivos Reka UI (opcional)
    if (options.reka) {
      const prefix = typeof options.reka === 'object' ? (options.reka.prefix ?? 'Reka') : 'Reka'
      await installModule('reka-ui/nuxt', { prefix })
    }

    nuxt.options.build.transpile.push(runtimeDir)

    logger.success('[🐨][Fobos] módulo carregado')
  },
})

declare module '@nuxt/schema' {
  interface PublicRuntimeConfig {
    fobos: {
      locale: FobosLocaleCode
      messages: Partial<Record<string, Partial<FobosMessages>>>
    }
  }
}
