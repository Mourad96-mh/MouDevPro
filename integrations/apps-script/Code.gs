/**
 * MouDevPro — Lead log + Offline Conversion Import (OCI) export.
 *
 * Replaces the previous Apps Script bound to the leads spreadsheet.
 * - doPost: receives leads from the site (trackLead.js) and appends them
 *   to the "Leads" tab (created automatically with headers if missing).
 * - onEdit: stamps statusUpdatedAt whenever you edit the status column —
 *   OCI requires the conversion time to be AFTER the ad click time.
 * - doGet ?action=oci&token=...: downloads the Google Ads OCI CSV for
 *   qualified leads (stage 1) and signed clients with their real deal
 *   value (stage 2), then marks them as uploaded. Add &preview=1 to
 *   download without marking anything.
 *
 * Deploy: Extensions → Apps Script → paste → Deploy → Manage deployments →
 * edit the EXISTING web app deployment → New version. (Editing the existing
 * deployment keeps the same /exec URL used by the site.)
 */

// ─── CONFIG ──────────────────────────────────────────────────────────────────
var CONFIG = {
  SHEET_NAME: "Leads",

  // Secret for the OCI export URL. Pick a long random string, e.g. from
  // https://www.uuidgenerator.net/ — then export with:
  //   <WEB_APP_URL>?action=oci&token=<ADMIN_TOKEN>
  ADMIN_TOKEN: "CHANGE-ME-LONG-RANDOM-STRING",

  // Conversion actions in Google Ads (Goals → Conversions → Import → clicks).
  // Names must match EXACTLY, including accents.
  CONVERSION_NAME: "Lead Qualifié (OCI)",        // stage 1: a real prospect
  CLIENT_CONVERSION_NAME: "Client Signé (OCI)",  // stage 2: a signed deal

  // Stage 1 value (MAD) per status. Every status listed here counts as a
  // qualified lead; any other status (new, lost…) is never exported.
  OCI_VALUES: {
    "qualified": 200,
    "converted": 200,      // legacy status used in July
    "devis-envoye": 500,
    "client": 500,         // the deal itself is sent by stage 2
  },
  // Stage 2 value when status = "client" and the dealValue cell is empty.
  CLIENT_DEFAULT_VALUE: 3000,

  // Status dropdown offered by setupSheet().
  STATUSES: ["new", "lost", "qualified", "devis-envoye", "client"],

  // Google rejects clicks older than the conversion window (90 days).
  MAX_CLICK_AGE_DAYS: 90,

  TIMEZONE: "GMT+1",          // Africa/Casablanca
  TIMEZONE_HEADER: "+0100",   // OCI CSV Parameters line

  // Anti-spam: ignore a form lead if the same phone was logged < 60s ago.
  DUPLICATE_WINDOW_MS: 60 * 1000,

  // Optional email notification on new leads (leave empty to disable).
  // Not needed for WhatsApp: the devis form opens the visitor's own
  // WhatsApp with their answers pre-filled, so the lead messages you
  // directly — no bot, no API.
  //   NOTIFY_ON: "form" → devis-form submits only · "all" → every lead · "" → off
  // Real address is set in the live script only (see Code.live.gs, git-ignored):
  // this repo is public.
  NOTIFY_EMAIL: "",
  NOTIFY_ON: "form",
};
// ─────────────────────────────────────────────────────────────────────────────

var HEADERS = [
  "timestamp", "ref", "type", "source",
  "name", "phone", "projectType", "budget", "message",
  "city", "service", "page_url",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "gclid", "wbraid", "gbraid",
  "status", "statusUpdatedAt", "conversionUploaded",
  "dealValue", "clientUploaded",
];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  var firstCell = sheet.getRange(1, 1).getValue();
  if (firstCell !== HEADERS[0]) {
    sheet.insertRowBefore(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function colIndex_(name) {
  return HEADERS.indexOf(name) + 1; // 1-based
}

// ─── Lead intake ─────────────────────────────────────────────────────────────

function doPost(e) {
  var out = ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);

  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return out; // ignore malformed posts (and manual editor runs) silently
  }

  var sheet = getSheet_();

  // Anti-spam: same phone within the duplicate window → drop silently.
  if (data.phone && isRecentDuplicate_(sheet, data.phone)) {
    return out;
  }

  var row = HEADERS.map(function (h) {
    switch (h) {
      case "status": return "new";
      case "statusUpdatedAt": return "";
      case "conversionUploaded": return false;
      case "clientUploaded": return false;
      default: return data[h] !== undefined ? String(data[h]) : "";
    }
  });
  sheet.appendRow(row);
  notifyNewLead_(data);
  return out;
}

