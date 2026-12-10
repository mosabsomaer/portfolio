# WCAG 2.2 A and AA audit

**55 criteria: 32 pass, 5 fail, 18 n/a, 0 open.**

Production build, 8 pages (/en/, /ar/, 3 projects x 2 languages), 2026-12-05. Evidence in `wcag-audit/`.

## Decided

| Criterion | Decision | Evidence |
|---|---|---|
| 2.4.5 Multiple Ways | **pass (fixed 2026-12-05).** Footer nav on every page: Home + the 3 projects, current page marked `aria-current="page"` (`src/components/Footer.astro`) | `wcag-audit/decide/245-shipped.png` |
| 1.4.11 Non-text Contrast | **fail, skipped by Mosab's choice (2026-12-05).** Light-mode button focus ring is about 2.6:1 (needs 3:1). Don't reopen. | `wcag-audit/decide/1411-compare.png` |

## Fails to fix (no decision needed)

| Criterion | Where | Fix |
|---|---|---|
| 1.4.10 Reflow | /en/ is 347 px wide at 320 px; LinkedIn icon overflows (`shots/en-320.png`) | Let the contact row wrap (`flex-wrap`) |
| 1.4.4 Resize Text | Khazna and Alqawqaa pages are 648 px at 640 px (`shots/en-projects-khazna-zoom200.png`) | `sm:-mx-16` on screenshot figures kicks in at exactly 640 px; move it to `md:` |
| 1.3.1 Info and Relationships | Star count on project pages: `<span aria-label="11 stars">` is ignored, screen readers say "11" (`[slug].astro:57`) | Copy the home card pattern: `aria-hidden` number + `sr-only` "11 stars" |
| 4.1.3 Status Messages | "Copy my email" swaps to "Email copied" with no live region (`index.astro:182`) | Add an `sr-only` `role="status"` element and write "Email copied" into it |

## Resolved (was "needs you", decided from code and measurements)

- **Pass (15):** 1.1.1 alts match images, logos and avatar decorative next to names · 1.3.2 DOM order = visual order, LTR and RTL · 1.3.3 no shape/position instructions · 1.4.1 inline links underlined · 1.4.5 only text in images is product screenshots and launch art (the art is the subject) · 2.2.1 no timeouts or redirects · 2.2.2 animations are scroll-driven or one-shot; the footer clock is current time, pausing it would make it wrong (essential) · 2.3.1 measured: hero letters fade in red and settle to text colour once over 1.2 s, no flash · 2.4.2 titles name the page · 2.4.3 focus follows reading order · 2.4.4 link text clear in context · 2.4.6 h2 names: Experience, Open source, What it does, Built with, Screens (AR: الخبرات, مشاريع مفتوحة المصدر, ماذا يقدم, التقنيات, لقطات الشاشة) · 2.5.2 no press-down handlers · 3.1.2 language switch links carry `lang`; English names on AR pages are proper names; the code block is code, not prose · 3.2.4 same names on every page
- **n/a (10):** 2.1.4, 2.5.1, 2.5.4, 2.5.7 (no shortcuts, gestures, motion or dragging in `src/`) · 3.3.1, 3.3.2, 3.3.3, 3.3.4, 3.3.7, 3.3.8 (no own forms or login; booking is Cal.com in an iframe, Escape closes it and returns focus)

## Already passing from the script (16)

1.3.4, 1.4.3, 1.4.12, 1.4.13, 2.1.1, 2.1.2, 2.4.1, 2.4.7, 2.4.11, 2.5.3, 2.5.8, 3.1.1, 3.2.1, 3.2.3, 3.2.6, 4.1.2. n/a: 1.2.1 to 1.2.5, 1.3.5, 1.4.2, 3.2.2 (no media, no inputs).

## Outside WCAG, seen in screenshots

- Name breaks mid-word on phones ("Mosab Oma / er"): hero SplitText splits by chars without keeping words together.
- Stray `border` class boxes every project card description (`index.astro:136`).

## Still human

Listen in VoiceOver / NVDA, and have a disabled user try the site.
