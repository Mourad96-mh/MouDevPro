# Ads performance review: 2026-09-01 → 12-05 (written 2026-12-06)

Question (Mourad): "few clients in the last 2–3 months: is it the industry or the campaigns?"
Sources: Google Ads API (read-only, GAQL), Ads UI in Chrome (overview, conversions), Sheet "OCT moudev"
(rows 11-19 → 12-06; the Sheet was reset 11-19), GSC, GA4, web research. No account change was made.
Previous diagnosis: `../2026-11/lead-drop-diagnosis-2026-11-25.md`.

## 1. Account by month (all campaigns)

| Month | Cost (MAD) | Clicks | Contact taps ("conversions") | Cost per tap |
| --- | --- | --- | --- | --- |
| Sep | 5 039 | 366 | 62 | 81 |
| Oct | 5 149 | 429 | 69 | 75 |
| Nov | 4 974 | 372 | 54 | 92 |
| Dec 1–5 | 679 | 56 | 10 | 68 |

By campaign (Sep → Nov): Casablanca CPA 96 → 94 (stable, IS 64–72%, lost to rank 28–36%, 0% lost to budget);
Rabat CPA 44 → 47 → **83** (Nov); google-ads-casa Oct 6 conv → Nov **1 conv for 166 MAD**.
Ads UI status 12-06: Casablanca and Rabat "Limited by search volume"; Marrakech and Maroc-autres-villes
re-enabled by Mourad 12-03 from the mobile app (Learning).

## 2. Search-term quality (≈70% of spend is visible in search terms)

| Month | DIY / info clicks | Buyer-intent clicks (prix, devis, city, agence…) | Generic |
| --- | --- | --- | --- |
| Sep | 83 | 52 | 115 |
| Oct | 86 | 63 | 149 |
| Nov | 61 | 45 | 135 |
| Dec 1–5 | **0** | 11 | 22 |

- 47% of search-term spend (5 063 / 10 855 MAD) went to terms with 0 conversions.
- "site web" alone: 94 clicks, 1 139 MAD in 3 months. Still visible in UI 12-06: neocities, straw page, readdy, carrd, website maker.
- DIY clicks fell to 0 after the 11-25 negatives (5 days only: re-check 12-20).

## 3. Leads Sheet, 11-19 → 12-06 (18 days)

47 contacts (40 WhatsApp, 7 phone); 43 from Ads (gclid). Pace ≈ 80/month: **volume did not drop.**
Status: 21 lost (45%), 18 still "new", 7 qualified, **1 client**. Landing pages: /casablanca 20, /ecommerce 11,
/rabat 5, /google-ads 5, /tarifs 4.
→ ~5 000 MAD/month buys ~70 taps → ~1–2 signed clients. The leak is between tap and signature.

## 4. Organic (context)

GA4 organic sessions ~17–19/week (late Oct) → 7–12/week (late Nov–Dec). GSC "creation site web casablanca"
avg position 9.6 over the period but 0.4% CTR (map pack + ads above). Re-check after the Nov core update ends.

## 5. Industry / Morocco

- Price anchors in 2026: freelancer.ma median site ≈ 5 000 DH (TJM median 800 DH); vitrine 4 000–8 000 MAD (amine.ma);
  competitors advertise 1 990–3 990 DH and "payez après mise en ligne" (see 11-25).
- AI website builders (Hostinger AI Builder ads in Arabic) and many new freelance portfolio sites target the same queries.
- No public Moroccan discussion threads found (Reddit blocked in Chrome; search returns vendor pages). Sentiment = not measured.
- Macro: no sign of a demand collapse (DEPF note n°357, credit +6% end Oct); Maroc PME "PACTE TPME" tour Nov 2026.

## 6. Verdict

Mostly **not** a campaign-delivery problem: clicks, taps, CPC, IS are in the same range for 3 months.
It is (1) a small market (search-volume-limited), (2) ~25–35% DIY/info traffic until 11-25, and
(3) a low tap → client rate (1/47). November dip (−22% taps) = Rabat CPA doubling + google-ads-casa stalling +
holiday/end-of-year seasonality.

