"""AGEM transactional email shell.

The Python mirror of ``@dgem/design-system`` ``src/email/layout.js``. This is
the module that actually sends: every AGEM service copies it (plus
``_logos.py``) into ``app/services/`` and sets ``APP_NAME`` to its own name.

Why the markup looks like this
------------------------------
Email clients strip external stylesheets and cannot read CSS custom properties,
so every rule is written twice: inline on the element, which is what Outlook and
Gmail render, and as a ``dgem-*`` class, which the head restyles. The content
helpers always emit the LIGHT palette inline, so a stored template body is
theme-agnostic. The shell picks the palette by overriding those classes, which
is what makes the light and dark previews work on the same stored body.

Template bodies in MongoDB are the inner content only. ``wrap_email`` puts the
shell around them at send time, so editing a template cannot break the frame.
"""

from __future__ import annotations

import re
from html.parser import HTMLParser

from ._logos import LOGO_DARK, LOGO_LIGHT

# The service name in the footer. Each repo sets this to its own product name.
APP_NAME = "AGEM"

# ── Palette ──────────────────────────────────────────────────────────────────
# Email cannot read CSS custom properties, so the token values are resolved
# here. Keep in sync with @dgem/design-system src/css/tokens.css.

LIGHT = {
    "page": "#F3F4F5",  # --color-page-bg
    "card": "#FFFFFF",  # --color-background
    "text": "#121A38",  # --color-foreground
    "muted": "#404040",  # --color-muted-foreground (grey-700)
    "border": "#ECECEC",  # --color-border (grey-200)
    "button_bg": "#121A38",  # --dgem-dark-blue, same as .dgem-btn--filled
    "button_text": "#FFFFFF",  # --dgem-white
    "link": "#0058AB",  # --color-primary (dgem-blue)
    "callout_bg": "#FAFAFA",  # --color-card (grey-50)
}

DARK = {
    "page": "#0E1430",  # --color-page-bg (dark)
    "card": "#121A38",  # --color-background (dark)
    "text": "#FAFAFA",  # --color-foreground (dark)
    "muted": "#A3A3A3",  # --color-muted-foreground (grey-400)
    "border": "#2A3260",  # --color-border (dark)
    "button_bg": "#FFFFFF",  # .dark .dgem-btn--filled flips to white
    "button_text": "#121A38",  # --dgem-dark-blue
    "link": "#1DB8F2",  # --color-primary (dark)
    "callout_bg": "#182044",  # --color-card (dark)
}

# Callout rules. Constant brand and semantic tokens, identical in both palettes:
# red is errors only, turquoise is the accent, yellow warns, green confirms.
TONES = {
    "info": "#02CDC9",  # --dgem-turquoise
    "warning": "#FEB100",  # --color-yellow
    "error": "#E30021",  # --color-red
    "success": "#17A34C",  # --color-green
}

# Ubuntu is the AGEM face. Apple Mail and iOS Mail honour the @import, every
# other client falls through the stack.
FONT = "'Ubuntu','Segoe UI',Tahoma,Geneva,Verdana,sans-serif"

CONTENT_PLACEHOLDER = "<!-- EMAIL_CONTENT -->"


# ── Content helpers ──────────────────────────────────────────────────────────
# Always LIGHT inline, always classed. The shell repaints them.


def heading(text: str) -> str:
    """Page title. 32/40 Bold, left aligned."""
    return (
        f'<h1 class="dgem-heading" style="margin:0 0 24px 0;font-family:{FONT};'
        f'font-size:32px;line-height:40px;font-weight:700;color:{LIGHT["text"]};">{text}</h1>'
    )


def subheading(text: str) -> str:
    """Section title inside a body. 18/24 Semibold, with room above it."""
    return (
        f'<p class="dgem-heading" style="margin:24px 0 12px 0;font-family:{FONT};'
        f'font-size:18px;line-height:24px;font-weight:600;color:{LIGHT["text"]};">{text}</p>'
    )


def p(text: str, center: bool = False) -> str:
    """Body paragraph. 16/24 Regular."""
    align = "center" if center else "left"
    return (
        f'<p class="dgem-text" style="margin:0 0 16px 0;font-family:{FONT};font-size:16px;'
        f'line-height:24px;font-weight:400;color:{LIGHT["text"]};text-align:{align};">{text}</p>'
    )


