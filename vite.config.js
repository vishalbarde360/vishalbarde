import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Runs api/chat.js during `npm run dev` and `npm run preview`.
// In production Vercel serves the same file as a function.
function chatApi() {
  const use = ({ middlewares, config }) => {
    const env = loadEnv(config.mode, config.root, 'GEMINI_')
    Object.assign(process.env, env)

    middlewares.use('/api/chat', async (req, res) => {
      try {
        if (req.method !== 'POST') {
          res.statusCode = 405
          return res.end()
        }
        const body = []
        for await (const part of req) body.push(part)
        const { POST } = await import('./api/chat.js')
        const response = await POST(
          new Request('http://localhost/api/chat', { method: 'POST', body: Buffer.concat(body) }),
        )
        res.statusCode = response.status
        response.headers.forEach((value, key) => res.setHeader(key, value))
        res.end(await response.text())
      } catch (err) {
        console.error(err)
        res.statusCode = 500
        res.end()
      }
    })
  }
  return { name: 'chat-api', configureServer: use, configurePreviewServer: use }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), chatApi()],
})
