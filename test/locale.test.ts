import { fileURLToPath } from 'node:url'
import { $fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

describe('ssr (en, prefixo F, mensagens customizadas)', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/en', import.meta.url)),
  })

  it('usa prefixo e locale configurados', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('Sending')
    expect(html).toContain('Drop your files here')
    expect(html).toContain('Upload!')
  })
})
