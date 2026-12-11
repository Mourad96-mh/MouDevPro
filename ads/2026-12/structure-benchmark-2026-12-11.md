# Account structure vs expert practice (2026-12-11)

Question (Mourad): how do Google Ads experts structure campaigns for this industry (web design / local
service lead gen), and how does ours compare? Read-only — nothing changed.

Sources (2025–2026): Google Ads Help — [high-quality leads](https://support.google.com/google-ads/answer/13489421),
[PMax lead gen](https://support.google.com/google-ads/answer/13775965), [shared budgets / portfolio](https://support.google.com/google-ads/faq/10286469);
[lionelz — local services 2026](https://lionelz.com/en/blog/google-ads-for-local-businesses/);
[PlanConversion — call-first setup](https://www.planconversion.com/blog/google-ads-for-local-service-businesses);
[Space Ads — calls, leads, booked jobs](https://www.spaceads.agency/blog/google-ads-for-local-businesses-home-services-contractors);
[simplydigitalmarketing](https://simplydigitalmarketing.co/google-ads-for-local-service-businesses/);
[logicalgecko — small budget](https://logicalgecko.com/blog/google-ads-for-small-business);
[David Bitton](https://www.davidmbitton.com/blog/google-ads-for-small-business/);
[thestacc — web design agencies](https://thestacc.com/blog/google-ads-for-web-design-agencies);
[Graphed — web design agency structure](https://www.graphed.com/blog/google-ads-for-website-design-agency) and
[web design](https://www.graphed.com/blog/google-ads-for-web-design);
[ecomclips — low conversion volume](https://ecomclips.com/blog/google-ads-strategy-for-low-conversion);
[kihanmarketing](https://kihanmarketing.com/how-to-generate-more-leads-with-google-ads-and-web-design/).

Account data: GAQL, 2026-09-11 → 12-10 (90 days), enabled campaigns.

## 1. Our structure today

| Campaign | Bidding | Budget/day | Cost 90d | Clicks | Conv. | Conv./month |
| --- | --- | --- | --- | --- | --- | --- |
| Creation-site-web (Casa) | Max conv., tCPA 100 | 400 | 11 474 | 805 | 123 | ~41 |
| creation-site-web-rabat | Max conv., tCPA 80 | 200 | 3 088 | 281 | 52 | ~17 |
| creation-website-marrakech | Max conv., tCPA 80 | 80 | 275 | 27 | 4 | ~1 |
| google-ads-casa | Max clicks | 100 | 435 | 70 | 9 | ~3 |
| Maroc-autres-villes | Max clicks | 100 | 118 | 15 | 3 | ~1 |

- Ad groups: Casa campaign = 1 group with ~35 keywords (90% of its spend) + E-commerce group.
  Rabat, Marrakech, google-ads = 1 group each. Autres villes = 1 group per city (4 active, ~30–40 impr each).
- Match types: 92 exact + 106 phrase, **no broad**. Search partners off, Display off.
- Location: **Presence** on all. Devices: mobile only (desktop/tablet −100%). Schedule: 7h–24h, 7 days.
- Conversions (since 12-11): primary = Lead Qualifié (OCI) 400, Formulaire 200, Contact WhatsApp/phone tap 20;
  Client Signé secondary. ~150 negatives incl. DIY + AI builders. PMax paused.
- Note: Marrakech and Maroc-autres-villes are **ENABLED** in the API today (memory said paused 11-26).

## 2. Comparison

| # | Expert practice | Ours | Verdict |
| --- | --- | --- | --- |
| 1 | **Search first** for local services; PMax/Smart only later, with control | Search only, PMax paused | ✅ aligned |
| 2 | **Phrase + exact** until tracking is reliable; broad only with Smart Bidding + good conversion data | Phrase + exact | ✅ aligned |
| 3 | **Presence** targeting when you serve a defined area | Presence | ✅ aligned |
| 4 | Negatives from day 1: free, DIY, template, builder, cheap, jobs, course | ~150 incl. DIY + AI builders (11-25, 12-11) | ✅ aligned |
| 5 | **Price in headlines** to self-qualify clicks | "Site Vitrine dès 2 000 DH", "Paiement après livraison" | ✅ aligned |
| 6 | **Ad groups by intent/service, one landing page each** (city+service / price / e-commerce / generic) | 35 mixed keywords in one Casa group: generic, national, city, English, landing page → mostly /casablanca | ❌ **main gap** (draft fixes the city part) |
| 7 | **Split campaigns by area only if business differs**; otherwise consolidate so each campaign has data. Small budgets: ~2 campaigns max | 5 campaigns; Marrakech, autres villes, google-ads get 1–3 conv./month each | ⚠️ too fragmented for 3 of 5 |
| 8 | Bidding by volume: **<15 conv./month → max clicks/max conv.; 15–29 → max conv.; 30+ → tCPA** | Casa 41/mo tCPA ✅; Rabat 17/mo with tCPA ⚠️; small ones max clicks ✅ | mostly OK, Rabat tCPA tight |
| 9 | **Bid on what predicts revenue**: real calls (min duration), then qualified leads via offline import; value-based bidding when ≥15 qualified/month | Main signal = WhatsApp/phone **taps** (~41/mo in Casa) vs ~5 interested clients in 3 months. OCI live, qualified now primary | ⚠️ **biggest quality gap** — see 3.1 |
| 10 | Conversion **values only steer bidding on value-based strategies** (Max conv. value / tROAS) | Values set (400/200/20) but strategy = Max conversions → **every conversion counts as 1**, values ignored | ⚠️ values have no effect today |
| 11 | **Ad schedule = when you can answer** | 7h–24h daily | ❓ check conversions by hour first |
| 12 | Shared budget / **portfolio bid strategy** to pool data across same-goal campaigns | None | 💡 opportunity |
| 13 | **Vertical ad groups** (restaurants, clinics, riads…) with matching portfolio pages | Only Marrakech hotel/riad keywords | 💡 optional, volume unknown in Morocco |
| 14 | Separate / capped bids for price-sensitive terms ("moins cher", "pas cher") → price page | [creation site internet moins cher] → /casablanca | minor |
| 15 | Brand campaign | None (brand searches tiny, organic #1) | fine to skip |

## 3. What to change (proposals, each needs approval)

### 3.1 Fix the signal before the structure (highest impact)
- Experts' rule: under 15 qualified leads/month, bid on **all real leads**, track qualified as secondary;
  at 15+, bid on qualified. Ours: ~41 taps/month but very few qualified → Max conversions mostly learns from taps.
- Make "Lead Qualifié" mean **"a real conversation about a project"** (not "likely to sign"), and log every one in
  the Sheet → OCI. Target ≥15/month. That's a sales-routine change (strategy §4 A), not an Ads change.
- When qualified ≥15/month for 2 months: switch Casa + Rabat to **Maximize conversion value** so the
  400/200/20 values finally steer bids, and consider making the tap secondary.
- Until then: leave values as they are (harmless) but don't expect them to change bidding.

### 3.2 Restructure ad groups by intent (Casa campaign) — 4 groups, 1 page each
| Ad group | Keywords (examples) | Landing |
| --- | --- | --- |
| casablanca-ville (**draft ready**) | création site web casablanca, développeur web casablanca, web developer casablanca | /casablanca |
| prix-devis | prix site web maroc, prix/devis site web casablanca, devis site web maroc, … moins cher | /tarifs |
| creation-site-generique | creation de site web, conception des sites web, création site web maroc, entreprise de conception… | / (homepage, per CLAUDE.md §11) |
| E-commerce Casablanca (exists) | creation site e-commerce, boutique en ligne | /ecommerce |
| (english, small) | web developer morocco, website design morocco | / or /en |

Do it in steps: city group first (draft), then prix-devis, check 2 weeks, then generic.
**Final URL caution:** generic keywords currently go to /casablanca; CLAUDE.md §11 maps them to `/`. Decide per QS data
before switching — no change without approval.

### 3.3 Consolidate the thin campaigns
- Marrakech (1 conv./month) + Maroc-autres-villes (1/month): merge into one "Maroc-hors-Casa-Rabat" campaign with
  ad groups per city/vertical (hotel/riad group keeps /marrakech), or keep paused. Two thin campaigns never exit learning.
- Or the lighter option: a **portfolio Max-conversions strategy** shared by Casa + Rabat + Marrakech so they pool
  conversion data without restructuring. Lowest risk, reversible.
- Rabat at ~17 conv./month: experts would run Max conversions **without** a tCPA, or loosen tCPA 80 → 100,
  if rank-lost IS stays ~30%.

### 3.4 Small checks
- Conversions by hour of day (last 90 days) → cut hours where nobody answers WhatsApp (e.g. 23h–24h) only if data shows waste.
- Check that call/WhatsApp conversion counts "one per click" (not every tap).
- Assets audit (call, sitelinks, callouts, structured snippets) — not read in this pass.

## 4. Summary

Settings hygiene (Search-only, phrase/exact, Presence, negatives, price in ads) already matches expert practice.
The gaps are elsewhere:
1. **Signal**: bidding learns from taps, not clients; values don't steer Max conversions.
2. **Ad group structure**: one mixed group of 35 keywords in the main campaign.
3. **Fragmentation**: 3 of 5 campaigns too thin to learn.

Order: 3.1 (sales routine, no Ads change) → 3.2 city group (draft ready) → 3.3 portfolio strategy → 3.2 next groups.
