# Lead drop diagnosis — 2026-11-25

Question (Mourad): "for ~1.5 months I don't receive many clients from Google Ads or organic."
Periods compared: **P1 = 2026-08-27 → 10-10** vs **P2 = 2026-10-11 → 11-24** (45 days each).
Sources: Google Ads API (read-only), GSC, GA4, Sheet "OCT moudev", live SERPs in Chrome (gl=ma, hl=fr, 11-25), web research.
No account or site change was made.

---

## 1. Verdict in one paragraph

Google Ads volume has **not** collapsed: clicks, spend, CPC and impression share are flat. What changed is
(a) the **quality** of Ads contacts: DIY/self-build searchers make up a growing share, and many "conversions" are empty
WhatsApp taps; (b) **organic Casablanca rankings fell** from ~#12 to ~#25–34 (late Oct, then worse after the
Nov 10 core update), and non-Ads contacts halved; (c) the **market got more crowded**: new advertisers, one
copying "payez après mise en ligne" at 3 990 DH, Hostinger AI Builder ads in Arabic, and AI Overviews on generic queries.

---

## 2. Google Ads — P1 vs P2

| Metric | P1 | P2 | Change |
| --- | --- | --- | --- |
| Clicks (search terms) | 379 | 411 | +8% |
| Cost | 5 297 MAD | 5 212 MAD | −2% |
| Avg CPC | 14.0 | 12.7 | −9% |
| Ads "conversions" (button clicks) | 70.5 | 72.5 | +3% |
| of which DIY searches | 12 (17%) | 20.3 (28%) | **+69%** |
| Search impression share (Casa / Rabat) | ~60–75% | ~70–78% | stable |

Weekly conversions: 13–19/week until 11-02, then **10, 9** (weeks of 11-09 and 11-16). Matches the 11-07 removal
of the header WhatsApp CTA (see 11-19 diagnosis) and the growing DIY share.

**The market is small.** All campaigns together get ~800–1 000 impressions/week. Buyer queries are rare:
"creation site web casablanca" = 4 paid clicks in 45 days.

**Where the DIY traffic comes from** (P2, AI Max is OFF, so it all comes from our own keywords via close variants):

| Keyword (match) | Triggers |
| --- | --- |
| creation de site web (EXACT) | "site web" 24 clicks, "créer un site web", "creer site web", "comment créer un site" |
| création site internet (EXACT) | "site web" 18 clicks |
| creation site internet (PHRASE) | site123, wordpress com, website creator, comment créer un site |
| conception des sites web (EXACT) | creer site web, comment créer un site |
| creation site e-commerce (PHRASE) | store labs |