def small(text: str, center: bool = False) -> str:
    """Secondary note. 14/20, muted."""
    align = "center" if center else "left"
    return (
        f'<p class="dgem-muted" style="margin:0 0 8px 0;font-family:{FONT};font-size:14px;'
        f'line-height:20px;font-weight:400;color:{LIGHT["muted"]};text-align:{align};">{text}</p>'
    )


def detail_row(label: str, value: str, head: bool = False) -> str:
    """One row of a details table. `head` renders it as the title row."""
    weight = "700" if head else "400"
    label_class = "dgem-cell-label dgem-cell-head" if head else "dgem-cell-label"
    label_color = LIGHT["text"] if head else LIGHT["muted"]
    cell = (
        f"padding:8px 16px;font-family:{FONT};font-size:14px;line-height:20px;"
        f'border-bottom:1px solid {LIGHT["border"]};'
    )
    return (
        "<tr>"
        f'<td class="{label_class}" width="194" style="{cell}'
        f'border-right:1px solid {LIGHT["border"]};width:194px;'
        f'color:{label_color};font-weight:{weight};">{label}</td>'
        f'<td class="dgem-cell-value" style="{cell}'
        f'color:{LIGHT["text"]};font-weight:{weight};">{value}</td>'
        "</tr>"
    )


def details_table(rows: str) -> str:
    """Bordered wrapper around detail_row() entries."""
    return (
        '<table role="presentation" class="dgem-table" border="0" cellpadding="0" '
        'cellspacing="0" style="width:100%;margin:0 0 24px 0;border-collapse:collapse;'
        f'border:1px solid {LIGHT["border"]};border-bottom:0;">{rows}</table>'
    )


def report_table(headers: list[str], rows: list[tuple[str, ...]]) -> str:
    """Multi-column figures table. Column 1 reads left, the rest read right.

    Use it for a numeric report (usage per model, spend per project). For a
    label/value summary of one thing, use details_table instead.
    """
    cell = f"padding:8px 16px;font-family:{FONT};font-size:14px;line-height:20px;"

    def align(i: int) -> str:
        return "left" if i == 0 else "right"

    head = "<tr>" + "".join(
        f'<th class="dgem-cell-head" style="{cell}text-align:{align(i)};'
        f'border-bottom:1px solid {LIGHT["border"]};font-size:12px;font-weight:700;'
        f'letter-spacing:0.04em;text-transform:uppercase;color:{LIGHT["text"]};">{h}</th>'
        for i, h in enumerate(headers)
    ) + "</tr>"

    body = ""
    for row in rows:
        body += "<tr>" + "".join(
            f'<td class="dgem-cell-value" style="{cell}text-align:{align(i)};'
            f'border-bottom:1px solid {LIGHT["border"]};color:{LIGHT["text"]};'
            f'{"" if i == 0 else "white-space:nowrap;"}">{v}</td>'
            for i, v in enumerate(row)
        ) + "</tr>"

    return (
        '<table role="presentation" class="dgem-table" border="0" cellpadding="0" '
        'cellspacing="0" style="width:100%;margin:0 0 24px 0;border-collapse:collapse;'
        f'border:1px solid {LIGHT["border"]};border-bottom:0;">{head}{body}</table>'
    )


def button(url: str, label: str) -> str:
    """Pill CTA, left aligned, with the VML fallback Outlook needs.

    The border is the label colour, not the fill. Outlook dark mode darkens light
    surfaces and leaves already-dark ones alone, so a near-black pill on a card it
    just darkened loses its edge. The border keeps the shape because whatever the
    client does to the label it does to the border.
    """
    return (
        '<table role="presentation" border="0" cellpadding="0" cellspacing="0" '
        'style="margin:8px 0 24px 0;"><tr><td>'
        "<!--[if mso]>"
        '<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" '
        'xmlns:w="urn:schemas-microsoft-com:office:word" '
        f'href="{url}" style="height:48px;v-text-anchor:middle;width:220px;" '
        f'arcsize="50%" stroked="t" strokecolor="{LIGHT["button_text"]}" '
        f'strokeweight="2px" fillcolor="{LIGHT["button_bg"]}"><w:anchorlock/>'
        f'<center style="color:{LIGHT["button_text"]};font-family:{FONT};'
        f'font-size:16px;font-weight:500;">{label}</center>'
        "</v:roundrect><![endif]-->"
        "<!--[if !mso]><!-->"
        f'<a class="dgem-button" href="{url}" target="_blank" rel="noopener" '
        f'style="display:inline-block;background-color:{LIGHT["button_bg"]};'
        f'color:{LIGHT["button_text"]};font-family:{FONT};font-size:16px;'
        "line-height:44px;font-weight:500;text-decoration:none;border-radius:24px;"
        f'border:2px solid {LIGHT["button_text"]};'
        f'padding:0 30px;mso-padding-alt:0;">{label}</a>'
        "<!--<![endif]-->"
        "</td></tr></table>"
    )


