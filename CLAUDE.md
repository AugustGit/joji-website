# Joji website (www.joji.ca)

Marketing site for **Joji** ("Joy of Joining In"), a humane-tech social app that helps people spend less time online and more time together. Users post real-world plans, choose who sees them (invite list, Joji network, extended network) and meet up. No public likes, no friend counts, no endless feed, no manipulative algorithm. Founder: Austin Metka (solo founder, Montréal). Joji is part of the MT Lab 2026 Altitude cohort.

This is a plain static site: HTML + one CSS file + one small JS file. No build step. It is meant to be hosted on GitHub Pages (like the existing beta site, beta.joji.ca).

The design was made on a Claude design canvas ("Joji website mockups", direction **A · Forest**). The code here is now the source of truth.

## Structure

```
index.html                          Home
about/index.html                    About
howto/index.html                    How it works (steps + "More how-tos" accordions)
blog/index.html                     Blog listing
blog/exploring-at-protocol-spaces/  Post (full text coming soon)
blog/what-our-beta-testers-taught-us/  Post (full text coming soon)
assets/css/site.css                 Shared basics + all animations
assets/js/site.js                   Popups, Contact fallback, copy buttons
assets/fonts/                       Self-hosted Nunito (upright + italic 900) (woff2) and their OFL licenses
assets/shared/                      Images used in every language (logo, partner logos)
assets/en/screens/                  App screenshots for the English site
assets/fr/screens/                  App screenshots for the French site
```

All links are relative (`../about/`), so pages also open straight from disk.

## Languages (to do)

The site is bilingual. The app is already in French and English.
- English lives at the root. **French goes in `/fr/`, mirroring the same paths** (`/fr/`, `/fr/about/`, `/fr/howto/`, `/fr/blog/...`). Every English page already links to its `/fr/` twin from the "Français" menu link and the footer, and declares `hreflang` alternates in `<head>`.
- **Images and video differ by language.** English pages use `assets/en/...`, French pages must use `assets/fr/...`. Logos and partner logos in `assets/shared/` are the same for both.
- Right now `assets/en/screens/calendar.jpg` and `plan.jpg` are actually **French-language app screenshots** (Calendrier, Participer). Replace them with English screenshots. The French copies in `assets/fr/` are correct.
- On French pages, the menu link should read "English" and point back to the English twin. Also set `<html lang="fr">` and translate the "Copy"/"Copied" labels in `site.js` (read the page language from `document.documentElement.lang`).
- French copy: use *vous*. Austin has rehearsed French phrasing she likes, e.g. "Joji : la joie de se joindre aux autres" and "ancrée dans une technologie humaine". Ask her before inventing a tagline.

## Pages still to build

- `/privacy/`, `/terms/`, `/child-safety/` (footer links already point there). Content should come from Austin and her lawyer; do not write legal text yourself.
- Contact page or contact form (nice to have: also signs people up to the tester list).
- French versions of everything (see above).

## Placeholders still in the pages

- **Picture spots** marked with `data-placeholder` (dashed outline): the home page video ("Video from the beta site"), the About mission photo, the AT Protocol post photo. Replace each `<div data-placeholder ...>` with an `<img>` or `<video>` of the same size.
- Blog posts end with a "The full post is coming soon" box. Swap it for the article when written.

## Design system (Forest)

Font: **Nunito** (400, 600, 800, 900).

