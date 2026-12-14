// Serves the built site the way GitHub Pages does: under the base path, with
// directory indexes and 404.html for unknown addresses. No dependencies.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const root = new URL('../.output/public/', import.meta.url).pathname
const base = process.env.NUXT_APP_BASE_URL || '/portfolio/'
const port = Number(process.env.PORT || 4173)
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.wasm': 'application/wasm', '.ico': 'image/x-icon',
}

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost')
  if (!pathname.startsWith(base)) {
    response.writeHead(302, { location: base }).end()
    return
  }
  let file = join(root, normalize(decodeURIComponent(pathname.slice(base.length))))
  if (!file.startsWith(root.replace(/\/$/, ''))) file = root
  try {
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) {
        response.writeHead(301, { location: `${pathname}/` }).end()
        return
      }
      file = join(file, 'index.html')
    }
    response.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' })
    response.end(await readFile(file))
  } catch {
    response.writeHead(404, { 'content-type': types['.html'] })
    response.end(await readFile(join(root, '404.html')).catch(() => 'Not found'))
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Preview: http://127.0.0.1:${port}${base}`)
})
