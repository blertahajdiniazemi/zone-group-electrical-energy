# Zone Electrical & Energy — current motion build (Albanian)

A complete website for **ZONE GROUP ELECTRICAL & ENERGY**: instalime
elektrike, tabela, UPS, bateri, panele solare, EV chargers dhe
efikasitet energjetik.

Plain HTML, CSS and JavaScript. No build tools, no dependencies, no
monthly fees — the same stack as Zone Real Estate, so both sites are
maintained the same way.

Official website: `https://electrical-energy.zonegroup-ks.com/`

Double-click `index.html` to see it. Everything works offline except
the web fonts, which need an internet connection.

---

## Relationship to Zone Real Estate

This is a sibling build, not a copy. What carries over from
`zone-real-estate`: the file layout, the reveal-on-scroll system, the
sticky header, the scroll gauge down the right edge, the wave
dividers, the card and detail-panel patterns, the type hierarchy
(Fraunces / Outfit / DM Mono), the spacing rhythm, the responsive
breakpoints and the reduced-motion handling.

What is deliberately different:

| | Zone Real Estate | Zone Electrical & Energy |
|---|---|---|
| Metaphor | Liquid — one body of water | Current — one circuit |
| Flow rule | Down and to the right | Left to right, along conductors |
| Ground | Aubergine-black `#140C1C` | Warm near-black `#151209` |
| Accents | Magenta / amber / violet | Gold `#F2C14E` / orange `#F08A3E` |
| Corners | Blobby, always deforming | Precise, hairline borders |
| Signature | Liquid gauge with a meniscus | Live single-line schematic + charge cell |
| Dividers | Waves | AC trace, amplitude rising with load |

The palette is the main visual distinction, exactly as briefed. The
motion metaphor is the second: nothing on this site wobbles, because
an electrical contractor's credibility is precision.

---

## The design decisions

**Flow direction: left to right, in pulses.** Every animation obeys
it — current runs source-to-load through both schematics, the AC
trace dividers travel right, the card top-edge conductor fills from
the left, light sweeps across images left to right, nav underlines
grow from the left. This is what makes it read as one circuit rather
than a pile of effects. Anything added later should flow the same way.

**Restraint with the accents.** Gold and orange are reserved for
things that carry or measure energy: conductors, live states, primary
actions, meter readings. Large areas stay `#151209` and `#211A0E`.
The brief asked for premium and engineered, not a warning sign, so
there are no hazard stripes, no glows and no lightning bolts.

**Signature 1 — the live schematic.** In the hero. Grid, solar and
battery feed the panel; the panel feeds the building and the EV
charger. It states in three seconds what the company does, and it is
the same drawing an electrician would sketch on site.

**Signature 2 — the charge cell.** Down the right edge on desktop.
Fills as you scroll, with a segmented cell body and a crest driven by
a damped spring, so it overshoots slightly and settles. Scroll
velocity also feeds a `--load` variable that raises the amplitude of
the AC trace dividers and brightens the conductor under the header.

**Numbering only where order is real.** The process section is
numbered because the sequence carries information — nothing is
specified before the capacity is measured. Nothing else on the page
is numbered.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Current pulses | Both schematics | A short dash travelling each conductor path, source to load, on unequal durations so the pattern never syncs. |
| Rising | All content | Comes up from below on an overshoot curve as it enters the viewport. |
| AC trace | Between sections | Two waves travelling right at different speeds; amplitude reacts to scroll velocity. |
| Charge cell | Right edge, desktop | Spring-driven crest with a climbing charge pulse. |
| Header conductor | Under the top bar | Opacity tracks `--load`, so the header brightens under scrolling. |
| Card edge | Service card hover | A conductor fills across the top edge from the left. |
| Terminal node | In the wordmark | Takes a charge and rings out, forever. |
| Detail panel | On open | Powers on: contrast first, then geometry. |
| Breaker picks | Quote form | Service choices switch on like breakers, with the toggle rotating. |
| Meter bars | Monitoring panel | Fill from the left once the panel is actually on screen. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place — conductors are drawn solid rather than pulsing,
so the diagrams still read as connected systems.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Phone number, email, every line of visible text, and all services | **Yes — this is your file** |
| `index.html` | Page structure and the two schematics | Only for structural changes |
| `style.css` | All styling, starting with the design tokens | Only for design changes |
| `app.js` | Builds the sections from `content.js` | No |
| `current.js` | The motion engine | No |
| `images/*.svg` | Technical illustrations | Replace with photography when available |
| `CNAME` | Custom domain for GitHub Pages | Set once |

### Editing the content

Open `content.js`. Change `DISPLAY_PHONE`, `CALL_PHONE` and `EMAIL` at
the top. Everything else is arrays of plain objects — add, remove or
reorder a service and the cards, the detail panels and the solution
links all follow. No other file needs touching.

**Before going live, confirm these placeholders:**

- `DISPLAY_PHONE` / `CALL_PHONE` — currently the Zone Group number
- `EMAIL` — currently `info@zonegroup-ks.com`
- `CNAME` — currently `electrical-energy.zonegroup-ks.com`

### The colour system

Every colour is a token at the top of `style.css`. Nothing downstream
hardcodes a hex value:

```css
--background: #151209;
--surface:    #211A0E;
--primary:    #F2C14E;
--secondary:  #F08A3E;
--text:       #FFF5DD;
```

Derived tones (`--surface-raised`, `--text-muted`, `--line-live`,
`--current`, …) are all computed from those five. Changing a brand
colour is a one-line edit.

---

## The images

`images/` holds eight vector illustrations — cable tray and junction
boxes, a distribution board, a UPS and battery rack, a storage
cabinet, a rooftop PV array with inverter, an EV charger, a
consumption chart and a test instrument on an open panel. They are
drawn in the brand palette so nothing clashes.

They are placeholders for real work. When site photography exists,
drop the JPGs into `images/` and change the `image:` path on each
service in `content.js` — the layout expects roughly 3:2 landscape and
crops to fill, so keep the subject centred. Photographs of your own
installations will always beat illustrations here: clean panels,
labelled circuits and organised cabling are the argument the site is
making.

---

## Accessibility

- Every interactive element has a visible focus ring.
- The service cards are keyboard-operable and the detail panel traps
  focus while open, returning it on close.
- Both schematics carry `<title>` and `<desc>`, and the integrated
  system diagram has a stacked text version that takes over below
  760px, where the diagram's own labels would fall under a readable
  size.
- Form errors say what is wrong and move focus to the first problem.
- Colour is never the only signal: states carry text as well.

---

## Publishing

The site is static, so any host works. For GitHub Pages: push to a
repository, enable Pages on the default branch, and set the custom
domain to match `CNAME`.

The quote form has no server behind it — it assembles the request and
hands it to the visitor's own mail client, then keeps the text on
screen with a copy button in case that does not open. If you later
want submissions to arrive automatically, point the form at a form
service or a small endpoint; `onSubmit` in `app.js` is the only place
that changes.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://electrical-energy.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **`images/en/`** holds the English copies of the illustrations that contain text; the English page swaps them in automatically.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