def callout(text: str, tone: str = "info") -> str:
    """Note box with a toned left rule. Tone is info, warning, error, success."""
    rule = TONES.get(tone, TONES["info"])
    return (
        '<table role="presentation" class="dgem-callout" border="0" cellpadding="0" '
        f'cellspacing="0" style="width:100%;margin:0 0 24px 0;'
        f'background-color:{LIGHT["callout_bg"]};border-left:4px solid {rule};'
        'border-radius:4px;">'
        f'<tr><td class="dgem-text" style="padding:16px;font-family:{FONT};'
        f'font-size:14px;line-height:20px;color:{LIGHT["text"]};">{text}</td></tr></table>'
    )


def link(url: str, label: str) -> str:
    """Inline link in the primary colour."""
    return (
        f'<a class="dgem-link" href="{url}" '
        f'style="color:{LIGHT["link"]};text-decoration:underline;">{label}</a>'
    )


def spacer(px: int = 16) -> str:
    """Vertical gap."""
    return f'<div style="height:{px}px;line-height:{px}px;font-size:1px;">&nbsp;</div>'


# ── Shell ────────────────────────────────────────────────────────────────────


def _palette_rules(c: dict[str, str], prefix: str = "") -> str:
    """The class overrides that repaint a body for a palette.

    `prefix` scopes every rule under an attribute selector. Outlook.com dark
    mode ignores the media query and instead rewrites the DOM, tagging what it
    recoloured with `data-ogsc` and what it repainted with `data-ogsb`, so the
    only way to answer it is to restate the palette under those selectors. The
    prefixed and unprefixed blocks come from this one function on purpose: the
    hand-written Outlook copy had drifted and was missing the button, which is
    how a navy pill ended up invisible on a navy card.
    """
    p = f"{prefix} " if prefix else ""
    page = (
        f'\n      {p}.dgem-page, {p}.dgem-page-cell {{ background-color: {c["page"]} !important; }}'
        if prefix
        else f'\n      body, .dgem-page, .dgem-page-cell {{ background-color: {c["page"]} !important; }}'
    )
    return (
        page
        + f"""
      {p}.dgem-card {{ background-color: {c["card"]} !important; color: {c["text"]} !important; }}
      {p}.dgem-heading, {p}.dgem-text, {p}.dgem-cell-value {{ color: {c["text"]} !important; }}
      {p}.dgem-muted, {p}.dgem-cell-label {{ color: {c["muted"]} !important; }}
      {p}.dgem-cell-head {{ color: {c["text"]} !important; }}
      {p}.dgem-table, {p}.dgem-cell-label, {p}.dgem-cell-value {{ border-color: {c["border"]} !important; }}
      {p}.dgem-callout {{ background-color: {c["callout_bg"]} !important; }}
      {p}.dgem-button {{ background-color: {c["button_bg"]} !important; color: {c["button_text"]} !important; border-color: {c["button_text"]} !important; }}
      {p}.dgem-link {{ color: {c["link"]} !important; }}"""
    )


_LOGO_SWAP = """
      .dgem-logo-light { display: none !important; max-height: 0 !important; overflow: hidden !important; }
      .dgem-logo-dark { display: block !important; max-height: none !important; overflow: visible !important; }"""


