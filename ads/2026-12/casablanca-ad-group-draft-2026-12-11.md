# DRAFT — dedicated "Casablanca city" ad group (2026-12-11)

> **Update 2026-12-11 (after Mourad's remark):** this is an ad group *inside* the existing Casablanca campaign,
> not a new campaign. Since that campaign is already geo-targeted to Casablanca, the city keywords are only ~6% of
> its impressions (439 of 7 452). Lower priority than first stated; the price/quote split (0 conversions on
> ~296 MAD in 90 days) and the generic group carry more weight. See structure-benchmark §3.2.

Status: **draft, nothing applied.** Campaign Creation-site-web (23813215636). Follows
`auction-insights-playbook-2026-12-11.md` §3.1. Data: GAQL 2026-09-11 → 12-10 (90 days).

## Why

- Today one ad group (`creation-site-web-casablanca`, 196306245539) holds ~35 keywords: generic
  ("creation de site web", "conception des sites web"), national ("création site web maroc"),
  English ("web developer morocco"), price (→ /tarifs) and Casablanca city. One ad serves them all.
- That ad (830058558400, strength AVERAGE) pins **two** H1 options ("Création Site Web Casablanca" /
  "Développeur Web à Casablanca"), so for "création site web casablanca" Google may show the developer
  headline, and for generic searches the H1 says Casablanca when the user didn't.
- Result: [création site web casablanca] QS 4, [creation site web casablanca] QS 5, both with
  **expected CTR below average**, and 27–48% of impressions lost to rank.
- The landing page is already aligned: /casablanca title and H1 contain "Création Site Web (à) Casablanca",
  first paragraph says "création de site web à Casablanca" + price + devis 24h. **No site change needed.**

## New ad group: `casablanca-ville`

Same campaign, same bidding (campaign tCPA / max conversions; ad group CPC bid ignored).
Final URL for all: `https://www.moudevpro.com/casablanca`.

| Keyword (moved from 196306245539) | Match | Impr. 90d | Clicks | Conv. |
| --- | --- | --- | --- | --- |
| création site web casablanca | EXACT | 39 | 3 | 1 |
| creation site web casablanca | EXACT | 64 | 3 | 0 |
| creation site internet casablanca | EXACT | 0 | 0 | 0 |
| site web casablanca | EXACT | 7 | 0 | 0 |
| agence site web casablanca | EXACT | 21 | 3 | 0 |
| agence web casablanca | EXACT | 7 | 0 | 0 |
| développeur web casablanca | PHRASE | 190 | 18 | 3 |
| développeur web casablanca | EXACT | 8 | 1 | 0 |
| developpeur web casablanca | EXACT | 0 | 0 | 0 |
| web developer casablanca | PHRASE | 99 | 11 | 1 |
| website design casablanca | PHRASE | 4 | 0 | 0 |
| **Total** | | **439** | **39** | **5** |

Kept in the old group on purpose: "prix site web casablanca" and "devis site web casablanca" (→ /tarifs,
price intent), all generic/national keywords, e-commerce keywords (own group already).

## New responsive search ad

Path: `moudevpro.com/casablanca/creation-site`

**Headlines** (limit 30, all checked):

| # | Headline | Chars | Pin |
| --- | --- | --- | --- |
| 1 | Création Site Web Casablanca | 28 | **Position 1** (only H1 option) |
| 2 | Site Vitrine dès 2 000 DH | 25 | Position 2 |
| 3 | Paiement Après Livraison | 24 | Position 2 |
| 4 | Développeur Web Casablanca | 26 | — |
| 5 | Site Web à Casablanca | 21 | — |
| 6 | Livré en 7 à 10 Jours | 21 | — |
| 7 | Devis Gratuit Casablanca | 24 | — |
| 8 | Vous Parlez au Développeur | 26 | — |
| 9 | Sans Agence ni Intermédiaire | 28 | — |
| 10 | Qualité Agence, Prix Freelance | 30 | — |
| 11 | Réponse WhatsApp en 24h | 23 | — |
| 12 | Web Developer Casablanca | 24 | — |
| 13 | Alternative à une Agence Web | 28 | — |
| 14 | SEO Inclus, Site Rapide | 23 | — |
| 15 | Pour PME et Commerces Casa | 26 | — |

**Descriptions** (limit 90):

1. Création de site web à Casablanca : vitrine dès 2 000 DH, livré en 7 à 10 jours. (80)
2. Vous parlez directement avec le développeur. Pas d'agence, pas d'intermédiaire. (79)
3. Vous payez après la livraison. Site rapide, mobile et optimisé Google (SEO inclus). (83)
4. Devis gratuit sous 24h sur WhatsApp. Décrivez votre projet, je vous réponds. (76)

Notes:
- One H1 pin = the exact query → highest relevance for the money keyword. "Développeur Web Casablanca"
  is unpinned so Google can still use it as H2/H3 for developer searches.
- Pinning lowers the "ad strength" label; that's expected and fine (strength is not a ranking factor).
- Copy follows CLAUDE.md: first person, no "nous", no superlatives, prices = site (2 000 DH vitrine,
  7–10 jours, paiement après livraison, devis 24h).
- "Agence web casablanca" searches get "Alternative à une Agence Web" / "Sans Agence ni Intermédiaire" —
  honest freelance positioning, not pretending to be an agency.

## How it would be applied (after approval)

1. **Dry run** (validate_only): create ad group → add 11 keywords → create RSA.
2. **Apply** sequentially (no parallel batches — CONCURRENT_MODIFICATION lesson).
3. **Keep the old copies live** until the new ad is approved (usually < 1 day), then **pause** (not remove)
   the 11 old keywords in 196306245539, so there's no gap and it's reversible.
4. Verify with GAQL, log in `ads/CHANGELOG.md`.

## How we judge it (re-check 2027-01-08, ~4 weeks)

- QS of [création site web casablanca] ≥ 6, expected CTR "average" or better.
- Lost IS (rank) on these keywords < 25% (now 27–48%).
- CTR of the group ≥ old 8.9% (39/439); cost per conversion not worse than campaign average.
- Caveat: low volume (~440 impressions / 90 days ≈ 150/month) → QS signal will be slow; judge on QS
  components first, conversions second.
