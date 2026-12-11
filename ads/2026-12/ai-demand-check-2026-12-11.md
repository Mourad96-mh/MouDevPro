# Is AI shrinking demand for web developers in Morocco? (2026-12-11)

Question (Mourad): "maybe the industry is going down because of AI — how can we check it in Google Ads?"
Sources: Google Ads Keyword Planner historical metrics (API, Morocco `geoTargetConstants/2504`, Google Search,
Dec 2022 → Nov 2026, all languages) + account impressions / search impression share by month (GAQL). Read-only.
Caveat: Keyword Planner volumes are rounded estimates and group close variants; read trends, not exact numbers.

## 1. Searches per year (Dec → Nov), Morocco

| Keyword | 2023 | 2024 | 2025 | 2026 | 4 yrs | last yr |
| --- | --- | --- | --- | --- | --- | --- |
| **Buyers (hire someone)** | | | | | | |
| création site web maroc | 14 040 | 19 500 | 16 180 | 12 140 | −14% | −25% |
| agence web casablanca | 10 150 | 10 160 | 11 330 | 8 280 | −18% | −27% |
| agence web maroc | 6 010 | 7 670 | 6 540 | 6 620 | +10% | +1% |
| création site web casablanca | 3 050 | 2 690 | 3 440 | 2 470 | −19% | −28% |
| création site web | 2 460 | 2 550 | 1 650 | 1 750 | −29% | +6% |
| développeur web maroc | 1 970 | 1 640 | 1 940 | 920 | −53% | −53% |
| site e commerce maroc | 1 770 | 1 470 | 960 | 570 | −68% | −41% |
| creation site internet | 930 | 1 290 | 1 030 | 740 | −20% | −28% |
| création site e commerce | 630 | 560 | 270 | 130 | −79% | −52% |
| prix site web maroc | 420 | 500 | 300 | 310 | −26% | +3% |
| **Do it yourself (no AI)** | | | | | | |
| wix | 114 600 | 99 900 | 88 800 | 74 300 | −35% | −16% |
| créer site web gratuit | 6 460 | 6 040 | 4 670 | 3 790 | −41% | −19% |
| créer un site web | 5 430 | 3 860 | 2 140 | 1 520 | −72% | −29% |
| **AI** | | | | | | |
| chatgpt | 12.1 M | 27.4 M | 55.5 M | 65.8 M | +442% | +19% |
| lovable | 500 | 600 | 66 180 | 186 000 | ×370 | +181% |
| bolt new | 0 | 4 900 | 34 800 | 14 280 | new | −59% |
| ai website builder | 2 790 | 3 220 | 4 120 | 4 160 | +49% | +1% |
| hostinger ai website builder | 100 | 260 | 540 | 730 | ×7 | +35% |
| site web ia | 120 | 120 | 140 | 250 | ×2 | +79% |

Buyer keywords combined (the 10 above):

| Period | 2023 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- |
| Jan → Nov | 38 120 | **44 360** | 38 360 | **30 770** (−31% vs 2024, −20% vs 2025) |
| Sep → Nov | 10 990 | 13 260 | 10 410 | 9 740 (−6% vs 2025) |

## 2. Your own account (market your ads could reach)

| Month 2026 | Impressions | Eligible impressions (impr. ÷ impr. share) | Search impr. share |
| --- | --- | --- | --- |
| May | 4 398 | 6 584 | 64–68% |
| Jun | 4 064 | 6 133 | 61–68% |
| Jul | 3 337 | 5 784 | 47–62% |
| Aug | 3 153 | 4 361 | 61–76% |
| Sep | 3 200 | 4 707 | 61–70% |
| Oct | 4 153 | 7 621 | 31–64% (google-ads-casa added) |
| Nov | 3 604 | 5 892 | 32–72% |

No collapse inside the account since May: eligible impressions move 4.4k–7.6k, with summer low and autumn rebound.

## 3. Verdict

1. **Yes, the market is shrinking, and AI is a credible cause.** Searches to hire someone for a website fell ~31% from
   the 2024 peak. Searches to build it yourself fell even faster (créer un site web −72%, Wix −35%), while AI builders
   exploded (Lovable 0.5k → 186k, ChatGPT ×5). People who used to search "créer un site" now ask an AI.
2. **The hardest hit is the cheap/simple segment and e-commerce** (−68% / −79%: Shopify/YouCan-type platforms + AI).
3. **It does not explain your last 2–3 months.** Sep–Nov 2026 is only −6% vs Sep–Nov 2025, and your account's
   reachable market is flat since May. The big drop happened Jan–Aug 2026. Your recent "few clients" is still mostly
   the tap → client leak (`strategy-2026-12-11.md`).
4. **Agency-type demand is holding:** "agence web maroc" +10% over 4 years, flat last year; "prix site web maroc" flat
   last year. Businesses that want a professional still search. They just look for an agency/partner, not "create a site".

## 4. What to do about it

- **Sell what AI can't do alone:** a site that brings clients (SEO + Google Ads + tracking), booking/payment integrations
  (CMI, COD, WhatsApp), maintenance, custom apps / AI agents (`/agents-ia`, `/google-ads` pages exist). Lead the offer with
  the result ("des clients", "réservations"), not "un site".
- **New segment: people who tried AI and got stuck.** "J'ai fait mon site avec Wix/Lovable/ChatGPT, il ne ramène rien" →
  refonte + SEO + mise en ligne pro. Test a landing angle + a few keywords (refonte site web, site wix professionnel…) after the 12-18 check.
- **Ads:** keep budget on "agence web …" and city + prix/devis terms (holding up); block DIY/AI-builder searches
  (lovable, bolt, wix, "site web ia", "avec l'ia", "gratuit"; check which are already negatives) — they are now the
  fastest-growing junk. Proposal, not applied.
- **Re-run this check every quarter** (same keywords, Keyword Planner historical metrics via Composio, ~1 call). Next: 2027-03.
