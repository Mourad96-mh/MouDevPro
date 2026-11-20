# Lead tracking — Google Sheet + Apps Script (server side)

The site has **no backend**: leads are logged to a Google Sheet through the
Apps Script web app whose URL is in `src/utils/trackLead.js`
(`APPS_SCRIPT_URL`). `Code.gs` in this folder is the full replacement script —
it adds the qualification fields, the visitor **ref** (`MDP-XXXX`), lead
**status** tracking, and the **OCI (Offline Conversion Import) CSV export**.

## How the system fits together

1. **Landing** — `AttributionCapture` stores `gclid`/`wbraid`/`gbraid`/UTMs in
   the `mdp_attr` cookie (90 days = the OCI upload window) and assigns the
   visitor a stable ref like `MDP-4F7K`.
2. **Lead** — every WhatsApp tap, phone tap and devis-form submit posts a row
   to the Sheet with the ref + attribution. WhatsApp opens pre-filled with
   *"Bonjour, je souhaite un devis pour mon projet (Réf: MDP-4F7K)"*.
3. **Qualification (you, weekly)** — when a WhatsApp conversation turns into a
   real prospect, find their Réf in the Sheet and set `status` to `qualified`,
   then `devis-envoye` / `client` / `perdu` as it progresses. The script
   auto-stamps `statusUpdatedAt` (OCI needs a conversion time after the click).
4. **Export** — open the export URL (below); it downloads the OCI CSV and
   marks those rows `conversionUploaded` so they are never exported twice.
5. **Upload** — Google Ads → Tools → Conversions → Uploads → upload the CSV.

## Installing the script (one-time, ~5 min)

1. Open the leads spreadsheet → **Extensions → Apps Script**.
2. Replace the existing code with `Code.gs` from this folder.
3. In `CONFIG` at the top, set `ADMIN_TOKEN` to a long random string.
4. **Deploy → Manage deployments → ✏️ edit the existing deployment →
   Version: New version → Deploy.** Editing the existing deployment keeps the
   same `/exec` URL, so the site needs no change. (A brand-new deployment
   would mint a new URL — then `APPS_SCRIPT_URL` in `trackLead.js` must be
   updated.)
5. The script writes to a tab named **`Leads`** and creates it with headers on
   first use. Your old rows stay untouched in the old tab.

## How leads reach your WhatsApp (no bot, no API)

After submitting the devis form, the visitor's own WhatsApp opens with all
their answers pre-filled (nom, tél, ville, projet, budget, message + Réf) —
they tap "Envoyer" and the lead arrives in your WhatsApp **from the lead
themselves**, so you reply in the same thread. If they don't tap send, the
lead is still fully logged in the Sheet — nothing is lost.

Email copy (on since 2026-10-30, address set in the live script only — this repo is public): `CONFIG.NOTIFY_EMAIL`
(empty = off). `NOTIFY_ON`: `"form"` = form submits only · `"all"` = every lead · `""` = off.
The email includes a "Répondre sur WhatsApp" link to the lead's number. It is sent with
`MailApp` from your own Google account (no third-party service). Run `testNotify` once from
the editor to grant the email permission and receive a sample. A notification failure
never blocks the lead from being logged.

## Status values

| status | meaning | sent to Google Ads |
| --- | --- | --- |
| `new` | just arrived (default) | — |
| `lost` | not interested / dead lead | — |
| `qualified` | real prospect confirmed in WhatsApp | "Lead Qualifié (OCI)" 200 |
| `devis-envoye` | quote sent | "Lead Qualifié (OCI)" 500 |
| `client` | signed — **type the deal amount in `dealValue`** | "Lead Qualifié (OCI)" 500 + "Client Signé (OCI)" = `dealValue` (3000 if empty) |

Two stages, each sent once: `conversionUploaded` flags the qualified-lead line,
`clientUploaded` flags the signed-deal line. So a lead marked `qualified` this
week and `client` next month sends the sale next month too. Clicks older than
90 days are skipped (Google would reject them). Values are tunable in `CONFIG`.

After pasting a new version, run `setupSheet` once from the editor: it adds the
`dealValue` / `clientUploaded` headers at the end and a status dropdown.

## Automatic upload (Google Ads Data manager)

Google removed Goals → Conversions → Uploads → Schedules (the page now says
"use Data Manager"). A Data manager Google Sheets import links **one file to
one new conversion action** and reads only the **first tab**, so the script
writes two small one-tab spreadsheets, holding only click ID, time, value and
currency (no names, no phones):

| File | Content | Data manager action |
| --- | --- | --- |
| **OCI – Lead Qualifié** | statuses qualified / devis-envoye / client | "Lead Qualifié" (200 / 500 MAD) |
| **OCI – Client Signé** | status client, value = `dealValue` | "Client Signé" (deal amount) |

Setup, once:

1. Run `setupOciFiles` from the editor: it creates both files (IDs saved in
   Script properties), fills them and logs their links. Running it again
   never creates duplicates.
2. Run `installDailySync` (if not done yet): hourly trigger that refreshes both
   files with every eligible line of the last 90 days.
3. In Google Ads → Data manager → + Connect product → Google Sheets → direct
   connection → Conversions → Offline conversions → pick ONE file. Map
   Conversion date/time ← `Conversion_Time` (format "with time zone"),
   GCLID ← `Google_Click_ID`, Value ← `Conversion_Value`, Currency ←
   `Conversion_Currency`, everything else None → "Create an offline
   conversion action". Repeat for the other file.
4. Check the new actions are **secondary** and their goals not biddable
   (creating an action makes its goal biddable at account level).

Data manager remembers a file's columns: after changing a file, restart the
connection flow from scratch, not with Back. Google ignores lines it already
imported (same click, action and time), so re-reading everything never
double-counts. The manual export URL below still works as a fallback.

## Export URL

```
<APPS_SCRIPT_URL>?action=oci&token=<ADMIN_TOKEN>
```

Add `&preview=1` to look at the file without marking anything as uploaded.
Bookmark it. It downloads `oci-export-YYYYMMDD-HHmm.csv` in the exact format
Google Ads expects:

```
Parameters:TimeZone=+0100
Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency
<gclid>,Lead Qualifié (OCI),2026-07-10 14:30:00,200,MAD
```

## Google Ads manual steps (after deploy)

1. Form conversion action **"Formulaire Devis"** (Website → Submit lead form,
   200 MAD, count One, 90-day window) — created 2026-11-07, label in
   `FORM_CONVERSION_LABEL` in `src/utils/conversions.js`. (The previous
   "Submit lead form" action had been removed in Ads.)
2. Create conversion action **"Lead Qualifié (OCI)"** (Import → Conversions
   from clicks, count One). The name must match `CONFIG.CONVERSION_NAME`
   exactly.
3. Demote the existing WhatsApp/phone click conversion to **Secondary**;
   set the two new actions as **Primary**.
4. After ~1 week of form data: consider Maximize Conversions with
   tCPA 120–150 MAD. Expect 1–2 weeks of learning-mode volatility.
