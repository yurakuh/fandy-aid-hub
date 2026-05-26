# Vintage Sourcing Bureau Site

This project is a Vite + React + TypeScript frontend for a Russian-language editorial website.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages deployment

A GitHub Actions workflow is included at `.github/workflows/deploy-gh-pages.yml`.

### One-time repository setup

1. Push this branch to GitHub.
2. In GitHub: **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Ensure your default branch is `main` (or change the workflow trigger branch accordingly).

### How it works

- On every push to `main`, Actions runs:
  - `npm ci`
  - `npm run build:gh`
- `build:gh` builds with relative asset paths (`--base=./`) and creates `dist/404.html` from `index.html` so React Router deep-links work on Pages.
- The artifact is deployed with `actions/deploy-pages`.

After first successful deploy, GitHub shows the live URL in **Actions** and **Pages** settings.
