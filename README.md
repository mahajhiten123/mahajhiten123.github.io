# hiten016.github.io
Jekyll site for GitHub Pages. Run locally: `bundle install && bundle exec jekyll serve`.

| What | File |
|---|---|
| Name, email, phone, handles, nav | `_config.yml` |
| Projects | `_data/projects.yml` (replace the two TODO repo URLs) |
| Experience and teaching | `_data/experience.yml` |
| Achievements | `_data/achievements.yml` |
| Skills | `_data/skills.yml` |
| Learning and paper repos (Blog page) | `_data/learning.yml` |
| About text | `index.html` |
| Blog posts | `_posts/` |
| CV | `assets/cv.pdf` |
| Photo | add `assets/photo.jpg`, uncomment `photo:` in `_config.yml` |
| Contact form | set `data-endpoint` on the form in `pages/contact.html` to a Formspree URL; empty opens the visitor's email app |

Deploy: push to `main`, Settings > Pages > Source: GitHub Actions.
