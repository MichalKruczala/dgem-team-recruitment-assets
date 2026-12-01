/*
 * AGEM Design System - transactional email shell
 *
 * The canonical AGEM notification email. Every AGEM service (Studio, Game,
 * Knowledge Base, LLM Gateway, Adaptive Agent, Synthetic Data) renders its
 * notifications inside this shell, so an AGEM email looks the same wherever it
 * comes from.
 *
 * Email clients strip external stylesheets and cannot read CSS custom
 * properties, so every rule is written twice: inline on the element, which is
 * what Outlook and Gmail render, and as a `dgem-*` class, which the head
 * restyles. The content helpers always emit the LIGHT palette inline, so a
 * stored template body is theme-agnostic: the shell decides the palette by
 * overriding those classes.
 *
 * Backends mirror this file in app/services/email_layout.py. Keep the two in
 * step; the Python one is what actually sends.
 */

/* ── Palette ──────────────────────────────────────────────────────────────
   Email cannot read CSS custom properties, so the token values are resolved
   here. Keep this table in sync with src/css/tokens.css. */

const LIGHT = {
  page: "#F3F4F5", // --color-page-bg
  card: "#FFFFFF", // --color-background
  text: "#121A38", // --color-foreground
  muted: "#404040", // --color-muted-foreground (grey-700)
  border: "#ECECEC", // --color-border (grey-200)
  buttonBg: "#121A38", // --dgem-dark-blue, same as .dgem-btn--filled
  buttonText: "#FFFFFF", // --dgem-white
  link: "#0058AB", // --color-primary (dgem-blue)
  calloutBg: "#FAFAFA", // --color-card (grey-50)
  accent: "#02CDC9", // --dgem-turquoise
};

const DARK = {
  page: "#0E1430", // --color-page-bg (dark)
  card: "#121A38", // --color-background (dark)
  text: "#FAFAFA", // --color-foreground (dark)
  muted: "#A3A3A3", // --color-muted-foreground (grey-400)
  border: "#2A3260", // --color-border (dark)
  buttonBg: "#FFFFFF", // .dark .dgem-btn--filled flips to white
  buttonText: "#121A38", // --dgem-dark-blue
  link: "#1DB8F2", // --color-primary (dark)
  calloutBg: "#182044", // --color-card (dark)
  accent: "#02CDC9", // --dgem-turquoise, constant in both themes
};

/* Ubuntu is the AGEM face. Apple Mail and iOS Mail honour the @import, every
   other client falls through the stack. */
const FONT = "'Ubuntu','Segoe UI',Tahoma,Geneva,Verdana,sans-serif";

const CONTENT_PLACEHOLDER = "<!-- EMAIL_CONTENT -->";

/* ── Content helpers ──────────────────────────────────────────────────────
   Always LIGHT inline, always classed. The shell repaints them.

   The class is not decoration: it is the whole contract. The shell can only
   repaint what carries one, so a body composed by hand, or stored from an
   older version of these helpers, keeps its light inline colours and lands as
   dark ink on a dark card. Compose a body from these functions, or give your
   own markup the same classes. */

function heading(text) {
  return (
    `<h1 class="dgem-heading" style="margin:0 0 24px 0;font-family:${FONT};` +
    `font-size:32px;line-height:40px;font-weight:700;color:${LIGHT.text};">${text}</h1>`
  );
}

/** Section title inside a body. 18/24 Semibold, with room above it. */
function subheading(text) {
  return (
    `<p class="dgem-heading" style="margin:24px 0 12px 0;font-family:${FONT};` +
    `font-size:18px;line-height:24px;font-weight:600;color:${LIGHT.text};">${text}</p>`
  );
}

function p(text, center = false) {
  const align = center ? "center" : "left";
  return (
    `<p class="dgem-text" style="margin:0 0 16px 0;font-family:${FONT};font-size:16px;` +
    `line-height:24px;font-weight:400;color:${LIGHT.text};text-align:${align};">${text}</p>`
  );
}

