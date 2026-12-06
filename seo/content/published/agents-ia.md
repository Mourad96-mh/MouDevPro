# Published — /agents-ia rewrite

> Status: **approved and implemented in `src/pages/AgentsIaPage.jsx` (2026-12-06), build OK, not yet deployed.**
> Mourad's inputs: Automatisation dès 2 000 DH, Agent WhatsApp IA dès 4 000 DH, no monthly follow-up price; OK to use his lead system as the case study.
> Original note: Source: `research/seo-status-2026-12-06.md` §7.
> Rewrite of the existing page (`src/pages/AgentsIaPage.jsx`, commit 3fd0b99). Slug `/agents-ia` unchanged.
> Keep the anchors `#agents` `#tarifs` `#faq` `#contact` (future Ads sitelinks).
> **Two inputs needed from Mourad before implementing:** the starting price, and permission to use his own
> WhatsApp → Google Sheets → Google Ads lead system as a case study (§ "Cas réel").

## Page brief

- **URL slug:** `/agents-ia` (unchanged)
- **Primary keyword (title + H1 + first 100 words):** agence IA Maroc / agence IA Casablanca
- **Secondary:** agent IA (entreprise), agents IA Maroc, création agent IA, chatbot WhatsApp, automatisation WhatsApp, intelligence artificielle entreprise Maroc
- **Demand (Keyword Planner, Maroc / Casa per month):** agence ia maroc 210 / 90, growing **0 → 390** in 12 months · agent(s) ia 260 / 50, 170 → 320 · intelligence artificielle maroc 170 / 30 · chatbot whatsapp 90 / 20. "automatisation …" ≈ 0: automation is a section, not the target.
- **SERP (12-06, `pws=0`):** AI Overview + clarodigi, void.ma, n0.ma, 2magency, botoologia, tcagency (agencies, use-case articles, budget guides). **0 ads.** MouDevPro not in top 9; GSC: 15 impressions in 3 months, pos ~55.
- **Persona:** PME owner or manager (distribution, import-export, services, tourism) who already lives on WhatsApp and wants fewer repetitive tasks. Fears: price, "the AI will say something wrong", data.
- **Angle vs the agencies:** they sell "AI transformation" from a team. I sell **one useful agent, live in 2–4 weeks, built and supported by the person you talk to**, with a real system I run every day as proof. The keyword says "agence"; the page says "the freelance alternative to an AI agency". Never "nous".

## What changes vs the live page

| Element | Live | Draft | Why |
| --- | --- | --- | --- |
| `<title>` | Création Agent IA pour Entreprise au Maroc \| Développeur Freelance | **Agence IA Maroc : Agents IA & WhatsApp dès 2 000 DH | MouDEV\| MouDEV** | Main search = "agence ia maroc"; price signal like the other pages |
| H1 | Création d'agents IA pour entreprises au Maroc | **Agence IA à Casablanca ? Un développeur IA freelance pour vos agents IA** | Keyword + freelance positioning in one line |
| Intro | Generic list of tasks | Keyword in the first sentence, WhatsApp first, 2–4 weeks, price, devis 24h | QS + Moroccan reality: business runs on WhatsApp |
| Agents | 4 agents (devis first) | 4 agents, **WhatsApp agent first**, Darija mentioned | "chatbot whatsapp" is the 2nd real search; Darija is a local differentiator (sawtia uses it) |
| Automation | Not a section | New section "Automatisation WhatsApp, emails et Google Sheets" | Captures the long tail without a separate page |
| Proof | None | **New "Cas réel"**: Mourad's own lead system | No case study today; agencies show none either |
| Pricing | "Sur devis" | **3 tiers with starting prices** (2 000 / 4 000 DH / sur devis) | Price transparency is the brand's edge; "sur devis" = agency behaviour |
| Freelance vs agence | Implicit | New short comparison table | Answers the "agence" search intent honestly |
| FAQ | 7 Q | 8 Q (adds Darija + "agence ou freelance ?") | FAQPage schema, AI Overview coverage |
| Schema | Service + FAQ + Breadcrumb | Same + `offers` with starting price | Rich result eligibility |

Unchanged: use-cases by sector, 5-step method, commitments, other services, final CTA, phone, tracking ids
(`agents-ia-hero`, `-agents`, `-method`, `-pricing`, `-final`; add `agents-ia-case` for the new section).

---

## Meta

- **`<title>` (≤60):** Agence IA Maroc : Agents IA & WhatsApp dès 2 000 DH |WhatsApp dès 2 000 DH | MouDEV
- **Meta description (150–160):** Agence IA au Maroc ? Je crée vos agents IA : WhatsApp en darija et français, devis, emails, Google Sheets. En ligne en 2 à 4 semaines. Devis gratuit 24h.
  *(153 chars)*
