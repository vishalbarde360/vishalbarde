<<<<<<< HEAD
# Vishal Barde portfolio

React 19, Vite, Tailwind CSS 4 and Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`.

## Resume chatbot

1. Get a free key at https://aistudio.google.com/apikey
2. Copy `.env.example` to `.env` and paste the key after `GEMINI_API_KEY=`
3. Restart `npm run dev`

On Vercel, set **Root Directory** to `frontend`, add `GEMINI_API_KEY` under
Settings, Environment Variables, and redeploy. `api/chat.js` becomes the server function.

How it works:

- `scripts/build-knowledge.mjs` cuts `public/resume.pdf` and the projects into chunks (runs on every dev start and build)
- `rag/search.js` scores chunks by keyword, `rag/gemini.js` adds embeddings and writes the answer
- `rag/local.js` answers by quoting the resume when there is no key, or Gemini can't be reached

## Change it

- **Text, projects, education, links:** `src/data.js`
- **Colours:** the three `--color-*` values at the top of `src/index.css`
- **Project images:** `public/images/` (about 2:1, WebP)
- **Resume:** replace `public/resume.pdf`
- **Contact form API:** `src/hooks/useContactForm.js`
=======
# vishalbarde
>>>>>>> 6af9454d6854be7128b36d27bde6704b9fea652a
