import { fileURLToPath } from 'node:url'
import { $fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

describe('ssr (pt-BR, sem prefixo)', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
  })

  it('renderiza componentes do módulo', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('<div>basic</div>')
    expect(html).toMatch(/<button[^>]*type="button"[^>]*rounded-md[^>]*>(<!--\[-->)?fobos-button/)
    // mensagens internas em pt-BR (padrão)
    expect(html).toContain('Arraste seus arquivos aqui')
    expect(html).toContain('Adicionar Arquivo')
    // Tabs (Reka) com aba ativa
    expect(html).toMatch(/role="tab"[^>]*aria-selected="true"[^>]*data-state="active"|data-state="active"[^>]*aria-selected="true"/)
    // SegmentedControl (RadioGroup do Reka)
    expect(html).toContain('role="radiogroup"')
    // Avatar com iniciais
    expect(html).toContain('KS')
    // Loading acessível
    expect(html).toContain('aria-label="Carregando"')
  })
})
