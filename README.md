# Reselling App — standalone (like EcoSoles)

Single-file installable PWA: `index.html` + `manifest.webmanifest` + `sw.js` + `icons/`.
Built locally 2026-12-20. **Not deployed.** Dyane approves deploys separately.

## Open locally
- Serve the folder (service worker + camera need http/https, not file://):
  `python3 -m http.server 8765 --directory ~/workspace/reselling-app-standalone`
  then open `http://localhost:8765/` in Chrome.
- On Android after deploy: Chrome menu ⋮ → Add to Home screen. On computer: install icon in address bar.

## What it does
- Photo intake: Choose photos (multiple), Take photo (getUserMedia, multi-snap, flip, explicit errors),
  drag-and-drop anywhere, Ctrl+V paste, Paste button, Open Google Photos link + honest
  download-then-choose steps (Google Photos grid drags only select; account mismatch noted).
- Batch: all staged photos = one item, or each photo = its own item.
- Smart without paid API: rules engine — brand tiers (searched/basic), category base values,
  condition multipliers, retail anchor, flaw penalties; verdict sell/bundle/fix-first/donate/toss;
  platform ranking (Vinted/eBay/Poshmark/Mercari/Facebook Marketplace/Depop) with fee-adjusted
  keep amounts; list/accept/floor; fix steps with minutes + profit lift; photo checklist;
  copy-ready listing, short title, real material (never "Other"), keywords, free attention tips.
- Optional free AI: user pastes own Groq/Gemini key (localStorage only, sent only to provider)
  for photo ID that fills the quick chips. Fully usable without a key.
- Tracker: status, platform, prices, views/favorites, offers with take/counter advice vs
  accept/floor, stale nudges, sold totals, search, CSV export, add photos to any item
  including already-listed ones.
- Storage: IndexedDB on-device (items + compressed photos) — closing never loses anything.
  Backup/Restore JSON moves data between devices today.
- One-tap import of Dyane's 2 current items (Aiqishi jacket, Ralph Lauren sweater), editable/deletable, no photos.

## Sync (later, optional)
Firebase config field in Settings is a placeholder only — no credentials invented, sync inactive.
To enable like EcoSoles: create/reuse her Firebase project, add Firestore + Storage rules scoped
per user, wire item/photo sync behind sign-in. Until then Backup/Restore JSON is the bridge.

## Subscription-ready structure (later, no payment code now)
- Data model is per-item JSON (exportable) → maps cleanly to per-user collections.
- Rules engine is pure functions (`analyze()`) → can move server-side unchanged.
- AI is bring-your-own-key today → later becomes a metered server key behind a plan.
- Future: accounts (Firebase Auth), Stripe checkout, free tier item cap, paid tier =
  AI ID + sync + cross-listing helpers. Validate with Dyane first; charge on web before app stores.

## Deploy step needing Dyane's approval
Create a GitHub repo (e.g. `reselling-app`) under her account, push these files, enable
GitHub Pages — same pattern as EcoSoles (`dyanecayer05-cloud.github.io/ecosoles-app`).
Nothing has been pushed or published.
