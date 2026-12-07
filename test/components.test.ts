import { fileURLToPath } from 'node:url'
import { $fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

describe('componentes de estado, navegação e conteúdo (pt-BR)', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/components', import.meta.url)),
  })

  it('Alert: role por variante e slot de conteúdo', async () => {
    const html = await $fetch<string>('/')
    expect(html).toMatch(/role="alert"[^>]*>(?:(?!<\/div>).)*Falha na geração/s)
    expect(html).toMatch(/role="status"[^>]*>(?:(?!<\/div>).)*alerta-info/s)
    expect(html).toContain('alerta-danger')
  })

  it('StatusBadge: texto visível junto do ícone', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('Gerando')
  })

  it('ProgressCard: progressbar com percentual e legenda', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('role="progressbar"')
    expect(html).toContain('42%')
    expect(html).toContain('legenda-progresso')
  })

  it('Skeleton: aria-busy e rótulo de carregamento', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('aria-busy="true"')
    expect(html).toContain('aria-label="Carregando"')
  })

  it('EmptyState: título e descrição', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('Vazio')
    expect(html).toContain('descricao-vazia')
  })

  it('Accordion: título da seção com trigger do Reka', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('Secao A')
    expect(html).toContain('data-state="open"')
    expect(html).toContain('corpo-a')
  })

  it('BottomNav: landmark rotulado, item ativo e indicador "gerando"', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('aria-label="Navegação inferior"')
    expect(html).toContain('aria-current="page"')
    expect(html).toContain('aria-label="Gerando"')
    expect(html).toContain('min-h-11')
  })

  it('Pager: rótulo de paginação e próximo desabilitado', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('aria-label="Paginação"')
    expect(html).toContain('Anterior-doc')
    expect(html).toContain('aria-disabled="true"')
  })

  it('TocList: links de âncora e item ativo', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('aria-label="Neste documento"')
    expect(html).toContain('href="#sec-1"')
    expect(html).toMatch(/href="#sec-2"[^>]*aria-current="location"|aria-current="location"[^>]*href="#sec-2"/)
  })

  it('Tab: contagem renderizada', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('Aba com contagem')
    expect(html).toContain('>7</span>')
  })
})
