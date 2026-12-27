# Google Ads — change log

Every change made **to the live account** (customer 528-046-9672), newest first. Analysis and plans
live in the dated folders; this file only records what actually changed, when, how, and why.

Rule (since 2026-10-30): read-only by default. A change is applied only after Mourad approves that
specific change set, always after a `validate_only` dry run, then re-read to verify.
"Via" = API (through Claude/Composio), Web (Google Ads interface) or App (mobile app).

---

## 2026-12-27 (3) — 7 negatives removed: they blocked likely buyers (via API, approved)

Why: review of all negatives against search terms with clicks, May 1 → Dec 26 (visible terms only). Mourad: "go ahead".
Validate-only OK, applied one batch at a time, verified via GAQL.
- **Removed, Casablanca:** EXACT wordpress woocommerce (added by mistake the same day in (2): only 2 weeks had been checked;
  12 clicks, 159 MAD, 5 contacts since May). EXACT woocommerce wordpress stays (0 contacts).
- **Removed, Casablanca + Rabat + Maroc-autres-villes:** EXACT site internet (brought a qualified lead in Marrakech 12-14).
- **Removed, google-ads-casa › Ad group 1:** PHRASE marketing digital, agence marketing, agence de marketing. They routed
  searches to ad group "Marketing digital Casablanca", now paused, and blocked the group's own keyword
  "marketing digital casablanca" (signed client, click 12-12, via a close variant).
- Rollback: re-add the 7 negatives. Watch google-ads-casa spend (Max clicks, 100 MAD/day): more marketing searches expected.
- **Not changed, planned test on 2027-01-08 (needs approval):** remove PHRASE créer + creer in Casablanca only, keep comment /
  gratuit. Since May (Casa, Rabat, Marrakech): créer/creer terms 83.5 contacts at 46 MAD, [site web] 34 at 63 MAD, unblocked
  terms 175 at 81 MAD. Contacts are taps; qualified leads only tracked since 11-19, so judge the test on qualified leads.

---

## 2026-12-27 (2) — Casablanca: 6 DIY e-commerce negatives, 5 old price keywords paused (via API, approved)

Why: Dec 12–26, ~113 of 650 MAD went to DIY/platform searches in the E-commerce ad group (builder store, wordpress products,
storeep, alibaba…) with 0 contacts. Price keywords: step 2 planned on 12-11 (3), RSA 834449322925 and its 10 keywords now
APPROVED. Mourad: "yes apply those two". Validate-only OK, applied one batch at a time, verified via GAQL.
- **Campaign negatives** (23813215636): PHRASE builder store (`~364309625677`), website store (`~37625582`), storeep
  (`~2394588034534`), wordpress products (`~471951747785`); EXACT woocommerce wordpress (`~63563963314`), wordpress
  woocommerce (`~59808762629`). The last two are exact so "développeur wordpress woocommerce …" can still match.
- **Paused** in 196306245539 (now only in `prix-devis`): [prix site web maroc], "prix site web casablanca",
  "devis site web casablanca", [devis site web maroc], [creation site internet moins cher].
- Not changed: phrase "creation site e-commerce" (14 clicks, 145 MAD, 0 conv. Dec 12–26) → decide on 01-08.
- Rollback: re-enable the 5 keywords, remove the 6 negatives.
- Re-check 2027-01-08: price searches served by prix-devis → /tarifs, DIY share in E-commerce, Casa impressions.

---

## 2026-12-27 — Marrakech: tourist searches blocked, riad keyword phrase → exact (via API, approved)

Why: Dec 12–26, ~150 of 538 MAD (28%) went to hotel/riad guest searches (riad marrakech 73, riad deluxe marrakech 26,
hotel marrakech 23, hotel in marrakech 18, riad mabrouk marrakech 10) with 0 contacts; auction insights showed booking.com
(32% IS), airbnb.com (13%) and hotels.com as "competitors". Mourad: "go ahead". Validate-only OK, applied one batch at a
time, verified via GAQL.
- **Keywords** (ad group 196674249776): PHRASE "site web riad marrakech" (`~2473094046858`: 8 clicks, 127 MAD, 1 conv.
  Dec 12–26) **paused**; EXACT [site web riad marrakech] added (`~2518481268873`) → /marrakech.
