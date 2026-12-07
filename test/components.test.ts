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

  it('DropdownMenu: gatilho com aria-haspopup e conteúdo fechado', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('aria-haspopup="menu"')
    expect(html).toContain('menu-gatilho')
    expect(html).not.toContain('item-menu')
  })

  it('Button: variante dangerOutlined e tamanho iconSm (32 px)', async () => {
    const html = await $fetch<string>('/')
    expect(html).toMatch(/class="[^"]*border-danger[^"]*text-danger[^"]*"/)
    expect(html).toContain('botao-perigo')
    expect(html).toMatch(/<button[^>]*size-8[^>]*aria-label="fechar-pequeno"/)
  })

  it('SideBarBase: variante card mantém o contêiner; flat não tem borda, fundo nem cantos', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('class="flex h-full w-64 flex-col gap-6 rounded-xl border border-border bg-surface p-4 shadow-xs"')
    expect(html).toContain('class="flex h-full w-64 flex-col gap-6 p-4"')
    expect(html).toContain('sidebar-flat')
  })
})