function leadSummary_(data) {
  return "🔥 Nouveau lead " + (data.ref || "") +
    (data.city ? " (" + data.city + ")" : "") + "\n" +
    "Type: " + (data.type || "—") + "\n" +
    "Nom: " + (data.name || "—") + "\n" +
    "Tél: " + (data.phone || "—") + "\n" +
    "Projet: " + (data.projectType || "—") + "\n" +
    "Budget: " + (data.budget || "—") + "\n" +
    "Message: " + (data.message || "—") + "\n" +
    "Page: " + (data.page_url || "—") + "\n" +
    "gclid: " + (data.gclid ? "oui" : "non") +
    (waReplyLink_(data.phone) ? "\n\nRépondre sur WhatsApp : " + waReplyLink_(data.phone) : "");
}

// wa.me link to answer the lead directly — Moroccan 06/07 numbers → 2126/2127.
function waReplyLink_(phone) {
  var p = String(phone || "").replace(/[\s.\-+]/g, "");
  if (/^00212/.test(p)) p = p.slice(2);
  else if (/^0[5-7]\d{8}$/.test(p)) p = "212" + p.slice(1);
  return /^212[5-7]\d{8}$/.test(p) ? "https://wa.me/" + p : "";
}

// Run once from the Apps Script editor: grants the "send email" permission
// and sends a sample notification, so you can see what a lead email looks like.
function testNotify() {
  notifyNewLead_({
    type: "form", ref: "MDP-TEST", city: "Casablanca", name: "Test",
    phone: "0600000000", projectType: "vitrine", budget: "5000-15000",
    message: "Email de test — à ignorer", page_url: "https://www.moudevpro.com/contact",
  });
}

function notifyNewLead_(data) {
  if (!CONFIG.NOTIFY_EMAIL || !CONFIG.NOTIFY_ON) return;
  if (CONFIG.NOTIFY_ON === "form" && data.type !== "form") return;

  var summary = leadSummary_(data);
  try {
    MailApp.sendEmail({
      to: CONFIG.NOTIFY_EMAIL,
      subject: summary.split("\n")[0],
      body: summary,
    });
  } catch (err) {
    // Never let a notification failure block the lead from being logged.
  }
}

function isRecentDuplicate_(sheet, phone) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  var start = Math.max(2, lastRow - 20); // only recent rows matter for a 60s window
  var values = sheet.getRange(start, 1, lastRow - start + 1, HEADERS.length).getValues();
  var now = Date.now();
  var tsCol = colIndex_("timestamp") - 1;
  var phoneCol = colIndex_("phone") - 1;
  var typeCol = colIndex_("type") - 1;
  return values.some(function (r) {
    if (r[typeCol] !== "form" || String(r[phoneCol]) !== String(phone)) return false;
    var t = new Date(r[tsCol]).getTime();
    return !isNaN(t) && now - t < CONFIG.DUPLICATE_WINDOW_MS;
  });
}

// ─── Status timestamp (simple trigger — fires on manual edits) ───────────────

function onEdit(e) {
  var sheet = e.range.getSheet();
  if (sheet.getName() !== CONFIG.SHEET_NAME) return;
  if (e.range.getColumn() !== colIndex_("status") || e.range.getRow() < 2) return;
  var stamp = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, "yyyy-MM-dd HH:mm:ss");
  sheet.getRange(e.range.getRow(), colIndex_("statusUpdatedAt")).setValue(stamp);
}

// Run ONCE from the editor (select setupSheet → ▶ Run) after pasting this
// version: writes the two new headers (dealValue, clientUploaded) at the end
// without moving existing data, and adds a dropdown on the status column.
function setupSheet() {
  var sheet = getSheet_();
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  var rows = sheet.getMaxRows() - 1;
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(CONFIG.STATUSES.concat(["converted"]), true)
    .setAllowInvalid(true)
    .build();
  sheet.getRange(2, colIndex_("status"), rows, 1).setDataValidation(rule);
  sheet.getRange(2, colIndex_("dealValue"), rows, 1).setNumberFormat("0");
}

