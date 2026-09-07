# Paragon Electric — Site Rebuild

Static HTML/CSS/JS build (no framework, no build step) for Paragon Electric LLC, replacing/elevating the current site at paragonelectricllc.com.

- Research, sitemap, content outlines, and design plan: see the published Field Report artifact (link tracked in the working conversation).
- Preview locally: `node .claude/serve.js` → http://localhost:4206
- Multi-page structure (not a single-scroll site): each page is its own `.html` file with shared `css/style.css` and `js/main.js`. Header/footer markup is duplicated per page rather than templated, per the no-build-tooling preference — edits to header/footer need to be applied across files.
- All copy must trace back to verified facts in the Field Report (§1–10). No invented years-in-business, awards, certifications, emergency/24-7 service, or testimonials.

## Status

All 11 pages built: `index`, `about`, `services`, `residential-electrical`, `commercial-electrical`, `electrical-repairs`, `panel-change-upgrades`, `lighting-installation`, `ev-charging-project-support`, `service-area`, `contact`.

- `img/` holds real assets pulled from the live paragonelectricllc.com (logo, van/hero photo, six service thumbnails, panel-work photo, service-area map graphic) — not stock/placeholder.
- Quote form (`#quote-form`, on Home and Contact): full client-side validation + success-state UI, but **no submission endpoint wired up yet** — see the `TODO(dev)` comment in `js/main.js`. Connect once the client confirms preferred lead handling.
- Not yet done: favicon, `sitemap.xml`/`robots.txt`/LocalBusiness schema, real job-site photography (currently reusing the client's existing small thumbnails), real Google review quotes, cross-browser QA pass.

