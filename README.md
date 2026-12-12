# hiten016.github.io

Personal site of Hiten Mahajan, built with Jekyll and deployed to GitHub Pages.

## Run locally
```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

## Where to edit
| What | File |
|---|---|
| Name, email, phone, social & coding handles | `_config.yml` |
| Projects (cards + CV) | `_data/projects.yml` |
| Skills / hardware tools | `_data/skills.yml` |
| About, highlights | `index.html` |
| Blog posts | `_posts/YYYY-MM-DD-title.md` (optional `medium_url:` front matter) |
| Resume PDF | `assets/cv.pdf` |

## Deploy
1. Create a **public** repo named exactly `hiten016.github.io`.
2. Push this folder to its `main` branch.
3. Repo Settings > Pages > Source: **GitHub Actions** (the workflow in `.github/workflows/pages.yml` does the rest).
4. Live at https://hiten016.github.io
