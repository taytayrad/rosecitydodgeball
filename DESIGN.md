# Rose City Dodgeball — Design Language

The look comes straight from our logo, a retro embroidered **patch**: cream background, red rose, green stem and a thick navy outline. Everything on the site should feel like it could be sewn onto a gym bag.

- **Tokens:** `css/tokens.css`. Colors, type, spacing and shapes live here and nowhere else.
- **Components:** `css/site.css`. Link only this file, since it imports the tokens.
- **Live reference:** `styleguide.html`. Open it in a browser to see every component.
- **Logo:** `assets/rcda-logo.webp` (web) and `assets/rcda-logo.png` (favicon, social, fallback).
- **Photos:** `assets/photos/`, each in two sizes (`-800` plus `-1600` or `-1920`, WebP or JPG). `assets/photos/README.md` lists every photo with its alt text.
- **Script:** `js/site.js` (mobile menu only). Load it with `<script src="js/site.js" defer></script>`.

```html
<link rel="stylesheet" href="css/site.css">
```

## Principles

1. **Fun on the outside, useful on the inside.** Personality lives in headlines, outlines and the mascot. Times, places, prices and rules are always plain and easy to scan.
2. **Newcomers first, veterans fast.** Every page answers "can I do this?" for a first-timer (with a "New here?" callout and ball-type chips). Veterans get what they come back for (schedule, standings, sub signup, pay) within one click of the home page.
3. **One loud thing per section.** Use one red button and one stamp at most. When everything shouts, nothing gets heard.
4. **Throw hard, play kind.** We take the game seriously and keep it welcoming. Copy and visuals should never feel exclusive or intimidating.

## Voice & tone

| Do | Don't |
|---|---|
| "You don't need a team. Show up and we'll place you." | "Free agents may be assigned at the discretion of the organizers." |
| "Bring court shoes and water." | "Proper athletic attire is required." |
| Short sentences. Contractions. Second person ("you"). | Corporate filler: "leverage," "experience," "adrenaline-fueled world." |
| Puns in headings only, and sparingly ("Petal to the metal"). | Puns in buttons, prices, rules or errors. |

Buttons use verbs: "Register," "Buy a pass," "Sign up to sub." Avoid "Click here" and "Submit."

## Color

| Token | Hex | Use |
|---|---|---|
| `--rose-red` / `--red-500` | `#ce3635` | Primary action (Register, Pay), stamps, date headers |
| `--red-700` | `#b02a2b` | Hover, links |
| `--stem-green` | `#498c53` | **Decoration only.** At 3.8:1 it fails text contrast. |
| `--green-700` | `#2f6b3a` | Secondary buttons, eyebrow labels, "beginner friendly" |
| `--patch-navy` | `#0e2e43` | Text, borders, shadows, dark sections, footer |
| `--navy-500` | `#4a6475` | Muted text |
| `--patch-cream` | `#f0e0c2` | Accents, rings |
| `--cream-50` | `#fbf6ec` | Page background |

Tints (`--red-100`, `--green-100`, `--navy-100`) are for callout and tag backgrounds only.

**Contrast (WCAG AA, checked):** navy on cream is 13:1, red-500 on cream is 4.6:1, red-700 on cream is 6.1:1, green-700 on cream is 5.9:1, and cream on red-500 is 4.6:1. Don't put text on `--stem-green`.

## Type

- **Display:** *Lilita One*, used for headings, stamps and big numbers. It's chunky and rounded like the logo lettering.
- **Body:** *Rubik* (400/500/700), used for everything else.
- Both load from Google Fonts in `tokens.css`. Body text is 17px. Keep line length under `--reading-width` (about 65 characters).

## Shape: the patch look

- **Outlines:** components get a 2px navy border (3px for the header).
- **Hard shadow:** offset 4px 4px with no blur (`--shadow-patch`). It reads as a sticker or patch lifted off the page. Never use soft blurry shadows.
- **Round:** buttons and tags are pills, and cards use `--radius-lg`. The **stamp** echoes the circular logo badge.
- **Motion:** buttons and cards lift on hover and press flat on click with a slight bounce. Motion turns off under `prefers-reduced-motion`.

## Components

