# Portfolio

Personal site for [Noah Aufner](https://github.com/noauf), live at [winks.dev](https://winks.dev). Plain HTML and CSS — no build step.

## Files

- [`index.html`](index.html) — page content
- [`styles.css`](styles.css) — layout and colors
- [`resume.pdf`](resume.pdf) — linked from the Resume button
- [`CNAME`](CNAME) — custom domain (`winks.dev`)

## Local preview

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

## Deploy (GitHub Pages, free)

No Vercel Pro needed. After Pages is enabled:

1. GitHub repo → **Settings** → **Pages**
2. Source: **GitHub Actions**
3. Custom domain: `winks.dev` (Enforce HTTPS)

In Cloudflare DNS, point the apex at GitHub Pages (replace the current A record `169.58.52.255`):

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `aufnern.github.io` |

The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publishes the site on every push to `main`.