- **Campaign negatives, EXACT** (campaign 23821500404): hotel marrakech (`~98884303`), riad deluxe marrakech
  (`~416377879593`), riad mabrouk marrakech (`~28012258238`). Exact on purpose: a phrase negative "riad marrakech" would
  block "site web riad marrakech" too.
- Rollback: re-enable the phrase keyword, pause the exact one, remove the 3 negatives.
- Re-check 2027-01-08: no more hotel/riad guest searches (exact close variants can still leak), booking.com share down.

---

## 2026-12-11 (4) — Portfolio bid strategy for Casa + Rabat + Marrakech (via API, approved)

Why: `2026-12/structure-benchmark-2026-12-11.md` §3.3 (Rabat ~17 and Marrakech ~1 conv./month are too thin to learn alone;
a portfolio pools conversion data without restructuring). Mourad: "apply the shared bid strategy". Validate-only OK, applied
as one atomic batch, verified via GAQL.
- **Created** portfolio `Portfolio - Max conv - sites web (Casa/Rabat/Marrakech)` (12384877347): MAXIMIZE_CONVERSIONS,
  target CPA **100 MAD**.
- **Attached:** Creation-site-web 23813215636 (was own Max conv. tCPA 100 → unchanged target), creation-site-web-rabat
  23807542767 (was tCPA 80 → 100, looser), creation-website-marrakech 23821500404 (was tCPA 80 → 100).
  Reason for 100: Casa = ~77% of spend; 90-day blended CPA of the three ≈ 83 MAD (Casa 93, Rabat 59, Marrakech 69).
- Budgets unchanged (400 / 200 / 80 per day, still separate). google-ads-casa and Maroc-autres-villes not touched
  (Max clicks; both show LIMITED_BY_CPC_BID_CEILING).
- Rollback: set each campaign back to its own Max conversions (tCPA 100 / 80 / 80) and remove the portfolio.
- Expect a learning period of ~1–2 weeks. Watch at the 12-18 check: Rabat CPA (was 59) and CPC must not jump; if Rabat
  CPA > 90 for 2 weeks, take Rabat back out.

---

## 2026-12-11 (3) — New ad group "prix-devis" in Creation-site-web (via API, approved)

Why: `2026-12/prix-devis-ad-group-draft-2026-12-11.md` (phrase "prix/devis site web casablanca" mostly matched city searches
like "creation site web casablanca" and sent them to /tarifs; price searches mixed into a 35-keyword group). /tarifs checked
on mobile first: fine (CTA above the fold, conversions fire, ~17% contact rate in GA4). Mourad: "yes apply the prix-devis
ad group". Validate-only OK, applied as one atomic batch, verified via GAQL.
- **Ad group** `prix-devis` (202678533813), campaign 23813215636, ENABLED, SEARCH_STANDARD, no own bid (campaign Max conv.).
- **10 EXACT keywords** (all UNDER_REVIEW at creation): prix site web maroc, prix site web casablanca, devis site web
  casablanca, devis site web maroc, creation site internet moins cher, prix creation site web, prix création site internet,
  prix site vitrine, tarif site web maroc, tarif creation site web.
- **RSA** 834449322925 → /tarifs, path tarifs/prix-site-web; H1 pinned: "Prix Site Web dès 2 000 DH" / "Prix Création Site
  Web Maroc"; 13 more headlines + 4 descriptions (text in the draft file). REVIEW_IN_PROGRESS.
- **Pending (step 2, already approved):** once the RSA is approved, PAUSE in 196306245539: [prix site web maroc] ~412673114844,
  "prix site web casablanca" ~2473094045978, "devis site web casablanca" ~2473094046138, [devis site web maroc]
  ~1651284345496, [creation site internet moins cher] ~922455741988. Until then both copies coexist (no gap).
- Re-check 2027-01-08: search terms price-only, /tarifs contact rate ≥ 15%, city searches back on /casablanca.

---

## 2026-12-11 (2) — 82 AI-builder negatives (via API, approved)

