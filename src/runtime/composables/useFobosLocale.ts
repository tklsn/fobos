import { useNuxtApp, useRuntimeConfig } from '#imports'
import { computed, type Ref } from 'vue'
import { fobosLocales, resolveFobosLocale, type FobosMessages } from '../locale'

/**
 * Mensagens internas dos componentes do Fobos.
 * Usa o idioma ativo do `@nuxtjs/i18n` quando disponível; caso contrário,
 * a opção `fobos.locale` do `nuxt.config`.
 */
export function useFobosLocale() {
  const nuxtApp = useNuxtApp()
  const config = useRuntimeConfig().public.fobos as {
    locale?: string
    messages?: Record<string, Partial<FobosMessages>>
  } | undefined

  const locale = computed(() => {
    const i18n = nuxtApp.$i18n as { locale?: Ref<string> } | undefined
    return resolveFobosLocale(i18n?.locale?.value ?? config?.locale)
  })

  const messages = computed<FobosMessages>(() => ({
    ...fobosLocales['pt-BR']!,
    ...fobosLocales[locale.value],
    ...config?.messages?.[locale.value],
  }))

  function t(key: keyof FobosMessages) {
    return messages.value[key]
  }

  return { locale, messages, t }
}