function small(text, center = false) {
  const align = center ? "center" : "left";
  return (
    `<p class="dgem-muted" style="margin:0 0 8px 0;font-family:${FONT};font-size:14px;` +
    `line-height:20px;font-weight:400;color:${LIGHT.muted};text-align:${align};">${text}</p>`
  );
}

function detailRow(label, value, head = false) {
  const weight = head ? "700" : "400";
  const labelClass = head ? "dgem-cell-label dgem-cell-head" : "dgem-cell-label";
  const labelColor = head ? LIGHT.text : LIGHT.muted;
  const cell =
    `padding:8px 16px;font-family:${FONT};font-size:14px;line-height:20px;` +
    `border-bottom:1px solid ${LIGHT.border};`;
  return (
    "<tr>" +
    `<td class="${labelClass}" width="194" style="${cell}border-right:1px solid ${LIGHT.border};` +
    `width:194px;color:${labelColor};font-weight:${weight};">${label}</td>` +
    `<td class="dgem-cell-value" style="${cell}color:${LIGHT.text};font-weight:${weight};">${value}</td>` +
    "</tr>"
  );
}

function detailsTable(rows) {
  return (
    '<table role="presentation" class="dgem-table" border="0" cellpadding="0" cellspacing="0" ' +
    'style="width:100%;margin:0 0 24px 0;border-collapse:collapse;' +
    `border:1px solid ${LIGHT.border};border-bottom:0;">${rows}</table>`
  );
}

function button(url, label) {
  // The border is the label colour, not the fill. Outlook dark mode darkens light
  // surfaces and leaves already-dark ones alone, so a near-black pill on a card it
  // just darkened loses its edge.
  return (
    '<table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin:8px 0 24px 0;">' +
    "<tr><td>" +
    "<!--[if mso]>" +
    '<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" ' +
    `href="${url}" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="50%" stroked="t" ` +
    `strokecolor="${LIGHT.buttonText}" strokeweight="2px" ` +
    `fillcolor="${LIGHT.buttonBg}"><w:anchorlock/>` +
    `<center style="color:${LIGHT.buttonText};font-family:${FONT};font-size:16px;font-weight:500;">${label}</center>` +
    "</v:roundrect><![endif]-->" +
    "<!--[if !mso]><!-->" +
    `<a class="dgem-button" href="${url}" target="_blank" rel="noopener" ` +
    `style="display:inline-block;background-color:${LIGHT.buttonBg};color:${LIGHT.buttonText};` +
    `font-family:${FONT};font-size:16px;line-height:44px;font-weight:500;text-decoration:none;` +
    `border-radius:24px;border:2px solid ${LIGHT.buttonText};padding:0 30px;mso-padding-alt:0;">${label}</a>` +
    "<!--<![endif]-->" +
    "</td></tr></table>"
  );
}

function callout(text) {
  return (
    '<table role="presentation" class="dgem-callout" border="0" cellpadding="0" cellspacing="0" ' +
    `style="width:100%;margin:0 0 24px 0;background-color:${LIGHT.calloutBg};` +
    `border-left:4px solid ${LIGHT.accent};border-radius:4px;">` +
    `<tr><td class="dgem-text" style="padding:16px;font-family:${FONT};font-size:14px;` +
    `line-height:20px;color:${LIGHT.text};">${text}</td></tr></table>`
  );
}

function link(url, label) {
  return `<a class="dgem-link" href="${url}" style="color:${LIGHT.link};text-decoration:underline;">${label}</a>`;
}

function spacer(px = 16) {
  return `<div style="height:${px}px;line-height:${px}px;font-size:1px;">&nbsp;</div>`;
}

/* ── Shell ────────────────────────────────────────────────────────────────── */

