# `/ecommerce`

**Target keywords** (§5.1): site e-commerce maroc · boutique en ligne casablanca
**Google Ads landing page** for `[site e-commerce maroc]`, `"site e-commerce casablanca"`,
`"site e-commerce rabat"`, `"site e-commerce marrakech"` (§11).

## Performance

| | Clicks | Impressions | CTR | Position |
| --- | --- | --- | --- | --- |
| Previous 28d | 1 | 65 | 1.54% | 26.38 |
| Current 28d | 3 | 218 | 1.38% | 25.45 |

Impressions more than tripled, clicks tripled, position stable. **One of only two money pages
trending clearly upward** (the other is `/rabat`).

## Top queries

| Query | Impressions | Clicks | Position |
| --- | --- | --- | --- |
| site e commerce maroc | 9 | 0 | 31.00 |
| vendre en ligne maroc | 5 | 0 | **23.20** |
| woocommerce maroc | 5 | 0 | 52.00 |
| site ecommerce maroc | 4 | 0 | 28.75 |
| متجر الكتروني المغرب | 4 | 0 | 53.25 |
| site e-commerce marrakech | 3 | 0 | **24.33** |

Query data covers only 72 of 218 impressions (33%) — two-thirds of this page's demand is in
withheld long-tail queries. The table understates it considerably.

## Diagnosis

**Healthy growth, still stuck on page 3.** The primary keyword `site e-commerce maroc` appears in
three spellings (`site e commerce maroc`, `site ecommerce maroc`, plus the hyphenated form in
withheld data) at positions 28–31. Nothing on page 1.

**The low query coverage is itself informative.** 33% coverage means this page attracts a wide,
thin long tail rather than a few concentrated head terms — typical for e-commerce service queries,
where searchers describe their specific situation. That is a content-depth opportunity: broad
topical coverage tends to reward pages that answer many adjacent questions.

**Three specific signals worth acting on:**

- **`vendre en ligne maroc` at 23.20** is the page's best position and is *not* a "site e-commerce"
  phrasing. It is outcome-framed — the searcher wants to sell online, not to buy a website. Root
  `CLAUDE.md` §8 explicitly prescribes leading with the outcome; this query confirms the audience
  thinks that way.
- **`woocommerce maroc` at 52.00** — the platform is named in the §8 differentiator phrases
  ("React, WordPress, WooCommerce — selon vos besoins") but the page is barely competitive for it.
  Platform-specific queries are lower-volume and much lower-competition.
- **`متجر الكتروني المغرب` at 53.25** — Arabic e-commerce demand hitting the **French** page. The
  Arabic pages (`/ar/`, `/ar/rabat`, `/ar/marrakech`) do not cover e-commerce at all, and §5.2
  lists `متجر إلكتروني المغرب` as a target. There is no Arabic e-commerce page to send this to.

## Actions

1. **Add outcome-framed copy around `vendre en ligne`** — its best-ranking term and its most
   natural framing for the audience.
2. **Build out platform coverage** — WooCommerce, and CMI payment integration which is the standard
   Moroccan concern. Low competition, high qualification.
3. **Consider Arabic e-commerce coverage.** §5.2 targets `متجر إلكتروني المغرب`; the query is
   landing on the French page at position 53. Per `style-guide.md`, you are the only structured
   Arabic competitor in this market — that advantage is unused here.
4. **Do not change the slug or the `#ecommerce` anchor** — four active Ads keywords and §10
   protects the anchor.
5. Re-measure in 4 weeks. Baseline: 218 impressions, 3 clicks, position 25.45.

---

## Update 2026-11-27

**Baseline (GSC 10-28 → 11-25):** 841 impressions, 4 clicks, avg position 29.6. Biggest queries:
`création site e-commerce maroc` (99 impr., pos 22), `ecommerce maroc` (121, pos 17),
`création site e-commerce casablanca` (59, pos 23), `site e commerce maroc` (71, pos 24),
`creation site e commerce marrakech` (30 + 26, pos 22–31). The blog guide outranks this page on
`creation e-commerce maroc` (12.8 vs 25) — mild cannibalisation, the guide links here already.

**Diagnosis:** copy and FAQ were already complete (COD, Shopify vs WooCommerce, steps, cities).
What was missing: **proof** (0 of the 4 live e-commerce stores shown) and **contextual links**
(Rabat, Marrakech, Freelance pages had none; only the nav, Casablanca and blog posts linked here).

**Applied:**
- Portfolio filtered to `E-commerce*` (Maison Déco, Nuance Art, Sweettools, Pour Bébés) with H2
  "Boutiques en ligne que j'ai créées au Maroc" — `Portfolio` got `tagPrefix` / `heading` / `intro` props.
- Keyword link from the e-commerce service card on /casablanca, /rabat, /developpeur-web-freelance-maroc
  (`ServicesSection linkEcommerce`; homepage deliberately untouched — freeze until 12-08).
- /marrakech: contextual link "création de site e-commerce à Marrakech".
- Stat corrected 20 M → 35,5 M internautes + 18 Md DH, linked to the stats article (was inconsistent with it).
- Title/H1/slug unchanged (Ads alignment, §10).

**Re-measure:** ~2026-12-27.
