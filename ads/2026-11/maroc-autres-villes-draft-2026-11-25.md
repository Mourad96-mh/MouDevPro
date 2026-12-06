# Draft — campaign "Maroc – autres villes" (2026-11-25)

Status: **APPROVED 11-25 (5 cities, 60 MAD/day, prices kept)**. To be created PAUSED after Mourad approves, then enabled on his go.
Structure decision: [lead-drop-diagnosis-2026-11-25.md](lead-drop-diagnosis-2026-11-25.md) + expert review (one shared
campaign for low-volume cities, one ad group per city; split a city out once it passes ~15 leads/month).

## 1. Demand (Keyword Planner, Morocco, avg monthly searches, last 12 months)

| City | Main searches | Total/month | Top-of-page CPC (low–high) |
| --- | --- | --- | --- |
| Tanger | creation site web tanger 320 · agence web tanger 90 | ~430 | 4.6–18 MAD |
| Agadir | agence web agadir 110 · création site web agadir 70 | ~190 | 3.9–15 MAD |
| Fès | agence web fes 70 · création site web fès 50 | ~150 | 4.5–14 MAD |
| Oujda | agence web oujda 40 | ~50 | 3–6 MAD |
| El Jadida | agence web el jadida 20 | ~30 | — |
| Meknès | ~20 | ~20 | 4–11 MAD |
| Tétouan | <10 | ~0 | — |

Tanger is the only big one (~45% of the total). Expect ~60–100 clicks/month in total.

## 2. Campaign settings (mirroring the 3 existing campaigns)

| Setting | Value |
| --- | --- |
| Name | Maroc-autres-villes |
| Type / networks | Search only: no search partners, no Display |
| Locations | Tangier 1009987, Fes 1029462, Agadir 1009973, Oujda 1009983, El Jadida 1029459 (Meknès + Tétouan dropped: ~20 and ~0 searches/month) — **Presence** |
| Languages | French, Arabic, English (same as the others) |
| Budget | **60 MAD/day** (≈1 800/month max; expected spend lower, demand is small) |
| Bidding | **Maximize conversions, no target** for the first 3–4 weeks; add tCPA once ≥15 conversions in 30 days |
| Conversion goals | Campaign-level: Contacts + Submit lead forms (same as the others) |
| Devices | Desktop −100%, tablet −100% (mobile only, same as the others) |
| Schedule | 07:00–24:00 every day |
| AI Max / broad match / auto-created assets | Off |
| Final URL | https://www.moudevpro.com/ (homepage: "Création site web au Maroc", dès 2 000 DH, paiement après livraison) |

## 3. Ad groups and keywords (exact [ ] and phrase " ")

One ad group per city, plus one generic group for buyer searches typed **inside** these cities without a city name.

| Ad group | Keywords |
| --- | --- |
| Tanger | [creation site web tanger] [création site web tanger] "agence web tanger" "developpeur web tanger" "développeur web tanger" "site web tanger" "création site internet tanger" "site e-commerce tanger" "prix site web tanger" |
| Agadir | same 9 patterns with "agadir" |
| Fès | same patterns with "fes" **and** "fès" |
| Oujda | same patterns with "oujda" |
| El Jadida | same patterns with "el jadida" |
| Maroc (générique) | [création site web maroc] [creation site web maroc] [prix site web maroc] [devis site web maroc] [prix création site web] [agence création site web] [développeur web freelance maroc] [site e-commerce maroc] |

No generic "creation de site web" / "création site internet" exact keywords: those are the ones that pulled DIY
traffic in Casablanca (see diagnosis §2).

## 4. Negatives (campaign level)

- Copy of the Casablanca campaign's negative list (DIY, jobs, competitors, free…), **minus** any negative containing
  tanger / fes / fès / agadir / meknes / oujda / jadida / tetouan (those were added to Casa on 11-25 and would block this campaign).
- City names of the other campaigns (phrase): casablanca, casa, rabat, marrakech, kenitra, salé, temara, mohammedia.

## 5. Ads: one responsive search ad per ad group ({C} = the city)

Headline 1 pinned to position 1 so the city always shows. All lengths checked (headlines ≤30, descriptions ≤90).

**Headlines**
1. Création Site Web {C}  ← pinned position 1
2. Développeur Web à {C}  (Maroc group: "Développeur Web au Maroc")
3. Site Web Pro dès 2 000 DH
4. 0 Acompte, Payé à la Livraison
5. Livré en 7 à 10 Jours
6. 100+ Sites Livrés au Maroc
7. Devis Gratuit Sous 24h
8. Parlez au Développeur Direct
9. Site Vitrine & E-commerce
10. Qualité Agence, Prix Freelance
11. Optimisé Google et IA
12. SEO Inclus, Site Rapide
13. Écrivez-moi sur WhatsApp
14. WordPress, React, WooCommerce
15. Site Multilingue & Réservation

**Descriptions**
1. Développeur web freelance : site vitrine ou e-commerce livré en 7 à 10 jours.
2. 0 acompte : vous payez seulement à la livraison. Site pro dès 2 000 DH, SEO inclus.
3. Vous parlez directement avec le développeur. Plus de 100 sites livrés au Maroc.
4. Travail 100% à distance pour {C}. Devis gratuit sous 24h sur WhatsApp.

Display path: moudevpro.com / creation-site / {city}

Every claim is already on the homepage (7 à 10 jours, paiement après livraison / zéro acompte, 100+ sites).
**Prices kept in ads (Mourad, 11-25):** no competitor shows a price in its ads, so the price differentiates.

## 6. Assets
Reuse the account's existing callouts and structured snippets. Sitelinks: all non-city-specific ones (not /casablanca, /rabat), price sitelinks included.

## 7. Launch and review plan
1. Create everything PAUSED (dry run first) → Mourad checks in the Ads UI (Chrome) → enable.
2. Day 7: search terms (DIY leaks), which cities spend.
3. Day 21–28: if ≥15 conversions in 30 days → add tCPA (~80 MAD); a city that passes ~15 leads/month gets its own campaign.
4. If Tanger alone brings leads → consider a /tanger landing page (better Quality Score).

## 8. Competitor check (live SERPs via Chrome, 2026-11-25)

| City | Paid ads | Who / what they say |
| --- | --- | --- |
| Tanger | 4 | Hostinger AI Builder (Arabic, "85% off, free domain, no code"), FlexiApps ("devis gratuit 24h, 150+ projets, 13+ ans"), CreaWebMax ("design sur mesure, SEO intégré, demandez votre devis"), Developer.ma ("N°1") |
| Agadir | **0** | No ads at all; map pack: agencies with 120 / 46 / 22 reviews |
| Fès | **0** | No ads at all; AI Overview loads; map pack: 61 / 45 / 27 reviews |

Organic messages: "SEO & IA", "un seul interlocuteur" (rouguitech, Tanger, freelance), "devis gratuit 24h", "N°1",
multilingual / réservation (Fès riads, Agadir hotels). No competitor ad shows a price. Prices appear only on their pages
(Tanger: ghalimejber dès 2 000 DH, rouguitech dès 3 100 MAD HT, Rhillane dès 3 500 MAD).
After this check: + "Optimisé Google et IA" and "Site Multilingue & Réservation"; price kept (Mourad's decision).