/**
 * The class overrides that repaint a body for a palette.
 *
 * `prefix` scopes every rule under an attribute selector. Outlook.com dark
 * mode ignores the media query and rewrites the DOM instead, tagging what it
 * recoloured with data-ogsc and what it repainted with data-ogsb, so the only
 * way to answer it is to restate the palette under those selectors. Prefixed
 * and unprefixed come from this one function on purpose: the hand-written
 * Outlook copy had drifted and was missing the button, which is how a navy
 * pill ended up invisible on a navy card.
 */
function paletteRules(c, prefix = "") {
  const p = prefix ? `${prefix} ` : "";
  const page = prefix
    ? `\n      ${p}.dgem-page, ${p}.dgem-page-cell { background-color: ${c.page} !important; }`
    : `\n      body, .dgem-page, .dgem-page-cell { background-color: ${c.page} !important; }`;
  return (
    page +
    `
      ${p}.dgem-card { background-color: ${c.card} !important; color: ${c.text} !important; }
      ${p}.dgem-heading, ${p}.dgem-text, ${p}.dgem-cell-value { color: ${c.text} !important; }
      ${p}.dgem-muted, ${p}.dgem-cell-label { color: ${c.muted} !important; }
      ${p}.dgem-cell-head { color: ${c.text} !important; }
      ${p}.dgem-table, ${p}.dgem-cell-label, ${p}.dgem-cell-value { border-color: ${c.border} !important; }
      ${p}.dgem-callout { background-color: ${c.calloutBg} !important; }
      ${p}.dgem-button { background-color: ${c.buttonBg} !important; color: ${c.buttonText} !important; border-color: ${c.buttonText} !important; }
      ${p}.dgem-link { color: ${c.link} !important; }`
  );
}

const LOGO_SWAP = `
      .dgem-logo-light { display: none !important; max-height: 0 !important; overflow: hidden !important; }
      .dgem-logo-dark { display: block !important; max-height: none !important; overflow: visible !important; }`;

/**
 * Outlook.com dark mode, answered under both attributes it stamps.
 *
 * A light email still has to carry this. Outlook.com repaints the page dark
 * whatever the meta says, and without these rules the text keeps its light
 * palette: navy heading on a navy background.
 */
function outlookDarkBlock() {
  return ["[data-ogsc]", "[data-ogsb]"]
    .map(
      (attr) =>
        paletteRules(DARK, attr) +
        `\n      ${attr} .dgem-logo-light { display: none !important; max-height: 0 !important; overflow: hidden !important; }` +
        `\n      ${attr} .dgem-logo-dark { display: block !important; max-height: none !important; overflow: visible !important; }`,
    )
    .join("");
}

function styleBlock(theme) {
  let themed;
  if (theme === "auto") {
    themed =
      "\n    @media (prefers-color-scheme: dark) {" +
      paletteRules(DARK) +
      LOGO_SWAP +
      "\n    }" +
      outlookDarkBlock();
  } else if (theme === "dark") {
    themed = "\n" + paletteRules(DARK) + LOGO_SWAP;
  } else {
    themed = "\n" + paletteRules(LIGHT) + outlookDarkBlock();
  }

  // The webfont import sits in its own element. Some Outlook builds abandon a
  // whole style block when they hit an @import, taking the palette with it.
  return `  <style type="text/css">
    @import url("https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&display=swap");
  </style>
  <style type="text/css">
    body { margin: 0; padding: 0; width: 100% !important; }
    table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    td { vertical-align: top; }
    td, p, a, li, h1, h2 { mso-line-height-rule: exactly; }
    body, table, td, p, a, li { -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%; }
    img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
    p, h1, h2, ul, ol { margin: 0; }
    a { word-wrap: break-word; }
    a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }
    @media only screen and (max-width: 640px) {
      .dgem-card { width: 100% !important; border-radius: 0 !important; }
      .dgem-cell { padding: 32px 24px !important; }
      .dgem-heading { font-size: 26px !important; line-height: 32px !important; }
    }
${themed}
  </style>`;
}

