# SEO status — 2026-12-06

Sources: GSC (property `https://www.moudevpro.com/`), GA4 (organic + AI Assistant), live Google in Chrome
(`gl=ma&hl=fr&pws=0`, signed in: "not in top ~9" is reliable, a found position may be flattered), URL inspection, curl.
Baseline: `serp-check-2026-11-27.md`.

## 1. Traffic (28 d 11-07 → 12-04 vs 10-10 → 11-06)

| | Before | Last 28 d |
| --- | --- | --- |
| GSC clicks (all countries) | ~48 | ~37 |
| GSC impressions | ~10 600 | ~7 500 |
| GA4 organic + AI sessions | ~61 | ~44 |
| GA4 key events from organic | 8 | 3 |
| Site avg position (daily) | 15–25 | 25–35 since 11-24 |

By page (impressions, position before → after): `/` 2 817 → 1 493, 11.3 → 15.9 · `/ecommerce` 1 628 → 753, 27 → 32 ·
`/casablanca` 1 017 → 621, 38 → 44 · `/tarifs` 534 → 308, 28 → 29 · `/developpeur-web-freelance-maroc` 752 → 395, 35 → 33 ·
`/rabat` 382 → 218, 27 → 27 · `/marrakech` 128 → 115, 20 → 19 · **`/europe` 144 → 798, pos 12** · `/canada` 460 → 534.

## 2. The 12-08 re-check, done early: "creation site web casablanca"

- Homepage (= Google Business Profile in the map pack, pos 1.0): 2–18 impressions/day until 11-16, then 1 impression on 11-18, 11-22, 11-24, **none since**.
- `/casablanca` (organic): 13–25 until 11-16 → **40–56** since 11-17, no recovery.
- Live 12-06: map pack = 3 agencies with 20 / 146 / 35 reviews and keyword names; MouDevPro not in it.

## 3. Live SERP per service (12-06)

| Query | Page | MouDevPro | Top competitors |
| --- | --- | --- | --- |
| création site web maroc | / | not in top 8 (AI Overview) | hostino, rhillane, website.ma, ranklymedia |
| création site web casablanca | /casablanca | not in top 8, not in pack | rhillane, creationsiteweb.ma, monkeylab, void.ma |
| développeur web casablanca | /casablanca | not in top 9 | job boards + hicham.tech |
| agence web casablanca | /casablanca | not in top 8 | rhillane, vhynx, void.ma, elevenmedia |
| création site web rabat | /rabat | not in top 8 | rhillane, hostino, tcagency, helloworld |
| création site web marrakech | /marrakech | not in top 9 (AI Overview) | vhynx, redcityweb, monarkit |
| site web riad marrakech | blog | not in top 8 (was #3 on 11-27) | riad sites |
| création site web tanger | — (no page) | not in top 8 | hostino, rhillane, rouguitech |
| site e-commerce maroc | /ecommerce | not in top 8 (was #2 on 11-27, AI Overview) | jobsquare, jumia, naps, agence47 |
| prix site web maroc | /tarifs | not in top 9 (was #5) | connectme, websuccess, dotma, vhynx |
| devis site web maroc | /tarifs | not in top 9 (was #1) | dotma, vhynx, apexdigital, void.ma |
| site vitrine maroc | /services | not in top 9 | site-vitrine.ma, yodasof, webotic |
| refonte site web maroc | /services | not in top 9 | refontesiteinternet, monarkit, devaga |
| développeur web freelance maroc | / | **#5 (/about)** | indeed, heddoun, hicham.tech |
| agence google ads casablanca | /google-ads | not in top 9 (was #9) | hostino, sea.ma, vhynx, redbox |
| agent ia entreprise maroc | /agents-ia | not in top 9 | botoologia, clarodigi, tcagency |

11-27 positions came from a personalised check; today's are with `pws=0`, so part of the "drop" is method.
rhillane.com and hostino.ma (template `/creation-site-web-<ville>` pages) are top 3 on almost every city query.

## 4. Technical

- `/casablanca`, `/tarifs`, `/services`: indexed, canonical OK, crawled 11-24 → 12-06.
- Breadcrumb schema: item "Unnamed item" on all 3 pages (missing `name`): minor fix.
- **Live site = deploy of 2026-11-09 22:27** (Last-Modified on /, /casablanca, /tarifs). Homepage title is still
  "Casablanca & Maroc" → the 11-27 revert and every later local change (10 modified files in `src/`) are **not deployed**.

## 5. Verdict

Organic is down and still sliding: fewer impressions, positions 25–35, out of the map pack since 11-17.
Pages are indexed and healthy: the problem is ranking strength (reviews, links, local signals), not crawling.
The only buyer query where MouDevPro is still visible is "développeur web freelance maroc".

## 6. Next steps (proposed, nothing applied)

1. Deploy the pending build (`npm run build` + upload `dist/`), after reviewing the 10 modified files.
2. Map pack: GBP reviews (19 vs 20–146), citations checklist (`.claude/skills/backlinks/output/citations-checklist-2026-11-27.md`), weekly posts.
3. Links: the backlinks skill (stats article + guest posts); rhillane/hostino win on authority.
4. Fix breadcrumb `name`.
5. Re-check after the November core update fully settles (GSC daily, same queries, `pws=0`).

## 7. Other services: AI agents, automation, Google Ads (12-06)

Keyword Planner, Maroc / Casablanca, avg monthly (12 months to Oct 2026), trend first 3 → last 3 months:

| Keyword | Maroc | Casa | Trend |
| --- | --- | --- | --- |
| agence ia maroc | 210 | 90 | **0 → 390** (new, fast growth) |
| agent(s) ia | 260 | 50 | 170 → 320 |
| intelligence artificielle maroc | 170 | 30 | flat |
| chatbot whatsapp | 90 | 20 | falling |
| crm maroc | 320 | 50 | flat |
| n8n / zapier (tool names, mostly DIY) | 14 800 / 1 900 | 2 400 / 320 | falling |
| agent ia maroc, création agent ia, automatisation *, chatbot maroc, consultant/développeur/freelance ia maroc | 0–10 each | | |
| agence google ads maroc (from §8 of the Ads review) | 140 | 30 | |

Live SERP (`pws=0`): "agence ia maroc" = AI Overview + 9 agency/blog pages (clarodigi, void.ma, n0.ma, 2magency, botoologia,
tcagency…), **0 ads**. "agent ia maroc" = botoologia, clarodigi, karizma, tcagency…, 0 ads.
"automatisation whatsapp entreprise maroc" = kamaweb, digitgrow, wasel, botoologia, sawtia (darija)…, 0 ads.
MouDevPro: not in top 9 on any. GSC /agents-ia since 09-01: 15 impressions, 0 clicks ("agent ia maroc" pos 55).
