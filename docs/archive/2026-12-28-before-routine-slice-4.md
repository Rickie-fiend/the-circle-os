# Continuity snapshot before Routine Slice 4 completion — 2026-12-28

Historical snapshot only. Approval and next-action statements below describe their
original tasks; they do not authorize new work. Current owners take priority.

## Previous Current Task

# Current task

Timetable editor/Home consistency cleanup is implemented locally for developer
review. Today’s plus is centred; the editor removes scope/move controls,
deduplicates time, collapses removed end time and groups settings at 8px. Home
Now reuses HomeStack. Repeating edits apply today/future while preserving earlier
dates. Build, TypeScript, lint, direct/SQL checks and six focused browser cases
pass; see [evidence](../USER_JOURNEY_TESTING.md#timetable-editor-and-home-consistency--2026-12-28).
Changes are uncommitted; phone review and any new release remain separate.
Other local usability work below is preserved.

Usability Slice 3 single-column Notes is locally implemented. Production build
and scoped lint pass. Focused collection checks and remaining device limits are
recorded in [evidence](../USER_JOURNEY_TESTING.md#usability-slice-3-single-column-notes).
Next is developer review, then Slice 4's full Routine proposal.

Usability Slice 2 outside headings is implemented locally. Build/application
TypeScript and focused geometry/navigation checks are recorded in
[Slice 2 evidence](../USER_JOURNEY_TESTING.md#usability-slice-2-outside-tool-headings).
Phone acceptance remains pending. Next is developer review, then Slice 3's
Notes collection proposal. Prior slices/study context follows.

Usability Slice 1 is locally implemented, including Habit/Task preview keyboard
handling. Build/application TypeScript and five compiled-CSS journeys pass.
Phone keyboard and long-caret acceptance remain pending. See
[evidence](../USER_JOURNEY_TESTING.md#usability-slice-1-dates-and-writing-keyboard).
Next is phone review, then the Slice 2 proposal. Prior study context follows.

Imprint sample progress states are ready for phone review on the separate study
server; fictional areas are not mapped to personal activity. Browser/lint checks
pass; phone visual and speed checks remain pending.

Imprint study: three synthetic variations are ready for developer phone review;
local browser selection/reduced-motion checks and scoped lint pass. Phone timing
and visual acceptance are pending. See the fast Imprint journey evidence below.

Fast Imprint study follow-up: a development-only synthetic Canvas study and a
local worker baseline are recorded in [journey evidence](../USER_JOURNEY_TESTING.md#fast-imprint-study--2026-12-27). Browser and Android checks are blocked/pending;
the existing dev-server lock did not correspond to a responsive localhost server.
Preserve the Timetable review below. No deployment or activation was requested.

## Timetable day agenda and Routine restoration — 2026-12-27

Implemented the approved day agenda: full-width timed tasks, expandable same-hour groups, required start/optional end, Add/Save actions, shared week range/month calendar and centred plus inside the shared glass frame. Today Routine has its original Add task and Done flow, followed by a separate Timetable preview. Existing managed habits stay in Routine.

Approved polish now reuses Today's entire seven-day selector with hidden-scrollbar overflow. Task rows sit directly on glass. Timetable's editor has 24px major gaps, Orange close/week arrows, compact 32px time-wheel rows, All weekdays and no last-date control; existing saved cutoffs are preserved. See [polish evidence](../USER_JOURNEY_TESTING.md#timetable-week-selector-and-editor-polish--2026-12-27).

Production build and focused browser journeys at 390/320px pass. The developer accepted the visual result and requested committing/pushing all outstanding non-ignored work to Rickie-fiend/the-circle-os main. A fresh pre-push run passes all 18 Timetable model/completion/review/SQL sync checks. See [journey evidence](../USER_JOURNEY_TESTING.md#timetable-week-selector-and-editor-polish--2026-12-27). Physical phone/Safari and hosted activation remain separate gates. The push includes the separate Imprint work above without changing its acceptance claims.

## Previous Session Handoff

# Session handoff

**Timetable cleanup (2026-12-28):** locally implemented;
[checks pass](../USER_JOURNEY_TESTING.md#timetable-editor-and-home-consistency--2026-12-28).
Uncommitted, undeployed; developer review next. Other usability work and older
root baseline preserved.

**Usability Slice 3:** Notes uses one full-width newest-first column with
retained excerpts and pin actions. Card CSS owns 12px padding and 44px pin
clearance. Production build and scoped lint pass. Focused evidence and device
limits are in [Journey Testing](../USER_JOURNEY_TESTING.md#usability-slice-3-single-column-notes).
Changes remain uncommitted alongside Slices 1–2.

**Usability Slice 2:** shared outside titles cover opened daily tools and named
writing/Week supporting pages. Frame budgeting now measures the actual frame
offset. Build/application TypeScript and focused browser checks are recorded in
[evidence](../USER_JOURNEY_TESTING.md#usability-slice-2-outside-tool-headings).
Phone acceptance remains pending. Changes remain uncommitted alongside Slice 1.

**Usability Slice 1:** shared dates, immediate new-Note Body focus and keyboard
handling for Notes/Habit/Task previews are implemented. Build/application
TypeScript and five compiled-CSS journeys pass. Phone keyboard/long-caret
acceptance remains pending. Changes are uncommitted. See
[evidence](../USER_JOURNEY_TESTING.md#usability-slice-1-dates-and-writing-keyboard).

**Imprint sample progress:** Both selected study forms now offer fictional
before/one/several-area states. Focused browser and lint checks pass; phone
review and timing remain pending. See the fast Imprint journey evidence.

**Imprint variations:** Three synthetic Canvas variations are available for
phone review on the separate Wi-Fi study server. Scoped lint and isolated
390px Chromium selection/reduced-motion checks pass; Android measurements and
visual choice remain open. See the fast Imprint journey evidence below.

**Fast Imprint study follow-up, 2026-12-27.** Developer approved a local
baseline, isolated prototype, verification and records. A synthetic real-worker
baseline took 32,753ms; detailed breakdown and limits are in
[journey evidence](../USER_JOURNEY_TESTING.md#fast-imprint-study--2026-12-27).
The development-only Canvas study has scoped ESLint success but no browser or
phone acceptance: Next reports an existing dev lock while localhost:3000 did not
respond. Next action: restore an authorized local review server, inspect the
study and test timing/reduced motion, then measure on Android. No product Imprint,
personal data, deployment or activation changed. Existing uncommitted work remains.

## Timetable day agenda and Routine restoration — 2026-12-27

The developer approved implementation after the day-agenda preview, then specified Add/Save labels and Today/Feelings' full-week date range with tap-to-calendar. This supersedes the previous mixed Routine and split task/habit capture design.

Timetable uses the existing glass App Box with an outside title and full-width timed-task entries directly on glass. The approved follow-up replaces the three-day strip with Today's complete seven-day selector, including selected styling, hidden-scrollbar overflow and calendar access. Touch/wheel scrolling stays within the rail. The editor has 24px major gaps, compact 216px/32px-row time wheels, Orange close/week arrows, All weekdays and no last-date control. Existing saved cutoffs remain. Start is required; end is optional. Same-hour groups expand inline, and Week/moves retain dates. Today keeps original Add task/Done and a separate three-entry Timetable preview. IDs, records and local-first storage are unchanged.

Production build/TypeScript and focused browser journeys at 390/320px pass, including failed-save retry, complete draft recovery, combined move/edit, Week return, completion reload/History and normal-motion dismissal. Seventeen direct model/completion/review checks pass. Scoped ESLint has zero errors and the existing shell unused-variable warning. Detailed invariants, compiled-CSS measurements, setup failures and limits are in [journey evidence](../USER_JOURNEY_TESTING.md#timetable-day-agenda-and-routine-restoration--2026-12-27).

The developer accepted the visuals and explicitly requested committing/pushing every outstanding non-ignored change to Rickie-fiend/the-circle-os main. Pre-push fetch found local HEAD and fork/main equal at efbfcd3; a fresh 18-test model/completion/review/SQL sync run passes. The commit includes Timetable, the separate Imprint study, current documents, reference attachments and tracked debug output. Credential-pattern scanning found no matches in changed text files. Existing ignored build/test output stays local. Confirm the resulting commit and remote equality from Git; no force push or activation change is authorized. Physical phone/Safari, live transport and hosted activation remain separate. The existing review server at http://127.0.0.1:3000/os/today responds with the revised Timetable. No server restart or direct deployment was performed.