def _outlook_dark_block() -> str:
    """Outlook.com dark mode, answered under both attributes it stamps.

    A light email still has to carry this. Outlook.com repaints the page dark
    whatever the meta says, and without these rules the text keeps its light
    palette: navy heading on a navy background.
    """
    out = ""
    for attr in ("[data-ogsc]", "[data-ogsb]"):
        out += _palette_rules(DARK, attr)
        out += (
            f"\n      {attr} .dgem-logo-light {{ display: none !important; max-height: 0 !important; overflow: hidden !important; }}"
            f"\n      {attr} .dgem-logo-dark {{ display: block !important; max-height: none !important; overflow: visible !important; }}"
        )
    return out


def _style_block(theme: str) -> str:
    if theme == "auto":
        themed = (
            "\n    @media (prefers-color-scheme: dark) {"
            + _palette_rules(DARK)
            + _LOGO_SWAP
            + "\n    }"
            + _outlook_dark_block()
        )
    elif theme == "dark":
        themed = "\n" + _palette_rules(DARK) + _LOGO_SWAP
    else:
        themed = "\n" + _palette_rules(LIGHT) + _outlook_dark_block()

    # The webfont sits in its own block. An @import is the first thing a strict
    # client meets, and some Outlook builds abandon the whole style element on
    # it, which would take the palette and the dark rendition down with it.
    return f"""  <style type="text/css">
    @import url("https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&display=swap");
  </style>
  <style type="text/css">
    body {{ margin: 0; padding: 0; width: 100% !important; }}
    table {{ border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }}
    td {{ vertical-align: top; }}
    td, p, a, li, h1, h2 {{ mso-line-height-rule: exactly; }}
    body, table, td, p, a, li {{ -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%; }}
    img {{ border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }}
    p, h1, h2, ul, ol {{ margin: 0; }}
    a {{ word-wrap: break-word; }}
    a[x-apple-data-detectors] {{ color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }}
    @media only screen and (max-width: 640px) {{
      .dgem-card {{ width: 100% !important; border-radius: 0 !important; }}
      .dgem-cell {{ padding: 32px 24px !important; }}
      .dgem-heading {{ font-size: 26px !important; line-height: 32px !important; }}
    }}
{themed}
  </style>"""


_IMG_BASE = 'width="72" height="64" alt="AGEM"'


def _logo_block(theme: str) -> str:
    """Ship the lockup a palette can paint, plus the one Outlook may swap to."""
    light_img = (
        f'<img class="dgem-logo-light" src="{LOGO_LIGHT}" {_IMG_BASE} '
        'style="display:block;width:72px;height:64px;">'
    )
    dark_visible = (
        f'<img class="dgem-logo-dark" src="{LOGO_DARK}" {_IMG_BASE} '
        'style="display:block;width:72px;height:64px;">'
    )
    if theme == "dark":
        return dark_visible
    # Light ships both too: Outlook.com may repaint the card dark underneath a
    # light email, and the navy lockup disappears into it.
    return (
        light_img
        + "<!--[if !mso]><!-->"
        + f'<img class="dgem-logo-dark" src="{LOGO_DARK}" {_IMG_BASE} '
        + 'style="display:none;width:72px;height:64px;max-height:0;'
        + 'overflow:hidden;mso-hide:all;">'
        + "<!--<![endif]-->"
    )


def build_layout(
    theme: str = "auto",
    app_name: str | None = None,
    preheader: str = "",
    content: str = CONTENT_PLACEHOLDER,
) -> str:
    """Render the shell. `theme` is auto, light, or dark."""
    name = app_name or APP_NAME
    c = DARK if theme == "dark" else LIGHT
    scheme = "light dark" if theme == "auto" else theme
    hidden = (
        "display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;"
        "opacity:0;overflow:hidden;mso-hide:all;"
    )
    footer_style = (
        f"font-family:{FONT};font-size:14px;line-height:20px;color:{c['muted']};"
    )

    return f"""<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="format-detection" content="telephone=no">
  <meta name="color-scheme" content="{scheme}">
  <meta name="supported-color-schemes" content="{scheme}">
  <title>{name}</title>
  <!--[if gte mso 9]><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
{_style_block(theme)}
</head>
<body bgcolor="{c["page"]}" style="margin:0;padding:0;background-color:{c["page"]};">
  <div style="{hidden}">{preheader}</div>
  <table role="presentation" class="dgem-page" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="{c["page"]}" style="width:100%;background-color:{c["page"]};">
    <tr>
      <td align="center" class="dgem-page-cell" bgcolor="{c["page"]}" style="padding:32px 16px;">
        <!--[if gte mso 9]>
        <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;">
        <v:fill type="tile" color="{c["card"]}"/>
        <v:textbox inset="0,0,0,0"><![endif]-->
        <table role="presentation" class="dgem-card" border="0" cellpadding="0" cellspacing="0" width="600" bgcolor="{c["card"]}" style="width:600px;max-width:600px;background-color:{c["card"]};border-radius:16px;">
          <tr>
            <td class="dgem-cell" align="left" style="padding:48px 40px 40px 40px;">

              <div style="margin:0 0 40px 0;">{_logo_block(theme)}</div>

{content}

              <p class="dgem-muted" style="margin:16px 0 16px 0;{footer_style}">This is an automated notification from {name}. Please do not reply to this email.</p>
              <p class="dgem-muted" style="margin:0;{footer_style}">Thank you,<br>AGEM Team</p>

            </td>
          </tr>
        </table>
        <!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>"""


