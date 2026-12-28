# Circle OS decision log

## 2026-12-28 — Home Protocol stack

Developer explicitly approved a shared HomeStack between Tasks and Goals,
using the saved phase name and retaining Monk Mode for unnamed phases.
Non-negotiables precede negotiables, marked by small faded N/N beside wording.
Existing dated checks, Undo, sealed read-only terms, hidden empty state and
top Feedback retry remain. No naming migration or new completion records.
The Home contract and Design own implementation details; journey evidence
records local verification separately from phone/hosted acceptance.

## 2026-12-28 — Protocol subheading role

Developer approved adding the 22px/700 subheading role and applying it only to
Non-negotiable and Negotiable in Protocol setup/editing. The phase title stays
28px/700 and tasks 18px/700. Other styling/behavior stays intact. The developer
explicitly waived verification and checks for this follow-up; no fresh build,
lint, browser or rendered measurement is claimed.

## 2026-12-28 — Protocol setup/editing consolidation approved

Developer selected duration below the phase title, always-visible term groups,
28px group headings/18px terms and 24px heading-to-row gaps. Setup/editing alone
become content-sized; running geometry stays intact. Cleared rows collapse at
rest, with one blank entry per group. The reported three-row clear/refill Start
failure is in scope, including account saves. All Protocol errors must use the
top Feedback bar; this is the global rule, with an app-wide audit explicitly
deferred. One Edit replaces Phases and the duplicate Edit. Active editing reuses
the setup layout, preserving fixed duration, prospective terms, template locks,
Done/End and history. Older-phase account saving moves to global History.

## 2026-12-28 — Routine timed tasks follow their active window

Developer confirmed and approved that timed tasks appear only while their
scheduled time is active, then leave Routine at the end, in both Today's
preview and the full Routine page. This replaces the full list's date-only
inclusion and the preview's exclusion of every timed task. Reuse shared clock
and time-window calculations, including optional ends and overnight attribution.
Keep ordinary tasks, habits, Timetable inventory and dated evidence intact.
The approved scope includes focused verification and repository records, with
no deployment or persistence migration.

## 2026-12-28 — Usability Slice 5 manual Protocol setup

Approved correction: phase name is the first editable title inside the box,
with only Monk Mode as placeholder and no visible field label. Negotiable's
shared-style chevron precedes its label. Apply semantic title/field/label roles,
single-owner spacing and measured rendered checks. AGENTS now explicitly warns
against flattened form typography and native markers replacing shared chevrons.

Developer approved direct manual setup, consecutive writing rows without Add
buttons, optional Negotiable disclosure/name, seven-day default and a single
acknowledged Start. Back preserves unfinished work. The developer explicitly
replaced the proposed duration wrapping with one horizontal scrolling row and
no visible scrollbar. Fixed-template previews/terms and running-phase rules
retain their existing owners. Implementation, focused checks and owning-document
updates are authorized locally; no release is requested.

## 2026-12-28 — Timetable editor and Home consistency

Developer approved centring Today's Timetable plus, removing Timetable scope
and move controls, showing each chosen time once, collapsing optional end on
removal, and grouping timing/repeat controls at 8px. Major sections and shared
sheet anatomy remain unchanged. Home Now uses the existing HomeStack rather
than a separate Routine card and omits the repeated Now/time line. Developer
explicitly chose today and every future occurrence for repeating edits, with
earlier dates preserved. Future versions/word-time overrides are replaced;
old move provenance and completion evidence remain. Source, browser checks and
owning/continuity document updates are approved; no new release is requested.

## Usability Slice 4 two-box Routine approved

Developer approved separate content-sized Habits and Tasks App Boxes, outside
headings, one shared creation plus and an editor for wording, relevant settings
and archival removal. This explicitly replaces the full-page minimum for the
Routine overview only. Existing Page/session motion, source restrictions,
canonical records, Week links, dated evidence and local acceptance remain owners.
Pending shared sources keep their existing no-archive-before-acknowledgement
restriction. Local implementation, focused checks and owning-document updates
are approved. No deployment or backend migration is included.

## Usability Slice 3 single-column Notes approved

Developer approved one full-width Notes column, existing 2/4/6-line excerpt
limits, retained title/time/pin roles and existing adding/open/edit/Back flows.
Scope includes the card's pin-clearance CSS owner, focused tests using the
current launcher and owning-document updates. Implementation remains local.

## Usability Slice 2 outside headings approved

Developer approved moving opened daily-tool and named supporting-page titles
outside the stable App Box. Reuse Today/Explore typography and 24px spacing,
preserve content titles and existing navigation actions, account for the title
in focused geometry and verify affected consumers. Source, focused tests and
owning-document updates are included. Changes remain local and uncommitted.

## Slice 1 dates and keyboard approved

Developer approved the reviewed first usability slice and added the Habits and
Tasks preview keyboard issue to its scope. Shared day-cell sizing and hidden
Feelings scrollbar, immediate Body focus for new Notes, shared nonmodal writing
viewport handling, focused verification and owning-document updates are covered.
Phone keyboard acceptance remains pending. Later slices need their reviewed
implementation proposals.

## 2026-12-28 — Enable hosted Timetable on the production site

The developer explicitly requested enabling Timetable on Vercel, verifying hosted
sync and pushing the changes. Approve the additive timetable migration on CircleOS
Server and an exact-host production switch, retaining owner/session checks and
local-first queues. Use disposable confirmed accounts for hosted verification
and verify cleanup. Newer uncommitted usability work is excluded from this release
by using an isolated checkout of pushed main. No personal evidence migration or
unrelated interface changes are included. Physical-phone acceptance stays open.

## Timetable day agenda and Routine restoration — 2026-12-27

Approved replacement of the earlier mixed Routine/Timetable layout: Today restores its original inline Add task flow, first-five/Show all list and checked-only Done disclosure. A separate compact Timetable card follows Routine. Timetable contains timed tasks only, in a full-width selected-day agenda; no habits, untimed tasks or empty hour grid. One entry wraps naturally; multiple entries starting in one hour expand together. Start is required, end optional, and actions read Add/Save. The complete Today seven-day selector is shared with Timetable, including selected styling and horizontal scrolling with a hidden scrollbar. Its week range opens a month calendar; selecting a date highlights it in that full week, including month/year boundaries. Timetable/Week titles remain outside the shared glass frame. Task rows sit directly on glass. The Timetable editor uses 24px anchors/major gaps, a centred 216px wheel group and an approved 32px number-row exception; other time wheels retain 44px rows. Neighbouring numbers are 16px/400, selected numbers 18px/700. Repeat adds All as the eighth cell below Wed and beside Sat; last-date editing is removed while saved cutoffs are preserved. The close cross and week arrows use brand Orange. The centred plus and shared CreationPanel/TimePicker/completion lifecycle apply. This supersedes the earlier split Add task/Add habit and combined Earlier & done design. Local review remains gated; no deployment or hosted activation is authorized. Verification and limits are in docs/USER_JOURNEY_TESTING.md.

## 2026-12-27 — Consistency gate before approved Timetable corrections

Developer approved the focused Timetable UI/UX proposal and explicitly required
investigating recurring design drift and updating AGENTS.md before implementation.
The verified root causes and coverage gaps are recorded in User Journey Testing.
AGENTS now requires a reviewed contract map, single layout owners, CSS-cascade
tracing and focused rendered/combined-action/handoff evidence before readiness.
Existing Design/Page authority, bounded check selection and release gates remain.

Developer subsequently explicitly requested implementing the approved corrections
under that gate. Local implementation now has measured compiled-CSS editor/date
parity, combined-save and complete draft recovery, selected-week handoffs, usable
repeat/error controls, relevant conflict details and shared labelled dismissal.
Evidence and remaining device/hosted limits are owned by User Journey Testing's
Timetable UI/UX consistency corrections section. No new shared visual token,
hosted migration, activation, commit or deployment is authorized by this work.

## 2026-12-27 — Local Timetable completion approved

Developer explicitly approved shared existing edit paths, deliberate unfinished-occurrence moves (including overdue to today/future), exact-copy conflict review, original-date History integration, focused checks and owning-document updates. Managed items reuse personal-plan actions; accepted earlier records, canonical sources, IDs and Week links remain intact. This scope is local implementation and review. Hosted migration/activation, physical-device acceptance, staging, commit and deployment remain separate.

## 2026-12-26 — Time-above layouts approved without untimed heading

Developer approved the Timetable/Today/Home layout proposal, selecting Time above
and explicitly removing the "Any time" text. Use spacing for untimed rows and
keep optional settings collapsed in the shared editor. Local mounted controls
and compiled-CSS evidence pass; default/hosted behavior stays gated. This grants
no hosted migration, production activation or deployment permission.

## 2026-12-26 — Timetable dated check-off integration approved

Developer approved loading personal plans and routing shared dated check/Undo
actions behind a local review gate. Existing source IDs, Week links, protected
habit sources and historical completion snapshots remain intact. Use the planned
occurrence day rather than automatically today's date, including active overnight
slots. Repeating timetable tasks use dated records even when the legacy source
was one-time. Model/shared-action fixtures pass; mounted app integration remains
unverified. Default and hosted behavior stay unchanged; release remains separate.

## 2026-12-26 — Timetable saving/recovery foundation approved

Developer approved the bounded safe-saving proposal under the larger Timetable
replacement. Reuse account-scope durable transactions and the shared-task route;
store personal plans separately from existing source records. New source creation
and initial plan acceptance are one transaction. Exact acknowledgements retire
pending operations; stale revisions retain both copies. Accepted snapshots remain
dated evidence. Local SQL and isolated-browser checks pass; migration installation,
activation and deployment were not authorized or performed. Product UI, check-off
integration and conflict-review controls remain separate unfinished implementation.

## 2026-12-26 — Reflect production activation approved and released

Developer explicitly approved pushing efbfcd3 to fork/main and enabling
NEXT_PUBLIC_CIRCLE_REFLECT_SYNC=enabled in Vercel Production. Existing signed-in
saved Feelings/Gratitude records now upload automatically; drafts stay local.
Other production settings were preserved. Exact commit is Ready on the live
Ashen alias; deployed route/access checks pass with temporary-account cleanup.
Physical two-phone acceptance remains open. Release records are updated locally
after publishing the approved commit; no additional commit/push is implied.

## 2026-12-26 — Reflect activation candidate preparation approved

Developer approved packaging reviewed Feelings/Gratitude source, tests and
documents; adding production configuration validation; checking the enabled
release build and preparing the two-phone checklist. Approval explicitly includes
a local commit of reviewed changes. No push, live environment setting, deployment
or production activation is authorized until the tested commit/settings receive
final review. debug.log remains unstaged; unrelated work must remain separate.

## 2026-12-26 — Hosted Reflect migration and verification approved

Developer approved installing the additive Reflect migration on CircleOS Server,
two temporary synthetic test accounts with cleanup, hosted access/retry/recovery/
Athena-source checks and scoped test/document fixes. Preview was inactive; it was
not restored or changed. Installed migration is 20261226063924 reflect_account_sync
(repository source 20261226055340). Nineteen real Auth/RPC/browser checks passed;
temporary account and new-table absence verified independently. Live app sync
remains off; no activation, deployment or personal record upload was authorized.

## 2026-12-26 — Feelings and Gratitude account backend approved

Developer approved sync/recovery for both tools, upload of existing signed-in
saved records without removing local copies, and saved-source availability for
Athena. They chose main-note selection for competing Gratitude notes and directed
reuse of Note's existing conflict flow. Preserve both candidates, capture reviewed
copies/revision, reject changed review and retry the same durable choice safely.
Drafts stay private/local. Scope includes backend, app wiring, focused checks and
owning documents. Live generation, deployment and hosted activation were not
requested; implementation remains gated off pending hosted verification.

## 2026-12-26 — Optional Gratitude notes approved

Approved placement follow-up: replace the central reminder with Add a note for
five seconds after a saved tap, then restore it. Opening writing cancels the
timeout. Keep notes above the artwork and below scale controls in all time
views: selected-day saved notes for Month, selected-minute records for Week/Day.
Remove extra note timestamps while retaining recorded attribution and existing
artwork time selection. No selection means no note region. Approval includes
focused checks and owning documents; storage and sync contracts remain.

Developer approved writing after the existing saved tap, optional Add a note,
focused compact writing, recoverable drafts, one read-only saved note per
moment, and Week/Day readback with separate same-minute records. Original
moment attribution stays immutable; annotation time is separate. Approval
includes focused checks and owning records. Existing Feelings work is preserved.
Device-only storage remains; no commit, deployment or cloud activation requested.

## 2026-12-26 — Restore shared Feelings heading and major spacing

Developer requested restoring the shared rules after the agent's audit identified
its 24px question and 16px major-gap overrides. Those compact exceptions had
been written into Design during implementation; that was not independent proof
of explicit approval to depart from the shared rules. Remove the overrides so
the shared 28px/700 heading and 24px major gaps apply. Keep the journal, date-cell
parity, dial size and immediate optional-note focus. Verify actual computed
heading metrics and each major gap at 390/320px, plus the affected journey.
Owning-rule corrections and evidence are included; no deployment is requested.

## 2026-12-26 — Match Today dates and focus optional Feelings writing

After local review, developer explicitly approved matching Today's date-cell
corners, colours, typography and Orange today marker, removing the visible
Note — optional label and focusing writing during the Add a note tap. Keep
the accessible label, 44px scrolling targets and existing persistence. Focus
must not wait for an animation/timer or automatically reopen a recovered draft's
keyboard. Scope includes focused verification and owning records; Today itself,
Gratitude notes, sync and deployment remain outside this follow-up.

## 2026-12-26 — Compact Feelings journal and navigation approved