- **og:title:** Agents IA pour entreprises au Maroc | Développeur IA freelance à Casablanca
- **og:description:** Un agent IA utile, en ligne en 2 à 4 semaines, construit par le développeur que vous avez au téléphone. Devis gratuit sous 24h.
- **keywords meta:** drop it (ignored by Google).

## Hero

**H1:** Agence IA à Casablanca ? Un développeur IA freelance pour vos agents IA

**Subheading (first 100 words: contains "agence IA", "agents IA", "Maroc", "Casablanca", "devis gratuit 24h"):**
> Vous cherchez une agence IA au Maroc pour automatiser votre entreprise ? Je crée des agents IA sur mesure qui
> répondent à vos clients sur WhatsApp (en français et en darija), préparent vos devis, trient vos emails et
> remplissent vos tableaux à votre place. Un premier agent utile est en ligne en 2 à 4 semaines, à partir de
> 2 000 DH. Je suis développeur freelance à Casablanca : vous parlez directement avec la personne qui construit
> votre agent, pas avec un commercial. Devis gratuit sous 24h.

**CTA primary:** Demandez votre devis gratuit · **secondary:** Voir un cas réel → `#cas-reel`

**Hero image alt:** Schéma d'un agent IA WhatsApp pour entreprise au Maroc : messages clients, devis automatiques et Google Sheets

## H2 — Les tâches qu'un agent IA fait à votre place

Intro: *Dans une PME marocaine, tout passe par WhatsApp, les emails et un tableau Excel. Ce sont exactement les
endroits où un agent IA fait gagner des heures :*

Keep the 4 existing PROBLEMS items, reorder: (1) "Les mêmes questions, tous les jours" (WhatsApp),
(2) "Des demandes de devis qui attendent", (3) "De la saisie manuelle partout", (4) "Une prospection qui passe toujours après".

## H2 — Les agents IA que je crée (`#agents`)

1. **💬 Agent WhatsApp et site web, 24h/24.** Il répond à vos clients sur WhatsApp Business et sur votre site, en français, en darija, en arabe ou en anglais, à partir de vos prix, vos produits et vos conditions. Il qualifie la demande (besoin, budget, ville) et vous passe la main pour les vrais prospects.
2. **📄 Agent devis et offres de prix.** *(keep live text)*
3. **📥 Traitement des emails et commandes.** *(keep live text)*
4. **🎯 Agent de prospection B2B.** *(keep live text)*

CTA: Obtenir un devis en 24h

## H2 — Automatisation WhatsApp, emails et Google Sheets (`#automatisation`) — NEW

> Tout n'a pas besoin d'intelligence artificielle. Souvent, une simple automatisation suffit, et elle coûte moins cher.
> Je vous dis laquelle des deux convient avant de développer :
>
> - **Chaque message WhatsApp enregistré automatiquement** dans un Google Sheet ou votre CRM, avec la source du client.
> - **Relances automatiques** des devis sans réponse et des clients inactifs.
> - **Rapport quotidien** de vos demandes, ventes ou stocks, envoyé sur WhatsApp ou par email.
> - **Formulaires de votre site connectés** à vos outils, sans copier-coller.
>
> Ces automatisations peuvent ensuite servir de base à un agent IA, quand vous êtes prêt.

## H2 — Cas réel : le système que j'utilise pour mes propres clients (`#cas-reel`) — NEW

*(Needs Mourad's OK. Facts from `LEAD-TRACKING.md`; no client names, no numbers that aren't his.)*

> Je n'ai pas d'agence pour recevoir mes demandes : j'ai construit un système automatique, et je l'utilise tous les jours.
>
> 1. **Chaque visiteur reçoit une référence** (MDP-XXXX) quand il clique sur WhatsApp ou remplit le formulaire.
> 2. **Le message WhatsApp arrive pré-rempli** avec cette référence : je sais d'où vient le client avant de répondre.
> 3. **La demande est enregistrée dans Google Sheets**, avec la page, la ville et la campagne d'origine.
> 4. **Je mets à jour le statut** (qualifié, devis envoyé, client signé)…
> 5. **…et Google Ads le reçoit automatiquement**, pour cibler les clients qui signent vraiment et pas seulement ceux qui cliquent.
>
> C'est ce type de système que je construis pour vous, avec un agent IA en plus pour répondre et qualifier à votre place.

CTA: Je veux le même système → WhatsApp, track `agents-ia-case`