| Component | Class | Use for |
|---|---|---|
| Button | `.btn`, `--secondary`, `--ghost`, `--sm` | Actions. Red = primary. |
| Card | `.card` (or `a.card` for clickable) | Things people act on: leagues, offerings, prices. Don't box everything. |
| Columns | `.cols` | Info people read but don't click (rates, formats). A rule on top instead of a card. |
| Tag (chip) | `.tag` inside `.tag-row`; `.tag--full` for Full/Closed | Ball type, format or status. See chip rules below. |
| Stamp | `.stamp` | One key fact (a date, a price). Max ~8 characters on the label. |
| Callout | `.callout`, `--newbie`, `--alert` | "New here?", notices, gym changes |
| Event list | `ul.event-list > li.event`: `.event__date`, details `div`, then `svg.event__go` arrow | Upcoming events. One row each. The `h3` link goes to the event page and covers the whole row; no buttons in the list (Register/RSVP live on the event page). Only one chip type per row: ball type. On the open play page, rows link straight to each night's RSVP and the arrow becomes `span.event__cta` ("RSVP →"). Gym-closed nights: one `li.event-note` line ("Dec 24 & 31 · No dodgeball, gym closed"). On `events.html`, one `h2` per month. |
| Table | `.table-wrap > .table`; add `.table--stack` (with `data-label` on each `td`) to stack rows on phones; `tr.is-common` highlights the usual choice; `.table-wrap--narrow` for short 2–3 column tables | Schedules, standings, comparing options like the pricing rates |
| FAQ | `details.faq` | Rules, newcomer questions (no JS needed) |
| Hero | `.hero` + `img.hero__img` | Top of key pages: full-bleed action photo, headline on a navy fade. Set `style="--focus: 68% center"` on the image to keep the subject in frame on phones. |
| Photo card | `.card` + `img.card__media` (set `--focus` to keep faces in frame) | Leagues, events, recaps. Photo is a short banner on phones. |
| Photo | `img.photo` | Standalone outlined photo |
| Split | `.split`, `.split--reverse` | Photo + text side by side; alternate sides down a page |
| Gallery | `.gallery`, `__item--tall`, `__item--wide` | Photo walls; each tile links to the full image |
| Stats | `dl.stats` inside `.section--navy` | Big numbers (players, teams, years) |
| Announcement bar | `p.announce` (first thing in `<body>`, after the skip link) | One time-limited promo, linking straight to registration. Remove when it ends. |
| Feature | `.feature` + `__media` / `__body`, inside `.section--tight` | The one event we're pushing, right under the hero: name, dates, photo, buttons. Details go on the event page. Remove when it ends. |
| Event hero | `.hero.hero--event` + `a.back-link` + `.tag-row` | Shorter photo hero for event pages |
| Page hero | `.hero.hero--page` | Same short hero for other inner pages (About) |
| League section | `.split` with photo + h2, ball chip, `dl.glance.league-facts` (2×2), price note, Register button, `p.league-crew` | One per league on `leagues.html`, with `id="thursday"` / `id="saturday"` |
| Steps | `ol.steps > li` (h3 + p) | A short numbered how-to, 3–5 steps (New players: your first night) |
| Organizer profile | `.people > article.person`: `img.photo.person__photo` (3:4), `.person__head` (h2 + `.person__role`), `.person__bio` | Meet the organizers. Bios stay in the person's own words. |
| At a glance | `dl.glance` | When / Where / Format / Cost / Register by, right under the event hero |
| Bullets | `ul.bullets` | Rules and format details inside cards |
| Schedule | `.schedule-days` > one `div` per day (`h3` + `ol.schedule` with `<time>`) | Event-day timelines (days side by side on desktop), or one line per week for leagues. Start time only; put the end in `<small>Until …</small>` when the next item doesn't show it. `li.is-play` bolds game blocks so they stand out from logistics. Put the format in the day `h3` ("Saturday, Feb 13 · 6v6"). |
| Price | `.card` + `span.price`; highlight with `.tag.tag--flag` | Ticket or season prices. The flag sits on the card edge so prices line up. |
| Price note | `p.price-note` with a bold lead-in | One line each for Supporter and Community under the price cards |
| Closing CTA | `section.cta-band` (between `</main>` and the footer) | Last push to register, with the deadline |
| Mobile menu | `button.menu-toggle` before `nav#main-nav` | Collapses nav under 832px (needs `js/site.js`). Nav is text links only: no button. |
| Layout | `.container`, `.section`, `--cream`, `--navy`, `.grid` | Page structure |

