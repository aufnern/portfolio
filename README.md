# Portfolio

Personal site for [Noah Aufner](https://github.com/noauf). Plain HTML and CSS — no build step.

## Files

- [`index.html`](index.html) — page content
- [`styles.css`](styles.css) — layout and colors
- [`resume.pdf`](resume.pdf) — linked from the Resume button

## Local preview

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

## Deploy

This is a static site. It does **not** need Vercel Pro or Cursor Origin hosting.

### GitHub Pages (free)

After this repo is on `main`, turn on Pages:

1. GitHub repo → **Settings** → **Pages**
2. Source: **GitHub Actions**
3. Optional: add your custom domain there (and send it so a `CNAME` file can be added)

The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publishes the repo root.

The public URL will be `https://<github-user>.github.io/portfolio/` until a custom domain is set.

### Vercel Hobby (also free)

Import the **GitHub** repo at [vercel.com/new](https://vercel.com/new) (not Origin). Hobby works with GitHub. Then add the domain under **Settings → Domains**.
