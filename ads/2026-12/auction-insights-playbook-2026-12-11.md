# Auction insights playbook — how experts use it, applied to MouDevPro (2026-12-11)

Sources (2026): [ads.expert](https://ads.expert/insights/google-ads-auction-insights), [adextract](https://adextract.co/blog/google-ads-auction-insights-competitive-analysis),
[Search Engine Land](https://searchengineland.com/google-ads-auction-insights-461513), [admanager.website](https://admanager.website/google-ads-auction-insights-optimization-guide),
[Balistro](https://www.balistro.com/blog/google-ads-auction-insights), [excellappc](https://excellappc.com/blog/google-ads-auction-insights),
[relevantaudience](https://www.relevantaudience.com/google-ads-en/google-ads-auction-insights/), [myseoexperts](https://myseoexperts.com/google-ads-auction-insights).
Account data: GAQL 11-11 → 12-10 (impression share split, Quality Score) + monthly auction insights
(`../../data/ads/auction-insights-monthly-2026-12-11.md`). Read-only, nothing changed.

## 1. The expert method (6 rules)

1. **Start with your own row, then split the loss.** Lost to **budget** → budget problem. Lost to **rank** → Quality Score /
   bid problem. Auction insights says *that* something changed; the lost-IS columns say *which lever*.
2. **Overlap × position-above matrix** decides who matters:
   | Overlap | Position above | Meaning | Move |
   | --- | --- | --- | --- |
   | high | high | real rival, beats you | study their ads + page, **fix Quality Score before bids** |
   | high | low | you already win | do nothing, never bid up against them |
   | low | high abs-top | "sniper" on a few queries | find their queries, decide if worth fighting |
   | low | low | noise | ignore |
3. **Fix quality before paying.** A rival with better ad relevance holds the top slot while paying less; buying past a
   Quality Score problem is the most expensive fix.
4. **Read it per keyword / ad group, not account-wide.** Blended averages hide who beats you on money terms.
5. **Your outranking share rising while you changed nothing = rivals thinning** (budget cuts, paused) → cheap visibility to
   take on the best-converting terms.
6. **Monthly, segmented by month:** date every shift, match it to a domain, check your own change history first.
   One change at a time, with a review date.

## 2. Applied to your account

### 2.1 Your row: you lose to rank, never to budget

| Campaign (11-11 → 12-10) | Impr. share | Lost to budget | **Lost to rank** | Top | Abs. top | Avg CPC |
| --- | --- | --- | --- | --- | --- | --- |
| Creation-site-web (Casa) | 70.7% | 0% | **29.3%** | 60.3% | 42.5% | 14.7 |
| creation-site-web-rabat | 70.5% | 0% | **29.5%** | 60.5% | 41.6% | 13.1 |
| creation-website-marrakech | 34.2% | 3.5% | **62.2%** | 24.9% | 15.0% | 10.2 |
| Maroc-autres-villes | 37.3% | 0% | **62.7%** | 32.3% | 20.7% | 7.9 |
| google-ads-casa | 35.5% | 0% | **64.5%** | 28.2% | 10.0% | 7.5 |

→ **More budget would change nothing.** Every missing impression is an Ad Rank problem: Quality Score first, then bid / tCPA.

### 2.2 Matrix: no dominant rival, a fragmented market

All overlap rates are < 25% (most 6–16%): no one meets you in most auctions. Real rivals by the matrix:

| Domain | Where | Overlap | Position above you | Verdict |
| --- | --- | --- | --- | --- |
| **dotma.ma** | Casa (Sep → Dec, growing) | 12–16% | ~42–48% | main rival on Casa; often above you |
| **digitalisq.com** | Rabat (rising, 18% Dec) | 11–18% | ~8% | frequent but you win → no action |
| **createpeak.com** | Rabat (new Dec) | 16% | ~10% | new, you win → watch |
| **fes-marketing.net** | Rabat | 10–17% | ~15% | you win |
| **shopify.com** | e-commerce terms | 14–15% | low | platform, not a rival for clients |
| flexiapps.net, site-vitrine.ma | both | 7–10% | 60–67% | snipers: few auctions, usually above you |

→ The auction isn't lost to competitors, it's lost to **your own Ad Rank** on specific keywords.

### 2.3 Where Ad Rank is weak (Quality Score, 30 days)

| Keyword | QS | Weak part | Lost to rank |
| --- | --- | --- | --- |
| **[création site web casablanca]** | **4** | expected CTR below avg | **48%** |
| [creation site web casablanca] | 5 | expected CTR below avg | 27% |
| [creation site internet marrakech] | 3 | expected CTR + landing page below avg | 42% |
| [création site internet] | 5 | ad relevance + landing page below avg | 17% |
| [creation boutique en ligne] | 5 | ad relevance below avg | 2% |
| "marketing digital casablanca" (google-ads-casa) | 5 | landing page below avg | 68% |
| "web developer morocco" | 3 | CTR + relevance below avg (62 impr, 0 clicks) | — |
| Good: [creation de site web] 7, [prix site web maroc] 7, "web developer casablanca" 8, "prix google ads" 8 | | | |

Your most important keyword (CLAUDE.md §11, Google Ads QS alignment) has the weakest score.

## 3. Action plan (proposals, each needs approval)

1. **Raise Quality Score on the Casablanca money keywords** (biggest lever):
   - Put [création site web casablanca] / [creation site web casablanca] in their own tight ad group with an RSA whose
     pinned H1 = "Création Site Web Casablanca", H2 = price/delivery ("Dès X DH · Livré en 2–3 semaines"), landing /casablanca.
   - Goal: expected CTR "average" or better → QS 6–7 → lost-to-rank < 20% at the **same** CPC.
2. **Marrakech** (62% lost to rank, QS 3, landing page below avg): check /marrakech speed + message match with the ad
   (hotel/riad wording), before raising tCPA again.
3. **dotma.ma**: look up their current ads in Ads Transparency Center; write 2 headlines that answer their offer
   (price, delivery, payment after delivery, direct developer).
4. **Rivals thinning** (rythmedia, creaweb, majormedia gone): after the 12-18 check, if Casa/Rabat CPC stays ≤ 15 MAD and
   outranking share rises, test tCPA +10% on Casa for 2 weeks to take the free space on buyer terms.
5. **Don't chase position 1.** Abs-top 42% is healthy; experts note position 2 often converts cheaper.
6. **Monthly routine (1st Monday):** auction insights per campaign + per money keyword, segmented by month →
   new entrants, rivals leaving, position-above trend → one action max.

Note: on Smart Bidding (Max conversions / tCPA), hour and day bid adjustments are ignored, so the
"bid up when rivals' budget runs out" tactic doesn't apply directly; tCPA and Quality Score are the levers.
