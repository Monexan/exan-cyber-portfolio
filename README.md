# Exan Moncher – Cybersecurity Portfolio

Live site: https://Monexan.github.io/exan-cyber-portfolio/

A static portfolio built with [Astro](https://astro.build), custom CSS, and Astro Content Collections.
Every push to `main` is built and deployed to GitHub Pages automatically (GitHub Actions).

## One-time setup

1. Install [VS Code](https://code.visualstudio.com), [Node.js](https://nodejs.org) (version 22.23.4 or newer) and [Git](https://git-scm.com).
2. In VS Code: **View → Command Palette → Git: Clone**, paste the repository URL, and open the folder.
3. Open a terminal in VS Code (**Terminal → New Terminal**) and run `npm install`.

## Preview locally

```bash
npm run dev
```

Open http://localhost:4321/exan-cyber-portfolio/ . The page refreshes when you save a file. Stop the server with `Ctrl+C`.

## Where things live

| To change…                         | Edit…                                              |
| ---------------------------------- | -------------------------------------------------- |
| Name, email, LinkedIn/GitHub links | `src/data/site.ts`                                 |
| Intro, goals, role model, skills   | `src/data/profile.ts`                              |
| Reflections, document list         | `src/data/extras.ts`                               |
| A project / lab                    | `src/content/projects/*.md` (one file per project) |
| A course                           | `src/content/courses/*.md`                         |
| A certification or training        | `src/content/certifications/*.md`                  |
| Headshot / word cloud              | `public/images/headshot.jpg`, `word-cloud.jpg`     |
| Project screenshots                | `public/images/projects/`                          |
| Résumé and PDFs                    | `public/docs/` (the résumé must be `resume.pdf`)   |

### Add a project

Copy an existing file in `src/content/projects/`, rename it, and edit the fields. The `category` must be one of:
`cyberops`, `workforce-simulation`, `xp-cyber-range`, `ncl`, `independent`.
To show screenshots, put the files in `public/images/projects/` and list them under `images:` with alt text.

### Add a document

Put the PDF in `public/docs/` and make sure its filename is listed in `src/data/extras.ts`. Documents that are not in the folder are hidden automatically.

## Publish changes

1. Save your files.
2. In VS Code open **Source Control** (left sidebar), type a short message, and click **Commit**.
3. Click **Sync Changes**.
4. Watch the **Actions** tab on GitHub. When the run turns green, the live site is updated (about a minute).

## Before every publish

- Run `npm run build` and fix any error it prints.
- Never commit passwords, API keys, tokens, private IP addresses or unredacted screenshots.
- Keep personal phone numbers and home addresses off the site, the résumé and all PDFs.
