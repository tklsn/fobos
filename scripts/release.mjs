// Cada release sobe a versão *minor*.
// O changelogen rebaixa `--minor` para patch em versões 0.x, então a
// próxima versão é calculada aqui e passada explicitamente com `-r`.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const [major, minor] = version.split('-')[0].split('.').map(Number)
const next = `${major}.${minor + 1}.0`

console.log(`[fobos] release ${version} → ${next}`)

execFileSync('changelogen', ['--release', '--clean', '--no-github', '--hideAuthorEmail', '-r', next, ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
