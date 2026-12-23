// Servidor estático mínimo para ver o painel: npm start (http://localhost:8080)
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(fileURLToPath(import.meta.url), '..', '..')
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' }

createServer(async (req, res) => {
  const caminho = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))
  const arquivo = join(raiz, caminho === '/' || caminho === '\\' ? 'index.html' : caminho)
  if (!arquivo.startsWith(raiz) || arquivo.includes('node_modules')) return res.writeHead(403).end()
  try {
    res.writeHead(200, { 'Content-Type': tipos[extname(arquivo)] ?? 'application/octet-stream' })
    res.end(await readFile(arquivo))
  } catch {
    res.writeHead(404).end('Não encontrado')
  }
}).listen(8080, () => console.log('Painel em http://localhost:8080'))
