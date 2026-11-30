# Hosting

## Current setup (since 30 Nov 2026)

- Repo: `mike-lingapp/prototypes` (public), GitHub Pages from `main`, folder `/ (root)`. One folder per prototype; this one is `grammar-gym/`.
- URLs:
  - All prototypes: `https://mike-lingapp.github.io/prototypes/`
  - Grammar Gym index: `…/prototypes/grammar-gym/`
  - Participants: `…/prototypes/grammar-gym/test-a/` … `…/test-f/`
  - Internal: `…/grammar-gym/a/?lang=sr` (A–D take `?lang=`), `…/e/`, `…/f/`
- Old repo `mike-lingapp/ling-grammar-gym-test-2026` now only holds redirect pages: every old link (`…/ling-grammar-gym-test-2026/test-e/#results` etc.) forwards to the same page here, keeping `?lang=` and `#screen`. Don't delete that repo.
- Pages takes 1–2 minutes to redeploy after a push. Avoid pushing while a Useberry session is running.

## Useberry

- Paste the study's tracking snippet in the `<head>` of the `test-*` page used by that study (comment `USEBERRY SNIPPET`). Keep it out of internal pages and out of the old repo's redirect pages.
- Task success by URL: use `#results` or `#complete`. If Useberry ignores hashes, a query-based screen parameter would be needed (not built yet).
- Free GitHub Pages sites are public to anyone with the link; pages carry `noindex`.

## Deploy checklist

- [ ] `grammar-gym/tools/smoke_test.js` passes locally (`python3 -m http.server 8000` from the repo root, base URL `http://localhost:8000/grammar-gym/`).
- [ ] New version linked from `grammar-gym/index.html` and `grammar-gym/README.md`.
- [ ] No Useberry snippet accidentally added to internal pages.
- [ ] Push; after Pages redeploys, run the smoke test against the live URL.
- [ ] Tell Mike the exact `test-*` URL(s) to use.
