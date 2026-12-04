import en from './en'
import ptBR from './pt-BR'

export type FobosMessages = typeof ptBR
export type FobosLocaleCode = 'pt-BR' | 'en' | (string & {})

export const fobosLocales: Record<string, FobosMessages> = {
  'pt-BR': ptBR,
  'en': en,
}

/** Resolve um código de idioma (ex.: `en-US`, `pt`) para um pacote de mensagens. */
export function resolveFobosLocale(code: string | undefined): string {
  if (!code) return 'pt-BR'
  if (code in fobosLocales) return code
  const base = code.toLowerCase().split('-')[0]
  if (base === 'en') return 'en'
  if (base === 'pt') return 'pt-BR'
  return code
}
