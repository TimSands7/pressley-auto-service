# Pressley Auto Service

One-page website for Pressley Auto Service in Clemson, SC. Built with Astro and Tailwind CSS.

```sh
npm install
npm run dev      # local site at localhost:4321
npm run build    # production build in dist/
```

## Making changes

- **Phone, address, hours, services, reviews:** `src/data/shop.ts`
- **Colors and type:** `src/styles/global.css`
- **Page sections:** `src/components/`, ordered in `src/pages/index.astro`
- **Photos:** `src/assets/` (resized and compressed at build time)

Before launch, set `site` in `astro.config.mjs` to the live domain. That turns on the canonical URL and the photo in link previews.
