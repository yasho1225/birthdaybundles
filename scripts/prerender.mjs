/**
 * Runs after `vite build`. Writes one complete HTML file per page, so search engines,
 * link previews and AI tools can read the site without running JavaScript.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-ssr')
const { NOT_FOUND_SEO, PAGES, SITE_URL, render } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}`)
  return html.replace(pattern, () => replacement)
}

function buildPage({ title, description, path: pagePath }, body) {
  const text = { title: escapeHtml(title), description: escapeHtml(description) }
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${text.title}</title>`)
  html = replaceOnce(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${text.description}" />`)
  html = replaceOnce(html, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${text.title}" />`)
  html = replaceOnce(html, /<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${text.description}" />`)
  html = replaceOnce(
    html,
    /<link\s+rel="canonical"[^>]*>/,
    pagePath ? `<link rel="canonical" href="${SITE_URL}${pagePath}" />` : '<meta name="robots" content="noindex" />',
  )
  html = replaceOnce(html, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${SITE_URL}${pagePath ?? '/'}" />`)
  return replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`)
}

for (const page of PAGES) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  await writeFile(path.join(dist, file), buildPage(page, render(page.path)))
  console.log(`prerendered ${page.path} -> dist/${file}`)
}
await writeFile(path.join(dist, '404.html'), buildPage(NOT_FOUND_SEO, render('/404')))
console.log('prerendered 404 page -> dist/404.html')

await rm(serverDir, { recursive: true, force: true })
