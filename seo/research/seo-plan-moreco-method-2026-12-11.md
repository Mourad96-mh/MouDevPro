# SEO plan — the MORECO method applied to moudevpro.com (2026-12-11)

Mourad: "the strategy we follow for moreco website is good" → reuse it here. Source: the MORECO project's notes
(keyword baseline, Casem teardown, metadata pass, twice-weekly articles + GBP, listings, Monday report).

## What made MORECO work, and where MouDevPro stands

| # | MORECO step | MouDevPro today | To do |
| --- | --- | --- | --- |
| 0 | Ship every change fast (zip after each batch) | **Live site = build of 2026-11-09** (checked 12-11: Last-Modified on /, /casablanca, /tarifs, /agents-ia). Homepage revert of 11-27, /agents-ia rewrite, phone fix: not live | `npm run build` + upload `dist/`, then resubmit sitemap |
| 1 | **Fixed list of ~100 client searches** (intent + target page + position + #1 site), CSV, rechecked every 2–4 weeks with `gl=ma&pws=0` | Ad-hoc checks (11-27: 14 queries, 12-06: 16) | Build `data/gsc/mots-cles-clients-2026-12-11.csv` (~80 searches; raw evidence lives in `data/`, per seo/CLAUDE.md): city × service, price, question/problem, niche (riad, restaurant, clinique, e-commerce), EN |
| 2 | **#1 competitor teardown** (Casem: titles with search words + "Maroc/Prix", one page per formula/crop) | rhillane.com + hostino.ma top 3 on almost every city query; not torn down yet | Teardown: titles, page-per-city/service template, word count, schema, links |
| 3 | **Metadata pass** (titles/descriptions aligned to searches + place) — no visible-text risk | Titles mostly aligned (CLAUDE.md §7) | Fix only the gaps the baseline shows; respect Ads alignment (§5.4) |
| 4 | **2 articles/week (Mon + Thu)** on problem/question searches, place name in the title, linking to the product page | 10 blog posts, no rhythm | 2/week for 4 weeks: question searches with impressions but pos 25–45 (e.g. "combien coûte un site internet au maroc" pos 44, "comment vendre en ligne maroc" 22, "site web restaurant/clinique casablanca") → link to /tarifs, /ecommerce, city pages |
| 5 | **Each article = 1 GBP post** same day (photo, link with utm) | GBP weekly posts planned 11-09, out of the map pack since 11-17, 19 reviews vs 20–146 | Post each article on GBP; review push (ask every delivered client) |
| 6 | **Indexing requests** after each publish (~10/day, by hand in GSC) | Not routine | After each deploy: request indexing of changed pages |
| 7 | **Listings** (Kompass, Kerix, Telecontact, annuaires) | Checklist exists (`.claude/skills/backlinks/output/citations-checklist-2026-11-27.md`) | Work through it, 3–5 per week |
| 8 | **Monday report**: GSC impressions/positions non-brand, baseline moves, what shipped | seo-status files, irregular | Short Monday note in `seo/research/` |

## Order

1. Deploy (Mourad: build + upload). 2. Baseline CSV (Claude, GSC + live Chrome checks, stop at first CAPTCHA).
3. rhillane/hostino teardown. 4. Article calendar (8 topics) + first 2 articles. 5. Then the weekly rhythm (articles +
GBP + indexing + listings + Monday note); full baseline recheck ~2027-01-08.

## Expectations (as told for MORECO)

Question/long-tail searches: page 1 in 2–6 weeks after publishing + indexing. Short city terms
("création site web casablanca") need reviews, citations and links over months; the map pack is the bigger prize there.

---

## Baseline 2026-12-11: first results (step 1, partial)

File: `data/gsc/mots-cles-clients-2026-12-11.csv` (89 searches). Live Google check done for the
**43 highest-volume searches** (`hl=fr&gl=ma&pws=0`, top 10 organic, no CAPTCHA hit). The other
**46 rows still say "à vérifier"**: next session resumes at "site web salle de sport", the 44th row
in volume order.

- **In the live top 10 only twice out of 43:** "développeur web maroc" #5 (/developpeur-web-freelance-maroc)
  and the brand "moudev" #1. Every money search (création site web casablanca / maroc / rabat / marrakech,
  prix, e-commerce) is outside the top 10.
- **In the local pack (Maps)** for "développeur web casablanca" and "création site e-commerce casablanca":
  the GBP profile is pulling its weight where the website is not.
- **Who holds the top 3:** rhillane.com (13 of 43 searches), hostino.ma (6), vhynx.com (6), Indeed (6, on
  every "développeur web …" search, which is job-seeker intent), websuccess.ma / connectme.ma / monkeylab.ma /
  void.ma (4 each). This confirms rhillane + hostino as the teardown targets (step 2).
- **Price searches** (prix site web maroc, combien coûte…, pas cher, prix e-commerce): held by
  websuccess.ma, connectme.ma and dotma.ma, mostly blog-style price guides. Our /tarifs and the price article
  aren't in the top 10.
- **Biggest volumes where we are absent:** création site web maroc (1,000/mo), agence web casablanca (720),
  ecommerce maroc (720), création site web marrakech (590), agence ia maroc (260), création site web tanger (210),
  création site web casablanca (210).
- **AI Overview on ~80% of the searches checked**: being cited there is a goal in its own right (backlinks skill,
  LLM citation-gap workflow).
- **GSC average position vs live:** GSC shows 12–20 for the city searches; live (non-personalised, Morocco)
  we're past 10. The live column is the honest baseline.
