# Monthly SISTRIX history

The two manual sliders share `_data/search_history.json`. Snapshots are ordered newest first. Keep each project's history instead of replacing its earlier records.

For each supplied monthly snapshot:

1. Record the actual capture date, selected country, Visibility Index and the separate worldwide/German keyword counts. Do not mix the daily headline index with a historical chart tooltip or another regional view.
2. Prepend one snapshot to the appropriate project. Include English and German wording for each displayed value and note. Preserve historical dates and values.
3. Use a short factual note. Distinguish observation, interpretation and measured business outcomes. A tool-reported percentage without a known comparison period is not growth since launch.
4. An image is optional. Only add an image and full-image link when the whole asset is suitable for public release. The current ZS24 screenshot contains private technical annotations and is not included in this repository; its selected public metrics are transcribed in HTML.
5. Add accurate width/height and bilingual alt text when including an image. Prefer an already compressed WebP, with lazy loading below the fold.
6. Check both sliders independently, date selection, first/last buttons, keyboard controls, both languages, narrow screens and the JavaScript-free fallback. Update the JS/CSS version hashes if those files changed.
7. Preserve the existing GitHub Pages workflow, publish a targeted commit and verify the deployed result.

Cadence: a new supplied snapshot around the beginning of each month. This file does not create an automatic screenshot capture, reminder or scheduled publication.

Data as of 8 December 2026: DDZ 0.0130 (Germany), 112 worldwide / 106 German keywords; ZS24 3.096 (Germany), 37,339 worldwide / 29,545 German keywords. The ZS24 chart tooltip for 7 December reads 3.144; that is a different date from the current headline, so it is not substituted for the 8 December index.
