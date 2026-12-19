# Registration and checkout plan

Status: draft for review by Nick (League Director). Nothing here is built yet.

> **Update:** player accounts are now wanted. See [player-accounts-plan.md](player-accounts-plan.md). It moves league registration platforms to the front of the vendor shortlist and pauses moving real events to Tito.

## Decision

Use a **hosted registration tool** embedded on our event pages, paying into **RCDA's own Stripe account**. We don't build a cart, database or admin dashboard ourselves. The website stays plain HTML: each event page gets a "Get tickets" button or embedded widget, and no player data is stored on our site.

Why: Nick needs real admin features (registrations, payments, revenue, discount codes, rosters). Hosted tools ship these out of the box. A custom build would need a server, a database, logins, security updates and someone on call when checkout breaks the night before a tournament.

## How each event type registers

| Event | Who buys | Per-ticket info | Special rules |
|---|---|---|---|
| **League season** | One buyer, one or more tickets (e.g. you and your husband in one order) | Each ticket has the player's name | No team: captains draft. Each player accepts the agreements themselves (see Agreements) |
| **Tournament** | Each player registers on their own | Team: **create a new team** (first player) or **pick an existing team** (everyone after) | Roster caps: 6v6 up to 10 players, 3v3 up to 5 |
| **Open play** | One player, one night | Name | $5 RSVP, or use a pass (3, 6 or 12 nights) |
| **Sub fee** | One player, one night | Name, which league, which night | $7 Thursday, $10 Saturday |

**The hard one is tournament teams.** "Create or join a team" is a sports-registration feature. Most general ticketing tools only offer a fixed dropdown or a free-text box. That one requirement probably decides the vendor (see Vendors).

## Must-haves

| # | Requirement |
|---|---|
| R1 | Several tickets in one order, each with its own player name |
| R2 | Ticket types for the sliding scale: General (headline price), Supporter, Community |
| R3 | **Hidden Community ticket** that only appears with a code, so we can share the code privately and nobody has to ask in public |
| R4 | Discount codes: percent, fixed amount, 100% (for testing and comps); usage limits and expiry dates |
| R5 | Tournament team: create a new team or join an existing one; enforce roster caps |
| R6 | **Each player** accepts the three agreements (liability release, photography release, code of conduct), not the buyer on their behalf. For a player under 18, a parent or guardian accepts |
| R7 | A record of who accepted which agreement, which version and when, that Nick can export |
| R8 | Capacity limit per event |
| R9 | **Manual orders for Zelle**: Nick adds a player and marks them "Paid by Zelle", so they show up in the same lists and totals |
| R10 | Admin dashboard: registrations per event, who paid what, payment status (paid, Zelle, unpaid, refunded), total revenue |
| R11 | Printable roster per event, grouped by team; CSV export |
| R12 | More than one admin login (Nick, plus Jessica and Katie for their leagues) |
| R13 | Refunds and ticket transfers from the admin |
| R14 | Payouts straight to RCDA's Stripe; we can pass the ticket fee on to buyers, as Wix does now |
| R15 | Works on phones; can be embedded or linked from a static site |
| R16 | **Apple Pay and Google Pay** at checkout, alongside cards. Check that they show up on a real iPhone and Android phone in the trial, not just in settings: wallets can depend on the checkout page (hosted vs embedded) and on verifying our domain |

**Nice to have:** check-in on the day (phone app or a printable sign-in sheet); open play passes with a remaining-nights count; a waitlist when an event is full; automatic reminder emails.

## Agreements

Every player must agree to three documents. The full text is in [agreements.md](agreements.md):

1. General Liability Release
2. Photography Release
3. Code of Conduct

- **Each player agrees for themselves.** In a league order for two people, the buyer can't accept for their partner. The tool should email each named player a link to accept, and show Nick who hasn't yet. If a tool can't do this, the fallback is a separate form and a manual check, which is fragile. Treat it as a must-have.
- **Three separate checkboxes**, each with the full text one click away. Not one box for all three.
- **Minors:** all three documents say a parent or guardian accepts for a player under 18. If under-18s can register, the tool needs an "under 18?" question and the guardian's name.
- **Versions:** when the wording changes, earlier acceptances should still show the version that player agreed to.
- **On the website:** publish the Code of Conduct (and ideally all three) on a page, so people can read them before they register.

## Sliding scale setup

- **General:** the listed price, shown first.
- **Supporter:** shown as a second option, only on events that have one.
- **Community:** a hidden ticket type, unlocked with a code. Put the code on the pricing page or send it on request. Either way, the buyer never has to explain why.
- **Testing:** a 100% off code limited to 5 uses, for test orders before each launch.

## Vendors to trial

I couldn't check vendor sites from this environment, so treat every feature below as **to be checked in a free trial**, not as fact.

| Type | Examples | Likely strengths | Likely gap |
|---|---|---|---|
| Ticketing | Tito, Ticket Tailor | Good carts, codes, hidden tickets, cheap per-ticket fees, embeddable | Create or join a team (R5), per-player agreements (R6) |
| Sports registration | Playpass, LeagueApps, TeamSnap, SportsEngine | Teams, rosters, waivers and agreements, leagues built in | Higher fees, less control over look; may be more than we need |

Score each tool against R1–R16 with a real test: make the Heartbreak setup in test mode, buy as three people on two teams, pay one by "Zelle", apply a community code, refund one, then print the roster.

## Rollout

1. **Pick the tool.** Trial the 2–3 best fits against R1–R16. Nick makes the call.
2. **Connect Stripe.** RCDA's own account; decide who owns the login.
3. **Pilot one small event.** She/They 3v3 (Mar 18) is a good test: it has teams but few players. Keep Wix as a backup for that event only.
4. **Website changes.** Swap the Wix links on that event page for the new button or widget. Add a short "How to register" note for tournaments: "First on your team? Create it. Otherwise pick your team."
5. **Review with Nick.** Was the roster right? Was Zelle tracked? Were the fees what we expected?
6. **Move the rest.** Season 20, open play, passes, sub fees. Then turn off Wix checkout.

## Website copy that will change

- The Heartbreak FAQ currently says "You register as a team." Each player actually registers and joins their team, so this needs rewording once the tool is chosen.
- Remove the Wix links (event rows, leagues, sub fees, passes) as each event moves.
- The Zelle callout stays, and adds: "We'll mark you paid once it arrives."

## Open questions

1. Who owns the Stripe account and the tool's admin account? (It should be the organization, not one person's personal login.)
2. Refund policy: deadline and fee kept, if any. The tool needs this up front.
3. Do league registrations need anything else, such as skill level for the draft?
4. Should open play passes move too, or stay on Wix until a tool handles them well?
5. Can players under 18 register? This decides whether the tool needs guardian fields.
6. Who can see player emails? (Admins only. Printed rosters show names and teams only.)
