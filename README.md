# Studioform — Landing Page Template Catalog

Angular 18 + PrimeNG 18 + PrimeIcons 7 website catalog.

## Where to put this code

1. Unzip this project anywhere on your machine, e.g. `~/projects/web-studio-catalog`.
2. Open a terminal in that folder.
3. Install dependencies:
   ```
   npm install
   ```
4. Run it locally:
   ```
   npm start
   ```
   Then open http://localhost:4200

5. Build for production:
   ```
   npm run build
   ```
   Output goes to `dist/web-studio-catalog/browser` — upload that folder's contents to any static host (Netlify, Vercel, Cloudflare Pages, S3, etc).

This has already been verified to install and build successfully with `npm install` + `ng build`.

## Folder structure

```
src/app/
  core/
    models/template.model.ts     <- the WebsiteTemplate data shape
    data/templates.data.ts       <- THE 6 TEMPLATES LIVE HERE (add a 7th by adding one object)
    data/pricing.data.ts         <- the 3 pricing packages
  shared/
    navbar/, footer/, template-card/, cta-section/   <- reusable components
  pages/
    home/           -> route "/"
    templates/      -> route "/templates"      (search, filter, sort, grid)
    template-detail/-> route "/templates/:slug" (gallery, features, FAQ, CTA)
    pricing/        -> route "/pricing"
    how-it-works/   -> route "/how-it-works"
    contact/        -> route "/contact"         (order form, prefilled from query params, WhatsApp CTA)
  app.routes.ts     <- all routes, lazy-loaded
  app.config.ts     <- PrimeNG theme (Aura) + router setup
```

## Adding a 7th template (or 50th)

Open `src/app/core/data/templates.data.ts` and push a new object onto the `TEMPLATES` array with a unique `slug`. That's it — the catalog grid, filters, search, and the `/templates/:slug` detail page are all data-driven and will pick it up automatically. No new components or routes needed.

## Notes

- Uses PrimeNG 18's new theming system (`providePrimeNG` + Aura preset) configured in `app.config.ts`, plus custom CSS variables in `src/styles.scss` for the premium/minimal look.
- Preview and gallery images use placeholder URLs (picsum.photos) — swap `previewImage` / `galleryImages` in `templates.data.ts` with your real assets when ready.
- The contact form on `/contact` reads `?template=` and `?package=` query params so the "Get This Website" and pricing CTAs arrive pre-filled.
- Update the WhatsApp number and email in `contact.component.ts` and `footer.component.ts`.
- Future features (accounts, payments, Supabase, dashboards) are intentionally not implemented — the data-driven architecture in `core/` is where you'd plug in a real API later without touching the page components.
