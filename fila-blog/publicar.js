#!/usr/bin/env node
// Publica o próximo post vencido da fila. Uso: node fila-blog/publicar.js [AAAA-MM-DD]
// Sai com "NADA" se não houver nada pra publicar hoje. Não faz commit nem push.
const fs = require('fs')
const path = require('path')
process.chdir(path.join(__dirname, '..'))

const today = process.argv[2] || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Rio_Branco' })
if (!/^\d{4}-\d\d-\d\d$/.test(today)) throw new Error('data inválida: ' + today)

const queue = JSON.parse(fs.readFileSync('fila-blog/fila.json', 'utf8'))
const target = (slug) => `app/[locale]/blog/${slug}`
const item = queue.find((i) => i.date <= today && !fs.existsSync(target(i.slug)))
if (!item) {
  console.log('NADA')
  process.exit(0)
}
const { slug } = item

const [y, m, d] = today.split('-').map(Number)
const PT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const tokens = {
  __DATE_ISO__: today,
  __DATE_PT__: `${d} ${PT[m - 1]}. ${y}`,
  __DATE_EN__: `${EN[m - 1]} ${d}, ${y}`,
  __DATE_ES__: `${d} ${ES[m - 1]}. ${y}`,
  __DATE_LABEL__: `${PT[m - 1][0].toUpperCase()}${PT[m - 1].slice(1)} ${y}`,
}
const fill = (s) => Object.entries(tokens).reduce((a, [k, v]) => a.split(k).join(v), s)

function edit(file, fn) {
  const raw = fs.readFileSync(file, 'utf8')
  const eol = raw.includes('\r\n') ? '\r\n' : '\n'
  fs.writeFileSync(file, fn(raw.replace(/\r/g, '')).replace(/\n/g, eol))
}
function append(file, marker, text) {
  edit(file, (s) => {
    const start = s.indexOf(marker)
    const end = s.indexOf('\n]\n', start)
    if (start < 0 || end < 0) throw new Error(`lista "${marker}" não encontrada em ${file}`)
    if (s.includes(`'${slug}'`)) throw new Error(`${slug} já está em ${file}`)
    const head = s.slice(0, end).replace(/,?$/, ',')
    return head + '\n' + text + s.slice(end)
  })
}

const from = `fila-blog/posts/${slug}`
const files = fs.readdirSync(from)
append('app/[locale]/blog/page.js', 'const posts = [', fill(item.entry))
append('app/sitemap.js', 'const BLOG_POSTS', `  { slug: '${slug}', locales: ['pt', 'en', 'es'] },`)
fs.mkdirSync(target(slug))
for (const f of files) fs.writeFileSync(`${target(slug)}/${f}`, fill(fs.readFileSync(`${from}/${f}`, 'utf8')))

// tira a marca RESERVADA do cluster
edit('seo/references/used-keywords.md', (s) =>
  s.split('\n').filter((l) => !(l.startsWith('- **Status:** RESERVADA') && l.includes(`\`recuperado/${slug}\``))).join('\n').replace(/\n{3,}/g, '\n\n'))

console.log('PUBLICADO ' + slug)