## 7. Recommendations (none applied)

1. Don't touch bids/tCPA until 12-20 (negatives + 2 relaunched campaigns need clean data).
2. google-ads-casa: pause or rework (1 conv in Nov).
3. Sales side: update the 18 "new" rows, add a "lost reason" column, reply < 5 min, qualify budget in the first message.
4. Once ≥15 qualified OCI leads / 30 days, make "Qualified lead" the bidding goal (Google then learns from buyers, not taps).
5. Map pack: GBP reviews (all buyer SERPs show the pack above organic; MouDevPro is not in it).

## 8. google-ads-casa: is there demand for the service? (Keyword Planner, 12 months to Oct 2026)

| Keyword | Maroc /month | Casablanca /month |
| --- | --- | --- |
| agence google ads maroc | 140 | 30 |
| agence google ads | 40 | 10 |
| google ads maroc / agence google ads casablanca | 20 / 20 | 10 / 10 |
| gestion / consultant / expert / freelance google ads (+ maroc) | 0–10 each | 0–10 each |
| google ads (people logging in) | 18 100 | 2 400 |
| agence de communication casablanca | 720 | 260 |
| agence marketing digital casablanca | 480 | 170 |
| création site web maroc (for scale) | 1 000 | 170 |

Buyer demand for "Google Ads management" ≈ 250 searches/month nationally, ≈ 80 in Casablanca.
Live SERP 12-06 ("agence google ads maroc", gl=ma): MouDevPro is the only paid ad; organic = 10+ agencies
(Hostino, Redbox, sea.ma "Google Partner", Richmedia, Webotic "190+ clients, fixed fee, 0 commission",
Vhynx "dès 4 000 MAD TTC", AGENCE 47). AI Overview advises a 4 000–5 000 MAD/month ad budget.
Campaign results Oct–Dec 5: 66 clicks, 404 MAD, 7 contacts. Sheet (since 11-19): 5 contacts from /google-ads, all 5 "lost", 0 clients.

## 9. Other campaigns (2026-09-01 → 12-05) + demand per city

Keyword Planner, Maroc, avg monthly searches ("creation site web X" / "agence web X"):
Casablanca 210 / **720** · Marrakech **590** / 390 · Tanger **320** / 90 · Rabat 140 / 260 · Agadir 70 / 110 · Fès 50 / 70 ·
Kénitra, Témara, Salé, Mohammedia, El Jadida, Oujda, Meknès ≤ 20 each. "site web hôtel/riad marrakech", "hotel website marrakech" = 0.

| Campaign / ad group | Cost | Clicks | Taps | Cost/tap | Notes |
| --- | --- | --- | --- | --- | --- |
| Casablanca – site web | 11 178 | 783 | 114 | 98 | "creation site internet" (phrase, generic) = 5 574 MAD, half the campaign; no "agence web casablanca" keyword (720/month) |
| Casablanca – E-commerce | 1 045 | 74 | 17 | **61** | Sheet: 11 contacts, 3 qualified: best quality/cost |
| Rabat | 3 139 | 290 | 56 | 56 | "creation site internet" = half; "agence web rabat" exact QS 3; CPA 47 → 83 in Nov |
| Marrakech (re-enabled 12-03) | 11 | 2 | 0 | — | tCPA 38 MAD chokes delivery (8 impressions in 3 days); "creation site web marrakech" QS 1; negative [web marrakech] |
| Maroc-autres-villes (re-enabled 12-03) | 64 | 8 | 1 | — | 3 days, too early; Tanger = 320 searches/month |

Sheet by page (11-19 → 12-06): /casablanca 20 (1 client, 4 qualified, 8 lost) · /ecommerce 11 (3 qualified, 4 lost) ·
/rabat 5 (0 qualified) · /tarifs 4 · /google-ads 5 (all lost).
