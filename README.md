# Offscript Studio

Website design, digital catalogues, branding and creative design from Karur, Tamil Nadu — working with businesses across India.

Built with [Astro](https://astro.build), statically rendered for fast loads and clean SEO. Zero framework JavaScript on the client: only small progressive-enhancement scripts for the mobile menu, scrollytelling, and the email enquiry form.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run og       # regenerate Open Graph images (requires Chrome)
```

## Deploying

Deployed on Vercel as a static Astro site: **https://offscriptstudio21.vercel.app** (project `offscriptstudio21`). Set `SITE_URL` in the Vercel project if the production domain changes, then redeploy so canonicals, sitemap and structured data use the right domain.

## Editing content

- Business details, services, sample projects, pricing, process, FAQs and articles live in `src/data/site.ts`.
- Page metadata and structured data are set through `src/layouts/BaseLayout.astro`.
- Global styles and design tokens live in `src/styles/global.css`.
