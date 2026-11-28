# Libroo Website

This is the landing page for **[Libroo](https://libroo.app)** — a personal library app for tracking your books, managing collections, and keeping track of what you’ve lent to friends.

You can find the main libroo repository [here](https://github.com/niklhut/libroo).

## ✨ Features

- Responsive and fast landing page
- Light/dark mode with a custom toggle (click & right-click interactions)
- Privacy-friendly analytics using [Umami](https://umami.is)
- Configurable legal pages without repository-bundled legal text

## 🚀 Tech Stack

- [Nuxt 4](https://nuxt.com/)
- [Nuxt UI](https://ui.nuxt.com)
- [Tailwind CSS](https://tailwindcss.com/)
- [Nuxt SEO](https://nuxtseo.com/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Umami Analytics](https://umami.is/)

## 📦 Setup

```bash
git clone https://github.com/niklhut/libroo-website.git
cd libroo-website
pnpm install
pnpm dev
```

## ☁️ Deploy To Cloudflare Workers

This repository deploys via GitHub Actions (not Cloudflare Dashboard Git builds).

Add these GitHub repository secrets.

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `NUXT_UI_PRO_LICENSE`

Add GitHub repository variables under **Settings → Secrets and variables → Actions → Variables**.

- `NUXT_SITE_URL` (production origin and Worker custom domain, defaults to `https://libroo.app`)
- `NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_SCRIPT_INPUT_SRC`
- `NUXT_PUBLIC_SCRIPTS_UMAMI_ANALYTICS_WEBSITE_ID` (optional)
- `NUXT_LEGAL_IMPRINT_REDIRECT_URL` or `NUXT_LEGAL_IMPRINT_MARKDOWN_URL` (optional)
- `NUXT_LEGAL_PRIVACY_REDIRECT_URL` or `NUXT_LEGAL_PRIVACY_MARKDOWN_URL` (optional)
- `NUXT_LEGAL_TERMS_REDIRECT_URL` or `NUXT_LEGAL_TERMS_MARKDOWN_URL` (optional)
- `NUXT_LEGAL_CLIENT_PLACEHOLDERS_URL` (optional)

### Workflows

- Push to `main` runs `.github/workflows/deploy-production.yml`.
- Pull request updates run `.github/workflows/deploy-preview.yml`.
- Closing a pull request runs `.github/workflows/cleanup-preview.yml`.

Each PR gets a Worker named `libroo-preview-pr-<number>`. The workflow reads the current `workers.dev` subdomain from the Cloudflare account selected by `CLOUDFLARE_ACCOUNT_ID`. You can change that subdomain under **Workers & Pages** in Cloudflare. GitHub shows the preview URL in its deployment UI. Closing the PR deletes the preview Worker.

Production deploys the `libroo-website` Worker to the hostname in `NUXT_SITE_URL`. The hostname must be in a Cloudflare zone in the deployment account. GitHub records the production deployment and its URL.

For a manual production deploy, run `pnpm deploy` with the same Cloudflare credentials and site URL. The website bundles its homepage content and requires no database.

## Legal Pages

The `/imprint`, `/privacy`, and `/terms` routes are intentionally configurable and do not ship legal copy in this repository.

Each page supports two modes:

- Set `NUXT_LEGAL_IMPRINT_REDIRECT_URL`, `NUXT_LEGAL_PRIVACY_REDIRECT_URL`, or `NUXT_LEGAL_TERMS_REDIRECT_URL` to redirect visitors to an external legal page.
- Set `NUXT_LEGAL_IMPRINT_MARKDOWN_URL`, `NUXT_LEGAL_PRIVACY_MARKDOWN_URL`, or `NUXT_LEGAL_TERMS_MARKDOWN_URL` to fetch and render markdown from an HTTPS URL.

Redirect URLs take precedence over markdown URLs. If neither variable is set, the route renders a neutral unconfigured message.

Markdown URLs can point to any public HTTPS source, for example a public Cloudflare R2 object, S3 object, GitHub raw file, or a small Cloudflare Worker endpoint that reads from KV/R2 and returns markdown. Keeping the markdown outside environment variables avoids Worker variable size limits and keeps deployment-specific legal text out of the open-source repository.

Markdown pages can also contain client-rendered placeholders for contact details that should not be present in the initial server-rendered HTML. Add tokens like `{{LEGAL_CONTROLLER_NAME}}`, `{{LEGAL_CONTROLLER_ADDRESS}}`, `{{LEGAL_CONTACT_EMAIL}}`, or `{{LEGAL_CONTACT_PHONE}}` to the markdown, then set `NUXT_LEGAL_CLIENT_PLACEHOLDERS_URL` to a public HTTPS JSON object:

```json
{
  "LEGAL_CONTROLLER_NAME": "Example Name",
  "LEGAL_CONTROLLER_ADDRESS": "Street 1\n12345 City\nCountry",
  "LEGAL_CONTACT_EMAIL": "hello@example.com",
  "LEGAL_CONTACT_PHONE": "+49 000 000000"
}
```

During SSR those tokens are replaced with neutral fallback text. After the page hydrates in the browser, the app fetches `/api/legal/placeholders` and renders the configured values. This is crawler friction, not access control: clients that run JavaScript or fetch the JSON/API directly can still read the contact data.

## 📜 License

This project is licensed under the MIT License. See [LICENSE](/LICENSE) for details.