Why: `2026-12/ai-demand-check-2026-12-11.md` (AI-builder searches are the fastest-growing junk). Mourad: "yes block the
AI builder searches". Existing negatives checked first (lovable, wix, ia, gratuit, hostinger, framer, durable, website builder
already on Casa/Rabat/autres-villes). Validate-only OK, applied, verified via GAQL.
- **PHRASE, on Casablanca, Rabat, Maroc-autres-villes, Marrakech (18 each):** bolt, chatgpt, gemini, replit, base44, manus,
  dorik, zyro, hocoos, jimdo, godaddy, ai website, ai builder, ai site, with ai, using ai, website generator, site generator.
- **Marrakech only (+10, catching up with the other campaigns):** lovable, durable, framer, 10web, webflow, page builder,
  site builder, web builder, website123, hostingersite.
- Not added on purpose: bare "ai" (would match French "j'ai …"). Not on google-ads-casa.

---

## 2026-12-11 — Qualified lead biddable, 71 DIY negatives, "creation site internet" phrase paused (via API, approved)

Why: `2026-12/strategy-2026-12-11.md` §3–4 (bidding learned from taps only; ≈33% of 14-day spend on DIY searches,
40% through PHRASE "creation site internet"). Mourad approved the 4 change sets the same day ("apply all four now").
Validate-only dry run passed for all; first live attempt hit CONCURRENT_MODIFICATION on 2 of 3 batches (sent in parallel,
atomic → nothing applied), retried one at a time OK. Verified via GAQL after.

- **Conversions:** "Lead Qualifié (OCI) (1)" `conversionActions/7911428583` → **primary**, default value 200 → **400 MAD**.
  "Contact-from-moudev" `7595036308` default value 100 → **20 MAD**. Goal QUALIFIED_LEAD~WEBSITE set **biddable** at account
  level and on the 5 enabled campaigns. "Client Signé (OCI Sheets)" unchanged (secondary). Expect a learning period ~1 week;
  CPA will look lower (good clicks count twice): don't lower tCPA because of it.
- **71 campaign negatives (PHRASE):** gg sites, edgeone, codepen, neocities, weebly, payhip, xpage, vitrini, divi, meow,
  site google, wordpress inscription, wordpress studio, plugins wordpress, build 3d, html5, zoning on Casablanca, Rabat,
  Maroc-autres-villes (17 each) and Marrakech (20: same + codunk, mamounia, naoura). Not on google-ads-casa.
- **Keywords:** PHRASE "creation site internet" (`~11508562`) **paused** in Casablanca, Rabat, Marrakech. Rabat: EXACT
  [creation site internet] added (`199203551507~12373482`, under review). Casablanca already had the exact versions.
  Marrakech: PHRASE "hotel website marrakech" + "site web hôtel marrakech" paused, EXACT versions added
  (`196674249776~2514115181974`, `~2514115181494`, under review).
- Re-check 2026-12-18: impressions/clicks Casa + Rabat after the phrase pause (volume drop vs. DIY share), qualified imports
  counted in "Conversions", new exact keywords approved. Decide on 12-25 whether to restore a narrower phrase keyword.

---

## 2026-12-06 — Marrakech tCPA 38 → 80, "agence web casablanca" added (via API, approved)

Why: `2026-12/performance-review-2026-12-06.md` §9. Validate-only dry run passed first; verified after.
- **creation-website-marrakech** (`campaigns/23821500404`): Maximize conversions target CPA **38 → 80 MAD**.
  tCPA 38 had choked delivery (8 impressions 12-03 → 12-05); "creation site web marrakech" ≈ 590 searches/month.
- **Creation-site-web › creation-site-web-casablanca** (`adGroups/196306245539`): keyword **[agence web casablanca]**
  EXACT added (`adGroupCriteria/196306245539~308635727999`), ≈ 720 searches/month, was not covered. Status: under review, eligible.
- Mourad's own changes seen in change history: 12-03 Marrakech + Maroc-autres-villes re-enabled (mobile app);
  12-04 negatives added on Casa, Rabat, autres-villes (mobile app).
- Re-check 2026-12-13: Marrakech impressions/CPA, new keyword QS + search terms.

---

## 2026-11-25 — New campaign "Maroc-autres-villes" created PAUSED (via API + Web/Chrome, approved)

