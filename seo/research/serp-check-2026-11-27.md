# Live SERP check — 2026-11-27

Method: real Google searches in Mourad's Chrome (google.com, `hl=fr`, location Casablanca, desktop,
signed in). Results read from the page, nothing clicked. Positions where MouDevPro **appears** are
likely **inflated by personalisation** (signed-in owner who visits the site often) — e.g. `/ecommerce`
shows #2 live but GSC average is 20.8. "Not in top 10" is reliable. Google shows the owner a private
Search Console card per query; its 28-day figures are quoted where present. Ads absent: campaigns are
mobile-only (desktop off), so expected on a desktop check.

| Query | MouDevPro live (top 10) | GSC card (28 d) | Map pack (top 3) |
| --- | --- | --- | --- |
| création site web casablanca | **not in top 10** | pos 25.8, 142 impr. (−45 %), 0 clicks | not in it — RYTHME (38 reviews), keyword-named agency (146), keyword-named agency (20) |
| développeur web casablanca | not in top 10 | pos 30.0, 102 impr. | not in it — 3 freelancers: Hicham.tech, Amine.ma, Mahjoub |
| création site web maroc | not in top 10 | pos 15.1, 214 impr. (+548 %) | not in it |
| création site web rabat | not in top 10 | pos 22.7, 193 impr. | not in it |
| création site web marrakech | not in top 10 | — | not in it |
| création site e-commerce casablanca | not in top 10 | pos 35.5, 116 impr. | — |
| hotel website marrakech (EN) | not in top 10 | — | — (vhynx.com #1 with a dedicated EN page) |
| prix site web maroc | #5 `/tarifs` | — | — |
| devis site web maroc | #1 `/tarifs` | — | — |
| freelance développeur web maroc | #5 `/` | — | — |
| développeur web rabat | #2 `/developpeur-web-freelance-maroc` | — | not in it |
| site e-commerce maroc | #2 `/ecommerce` (GSC avg 20.8) | pos 20.8, 101 impr. | — |
| site web riad marrakech | #3 blog hotel/riad | — | — |
| agence google ads casablanca | #9 `/google-ads` | — | — |

Competitors present in organic top 10 for **every** city: hostino.ma and rhillane.com (template
`/creation-site-web-<ville>/` pages). On-page depth is not the gap: `/casablanca` 2 278 words vs
rhillane 1 769, hostino 2 904; similar sections, FAQ, schema.

## The 11-17 drop — "création site web casablanca"

GSC by day and page:

- **Homepage**: position **1.0** on every day it appears, 2–18 impr./day until **11-16**, then ~0–1/day.
  A constant 1.0 is the **local pack** (GSC gives a pack result the pack's position; the GBP website
  link points to `/`). This is the "#1" recorded in memory — it was always the map pack, not organic.
- **`/casablanca`** (the real organic result): 11–25 until 11-16, **38–49** from 11-17.
- Query-level: positions 1–8 daily Sept → 11-16, then 27–49.

Two things changed on **11-09** (both took ~a week to take effect):
1. **GBP renamed** "creation site internet" → "MouDevPro – Développeur Web Freelance" (keyword removed
   from the business name). The homepage's pack impressions vanished 11-17 → the listing fell out of
   the 3-pack. Top-3 competitors carry keyword-stuffed names.
2. **Site deploy 11-09 22:27** (Last-Modified): homepage title "Casablanca **& Maroc**", intro now
   opens with "au Maroc". Goal ("création site web maroc" back to 1–3) **not met**: still 15–28 daily.

Most likely primary cause: (1), the pack loss. (2) is a confounder and failed its own goal.
Also consistent with the 11-25 diagnosis: non-Ads contacts fell while Ads stayed flat.

## Decisions (Mourad, 2026-11-27)

1. **GBP name stays "MouDevPro – Développeur Web Freelance"** (compliant). Win the pack back with
   reviews (19 vs 20–146 for the top 3), citations (`citations-checklist-2026-11-27.md`), business hours,
   weekly posts.
2. **Homepage reverted to the pre-11-09 version** (title + intro; `git diff 6a75b07^ -- src/pages/HomePage.jsx`
   is empty ignoring EOL). Title: "Création Site Web Casablanca dès 2 000 DH | Développeur Web Freelance Maroc".
   Removes one of three suspects; the 12-08 check now separates GBP/pack vs core update.

**Re-check 2026-12-08:** daily position for "creation site web casablanca" by page — homepage impressions
at position 1.0 returning = pack back; `/casablanca` back to 11–25 = organic recovered.