The bare query "site web" alone = 43 clicks / 529 MAD in P2 (the #1 term in both periods).

## 3. Leads (real contacts)

| Month | Ads contacts | Non-Ads (untagged + ChatGPT + referral) | of which ChatGPT |
| --- | --- | --- | --- |
| Aug | 77 | 12 | 5 |
| Sep | 74 | 40 | 15 |
| Oct | 76 | 21 | 5 |

Since the Sheet reset (11-19 → 11-25): 15 unique refs, 13 from Ads (~65/month pace, the same as before), 3 marked qualified,
11 still "new", 0 signed. Of the first 5, 3 never messaged (empty taps).
→ The volume of Ads contacts did not drop. **What dropped is organic/ChatGPT contacts and the share of serious buyers.**

GA4 (since 10-18): "AI Assistant" channel = 11 sessions → 6 contact_clicks, the best ratio of any channel.

## 4. Organic (GSC, Morocco)

| | P1 | P2 |
| --- | --- | --- |
| Clicks | 80 | 59 (−26%) |
| Impressions | 9 642 | 9 764 (flat) |
| CTR | 0.83% | 0.60% |
| Avg position | 19.7 | 21.5 |

Queries containing "casablanca": position ~10–15 in Sep → ~18–25 from 10-20 → **25–34 after 11-17**;
impressions/day ~50 → ~10. Search Console Insights on the live SERP (28 days):
"création site web casablanca" = position **23.6 (8.4 places worse)**, impressions −37%, 0 clicks.
Confounders: homepage title/intro changed 11-09 (6a75b07) one day before the core update (11-10), so the two can't be separated yet.
/rabat ranks #3 organically for "création site web rabat" (good).

## 5. What the buyer sees (live SERP 2026-11-25)

- **Map pack above organic on all 3 queries; MouDevPro is in none.** Leaders: 146 reviews (4.9), 47 reviews (Rabat).
- Paid competitors: NeroLink Media, Developer.ma ("N°1"), sandbox.ma ("référencement dans les IA", "agents IA"),
  **Hostinger AI Builder (Arabic ad, "no code needed, site in 1 hour")**, mediazain (now advertising, it was organic-only),
  **site-vitrine.ma: "Site vitrine 3 990 DH, payez après mise en ligne, offre jusqu'au 30/11"**, which copies our main differentiator.
- Organic: price anchors "dès 1 990 DH" (creationsiteweb.ma), "2 500 DHS" (creationsiteswebmaroc.com).
- An AI answer loads on "création site web maroc".

### Auction insights — Creation-site-web (Ads UI via Chrome)

| | 09-29 → 10-28 | 10-26 → 11-24 |
| --- | --- | --- |
| Our impression share | 64.1% | **72.4%** |
| Top of page / abs. top | 85.7% / 56.6% | 86.6% / **62.0%** |
| dotma.ma | 14.0% | 15.0% |
| creaweb.ma | 15.6% | 11.4% |
| technopek.com | — | **12.2% (new)** |
| others (helloworld, mediazain, fes-marketing…) | <10% | <10% |

We win the paid auction more than before. **The paid problem is not competition or budget; it is a small market and lead quality.**

## 6. Industry context (last 2 months)

- **Google November 2026 core update**, started 11-10, global, still rolling out as of mid-Nov
  ([SERoundtable](https://www.seroundtable.com/google-november-2026-core-update-42504.html),
  [Keywords Everywhere](https://keywordseverywhere.com/news/google-algorithm-updates/november-2026-core-update/)).
  Recommended baseline: Nov 3–9; compare ≥1 week after it ends.
- **AI Overviews in French** (France launch 2026-07-22): median −8.8% clicks with impressions unchanged
  ([Ahrefs](https://ahrefs.com/fr/blog/baisse-clics-ai-overviews-france/)). That is exactly our pattern: flat impressions, lower CTR.
- **AI website builders** are taking the low end of the market (vendor-commissioned survey: 53% of owners;
  freelance web-dev listings down sharply on one marketplace)
  ([TechRadar](https://techradar.com/pro/the-collapse-of-web-coding-gigs-is-getting-ugly-ai-takes-over-routine-website-development-jobs-and-business-owners-are-very-happy-with-its-job-so-far),
  [Hostinger](https://www.hostinger.com/blog/ai-website-builder)). This explains the rise of "créer un site / site123 / website builder" traffic.
- **Google Ads**: full-year 2026 cost per lead fell for most industries ([WordStream](https://www.wordstream.com/blog/2026-google-ads-benchmarks)),
  so there is no sign of a market-wide lead drought. AI Max auto-migration started Sept 2026
  ([SEJ](https://searchenginejournal.com/google-ads-ai-max-is-making-more-decisions-for-you-heres-what-to-audit-now/596972)); it is **not active** on our campaigns.
- Morocco: no Nov-2026 SME data found; latest sources (BEI/EU survey, CESE) describe TPE cash stress and digital maturity already ~80%.

---

## 7. Recommendations (nothing applied: each needs approval)

**Ads (this week)**
1. Cut DIY traffic at the source: phrase negatives `créer`, `creer`, `comment`, `site123`, `wordpress com`,
   `store labs`, `website creator`, `website builder`, `gratuit`, plus exact `[site web]` on Casa + Rabat.
   Expect Ads "conversions" to drop ~25–30% while real leads hold. Don't lower the tCPA when that happens (see the 11-19 note).
2. Consider pausing the generic EXACT `creation de site web` / `création site internet` / `conception des sites web`
   and PHRASE `creation site internet` once the negatives are in, if DIY still leaks.
3. Respond to site-vitrine.ma: put the price in the headline ("Site vitrine dès 2 000 DH — 0 acompte") + price assets.
   Check whether the planned 11-13 headlines ("0 Acompte — Payez à la Livraison", "100+ Sites Livrés") went live.
4. Update the 11 "new" rows in the Sheet (lost / qualified) every few days: OCI is the only signal that tells Google who the buyers are.

**Organic / local**
5. Don't retitle the homepage again during the core update. Re-check GSC around 12-08 against the Nov 3–9 baseline.
6. Google Business Profile: the map pack sits above everything on every buyer query. Reviews are the biggest local lever
   (ask the 100+ past clients; target 20+ reviews).
7. /casablanca sits at position ~37: strengthen it (unique local content, internal links from blog posts, local backlinks).
8. AI assistants convert best: run the backlinks skill "LLM citation-gap" workflow.
