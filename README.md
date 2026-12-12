# Portfolio (React + TypeScript + Vite)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # type-checks, then outputs dist/

All content lives in `src/data.ts`. The blog post is `src/posts/rope.md`.
- Photo: add `public/photo.jpg` (it is hidden if the file is missing).
- CV: replace `public/cv.pdf`.
- Contact form: set `formEndpoint` in `src/data.ts` to a Formspree URL to send from the page; empty opens the visitor's email app.
- Replace the two `TODO` GitHub URLs (PaliGemma, Restaurant Management System) in `src/data.ts`.
- Accent colour: `--acc` in `src/styles.css`.

Deploy: push to `main`, then Settings > Pages > Source: GitHub Actions. Routing uses `#/` URLs so refreshes never 404.