Plan: [`2026-11/maroc-autres-villes-draft-2026-11-25.md`](2026-11/maroc-autres-villes-draft-2026-11-25.md).
Mourad approved: 5 cities, 60 MAD/day, prices kept in ads (no competitor shows a price in its ads). Each batch dry-run first.

- `campaigns/24549124694` **Maroc-autres-villes**, status **PAUSED**, budget `campaignBudgets/16107995276` 60 MAD/day,
  Google Search only (no partners, no Display), Presence.
- Bidding: created as Manual CPC (API tool has no Max-conversions field), switched to **Maximize conversions, no target**
  in the Ads UI via Chrome. Goals: account default (Contacts + Submit lead forms).
- Locations: Tangier 1009987, Fes 1029462, Agadir 1009973, Oujda 1009983, El Jadida 1029459. Languages fr/ar/en.
  Desktop −100%, tablet −100%. Schedule 07:00–24:00 daily.
- 432 campaign negatives: Casablanca list minus its tanger/fes/fès/agadir/oujda/meknes negatives, plus phrase
  casablanca, casa, rabat, marrakech, kenitra, salé, temara, mohammedia. Checked: none blocks the new keywords.
- 6 ad groups (Tanger, Agadir, Fès, Oujda, El Jadida, Maroc), 62 keywords (exact + phrase), 6 RSAs → homepage,
  H1 "Création Site Web {Ville}" pinned, under review at creation.