#: The shell that goes out on the wire. Light inline, dark by media query.
EMAIL_LAYOUT = build_layout("auto")

#: Single-palette shells. The admin screen previews a body against these.
EMAIL_LAYOUT_LIGHT = build_layout("light")
EMAIL_LAYOUT_DARK = build_layout("dark")

_LAYOUTS = {
    "auto": EMAIL_LAYOUT,
    "light": EMAIL_LAYOUT_LIGHT,
    "dark": EMAIL_LAYOUT_DARK,
}


def wrap_email(content: str, theme: str = "auto") -> str:
    """Put the AGEM shell around a template body."""
    return _LAYOUTS.get(theme, EMAIL_LAYOUT).replace(CONTENT_PLACEHOLDER, content)


class _PlainText(HTMLParser):
    """Flatten a rendered body into readable text."""

    _BREAK_BEFORE = {"p", "h1", "h2", "tr", "table", "div"}
    _DROP = {"style", "script", "head", "title"}
    # A void element never sends an end tag, so it can never close a drop.
    _VOID = {
        "area", "base", "br", "col", "embed", "hr", "img",
        "input", "link", "meta", "param", "source", "track", "wbr",
    }

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self._href: str | None = None
        self._link_text: list[str] = []
        self._cells = 0
        self._drop_tag: str | None = None
        self._drop_depth = 0

    def _starts_drop(self, tag: str, attrs: dict[str, str | None]) -> bool:
        if tag in self._VOID:
            return False
        if tag in self._DROP:
            return True
        # The preheader is a hidden summary, already said by the heading.
        style = (attrs.get("style") or "").replace(" ", "")
        return "display:none" in style

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if self._drop_tag is not None:
            if tag == self._drop_tag:
                self._drop_depth += 1
            return
        d = dict(attrs)
        if self._starts_drop(tag, d):
            self._drop_tag = tag
            self._drop_depth = 1
            return
        if tag == "a":
            self._href = d.get("href")
            self._link_text = []
        elif tag == "tr":
            self._cells = 0
            self.parts.append("\n")
        elif tag in ("td", "th"):
            if self._cells:
                self.parts.append(": ")
            self._cells += 1
        elif tag == "br":
            self.parts.append("\n")
        elif tag in self._BREAK_BEFORE:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if self._drop_tag is not None:
            if tag == self._drop_tag:
                self._drop_depth -= 1
                if self._drop_depth == 0:
                    self._drop_tag = None
            return
        if tag == "a":
            label = "".join(self._link_text).strip()
            # A bare URL as the label would otherwise print twice.
            if self._href and self._href not in label:
                self.parts.append(f" ({self._href})")
            self._href = None
            self._link_text = []
        elif tag in self._BREAK_BEFORE:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if self._drop_tag is not None:
            return
        if self._href is not None:
            self._link_text.append(data)
        self.parts.append(data)


def to_plain_text(html: str) -> str:
    """The text/plain alternative for a rendered body.

    Sending the HTML as the text part means anything that prefers text, from a
    screen reader to a spam filter, reads markup instead of the message.
    """
    parser = _PlainText()
    parser.feed(html)
    text = "".join(parser.parts)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r" *\n *", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()
