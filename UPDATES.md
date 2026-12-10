# Portfolio updates

The existing GitHub Pages/Jekyll site now has a dated news strip, three recent cards, a native dialog reader and bilingual, server-rendered archives at `/en/updates/` and `/de/updates/`. Links continue to the archives when JavaScript or native dialog support is unavailable. The dialog supports Escape, keyboard focus restoration, newest/oldest boundaries and links to the full article in the archive.

## Add a post

1. Add an object to `_data/updates.json` with a unique, URL-safe `id`, an ISO `date`, a visual `kind`, and EN/DE `category`, `title`, `summary`, `sections` and `source`. Follow an existing object.
2. Optionally add an `image` path and translated `alt`, `metrics` and a `table`. Place media in `assets/media/updates/`. An image-free metric card is supported. `value_de` overrides metric formatting in German.
3. Set `link` to a portfolio anchor such as `/#case-study`.
4. Commit the data and any media to GitHub. Jekyll automatically updates the newest announcement, three preview cards, dialog sequence and complete archive. No layout edit is needed.

Keep previous entries. Every record remains in the archive and in the dialog sequence even when it leaves the three newest cards. Dates sort newest first. Posts can describe search visibility, commerce analysis or social creative; do not invent social examples or publish unsupported attribution.

## Initial entries

- DDZ configurator analysis: public version uses relative figures only: 36% higher AOV, 24% of online revenue and about one in five paid online orders. Scope: 4 September–9 December 2026, after refunds, no tests/cancellations. An order counts if it contains at least one configurator item. Small observational sample; no causal uplift claim. The supplied analysis reports matching Shopify and BigQuery results. The public SVG, translated text and alt text contain no absolute order counts or monetary values. Confidential source PDF and raster image are excluded from the site and delivery package.
- ZS24 November 2026: supplied Search Console month/month and year/year exports. Totals use device rows, not query sums; normalized clicks/day are noted for unequal month lengths. GA4 analysis remains pending.
- ZS24 visibility: dated figures transcribed from the supplied 8 December screenshot. No estimated traffic is represented as measured visits.

## Files

`_includes/updates.html`, `_includes/update-body.html`, `_layouts/updates.html`, `_data/updates.json`, `_data/updates_ui.json`, `assets/css/updates.css`, `assets/js/updates.js`, and language archive entry points. The existing portfolio layout has only stylesheet/script includes, the news strip and a section include added.
