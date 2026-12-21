# Circle OS onboarding specification

Flow reviewed: 2026-11-08. Replacement direction reaffirmed: 2026-11-11, Asia/Bangkok.

## Status and approved scope

Creating your Imprint… is the approved replacement onboarding. Every
invited account completes it once, including accounts with unfinished or
completed Day One. When Imprint onboarding is enabled, Day One retires from
entry, resume, history and tool access decisions. Its saved records stay in
storage. Public signup remains a separate release decision.

The verified-account flow is implemented. See the [rollout check](#invited-account-rollout)
for the Production setting, verification and remaining release work.

Use [Product](PRODUCT.md), [Roadmap](ROADMAP.md),
[record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md), [Design](../DESIGN.md)
and the [Page standard](../app/os/APP_SESSION_STANDARD.md).
The [audience brief](AUDIENCE_AND_PURPOSE.md) supplies founder hypotheses;
[Personal Imprint](PERSONAL_IMPRINT_HOME.md) supplies the selected Home direction.

## Intended experience

Help a person describe their current life, recognize real effort, name changes
they want, and leave with Log configured and one daily habit created. Onboarding
may be long. Each question or action has its own screen, with short, simple
English. Follow-ups appear when they help set up Home or a tool, rather than
after every multiple-choice answer.

Home keeps three meanings separate:

- **Ground covered:** experiences the person reports from their life.
- **Wanted Change:** changes they want, with one current focus.
- **Habit:** a daily action they explicitly choose to start or keep doing.

A habit need not serve the wanted change. Someone may want to become a film
producer and choose daily push-ups. Circle and future Athena must not invent
a connection or treat the habit as evidence of progress toward that ambition.

## Confirmed decisions

| Area | Agreed target |
| --- | --- |
| Entry | Anyone can create an account. Verify email before account use. The replacement onboarding is required once for every account, including existing accounts. Resume an interrupted run at its saved question. |
| Name | Ask once. In hosted Imprint onboarding, including Preview and production, the first onboarding answer also saves the account alias when one is missing. An existing alias seeds fresh setup, and existing setup resumes at its saved question. |
| Birthday | Collect day, month and year with vertical scrolling wheels. Store it as private user data for future Athena use. No new birthday feature or live AI capability is implied. |
| Required answers | No Skip actions during onboarding. Keep questions easy and use choices where helpful. Wake-up and bedtime require actual selected times, with no variable-time alternative. |
| Current situation | Multiple selections are allowed, including overlapping work and study situations. |
| Choice navigation | Single-choice pages save the selected answer and immediately advance after the shared press response, without Continue. Exception: Are you still doing it? keeps the selected status on screen and offers Add another experience or Continue; both require a status and save before advancing. Multiple selections and required/custom text retain Continue. Failure keeps the selected answer on the current Page and offers retry. Back remains available for editing. |
| Follow-ups | Add them when needed for Home or tool setup. |
| Past effort | Allow several distinct experiences, each with its own description and ongoing, finished or stopped status. |
| Wanted Change | Allow several answers, remove Follow through on things I choose, and use the shorter Work toward something label. Ask which matters most when several were chosen. |
| Daily rhythm | Ask wake-up time and bedtime on separate screens, then show a read-only Log preview. |
| Habit | Everyone creates one new daily habit record, including existing users. Keep both starting a new habit and continuing one they already do. Either choice starts unchecked with its own tracking history. Editing remains available from the main Habit page later. |
| Habit suggestions | Offer suggestions plus Write My Own. Remove Write a few lines. Do not add the separate What will you do each day? detail screen. |
| Habit cue | Offer After I wake up, After lunch, Before bed, and Another time. Another time opens a custom cue field. |
| Habit preview | Confirm the habit on Your Habit page. Show the habit and cue in the actual layout, with a bold Habits label and an unchecked, read-only box. |
| Feeling check-in | Include How do you feel right now? in onboarding after the Habit preview. Use a circular finger-controlled 0-10 dial. |
| Scale explanation | Explain once during onboarding: 0 feels worst. 10 feels best. Do not keep endpoint labels on the normal dial face. |
| Later check-ins | Available from Home. Automatic daily popups are off by default; Ask me each day opts into a dismissible first-open popup. |
| Daily boundary | Use the Circle day beginning at local 06:00. The onboarding answer counts for that day, avoiding an immediate duplicate prompt. |
| Finish | Saving the feeling answer is the final deliberate action. Show Creating your Imprint… during preparation and the reveal. When the animation finishes, automatically open signed-in Home with the title `{alias}’s imprint`. |

Public registration does not grant paid Athena access. No new consent wording,
membership entitlement, provider integration or evidence-retrieval system is
implemented by this plan.

## Screen sequence and copy

Numbers describe the reviewed order, not a fixed page count. Experience entry
can repeat; relevant detail screens branch; the priority question appears when
there are several wanted changes. Each question remains its own screen.

| Screen | Heading or question | Content and result |
| --- | --- | --- |
| 1 | Start your Circle. | Email, password and repeat password; Create account. Existing users can choose Sign in. Public signup is a target, not current functionality. |
| 2 | Check your email. | Show the supplied email and support resending and changing it. In hosted Imprint onboarding, verified account entry after password setup leads to the saved onboarding step or the first question, without a separate alias form. |
| 3, if no alias is saved | What should we call you? | Ask on the first onboarding Page. Save the name as the account alias before moving to birthday. Keep the typed name on screen and offer Try again if the save fails. |
| 4 | When were you born? | Vertical Day, Month and Year wheels. Show “Your birthday stays private.” below the wheels, then Continue. |
| 5 | What do you do these days? | Multiple selections. Show “Choose all that fit.” directly above the choices, then Continue. |
| 6 | What have you tried or done? | Select a past-effort category. |
| 7 | What did you do? | Supply a short description for this experience. |
| 8 | Are you still doing it? | Still doing it, Finished or Stopped. Selecting saves and advances to Wanted Change. Back returns to the saved status Page, where Add another experience starts another entry. No separate Continue. |
| 9 | What would you like to change? | Multiple selections; Continue. |
| 10, conditional | Relevant detail question | Ask only where needed to make the Home direction useful; proposed branches below. |
| 11, conditional | Which matters most right now? | Choose among the supplied wanted changes when several were selected. |
| 12 | When do you usually wake up? | Required time; Continue. Your best estimate is fine. |
| 13 | When do you usually go to bed? | Required time; Continue. No My times change option. |
| 14 | Your usual day. | Read-only preview of the actual Log layout using their times; Continue. Proposed support: You can change these times later. |
| 15 | Start a habit or keep one? | Start a new habit or Keep a habit I already do. |
| 16, new habit | What would you like to start? | Suggestions or Write My Own. Selecting a suggestion supplies the habit wording directly. |
| 16, existing habit | What do you want to keep doing? | Enter the habit in their own words. |
| 17 | When will you do it? | After I wake up, After lunch, Before bed, Another time. The custom field uses When? with an example such as After I get home. |
| 18 | Your Habit page | Show the chosen habit and cue in the actual Habit layout, under a bold Habits label with an unchecked, read-only box. Back allows edits. Create habit saves one record and directly opens the feeling question. |
| 19 | How do you feel right now? | Required circular 0-10 dial. Explain the scale once. An unanswered state is not a saved midpoint. |
| 20 | Creating your Imprint… | Finish saving and play the reveal on the app background. The heading and artwork are visible, with status text available to screen readers. Open Home automatically after the animation finishes. When using the finished still, open Home once the still is drawn and the save has succeeded. Retain answers and offer Try again if saving or generation fails. |
| Destination | Date and greeting | Open signed-in Home at `/os/home`. Keep the personal artwork in place through the handoff. Replace `{alias}’s imprint` with the Circle-day date and time-of-day greeting, using the current account alias and a 4px internal gap. Keep reported experiences, wanted change and the habit distinct. |

The earlier proposed habit-detail screen, What will you do each day?, is
removed. Generic suggestions are accepted as the selected habit wording;
optional later edits happen in the main Habit page. Do not reintroduce that
question as an automatic follow-up to Practise a skill.

The Habit preview leads to feeling. The feeling save is the final deliberate
action before the Imprint reveal and automatic Home handoff.

## Response choices retained for wording review

The developer confirmed the structure and the explicit changes above. The
following response sets are the concrete copy discussed in chat; exact control
behavior and any further copy changes remain review work before implementation.

### Current situation

Choose all that fit:

- Studying
- Working for someone
- Working for myself
- Looking for work
- Taking care of home or family
- Not working or studying right now
- Something else

Do not ask for school, employer or job title automatically. Handling overlapping
and contradictory selections, and the Something else field, needs review.

### Past effort

- School or study
- Learning a skill
- Work or a business
- Making something
- Health or exercise
- Helping or caring for someone
- Something else
- Nothing comes to mind yet

For each supplied experience, retain the person's description and its selected
status. A stopped attempt remains an attempt; a finished project does not prove
a current habit. No experience-date question is included in the reviewed flow.
Do not invent dates, order or duration to fill a historical chart.

Nothing comes to mind yet is an honest answer. The localhost preview records
that choice in its draft and goes straight to the Wanted Change question.
The production record representation still needs review.

### Wanted Change

- Find work or change jobs
- Find a direction
- Learn or get better at something
- Take better care of myself
- Improve my relationships
- Work toward something
- Something else
- I'm not sure yet

Approved localhost follow-ups:

| Choice | Question |
| --- | --- |
| Learn or get better at something | What would you like to learn or get better at? |
| Work toward something | What would you like to work toward? |
| Something else | What else would you like to change? |

Other choices stand on their own. I’m not sure yet is exclusive and goes to
wake-up time with no focus. One specific choice becomes the focus. With several,
the person chooses one, using their own wording for a choice with a follow-up.

### New-habit suggestions

- Read one page
- Take a short walk
- Do a few push-ups
- Practise a skill
- Write My Own

Suggestions are choices, not assigned commitments. The person confirms one
habit with its cue. These choices are not restricted to the wanted change.
Personalized suggestion selection has not been specified or implemented.

## Preview and feeling behavior

Log and Habit previews should use their actual app layouts, populated from
the person's setup. The preview rows are read-only. Create habit confirms the
chosen habit on Your Habit page, with its checkbox still unchecked. Usual
wake-up and bedtime are setup information, not actual sleep records.
The early-bird/night-owl personality response is replaced by the Log preview.

The onboarding feeling dial uses the approved circular braid with a centered
whole number and a bottom gap between 0 and 10. The 21 smooth strands follow
slightly different paths through shallow pinches and wider sections. Fifteen
Bone strands take Orange behind the current position. Six interspersed grey
strands keep their colour. The Orange brightens and gains a faint glow near 10.

When the unanswered Page opens, short Orange highlights travel along Bone
strands at slightly different speeds and fade. The cue stops when the person
uses the dial. Reduced motion starts with still strands. An existing answer
opens on its selected value. The dial supports drag, tap and keyboard controls.
Forced colours use a high-contrast track and fill. Continue is enabled by a
chosen answer, and a save error retains that answer for retry.

The agreed daily direction is:

- Onboarding requires the initial answer and explains the scale once.
- Afterward, Home has a How do you feel right now? entry that opens the dial.
- Home shows today's saved value after an answer.
- Ask me each day is off by default. Opting in enables a dismissible popup on
  first open of a new Circle day, not a mandatory daily barrier.
- The onboarding answer counts for its actual Circle day. Do not prompt again
  immediately on reaching Home.

The value describes that check-in moment. It is not a day-long verdict, a life
score or proof of progress toward a goal. Missing check-ins are not evidence of
feeling bad. Popup dismissal/re-prompt rules, correction/history, opt-in control
placement, timezone changes and same-account multi-device coordination remain
open. Automatic daily prompts are not enabled merely by completing onboarding.

## Evidence, ownership and compatibility

The completed setup's substantive past-experience answers add settled Orange
to the Starting/Chapters area. Blank and uncertain answers add no color.
Chapter finishes grow that same area. See the
[Home rules](PERSONAL_IMPRINT_HOME.md#shared-pilot-background-and-starting-color--2026-11-29).

The implementation must distinguish account identity, self-reported background,
experiences, wanted changes, usual times, habit commitments and feeling answers.
They have different meanings even if supplied in one journey. Exact records,
schemas, identifiers and sync operations have not been selected by this document.

Preserve these requirements when preparing the implementation proposal:

- Save the current question and answers under the active account. Resume that
  account's interrupted run at its saved question.
- Keep source wording and actual recording time separate from any reported
  historical date. Unknown historical dates stay unknown.
- Save birthday as a date rather than a permanently stored age. Validate actual
  calendar dates, including leap years; do not accept a future birth date or
  silently save an untouched default. Age eligibility/ranges still need review.
- Confirm one new, durable daily habit record for every account. A suggestion,
  draft, preview or history view must not create another habit or mark one done.
  Retries, reloads and interrupted setup must recover the same confirmation and
  record.
- Keep created commitments separate from statements that the person already
  did something. Do not backfill completions for an existing reported habit.
- Keep phone evidence until exact server acknowledgement; preserve explicit
  dated clearing/deletion semantics and later edits. Do not activate sync or
  migrate real records through this documentation task.
- Define correction, deletion and current Home projections without rewriting
  immutable old chapter versions, answers or readings.
- Existing accounts also complete Imprint onboarding once. Pilot entry uses
  Imprint completion for access. The approved retirement removes old Day One
  screens from the pilot. Deleting stored account data requires a separate review.
- Use the existing App Box, Page, editing, gesture and domain engines. Any new
  publication needs an immutable version. Do not change day-one@1, @2 or @3.
- Replacement onboarding uses the approved automatic Imprint handoff after the
  final feeling save and reveal. Published Chapter endings keep their protected
  terminal behavior.
- Onboarding, confirmations, visits and feeling saves make no Athena request.
  Future authorized Athena use must distinguish wishes, self-report, current
  commitments, recorded actions and inference. Drafts remain excluded.

The current account flow is invitation-based; public self-registration is not
implemented. V3 does not create commitments. Habit/setup data is account-local;
writing sync is a separate off-by-default system. This design does not establish
general lifestyle sync, live personalized Athena, a new Home route or a new
progress visualization.

## Remaining implementation review

The active product, roadmap, decisions and architecture now align to this
replacement target. The older optional-action/explicit-skip plan is historical;
it must not drive the new implementation unchanged.

Remaining choices are exact uncertain-answer routes, suggestion/custom-field
validation, email/link recovery, birthday eligibility, existing-account entry,
owner/revision/history/deletion/sync
contracts, feeling corrections and multi-device popup handling.
Existing users and unfinished old runs must not be reset by an assumed migration.

Home's exact main visual/data mapping remains open. Reported experiences can
support recognition without a worth/willpower score, invented chronology or
life-completed percentage. Do not derive a chart merely from documented intake.
The initial required feeling and later opt-in daily popup supersede older
unconditional first-open daily-feeling proposals.

Keep record/history and safe-sync prerequisites before implementation and beta
readiness. Signup target, release audience/rollout and paid Athena access are
separate decisions.

## Approved signed-in Imprint pilot

Approved 2026-11-28. Use an isolated signed-in pilot with the existing
invitation entry. Follow this order.

1. **Settle ownership and compatibility.** Review the exact owner, revision,
   history, correction, deletion and sync rules. Retire Day One from pilot
   entry, resume, Chapter History and Protocol access. Follow the
   records/history and safe-sync prerequisites in the
   [roadmap](ROADMAP.md#dependency-sequence).
2. **Save onboarding under the active account.** In Imprint Preview, ask a
   person without an alias for their name on the first onboarding Page.
   Reuse a saved alias for fresh setup and continue at birthday. Save each
   question on the device and resume at the saved question after interruption.
   Confirm exactly one new unchecked habit and save the feeling for the
   correct 06:00 Circle day. Retry uses the same saved draft and outcome.
3. **Generate and keep the same personal artwork.** Start from the saved
   Wanted Change recipe. Protect its versioned recipe and prepared artwork
   under the verified account, and cache the prepared artwork on the device.
   Failed or interrupted generation retains the saved setup and can retry with
   the same recipe. The person's alias can change independently of the recipe.
4. **Open the real Home.** After feeling saves, play the reveal on Creating
   your Imprint…. When it finishes, open `/os/home` automatically and change
   the visible heading to `{alias}’s imprint`, for example **Maya’s imprint**.
   Keep the artwork in place and reveal the Home controls. Use the same form
   for Home's Orange activity and for the existing Today and Reflect crops.
5. **Verify before hosted activation.** Use two disposable signed-in accounts
   on an isolated Supabase stack. Test owner isolation, reload, offline
   return with cached artwork, a blocked or failed generation, one habit after
   retry, and the same Imprint entry for fresh accounts and accounts with
   unfinished or completed Day One. On a physical phone, record time to the first frame, test the
   still paths, and measure the artwork bounds as the heading changes.
   Review hosted activation separately after the pilot passes.

### Approved retry behavior

Replacement onboarding has one resumable run per account. The phone keeps
each saved answer until the server acknowledges that exact revision. A stable
setup ID links the confirmed habit, the feeling for its Circle day, and the
versioned Imprint. Retry reuses the same ID. When two devices have different
unfinished drafts, keep both available for the person to choose from. Once
setup is complete, another device opens the existing Imprint.

Creating your Imprint… waits for Supabase to acknowledge the exact completed
setup and for the artwork to be ready. If the connection drops, the phone
keeps the answers and the pending save. The reveal then opens Home
automatically. Completed Home can use downloaded artwork offline.

The isolated verified-account build pairs the saved draft and pending
operation in browser storage. Supabase keeps one completed setup, one
onboarding habit definition, and the versioned artwork under the verified
account. The habit starts unchecked. Routine can edit or archive that
definition using the same identity. The localhost Routine habit pilot can sync
new checkmarks and Undo for that identity when both pilot flags are enabled.
[Habit pilot contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-routine-habit-pilot)
Turn on the pilot in development with Supabase auth, a loopback Supabase URL,
and `NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT=1`.

The local UI pilot runs in development account mode with
`NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT=1` and
`NEXT_PUBLIC_CIRCLE_AUTH_MODE=test`. It exercises the app routes and
account-separated test drafts. See the journey record for separate verification
of the verified-account integration.

## Invited-account rollout

The isolated Preview can use Supabase's default invitation email. Set its
Auth Site URL to the stable Preview branch URL with `/os/auth/confirm`.
The Preview callback removes credentials from the URL and keeps personal
records locked until password setup. The existing signed-link format still
works through the same gate.

In CircleOS Imprint Preview, the Reset password email template targets the
stable Preview callback with `token_hash={{ .TokenHash }}` and `type=recovery`
in the URL fragment. Circle OS should verify the one-use hash and open the
password form. On 2026-12-06 the developer reported that the new link still
opened sign-in. Complete the end-to-end Preview sign-in and recovery journey
before resuming the [manual review queue](MANUAL_REVIEW_QUEUE.md).
[Verification](USER_JOURNEY_TESTING.md#preview-password-reset-email---2026-12-06)

The build enables both the app entry gate and artwork renderer in Production
when `CIRCLE_IMPRINT_PRODUCTION_ONBOARDING=1` is set for Vercel Production.
An opted-in build requires `main`, Supabase auth, a publishable key and the
live Supabase URL. Protected Preview uses `paing-branch`, its own opt-in and
the matching isolated Supabase project.

Before production review, use the exact release candidate on protected Preview
to check a new invite from the email through Home, existing-account entry with
unfinished and completed Day One, a direct tool link, and an installed web app
receiving the update. Verify restart and retry, one habit, retained existing
tool records, a second device, cached offline Home and owner isolation. Check
the artwork and Home handoff on a physical phone.

After the Preview checks and production review, apply
`20261129120000_imprint_setup.sql` to live Supabase and verify the authenticated
read, save and owner denial. Set the Production flag before building `main`.
On the live domain check an existing account and a new invite. If verified
entry, saving or Home handoff fails, roll back to the previous Vercel
deployment and retain the additive schema and any saved setup records.

## Localhost preview

Open `http://127.0.0.1:3224/onboarding-preview` on the development server with
`NEXT_PUBLIC_CIRCLE_AUTH_MODE=test`. The preview starts at the name question,
continues through habit and feeling, and reveals the generated Imprint
before showing preview Home. It uses one stable glass App Box, shared
Page travel, and a thin Orange progress bar above the box. The bar holds at
the past-experience stage while someone describes, gives a status for, or adds
another experience.

The progress bar also holds through Wanted Change details and focus. Wake-up
and bedtime are separate questions using the existing Hour, Minute, and AM/PM
wheels. Interact with a wheel to confirm the displayed time. The Log excerpt
shows Wake up and Bedtime in the hourly rows for their selected times, in
06:00 Circle-day order. Each row shows its hour at the left and the activity
label on its own. The preview writes no Log entries.

Continue from Your usual day to Start a habit or keep one? The new-habit path
offers the reviewed suggestions and opens an inline field for Write My Own. The
keep path asks for the habit in the person's own words. Another time opens an
inline cue field. Continue requires a nonblank habit or cue on its respective
screen. Progress holds through the habit and cue questions and advances on
Your Habit page.

Your Habit page shows a bold Habits label and the selected wording and cue in
the Routine row, with an unchecked, read-only box. Create habit saves one
confirmation and opens How do you feel right now?
Back allows edits. Reconfirmation replaces the single draft confirmation. Drafts
saved at the former confirmation or final preview resume on this page. A failed
confirmation keeps both answers in view for retry. The preview's circular
dial requires a whole number from 0 to 10 and shows the scale below it.
Saving feeling records the answer in the synthetic draft and opens
**Creating your Imprint…**.

Completing Wanted Change saves a versioned numeric Imprint recipe using name,
birthday, current situation, past experiences and Wanted Change answers.
Usual times, habit and feeling are separate setup answers. The localhost
preview prepares artwork from the saved recipe. The creation screen waits
for the artwork when needed, plays the reveal and changes to preview Home.
Retry reuses the saved recipe. A completed draft reopens preview Home.

Choose a category, write a short description and select a status. Add another
experience saves the entry and opens the next picker. Continue saves it and
moves to Wanted Change. Nothing comes to mind yet goes to Wanted Change with
no experience details required. Back from Wanted Change returns to the question
that led there. Revisiting an entry and moving forward updates its place in the
draft. The preview accepts drafts from the original four-screen version.

Continue and the Back arrow save the current step and answers to the synthetic
account's local draft. Reload resumes at that step. Open a private browser
session to start fresh. The birthday wheels open on 1 Jan 2026 until a date
is saved. Day, Month and Year use three equal columns and equal gaps, with
enough room for four-digit Orange/Bold years. The centered birthday group is
216px wide where space allows, with 64px columns and 12px gaps; it shrinks
within the Page on narrower layouts. Use tabular numerals so changing digits
does not shift their spacing. Interact with a wheel to confirm the displayed date before
continuing. Actual calendar dates are saved as dates. Age eligibility remains
a product decision.

The name and experience fields share a thin underline that fills Orange from
the center on focus. Choice labels, typed answers and centered birthday values use Geist
Bold (700). The Orange Back arrow shares the heading's 24px inset from the
inner App Box border and has a 44px by 44px touch target. Choices and primary
actions use the App Box glass finish with neutral shadows. The outer frame
carries the Orange shadow. Selected choices stay pressed with Orange text.
The preview uses 220 ms press and 450 ms release timings for actions.
Reduced motion uses immediate visual states.

## Verification and next action

See the [onboarding preview checks](USER_JOURNEY_TESTING.md#onboarding-preview---2026-11-28)
for the initial browser pass, later visual and geometry checks, and remaining
mobile automation and physical phone coverage.

Future checks must cover signup/verification recovery, multi-select branching,
repeated experiences, dates, interruption/offline resume, account isolation,
one-time habit creation, truthful read-only previews, entry regardless of
old Day One status, the 06:00 boundary and no AI request on save/completion. Measure affected frames
and verify dial touch/keyboard behavior and optional prompting on target devices.

Before connecting real accounts, settle the remaining compatibility, record
and Home choices. The [current task](CURRENT_TASK.md) tracks the proposed
generated Imprint comparison and outstanding phone checks.


## Reflect weekly feeling preview — 2026-12-21

The approved read-only Reflect slice displays the existing saved onboarding
answer and its original attribution. It does not change onboarding validation,
saving, completion or daily prompting. Multiple-moment saving and dial changes
remain outside this slice.


## Reflect check-in integration — 2026-12-21

Reflect now supports additional device-only moments using its accepted Quiet
orbit dial. Onboarding keeps its braided dial and original completion contract.
Its saved answer is projected exactly once without copying it to the new ledger.
This does not enable Home prompts, daily popups, cloud feeling sync or a second
onboarding run.
