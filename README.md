# Portfolio: Minecraft x anime (React + TypeScript + Vite)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # type-checks, then outputs dist/

Deploy is unchanged: push to `main`, Settings > Pages > Source: GitHub Actions. Routing uses `#/` URLs.
Fonts are bundled (no Google Fonts request).

## Where things live
- All content: `src/data.ts` (LeetCode stats and badges, projects, experience order, interviews, concepts, backend).
- Pixel art, badges, hero world: `src/sprites.tsx`. Theme and layout: `src/styles.css`.
- Pages: `src/pages.tsx`, `src/coding.tsx` (LeetCode + live Codeforces), `src/backend.tsx`.
- Hotbar keys: press 1 to 9 to jump between pages. Day/Night toggle is in the header.

## To do before publishing
1. **Interview write-ups.** Fill `src/posts/ibm-research.md`, `amazon-applied-science.md`, `adobe-round-2.md`, `flipkart-grid.md`, then set `draft: false` for that post in `src/data.ts`.
2. **Logos.** Add official files to `public/logos/` named `adobe.svg`, `amazon.svg`, `flipkart.svg`, `ibm.svg`, `iitd.svg`, `lnmiit.svg`, `oorja.svg`. Until then a pixel tile with initials is shown.
3. **Repo links.** Replace the two `TODO` GitHub URLs (PaliGemma, Restaurant Management System) in `src/data.ts`.
4. **LeetCode.** Numbers are from your Rewind 2026 card; update `leetcode` and `badges` in `src/data.ts`. Badge names are descriptive, rename as you like.
5. **Concepts.** The topic list is a general intro-ML outline; edit `concepts` to match the CC223 syllabus and add your lab links.
6. Optional: `public/photo.jpg` replaces the pixel portrait on the poster; `public/cv.pdf` is the resume; `formEndpoint` in `src/data.ts` enables the contact form.