// ─── OCI export ──────────────────────────────────────────────────────────────

function doGet(e) {
  // e is undefined when run manually from the editor (e.g. to authorize scopes)
  var params = (e && e.parameter) || {};

  // Diagnostic: ?action=diag&token=... appends a marker row and reports
  // which spreadsheet this deployment writes to (container id/name/url,
  // tabs, row counts). Delete the marker row after use.
  if (params.action === "diag") {
    if (params.token !== CONFIG.ADMIN_TOKEN) {
      return ContentService.createTextOutput("Forbidden");
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var diagSheet = getSheet_();
    var before = diagSheet.getLastRow();
    diagSheet.appendRow(["DIAG-" + new Date().toISOString(), "diag-marker"]);
    return ContentService.createTextOutput(JSON.stringify({
      containerId: ss.getId(),
      containerName: ss.getName(),
      containerUrl: ss.getUrl(),
      tabs: ss.getSheets().map(function (s) { return s.getName(); }),
      leadsRowsBefore: before,
      leadsRowsAfter: diagSheet.getLastRow(),
    }, null, 2)).setMimeType(ContentService.MimeType.JSON);
  }

  if (params.action !== "oci") {
    return ContentService.createTextOutput("MouDevPro lead endpoint");
  }
  if (params.token !== CONFIG.ADMIN_TOKEN || CONFIG.ADMIN_TOKEN.indexOf("CHANGE-ME") === 0) {
    return ContentService.createTextOutput("Forbidden");
  }

  var preview = params.preview === "1"; // ?preview=1 → download only, mark nothing
  var oci = collectOci_(false);
  if (!preview) markUploaded_(oci);

  var lines = ["Parameters:TimeZone=" + CONFIG.TIMEZONE_HEADER, OCI_HEADER.join(",")]
    .concat(oci.rows.map(function (r) { return r.join(","); }));
  var stamp = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, "yyyyMMdd-HHmm");
  return ContentService.createTextOutput(lines.join("\n"))
    .downloadAsFile((preview ? "oci-preview-" : "oci-export-") + stamp + ".csv");
}

var OCI_HEADER = [
  "Google Click ID", "Conversion Name", "Conversion Time",
  "Conversion Value", "Conversion Currency",
];

// Builds the OCI lines from the Leads tab.
//   includeUploaded = false → only lines never sent (manual CSV export)
//   includeUploaded = true  → every eligible line of the last 90 days
//     (scheduled upload tab: Google ignores lines it already imported,
//     same click + same action + same time)
function collectOci_(includeUploaded) {
  var sheet = getSheet_();
  var lastRow = sheet.getLastRow();
  var out = { rows: [], leadRows: [], clientRows: [] };
  if (lastRow < 2) return out;

  var maxAgeMs = CONFIG.MAX_CLICK_AGE_DAYS * 24 * 3600 * 1000;
  var values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  values.forEach(function (r, i) {
    var status = String(r[colIndex_("status") - 1]).trim();
    var gclid = String(r[colIndex_("gclid") - 1]).trim();
    if (!gclid) return;

    // Skip clicks Google would reject (older than the conversion window).
    var clickTime = new Date(r[colIndex_("timestamp") - 1]).getTime();
    if (isNaN(clickTime) || Date.now() - clickTime > maxAgeMs) return;

    // Conversion time must be after the click — use the status edit time,
    // never the original lead timestamp.
    var when = r[colIndex_("statusUpdatedAt") - 1];
    var whenStr = Utilities.formatDate(when ? new Date(when) : new Date(),
      CONFIG.TIMEZONE, "yyyy-MM-dd HH:mm:ss");

    // Stage 1 — qualified lead.
    var leadValue = CONFIG.OCI_VALUES[status];
    if (leadValue && (includeUploaded || !isTrue_(r[colIndex_("conversionUploaded") - 1]))) {
      out.rows.push([gclid, CONFIG.CONVERSION_NAME, whenStr, leadValue, "MAD"]);
      out.leadRows.push(i + 2);
    }

    // Stage 2 — signed client with the real deal value.
    if (status === "client" && (includeUploaded || !isTrue_(r[colIndex_("clientUploaded") - 1]))) {
      var deal = parseValue_(r[colIndex_("dealValue") - 1]) || CONFIG.CLIENT_DEFAULT_VALUE;
      out.rows.push([gclid, CONFIG.CLIENT_CONVERSION_NAME, whenStr, deal, "MAD"]);
      out.clientRows.push(i + 2);
    }
  });
  return out;
}

