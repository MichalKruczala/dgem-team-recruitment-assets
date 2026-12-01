---
applyTo: "**/{[Cc]alendar,[Ss]cheduler,[Aa]genda,[Tt]ime[Gg]rid,[Ee]vent,[Bb]ooking,[Ss]lot}*.{vue,tsx,jsx,svelte,html,css,scss}"
---

# AGEM Calendars and Schedulers

When building a calendar, a week scheduler, or an event block, read
`docs/design-system/29-calendar.md`.

## Quick rules

- An event is `.dgem-event` plus a tone modifier (`--green`, `--yellow`, `--red`,
  `--primary`, `--accent`, `--brown`, `--grey`). Inside it use
  `.dgem-event-title` and `.dgem-event-meta`.
- **Never tint an event against white.** `color-mix(..., white)` freezes the chip
  light, so it turns into a pale slab with unreadable text in dark mode. The
  tone mixes into `--color-background`, and the class already does it.
- Map a domain status to a tone once, in the app, and write the class names out
  in full. A name built at runtime (`dgem-event--${tone}`) is invisible to
  Tailwind's scanner.
- Setup and teardown are `.dgem-event--buffer` (dashed). A period that cannot be
  booked is `.dgem-event--striped`. An advisory period is `.dgem-event--outline`.
  An event the viewer may not read is `.dgem-event--muted`.
- Grid parts: `.dgem-cal`, `.dgem-cal-gutter`, `.dgem-cal-time`, `.dgem-cal-col`,
  `.dgem-cal-line` (`--half`), `.dgem-cal-offhours`, `.dgem-cal-now`. The draft
  slot is `.dgem-cal-draft` (`--invalid`) with `.dgem-cal-draft-buffer`.
- Month view: `.dgem-cal-day` (`--outside`), `.dgem-cal-daynum` (`--today`),
  `.dgem-cal-pill` with the same tones.
- The now line uses the accent, not red. Red marks a conflict or a cancellation.
- Geometry (minutes to pixels, absolute offsets) belongs in the app, not here.
