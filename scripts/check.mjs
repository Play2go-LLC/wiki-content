import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { join, posix } from 'node:path'

const root = join(import.meta.dirname, '..')
const sections = ['host', 'minecraft', 'vds', 'vpn']
const errors = []

function walk(folder) {
  return readdirSync(join(root, folder)).flatMap(name => {
    const path = posix.join(folder, name)
    if (name === '.DS_Store') return []
    const stat = lstatSync(join(root, path))
    if (stat.isSymbolicLink()) {
      errors.push(`${path}: символические ссылки запрещены`)
      return []
    }
    return stat.isDirectory() ? walk(path) : [path]
  })
}

const articles = [...sections, 'en'].flatMap(walk)
const assets = new Set(walk('public'))

for (const file of articles) {
  if (!file.endsWith('.md')) errors.push(`${file}: в разделах могут лежать только статьи .md, картинки кладите в public`)
  if (file.startsWith('en/') && !articles.includes(file.slice(3))) errors.push(`${file}: нет русского оригинала ${file.slice(3)}`)
}
for (const file of assets) {
  if (!sections.includes(file.split('/')[1])) errors.push(`${file}: файлы должны лежать в public/${sections.join(', public/')}`)
  if (!/\.(png|jpe?g|webp|avif|gif|ya?ml)$/i.test(file)) errors.push(`${file}: такой тип файла не поддерживается`)
}
for (const section of sections) {
  if (!articles.includes(`${section}/index.md`)) errors.push(`${section}/index.md: главная страница раздела обязательна`)
}

const pages = new Set(['/', '/en/'])
for (const file of articles) {
  const page = '/' + file.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
  pages.add(page)
  if (!file.startsWith('en/')) pages.add('/en' + page)
}

for (const file of articles.filter(file => file.endsWith('.md'))) {
  const text = readFileSync(join(root, file), 'utf8')
  let body = text
  if (/^---\r?\n/.test(text)) {
    const meta = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
    if (!meta) errors.push(`${file}: блок настроек в начале файла не закрыт строкой ---`)
    else {
      body = text.slice(meta[0].length)
      const order = meta[1].match(/^order:(.*)$/m)
      if (order && !/^\s*\d+\s*$/.test(order[1])) errors.push(`${file}: order должен быть целым числом`)
    }
  }

  const prose = body.replace(/^[ \t]*(`{3,}|~{3,})[\s\S]*?^[ \t]*\1[`~]*[ \t]*$/gm, '').replace(/`[^`\n]*`/g, '')
  if (!/^# \S/m.test(prose)) errors.push(`${file}: нет заголовка первого уровня`)

  for (const [, image, url] of prose.matchAll(/(!?)\[[^\]]*\]\(\s*<?([^)\s>]+)/g)) {
    if (/^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(url)) continue
    const path = url.split(/[?#]/)[0]
    const target = posix.resolve('/' + posix.dirname(file), path)
    const asset = 'public' + target.replace(/^\/en\//, '/')
    const page = target.replace(/\/index(\.md)?$/, '/').replace(/\.md$/, '')
    if (assets.has(asset) || (!image && (pages.has(page) || pages.has(page + '/')))) continue
    errors.push(`${file}: ссылка ведёт в никуда ${url}`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`Проверено статей: ${articles.length}, файлов в public: ${assets.size}`)
