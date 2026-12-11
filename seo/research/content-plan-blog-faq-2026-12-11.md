# Content plan — blog + FAQ (2026-12-11)

Step 4 of `seo-plan-moreco-method-2026-12-11.md`. Data: GSC Morocco 90 days (2026-09-10 → 12-09),
Keyword Planner volumes, live checks of 12-11 (`data/gsc/mots-cles-clients-2026-12-11.csv`).

## Rules for every article

- One question a client really searches → the title holds that search + the place ("au Maroc", "à Casablanca").
- Answer in the first 2–3 sentences (40–60 words): that's what Google's AI Overview (on ~80% of our searches) quotes.
- 1,200–1,800 words, freelance voice ("je"), real prices in DH, one case/example from my work.
- 2–3 links with search-word anchors to the money page (/tarifs, /ecommerce, city page) + "Devis gratuit sous 24h" CTA.
- Ends with an `## FAQ` section (3–5 questions): `BlogPostPage.jsx` turns it into FAQPage schema automatically.
- Same day: GBP post (photo + link) and indexing request in GSC.
- Flow: draft in `seo/content/drafts/<slug>.md` → Mourad reviews → add to `src/data/blogPosts.js` → build + deploy.

## Calendar (Monday + Thursday)

| Date | Article (working title) | Target search | Evidence | Links to |
| --- | --- | --- | --- | --- |
| Mon 12-14 | **Rewrite** "Combien coûte un site web au Maroc en 2026 ? Prix réels par type de site" (`/blog/prix-site-web-maroc-2026`) | combien coûte un site web au maroc · prix site web maroc | Existing post gets 1 impression (pos 80); /tarifs at pos 31–46 on price searches; websuccess/connectme/dotma hold it with price guides | /tarifs |
| Thu 12-17 | "Site web pour restaurant à Casablanca et Marrakech : menu, réservation, prix" | création site restaurant marrakech · site web restaurant casablanca | 32 impr at pos 10.9 with no dedicated page; no specialist competitor | /marrakech, /casablanca |
| Mon 12-21 | "Vendre en ligne au Maroc : paiement à la livraison, CMI, livraison — le guide" | vendre en ligne maroc · comment vendre en ligne maroc | 37 impr pos 17; naps.ma / Jumia hold it (not service providers) | /ecommerce |
| Thu 12-24 | "Création site web à Tanger : prix, délais, exemples" | création site web tanger | 210 searches/mo, no Tanger page; test before building a city page | /tarifs, homepage |
| Mon 12-28 | "WordPress ou site sur mesure au Maroc : lequel choisir ?" | développeur wordpress maroc · freelance wordpress maroc | 74 + 19 impr, pos 17–62 | /services, /developpeur-web-freelance-maroc |
| Thu 12-31 | "Site web pour médecin, clinique ou cabinet au Maroc" | site web médecin maroc · cabinet | Niche, nobody targets it; strong intent (cabinet = paying client) | /services, /tarifs |
| Mon 01-04 | "Site web pour agence immobilière au Maroc : annonces, recherche, leads" | site web agence immobilière maroc | Niche, nobody targets it | /services |
| Thu 01-07 | "Nom de domaine .ma et hébergement : prix et choix au Maroc" | hébergement site web maroc · nom de domaine .ma prix | 40 searches/mo; hosts hold it, but a buyer's guide angle is open | /tarifs |

Then: Agadir and Fès articles (70 and 50/mo), refresh `/blog/freelance-creation-site-web-maroc` (453 impr, pos 30)
and `/blog/choisir-developpeur-web-freelance-maroc` (256 impr, pos 32), which already get impressions but sit on page 3.

## FAQ plan

Already in place: FAQ + FAQPage schema on home/city pages (16 shared questions), /tarifs (6), /ecommerce (9),
/marrakech (5), /rabat (6), /agents-ia, /google-ads, /developpeur-web-freelance-maroc.

Note: Google shows FAQ rich results only for government/health sites since 2023, so FAQs won't add stars or
drop-downs to our results. They still count for long-tail searches and for AI Overview / ChatGPT citations,
so they are worth doing, written as direct answers.

To do:
1. **Add missing questions people actually search** (one sentence answer first, then detail):
   - /tarifs: "Peut-on créer un site web gratuit au Maroc ?" (gratuit: 20/mo + 55 impr) · "Combien coûte une
     boutique en ligne au Maroc ?" (prix création boutique en ligne maroc, 16 impr) · "Combien coûte une application web ?"
   - /marrakech: "Combien coûte un site pour restaurant à Marrakech ?" (32 impr)
   - /casablanca: "Combien coûte un site web à Casablanca ?" if not already rendered (création site web casablanca prix, 20/mo)
   - /rabat: keep Témara question (Ads signal).
2. **Every new article ends with a FAQ** (3–5 questions), auto-schema.
3. **Rewrite the first sentence of each existing answer** so it answers directly (number, delay, yes/no) — easier for AI to quote.
4. No separate /faq page: it would repeat the page FAQs and compete with them.