function markUploaded_(oci) {
  var sheet = getSheet_();
  oci.leadRows.forEach(function (rowNum) {
    sheet.getRange(rowNum, colIndex_("conversionUploaded")).setValue(true);
  });
  oci.clientRows.forEach(function (rowNum) {
    sheet.getRange(rowNum, colIndex_("clientUploaded")).setValue(true);
  });
}

// ─── Scheduled upload (Google Ads Data manager reads these files) ───────────
// Data manager links ONE Google Sheet to ONE conversion action and only reads
// the first tab. So each stage gets its own small spreadsheet, holding only
// click IDs, times and values (no names, no phones):
//   "OCI – Lead Qualifié"  → Google Ads action created from that connection
//   "OCI – Client Signé"   → idem, with the real deal value
// Run setupOciFiles() ONCE from the editor: it creates both files, saves their
// IDs in Script properties, fills them and logs their links.
var OCI_FILES = [
  { key: "OCI_LEAD_FILE_ID", title: "OCI – Lead Qualifié", stage: "lead" },
  { key: "OCI_CLIENT_FILE_ID", title: "OCI – Client Signé", stage: "client" },
];
var OCI_FILE_HEADER = ["Google Click ID", "Conversion Time", "Conversion Value", "Conversion Currency"];

function setupOciFiles() {
  var props = PropertiesService.getScriptProperties();
  OCI_FILES.forEach(function (f) {
    if (props.getProperty(f.key)) return; // already created
    var file = SpreadsheetApp.create(f.title);
    props.setProperty(f.key, file.getId());
  });
  syncOciTab();
  OCI_FILES.forEach(function (f) {
    Logger.log(f.title + " → " + SpreadsheetApp.openById(props.getProperty(f.key)).getUrl());
  });
}

// Refreshes both files (called every hour by the trigger from installDailySync).
function syncOciTab() {
  var props = PropertiesService.getScriptProperties();
  var oci = collectOci_(true);
  // Each time carries its own offset ("2026-11-19 14:30:00+01:00"); row 1 =
  // column names, as Data manager expects.
  var tz = CONFIG.TIMEZONE_HEADER.slice(0, 3) + ":" + CONFIG.TIMEZONE_HEADER.slice(3);
  OCI_FILES.forEach(function (f) {
    var id = props.getProperty(f.key);
    if (!id) return; // setupOciFiles() not run yet
    var actionName = f.stage === "lead" ? CONFIG.CONVERSION_NAME : CONFIG.CLIENT_CONVERSION_NAME;
    var rows = oci.rows.filter(function (r) { return r[1] === actionName; });
    var data = [OCI_FILE_HEADER].concat(rows.map(function (r) {
      return [r[0], r[2] + tz, r[3], r[4]];
    }));
    var tab = SpreadsheetApp.openById(id).getSheets()[0];
    tab.clearContents();
    tab.getRange(1, 1, data.length, 4).setNumberFormat("@"); // keep times as plain text
    tab.getRange(1, 1, data.length, 4).setValues(data);
  });
  markUploaded_(oci);
}

// Run ONCE from the editor (select installDailySync → ▶ Run): refreshes the
// OCI files every hour, so they are always ready when Google Ads reads them.
function installDailySync() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === "syncOciTab") ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger("syncOciTab").timeBased().everyHours(1).create();
  syncOciTab();
}

function isTrue_(v) {
  return v === true || String(v).toUpperCase() === "TRUE";
}

// "15 000", "15000 DH", 15000 → 15000 ; empty/invalid → 0
function parseValue_(v) {
  if (typeof v === "number") return v > 0 ? v : 0;
  var n = Number(String(v || "").replace(/[^\d.]/g, ""));
  return n > 0 ? n : 0;
}