- 16 assets linked (Casa campaign's, minus the /casablanca#contact sitelink). Text asset automation OPTED_OUT, AI Max off.

**ENABLED 2026-11-25 on Mourad's "go"** (via API, dry run OK): status ENABLED, serving, primary status LEARNING
(bid strategy learning); UI shows "Eligible (Learning)". The 6 RSAs were still under review at enabling.

**Bidding → Manual CPC (2026-11-25, via Web/Chrome, approved).** Mourad challenged Maximize conversions; research
(Search Engine Land, Google help: Max conv. spends the full budget and may test very high CPCs; budget should be ≥10× tCPA)
→ Manual CPC for 3–4 weeks, then Max conversions once ≥15 conv/30 days, then tCPA ~80.
In between, the campaign had been switched to Maximize clicks with a 6 MAD cap (not by Claude; not yet in change history) → replaced.
Ad group max CPC: Tanger 12 · Agadir 8 · Fès 8 · Oujda 6 · El Jadida 6 · Maroc 10 MAD (were 0.01 by default). Verified via API.
Day-7 rule: +2 MAD where impressions but no clicks; lower where CPC is high.

**Limited to 3 cities (2026-11-25, via API, Mourad's instruction, dry run OK, checked in Chrome):** locations Oujda 1009983
and El Jadida 1029459 removed → targets Tanger, Agadir, Fès only. Ad groups Oujda + El Jadida PAUSED (not removed).
Active ad groups: Tanger 12, Agadir 8, Fès 8, Maroc 10 MAD (generic group now only reaches people in the 3 cities).

**Location exclusions added (2026-11-25, via API, Mourad's instruction, dry run OK, checked in Chrome):** 13 locations covered
by the other campaigns excluded: Casablanca 1009974, Mohammedia 1009981, Bouskoura 9073693, Nouaceur 9073699, Berrechid 1029457,
Dar Bouazza 9242353, Ain Harrouda 9073689, Tit Mellil 9239359, Rabat 1009984, Salé 1009985, Témara 9073703, Kénitra 1009977,
Marrakech 1009979. Exclusion type: Presence.

---

## 2026-11-25 — DIY + city negatives, new locations, Marrakech restarted (via API, approved)

Basis: [`2026-11/lead-drop-diagnosis-2026-11-25.md`](2026-11/lead-drop-diagnosis-2026-11-25.md). Dry runs (`validate_only`) OK,
applied, re-read via API (46/46 negatives, 8/8 locations), campaign list checked in the Ads UI (Chrome).

- **DIY negatives (phrase unless noted):** Casablanca: créer, creer, wordpress com, store labs, website creator, [site web].
  Rabat: comment, créer, creer, store labs, website creator, [site web]. Marrakech: comment, créer, creer, site123,
  website builder, website creator, wordpress com, store labs, [site web]. (Casa already had comment, gratuit, site123, website builder.)
- **City-name negatives (phrase), against cross-city bleed:** Casablanca: rabat, marrakech, kenitra, salé, temara, tanger,
  fes, fès, agadir, meknes, oujda. Rabat: casablanca, casa, marrakech, tanger, fes, fès, agadir. Marrakech: casablanca, casa,
  rabat, tanger, fes, fès, agadir.
- **Locations added:** Creation-site-web + Mohammedia 1009981, Bouskoura 9073693, Nouaceur 9073699, Berrechid 1029457,
  Dar Bouazza 9242353, Ain Harrouda 9073689, Tit Mellil 9239359. creation-site-web-rabat + Kenitra 1009977.
- **creation-website-marrakech** (paused since July): location option Presence or interest → **Presence**; budget 150 → **80 MAD/day**;
  status **ENABLED** (UI: Eligible). Unchanged: tCPA 38, keywords → /marrakech, Casa + Rabat excluded as locations.
  Mourad: the May–July run brought some real clients.
- UI shows Casa + Rabat "Limited by search volume" (confirms volume, not budget, is the constraint).

Next: "Maroc – autres villes" campaign (one ad group per city), ad text to be approved first. Review 2026-12-02:
Marrakech spend vs tCPA 38, DIY share in search terms, suburb clicks in the location report.

---

## 2026-11-20 — OCI Data manager connections set up (via Web, Claude in Chrome, approved)

- Deleted the Data manager connection "OCT moudev" (read the whole Leads sheet daily into 7909993886).
  The action 7909993886 itself still exists (primary, CONVERTED_LEAD goal not biddable) → to remove.
- Connection **"OCI – Lead Qualifié"** (daily 04:00–05:00 GMT) → new action
  `conversionActions/7911428583` **"Lead Qualifié (OCI) (1)"**: UPLOAD_CLICKS, QUALIFIED_LEAD, **secondary**,
  One per click, 90 days, value from file (default 200 MAD). "(1)" added by Google: the removed
  7883577328 still holds the name.
- Connection **"OCI – Client Signé"** (daily 17:00–18:00 GMT) → new action
  `conversionActions/7911442302` **"Client Signé (OCI Sheets)"**: UPLOAD_CLICKS, CONVERTED_LEAD, **secondary**,
  One per click, 90 days, value from file (default 3000 MAD).
- Mapping both: Conversion_Time → date/time (with time zone), Google_Click_ID → GCLID,
  Conversion_Value / Conversion_Currency → value / currency; everything else empty.
- Verified via API: bidding unchanged (only CONTACT + SUBMIT_LEAD_FORM goals biddable, account + 3 enabled
  campaigns; QUALIFIED_LEAD / CONVERTED_LEAD not biddable).
- First lead in the file: MDP-HYQY (click 2026-11-19, qualified, 200 MAD) — check it lands after the next import.
- **Removed (via API, approved, `validate_only` dry run OK, re-read verified):** `7909993886`
  "OCT moudev - All records from OCT moudev" and `7909897569` "Client Signé (OCI)" — 0 conversions ever.
  Enabled actions now: Contact-from-moudev + Formulaire Devis (primary), Lead Qualifié (OCI) (1) +
  Client Signé (OCI Sheets) (secondary).

---

## 2026-11-19 / 20 — Data manager Sheets import attempt (via Web, Mourad)

- Old Uploads → Schedules route is gone; Data manager is the only Sheets import.
- First connection read the whole "OCT moudev" file and auto-created
  `conversionActions/7909993886` "OCT moudev - All records from OCT moudev" (UPLOAD_CLICKS, CONVERTED_LEAD,
  **primary**, default value 1). No bidding impact (CONVERTED_LEAD goal not biddable). To remove, with its connection.
- Plan: one connection per file ("OCI – Lead Qualifié", "OCI – Client Signé", created by the Apps Script),
  each creating its own action, kept secondary; then remove the unused 7883577328 + 7909897569 (0 conversions ever).
- API read 11-20: Contact-from-moudev 63 conv / 30 days; **Formulaire Devis 0 conv / 30 days** (to check in GA4).

---

## 2026-11-19 — Conversions: OCI goals out of bidding, "Client Signé (OCI)" created (via API, approved)

- **Goal "Qualified lead" no longer biddable** at account level (`customerConversionGoals/QUALIFIED_LEAD~WEBSITE`)
  and on the 5 campaigns (3 enabled + 2 paused). It had 0 primary actions since 11-07 → "Misconfigured" warning.
  No bidding impact (the goal was empty). Turn it back on with the OCI actions as primary when moving to value bidding.
- **"Client Signé (OCI)" created**: `conversionActions/7909897569`, UPLOAD_CLICKS, category CONVERTED_LEAD,
  secondary, One per click, 90 days, value from upload (default 3000 MAD). Fed by the Apps Script stage 2
  (real `dealValue`). Its auto-created goal `CONVERTED_LEAD~WEBSITE` (biddable by default) was set not biddable
  too, to avoid the same warning.

Bidding unchanged: primary = Contact-from-moudev (WhatsApp/phone, 100) + Formulaire Devis (200).
Dry runs (`validate_only`) OK, applied as atomic batches, re-read: all live.

Also 11-19 (diagnosis, no account change): DIY search terms ≈ 33% of 90-day spend and ≈ 47% of conversions
(WhatsApp taps from people who want to build a site themselves). Negatives proposed, waiting on broad vs phrase.
Planned 11-13 Casablanca tCPA 100 → 85 cancelled (would push more cheap DIY taps).

---

## 2026-11-07 — Conversions: form action created, bidding = WhatsApp + phone + form (via API, approved)

- **"Formulaire Devis" created** (by Mourad in the UI): `conversionActions/7893878042`, Submit lead form,
  primary, One, 90-day, always 200 MAD, label `5UVPCJqKjLQdELPD1pZD`. Replaces the removed "Submit lead form"
  action; `src/utils/conversions.js` now fires it on devis-form submits (needs site deploy).
- **Goal "Submit lead form" made biddable** at account level (`customerConversionGoals/SUBMIT_LEAD_FORM~WEBSITE`)
  and on the 3 campaigns (Creation-site-web, creation-site-web-rabat, google-ads-casa). The campaigns use
  campaign-level goal config, so the account default alone would not apply.
- **"Lead Qualifié (OCI)" → secondary** (`conversionActions/7883577328`, primary_for_goal false). Still
  reported in "All conv."; no longer used for bidding (uploads too irregular, and it double-counted contacts).
  The QUALIFIED_LEAD goal stays biddable but has no primary action, so it has no effect.

Result: primary = Contact-from-moudev (WhatsApp/phone, 100 MAD) + Formulaire Devis (form, 200 MAD).
Dry run (`validate_only`) OK, applied as one atomic batch, re-read: all 5 changes live.

---

## 2026-11-05 (3) — google-ads-casa: 2 negatives (via API, approved)

From the per-keyword auction insights + search-term check (`../data/ads/auction-insights-keywords-2026-11-05.md`).
Only the 2 DIY searches that still leaked **after** the 10-30 negatives; the rest (library, skillshop, comment,
tutorial, ads center, [google ads], [ads google]) were already blocked.

- `ad center` (phrase), `campaignCriteria/24364150218~1017260413`: "my google ad center" (10-30, 1 click, 0 conv)
- `how` (broad), `campaignCriteria/24364150218~10544811`: "how google ads work for business" (11-02, 1 click, 0 conv)

Dry run (`validate_only`) OK, applied, re-read: both live as negatives. Total 117 → 119.
Kept on purpose (could be buyers): "campagne shopping google ads", "google ads for dental clinic",
"annonce google", "publicite google".

---

## 2026-11-05 (2) — google-ads-casa: 11 negatives + 1 keyword paused (via API, approved)

From the SERP + Ads Transparency study of the 19 google-ads-casa keywords
(`../data/apify/serp-google-ads-keywords-2026-11-05.csv`, `ads-transparency-google-ads-competitors-2026-11-05.csv`).

- **11 campaign negatives (broad)**, filling variant gaps in the job/training list (emploi, formation, stage…
  already existed): emplois, formations, stagiaire, étudiant, diplôme, master, école, alternance, définition,
  indeed, rekrute. None matched a paid search term in 90 days: insurance, not savings. Total 106 → 117.
- **Paused "gestion google ads" (phrase)**, `adGroupCriteria/199046102337~485181220293`: 90 days 36 MAD /
  6 clicks / 0 conv; the SERP is guides and Google's own pages. [gestion google ads casablanca] stays enabled.
- Kept on purpose: "marketing digital casablanca" — 5 conv / 21 clicks over 90 days in Ad group 1; 0 / 4 in the
  new group this week is too small to judge.

Findings: no freelancer advertises on these keywords in MA. Paid competitors = google.com (26.7% IS),
digitalisq.com, adverweb.ma ("Experts Google Ads Maroc"), technopek.com, mediazain.com. Organic freelancers
= saadrachid.net / expertgoogleads.ma and hamhamrachid.com. moudevpro.com /google-ads: #2 "gestion google ads
casablanca", #8 "consultant google ads maroc".

---

## 2026-11-05 — 14 campaign negatives (via API, approved)

From the 10-31 → 11-04 search terms (`../data/ads/snapshot-2026-11-05.md`). Only terms with **0 conversions
over 90 days** (08-06 → 11-04). Same 7 on Creation-site-web and creation-site-web-rabat:
`gratuite` (broad), `url` (broad), "sign in", "landing page build", "build a site", "web page design" (phrase),
[siter] (exact). Totals after: Casablanca 409, Rabat 378. Covered about 110 MAD of waste over 90 days.

Deliberately **not** blocked, because they converted in 90 days: "comment créer un site…" (Rabat, 10 conv
/ ~42 clicks), "website builder" (5.25), "easy site" (2), "e commerce platform" (1), "salla" (1).

Also seen in change history (Mourad's own edits): 10-31 Rabat target CPA 60 → **80** (Web), so the planned
11-06 "60 → 70" is dropped · 11-02 6 age-range exclusions on google-ads-casa (Web) · 10-31 → 11-03 10 campaign
negatives (jumia, youkan, webmaster maroc, ugc builder landing page, shop dukaan, wixsite com, offre,
dashboard google ads, tribal ddb casablanca).

---

## 2026-10-31 — payment differentiator in assets (via API, approved)

From the Apify competitor-ads study (`2026-10/competitor-ads-apify-2026-10-31.md`): billiontech now shows
"dès 1 990 DH TTC" but asks 50% upfront; nobody else mentions payment.

| Change | Campaigns |
| --- | --- |
| New callout **"0 Acompte"** (`assets/434835999469`) | Creation-site-web, creation-site-web-rabat (7 callouts each) |
| Sitelink "Tarifs Transparents" replaced: line 2 "E-commerce dès 3 000 DH" → **"Payé seulement à la livraison"** (`assets/434835989482`); old link unlinked | Creation-site-web, creation-site-web-rabat |

Ads, keywords and bids not touched.

---

## 2026-10-30 — campaign plan applied (via API, each step approved)

Plan: [`2026-10/campaign-enhancements-2026-10-30.md`](2026-10/campaign-enhancements-2026-10-30.md)
· PDF [`2026-10/google-ads-campaign-plan-2026-10-30.pdf`](2026-10/google-ads-campaign-plan-2026-10-30.pdf)

### Targeting and settings
| Change | Campaigns | Before → after |
| --- | --- | --- |
| Location option | all 3 | Presence or interest → **Presence** |
| Locations | Creation-site-web | Casablanca + Rabat + Marrakech → **Casablanca only** |
| Locations | creation-site-web-rabat | Casablanca + Rabat + Marrakech → **Rabat + Salé (1009985) + Témara (9073703)** |
| Ad schedule | google-ads-casa | none (paused/resumed by hand from the app) → **07:00–24:00, every day** |

The Casa+Rabat+Marrakech locations had been added by hand on 10-29 (app, Rabat) and 10-30 17:38 (web,
Casablanca). They were removed because the 2 campaigns overlapped (Mourad chose "one city each").

### Negatives
- **Removed 19 negatives that blocked buyers.** Casablanca: "wordpress", "woocommerce" (phrase +
  broad), [woocommerce maroc], "custom", "responsive", "laravel", "next js", "plateforme",
  "gestion site web", [site e commerce], [web marrakech], [webmaster casablanca], figma" (broken).
  Rabat: [site e commerce], "gestion site web", [web marrakech], [startup développement web], [woocommerce maroc].
- **Added 407 campaign-level negatives** from `2026-10/shared-negative-lists-2026-10-29.md` +
  `2026-10/negative-additions-2026-10-30.md`. 145 of the 552 already existed. Totals after:
  Casablanca 395, Rabat 372, google-ads-casa 102.
- **Added 8 ad-group negatives** (routing between ad groups, phrase): Casablanca main group "e-commerce",
  "ecommerce", "e commerce", "boutique en ligne" · google-ads-casa Ad group 1 "marketing digital",
  "agence marketing", "agence de marketing" · Marketing digital group "google ads".
- Not shared lists: everything is at campaign / ad-group level. The account has no shared negative list.

### Structure, keywords, ads
- **New ad groups:** E-commerce Casablanca (`adGroups/200005664125`, → /ecommerce),
  Marketing digital Casablanca (`adGroups/200005664285`, → /google-ads).
- **31 keywords added** (Casablanca 9 exact + 6 e-commerce, Rabat 7 exact + 2 phrase,
  google-ads-casa 4 exact + 3 marketing).
- **16 keyword edits:** 10 landing pages → /casablanca; 6 paused (3 e-commerce keywords moved to the
  new group, "marketing digital casablanca" moved, "campagne google ads" 0 conv, "agence google ads" QS 1).
- **5 new RSAs** (`830058558400/403/406/409/412`), approved the same day.
- **3 old RSAs paused** once the new ones were approved: Casablanca `807357232444`,
  Rabat `807497421006`, google-ads-casa `828439725501`.

### Assets
- **27 assets created and linked:** 10 sitelinks, 15 callouts, 2 structured snippets (Services).
- **18 old links removed:** 10 sitelinks (4 Casablanca sitelinks pointed to /rabat) and 8 duplicated
  Casablanca callouts.

### Conversions
- **"Lead Qualifié (OCI)" recreated** (`conversionActions/7883577328`, upload clicks, qualified lead,
  primary, value from upload, default 200 MAD). The removed one was renamed "Lead Qualifié (OCI) - ancien".
- **Goal "Qualified lead" set biddable** at account level and on the 3 campaigns.
- Unchanged: "Contact-from-moudev" (WhatsApp + phone clicks, primary, 100 MAD).

### Not changed (on purpose)
Bids, target CPA (Casablanca 100, Rabat 60), google-ads-casa CPC cap (6 MAD), budgets, desktop −100%.
Next decisions: see "Upcoming" below.

---

## Before 2026-10-30 (from the change history, Mourad's own edits)
- 2026-10-30 17:36 (web): Casablanca campaign edited. Its target CPA was found at 100 that evening,
  vs 90 in the 10-29 audit; probably this edit, not verified field by field.
- 2026-10-21: target CPA set (Casablanca 90, Rabat 60).
- 2026-10-19 → 10-30: google-ads-casa paused/resumed by hand from the mobile app ~twice a day.
- 2026-10-06: ad schedule 07:00–24:00 on the 2 website campaigns.
- Before 2026-10: "Submit lead form" and "Lead Qualifié (OCI)" conversion actions removed (date unknown,
  older than the 30-day change history).

---

## Upcoming (planned, not applied)
| Date | Change | Condition |
| --- | --- | --- |
| ~~2026-11-06~~ | ~~Rabat tCPA 60 → 70~~ (Mourad set 80 on 10-31) · search-terms review done 11-05 · google-ads-casa CPC 6 → 8 **moved to 11-13** (0 conv 10-31 → 11-04) | — |
| 2026-11-13 | Casablanca target CPA 100 → 85 · RSA headlines "0 Acompte — Payez à la Livraison" + "100+ Sites Livrés au Maroc" | CPA ≤ 100 over the 2 weeks |
| end of Nov | google-ads-casa → Maximize conversions, tCPA ~45 | ~15 conversions in 30 days |
| open | Price assets, business name, link Business Profile, move negatives to shared lists | waiting on Mourad |

Desktop stays at −100%: leads come from WhatsApp/phone (mobile), not from the form.