Fonts are **self-hosted** in `assets/fonts/` (woff2, Latin and Latin Extended subsets, with each font's OFL license) and declared with `@font-face` at the top of `assets/css/site.css`. Pages do not load anything from Google Fonts. **Don't add any third-party request** (fonts, scripts, analytics, embeds, CDNs) without checking with Austin first.

| Use | Colour |
|---|---|
| Page background, dark green | `#17302A` |
| Raised dark green (circles, active menu pill) | `#2F5A44`, `#244A3B` |
| Brand green (buttons, chips, icons) | `#2F7A5A` |
| Sage accent (highlighted words, ticker) | `#A9D69A` |
| Pale green tint | `#DDEFD3` |
| Cream section background | `#F4F1E6` |
| Teal (a few decorative chips and icons; no longer used for buttons) | `#00C2C0` (text on it: `#0E2420`) |
| Pink (hearts) | `#F0386B`; lighter `#FF7A9E` for pink text on dark green |
| Body text on cream | `#17302A`, muted `#47604F` |

Shapes: 24px corners for cards, photos and the video frame on the home page; sections 56px top corners; pills 999px for buttons and tags. Step 4 and the photo pair keep their tilt. Motion: soft floating/bobbing chips, breathing circle, endless ticker, rotating "Joy of Joining In" badge. All animations respect `prefers-reduced-motion`.

Hero headline (home page h1, "Make plans. / Log off happy. / Get together.", with "Get together." on the last line):
- The last line "Get together." is inline SVG so it can have a gradient. It uses the same font as the other lines, **Nunito 900**, in *italic* (self-hosted `nunito-italic-900-*` files), with the h1's letter spacing (-2 units).
- The SVG is sized in em with 1 viewBox unit = 0.01em and font-size 100, so the letters match the lines around it and scale with the h1 on desktop and mobile. Don't stretch it with `preserveAspectRatio="none"`.
- "Get" is solid yellow `#F4B531`. "together." is a gradient from `#EC5168` to `#F07A3C`. A soft yellow underline `#F6D36A` sits under "together".
- The French homepage uses the same SVG for "Retrouvez-vous." (all gradient, viewBox width 746). Adjust the viewBox width (and the em width to match), the gradient x1/x2 and the underline path to fit the new text length.

Layout and colour are written inline on each element (that is how the canvas exported them). Keep new markup consistent with the neighbours. Move repeated styles into `site.css` classes when you touch a section.

Every page has: the same header (logo, About, How it works, Blog, Français, Contact), the "Ready to join in?" bubble before the footer, and the home page footer (`<footer class="home-footer">`: logo and "The Joy of Joining In." line, then Joji / The fine print / Say hi columns, ending `© 2026 Joji. Now go outside.`). French pages use the French copy of that footer from `fr/index.html`. Keep this on any new page.

Consistency rules (from the "joji.ca consistency pass" review):
- **Buttons** are pills only, using the `.btn` classes in `site.css`. Filled for the one main action in a section, outline for everything else. Cream on dark green (`btn-fill-cream`, `btn-line-cream`), dark green on orange or cream (`btn-fill-dark`, `btn-line-dark`). `btn-lg` (52px) for downloads, `btn-sm` (44px) for the menu Contact and in-section links like "See the full guide".
- **Download buttons** say "Get the iPhone beta" and "Join the Android beta" everywhere (French: "Obtenir la bêta iPhone", "Rejoindre la bêta Android"). There is one TestFlight link: `https://testflight.apple.com/join/Y7wWgQgU`.
- **Menu**: "Français" / "English" is the same cream as the other links. Contact is an outline pill.
- **Headings**: the yellow word and the yellow underline (`.hero-yellow`, `.hero-grad`) are for page H1s only. A section H2 gets at most one gradient italic phrase (`.sec-grad`), with no underline and no second colour. The orange CTA band heading stays plain.
- **Eyebrows** are one or two words ("How it works", "Quick look", "For parents", "Privacy").

## Behaviour (assets/js/site.js)

- `data-open="android-modal"` on Google Play buttons opens the Android beta popup (Android testers email hello@joji.ca to be added to the testers list).
- `data-contact` on the Contact menu button: tries the device's email app (mailto hello@joji.ca); if the page doesn't lose focus within ~1.2s, it shows the "Get in touch" popup listing all addresses with Copy buttons.
- `data-close`, the backdrop and Escape close popups.

## Email addresses

- hello@joji.ca: general (Contact button, Android beta requests)
- inquiries@joji.ca: media
- feedback@joji.ca: feedback
- support@joji.ca: support (footer "Support" link)

## Facts to keep accurate

- Joji is for people **18+**. Joji has **no public events**. The How it works FAQ says Joji is free to download and use (confirm with Austin before repeating it elsewhere).
- No real users or traction yet: only beta testers. Never claim user numbers.
- AT Protocol: being explored, **not decided**.
- "Connected" = both accepted a request; can see profiles, message, add to invite lists. "Joji network" = connections you share plans with by default. "Extended network" = friends of the people in your Joji network. People aren't told whether they're in your network, muted or sequestered.

## Writing style (Austin's rules, apply to all copy)

- Avoid the "not X but Y" construction and other classic AI tells.
- No buzzwords: delve, tapestry, landscape, leverage, unlock, empower, pivotal, crucial, "In today's fast-paced…".
- Simple verbs ("is", not "serves as"); no "experts say".
- Avoid the rule of three (tidy triplets).
- Go light on em dashes, and don't use colons for dramatic pauses.
- Tone: warm, joyful, calm. Short sentences.
- Austin usually writes her own copy first, then asks for it to be tightened. Keep her wording where you can and list what you changed.