**Chip rules.** Chips are overused easily, so:

1. **Chips show ball type only:** *Cloth*, *7" foam*, or both (open play and skills nights can use both). It's what players care about most. Format, dates, days, levels, status and selling points are plain text.
2. **One exception:** navy `.tag--full` for *Full* or *Sold out*, when an event fills up. The green "Best value" sticker (`.tag--flag`) on a price card is a sticker, not a chip.
3. **All chips look the same.** Neutral, no color coding.
4. **Under the title, never above it,** in a `.tag-row`. (The event hero is the exception: chips sit above the `h1`.)
5. **Chips never link.** If it's clickable, make it a button or a text link.

## Photography

Photos carry the site. Show real league people. Never use stock photos.

- **Mix:** roughly two action shots for every social one. Action says "this is real competition," and social says "you'll make friends." Most pages should show both.
- **Action:** mid-throw, mid-dodge, mid-catch, with the ball in frame. Tight crops beat wide shots of a mostly empty gym.
- **Social:** group photos, team poses, handshakes and high-fives, post-game hangs. Faces and smiles matter more than sharpness.
- **Hero photos** need a calm area at the bottom-left for the headline (the navy fade helps, but busy shots still fight the text).
- **Alt text** describes the moment ("A player leaps against the wall to dodge two red balls"), not the file ("IMG_2718").
- **Prepping a new photo:** export it at 800px and 1920px wide (JPG or WebP, around 50–300 KB), named by subject (`action-…`, `social-…`, `detail-…`). Add a row to `assets/photos/README.md` with its alt text. Use `srcset` with both sizes at their real widths, and add `loading="lazy"` to everything below the hero.
- **Credit:** if a photographer asks for credit, put it in the photo's page caption or footer. Don't crop out watermarks.

## Making an event page

Every tournament, league and open play night gets one page in `/events`, named like `heartbreak-classic-2027.html`.

1. Copy `events/heartbreak-classic-2027.html` and rename it.
2. Change everything under an `EDIT` comment: title and description, hero photo, tags, name, dates, the five "at a glance" facts, the registration link (it appears twice) and the deadline.
3. Delete any `OPTIONAL` section that doesn't apply. A league might drop "Formats"; free open play drops "Pricing".
4. Paths start with `../` because the page lives in `/events`. Keep them that way.
5. Link to it from the homepage ("Coming up" and, if it's the featured event, the feature card).

**Hero chips:** the ball type, plus `.tag--full` (*Full* or *Sold out*) if it fills up. Put deadlines in the text, not in a chip. After the event, either delete the page or swap the CTA for results and photos.

## Accessibility (non-negotiable)

- Every image gets `alt` text. Decorative ones get `alt=""`.
- Focus rings stay visible (red, 3px). Don't remove `:focus-visible`.
- Never use color as the only signal: tags always carry words.
- Tables use `<th>` headers, and FAQ uses native `<details>`.

## Presenting the sliding scale

Every league and tournament has three rates, but most players pay General, so show it that way. Never three equal cards.

- **General is the price.** It's the big number on every price card. Label it "General rate".
- **Supporter is an optional step up.** One line: "Can chip in more? Choose the Supporter rate ($X). It keeps costs low for everyone and makes the community rate possible." Only when the event has a Supporter ticket. Don't publish how many players pick it.
- **Community is a quiet note.** One line: "Money tight? … usually $15 off. No explanation needed." Easy to find, never the headline.
- **Homepage:** one line under "Pick your game", linking to the pricing page. The full explanation lives on the pricing page.
- **Pricing page (`pricing.html`):** one comparison table (rate, price, pick it if, what it does), General first and marked *Most common*, then the "your rate stays private" note and the FAQ.


## One home for each price

Each price is written on one page only; every other page links to it.

- **Open play** (per night and passes): `events/open-play.html#prices`. Other pages say "Pay for one night, or save with a pass" and link there.
- **League and tournament rates:** that event's page (or the league section on `leagues.html`).
- **How the sliding scale works:** `pricing.html`.
