# Player accounts plan

Status: draft for discussion. Nothing here is built yet. This builds on [registration-plan.md](registration-plan.md) (requirements R1–R16) and **changes its vendor shortlist** (see "What this changes").

## What players get

| # | Feature | Notes |
|---|---|---|
| A1 | **Sign in** | By email link or Google or Apple sign-in. No passwords to forget or leak. |
| A2 | **My events: upcoming** | Every league, tournament and open play night they're registered for, with team and payment status. |
| A3 | **My events: past** | The same, for earlier events. |
| A4 | **Who else is going** | For events they're registered for, a list of other registrants. See "Privacy". |
| A5 | **Saved payment method** | Stored by the payment processor (Stripe), never by us. One tap to pay next time. |
| A6 | **Saved agreements** | Accept the liability release, photo release and code of conduct once. Asked again only when the wording changes, or on a yearly renewal if RCDA wants one. |
| A7 | **Register others** | You buy for you and your husband, but he still accepts the agreements himself, on his own account or by an emailed link. |

**Guest checkout stays.** A drop-in player must be able to RSVP for open play without making an account. Accounts make things easier; they are never a gate. This is a must.

## The big decision: build or buy

Everything above, plus R1–R16 (teams, per-player agreements, Zelle, rosters, admin), is the standard feature list of **sports league registration platforms**. Generic ticketing tools like Tito sell tickets to events but generally don't give players a lasting account across events. Check this in the trial, but don't expect it.

| | Buy: a league registration platform | Build: our own system |
|---|---|---|
| What it is | Hosted service with player accounts, registration, teams, agreements and admin | Our own sign-in, database, Stripe integration and admin pages |
| Time to launch | Weeks (setup and testing) | Months of developer time |
| Ongoing work | Vendor runs it | Someone must fix bugs, apply security updates and answer "I can't log in", indefinitely |
| Security and privacy risk | Vendor's job | **Ours.** We'd hold names, emails, agreement records and registration history |
| Cost | Platform fee per registration, or a monthly fee | Hosting is cheap; the real cost is developer time |
| Fit to the site | Less control over the look; usually an embed or a link to their pages | Exactly our design |
| Exit | Export the data and move | We own everything |

**Recommendation: buy.** RCDA is volunteer-run. A custom account system is the one part of this project where a mistake (a data leak, a broken sign-in on tournament morning) hurts players and RCDA's reputation, and it needs someone to own it for years. Building only makes sense if no platform meets the must-haves at an acceptable cost.

## Privacy: the "who's going" list (A4)

This is the feature most likely to cause harm if done carelessly. The rules:

- **Only signed-in players registered for that same event** can see the list. Never public, never search engines.
- **Show a name the player chooses** (first name and last initial by default). Never show emails, phone numbers or payment info.
- **Players can opt out** of appearing, per event or for good.
- **Minors** (if under-18s can play) are hidden from the list.
- Tournament lists group by **team**, so captains can see who has joined their roster.

Write these rules into the vendor checklist, or into the build spec if we build.

## What this changes in the registration plan

1. **Vendor shortlist.** Move the league registration platforms (Playpass, LeagueApps, TeamSnap, SportsEngine and similar) to the front. Keep Tito only if accounts turn out to be a nice-to-have.
2. **Don't move real events to Tito yet.** Registration history starts in whatever tool we launch with. If we switch later, players' past events may not carry over. Keep testing Tito for the checkout experience, but decide on accounts before the pilot.
3. **New must-haves** for the vendor checklist: A1–A7, guest checkout, and the privacy rules above.

## If we build anyway: the outline

For reference, so the trade-off is concrete. This needs a developer who will stay with it.

- **Website:** stays static (GitHub Pages) for public pages. Signed-in pages ("My events", registrant lists) call a small backend.
- **Sign-in:** a hosted auth service (e.g. Supabase Auth, Clerk or Auth0) with email links and Google or Apple. Never our own password storage.
- **Database:** players, events, ticket types, teams, registrations, payments, agreement versions and agreement acceptances. Access rules enforced in the database, so a player can only read their own records and the lists for events they're in.
- **Payments:** Stripe Checkout with saved payment methods (Stripe Customers). We never touch card numbers. A Stripe webhook marks registrations as paid.
- **Zelle:** an admin screen where Nick marks a registration "Paid by Zelle".
- **Admin:** registrations, revenue, codes (Stripe promotion codes), roster printing and CSV export.
- **Operations:** backups, error alerts, account deletion on request, a privacy policy, and a named owner for incidents.
- **Tito:** dropped. Our own system would replace it.

## Decision steps

1. **Settle the open questions** below with Nick.
2. **Demo 2–3 league platforms** against R1–R16, A1–A7 and the privacy rules, using the scripted trial in the registration plan plus:
   - sign in
   - register two people
   - see "My events"
   - check the registrant list as another player
   - re-register without re-signing the agreements
3. **Pick one,** or decide to build if none fits. If building, write a full spec first.
4. **Pilot** on one small event, then roll out (registration plan, "Rollout").

## Open questions

1. Must a player have an account to register, or is it optional? (Recommended: optional, with guest checkout.)
2. Who can see registrant lists: everyone registered, or captains and admins only?
3. Should agreements renew yearly, or only when the wording changes?
4. Can under-18s register? This affects sign-in, lists and agreements.
5. What fee per registration is acceptable, and who pays it (the player or RCDA)?
6. Is anyone available to own a custom system for years? If not, building is off the table.
