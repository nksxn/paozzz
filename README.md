# Paozzz

A single-page, 100% vegetarian street-food and franchise site for the Azamgarh outlet. Includes a searchable 69-entry official menu, original PDF, featured dishes, location and enquiry flows. There are no ordering, login or payment features.

## Local development

Use Node 24 and npm 11. The project was built with Node 24.16.0. Run from the repository root.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For repeatable CI installs use `npm ci`. Use `npm.cmd` in PowerShell if script execution is blocked.

```sh
npm run lint
npm run test
npm run build
npm run preview
npm run browser
```

Build type-checks the project, bundles the client, renders the complete HTML for search engines, and writes static output to `dist/`. Preview serves that directory. Browser checks start their own local server and inspect the latest build. They use installed Edge on Windows or Playwright Chromium elsewhere. Install Chromium with `npx playwright install chromium` when needed. Screenshots go to `.audit/`. Browser checks cover all eight requested widths, navigation, menu search, filtering, image loading, contact placement, console errors and selected axe rules. The live submission path is skipped unless the exact mock endpoint below is configured during **both** build and browser checks.

## Layout and tools

React, Vite and TypeScript provide the client and build-time render. Tailwind CSS and component CSS define layout. Motion and Lucide provide transitions and icons. React Hook Form and Zod handle enquiries. ESLint, Prettier, Vitest, Testing Library, Playwright and axe cover quality checks.

```text
brand-assets/                 Original logo and official menu
public/images/                Brand, social and illustrated food assets
public/documents/             Unmodified PDF for download
src/components/               Layout, sections and shared UI
src/config/                   Brand, site and franchise settings
src/data/                     Menu, category, gallery and FAQ content
src/schemas/ and services/    Enquiry validation and delivery
src/styles/ and types/        Design tokens, layouts and menu types
src/prerender.tsx             Initial HTML, metadata, robots and sitemap
scripts/                      Asset preparation and browser checks
tests/                        UI, integration and source PDF tests
docs/                         Brand, menu, photography and launch guides
```

## Editing content

- **Prices and menu** — Edit the fifth argument to `dish` in `src/data/menu.ts`. Use a positive integer or the literal `'MRP'`. Entries specify category, physical PDF page, stable ID, name, price, description and optional overrides. Featured and signature flags supply the promotional sections. The hero uses the lowest available fixed Vada Pao price. Update groups, serving notes and Chinese subcategories in `src/data/categories.ts`. Keep the published PDF and menu in sync. Revise the audit and count assertions if the official menu changes. Footer links use `#menu-<category-id>`.
- **Official assets** — Keep the originals archived. For a sanctioned replacement update the source paths in `scripts/inspect.mjs`, `scripts/brand.mjs`, PDF tests and site configuration together. The logo source is the supplied white-background JPEG. Run `npm run assets` to render PDF pages, extract text, sample colours, crop the logo and regenerate the favicon, social image and PDF copy. Inspect the crop and preserved white details on purple. The script expects the current filenames and the existing hero AVIF. It never edits the originals.
- **Identity and imagery** — Edit `src/config/brand.ts` and `src/styles/tokens.css`. Coordinate any tagline changes with the hero layout and metadata. Replace local dish artwork according to [image guidelines](docs/IMAGE_GUIDELINES.md). Add authorized photos to `public/images/outlet/` and `src/data/gallery.ts` to reveal the gallery.
- **Outlet** — Edit `src/config/site.ts` for official contact numbers, address, opening hours, services, PDF, feature flags and draft privacy notice. Phone numbers use ten national digits. Directions use the address until a verified listing is supplied. Update local SEO address fields in the prerender script if the outlet moves. Review `src/data/faq.ts` at the same time.
- **Franchise** — Edit `src/config/franchise.ts` for availability, indicative steps, possible support and approved terms. Leave monetary fields empty until confirmed. The optional format selector and format details share the `showFormats` flag. Budget choices are visitor preferences only.
- **Formatting** — Run `npm run format` for source, scripts, tests and documentation.

## Configuration

Copy `.env.example` to `.env.local` for local overrides or set public variables in your build environment. Restart Vite after changes and rebuild for production. Never include API keys, secrets or private credentials in client configuration.

| Variable               | Value                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| VITE_SITE_ORIGIN       | HTTPS origin without a trailing slash or path. Leave blank until confirmed. Enables canonical URL, absolute sharing links and sitemap. |
| VITE_BASE_PATH         | Default `/`. Use `/repository-name/` on project Pages.                                                                                 |
| VITE_FRANCHISE_API_URL | Absolute HTTPS URL. The dev server also accepts HTTP localhost. Blank or invalid values show phone contacts.                           |
| VITE_WHATSAPP_NUMBER   | Verified international number, digits only including country code. Blank hides WhatsApp.                                               |
| VITE_MAPS_EMBED_URL    | Verified Google Maps embed URL. Blank avoids third-party map loads.                                                                    |

### Enquiry integration

The site includes a client adapter. Provide a backend before accepting online leads. It must accept a JSON POST with required fields `name`, `mobile`, `email`, `city`, `state`, `consent` and optional `format`, `budget`, `space`, `experience`, `timeline`, `message`, `website`. Optional values can be empty strings. Reject a filled website honeypot. Require explicit consent and validate again on the server using the same rules as `src/schemas/franchiseSchema.ts`. Apply rate limits, spam protection, access controls, appropriate retention and HTTPS. Allow CORS preflight for the approved origin and JSON content type if cross-origin.

Return a direct 2xx JSON response or 204 only after the lead has been accepted. Use non-2xx on rejection. Redirects and HTML responses are treated as failures. The client suppresses duplicate clicks and keeps values in memory on failure or timeout after 15 seconds. It writes no lead details to browser storage. Avoid logging personal data. Approve the privacy notice before enabling submission.

For an isolated end-to-end test set `VITE_FRANCHISE_API_URL=https://api.example.test/enquiries` in the terminal environment, run build and browser checks together, then unset the value and rebuild. The browser script intercepts this exact URL. Never publish the test build.

## Static deployment

Use Node 24 with build command `npm run build` and publish **only** `dist/`. The SSR bundle is a build tool. No Node runtime is needed on the host.

- **Vercel** — Use the Vite preset, set the public variables and confirm the build command and output directory above.
- **Netlify** — Set the same build and publish settings, then supply environment variables before building.
- **GitHub Pages** — Use a Pages workflow with Node 24, `npm ci`, build, upload the dist directory as the Pages artifact, then deploy the artifact after approval. For a project site set the origin to `https://<owner>.github.io` and the base path to `/<repository>/`. A custom domain at the root uses `/`.
- **Other static hosts** — Serve the contents of dist at the configured base path over HTTPS. Keep HTML cache lifetimes short. Fingerprinted assets can use long caching. Serve PDF, AVIF, WebP and WOFF2 with their correct content types.

All navigation is hash-based. Do not rewrite missing API requests to index.html. Robots directives are generated on build. A sitemap is generated only with a configured domain. On a subpath deployment, manage the host-wide robots file at the domain root separately.

## Before publication

Review [brand guidelines](docs/BRAND_GUIDELINES.md), [menu audit](docs/MENU_AUDIT.md), [photography](docs/IMAGE_GUIDELINES.md) and the [pre-launch checklist](docs/PRE_LAUNCH_CHECKLIST.md). No public deployment is part of this handover.