/**
 * Build the full shell. `content` is dropped in at CONTENT_PLACEHOLDER.
 *
 * @param {object} opts
 * @param {"auto"|"light"|"dark"} [opts.theme]  auto adds the prefers-color-scheme block
 * @param {string} [opts.logoLight]  data URI or URL for the navy lockup
 * @param {string} [opts.logoDark]   data URI or URL for the white lockup
 * @param {string} [opts.appName]    service name shown in the footer
 * @param {string} [opts.preheader]  hidden inbox preview line
 * @param {string} [opts.content]    inner HTML, defaults to the placeholder
 */
function shell(opts = {}) {
  const {
    theme = "auto",
    logoLight = "",
    logoDark = "",
    appName = "AGEM",
    preheader = "",
    content = CONTENT_PLACEHOLDER,
  } = opts;

  const c = theme === "dark" ? DARK : LIGHT;
  const hidden =
    "display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;";

  // Dark ships one lockup. Light and auto ship both: Outlook.com may repaint
  // the card dark underneath a light email, and the navy mark vanishes into it.
  const imgBase = 'width="72" height="64" alt="AGEM"';
  let logoBlock;
  if (theme === "dark") {
    logoBlock = `<img class="dgem-logo-dark" src="${logoDark}" ${imgBase} style="display:block;width:72px;height:64px;">`;
  } else {
    logoBlock =
      `<img class="dgem-logo-light" src="${logoLight}" ${imgBase} style="display:block;width:72px;height:64px;">` +
      "<!--[if !mso]><!-->" +
      `<img class="dgem-logo-dark" src="${logoDark}" ${imgBase} style="display:none;width:72px;height:64px;max-height:0;overflow:hidden;mso-hide:all;">` +
      "<!--<![endif]-->";
  }

  const scheme = theme === "auto" ? "light dark" : theme;

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="format-detection" content="telephone=no">
  <meta name="color-scheme" content="${scheme}">
  <meta name="supported-color-schemes" content="${scheme}">
  <title>${appName}</title>
  <!--[if gte mso 9]><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
${styleBlock(theme)}
</head>
<body bgcolor="${c.page}" style="margin:0;padding:0;background-color:${c.page};">
  <div style="${hidden}">${preheader}</div>
  <table role="presentation" class="dgem-page" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="${c.page}" style="width:100%;background-color:${c.page};">
    <tr>
      <td align="center" class="dgem-page-cell" bgcolor="${c.page}" style="padding:32px 16px;">
        <!--[if gte mso 9]>
        <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;">
        <v:fill type="tile" color="${c.card}"/>
        <v:textbox inset="0,0,0,0"><![endif]-->
        <table role="presentation" class="dgem-card" border="0" cellpadding="0" cellspacing="0" width="600" bgcolor="${c.card}" style="width:600px;max-width:600px;background-color:${c.card};border-radius:16px;">
          <tr>
            <td class="dgem-cell" align="left" style="padding:48px 40px 40px 40px;">

              <div style="margin:0 0 40px 0;">${logoBlock}</div>

${content}

              <p class="dgem-muted" style="margin:16px 0 16px 0;font-family:${FONT};font-size:14px;line-height:20px;color:${c.muted};">This is an automated notification from ${appName}. Please do not reply to this email.</p>
              <p class="dgem-muted" style="margin:0;font-family:${FONT};font-size:14px;line-height:20px;color:${c.muted};">Thank you,<br>AGEM Team</p>

            </td>
          </tr>
        </table>
        <!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

module.exports = {
  LIGHT,
  DARK,
  FONT,
  CONTENT_PLACEHOLDER,
  shell,
  heading,
  subheading,
  p,
  small,
  detailRow,
  detailsTable,
  button,
  callout,
  link,
  spacer,
};