## H2 — Agents IA par secteur d'activité (`#secteurs`)

Keep the 4 live items.

## H2 — Agence IA ou développeur freelance ? (`#freelance`) — NEW

| | Agence IA | Développeur IA freelance |
| --- | --- | --- |
| Votre interlocuteur | Un commercial, puis un chef de projet | La personne qui construit votre agent |
| Premier résultat | Souvent après un long cadrage | Un prototype sur vos vrais messages en 1 à 2 semaines |
| Prix | Équipe et structure à financer | Prix freelance, affiché dès le départ |
| Après la mise en ligne | Ticket de support | Vous m'écrivez sur WhatsApp |

> Si votre projet demande une équipe de dix personnes, une agence est le bon choix et je vous le dirai.
> Pour un ou deux agents qui font gagner du temps tout de suite, un freelance va plus vite et coûte moins cher.

*(No competitor named; no unverifiable claims.)*

## H2 — Ma méthode en 5 étapes (`#methode`)

Keep live. Step 3 add: "…sur vos vrais messages WhatsApp et emails".

## H2 — Prix d'un agent IA au Maroc (`#tarifs`)

Intro: *Des prix de départ clairs. Le devis final dépend des outils à connecter : vous le recevez gratuitement sous 24h.*

| Pack | Pour qui | Inclus | Délai | Prix |
| --- | --- | --- | --- | --- |
| **Automatisation** | Vous voulez arrêter le copier-coller | 1 à 3 automatisations (WhatsApp / formulaires → Google Sheets ou CRM, relances, rapports) | 1 à 2 semaines | dès **2 000 DH** |
| **Agent WhatsApp IA** | Vous recevez trop de messages | Agent entraîné sur vos prix et produits, FR + darija, qualification, passage à un humain, tableau des demandes | 2 à 3 semaines | dès **4 000 DH** |
| **Agent IA sur mesure** | Devis, emails, commandes, CRM/ERP | Agent connecté à vos outils, validation humaine, formation de l'équipe | 3 à 4 semaines | **sur devis** |

Under the table (keep): *Coûts d'utilisation du modèle d'IA payés directement au fournisseur, sans commission.*
(No monthly follow-up price: not offered for now.)

CTA per pack: **Je veux ce pack →** (WhatsApp with the pack name pre-filled)

## H2 — Mes engagements (`#engagements`)

Keep live 5 items. Add: "Si une automatisation simple suffit, je vous la propose à la place d'un agent IA."

## H2 — Mes autres services (`#mes-services`)

Keep live (sur mesure, sites web, Google Ads).

## H2 — Questions fréquentes (`#faq`)

Keep the 7 live Q/A, update "Combien coûte…" with the starting prices, and add:

- **Votre agent IA peut-il répondre en darija ?** Oui. L'agent comprend les messages en darija écrits en lettres latines ou arabes, et peut répondre en darija, en français ou en arabe selon le client. Je le teste sur de vrais messages avant la mise en ligne.
- **Faut-il passer par une agence IA ou un freelance ?** Pour un projet avec beaucoup d'intervenants, une agence. Pour un ou deux agents utiles rapidement, un freelance est plus direct et moins cher : vous parlez avec le développeur, le prototype arrive en 1 à 2 semaines et les prix sont affichés.

## Final CTA (`#contact`)

Keep live title + text ("Quelle tâche voulez-vous ne plus jamais faire à la main ?"), buttons, phone.

## Schema

- Keep `Service` + `FAQPage` + `BreadcrumbList`.
- `Service.name`: "Agence IA Maroc — création d'agents IA et automatisation WhatsApp".
- Add `offers` once prices are set:
  `{"@type":"Offer","priceCurrency":"MAD","price":"4000","description":"Agent WhatsApp IA, à partir de"}` (one per priced pack).
- `serviceType`: add "Chatbot WhatsApp", "Automatisation WhatsApp".

## Internal links to add (other pages → /agents-ia)

- `/services`: anchor "agents IA pour entreprises au Maroc".
- `/google-ads` OTHER_SERVICES card: "agent WhatsApp IA".
- Homepage services section: "automatisation et agents IA".
- Blog `statistiques-web-maroc-2026` (ranks ~#5): one sentence + link "agence IA au Maroc".

## Checklist before implementing

- [ ] Mourad: starting prices for Automatisation and Agent WhatsApp IA (+ monthly follow-up if offered)
- [ ] Mourad: OK to describe his lead system as "Cas réel"
- [ ] Recount title / meta length with the final price
- [ ] Keep slug and anchors; regenerate sitemap
- [ ] Deploy (the site has not been deployed since 2026-11-09: pending build first)