Developer approved proposal items 1 and 3 and the revised compact day-journal
preview. The chart becomes a weekly day selector plus read-only individual
score/time/note entries, without a repeated date heading or grouped equal scores.
Initial implementation used local 16px major gaps and a 24px question alongside
the 224px maximum dial. The later audit found those overrides were not established
by the general compact-preview approval; they are superseded by the explicit
shared-heading/spacing restoration above.
Gratitude history Back moves into its Page header; established recording and
time-view behavior remain. Developer explicitly chose a horizontally scrollable
seven-day strip with 44px targets for narrow phones. Storage/retry/attribution
contracts remain unchanged. Approval includes focused verification and owning
records. Gratitude notes and Feelings Month/Day views remain separate; no commit
or deployment was requested. The preview's sample entries are fictional.

## 2026-12-21 — Letters writing cleanup approved

Developer approved the reviewed cleanup: full-width fields, quieter 18px bold
optional composer title, three-line empty body, labelled Open on scheduling
beside the sealing action, and a single-row overview invitation. Received title
typography and the existing recovery, confirmation, hidden waiting and delivery
contracts remain. Scope includes focused browser verification and owning records;
no commit or deployment.

## 2026-12-21 — Device-only Letters implementation approved

Developer accepted the interactive letter preview as a baseline, requested
alignment with DESIGN.md and Reflect/app-wide behavior, then chose device-only
storage and explicitly allowed title-only letters. They explicitly approved
the concrete implementation, focused verification and owning-document scope.
The first version enforces one sealed/unopened letter per account on this device;
cross-device enforcement and cloud recovery remain separate. Both title and
body blank disables sealing. Draft recovery/clearing, immutable sealed writing,
hidden waiting state, current-local 06:00 availability, opening before the next
composition, received-letter browsing and persistent notice dismissal remain.
Letters stay outside Athena context. Shared shell, glass, Page/button/navigation
engines are reused. Notice priority preserves errors and progress. No deployment,
staging or commit is authorized. The sealed UI is not a storage protection claim.

## 2026-12-21 — Gratitude tap-and-slide selection approved

After trying the interactive preview, developer approved implementing it in the
app. Tap near a dot and slide horizontally through chronological dates/times;
arrows and Home/End provide keyboard selection. Large drawing/lane controls
replace the chooser. Week/Day records in the same displayed minute share a
visual dot while saved records remain independent. Vertical scrolling and
cancelled gestures restore the previous selection. Month selected date stays
Bone with only its chevron Orange. Preserve the approved trail, equal frame
heights, device-only ledger and shared gesture engine. Approval includes focused
checks and owner documents; no deployment. This supersedes chooser decisions below.

## 2026-12-21 — Compact Gratitude chooser approved

Developer approved reducing chooser width from 180px to 140px, removing vertical
padding, halving side padding to 8px and reducing anchor gap to 4px. They amended
the proposal to retain a 4px gap between rows. Minimum targets stay 44px;
selected Month date text stays Bone with Orange chevrons. This changes local
presentation and positioning only, including focused verification and records.

## 2026-12-21 — Gratitude Month/Week/Day integration approved

After visual trials and clarification, developer approved integrating the final
flowing river Month trail, Week lanes, Day circle, common frame size and crowded
dot chooser. Month selected date text stays Bone; only its chevron is Orange.
Your moments opens Week inside the existing App Box. The chooser floats beside
crowded marks, uses 44px rows and outside/Escape dismissal. Month dates open Day;
Week/Day times select one moment. Existing device-only records, safe retries and
06:00 attribution remain. Approval includes focused tests and owner documents,
not cloud sync or deployment.

## 2026-12-21 — Quieter Feelings chart and composer approved

Developer approved single-letter weekdays, muted in-chart empty text, Today's
range format/icons, Orange arrows at 24px, one selected number beside its dot,
centred Check in and removal of the chart detail list. They also requested
Orange Add a note closer to the primary action and renamed Save check-in to
Save. Notes/time and all saved moments remain stored. No new persistence or
history UI is included. Reuse shared date artwork without changing Today behavior.

## 2026-12-21 — Gratitude device recording and Reflect audit approved

Developer chose device-only saving first, history visuals later, and fixes for
confirmed design mismatches after proposal review, then explicitly approved.
Implement timestamped immutable moments, pending recovery/exact retry, account
separation and existing accepted-wave/pause behavior. Correct Feelings Back
placement, navigation weight, Athena date metadata, Main/Sub spacing and the
note border. No shared engine redesign, cloud recovery or deployment.

## 2026-12-20 — Protocol hierarchy, centered creation and checked-word rule

Developer approved trying the revised Today hierarchy: phase name 28px bold,
group titles 18px bold, terms 18px regular; 40px before the first group, 24px
below its title, no added gap beyond separate 44px rows, 40px between groups and
24px before the footer. Replace empty-state Start a phase wording with a centered
**+** using the existing Today creation target and accessible name. Continue/Open
actions for existing work retain their meaning.

Developer questioned the Orange wording on completion. Investigation found that
Design and the Page standard explicitly prescribed it, and the dated November 11
journey ledger recorded it as requested behavior. That explains its inheritance
through ProtocolBlock; historical records are not evidence of the developer's
current intent. The developer clarified: text must not turn Orange when checked.
That instruction supersedes the old rule for both Today and the full Protocol
tool. Wording stays Bone; only the checkbox indicates completion. Keep earlier
dated evidence as history, not a competing current specification.

