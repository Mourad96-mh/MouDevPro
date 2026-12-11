# DRAFT — "prix-devis" ad group in the Casablanca campaign (2026-12-11)

Status: **draft, nothing applied.** Campaign Creation-site-web (23813215636), currently ad group
`creation-site-web-casablanca` (196306245539). Follows `structure-benchmark-2026-12-11.md` §3.2.

## 1. /tarifs on mobile (checked 12-11, 390 px viewport)

| Check | Result |
| --- | --- |
| H1 contains "Prix Création Site Web Maroc" + "dès 2 000 DH" | ✅ visible at once |
| Prices in the intro (2 000 / 3 000 DH, paiement après livraison, 7–10 jours) | ✅ above the fold |
| WhatsApp button "Devis gratuit — réponse en 24h" | ✅ above the fold (378 px) |
| Floating WhatsApp + call buttons | ✅ always visible |
| Pricing cards, "Demander ce pack" on each | ✅ first card starts at ~640 px |
| Every CTA fires the Ads conversion (`gtag_report_conversion`) + OCI ref | ✅ (`useConversion.js`) |
| Phone number in the hero | ⚠️ tiny (12 px text, low contrast), hard to tap; floating call button compensates |

GA4 (paid sessions landing on /tarifs, 11 Sep → 10 Dec): 18 sessions, 3 with a contact click (~17%), same rate as
/casablanca (41/260 ≈ 16%). **The page is not the problem.** The "0 conversions" on price keywords in Ads is a
small sample (~22 clicks) plus attribution.

## 2. What the search terms show

| Keyword | Search term that triggered it | Clicks |
| --- | --- | --- |
| [prix site web maroc] | création de site web maroc prix | 2 |
| [prix site web maroc] | prix site web maroc | 2 |
| "devis site web casablanca" (phrase) | **creation site web casablanca** | 2 |
| "prix site web casablanca" (phrase) | **creation site web casablanca** | 1 |
| "prix site web casablanca" (phrase) | **création site web casablanca** | 1 |

→ The two PHRASE "prix/devis … casablanca" keywords mostly catch **city searches with no price word** and send them
to /tarifs instead of /casablanca. That's a leak to fix regardless of the new group.

Keyword Planner volume (Morocco, FR, monthly avg): prix site web maroc 30; prix creation site web 10;
prix création site internet 10; combien coute un site web 10; prix site vitrine 10; tarif creation site web ~10;
prix site e-commerce maroc ~10; prix/devis site web casablanca, devis site web maroc, tarif site web maroc: too
small to report. **The whole price niche is ~60–100 searches/month.** Small, but these searchers already
accept paying.

## 3. New ad group: `prix-devis`

Same campaign and bidding. Final URL for all: `https://www.moudevpro.com/tarifs`. **All EXACT** (stops the leak).

| Keyword | Match | Origin |
| --- | --- | --- |
| prix site web maroc | EXACT | moved (117 impr, 15 clicks / 90d) |
| prix site web casablanca | EXACT | replaces the phrase version |
| devis site web casablanca | EXACT | replaces the phrase version |
| devis site web maroc | EXACT | moved |
| creation site internet moins cher | EXACT | moved |
| prix creation site web | EXACT | new (~10/month) |
| prix création site internet | EXACT | new (~10/month) |
| prix site vitrine | EXACT | new (~10/month) |
| tarif site web maroc | EXACT | new |
| tarif creation site web | EXACT | new |

Not added: "combien coute un site web" (question/research intent; add later if the group works).
Rabat keeps its own [devis site web maroc] → no change in Rabat.

## 4. New responsive search ad

Path: `moudevpro.com/tarifs/prix-site-web`

| # | Headline | Chars | Pin |
| --- | --- | --- | --- |
| 1 | Prix Site Web dès 2 000 DH | 26 | Position 1 |
| 2 | Prix Création Site Web Maroc | 28 | Position 1 |
| 3 | Devis Gratuit en 24h | 20 | — |
| 4 | Site Vitrine dès 2 000 DH | 25 | — |
| 5 | E-commerce dès 3 000 DH | 23 | — |
| 6 | Paiement Après Livraison | 24 | — |
| 7 | Zéro Acompte Demandé | 20 | — |
| 8 | Domaine + Hébergement Inclus | 28 | — |
| 9 | Tarifs Transparents | 19 | — |
| 10 | Livré en 7 à 10 Jours | 21 | — |
| 11 | Vous Parlez au Développeur | 26 | — |
| 12 | Qualité Agence, Prix Freelance | 30 | — |
| 13 | Devis Site Web Casablanca | 25 | — |
| 14 | Sans Frais Cachés | 17 | — |
| 15 | SEO et SSL Inclus | 17 | — |

Descriptions (limit 90):
1. Site vitrine dès 2 000 DH, e-commerce dès 3 000 DH. Domaine, hébergement et SSL inclus. (87)
2. Vous payez après la livraison, zéro acompte. Corrections incluses pendant 30 jours. (83)
3. Devis gratuit et détaillé sous 24h sur WhatsApp. Prix annoncé avant de commencer. (81)
4. Développeur freelance à Casablanca : qualité agence, prix freelance. Livré en 7 à 10 j. (87)

Every claim is on /tarifs: 2 000 / 3 000 DH, domaine + hébergement 1 an offerts, SSL, SEO, paiement après livraison,
zéro acompte, corrections 30 jours, 7–10 jours, devis 24h.
Price in H1 = experts' "self-qualify" rule: people who won't pay 2 000 DH don't click.

## 5. Apply plan (after approval)

1. validate_only: create ad group → 10 EXACT keywords → RSA.
2. Apply sequentially; verify with GAQL.
3. When the new ad is approved: **pause** (not remove) in 196306245539: [prix site web maroc], "prix site web casablanca"
   (phrase), "devis site web casablanca" (phrase), [devis site web maroc], [creation site internet moins cher].
   City searches then fall back to the city/generic keywords → /casablanca.
4. Log in `ads/CHANGELOG.md`.

## 6. Re-check 2027-01-08

- Search terms of the group: only price/quote searches.
- CTR ≥ 10% (price in the headline filters, CTR may drop; that's fine if contacts hold).
- Contact rate on /tarifs ≥ 15% (GA4), conversions from the group > 0.
- City searches ("creation site web casablanca") now land on /casablanca.

Optional site fix (no Ads impact): make the hero phone number bigger/higher contrast on /tarifs.
