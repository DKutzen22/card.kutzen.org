# card.kutzen.org

A privacy-hardened, zero-client-JS digital contact card and vCard (`RFC 6350` / vCard 3.0) endpoint built with [Astro](https://astro.build/) and deployed to Cloudflare Pages.

## Features

- **Zero Client-Side JavaScript:** Pure static HTML/CSS with a build-time inline SVG QR code (`qrcode`) inside a native `<details>` toggle.
- **vCard 3.0 Endpoint (`/kutzen.vcf`):** Serves an RFC-compliant `.vcf` with `text/vcard; charset=utf-8` headers, character escaping, 75-octet line folding, and an embedded base64 headshot (`src/assets/headshot.jpg`).
- **OSINT Data Minimization:** Public card and `/kutzen.vcf` omit phone numbers and street addresses.
- **Optional Two-Tier Private vCard (`/[privateSlug].vcf`):** Generated at build time only when `PRIVATE_VCARD_SLUG` (and optional `PRIVATE_VCARD_PHONE`, `PRIVATE_VCARD_EMAIL`, `PRIVATE_VCARD_NOTE`) are set in CI secrets.
- **Anti-Indexing & Security Headers:** `public/robots.txt` (`Disallow: /`), `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex`, strict CSP (no `script-src`), `X-Frame-Options: DENY`, and `Referrer-Policy: no-referrer`.

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Typecheck, build, and deploy to Cloudflare Pages
├── public/
│   ├── _headers                   # Security, anti-indexing, and text/vcard MIME headers
│   ├── logo-dark.svg              # Crest logo & favicon
│   └── robots.txt                 # Disallow all crawlers
├── src/
│   ├── assets/headshot.jpg        # Resized headshot embedded in .vcf as base64
│   ├── data/profile.ts            # Single source of truth for HTML card and .vcf
│   ├── pages/
│   │   ├── index.astro            # Contact card & inline QR toggle
│   │   ├── kutzen.vcf.ts          # Public vCard endpoint (/kutzen.vcf)
│   │   └── [privateSlug].vcf.ts   # Optional unlinked private vCard endpoint
│   ├── styles/global.css          # Dark-mode-default design tokens matching kutzen.org
│   └── utils/vcard.ts             # RFC 6350 vCard 3.0 serializer
├── astro.config.mjs
└── package.json
```

## Development

```bash
npm install
npm run dev      # Start local dev server
npm run check    # astro check && tsc --noEmit
npm run build    # Output static site to dist/
```

## Deployment (Cloudflare Pages)

Pushes to `main` deploy automatically via `.github/workflows/deploy.yml` to the `card-kutzen-org` Cloudflare Pages project.

### GitHub Actions Secrets

- **Required:** `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
- **Optional (private `.vcf`):** `PRIVATE_VCARD_SLUG`, `PRIVATE_VCARD_PHONE`, `PRIVATE_VCARD_EMAIL`, `PRIVATE_VCARD_NOTE`


## License

Source code in this repository is licensed under the [MIT License](LICENSE). The crest logo (`public/logo-dark.svg`) and personal headshot (`src/assets/headshot.jpg`) are © 2026 Dalton Kutzen, all rights reserved, and are excluded from the MIT License. See [kutzen.org/license.html](https://www.kutzen.org/license.html).