The developer also chose the current-day behavior after a manual End: empty
Protocol box with +, retaining ended records on past dates and in History.
Do not re-enable ended-phase checks or delete the records. Completed sealed
final days retain their existing read-only display. [Design](../DESIGN.md#today-protocol-and-title-cues--2026-12-20)
owns the hierarchy; [journey evidence](USER_JOURNEY_TESTING.md#protocol-hierarchy-and-ended-preview--2026-12-20)
owns reproduction and verification.

## 2026-12-20 — Today Protocol preview, title cues and steady Home counter

Developer approved the reviewed Protocol layout and selected-date behavior,
clarified that tappable-title cues belong on Today, and approved fixing Home's
counter flicker. Today has Protocol after Tasks & habits with phase name,
separate term groups and day/seal footer; use 24px before groups, 12px below
their labels, 8px between terms, 24px between groups and before the footer.
Current unsealed active-day check/Undo reuses Protocol saves; all other dates
and sealed days are read only. Full-tool editing/sealing retain their behavior.
Developer then chose a short no-phase message and explicit action: “No Protocol
for this day.” with Start a phase/Continue setup/Open Protocol according to
existing phase state. Never begin or backdate a phase by browsing. Today titles
receive still Bone chevrons; Home headings stay passive. Home's position control
must not fade when navigation is guarded. Home Protocol/new-phase reminders and
Deep Thoughts remain separate plans. [Design](../DESIGN.md#today-protocol-and-title-cues--2026-12-20)
and [journey evidence](USER_JOURNEY_TESTING.md#today-protocol-and-counter-flicker--2026-12-20)
own the rules and actual verification.

## 2026-12-20 — Refine existing Home stacks

Developer approved implementing the discussed Home stack improvements after
the shared checkbox change. Keep Habits, Tasks & Week steps and Goals, their
existing records, eligibility and check/Undo. Add the tappable position control,
cleaner 24px alignment, guarded 320ms overlapping travel and smooth content-height
settling. Preserve shared glass/brand and current Imprint placement. No new
Protocol/Deep Thoughts previews, stack categories, persistence or Quick Add flow.
[Home spec](PERSONAL_IMPRINT_HOME.md#glass-stacks-for-today) owns the contract;
[journey evidence](USER_JOURNEY_TESTING.md#home-stack-refinement--2026-12-20)
owns actual verification and remaining gaps.

## 2026-12-20 — Drawn Orange completion check

After comparing drawn-check, center-fill and outline/check studies, the developer
chose the drawn check with an Orange mark and approved implementation. Replace
shared completion faces with the study's 24px square, 7px corners, Ink face and
Bone rim. Preserve the existing press feel; draw/reverse the SVG mark over
300ms without background fill. Align press shading on the visible face, not
the larger target. Shared read-only previews inherit the visual; native Admin
inputs and Log save marks retain their appearance. Protocol kept-word animation
and evidence rules remain. Home stack motion and new previews are separate work.
See [Design](../DESIGN.md#frame-and-controls) and the
[journey evidence](USER_JOURNEY_TESTING.md#drawn-orange-checkbox--2026-12-20).

## 2026-12-20 — Keep Trash limited to writing

Developer decided recovery is unnecessary for Routine, Protocol, Log and Week,
then approved updating the plans and decision log. Drop their proposed Trash
and Restore work rather than leaving it deferred or awaiting contracts.
Existing writing Trash/Restore remains. Saved non-writing records remain
reviewable in History under their existing visibility/archive rules, and their
current removal/archive behavior stays unchanged. This does not remove draft,
sync, account or device recovery requirements. Documentation only; no runtime,
data, schema or deployment change.

## 2026-12-20 — Global History implementation and consolidated entry

Developer approved the bounded History/Trash implementation and specified
Today's existing tool-shortcut menu as its entry. They requested removal of
individual-page History/Trash interfaces after the global page worked. This
supersedes the earlier implementation hold for this slice.

The local implementation reuses current owner-scoped records, editors, Log
corrections, previous-goal management, Protocol archive and writing recovery.
The global view owns chronological day boxes and combined Find/Type/Sort/date
filters. Design owns compact geometry, 24px gutters, 52px pill/44px targets,
glass menus and Orange selection without checkmarks. Notes' primary collection
and current-day actions remain. No new non-writing Trash, schema, migration,
Reflect implementation, stage/commit or deployment is included.

Focused model/browser evidence and remaining acceptance limits are recorded in
[User Journey Testing](USER_JOURNEY_TESTING.md#global-history-and-trash--2026-12-20).
The older layout-save entry below is dated history, not the current authorization.

## 2026-12-20 — History and Trash layout and browsing direction

Developer approved saving the agreed design in
[the existing plan](UX_IDEAS.md#agreed-layout-and-browsing--2026-12-20): daily
glass boxes, chronological rows, separate Routine/Log, outside titles and an
icon pill, a growing glass filter box, two-column Type menu where it fits,
Orange-only menu selection, combined Find/Type and single-day/date-range browsing.
Design owns exact visual values; dimensions and recovery contracts remain open.
Documentation only: UX Ideas, Work Plan, Current Task and Handoff are included.
Implementation remains on hold. Reflect decisions and existing verification
gaps are preserved. Documentation links and whitespace are checked; no product
tests, builds, code changes or new visual examples belong to this save.

## 2026-12-20 — App-wide typography defaults and retained Note pin colors

Developer approved the existing role table as the default across functional
Circle OS app surfaces: 28px/700 headings, 18px/700 action wording, 18px/400
body, 16px/700 navigation, 16px/400 supporting text and 12px/400 metadata.
Map by purpose and retain explicitly approved context exceptions, including
older Chapter typography, compact Note previews and bottom navigation.
[Design](../DESIGN.md#functional-app-typography) owns the single table and
exceptions; the Page standard follows it without merging geometry contexts.

The developer said Note pins do not need to change to Orange. Preserve existing
per-context pin colors; the opened-header Bone override is an accepted exception
rather than an unresolved recoloring task. This does not recolor Today or
collection pins. The developer also marked Faster entry complete; direct Add
habit on Today remains an unselected idea.

UX Ideas and Work Plan now distinguish completed local fixes, approved defaults
and unselected scope. The old required consistency-command proposal is
superseded by the focused workflow. No product CSS/component or test change is
made in this rule-consolidation task. It does not establish fresh app-wide
rendered compliance. Further demonstrated mismatches need a concrete reviewed
slice. History/Trash and Reflect retain their separate approval boundaries.

Verification is documentation-only: wording/scope and local links/anchors were
reviewed; scoped whitespace checks pass. No product tests, lint, build or fresh
rendered audit belongs to this decision save. The developer subsequently
requested merging the concurrent Reflect continuity and treating this most
recent chat as current. Current Task now follows this typography slice; the
merged Handoff preserves Reflect's decisions, open visuals and approval limits.

## 2026-12-20 — Further Reflect agreements saved

Developer requested saving the further agreements, not implementing Reflect.
Feeling drafts retain the selected dial value and optional note across departure
and reload. Saved values/notes have no edit or deletion action. Gratitude moments
have no Undo or deletion action. New check-ins record the present and return the
history to the current week, even when the person was browsing an older period.

Gratitude's Day view uses a Bone circle with Orange moments, no hour labels/ticks
or repeated explanation/navigation. Selecting a moment reveals only its time;
the date stays above. The seven-clock Week and calendar Month mockups were
rejected. A single circle across scales and a thread are unchosen suggestions.

Letters require a final Seal confirmation. Clear an unfinished title/body to
discard the draft, with no separate Discard action. Sealed/received letters have
no deletion action. Availability follows 06:00 in the person's current local
timezone after travel. Earlier one-letter, hidden-waiting, read-only reading,
notification-dismissal and Athena-private-by-default agreements remain.

[The shared plan](UX_IDEAS.md#agreed-reflect-direction--2026-12-19) distinguishes
these settled product choices from storage/sync enforcement and remaining UI
details. Existing account-level data/deletion contracts are not changed. Looking
back stays deferred. The mockups are fictional visual studies, not runtime
evidence or permission to implement, migrate personal records or deploy.

## 2026-12-20 — Focused testing with explicit risks and a stopping rule

Developer explicitly approved the strengthened testing proposal after a
read-only process review. Name what could break and select the cheapest checks
that demonstrate the affected behavior and states. A focused browser test can
also supply verification. Local changes do not automatically trigger every
tool or viewport; shared changes require coverage of affected consumers and
releases retain broader acceptance. Reuse valid builds, rerun affected checks
after changes and stop when the selected guarantees are demonstrated.

The review found historical three-width tool matrices taking about 25–30
seconds per run, fixture-start delays and passing broad coverage that missed
role-specific defects. These are dated observations, not a fresh benchmark or
a claim that every existing test was audited. Saving/recovery checks also
found a real queued-save defect and remain tied to the risks they protect.

[Workflow](DEVELOPMENT_WORKFLOW.md#choosing-checks) owns selection, focused
commands, build dependencies, failure classification, maintenance and stopping.
AGENTS, Design and the Page standard now agree with that owner, replacing their
blanket visual/interaction matrix requirement. Evidence is recorded once and
linked from continuity documents; use elapsed time, setup failures and missed
defects to assess effectiveness. This approval changes documentation only:
no package scripts, product code, test deletion or harness refactoring.

## 2026-12-20 — Stable Today and Week submit labels

Developer approved removing Saving… from Today capture Add, Today inline Save
and Week task Add/Save changes. Keep the normal action wording while pending;
existing disabling, duplicate-save protection, local acknowledgement and failed
save/retry behavior stay in place. The scope is three components and their
records/checks, not every Saving notice or Admin action. This implements the
approved quiet-work direction for these buttons only. See the
[Today/Week contract](TODAY_WEEK_REDESIGN.md) and the
[verification record](USER_JOURNEY_TESTING.md#stable-today-and-week-submit-labels--2026-12-20).

## 2026-12-20 — Efficiency and removal as design priorities

Developer explicitly approved the wording in the
[design guide](../DESIGN.md#efficiency-and-removal): keep only what matters in
the UI and reduce steps, words and controls. Routine work happens quietly;
avoid Saving…, unnecessary confirmations, extra feedback and repeated
information when the result is clear. Feedback remains when it helps someone
understand a meaningful result, wait through a blocked action or fix a problem.
This approval covers documentation and continuity records only. It does not
implement UI changes or supersede the existing scoped feedback contract.

## 2026-12-20 — Remove inline Add/Done backgrounds

Developer approved removing the leftover Ink boxes behind inline Today Add and
Done. A scoped CSS override makes those submit backgrounds transparent, keeping
centered wording and existing touch targets. No interaction/storage change.
The prior request to skip tests is retained for this small visual follow-up;
the build refreshes localhost and does not establish rendered acceptance.

## 2026-12-20 — Outside taps close inline Today entry

Developer explicitly approved outside-entry taps using the existing close path:
Task/Activity retains unfinished drafts; Note saves its latest words before
closing and stays open on save failure. Add, hour controls and scrolling keep
their existing roles. Implementation is scoped to DayCapture and records.
The developer requested no tests. No browser/model tests were run for this
follow-up; its runtime behavior remains unverified. Build is for refreshing the
previously requested local review server, not a user-journey acceptance claim.

## 2026-12-20 — Inline Today capture and quiet Note autosave

Developer approved the previously proposed inline approach for all three Today
actions, then confirmed task/activity entry stays ready after Add/Enter, Note
saves as the person writes with Done closing it, and closing an unfinished
task/activity keeps its draft. The centered + buttons remain; their panels are
replaced by inline entry. This supersedes the earlier retain-panels decision.
Keep caret-only fields, optional Note title, natural growth, local acceptance,
exact retry, device/account isolation and original Circle-day/Log-slot attribution.
No new schema, cloud protocol, Reflect work or public deployment is authorized.

## 2026-12-19 — Centered plus actions on Today

After reviewing entry focus, the developer approved replacing the three Today
capture labels with + buttons centered horizontally at the bottom of each
existing App Box. Preserve accessible names, 44px targets, current colors,
availability and the existing immediate-focus creation panels. No inline-entry
or autosave redesign was selected. Source, focused tests and records are in
scope. The requested local review server should show the updated build.

## 2026-12-19 — Immediate creation focus and caret-only writing fields

Developer approved the reviewed first entry slice and categorized sequence,
then clarified that all three Today Add actions must allow immediate typing.
Task and Activity focus their main fields; New note focuses Body, leaving Title
optional. Routine creation focuses What will you do? Remove colored field
outlines/rings and Routine creation's animated underline; keep the existing Ink
fill and visible caret. Shared modal opening happens before paint. Existing
drafts, empty input, local acceptance and retries remain unchanged. This scope
includes focused tests and repository records; no deployment is requested.
Remaining categories need their own concrete scope review. Reflect is excluded.

## 2026-12-19 — Neutral visibility controls and shared Note pin motion

Developer approved the combined reviewed source/test/document scope. Password
eyes and Week filter icons/labels use Bone in both states; open/slashed eyes
communicate visibility. Week reuses the password-eye drawing in place of fixed
category symbols. This supersedes December 13's shown-white/hidden-Orange rule.
Orange was used there for a pop of color, not a required state language. Keep
the existing quiet Orange dividers. No blue or light/dark mode is adopted.

Today Note preview, collection cards and opened saved Notes share a small
accepted pin push / unpin lift, using 150ms press and 400ms settling. Save first
without delay, animate only accepted changes and honor reduced motion. Existing
44px targets, rest anchors, account/device pin storage and per-context colors
remain. The opened-header Bone pin override conflicts with the Today brief's
pinned-Orange wording; record it for separate review rather than expanding
this slice. [Design](../DESIGN.md#today-and-week) owns the visual rules;
[journey evidence](USER_JOURNEY_TESTING.md#neutral-visibility-controls-and-note-pin-motion--2026-12-19)
records checks and limits. No commit or deployment was authorized.

## Current decision summary

Reviewed 2026-12-18; Reflect planning updated 2026-12-19. Dated reasons remain
below; newer explicit decisions supersede older trials. UX proposals do not
become decisions by being saved.

| Decision | Current rule and reason | Owning reference |
| --- | --- | --- |
| Product and audience | Support chosen action/reflection without scoring a person's worth. Founder audience assumptions remain hypotheses, not research. | [Product](PRODUCT.md), [audience](AUDIENCE_AND_PURPOSE.md) |
| Delivery | The 10–20 person web test requires accounts, automatic sync of saved personal records, Imprint onboarding and English UI. An earlier rehearsal with one or two people can gather onboarding and daily-use feedback. Paid membership, live Athena, Burmese UI and hosted backup work follow the larger test. Native follows web learning. | [Roadmap](ROADMAP.md) |
| Work cycle | Critical safety/blocked journeys before dependent work; optimize only a named measured problem, then reverify. Broad optimization is not a blanket prerequisite. | [Workflow](DEVELOPMENT_WORKFLOW.md) |
| Document authority | Repository-owned documents replace unavailable external product notes. Runtime external files still require deliberate migration. | [AGENTS](../AGENTS.md), [architecture](PRODUCTION_ARCHITECTURE.md) |
| Manual review | Developer reviews the behavior, exact scope and checks before edits; approval covers that scope. Neither agent approves the other. | [AGENTS](../AGENTS.md) |
| Onboarding | Invited accounts complete Imprint once, with saved-question resume. The pilot uses the existing invitation flow. Public signup is a separate target. | [Onboarding](ONBOARDING_SPEC.md) |
| Day One under Imprint | Imprint retires Day One entry, resume and Chapter History links. Published versions remain immutable. Removal of these links does not authorize deletion of records. | [Rollout decision](#2026-11-29---creating-your-imprint-is-the-only-onboarding) |
| Identity | Name/nickname is enough; no required public real name or second alias field in the target. Current auth alias remains distinct from personal evidence. | [Product](PRODUCT.md#privacy-and-identity) |
| Home | Signed-in Personal Imprint uses strand artwork and six areas of saved activity. The artwork reflects use without scoring a person's worth. | [Home brief](PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23) |
| Reflect | Outside titles remain. Feelings uses a compact day journal with separate score/time/note entries, a scrollable 44px weekly date strip and Quiet orbit check-in. Gratitude retains device-only recording, Month river/Week lanes/Day circle and tap-and-slide; its history Back is in the header. Letters remains device-only. Optional Gratitude notes now have a device-only implementation and focused evidence; phone review remains open. Cloud recovery, cross-device Letters, explicit sharing, Feeling Month/Day and further Athena entry remain separate. | [Reflect agreements](UX_IDEAS.md#agreed-reflect-direction--2026-12-19) |
| Tool family | Six opened tools/supporting views use Routine's shared visual/motion engines, 24px anchors, full-page floor and natural growth. Reason: measurable consistency and reusable behavior. | [Design](../DESIGN.md#shared-tool-contract---2026-11-11), [Page standard](../app/os/APP_SESSION_STANDARD.md) |
| Checkboxes | Home, Today, Routine, Week and Protocol share the 24px Ink square, Bone rim and drawn Orange check approved December 20. Preserve press feel and 44px targets; sinking shade stays on the face. Read-only previews inherit the face. Native Admin and Log save marks retain their appearance. Protocol words stay Bone after checking; the later December 20 clarification supersedes word fill. | [Design](../DESIGN.md#frame-and-controls) |
| Completion timing | Shared immediate 300ms response; retire Week's checkbox-first and three-second waits. Structural change is 600ms; typing immediate. | [Page standard](../app/os/APP_SESSION_STANDARD.md#shared-tool-interaction-contract---2026-11-11) |
| Entry/navigation | Four-root navigation. Normal entry through `/os` opens Home. Older tool links remain usable. Where Imprint onboarding is enabled, completion opens Home and replaces Day One entry. Opened tools stay selected. | [Page standard](../app/os/APP_SESSION_STANDARD.md#navigation-and-entry) |
| Content pause | Note Line entry hidden and automatic writing Sparks paused; retain content, versions and progress. Reason: developer's explicit temporary pause while designs are reviewed. | [Product](PRODUCT.md#current-daily-tools) |
| Writing | Multiple titled Notes, silent autosave/recovery; Deep Thoughts Send/correction/Next question. No ordinary Thoughts composer, Versions/Undo or Discard draft UI on account writing. | [Product](PRODUCT.md#current-daily-tools), [record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md) |
| History/corrections | Preserve prior wording/dates. Week reviews remain read only; past Habit corrections/shared day view deferred. Trash has no expiry and stays out of Athena. | [Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md) |
| Deleted questions | Keep minimal question/app-use metadata after Deep Thought deletion without answer/version/draft bodies. Reason: deletion must not reset answered questions/first use. | [Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#trash-permanent-deletion-and-retention) |
| Protocol | Separate editing, next-day agreement changes, immutable old terms/seals and read-only past phases. Five durations: 1/3/7/14/21 days. | [Page standard](../app/os/APP_SESSION_STANDARD.md#routine-and-protocol) |
| Week | Seven-day task planner; Routine owns repetition and Today completion. Previous goals retains legacy linked-step management and history. Sunday review outcomes remain deliberate. | [Product](PRODUCT.md#current-daily-tools) |
| Wanted life | Character is authoritative; Routine identity then Mission are labelled fallbacks. Vision/Character/Mission/Tuesday/Six months and finite Dreamline stay distinct. | [Product](PRODUCT.md#wanted-life-records) |
| Give versus ask | Lines are unrationed and have no run/version/cooldown/completion; Chapters that ask remain rationed. Check supply before proposing a budget increase. | [Page standard](../app/os/APP_SESSION_STANDARD.md#writing-and-lines) |
| Immutable content | Published chapter id@version and authored reading editions never change. New prose means a new version/edition; derived observations are not authored publication. | [Page standard](../app/os/APP_SESSION_STANDARD.md#reflect-declarations-and-editions) |
| Local-first | Keep local evidence until exact acknowledgement; explicit empty/deleted revisions prevent stale restoration. Device clocks never choose conflict winners. | [Writing sync](ACCOUNT_WRITING_SYNC.md), [record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md) |
| Day/time | Local Circle day starts 06:00. Writing retains its starting day; old records retain attribution through travel. Quota reset in Myanmar time is separate. | [Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#time-backdating-and-travel) |
| Athena requests | Readings remain requested, dated and immutable. Continuous conversation and curated previews are planned extensions; sending a conversational reply changes today's answer-only behavior only after runtime review. Opening alone creates no reply or usage. | [Product](PRODUCT.md#athena) |
| Athena evidence | Relevant same-owner history with sources/corrections; no drafts/Trash/deleted/login/payment context, model calls on ordinary save or background profiling. Default useful conversational memory is planned; runtime authorization remains open. No administrator credentials for a model. | [Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#athena-evidence-and-user-controls) |
| Paid boundary | Core/history/sync stay free; received readings remain readable after expiry. Earlier paid-generation target is under review for conversation/preview access; free AI access is undecided pending cost/quality work. | [Product](PRODUCT.md#membership) |
| Membership time | Manual 30/90/180/365-day grants, active renewals from expiry, expired renewals from grant, local expiry display. Myanmar daily carry clears at membership monthly reset; failed requests use no allowance. | [Product](PRODUCT.md#membership) |
| Language | Simple English UI and Burmese/English input in the invited test; Burmese UI follows. Planned Athena language control sets the first response, later replies follow the person's language, including Myanglish; exact mixing/script behavior and Burmese examples need review. | [Foundation](ATHENA_FOUNDATION.md#language-direction) |
| Privacy/operations | Verified email/reset, manual lost-email recovery; Singapore target; admin read-only writing, admin-only writing-bearing logs, manual account deletion, deleted backups at most 30 days, no beta user export. Actual procedures/provider disclosures need evidence. | [Product](PRODUCT.md#privacy-and-identity) |
| Deployment | Explicit developer request only; no release authority from a plan or another agent's review. | [AGENTS](../AGENTS.md) |

## Dated decisions and reasons

## Remaining UI consistency fixes — 2026-12-19

Developer explicitly approved the reviewed four-part correction: 44px inline
Save/Close targets; matching Today action/cue reading and editing metrics;
shared Notes/writing and Log/Week history heading metrics; and readable,
wrapping 16px Home validation. Changes are scoped to the three owning CSS
files, rendered browser checks and repository records. Preserve draft/save/
retry behavior, current outside titles, chapter/Reflect typography and existing
personal records. No commit or deployment is authorized.

## Today outside headings and shortcut dots — 2026-12-19

After a read-only consistency audit, the developer selected only Today's Tasks
& habits, Note and Log section headings for outside placement and approved the
reviewed title, browser-check and documentation scope. They also explicitly
approved matching the shortcut icon to the top menu's three circular dots.
Headings remain tappable, use the existing 28px/700 role and align with the
outside box edge, 24px above the box. Keep the 24px group gap, glass material,
content titles, selected-day navigation and full-tool geometry. The shortcut
uses the same ellipsis glyph/type metrics with its existing Orange color and
60px target. Other measured audit issues remain open and unimplemented.
No new data behavior, Reflect redesign, commit or deployment is authorized.
[Design](../DESIGN.md#today-and-week) owns the visual rule;
[journey evidence](USER_JOURNEY_TESTING.md#uiux-consistency-audit-and-today-outside-headings--2026-12-19)
records the bounded audit and checks.

## Reflect planning save — 2026-12-19

The developer requested saving the agreed December 18–19 discussion. Reflect's
main value is seeing patterns and changes over time with little extra input;
Today receives daily records, Explore supplies authored material and Athena
offers perspective/conversation. Athena stays first with the strongest action.

Feelings opens on its chart and has a second dial Page, several timestamped
check-ins per day, an optional note and deliberate Save. Saved values/notes are
read-only. Gratitude opens on Tap when you're grateful, with a wave contained in
the App Box and a quiet pause that ignores extra taps without restarting. No
third-tap question is chosen. Its second Page starts history on Week, with direct
Month/Week/Day navigation; moments are individual records, not another layer.
Archive existing declarations from the future main UI while preserving records.

Looking back and future-self letters are agreed use cases; their detailed rules,
along with feeling drafts/deletion, gratitude recovery and record/sync contracts,
remain open in [the plan](UX_IDEAS.md#agreed-reflect-direction--2026-12-19).
Later on December 19, the developer deferred Looking back and moved the
discussion to letters. The aim is personal recognition/nostalgia from existing
records, not an exhaustive past feed. A required Remember this curation gesture
was rejected as forced. Rediscovery plus comparison remains a useful direction,
but record selection and feature scope are unresolved; no algorithm was chosen.
The developer then agreed the [letter experience](UX_IDEAS.md#letters-through-time)
and requested saving it: in-Reflect delivery only; optional title/body and a
tappable date defaulting to tomorrow with shortcuts/custom choice; recoverable
drafts; deliberate Seal; one sealed letter at a time, unavailable for opening,
editing or deletion while waiting. Hide its waiting title/date/envelope so it can
be forgotten. Deliver at 06:00 on the chosen date. A cross-app top notice stays
until Open or an upward swipe; dismissal remains dismissed for that letter,
while errors stay persistent and unread letters remain in Reflect. The next
letter unlocks only after opening. Received letters stay read-only with no reply;
Athena has no default access, and delivered letters require explicit sharing.
Validation, timezone/travel, draft disposal, delivered deletion, notification
arbitration and durable/offline/multi-device/privacy contracts remain open.
Generated mockups contain fictional data and establish no runtime evidence.
This save changes no application, personal record, service or deployment and
does not approve implementation. Current Design/Page/onboarding contracts stay
in force until a reviewed implementation reconciles the planned changes.

## Athena skill skeleton and reviewed improvement — 2026-12-14

Developer approved the documentation/skeleton implementation plan. Use two
provider-independent packages, [Athena core](athena/skills/athena-core/SKILL.md) and
[Burmese communication](athena/skills/athena-burmese/SKILL.md), with focused task
references and always-present essential core boundaries. Future application
loading must be implemented explicitly; these are not installed coding-agent
skills. No product runtime, schema, provider or deployment changes are included.

Confirmed English first greeting: "Hey {chosen name}, I'm Athena. Good to meet
you. What's on your mind?" One default, without an onboarding-category opener.
Follow the person's lead; do not turn understanding into an interview or therapy.
Personalization and humor grow through real exchanges. Start without deliberate
jokes, sarcasm or teasing. The preview offers one useful grounded thought that
stands without a reply; sparse first-use context gets an invitation, not a forced
insight. Exact preview invitation and Burmese copy remain open.

Personal learning stays account-specific. Shared improvement uses synthetic tests,
developer testing and exchanges users explicitly choose to share, through a
reviewed change/evaluate/version/rollback process. This revises the earlier blanket
no-conversation-review preference only for separate opt-in quality review;
analytics stays content-free. No bulk retrieval, automatic shared skill rewriting,
private transcripts in repository fixtures or vendor-training permission follows.
Review collection/access/audit/retention/withdrawal/deletion need implementation
review before activation. See [Improvement](athena/IMPROVEMENT.md).

Conversation, default useful memory, curated previews and Burmese/Myanglish are
planned extensions of older request-only/simple-English targets, reconciled in
Product, Architecture and the record contract. Runtime authorization remains open;
ordinary saves trigger no model calls or background profiling. Free access stays
undecided pending cost and quality work; provider selection can wait. The
[evaluation set](athena/EVALUATION.md) contains synthetic manual cases only; model
runs are not performed and language examples need developer authorship/review.

## Smaller Week menu and rendered blur — 2026-12-14

Developer-approved refinement: Week menu labels are 16px/700, the popup is 180px wide with 16px side/8px vertical padding, and the white return action reads This week (accessible name Return to this week). All rows retain 44px targets. Existing filter-state colors and grouping remain. The shared glass popup uses the native auto-popover top layer, positioned from the Week frame at the existing right/top anchors with scroll/resize updates and viewport limits. This lets the material blur Week content behind it rather than sampling only the enclosing swipe frame's backdrop. Escape returns focus to the menu trigger; outside dismissal updates the controlled menu state. Reduced-transparency/forced-color fallbacks remain. No record or sync changes.

## Compact Week menu and inline Today return — 2026-12-14

Developer-approved refinement: Week's menu is 200px wide with 16px horizontal/8px vertical padding and the shared App Box glass window wash, border, radius, shadow and blur. Existing History/return/filter grouping and 44px targets remain. Today and Week date ranges use 16px/700. Today's calendar-dot Return to today is in the same navigation row beside the range, shown only outside the current week. The middle group can wrap its date range on narrow screens; the icon retains a 44px target and outer arrow tips retain 24px app-shell anchors. No separate return row remains. Return selects the actual Circle day, and the range still opens Week. No evidence, persistence or tool-geometry change.

## Today preview typography and visible edges — 2026-12-14

Developer-approved visual correction: Today Note preview titles use Geist 28px/700 with 18px/400 body. Log activity words and six shortcut labels use Bone. Shortcut labels are 16px/700 in contiguous 44px rows with zero vertical row padding and 8px outer vertical padding. Today checkbox rims and the pin's painted stroke end 24px inside the App Box border; the full 44px hit targets remain. Checkbox artwork aligns to the right of its hit area. The pin accounts for its SVG's unused viewBox space including half the stroke. These overrides are scoped to Today; other tools, pin states and data behavior remain.

## 2026-12-14 — Today save and recovery corrections

Developer approved four fixes after a read-only audit reproduced intermittent task/habit Saving freezes, false failure after draft cleanup, lost keyboard focus and unnecessary unchanged writes. Today registers local acknowledgement before the replayable updater and uses one prepared revision timestamp. Accepted item writes remain successful if recovery cleanup fails; reopening recognizes already-applied proposals. Unchanged edits produce no item revision. Save/Close/Escape return focus to the tapped action/cue. No visual redesign, sync activation or deployment.

## 2026-12-14 — Efficient Today and inline edits

Developer explicitly approved the revised six-part proposal, including tap-to-edit with keyboard focus, adaptive action/cue rows, no repeated type captions, counted Done/Undo, direct section headings and Home-style ellipsis navigation. Existing quick capture remains direct. Log drops blank surrounding hours in favor of current hour/recent records. Save is explicit; Close retains proposals. Past/completed wording is historical; undo a current completion before editing. Existing identity, schedules, records and Circle-day rules remain. Local implementation/tests/owning-document updates only; no staging, commit or deployment.

## 2026-12-13 — Week date target, menu grouping and restored day navigation

Developer approved the full weekday/date target using the existing native picker, white History/Show all, a navigation/filter divider, and indented tightly grouped filter rows. The developer also explicitly restored tapping a day to open that day in Today; +N more retains preview expansion. Both date text regions and keyboard activation request showPicker; an unsupported/rejected call reveals the editable native date field. No external calendar integration or record/protocol change.

## 2026-12-13 — Week shared task panels and measured alignment

Developer approved bottom Add task, shared CreationPanel for creation and editing, combined wording/day acceptance, menu/header alignment fixes, tighter task spacing and +N more beneath task previews. Main header retains Back/ellipsis; date range/arrows occupy row two. History and Return to this week move into the menu. Existing IDs, goal links, completion history and local-first queues remain intact. No staging, commit, deployment or schema migration.

## 2026-12-13 — Compact Week planning and visibility

Developer approved the detailed single Add task session and ellipsis visibility menu. Checked DESIGN.md and auth CSS: password eye is white shown and Orange hidden; Week uses the same rule. Four independent labelled options filter item kind and completion; Show all resets them. Compact day labels, baseline alignment, no repeated captions/empty labels, and day expansion replace navigation to Today. Per-day drafts and existing records remain intact. Local implementation, focused checks and owning-document updates only.

## 2026-12-13 — Week planning and retiring main Goal management

Developer approved the concrete proposal and local implementation/tests/documentation. Week becomes a seven-day editable task outline, with individual local saves and per-day recovery. Goal creation and main Goal controls are retired; History → Previous goals preserves old management and linked tasks. Main daily-record and duplicate date controls are removed. Independent Week entry uses the current calendar week; explicit next-week navigation replaces the UI’s Sunday-evening rollover. Legacy review/Protocol contracts remain intact. No commit or deployment authorized.

## 2026-12-13 — Today glass, Note titles and pin correction

Developer approved Log Close-X correction and shared ×/hour row, 16px gap to Activity matching Task, 16px bold preview hours and removal of Now. Filled-close glitch was reproduced as continued height growth during downward departure (about 112px in the baseline). Shared CreationPanel now cancels growth and freezes the visible height before departure, guards resize/viewport work while closing and reads the latest close callback without restarting motion. Drafts remain intact.

Latest developer-approved revision: Ink quick fields and compact right-anchored Ink time popup replace Charcoal fields/glass picker. Hour and AM/PM selected values are Orange, Done aligns right, title/action rows share text baselines. Investigate/fix Log stuck on Saving; synthetic Strict Mode reproduction confirms accepted data with an unsettled modal. Slot-content matching replaces day-object identity for Log acknowledgements; no timeout or premature success bypasses local acceptance.

Approved later refinement: quick fields use Charcoal backgrounds and shared measured App Box growth timing; Add activity remains below Log rows, including occupied current hours. Existing-slot saves append a moment and preserve main activity. Picker uses separate shared glass, compact two-column Hour/AM-PM wheels, only selected Hour Orange, selected period bold Bone and no duplicate time heading while open. No shared wheel redesign or backend field change.

Approved capture/card follow-up: optional Note Title plus required Body; automatic drafts; no captions, Cancel, Keep draft, Use current hour or resize grip. Close/Save remain. Log uses a small hour control/shared Hour/AM-PM wheels, retaining the selected Circle-day slot across rollover; occupied slots stay protected. Restore content-sized Notes cards and scope pin styles to pins. Preview dates are Bone. No backend/minute-level Log format change.

Later approved Today refinement: remove Today/selected-date headings and Week →; the range itself opens Week without added press animation. Use 28px/700 box titles, 16px/700 section navigation and 16px/400 range. Arrow tips align 24px inside screen edges, retaining 44px targets. Other-week navigation exposes an icon-only calendar-dot Return to today; within this week the marked current date suffices. Fix direct preview Note entry so its editor remains visible, preserving writing and normal Back navigation.

The developer approved restoring Today’s shared Notes glass appearance, Bone Note titles including “Untitled” in the collection/opened view, and a clean outline pushpin centered in a 44px target. The correction adds the shared window wash and prefixed blur to Today; pins retain Bone/Orange states and existing device-local storage. No title generation, record migration, navigation replacement or publication is included.

## 2026-12-12 — Approved seven Today localhost follow-ups

The developer approved the concrete code/test/document proposal for the seven requests in UX_IDEAS: rendered Notes material, retained completion animation, white header actions/note wording, shared Routine-style creation panels, direct pin toggles and removal of Today’s bottom labeled tool links. Close/Escape keep quick drafts. Device-local account-separated pins, explicit destinations, local acceptance, retry and existing record identities remain. No replacement navigation, backend change, publication or deployment is authorized.

## 2026-12-12 — Interactive Today and Week planning

The developer approved the [Today/Week design](TODAY_WEEK_REDESIGN.md): selected-day rail, compact actionable task/Note/Log sections, quick capture, explicit past/future note attribution, device-local account-separated pins, and a seven-day Week overview with expandable existing Goals. Pins require no backend field or sync. Existing record IDs, goal links, reviews and full-tool histories remain intact. Newest-created note ordering is an implementation default. This replaces the older Today carousel composition. Publication is separate.

## 2026-12-12 - Balanced birthday wheels and full selected years

The developer reported uneven birthday spacing and clipped Orange/Bold years,
including 2026. The current 144px picker gave each column about 45px; 2026
measured 47.28px and overflowed. Birthday now uses equal 64px columns with 12px
gaps in a centered 216px responsive group, plus tabular numerals. This replaces
the older wider-Year-only direction. The selected 18px/700 type, date order,
validation, private date storage and time-picker layout are unchanged.

## 2026-12-12 - Experience decision and consistent Reflect detail glass

The developer corrected the onboarding status step: selecting an answer to
Are you still doing it? must keep the page open for Add another experience or
Continue. Both actions require a status and save it before moving. Other
single-choice pages retain their approved automatic advance.

The developer reported What I’m learning looking doubly blurred and different
from other App Boxes. Local inspection found one blur owner, a separate
full-height container, and an actual compositing mismatch: Vision's retained
arrival layer prevented visible backdrop blur. Learning now uses the shared
compact Reflect session, and both overview and opened sessions release the
settled route compositor. No new glass tokens or discovery features are added.
Local compiled-CSS evidence is in the journey record; phone appearance still
needs developer review.

## 2026-12-12 - Manual review UI follow-up

The developer approved the concrete account/control/navigation/Home scope after
clarifying that brand Ink replaces glass on buttons, with the shared size,
type, animation and supported haptics. This supersedes the December 8 primary
glass finish and the Orange-shadow part of the existing frame material.
Account pages use 24px phone gutters while keeping the centered desktop maximum.
Sign-in gains the animated eye; password setup shares one visibility state.
Non-action notices expire after four seconds; actions and active progress remain.
Single-choice onboarding saves then advances, keeping Continue for multiple
choices and custom/written answers. The later correction above keeps the status
question open for an explicit Add another experience or Continue decision.
Published Chapter content and endings remain unchanged.

Remove Orange shadows throughout Circle OS. Remove white edge reflections from
the logo/menu surfaces and bottom navigation. Join Explore to one outer bar,
retaining the rounded Reflect end as its internal divider and existing tab
positions. Move Today's date/greeting to Home in place of the Imprint title,
with a 4px internal gap. Preserve the current 06:00 day and save contracts.

The developer reports the manual checklist passed on a phone and laptop at
the live Ashen Home URL. Build/device/browser/installed-app details are not
recorded; this does not establish two-physical-phone acceptance. Offline Note
flicker, sync delays, the 100-second creation-to-Home wait and visible blur
differences remain reports to investigate. Week, Today, dial and Imprint
redesigns, Reflect feeling/gratitude shortcuts and an additional brand color
are planning items, not approved replacement designs.

## 2026-12-09 - Production sync activation candidate

The developer approved production sync gates, focused tests and owning records,
then explicitly directed installing Week goal completion on CircleOS Server.
Preview was left unchanged. The local candidate uses an explicit production
opt-in and exact Ashen host, main build and production Supabase/auth checks.
Production environment settings and deployment require final candidate review.
Older Protocol history import remains local-only. No visual change or personal
legacy migration is included. [Architecture](PRODUCTION_ARCHITECTURE.md#production-sync-activation-candidate---2026-12-09).

## 2026-12-09 - Shared page spacing trial

The developer approved trying 24px from the logo bar to the first item and
24px between major page items. This includes Home's title/artwork, Today,
Reflect, Explore, opened tools and onboarding. The Home artwork follows the
title's measured bottom. Its completed progress bar occupies no space.
Reflect detail treats Back as its first item and the App Box as the next.
The six tools retain their internal 24px anchor. The larger outer gap reduces
their resting height from 670px to 660px at an 844px viewport. This replaces
the earlier mixed outer and major-section gaps.

## 2026-12-09 - Remove app outlines

The developer approved removing Orange and Bone outlines throughout Circle OS,
including keyboard focus indicators. A shared rule suppresses outlines on app
elements and their pseudo-elements. This replaces the retained focus-outline
styling in earlier control decisions. Focus movement continues for navigation
and announcements.

## 2026-12-09 - Solid Ink app background

The developer approved removing the Ether panorama from Circle OS and the
glass panel behind the completed Home Imprint. The app uses the brand's solid
Ink background. The artwork keeps its existing size and position on Home and
its edge positions on Today and Reflect. This replaces the December 1 panorama
and Imprint panel decision. [Design guide](../DESIGN.md#navigation-and-materials).

## 2026-12-08 - Shared primary button finish

The developer approved the Routine creation buttons as the visual reference
for primary actions across Circle OS. The shared finish uses the App Box wash,
soft Bone rim and neutral shadow. [Design guide](../DESIGN.md#frame-and-controls).

## 2026-12-08 - Home glass stacks and Quick Add

The developer chose three glass stacks scoped to today for Habits, Tasks &
Week steps, and Goals. Each stack scrolls to the next item with a fade and
snap. A checkbox on the right of the visible bar completes the item on Home.
Goals appear if created today or if they have a step dated today. The Home
**+** matches Explore's circular glass and opens a keyboard composer with a
separate Orange upward arrow.
The arrow expands the destination list upward. Choosing a destination
saves the text.
[Home design](PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08) ·
[Other UX ideas](UX_IDEAS.md).

## 2026-12-08 - Athena and Vision detail styling

The developer approved the shared App Box for the opened Athena and Vision
views. Athena's Reading is the cover heading and Still learning is the empty
copy. Vision, Mission Statement and Typical Tuesday each have their own
heading. The declaration actions use the App Box surface and rim.
[Design](../DESIGN.md) · [Page standard](../app/os/APP_SESSION_STANDARD.md#reflect-declarations-and-editions).

## 2026-12-12 - One name question in production Imprint onboarding

The developer approved extending the single-name Preview behavior to production.
After password setup, a verified account enters Imprint onboarding without a
separate alias form. The first name answer saves a missing account alias before
advancing. Blank names cannot continue; failed saves retain the typed name for
retry. Existing aliases and saved setup positions retain their current behavior.
This approval covers local implementation, focused checks and documentation;
commit, push and deployment remain separate. Preview-only default invite
credential handling is unchanged.

## 2026-12-06 - One name question in Imprint Preview

The developer approved opening onboarding after a verified account saves its
password. The first question records the person's chosen name and fills in a
missing account alias. A failed save leaves the name visible for retry. Existing
accounts reuse their alias and resume saved setup. This decision applies to
the protected Imprint Preview.

## 2026-11-30 - Birthday, daily tools and shared UI

The developer approved the wider birthday Year wheel, aligned and tighter Log
rows, the Log and Week Back arrows, the fading Week date rail and Bone record
times. New Week goals open their steps. At rollover, adding a goal from the
Sunday tab selects Monday of the planned week.

The developer confirmed that a checked Habit shows the person's **Who this
makes you** words in the Routine row when provided. Today shows the saved
action for completed Habits when available and **All done for today** when
at least one due item was checked off and no due items remain. Explore shows
its rows while loading and offers retry on failure. The shared header uses
an 8px logo gap and 24px mobile gutters.
[Local verification](USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30).

## 2026-11-29 - Friends-and-family test scope

The invited test uses accounts, safe sync, Imprint onboarding and a simple
English UI. Burmese and English writing are supported. Paid membership, live
Athena, Burmese UI translation and the Supabase upgrade for hosted backups
follow the test. Manual deletion, account recovery, owner isolation and
stale-device suppression still require evidence for the invited test.
[Roadmap](ROADMAP.md).


## 2026-12-01 - Reflect glass and panel removals

The developer approved removing the suggestion box, completed Chapter History,
and Resume Day One from Reflect while retaining saved chapter runs. The two
panels use the same glass as Today, including the blur and edge highlights.
[Reflect design](../DESIGN.md) · [Checks](USER_JOURNEY_TESTING.md#reflect-glass-and-panel-removals--2026-12-01).

## 2026-12-01 - Imprint on plain Ink

The developer approved retiring the development museum gallery and giving Home
the full shared Imprint area on plain Ink. On a phone, the floor reflections,
plinth rim and wave competed with the strand silhouette. The archive preserves
the artwork and preview implementation for later reference.
[Gallery archive](archive/2026-12-01-museum-gallery/README.md).

## 2026-11-29 - Shared Home artwork and past-experience color

The developer approved keeping the generated Imprint in the app shell
background across Home, Today and Reflect, with the alias heading and whole
artwork visible on Home. Each substantive past experience adds to an initial
multi-strand Orange patch. Chapter finishes extend that same area.
[Home rules](PERSONAL_IMPRINT_HOME.md#shared-pilot-background-and-starting-color--2026-11-29).

## 2026-12-03 - Friends-and-family test scope

The 10–20 person test requires accounts, automatic sync of saved personal
records, Imprint onboarding and a simple English UI. The developer confirmed
that restoring a person's Imprint on a second phone must also restore the
saved records and history behind it. Drafts stay on the device where they were
written. Offline saves stay there until the account confirms them. A rehearsal
with one or two people can happen sooner to gather feedback on onboarding and
daily use.

Verify Notes and Deep Thoughts first, then Chapter and Log, then Routine and
Week together, then Protocol. Finish with a whole-account check on a second
phone. Manual deletion, account recovery, owner isolation and safe handling
of stale device copies remain required for the larger test.

Burmese and English writing remain supported. Paid membership, live Athena,
Burmese UI translation and the Supabase upgrade and hosted backup work follow
the larger test. The planned hosted backup work retains restore safeguards,
the 24-hour maximum loss window for synced edits and the 30-day deleted-backup
limit. [Roadmap](ROADMAP.md#release-gates) · [Work plan](WORK_PLAN.md#friends-and-family-sync-scope)

## 2026-11-29 - One habit action and an open Imprint reveal

Create habit saves the unchecked habit and opens the feeling question on
success. The Creating your Imprint… heading and artwork sit on the app
background through the handoff to Home. Status messages remain available
to screen readers, and Try again is available if preparation or saving fails.

## 2026-11-29 - Confirm the account save before the first Home

The developer approved waiting on Creating your Imprint… until Supabase
acknowledges the exact completed setup and the artwork is ready. Answers stay
on the phone while it reconnects. The reveal then opens Home automatically.
Returning Home can use the cached artwork offline.
[Signed-in pilot](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot).

## 2026-11-29 - Creating your Imprint is the only onboarding

Every account completes Imprint onboarding once. Day One status has no role
in pilot entry or Protocol access. The pilot hides the old launch, resume and
Chapter History entries. Completion opens Home as `{alias}’s imprint`.
[Pilot steps](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot).

## 2026-11-28 - Automatic handoff to the alias's Imprint

The developer approved using the account's existing alias and opening
signed-in Home automatically after the Imprint animation finishes. The
finished heading is `{alias}’s imprint`, for example **Maya’s imprint**.
The artwork stays in place as Home opens. Saving feeling is the final
deliberate action in replacement onboarding.
[Approved implementation steps](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot).

## 2026-11-28 - Home Sori is the visual reference for generated Imprints

The developer chose the approved Home Sori artwork as the reference for fold
shadows, upper-left lighting and the way Bone and Orange share the strands.
They approved a standalone study using the same Sori form, lighting sampled
from its accepted render and the Home progress renderer for finished samples.
Each generated family keeps its own shape. Applying this treatment to forms
from the current onboarding inputs remains a proposed comparison.
[Visual reference](PERSONAL_IMPRINT_HOME.md#sori-reference-for-generated-imprints---2026-11-28) ·
[Phone checks](USER_JOURNEY_TESTING.md#sori-reference-phone-reveal---2026-11-28).

## 2026-11-28 - Confirm directly on Your Habit page

The developer approved removing the separate Your daily habit screen. Your
Habit page shows a bold Habits label and holds the Create habit action. In the
localhost preview, successful confirmation shows Habit created on the same
page. [Onboarding specification](ONBOARDING_SPEC.md#localhost-preview).

## 2026-11-28 - Habit setup preview

The developer approved the localhost habit setup from Your usual day through
the unchecked Habit preview. Custom habit wording and custom cues use inline
fields. Progress holds during setup and advances on the preview. Create habit
stores one confirmation in the synthetic draft. Back allows edits and
reconfirmation updates that single entry.
[Onboarding specification](ONBOARDING_SPEC.md#localhost-preview).

## 2026-11-28 - Wanted Change and usual times preview

The developer approved a multi-choice Wanted Change question with three
conditional text follow-ups. One concrete choice becomes the focus. Several
choices prompt for one focus. I’m not sure yet clears the other choices and
goes to wake-up time. The progress bar holds through the conditional questions.
Wake-up and bedtime each use the shared wheels. In the read-only Log excerpt,
the developer approved showing Wake up and Bedtime on their own, with hour
labels on the left. The rows follow Circle-day order, and the draft keeps the
exact selected times.
[Onboarding specification](ONBOARDING_SPEC.md#localhost-preview).

## 2026-11-28 - Past-experience preview

The developer approved a description and a status question for each experience.
Add another experience saves the current entry and opens the next picker.
Continue saves the entry and opens the Wanted Change heading. Nothing comes to
mind yet goes directly to that heading. The progress bar holds within the past-
experience section. The new pages use the first four screens' glass frame,
type, spacing, controls and Page motion.
[Onboarding specification](ONBOARDING_SPEC.md#localhost-preview).

## 2026-11-28 - Onboarding preview controls and App Box shadows

The developer approved the four-screen localhost preview with a thin Orange
progress bar above the stable glass frame. The name underline fills from the
center, compact birthday wheels start on 1 Jan 2026 and require interaction,
and choice labels, typed names and centered birthday values use Geist Bold.
Selected choices stay pressed with Orange text. The Back arrow aligns with
the 24px heading inset. A private browser session starts fresh. Action press
and release timings of 220 ms and 450 ms are for trial in the preview.
The past-experience progress rule is recorded above.
[Onboarding specification](ONBOARDING_SPEC.md#localhost-preview).

The developer approved neutral button shadows across Circle OS App Boxes.
The Orange shadow belongs to the outer frame. Focus indicators, selection
colors and press feedback retain their roles. [Design guide](../DESIGN.md).

## 2026-11-28 - Replacement onboarding entry and habit creation

The developer confirmed that every account, including both existing accounts,
completes replacement onboarding once. An interrupted run resumes at its saved
question. When Personal Imprint generation is connected, both existing users
will have their completed answers available for their own starting form.

Everyone creates one new daily habit record. Keep both habit choices, including
Keep a habit I already do. The new record starts unchecked with its own tracking
history. A retry recovers the same confirmed habit. Implementation review still
needs to resolve how to preserve older Day One runs alongside the current
bundled-run filtering. [Onboarding specification](ONBOARDING_SPEC.md).

## 2026-11-27 — Today panel refinements

The developer approved adding useful details inside the three existing glass
carousels. The preview remains bounded so long text leaves room for the other
details and the neighboring panel stays visible.

- **Notes** shows the latest saved note with an excerpt and time or short date.
  When there is a second note, its one-line title sits below an Orange divider.
- **Deep Thoughts** offers two distinct questions when available. Each opens
  its own editor context and keeps its draft or saved answer. Returning to
  Today keeps both choices in place. Next question replaces the selected
  choice while the other stays. The second question starts just below the
  middle of the panel, under an Orange divider.
- **Routine** groups up to three due items under Habits and Tasks, shows at most
  one saved cue, and reports what is left and checked off. When everything is
  done, it can show up to two checked-off items. The
  [November 30 decision](#2026-11-30---birthday-daily-tools-and-shared-ui)
  defines the current completion text and preview wording.
- **Protocol** shows the active phase and one term under each available label,
  Non-negotiable and Negotiable. Read-only checks mark kept terms. The day
  line shows a kept count, Ready to seal, or Day kept from the current state.
- **Log** shows two hours on either side of the current hour, with activities
  aligned to the same left edge. A plus opens the empty current hour. Every
  row reads the saved activity for its own Circle day, including across 06:00.
- **Week** shows a short date range such as `Nov 30 - Dec 6`, one Goal and one
  Step. It prefers an unfinished step due today across open goals, then the
  next scheduled step with its weekday. With no upcoming step, it shows the
  first open goal on its own.

Routine, Protocol and Week use same-size bold labels and regular values. The
status dots in Routine and Protocol are Orange. The carousel layout and
tool links established on November 26 carry forward.
[Design](../DESIGN.md#navigation-and-materials) ·
[Local checks](USER_JOURNEY_TESTING.md#today-panel-refinements--2026-11-27).

## 2026-11-26 — Today preview panels

The [November 27 refinements](#2026-11-27--today-panel-refinements) update the
content and entry actions below.

The developer approved the six preview contents and chose Explore's glass
carousel layout. Each pair leads with one panel and peeks the next from the
right. Rows swipe independently with the existing Explore motion. Every panel
opens the corresponding tool.

- Notes shows the latest nonblank saved note in collection order, with up to
  three lines of body text. A draft, Trash item or older compatibility record
  does not appear. Legacy Note keeps its existing entry.
- Deep Thoughts shows the current question when available.
- Routine shows the first remaining named habit and task due that day, the
  number of other remaining items and the day's checked-off count.
- Protocol shows the running phase, one term of each kind when available and
  Day X of Y.
- Log shows the adjacent hours and marks the current one. Each hour uses the
  saved main activity from its own Circle day. At 06:00 the 05:00 entry remains
  on the closing day.
- Week shows the first open named goal and its first unfinished step due on
  the current Circle day, when there is one.

Panels with no available preview content show their tool names. A new account
can still show a Deep Thoughts question and Log's clock. [Design](../DESIGN.md#navigation-and-materials).

## 2026-11-26 — Log timeline and Notes collection

The developer approved a visible Log timeline that starts at 06:00 and a
centered Orange plus below the last hour. Each tap extends the same day by one
hour through 05:00. The top Add hour action is retired. This puts the visible
start at the same boundary that assigns records to a Circle day.

The developer approved Notes opening as two columns of glass panels within
the glass App Box. The newest two notes align at the top, newest on the left.
Panels below them stack independently, with 4px horizontal and vertical gaps.
Each panel shows a title, an excerpt and either today's time or a short date.
Excerpts use 16px Geist and the approved 2-, 4- and 6-line limits so longer
notes can show more within a preview. Individual panels retain their dark
shadow and inner highlights. The surrounding App Box uses the full glass shadow.

The collection footer plus opens a blank note. The collection header opens
Trash, and the open note has the bin action. Back from the editor finishes the
local save before returning to Notes. The developer approved hiding legacy
check-in writing from the collection while preserving the stored record. The
empty collection has no explanatory copy.
[Design](../DESIGN.md#shared-page-anatomy) ·
[Notes evidence](USER_JOURNEY_TESTING.md#notes-collection--2026-11-26).

## 2026-11-25 — Home Imprint and compact navigation

December 1 follow-up. The developer approved a shared glass panel under the
completed Home Imprint, a matching 60px header pill and separate 60px account
circle, and the Ether panorama at 50% with coverage behind the header.
[Design](../DESIGN.md#navigation-and-materials).

The developer approved Home as the normal app entry, with the whole Imprint
at its existing size. Today shows the left half from its right edge. Reflect
shows the right half from its left edge. The approved removal of the older
decorative thread layer leaves the Imprint and Ink behind the tools.

The developer approved a 60px pill for Today, Home and Reflect with a separate
matching 60px Explore circle, an 8px split and 4px between icons and labels.
The group uses the existing width for each screen. The remaining tool
proposals follow the saved review order.
[Design](../DESIGN.md#navigation-and-materials) ·
[Work plan](WORK_PLAN.md#home-today-and-daily-tool-review-order).

## 2026-11-23–24 — Chapter and Log sync pilots

The developer approved sync pilots for new published Chapter runs and Log
entries in signed-in test accounts. The first accepted copy stays active.
Chapter review offers the device copy while both runs are unfinished and reads
both copies if the synced run is finished. Log reserves one active entry per
hour. The reader can use the device's words as a correction when both entries
are active and their day and time range match. This keeps the accepted entry's
identity and timing. A synced clear stays cleared. Both reviews preserve the
reviewed copies on that device. A newer revision asks for another review.
Using both copies in review protects words saved independently offline.
[Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#histories-and-correction-boundaries).

The approved hosted Chapter rehearsal used a disposable Free test project,
which was removed after verification. Log verification used disposable local
Supabase. Existing-history upload and live activation require separate review.

## 2026-11-23 — Home Imprint review complete

The developer reviewed the signed-in Home Imprint changes and confirmed they
look good. The reviewed implementation uses the fixed Sori strand artwork and
colors six areas from saved account activity. The [Home brief](PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23)
records the mapping, fading and pulse behavior. Personal form generation and
transition from replacement onboarding remain open.

## 2026-11-17 — Activity proposal approved for an isolated study

Developer approved the saved activity proposal, including the qualifying event
map, first-save/edit distinction and Trash recovery rules. A group grows once
per used Circle day, with each day's own original application time. Later accepted
actions pulse its existing area but do not refresh old growth. Restore retains
age without a pulse; failed writes, retries, drafts and edits do not qualify.
Task origin must be known rather than inferred from historical records. Trash,
Undo, clearing, deletion and archive retain distinct projection behavior.

Implemented as a pure synthetic model and isolated preview with focused checks.
The [Home brief](archive/2026-12-18-doc-cleanup/PERSONAL_IMPRINT_HOME.md#activity-model-study--2026-11-17) owns
the source audit, rendering limits and verification. No production contribution
storage, retention change, Home integration, sync or deployment is authorized.


## 2026-11-16 — Brighter fresh and faded Orange requested

Developer requires both fresh and faded Orange to be recognizable at a glance,
with an obvious difference between them. The old Bone-darkening tint and .18
faded presence were inadequate. The revised growth study trials full fresh and
.60 faded Orange luminance (developer-requested trial after .72) with a monotonic
.35 shade exponent on colored fibres.
These numbers remain visual review; brand Orange is still #E36B37. Area feathering,
growth/spread and the confirmed one-time 24-hour-then-06:00 cutoff stay unchanged.
The stronger trial exposed sampled-coordinate stippling, so exports now use the
existing full-resolution material capture before antialias reduction. Accepted
monochrome images reproduce exactly; comparisons show equal-area fresh/faded.
No production Home, real records, persistence, sync or deployment is included.

## 2026-11-16 — Fade once after a full day, at local 06:00

Developer corrected the ongoing recency decay and explicitly selected: wait one
full 24-hour day after color application, then fade once at the first local 06:00
at or after that time. Monday 21:00 therefore fades Wednesday 06:00; Tuesday
05:30 fades Wednesday 06:00. A 06:00 application fades at 06:00 the next day.
After this single change, faded brightness remains steady. Accumulated spread
stays. A later application can begin a fresh brightness cycle. This replaces the
earlier illustrative exponential brightness decay. Bright/faded numeric levels,
qualifying activity and per-contribution evidence handling remain review.
The synthetic growth study now demonstrates identical faded images after two
days and one month; production clock/record integration remains unimplemented.

## 2026-11-16 — Front-facing areas and lasting use-driven spread

Developer requires all six areas to be visible from the front and requested a
few-month user example. Confirmed: accumulated spread stays while older brightness
fades. Growth follows recorded use of each area's functions, not elapsed signup
age. Approved synthetic revision includes calibrated visible anchors, day 1/week
2/month 1/month 3, unequal tool use, inactivity and checks. Numeric growth/recency
rates remain illustrative, not approved production weights. Geometry stays fixed.
The growth study passes 36 front-footprint checks and four-width browser tests;
visual clarity/placements remain developer review. See Home brief.

## 2026-11-16 — Accepted forms; abstract local color areas

Developer accepted the six rounded forms and approved a synthetic color study
before Home integration. Their corrections replace the earlier whole-thread
constant-hue rule: a group affects an area of the bundle; a thread may pass into
and out of Orange. Areas follow the material, have abstract asymmetric shapes,
and fade softly/unevenly at their ends and edges. No abrupt color cuts or geometric
circle/square masks. Six groups and completion-origin direction remain; strengths,
activity aggregation and fade duration are still open. Feeling stays separate.

The local study implements feathered material fields, cached coordinate color
controls and 72 synthetic exports. Accepted geometry and seven monochrome full
PNGs reproduce exactly. Focused tests 46/46, independent asset/geometry/pixel
checks, scoped type/lint and four-width browser checks pass. Interactive phone
coordinates approximate supersampled export edges. Appearance/placements and
production data/performance remain review. No Home/records/sync activation or
deployment. See the abstract color entry in PERSONAL_IMPRINT_HOME.md.

## 2026-11-16 — V4 accepted; shared rounded generator approved

Developer reviewed Sori v4 and said it looks good. This closes that artwork's
visual gate; it does not certify every generated form or full physical collision
freedom. Developer chose Home before returning to backup work and approved a
generator/preview slice: retain accepted v4 and earlier recipes, extend rounded
construction across sweep/return/curl, six full fictional examples, 30 additional
synthetic cases, small openings, 128 closed strands and at most ten broad visible
overlaps, repeat/correction/failure checks and rendering measurements. Initial
answers determine a numeric recipe; feeling/activity do not change geometry and
later corrections retain the original. New forms remain developer visual review.
Production Home layout/navigation, Orange mapping, feeling storage, account
recipe persistence and phone rendering follow a separately reviewed slice.
No signup/sync activation, migration, publication, staging, commit or deployment.
Current results and limits belong in PERSONAL_IMPRINT_HOME.md and CURRENT_TASK.md.

Implemented as rounded-loop v1 with three numeric constructions, the v4 relief
field and coherent seeded deformations. The six full examples and 30 balanced
geometry cases pass; final focused tests 44/44, independent asset/pixel/hash
inspection and four browser widths pass. The accepted Sori hashes remain intact.
Family members remain related, and some folds read sparse/dark/wire-like. Broad
visible-overlap interpretation and visual acceptance of the six new forms remain
developer review. Measured desktop generation/rendering takes tens of seconds;
phone execution, retained render data and whole-strand recoloring need review
before Home integration. See the shared-generator entry in the Home brief.

## 2026-11-16 — Sori relief across and along bundles

Developer confirmed smooth rounded ridges/valleys within bundles, varying across
their width and along their curved length. Approved a Sori-only geometry pass,
preserved broad arrangement, small-opening limit, closed loops and at most ten
broad overlaps, comparison/depth views, focused checks and records. Implementation
uses a periodic bounded thickness field in the bundle frame. This changes actual
strand positions, with the guide following final depths; material settings stay
the same. V3 and the original six forms remain preserved.

V4 has one small main opening below the reference rim's relative dimensions,
128 closed strands and seven internally marked broad overlap regions. Thirty-nine
focused checks, independent geometry/hash/pixel inspection and four browser widths
pass. Ridge lips remain thin in places; dense reference-level volume and developer
visual acceptance remain open. No extension to other forms, real recipe migration,
product integration, Orange, sync activation or deployment. Detailed measurements
and failed approaches are in the Sori relief entry in PERSONAL_IMPRINT_HOME.md.

## 2026-11-16 — Sori-only tighter folds and smaller openings

Developer confirmed the upper-left enclosed reference opening as the relative
size target and at most ten visible broad-bundle overlaps. Approved a Sori-only
revision with more folds, tighter placement and optional outline changes, plus
comparison/inspection and records. Individual-thread weaving is not the target.
The trial preserves original forms and uses the existing closed-loop/material
engines with an authored course. Three measured gaps fall below the reference
rim's relative width/height; seven fold/overlap regions are marked in internal
review. Geometry/pixel/hash checks, 36 existing focused tests and four browser
widths pass. Visual acceptance and the marked overlap interpretation remain
developer review. No extension to other forms, real recipe migration, Orange,
production Home, sync activation or deployment. See the Sori entry in the Home brief.

## 2026-11-16 — Distinct closed-loop forms approved and implemented

Developer clarified that personal variations must differ at a glance through
folds, curves and overall form while keeping the original reference's thread
language. One complex organic asymmetric composition per person; every strand
is a smooth closed circuit, including hidden returns, with no loose or buried
ends. Allow 0–3 main openings; fine thread spacing does not count. Similar
answers may produce unrelated forms. Natural proportions share the review frame.
This supersedes fixed-fold variation and concealed terminations for new forms;
the historical Step 4/5 master remains preserved with its documented limits.

Approved implementation: versioned periodic construction, three related families,
six synthetic examples, phone/detail/silhouette/whole-strand inspection, focused
recipe/geometry checks, browser review and continuity records. Input fields,
normalization, feeling exclusion and correction retention stay as previously
reviewed. No semantic life score, uniqueness guarantee or real recipe persistence.

Six forms now contain 768 complete end-free loops. Only fibre tubes render and
occlude other fibres; the invisible guide supplies lighting estimates. All six
pass independent geometry/hash/pixel inspections, with one main projected
component and 1–3 main openings. Thirty-six focused checks and four browser widths
pass. Finite crossing checks are not a full physical collision proof. Internal
review records thinner/more orderly volume and pinched folds compared with the
reference; final developer visual acceptance stays open. Earlier material and
personal outputs reproduce unchanged. No Orange, production Home/onboarding,
personal records, sync activation, commit or deployment. Full suite/build/lint
remain paused. Precise evidence and limitations are in PERSONAL_IMPRINT_HOME.md.

## 2026-11-16 — Bounded personal forms approved and implemented

Developer accepted the current monochrome artwork as a working baseline, retaining
its cut-looking entries/volume limits. Approved the proposed fixed-topology visual
fingerprint, complete onboarding input list, moderate variation and focused recipe
tests. Three synthetic forms are implemented and internally verified; their visual
acceptance remains developer review. The earlier fold-per-answer idea is deferred
for this slice, not silently implemented or inferred from experience count.

Name/birthday, situations/life-right-now, supplied experiences/statuses, wanted
changes/details/focus, usual times and confirmed habit/cue participate. Feeling,
credentials/account fields and later activity do not. Normalize harmless formatting
and selection order; preserve explicit uncertainty. Store only versioned numeric
controls plus a pinned base reference in the prototype recipe. Retain an existing
recipe after profile corrections. No real recipe storage or deletion contract is
implemented. The small recipe reproduces geometry using the preserved base.

Surface, material boundary/opening and strand/covering-point maps move together;
lighting is recalculated. All three samples keep the original strand identities,
topology and buried ends. Shared-renderer extraction preserves every canonical
Step 5 PNG byte. Prototype controls actually recompute/retain recipes in memory.
The full suite/build/lint remain paused; 32 focused checks, geometry/material
inspections and isolated browser review pass. No Orange, real records/accounts,
onboarding or Home integration, sync activation, deployment or commit. See the
bounded prototype entry in PERSONAL_IMPRINT_HOME.md for precise evidence/limits.

## 2026-11-16 — Step 5 material implemented; final visual gate open

Developer approved the bounded monochrome material/lighting pass and review
artifacts. It is implemented on the unchanged inspected Step 4 geometry: round
fibres, upper-left light, weak fill, geometry-derived broad/contact shadows and
phone-size exports. The isolated preview defaults to the hash-bound lit result.
Material/output checks and browser render review pass; tests/build/lint stay paused.

The lit inspection qualifies the earlier unlit Step 4 visual conclusion: several
strand entries still read as cut tips, and layered volume/continuous flow remain
short of the reference. Actual final endpoints remain geometrically buried. Do not
treat those endpoint or material checks as final aesthetic acceptance. The result
is ready for developer review, with the final visual gate explicitly open. No
Orange, personal integration, product data, sync activation or deployment is added.
See the current Step 5 entry in PERSONAL_IMPRINT_HOME.md for artifacts and evidence.

## 2026-11-16 — Step 4 construction completed

The approved full repair is implemented and internally verified. One independent
boundary-conforming surface atlas covers the intended material; three authored
courses, refined by measured reference directions, support whole strand routes.
This replaces disconnected patches/bridge fans as the canonical isolated master.
No forced closed-loop requirement, distance-band generation or nearest-end splicing.
Concealed ends are beneath named faces and actual neighbouring foreground strands;
local same-depth crossings are geometric underpasses. Exact output/hash inspection
and internal visual review pass all recorded gates; the preview shows that pair.

This is Step 4 acceptance only. Reference-level material, lighting and perceived
volume remain Step 5, with final developer artwork review afterward. Static
reference assistance does not implement personal geometry, source mapping, recipe
persistence or production Home. Tests/build/lint remain paused; geometry inspection
and isolated browser-render review ran. No product data/sync/deployment changes.

## 2026-11-16 — Whole-composition repair gates approved

Developer approved a complete flow-network rebuild, with three longer courses
across the six organising zones, shared junction sections, missing-material repair,
spacing/volume revision and repeated inspection. Required supporting coverage ≥99%,
no unexplained interior gaps, supported routes, concealed named-fold endpoints,
ordered unbranched connections and no stretched bridge bands. Final review stays
after Step 5; Step 4 must pass its internal gates first. Contract/audit/guide
blueprint are prepared but replacement geometry is not yet implemented.

## 2026-11-16 — Connect or conceal strand ends

Developer approved one-to-one explicit strand connections, named covering folds
and geometric hidden continuations/terminations, remaining coverage/spacing work
and records. Strands need not close on their own patches. Inter-patch joins must
preserve identity/order, and buried endpoints must be depth-covered by their named
fold. No automatic nearest-end connection, opacity concealment or invented void.
Endpoint concealment alone is not Step 4 acceptance; coverage and visible flow
must also pass before Step 5. Tests/build/lint remain paused.

## 2026-11-16 — Authored patch repair approved

Developer approved replacing Step 4 distance contours with authored matched
patches and v-preserving connections, plus boundary/return/spacing repair and
inspection views. Each strand returns on its own patch back; no proximity joins.
New patch boundaries are actual surface geometry, not image clipping. Remaining
mapped material cannot silently become void. Patch coverage and port concealment
must be completed before Step 5. Final density/fidelity remain unaccepted;
tests/build/lint stay paused. No production or personal integration.

## 2026-11-16 — Step 4 approved; structural acceptance still open

Developer approved full surface-aware strands, complete returns, spacing work,
boundary refinement, renders and records. Current scalar-contour study is not
accepted: weighted flow still pinches/splits, unsupported routes are rejected
whole, and the surface boundary revision is outstanding. Keep Step 4 active;
lighting must not conceal geometry/routing defects. Tests/build/lint stay paused,
final developer visual review after steps 1–5. No personal or product integration.

## 2026-11-16 — Step 3 surface construction

Developer approved expanding territories into volume, authored local overlaps,
hidden continuations and front/oblique/depth views. New shell study uses material
boundaries and U3 ownership, with actual backs/walls and closed course returns.
U1/U2 remain recessed material; no unsupported through-holes. F1/F2 place B4 over
B2/B1, F3 B5 over B4, F4 B6 over B4. These are explicit provisional interpretations,
not recovered physical topology or final appearance. Conservative boundary margin,
separated depth and individual thread routing remain open. Tests/build/lint stay
paused; final visual review follows steps 1–5. No production integration.

## 2026-11-16 — Step 2 bundle routes

Developer approved paired bundle boundaries, controlled widths, cross-sections,
explicit junction assumptions, U3 ownership and construction views/records.
Projected courses use the original visible guides and authored width stations.
No automatic endpoint joins, hidden topology, new depth order, personal mapping
or final artwork acceptance is implied. U3 ownership selects reserve material;
it is not fill geometry or permission to place threads outside the rails.
Current narrow courses need further surface development before dense threads.
Tests/build/lint remain paused; final developer review follows steps 1–5.

## 2026-11-16 — Structure before threads

Developer identified that proximity-connected curves cross intended bundle paths
and voids. Approved Step 1: an explicit structure map and three construction views,
with source inspection/rendering and continuity records. Six projected bundle
territories are construction groups, not activity/color-region decisions. Allowed
area intersects each territory with the envelope and excludes enclosed openings.
Dark crown/lower recesses remain uncertain material; darkness alone is not a hole.
Unassigned rim/transitions remain explicit (about 2.8% sampled), requiring route
assignment before use. Territory order is not depth; hidden topology is unknown.
The five-step direction is structure → routes/width → depth → threads → lighting,
with final developer visual review after the sequence. Only Step 1 is implemented
and approved in this slice; no new product behavior or personal integration.
Tests/build/lint stay paused. See the Step 1 entry in PERSONAL_IMPRINT_HOME.md.

## 2026-11-16 — Monochrome master refinement review

Developer approved the proposed shape-only refinement and continuity records.
Keep v1 preserved and compare a sibling v2. Tests/build/lint stay paused until
shape agreement. Closed circuits are a structural property, not visual acceptance:
the new proximity-connected study still has artificial bends and flat folds.
No Orange, onboarding variation or production integration is authorized here.

## 2026-11-15 — Fixed personal artwork and completion-origin color

Current iteration instruction: the developer called the traced shape a good start,
but requires every drawn strand to be a continuous individual line, not separately
rendered fragments attempting to connect. Test suites are paused until the exact
shape is settled. The latest drawing uses one complete cubic path per strand;
reference-guided flow replaces fragment splicing and segmented stroke lighting.
Only source continuity inspection and artwork rendering are in the current review.

Current visual-review approach: the developer rejected the procedural output and
approved trying one faithful vector master traced from the reference. Match the
static monochrome silhouette/folds/strands first; review it before Orange and
onboarding variation. This is an isolated fidelity checkpoint, not approval to
use a raster as personal geometry or to declare traced visible fragments complete
hidden threads. The prior procedural studies remain historical evidence.

Approved follow-up: generate a standalone thread reference with the reviewed
prompt, then revise the isolated renderer around individually traceable curves,
layered folds and strand-following Orange. The central artwork is formed by
threads; a membrane or crossing wireframe grid does not meet the visual target.
The generated PNG is a review benchmark, not a replacement for personal geometry.

Follow-up visual correction: individual threads retain their paths, with no
abrupt ends or hue changes; increase density and use multiple curves/folds rather
than a single ring with a large central opening. The version-3 study uses complete
filaments, one hue per filament, smooth periodic curvature and overlapping folds.
This refines the approved artwork prototype; it changes no actual personal records.

Developer approved an isolated synthetic artwork prototype and records. Onboarding
answers including name/birthday, excluding feeling, create the original form;
later profile edits retain it. Daily activity changes Orange only. Six regions:
starting answers/Chapters, Notes, Deep Thoughts, Habits/Tasks, Log/Week, Protocol.
Shared task completion colors the region of the page where it was checked.
Completed Chapters color the starting region without extending geometry.
This supersedes earlier area alternatives and owning-area-only color advice.
Real data integration, origin metadata, recipe persistence and color/fade formulas
remain separately reviewed work. See [Home brief](PERSONAL_IMPRINT_HOME.md).

## 2026-11-14 — Durable local offline entry and logout

Developer approved storing offline proof and signed-out state in one issuer-scoped
IndexedDB record, with transaction completion before accepting sign-in/sign-out.
Reason: crash tests retained writing but lost the localStorage proof. The store
uses strict durability, a new epoch for each update and expected-epoch checks to
reject stale proof publication. Offline validation rechecks the epoch before entry.
The screen locks immediately on logout; durable invalidation completes before
network logout. Storage failure reports incomplete sign-out and remains locked.
Revocation invalidation is asynchronous with handled failure, never an awaited
SDK call inside its Auth callback. Existing signature/owner/issuer/confirmation
checks and remote authorization remain unchanged.

Upgrade imports an existing signed proof only when no durable record exists,
legacy logout/password-flow markers permit it and signature checks pass. A durable
closed record wins over retained old proof. Legacy keys remain as compatibility
signals; no personal records or SDK refresh-token storage are migrated. Corrupt
records deny restore; an explicit fresh sign-in can replace them with a closed
record before online verification. No deployment, sync activation or phone
acceptance is authorized by this decision.

## 2026-11-14 — Approved hosted templates and exact cleanup

Developer explicitly approved applying migration 004 once and running the
prepared synthetic hosted/browser acceptance, then requested continuation.
Migration applied successfully; final runner passed 88 functional checks plus
real browser adoption/completion/reload, with exact cleanup confirmed for every
attempt. Necessary fixes within the approved verification scope included saving
the correct tool selection with adoption and updating runner expectations/fixture
initialization. No real authored publication, deployment or sync activation.
Never reapply migrations 001–004.

## 2026-11-14 — Complete templates, starting with Explore

Developer approved the reviewed local completion scope, then specified Explore:
three glass rows labelled Chapters, Habit/Protocol, Articles; outside titles;
available cover/title/description only; bounded horizontal swipes with a right
peek initially and both neighbours for interior selections; selected card closer
with subtle Orange shadow. Allow vertical scrolling, keep top logo/account and
bottom navigation, remove the visible outer frame on Today's background. Empty
rows have two blank panels; a single item has a blank neighbour. Taps open exact
published versions.

Developer chose to reopen an existing Habit group while any item remains active,
allowing a fresh copy after all stop/expire. Local completion includes 21-day/
ongoing adoption, protected existing records/phases, source/version/settings/
answered-question snapshots, Circle source marks, tests and owning/continuity
records. Migration 004 and synthetic hosted/browser acceptance are prepared for
final separate review. No remote write, authored publication, deployment or sync
activation is included in local approval.

## 2026-11-14 — Explicit local Protocol Start

Developer approved renaming Preview N days to Preview, restoring 24px visible footer spacing, and a real Start action after preview. Signed-in published-template readers start immediately after local save; Admin only displays disabled Start. Protect existing phases/drafts, preserve source/version and confirmed answers, prevent duplicate retries, retain preview on failure, and keep template terms fixed. This supersedes the former no-adoption boundary only for explicit Protocol Start. No migration, publication or sync activation is approved.

## 2026-11-14 — Faithful Protocol setup and running preview

Developer approved the concrete two-step preview proposal: reuse actual Protocol rendering for fixed-term setup and read-only running appearance; template name supplies phase identity; selected duration carries into Day 1; Back preserves it. Inactive completion and no live history/edit/end/seal actions. Authored target/unit/effort slots supply term text. Saved separate cue/result fields remain intact with Admin warning; no inferred conversion. Live Protocol behavior, personal evidence, adoption and publication are outside this change.

## 2026-11-14 — Template cover and bounded AM/PM

Developer approved removing AM/PM duplicates by using exactly two bounded entries, aligning the template cover to shared typography/24px anchors and gaps, and replacing Swipe to begin with the shared Routine Begin › cue. Reuse existing Page and navigation engines; preserve other Chapter covers. No publication, migration or deployment is included.

## 2026-11-14 — Follow-up: Effort, preview copy and separate time wheels

Developer approved clearing/removing Effort including its saved value and answer link, removing both generated daily schedule sentences while retaining the ongoing checkbox, and replacing the single full-time wheel with immediately visible independent Hour/Minute/AM-PM wheels. Untouched 6:00 AM remains an unsaved hint. Blank Effort must not borrow a cue or answer; authored existing Effort is retained until explicitly cleared/removed. No hosted migration, adoption or deployment is included.

## 2026-11-14 — Template authoring clarity and answer controls

Developer approved an immediately visible single full-time wheel with an unsaved 6:00 AM centre and adjacent minute cues, Page-specific question/reference errors and brief authoring guidance, and transparent typed template answers above a fading Bone line between the 24px anchors. This supersedes the earlier three-column picker direction. Setup Pages collect answers; items define outputs; optional preview Pages resolve answers so far and a final preview is automatic. No adoption, hosted migration, publication or deployment is included.

## 2026-11-13 — Approved seven-point template review

Developer approved the complete review proposal, including the Circle three-column time-picker direction, then confirmed target/optional Effort semantics. Fix input roles, transient Admin failures, repeated Media/menu requests, actual Routine Page previews and authored wording, remove preview boilerplate, and retire Habit/Week first-open gates. This supersedes the former Week-setup access dependency and Habit-building tool wrapper, not the preservation of old runs or the separate replacement onboarding. Day One and Protocol prerequisites remain scoped as before. Local migration 004 may validate the new wording field; hosted application/deployment remains unauthorized.


## 2026-11-13 — Approved local Admin template builder

Developer explicitly approved the reviewed local builder/Catalog slice: groups, glass Pages, media ordering, configuration/reflection questions, fixed/answer/choice/bounded numeric settings, previews, immutable publication support, prepared migration and tests/owning records. Explore adoption, hosted migration application, real authored publication and deployment remain outside this approval. The shared player only gains optional fields and a caller-supplied result body; existing rendering and Chapter lifecycle stay intact. Health estimates require a separately reviewed source/rule; no formula is invented or included.


## 2026-11-13 — Routine scheduling and template personalization

Developer approved the bounded standalone Routine scheduling slice, tests and owning/continuity documentation after agreeing that one-time items remain until completed and template group schedules allow individual opt-out. Existing Week-linked steps remain day-assigned. Existing habits/tasks preserve their defaults. Developer confirmed group templates, fixed template Protocol tasks, setup/reflection questions, personal cues/times and amounts/intensities with checkbox-only completion. No quantity tracker or automatic progression. Full Admin builder/Explore implementation remains a later reviewed slice. See Product, record contract, Page standard and Content Admin plan for the contracts.


Updated: 2026-11-11, Asia/Bangkok. This records current decisions, reasons and
open choices. Owning documents hold the full current rules. Earlier decisions,
including superseded trials and their reasons, remain in the
[dated decision archive](archive/2026-11-11-doc-cleanup/DECISION_LOG.md).

A later timestamp alone is not authority. A change needs the developer's
decision and the reviewed scope. Proposed features remain proposed even when
their discussion is saved. Historical approval does not authorize a new edit.

## 2026-11-11 - Documentation cleanup and onboarding replacement

The developer approved consolidating rules, resolving discrepancies, shortening
active documents, archiving useful history and removing unnecessary active
documents. They explicitly clarified that the implemented onboarding will be
replaced by the already planned redesign. The replacement
[onboarding specification](ONBOARDING_SPEC.md) now owns that target; the older
optional-action Day One plan is historical.

Reason: agents and the developer need one clear direction instead of successive
updates above contradictory older requirements. Preserve unique existing work,
verification evidence, old immutable content and real records. Align authorities
without implementing planned features or declaring unrun checks passed.

The cleanup retains separate current behavior, confirmed target, proposal and
open-question status. Public signup target does not authorize enabling it or
public release. Current onboarding versions/runs remain unchanged pending a
reviewed implementation/migration.

## 2026-11-11 - Content Admin first, shared catalog and images

Developer requested audience-tailored Explore with chapters and adoptable habit/
Protocol templates, then prioritized Admin with a shared Supabase catalog and
articles/blogs plus images in both articles and chapters. They explicitly approved
the documentation update and committing/pushing all current repository work.

Reason: author and publish normal content from the app/account without editing
code for every item. Admin/catalog/media precede Explore consumption and
supersede the former after-beta publishing deferral. Critical safety gates and
other beta requirements remain. [The plan](CONTENT_ADMIN_PLAN.md) separates
confirmed scope, proposed mechanics, open contracts and implementation checks.
Code, hosted setup, personal migration and publication need their own scopes.

## Current decisions and reasons

On 2026-11-11 the developer approved local catalog publication, signed-in reading/
images, withdrawal and explicit restore. Exact old links remain readable by any
verified signed-in account, including first-time readers. Reason: preserve old
runs/references without per-reader entitlements. Publishing while withdrawn does
not restore discovery. Hosted migration, synthetic checks, authored publication
and deployment remain separate approvals.

On 2026-11-11 the developer reviewed the Media page and approved chapter/article
editing, image selection/preview and glass design for newly created content.
Existing chapters must retain their design. Persist an explicit design marker on
new chapters rather than inferring appearance from dates or changing old data.
New independent copies use glass; existing-version edits retain their design.
Articles begin with glass. This reviewed repository slice includes focused tests
and continuity records; catalog publishing remains a separate slice.
The developer subsequently approved Article ordering as cover image, title,
summary, then body, in both the editor and reading preview.

The developer subsequently explicitly approved hosted migration, both requested
content-admin grants, the second account's invitation and bounded synthetic
verification/cleanup. Both migrations were applied on 2026-11-11. This approval
does not include deployment, publication, personal migration or writing activation.

The developer approved the first bounded Content Admin repository implementation
in chat on 2026-11-11: account permission, shared chapter drafts/recovery,
catalog/media foundation, Quotes integration and verification records. Hosted
setup, publication, deployment and migration of personal/legacy drafts remain
outside that approval. See [prepared implementation and limits](CONTENT_ADMIN_SETUP.md).


## Preferences and open decisions

| ID | Topic | Next decision |
| --- | --- | --- |
| O-01 | Accounts/recovery | Public signup rollout, email recovery/delivery, lost-email proof, session renewal/revocation/lost devices and production-device recovery |
| O-03 | Athena/membership | Provider/processing facts; exact tone/quality; control semantics; allowance/counting/reset-cycle/renewal/retry math, prices and budget |
| O-04 | Rewards | Formula/fairness/abuse/privacy/visibility and timing remain undecided; no invented personal-worth score |
| O-05 | Privacy/operations | Log retention/read audit, deletion coverage/turnaround, backup/restore suppression and published data-use wording |
| O-06 | Trial/release | 10–20 testers remain the recorded scope; devices/browsers, regional checks, duration/success criteria and public rollout are open |
| O-07 | Native | Framework and distribution deferred until web learning |
| O-08 | Replacement onboarding | Remaining validation/age eligibility and actual device invite-to-Home/recovery acceptance; production activation is recorded. |
| O-09 | Home | Generated form/device timing and remaining uncertain-answer acceptance; Home stacks/Quick Add are implemented, with further changes in UX Ideas. |

Do not treat an unresolved detail as permission to revive an older rejected
direction. The [work plan](WORK_PLAN.md) schedules questions before dependent work.
Historical conflicts that have been resolved are not current open questions.

## Decision history

The [archive index](archive/2026-11-11-doc-cleanup/README.md) explains which old
plans were retired and where useful requirements now live. Full dated decisions
retain their reasons and original verification boundaries in the
[decision archive](archive/2026-11-11-doc-cleanup/DECISION_LOG.md).

## Reflect personal panel removal — 2026-12-20

Developer approved removing the old personal panel and its declaration/discovery
views, then confirmed no readable declaration archive is needed. Athena readings
remain. Existing records and Chapter runs stay in their stores unchanged. No
History addition, deletion, migration, schema, sync or other Reflect feature
is included. This replaces the earlier proposed archive-access requirement.


## 2026-12-21 — Feelings weekly preview approved

Developer approved the next small slice: Feelings below Athena, current week
first, Monday/06:00 boundaries, previous/next and This week, selectable Orange
points on 0–10, honest empty/loading/error/undated states. Reuse the saved
onboarding answer without copying or modifying storage. Month/Day, new
check-ins and their durable saving contracts remain separate reviewed work.


## 2026-12-21 — Reflect outside titles approved

Developer approved Athena's readings and Feelings headings outside their boxes,
28px/700, aligned to outer box edges at the 24px shell gutter with 24px before
the boxes. This supersedes the previous Reflect inside-title scope. Reader
navigation, compact detail headings and feeling interactions stay unchanged.


## 2026-12-21 — Quiet orbit trial before check-in integration

Developer approved the proposed device-only feeling check-in flow, then asked
to redesign the dial first. They chose a continuous circle with an indicator,
Quiet orbit style, breathing-ring rest animation and smooth deceleration when
the bead settles. They requested a slightly faster calm rest rhythm; the trial
uses 5.5 seconds. Review the study before integrating the check-in flow.
Onboarding's approved braided default remains unchanged.


## 2026-12-21 — Quiet orbit strength trial approved

Developer requested more visible feedback as the number increases and approved
trying a gradually larger bead and stronger ring breath. Trial scales bead
diameter from 10 to 16 SVG units, breath opacity from .50–.60 at 0 to .65–.90
at 10, and keeps the 5.5-second rhythm. Strength follows continuous drag/settle
position. Unanswered remains neutral with no bead; reduced motion keeps static
value-dependent brightness. Scope remains the development study only.


## Brighter Quiet orbit ring approved — 2026-12-21

Developer reported the ring was too faint even at ten and approved brighter
Bone, a soft glow and a 3px core across resting and selected states. The trial
uses .78–.90 opacity at zero/unanswered to .90–1.00 at ten, with Bone glow
4–8px blur and .35–.70 alpha. Rhythm, bead size and settling stay unchanged.
This remains the development dial study; onboarding retains the braid.


## 2026-12-21 — Accepted dial integrated into feeling check-in

Developer said the brighter dial looked good and requested implementation,
resuming the previously approved device-only check-in scope. Reflect uses the
accepted Quiet orbit in a second Page, optional notes, recoverable drafts and
explicit Save. Several immutable moments can exist per day. Back saves no
moment; local acceptance is atomic and retries preserve ID/time. Storage/sync,
time and cross-tab details are recorded in the personal record contract.
Cloud sync, Month/Day, Home prompts and onboarding replacement are excluded.


## 2026-12-21 — Gratitude tap-and-wave trial approved

Developer approved a visual-only trial before recording or time views. Reuse
the shared App Box with Gratitude outside, the exact reminder inside, a Bone
wave with restrained Orange warmth from the tap position and a three-second
quiet pause. Repeated taps do not restart it. Keyboard/reduced-motion behavior
is included. Week/Month history visuals and durable recording/failure/retry
remain separate review; existing Day circle agreement is unchanged.


## 2026-12-21 — Slower Gratitude wave clarified and approved

Developer felt the visible travel was too fast and wanted earlier slowdown.
They clarified that 1–2 seconds meant adding time to the existing three-second
cycle, then approved 4.5 seconds for both animation and pause. The approved
visual treatment is a soft Bone crest with a broad diffuse trail and restrained
Orange warmth. Continuous travel and independent fade remove the old
travel-to-hold kink; fade overlaps the final second. Study-only scope remains.


## 2026-12-21 — Visual-only Gratitude integration approved

Developer selected option 1 only: add the accepted Gratitude surface below
Feelings in Reflect, keeping visual-only behavior. They explicitly reserved
option 2, recording/recovery, for a new chat. No persistence, history, backend
or sync work is authorized by this integration. Product, Design and Page
standard now describe the third overview section with an outside title.
