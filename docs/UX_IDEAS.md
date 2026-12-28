# Circle OS UX ideas

## Current plan status — local usability updates, 2026-12-28

This summary reconciles saved discussions with baseline `57f2ce9`, local approved
Slices 1–4 and dated journey evidence. Local browser verification does not establish
phone or live deployment acceptance. Later decisions and owning contracts take
priority over the historical discussions below.

| Area | Current status and remaining work |
| --- | --- |
| December 27 usability plan | Slices 1–4 separately approved and implemented locally: dates/keyboard, outside headings, single-column Notes and two-box Routine. Pending proposals: Slice 5 Protocol setup, Slice 6 Home Protocol, Slice 7 opened readers and Slice 8 affected-surface review. Physical-phone acceptance remains open; no publication is authorized. |
| Feelings | Weekly day journal, individual score/time/note entries, Quiet orbit, recoverable drafts and immediate optional-note focus are implemented. Slice 1 shares Today's 1:1 date sizing and hides the scrollbar while retaining scrolling. Android keyboard acceptance remains open. Month/Day is deferred and must be reconciled with the journal. |
| Gratitude | Wave/pause, Month river/Week lanes/Day circle, tap-and-slide selection and optional saved notes/readback are implemented. Earlier requests to choose these visuals or design note entry are superseded. |
| Feelings/Gratitude sync | Backend, existing signed-in saved-record upload, exact retries, retained note copies/main-note choice and same-owner saved-source access for Athena are implemented. Production activation at `efbfcd3` is recorded; physical two-phone recovery, keyboard and Safari acceptance remain open. Drafts stay local; source access does not generate an Athena response. |
| Letters | Device-only composer, drafts, sealing, current-local 06:00 availability, received readers and shared notice are implemented. Cloud recovery, cross-device enforcement, explicit sharing, account-deletion integration and physical-device acceptance remain separate. |
| Direction/discovery panels | What matters to me and What I'm learning and their opened views were removed by approval on December 20. Records remain; no readable archive is required. Earlier discovery/Keep in Reflect ideas do not approve restoring these panels. |
| Looking back / live Athena | Looking back remains deferred with selection unresolved. Athena conversation/preview/live generation remain planned under Athena Foundation; the app uses existing prepared readings. |
| History/Trash and earlier Today/Week | Bounded implementations have dated evidence below. Non-writing Trash/Restore was dropped. Older creation-panel, pin-color and checked-word proposals do not override later inline-entry, retained pin-color and Protocol Bone-word decisions. |
| Timetable | Day agenda, restored Today Routine and polish are implemented with local checks and developer visual acceptance recorded. Commit/push is recorded in continuity documents; hosted Timetable activation and physical-phone/Safari acceptance remain separate. |
| Imprint wait | A development-only synthetic Canvas/worker study and progress variations exist. Phone timing/visual choice remain pending; this does not replace the production Imprint. |
| Other older ideas | Log improvements, further Home shortcuts, palette/themes and other Today/writing ideas remain discussion unless a later bounded decision adopts them. They are not a second ordered work queue. |

Source checks included `reflect-feelings.tsx/css`, `reflect-gratitude.tsx`,
`reflect-sync-runner.tsx` and its shell mount, `mirror/page.tsx`,
`protocol-page.tsx`, Notes collection CSS and `catalog/read/page.tsx`.
Notes now has one full-width collection column; Routine has separate Habits/Tasks
boxes and complete editors. Protocol still has a Start a phase entry; the catalog
reader still has an Admin wrapper, loose Back links and Chapter complete paragraph.
Those remaining redesigns need separate proposals and approval. Source inspection
does not establish rendered design parity; see each slice's local browser evidence.

See the owning evidence for
[Reflect activation](USER_JOURNEY_TESTING.md#reflect-production-activation--2026-12-26),
[Gratitude notes](USER_JOURNEY_TESTING.md#gratitude-note-placement-and-timed-offer--2026-12-26),
[Feelings journal](USER_JOURNEY_TESTING.md#compact-feelings-day-journal--2026-12-26),
[Timetable polish](USER_JOURNEY_TESTING.md#timetable-week-selector-and-editor-polish--2026-12-27)
and [Imprint study](USER_JOURNEY_TESTING.md#fast-imprint-study--2026-12-27).
[Architecture](PRODUCTION_ARCHITECTURE.md#feelings-and-gratitude-account-backend--2026-12-26)
owns sync state; [Manual Review](MANUAL_REVIEW_QUEUE.md#reflect-activation-candidate-two-physical-phones--2026-12-26)
owns the deferred two-phone checklist. This reconciliation changes documentation
only and grants no application, activation or publication approval.

## Timetable day agenda and Routine restoration — 2026-12-27

Approved replacement of the earlier mixed Routine/Timetable layout: Today restores its original inline Add task flow, first-five/Show all list and checked-only Done disclosure. A separate compact Timetable card follows Routine. Timetable contains timed tasks only, in a full-width selected-day agenda; no habits, untimed tasks or empty hour grid. One entry wraps naturally; multiple entries starting in one hour expand together. Start is required, end optional, and actions read Add/Save. The complete Today seven-day selector is shared with Timetable, including selected styling and horizontal scrolling with a hidden scrollbar. Its week range opens a month calendar; selecting a date highlights it in that full week, including month/year boundaries. Timetable/Week titles remain outside the shared glass frame. Task rows sit directly on glass. The Timetable editor uses 24px anchors/major gaps, a centred 216px wheel group and an approved 32px number-row exception; other time wheels retain 44px rows. Neighbouring numbers are 16px/400, selected numbers 18px/700. Repeat adds All as the eighth cell below Wed and beside Sat; last-date editing is removed while saved cutoffs are preserved. The close cross and week arrows use brand Orange. The centred plus and shared CreationPanel/TimePicker/completion lifecycle apply. This supersedes the earlier split Add task/Add habit and combined Earlier & done design. The developer authorized hosted production activation on 2026-12-28, retaining the exact-host account-sync guard. Other hosts keep their existing gates. Verification and limits are in docs/USER_JOURNEY_TESTING.md.

## Circle OS usability and consistency plan — saved for later, 2026-12-27

**Status: Slices 1–4 separately approved and implemented locally.** Remaining
slices require bounded proposals and manual approval under AGENTS.md. The saved
discussion does not approve those edits or publication/activation. Current
Design/Page rules and owning records apply. Preserve existing uncommitted work.

### Goal and order

Make everyday actions easier, remove clutter, and bring screens into alignment
with Circle's design. Redesign where it improves usability. Work in separately
reviewed slices: Feelings dates and keyboard; outside page/tool headings; full
Notes, Routine and Protocol; Home Protocol stack; opened Explore content; final
affected-surface consistency review. Optimize only a named, measured problem.

Keep Explore's overall discovery layout, Notes navigation and Today's quick
writing. Notes/Routine/Protocol redesign means their full opened tools, not their
Today previews, except for explicitly discussed shared behavior and headings.

### Feelings dates and mobile keyboard

Slice 1 is approved and implemented locally, including Habits/Tasks preview
keyboard handling. Shared date-cell styling, immediate new-Note Body focus and
writing viewport handling have five passing compiled-CSS journeys. Android
installed-app and long-caret acceptance remain pending. See
[evidence](USER_JOURNEY_TESTING.md#usability-slice-1-dates-and-writing-keyboard).
The bullets below remain the device-review contract.

- Hide Feelings' scrollbar while preserving horizontal scrolling.
- Use Today's date-control sizing at 1:1, including typography, padding,
  corners and selection styling. The narrower Feelings container scrolls rather
  than shrinking the controls. Keep 44px targets and the selected date visible,
  without turning the Page. Share sizing rules rather than duplicate local CSS.
- Reproduce keyboard obstruction starting with the Notes footer + near the
  bottom of the screen. The reported device is an installed Android app with
  a 2400 x 1080 display; model/browser remain unspecified. Measure its actual
  CSS viewport rather than treating display pixels as CSS pixels.
- New-note entry targets Body, with Title optional. Focus during the initiating
  creation action rather than after a transition. Preserve intent-based focus.
- Position the active writing area near the middle of the visible space above
  the keyboard. For long writing, keep the caret visible without repeatedly
  overriding deliberate scrolling. Recheck placement as the keyboard changes.
- Reuse handling across affected writing paths while respecting existing
  dialog fitting, natural page growth, draft recovery, dismissal and return focus.

### Page and tool titles outside App Boxes

Slice 2 is approved and locally implemented for the six opened tool families,
Timetable and named writing/Week supporting pages. Shared outside headings and
measured frame budgeting have focused browser evidence. See
[Slice 2 evidence](USER_JOURNEY_TESTING.md#usability-slice-2-outside-tool-headings).

Move page/tool names outside using the established Today/Explore heading
treatment. Keep individual note titles, Protocol phase names, Chapter/Article
titles and questions inside with their content. Preserve existing title actions;
moving a label does not automatically make it a button. Remove duplicate internal
headings and their reserved space. Record this broader rule in the design owners
only when its implementation scope is reviewed and approved.

### Full Notes collection

Slice 3 is approved and locally implemented as one newest-first full-width
column. Existing excerpt limits, pin actions and writing lifecycle are retained.
Card padding now owns its trailing pin clearance. Verification is recorded in
[Slice 3 evidence](USER_JOURNEY_TESTING.md#usability-slice-3-single-column-notes).

- Replace two columns with one full-width column showing enough body text to
  make previews useful, plus authored title and date/time. Full notes still open
  for reading/editing; the collection need not show everything.
- Proposed baseline from the final plan: retain existing 2/4/6-line excerpt
  limits at the wider width before proposing a new height budget. The developer
  agreed to more readable excerpts but did not select a new numeric line limit.
- Keep the current collection-to-note navigation, Back behavior, pins and
  shared adding flow. The earlier proposed Back-to-origin change for Notes was
  withdrawn at the developer's request. Do not move its + to the header based
  on the rejected earlier draft.
- Today retains quick inline writing rather than opening the full editor for
  every new note. The keyboard correction remains applicable.

### Full Routine page

Slice 4 is approved and implemented locally. Separate content-sized boxes reuse
the existing filtered inventory, shared creation panel and domain saves. Complete
editors retain drafts, reject stale sources and keep failed proposals open. Managed
occurrences reuse the Timetable editor; pending revision-zero source removal stays
unavailable until acknowledgement. Verification and device limits are recorded in
[Slice 4 evidence](USER_JOURNEY_TESTING.md#usability-slice-4-two-box-routine).

- Proposed layout: separate Habits and Tasks App Boxes with headings outside,
  content-sized boxes, and no additional glass frame around both. This is a
  deliberate replacement of Routine's single-frame geometry, requiring a scoped
  Design/Page rule and measurements. Other tool sizing contexts remain intact.
- Keep one shared + below both boxes. The adding panel stays shared with its
  Habit/Task choice; do not introduce separate forms or duplicate + controls.
- Remove repeated x/clear and Schedule controls from resting rows. The developer
  agreed that tapping wording should open one editor containing relevant wording,
  schedule and remove action. Keep completion directly available on the row.
- Preserve cues, identity, Week links, source restrictions, selected dates and
  complete drafts. Combined edits must save every changed field, including the
  relevant Timetable fields; reuse existing domain actions and editor lifecycle.

### Full Protocol page

The approved consolidation supersedes the disclosure layout: duration sits below
the phase title; both term groups are always visible, with 22px subheadings and
24px before their first row. Setup/editing are content-sized. One Edit replaces
Phases; global History retains records and older-phase account saving. Local
deletion/refill, top-bar errors and shared editor checks are recorded in
[evidence](USER_JOURNEY_TESTING.md#protocol-setup-and-active-editing-consolidation--2026-12-28).
Earlier proposal bullets below are historical where this decision supersedes them.

Slice 5 is approved for local implementation. Developer correction: the five
durations remain on one horizontally scrollable row with no visible scrollbar;
they must not wrap. Verification status belongs in Current Task/Journey Testing.
The approved design correction places the editable Monk Mode placeholder title
first, removes its visible field label and gives Negotiable a left shared-style
chevron. Local compiled-CSS correction checks now pass; remaining Slice 5 and
physical-device coverage is qualified in Journey Testing.

Target flow: **Open Protocol -> write terms -> choose duration if needed -> Start.**
The goal is cleaner presentation and fewer steps, not additional controls.

- With no running phase, show setup directly instead of a separate Start-a-phase
  entry screen. Opening setup alone creates no saved phase. Reuse unfinished work.
- Show the first required non-negotiable row without an Add tap. As a row receives
  text, reveal another empty row below it without moving focus. Empty rows never
  become saved terms. Remove the two large term-group Add buttons.
- Keep Negotiable collapsed until requested, then use the same writing-row
  behavior. Keep the optional phase name and existing seven-day default.
- Show all five duration choices (1/3/7/14/21 days), using the app's rounded
  rectangular selection treatment without the glowing Orange oval. No dropdown.
- Use one final Start action. Save the latest name, duration and all authored
  terms together, preserve entered work on failure, and prevent duplicate starts.
- Preserve unfinished setup and existing running-phase behavior, next-day wording
  changes, original dated terms/checks and deliberate sealing. Do not apply manual
  term-entry behavior to protected fixed-template terms.

### Protocol on Home

Approved and implemented locally on 2026-12-28. The heading uses the saved name
or Monk Mode; required terms carry faded N/N. See the
[current Home contract](PERSONAL_IMPRINT_HOME.md#home-protocol-stack--2026-12-28).
The earlier pending Slice 6 status is superseded by this result.

- Put a Protocol stack after Tasks and before Goals, reusing existing Home stack
  appearance, position control, gestures and motion.
- Show one dated term per card, non-negotiable first, preserving existing order.
  Check/Undo uses the same records as Today/full Protocol and stays on the card.
- Hide it when no phase applies. Keep sealed-day terms visible and read-only.
  Preserve Bone wording, existing completion rules and concise failure/retry UI.

### Opened Chapters, templates and Articles

**Explore's overall browsing UI stays unchanged.** The earlier suggestions to
shrink discovery cards, remove blank panels or change its rows are not this scope.

- Repair the opened readers' consistency. Source inspection found an Admin-styled
  reader wrapper, loose Back to Today/Explore links, and a separate Chapter complete
  paragraph beneath the player. These are source findings, not fresh browser proof.
- Use appropriate shared Page structure, typography, gutters, controls and action
  placement. Replace loose links with the standard Back control.
- Back returns to the opening screen, with Explore as fallback, preserving relevant
  return position. This reader decision does not change the retained Notes behavior.
- Remove the separate Chapter complete paragraph. After the final answer saves,
  keep automatic return to Explore instead of adding another Done step.
- Give Articles a consistent reading layout with natural scrolling. Align template
  questions, previews and adoption controls without removing authored questions or
  changing fixed terms. Preserve approved Chapter context exceptions.
- Preserve exact published versions, saved progress, explicit adoption, duplicate
  protection and retry behavior. No authored content or immutable version rewrite.

### Shared implementation contract

Before each implementation slice, inspect reference source and rendered behavior,
trace winning CSS including mobile overrides, and submit its exact files, expected
normal/empty/failure outcomes and checks for manual review. Include this contract map:

| Concern | Reference and owner |
| --- | --- |
| Outside headings | Today/Explore; outer heading wrapper owns alignment and title-to-box spacing. |
| Forms and lifecycle | Shared CreationPanel and corrected Timetable editor; panel owns padding, fitting, focus and closing. |
| Frames and movement | Existing Page/session engines own geometry/transitions; document Routine's two-box exception. |
| Actions and records | Shared buttons, checkboxes and domain actions own pending states, completion and durable saves. |

Preserve Geist, brand colors, approved context exceptions, 44px targets, account
separation, local-first saving and the 06:00 day boundary. Give each layout concern
one owner; avoid doubled padding and prose rules overriding action fields. Reusing
a wrapper includes its focus, draft, dismissal and navigation lifecycle. Performance
changes require a named measurement and before/after comparison.

### Verification and resumption

- Compare Feelings with Today at matching widths: computed sizing/style, scrolling,
  selected-date visibility and gesture isolation.
- Check keyboard entry from a scrolled-down page, long typing, field changes,
  dismissal/reopening and recovery in the installed Android app.
- Check Notes short/long content, existing navigation and failed saving.
- Check Routine empty/populated boxes, combined edits, complete draft recovery,
  non-default-date handoffs and retained paired-tool navigation.
- Check Protocol extra rows, optional terms, duration changes, reload, failed Start
  and duplicate prevention; Home check/Undo must agree with Today/full Protocol,
  including sealed and ended phases and day rollover.
- Check all reader types, Back/return position, Chapter resume/completion and
  template adoption/retry. Keep loading, failure and empty states distinct.
- Use compiled production CSS; measure typography, visible insets, targets and
  affected geometry. Shared-engine changes need their affected-consumer matrix.
  Choose the smallest useful checks and stop when their guarantees are established.
- Update owning design/behavior, bugs, journey evidence and continuity documents
  after each approved implementation slice. Report functional, design/interaction,
  installed-device and release evidence separately, with unmeasured states explicit.

**Next when resumed:** review the bounded Feelings scrollbar/date-sizing and
Android keyboard proposal against the current source and current work queue.
Phone-accessible candidate activation, publication and deployment require separate
authorization where needed. Saving this plan provides no implementation acceptance.

## Timetable consistency correction — approved 2026-12-27

Developer approved the audited local UI/UX correction scope. Before product edits,
the requested root-cause investigation and AGENTS prevention gate were completed;
see User Journey Testing's Timetable consistency root cause section.

Approved and implemented locally: save words/time/destination together for one occurrence;
retain complete move drafts; preserve selected-day/week context through Timetable
and Week; restore the shared 24px editor inset and 18px/700 action role; give date
entry a 44px target and the existing return-to-today treatment; remove locked type
choices and irrelevant one-time scope controls; put repeat scope beside relevant
settings; reveal required time and summarize chosen optional end/last dates;
compare relevant conflict fields including cues/identity/moves; connect dialog
names and the shared closing lifecycle. Preserve original-date receipts, past/
completed safeguards, source IDs, Week links and local-first saving.

Verification: focused combined-save and complete draft recovery checks, non-default
date handoffs, repeat/required/error/conflict states, and compiled-CSS measurement
of affected editor/control roles at 390/320px. Physical Safari/keyboard acceptance
and hosted activation remain separate. Local checks now pass; detailed results
are in [User Journey Testing](USER_JOURNEY_TESTING.md#timetable-uiux-consistency-corrections--2026-12-27).

## Timetable replacement — approved implementation, 2026-12-26

Completion follow-up approved and implemented locally on 2026-12-27: shared managed Routine/Week editing, explicit forward date moves with original receipts, exact-copy conflict choices and dated History details. Current verification and remaining phone/hosted gates are owned by Current Task and User Journey Testing. Earlier progress paragraphs below describe the foundation before these follow-ups.

Developer approved the clean first-version plan and requested implementation.
Replace active Log with Timetable while retaining old Log History/corrections.
Today combines current timed items, the next two, expandable later items and
all unfinished untimed habits/tasks in one Any time list. Earlier and done share
one collapsed disclosure. One plus opens action-first shared creation; time and
repeat settings expand only when used. Optional end/last dates and habit details
stay hidden until needed. Rows use shared glass/type/checkboxes without repeated
type labels, edit icons, individual cards, progress bars or explanatory copy.
Home gets a small Now section above existing untimed stacks. Timed habits appear
once. Overlaps show all current items; the clock changes current independently of
check-off. Repeats support selected weekdays and changes for This date or This
date onward. Unchecked plans stay on their original date, with deliberate moves.
Existing time cues remain unchanged until explicitly scheduled. Preserve Week
links, source snapshots, local-first/account separation, past plans and 06:00 days.

Progress: scheduling model and saving/sync foundation implemented. Isolated
Chromium covers offline reload, lost-response retry, second-browser restore,
conflict retention and account changes; SQL checks cover atomic creation and
ownership. Dated check actions/source projections now have a local-only gated
integration with model/shared-action fixture evidence. Mounted app integration,
the new screens, history and product browser acceptance remain unverified/pending.
See User Journey Testing for commands and limits.
Layout approval: developer chose Time above and explicitly removed the "Any time"
heading. Local-review Timetable/Today/Home and the shared editor are implemented;
mounted compiled-CSS creation/check/reload/Home/Timetable entry passes. Remaining
move/history/conflict and legacy editor paths stay qualified in Current Task.
No release/hosted activation authorized.

This is the shared backlog for unfinished UX discussions and proposed changes.
Keep related plans as sections here rather than creating a file for each planned
task. [Work plan](WORK_PLAN.md) owns delivery order; Design and the Page standard
own approved rules. Saving an idea here does not approve its implementation.
Existing dated implementation entries below retain their recorded status.

## Compact Feelings day journal — 2026-12-26

After auditing app-wide rules, developer requested restoring the shared 28px/700
question and 24px major gaps. The implementation's local compact type/gap overrides
are withdrawn; compactness comes from the journal and removal of redundant content.
Date parity and immediate optional-note focus remain in scope.

Local-review follow-up approved: match Today's date-cell corners/colours/type
and today marker; remove the visible note label and focus writing during the
Add a note tap. Accessible naming and draft recovery remain. This supersedes
the compact preview's Orange text/16px-pill and record-dot styling.

Developer approved the compact second preview and proposal items 1/3: refine
Feelings' check-in, replace its chart with individual daily score/time/note
entries, and align navigation including Gratitude's header Back. They chose a
scrollable seven-day strip with 44px targets for narrow phones. The preview's
sample text is fictional. No new storage or Gratitude-note behavior is included.
Natural downward growth replaces blank journal space; the compact frame floor,
24px gutters and shared Page engine remain. Model checks pass 7/7, final
compiled-CSS selection passes 7/7 and final journal hit-testing passes 1/1.
Build, final TypeScript and scoped lint pass. Physical-device acceptance remains
separate. [Evidence](USER_JOURNEY_TESTING.md#compact-feelings-day-journal--2026-12-26).
See Design for current anatomy. Month/Day expansion stays deferred below;
its chart-based proposal will need reconciliation with the journal if resumed.

## Deferred: Feelings Month/Day views — 2026-12-26

**Status: discussion only; implementation not approved.** The developer asked
to save this proposal for later and first review the Feelings and Gratitude
pages, including whether both should offer optional notes. The review takes
priority over adding time views. Existing implemented rules remain authoritative.

The saved proposal adds Month and Day alongside the existing Week chart. Week
remains the starting view. Month plots actual saved scores across dates with
sparse labels; Day plots scores by recorded time within the 06:00 Circle day.
Keep the existing Bone/Orange style and 0–10 scale, with missing data left empty.

Proposed navigation: direct Month/Week/Day choices, previous/next and return to
the current period; switching scale keeps the explored date. Crowded points
support tap-and-slide and keyboard selection. Selection shows the score beside
the dot and date/time in the date row. Check in uses the existing dial, records
the present and returns to the current Week. Empty periods show No check-ins;
loading offers retry and failed saves retain value/note. Unknown times remain
labelled rather than receiving invented chart positions.

Candidate files: reflect-feelings.tsx/css, feeling-history-model.js/d.ts,
tests/feeling-history-model.test.mjs and focused writing.browser.mjs cases,
plus owning product/design/record/architecture and continuity documents.
Proposed checks cover leap days, month/year and 06:00 boundaries, travel,
missing times, crowded points, navigation, touch/keyboard, empty/error states,
save/retry and compiled-CSS geometry/overflow at 390px and 320px.

The proposal kept saved notes without a reader. That boundary is now a question
for the higher-priority UI/UX review, not a settled rule for future work.
Account sync, Letters cloud recovery and cross-device enforcement remain
separate reviewed scopes. Nothing in this entry approves application changes.

## App-wide consistency and efficient entry — 2026-12-18

Protocol review follow-up, 2026-12-20: developer approved the 40/24/0/40/24px
Today hierarchy with 18px bold group titles and 18px regular terms, plus a
centered + for empty creation. Developer explicitly retired Orange checked-word
animation: keep words Bone in both preview and full Protocol. After a manual
End, today's box becomes empty with + while past dates/History retain records.
This supersedes earlier typography/word-fill descriptions for this scope;
Design and the latest Decision Log entry own the current rules.

Approved follow-up 2026-12-20: Today's section headings receive still Bone
chevrons; Home stack titles remain passive. Fix the position counter's
disabled-opacity flicker. The Today Protocol preview follows the selected date,
with separate term groups and current-unsealed-day check/Undo. Empty dates show
“No Protocol for this day.” with an appropriate setup/tool action. The approved
24/12/8/24/24px group rhythm is owned by Design. Home Protocol and Deep Thoughts
previews remain separate plans. The older suggestions below retain their
historical status except where this approved slice explicitly supersedes them.

Selected 2026-12-20 after a clickable comparison: replace shared completion
faces with the square drawn-check option, using an Orange checkmark. Preserve
the press feel, align its sinking shade and remove checkbox background filling.
See [Design](../DESIGN.md#frame-and-controls). Home stack layout/motion was
subsequently approved for implementation using existing stacks, a position
control and 320ms guarded travel/height settling. Protocol/Deep Thoughts preview
placement remains discussion.

**Current status, 2026-12-20:** developer marked Faster entry complete and
approved the existing typography role table as the default across functional
app surfaces, preserving explicitly approved context exceptions. Note pins do
not need an Orange change; existing per-context colors remain, including the
opened-header Bone exception. These choices are now owned by
[Design](../DESIGN.md#functional-app-typography), not an unselected proposal.

Task/Activity initial focus, Body-first Today Note and action-first Routine
creation use caret-only fields. Today capture is now inline with Add/Enter
for Task/Activity and quiet Note autosave/Done. Today's three outside headings
and matching shortcut dots have local evidence, as do the four-part fixes for
inline targets, read/edit metrics, tool headings and Home validation type.
[Audit and verification](USER_JOURNEY_TESTING.md#uiux-consistency-audit-and-today-outside-headings--2026-12-19).
Later outside-tap/plain-action and physical-phone acceptance gaps retain their
own records. This is not a fresh app-wide rendered audit or approval for direct
Add habit, additional outside titles, History/Trash or Reflect implementation.

### Developer's goals and ideas

- Make typography, spacing, alignment and UI/UX consistent across the app.
- Establish enforceable defaults, with deliberate exceptions.
- Today's Tasks & habits, Note and Log section titles now sit outside their
  App Boxes, like Explore. Broader outside-title placement remains unselected.
- Reduce steps to record tasks, habits, notes and Log activities. Immediate
  typing is implemented for the approved Add/New paths; direct Add habit on
  Today remains an optional unselected addition.
- Keep unfinished UX plans together here instead of creating a file per task.

### Read-only findings

Source review on main at `fff023d` found a detailed shared contract in
[Design](../DESIGN.md#shared-tool-contract---2026-11-11), the
[Page standard](../app/os/APP_SESSION_STANDARD.md) and shared app tokens.
Dated feature rules and repeated CSS overrides make the current defaults harder
to follow. This was a source review, not a new rendered app-wide audit.

The original review found Quick Note focusing its optional Title and Routine
creation focusing Close. Those paths were replaced by the approved Body/action
focus work. Today still has no direct Add habit. Native-phone keyboard coverage
retains its recorded limits.

The six-tool browser matrix exists in `tests/writing.browser.mjs`, separately
from the default `npm test` selection. Its general typography audit checks
allowed sizes, weights and font family; that alone cannot establish that the
same semantic role uses the same metrics across screens.

### Shared visual rules

- Outside titles are approved for Today's three named sections and existing
  Explore rows. Broader overview placement remains a proposal. Content titles,
  chapter questions and Protocol names stay in their approved contexts.
- Keep the opened tools' existing shared Page anatomy and distinguish overview,
  opened-tool and compact/chapter geometry.
- Reuse Geist, the existing brand palette and the approved
  [functional app role table](../DESIGN.md#functional-app-typography).
  Preserve the documented older Chapter, compact Note preview and bottom
  navigation exceptions. A source override alone does not approve an exception.

- Use 24px shell gutters, 24px inner box padding and 24px major-section gaps.
  Smaller gaps have named shared values. Measure visible text/icon edges as well
  as control bounds; preserve at least 44px targets.
- Reuse the shared frame material, radius, buttons, checkboxes, menus, creation
  panels and motion engines. Overview sections grow with content.
- Record each exception's surface, reason and approval. Matching roles should
  match across screens; different roles need not look identical.

The defaults and documented exceptions are approved. This does not certify
every existing screen or authorize a broad restyle; further mismatches need a
demonstration and a concrete reviewed slice.

### Efficient-entry behavior and remaining idea

The approved entry paths are intent-based: the selected Add/New/Edit paths
open ready to type; browsing a tool or checking off an item does not request
text focus. The Page standard owns their exact behavior.

| Intent | Initial focus / status |
| --- | --- |
| Add task | Task wording |
| Add habit | Routine creation focuses Habit action; a direct Today action remains unselected |
| New note | Body, with Title optional |
| Add Log activity | Activity, with hour available to change |
| Edit wording | The field the person tapped |
| Browse a tool or complete a habit | No text-entry focus |

The approved entry path allows typing after Add/New without another field tap.
Task/Activity accepts with Add/Enter; Note autosaves and Done finishes entry.
Preserve existing drafts and save contracts: empty input creates no record,
failed saves retain words and offer retry, and closing retains the draft.
Consider a direct Add habit action on Today to remove navigation through
Routine; this is a separate unselected addition.

### Enforcement and verification

Consolidate the existing `DESIGN.md` rather than adding another competing rule
file. Align `APP_SESSION_STANDARD.md` and the development workflow with it.
Shared components and role tokens should own defaults, with explicit exceptions.

The earlier proposal for a blanket required consistency command is superseded
by the approved [focused workflow](DEVELOPMENT_WORKFLOW.md#choosing-checks).
Compare actual semantic roles and changed states on affected surfaces; a list
of allowed font sizes alone is insufficient. Shared changes cover affected
consumers with the existing tool matrix where applicable. Use compiled CSS
for final visual checks and add widths, growth, preferences or recovery cases
when affected. Real-phone keyboard acceptance remains separate from autofocus
source attributes or desktop Chromium.

**Remaining choices:** outside-title scope beyond existing Today/Explore rules,
whether to add a direct Today Add habit action, and the exact files/checks for
any further demonstrated mismatch. Broad global rollout is not implemented or
verified by the role-default decision. History/Trash's approved first slice is
recorded below; Reflect remains separate planning.

**Next action:** choose the next bounded item. Do not repeat completed entry or
type/target fixes, or add a mandatory broad suite. Any new code change still
requires a concrete reviewed scope; no commit or deployment is authorized.

## History and Trash redesign — 2026-12-18

Discussion saved: 2026-12-18, Asia/Bangkok.

### Status

On 2026-12-20 the developer approved implementation of the bounded global page,
then specified entry from Today's shortcut menu and removal of individual-page
History/Trash interfaces after the global flow worked. This supersedes the
earlier **"dont implement it yet"** instruction for this slice. No deployment,
schema, migration or new non-writing recovery is included.

Implemented locally: `/os/history`, day boxes and combined filters; existing
writing editing/recovery; Routine completions, Log corrections, Protocol records,
Week reviews/legacy-goal management and authored Athena editions. Old per-tool
entry interfaces are removed, preserving primary tools and backing records.
[Design](../DESIGN.md#global-history-and-trash--2026-12-20) owns final dimensions;
[verification](USER_JOURNEY_TESTING.md#global-history-and-trash--2026-12-20)
owns bounded evidence and gaps. The developer subsequently dropped planned
Trash/Restore for Routine, Protocol, Log and Week on 2026-12-20. Trash stays
limited to writing; this work is removed, not deferred. Their saved records
remain reviewable in History under existing visibility/archive rules, with
current removal/archive behavior unchanged. Draft/sync/account/device recovery
requirements remain separate.

The latest direction replaces the earlier proposal to improve separate
tool-specific History and Trash screens:

> "we should just make history and trash a one full page, containing
> information across the app."

Use one full-page History and Trash area across the app as the working direction.
The layout and browsing decisions below were approved for saving on 2026-12-20.
Exact dimensions and Today entry are settled. Non-writing Trash/Restore is no
longer planned following the developer's later decision.
Do not silently interpret "across the app" as either only the original six
tools or every other domain already being approved for new deletion behavior.

### Priorities and confirmed preferences

### Agreed layout and browsing — 2026-12-20

The following direction is implemented in the approved first slice above.

- Use boxes by day, with records in chronological order and Recent first as
  the default. Each record has its own row; Routine and Log remain separate.
  Use thin Orange dividers between rows and show each date once per day box.
- History includes records already agreed to be reviewable across the app,
  rather than only the original six tools. Shared records appear once. Existing
  visibility/privacy limits remain: waiting letters stay hidden and preservation
  alone does not restore retired Chapter/declaration navigation. Planned domains
  remain planned. History inclusion grants no new Trash or deletion action.
- History and Trash titles sit outside the App Boxes. Find and Trash use icons
  in a glass pill outside the boxes, on the title row. Align the title and pill
  with the outer App Box edges and center them vertically. Design owns the
  52px pill, 44px targets and 20px icons; Back sits above the title row.
- Type and Sort by sit side by side in their own filter App Box. Find reveals
  the search field inside it. Type and Sort by controls and opened menus use
  shared glass. The opened Type menu uses two equal columns where labels and
  touch targets fit, falling back to one column when necessary. Sort by stays
  one column. Selected menu options use Orange text only, without checkmarks;
  retain accessible selected-state semantics. This is not a task-checkbox change.
- Find and Type combine. Sort by supports Recent first, Oldest first and Date;
  Date switches the page to date browsing. Support a single day or a start/end
  date range. Equal endpoints display one date, not the same date twice.
  Opening a record and returning preserves browsing choices; History and Trash
  retain separate filter state.
- The filter App Box expands/shrinks when search or date controls appear or
  disappear. All boxes reuse shared App Box entry and structural resize behavior,
  including the existing 600ms growth engine and reduced-motion endpoints.
- History supports deliberate, calm browsing. Efficiency here means clear
  navigation and low mental effort; writing capture retains its immediate-entry
  priority. Do not add repeated labels, routine feedback or unnecessary controls.
- [Design](../DESIGN.md) owns exact typography, spacing, alignment, glass and
  motion values. This plan records the explicit History/Trash outside-title
  direction; it does not silently broaden other surfaces' heading rules.

The implementation reuses current saved dates/source helpers and the 06:00 day.
Trash uses existing writing attribution and recovery only. Proposed non-writing
Trash units, dates and Restore contracts are dropped; existing compatibility
and sync requirements remain.
No planned domain is created as a placeholder. This slice does not approve
Reflect implementation, personal migration, release or deployment.

### Earlier confirmed domain preferences

Historical discussion: the non-writing Trash/Restore preferences below were
superseded by the writing-only Trash decision on 2026-12-20. They are not
outstanding work; unrelated Home/Today preferences retain their own status.

- Efficiency means fewer taps, faster finding and editing, and clearer screens.
- Review began with Notes, Deep Thoughts, Routine, Protocol, Log and Week,
  especially their inconsistent History and Trash presentation.
- Design Trash and Restore for Routine, Protocol, Log and Week as well as
  improving the existing writing recovery views.
- Routine should support both whole habits/tasks and individual dated
  completions through clearly separate actions. In the reviewed question,
  moving a whole item to Trash hides that item and its history until restored;
  removing a dated completion affects only that occurrence.
- Week should support individual tasks, saved weekly reviews and legacy goals.
  Calendar weeks remain date navigation rather than whole-week Trash bundles.
  A task shared with Routine has one record and one Trash entry across views.
- Deep Thoughts is not needed on Home. Its presentation in Today remains part
  of this discussion.
- Home Protocol should resemble the existing compact habit/task stacks, with
  one term visible at a time. There is only one active phase. No date or day
  count is needed in that Home view.
- Further improvements are welcome for discussion; that invitation does not
  select every suggestion below or authorize implementation.

### Suggestions discussed, not a final specification

The non-writing Trash/Restore suggestions in this list were dropped on
2026-12-20 and do not require further recovery design.

- A common full-page structure, consistent Back control, heading position,
  spacing, readable dates, previews and immediate empty states.
- Show a short answer excerpt in Deep Thoughts history, rather than only the
  question. Preserve its existing direct tap-to-edit behavior.
- Keep useful excerpts in Notes Trash. Whether the new global area changes
  the existing Notes collection remains open.
- Reduce unnecessary disclosure levels in Week and Protocol history.
- The earlier search/date alternatives are superseded by the agreed Find, Type,
  Sort by and date-range direction above; detailed domain date semantics remain open.
- Make Home section headings open their tools and show a small stack-position
  indicator. These are suggestions, not confirmed additions.
- Allow Protocol term completion and Undo in the Home stack, keeping editing
  and the day seal in Protocol. Exact interaction and sealed-day states still
  need review.
- Give Deep Thoughts and Protocol visible previews in Today. A question should
  resume its exact draft or saved answer. Selected-day behavior, order, size,
  question choice and empty states remain open.
- Possible new Trash units: a finished/ended Protocol phase with its terms and
  records; a Log activity block with its moments. These units were proposed by
  Codex and still need explicit review.
- Restore should preserve identity, original dates and shared links. A past
  phase should remain historical rather than restart. An old task should not
  silently move to today. Exact reactivation and scheduling rules remain open.
- Trashing/restoring a saved Week review should not replay or undo its earlier
  Protocol outcome. Linked legacy-goal/task recovery still needs a concrete rule.

The earlier two-step suggestion (shared UI first, new recovery behavior second)
is superseded: the global page is locally implemented and non-writing
Trash/Restore has been dropped.

### Current implementation and review evidence

Source inspection found existing writing Trash/Restore, Routine completion
Record and definition archives, Protocol past phases and archival Remove,
Log history/text corrections, and Week activity/review history. These are
different existing lifecycles, not one implemented global Trash system.

An isolated synthetic fixture using the actual components and development CSS
was reviewed in Opera with a 390 by 844 viewport override. Observed views
included Notes Trash, a populated Deep Thoughts history/editor, Routine Record,
Protocol Past phases, Log History, Week History and Home. The override was
reset and the fixture server stopped. The fixture did not use the owner's
account or records. No application source was changed.

Observed issues include different heading positions between writing and
Log/Week history, no answer excerpt in Deep Thoughts rows, different Routine
history anatomy, and an extra Saved weeks disclosure even in the empty case.
Tapping a saved Deep Thought already opens its editor directly; an earlier
read-then-edit assumption was corrected during the review.

This was a bounded design review, not acceptance testing. Other populated
histories, new Trash/Restore paths, compiled production CSS and physical-phone
behavior were not verified. Existing ResizeObserver notices recurred in the
fixture; no new cause or fix was established.

### Retained constraints

Follow [Design](../DESIGN.md), the
[Page standard](../app/os/APP_SESSION_STANDARD.md), the
[record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#trash-permanent-deletion-and-retention)
and [writing sync](ACCOUNT_WRITING_SYNC.md). A new global surface does not
automatically change existing lifecycle or evidence contracts.

Preserve local-first writes, account ownership, immutable history and the 06:00
day. Log's cleared state and saved Week reviews do not become recoverable Trash
entries. Existing archives keep their current meaning. The decision to drop
non-writing Trash/Restore does not change account-level deletion, current
removal/archive actions or sync/device recovery requirements.

**Next action:** review the implemented global page and its recorded navigation
warnings/device gaps. No non-writing Trash/Restore design or implementation
remains queued. Further changes need a concrete approved scope.

## Week add/edit panel follow-up — 2026-12-13

Approved and implemented: bottom primary Add task opens Routine’s shared panel; tapping task wording uses the same panel for renaming/moving with one Save changes. Two top rows retain Back/ellipsis and week navigation; menu contains History/Return to this week. Visible/menu edges follow 24px anchors, task gaps are removed beyond 44px targets, and +N more sits under the task preview.

## Compact Week refinement — 2026-12-13

Approved single Add task/Done session, date-heading selection, compact previews and one ellipsis filter menu. Updated December 19: visibility controls use Bone in both states, with open/slashed eyes instead of color to show visibility. No new goal system or scheduling model.

## Week simplification — 2026-12-13

Approved for local implementation: seven-day inline task planning; remove main Goal management and duplicate day/record/move interfaces. Existing goals remain through History → Previous goals. A future goal experience around desired life changes is only an idea, not implementation scope.

Collected on 2026-12-08. These are options for future developer review.
The two chosen Home designs are in the [Home spec](PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08).

## Developer review ideas - 2026-12-12

These are recorded requests for planning; no replacement designs or added
features are chosen in this slice.

- **Personal Imprint:** The developer measured about 1 minute 40 seconds from
  Imprint creation to Home on the live app. First-artwork timing, exact start
  boundary, phone and browser are unrecorded. Reconsider how a personalized
  Imprint is prepared and presented; a new presentation is not decided.
- **Week:** Its relationship with Routine feels repetitive. Plan a distinct
  purpose before changing shared Week/ Routine records or completion behavior.
- **Feeling dial:** Redesign the onboarding dial before extending feeling
  check-ins elsewhere.
- **Reflect shortcuts:** Consider a Home-style + with feeling and gratitude
  check-ins. Feeling follows the dial redesign; gratitude wording, fields,
  history and save behavior need planning.
- **Today:** Plan a UI/UX redesign. Moving its date/greeting to Home is the
  separately approved change, not the complete redesign.
- **Brand palette:** Review existing color roles before testing an optional hint
  of blue, then consider light/dark mode. Blue must earn its place; no additional
  token or theme change is approved. The December 19 approved slice makes
  password/Week visibility controls neutral, keeps the Orange dividers, and adds
  shared accepted-state Note pin motion. Broader palette work remains discussion.

## Today

**Selected 2026-12-19–20:** the three capture actions show a centered + at each
App Box's bottom, retaining accessible names. The developer subsequently
approved inline entry and quiet Note autosave: task/activity stays ready after
Add/Enter, Note Done finishes after local acceptance, Close retains unfinished
task/activity drafts. This replaces the earlier retain-panels boundary.

### Next tasks from localhost review — 2026-12-12

The developer subsequently approved the concrete seven-item code, test and document proposal. The local implementation and verification status are recorded in CURRENT_TASK and USER_JOURNEY_TESTING. The original requests below remain the review checklist; physical-phone acceptance and publication are separate.

The developer explicitly requested recording these as the next work. This is a requested follow-up queue, not a claim that the current candidate is accepted or that these changes are implemented. Prepare the concrete implementation scope and verification for review before editing app code.

1. **App Box material:** The developer reports the Today boxes do not look like the other liquid-glass App Boxes. Match the actual Notes page reference, including rendered blur/material; CSS declarations alone do not establish a match.
2. **Completion animation:** Checked items currently disappear immediately. Keep them visible through the shared checkbox animation and reuse the existing checked-word/text animation before moving them into Done. Inspect the existing Routine behavior and timings rather than inventing another animation.
3. **Header actions:** Make Manage, All notes and Open Log white instead of Orange.
4. **Note wording:** A note created through the preview appears Orange. A note's title and content must always be white in preview and full-page reading/editing.
5. **Consistent creation panels:** Add task, New note and Add activity should each open a small Page from below, matching Routine's existing habit/task creation interface and entrance/exit animations. Reuse that interface and motion with different contents for the three destinations, rather than the current inline composers. Preserve drafts, explicit destinations, local acceptance and failure recovery.
6. **Direct pin control:** The Note options menu is obscured by the Log App Box. Remove the ellipsis menu from the Note preview and full-page note. Replace it with a white pin icon. Clicking pins the note and turns the icon Orange; clicking again unpins it and returns it to white. Preserve the device-local, account-separated pin contract.

   Current color scope, 2026-12-20: the developer declined an Orange pin change.
   Preserve existing context colors, including the opened-header Bone exception;
   [Design](../DESIGN.md#today-and-week) owns that settled scope.
7. **Remove bottom tool links:** Remove the labeled Notes, Deep Thoughts, Routine, Protocol, Log and Week links at the very bottom of Today. The developer will choose another access method later; do not invent a replacement now.

Verification should include visual comparison with Notes, intermediate checkbox/text animation frames, the three creation panels and their draft/retry paths, white note wording after preview creation, pin/unpin and account separation, and the shared mobile tool matrix. These reports remain open until reproduced and verified after implementation.

The developer chose the [interactive Today and Week design](TODAY_WEEK_REDESIGN.md) on 2026-12-12 and authorized implementation. The remaining bullets below are additional ideas and do not expand that scope.

- Try a small first change to the existing layout. Move Routine to the top
  and make the preview checkboxes work directly.
- Try a vertical **Due today** list with a **See all** link. Show quick
  writing and Log actions and an active Protocol below it.
- Compare grouping by Habits and Tasks with Morning, Later today and
  Anytime, using the person's saved times and cues.
- Show each habit's cue beside its action.
- Fold finished rows into **Done today** and let people revisit a checkoff.
- Let a person pin one item for the day.
- Offer **Move to tomorrow** with Undo on a one-time task.
- Let a person pause a habit until a chosen date and keep its past record.
- Let people reduce a rarely used preview while retaining a tool link.
- Give an empty Today a clear way to write or log something.

## Log

- Put **This hour** first with **Log an activity** or **Add moment**. Show
  recorded hours below in **Earlier today**, with **Show all hours** and
  **History** available.
- Offer a few recent activity labels to fill in and edit before saving.
- Label usual activities separately from saved records.
- Collapse consecutive blank hours into one expandable time range.
- Offer previous and next hour within the current Circle day in the editor.
- Fold moments under their activity and show how many there are.
- Let people name a saved day from History and display the date beside it.
- Offer an optional **Look back at today** with recorded activity and one
  question. The person can save their answer as a note.

## Writing and editing

- For Quick Add, consider defaulting a one-time task to today with an optional
  Week goal link, confirming a habit's repeat schedule in the sheet, and
  showing the destination week before saving a goal. For Log, show the
  selected hour and offer **Add moment** when that hour has a main activity.
- After a quick Note save, return to Home. If a quick save fails, keep the
  text and offer **Try again**. Confirm the save behavior in the Home spec.
- Offer **Add another** after saving when a person wants to add several items.
- Offer **Today**, **Tomorrow**, and **Pick a date** during task creation.
- Describe the selected repeating schedule in one sentence before saving.
- Let people edit one field, such as a due date or cue, from the item.
- Reopen a draft in the Add sheet, including its selected destination, and
  offer a deliberate **Start new** action.
- Let a person create a task from text in a note and keep the original note.
- Offer search inside Notes and Log. Show the matching words and date and open
  the exact result.
- Give empty Notes a visible **Write a note** action.

## Home, navigation and feedback

- Pair the Imprint with one due item and an immediate Undo after checkoff.
  This was an earlier Home layout option before the developer chose stacks.
- Offer **Continue writing** for an unfinished draft or **Check in** for a
  deliberate feeling entry.
- Let people choose a personal Home shortcut such as writing, logging or
  checking in.
- Open the exact note, Week step, or Log hour tapped in a preview.
- Return to the same row and scroll position after closing an editor.
  Leave completed rows visible long enough to use Undo.
- Keep ordinary saves quiet. Provide a clear, checkable status when a record
  has saved on the phone and is still waiting for account sync.
- After time away, show the current day with an optional route to earlier days.

## Reflect expansion and discussion history

The December 18–20 discussion is retained below as history, with later
implementation notes. The current-status summary above and
[Product](PRODUCT.md#the-experience) distinguish delivered behavior from proposals.
The original two-panel overview is no longer the current composition.

### Agreed Reflect direction — 2026-12-19

**Status and approval:** the developer requested saving the agreements from the
December 18–20 discussion, most recently on December 20. This is a planning save,
not a completed implementation
specification or authorization to edit application code, migrate/archive personal
records, activate services, stage, commit or deploy. Continue resolving the open
choices one by one, then prepare and review a concrete implementation proposal.
Saving this direction does not change the current Design or Page standard.

#### Purpose and hierarchy

- Reflect helps the person see patterns and changes across time. Its main value
  comes from looking, comparing and remembering, with little extra input.
- Today remains the main place to record daily life. Reflect must not become
  another Note page with a different title or duplicate Today's current feed.
- Explore supplies authored ideas, Chapters, questions and practices to try.
  Reflect revisits the person's own records. Athena offers a perspective and
  conversation; factual displays must not silently become her interpretations.
- Athena is the main selling product. She stays first, with the strongest action
  and enough room for a short curated preview. Talk to Athena opens the ongoing
  conversation; Readings is a separate, quieter destination. Follow the
  [Athena foundation](ATHENA_FOUNDATION.md#conversation-readings-and-curated-preview)
  for the planned preview, first encounter and conversation boundaries. A visit
  is not a reason to manufacture a fresh insight, and ordinary record saves do
  not request an AI response.
- The agreed starting composition is Athena, then the personal time views
  (Feelings, Looking back and Gratitude), with Letters through time accessible
  below. Letters can stay compact and become more prominent when one is ready
  to open. Exact sizes, heading placement and previews remain for visual review.
- Period controls belong with the personal records. They do not change Athena's
  conversation or pretend that a scheduled letter belongs to the selected month.

#### Shared visual and interaction direction

Use [Design](../DESIGN.md), the [Page standard](../app/os/APP_SESSION_STANDARD.md)
and [brand tokens](../app/brand-system.ts): Geist, Ink/Bone/Orange/Charcoal, the
existing glass, neutral shadows, 24px anchors and section gaps, shared controls
and accessible targets. Reuse the actual Circle header and joined icon-and-label
navigation. Keep content growing naturally and frames stable during Page travel.
Do not impose the six opened tools' full-page minimum on compact Reflect views.
Outside overview headings remain a separate proposal, not a new approved default.

The viewed generated images used fictional data. They explored the overall page
and calendar/trail alternatives; their header approximations, sample counts,
dates and styling details are not production specifications or runtime evidence.
The first mockup placed Athena too low; the agreed hierarchy above corrects that.

#### Feelings: preview first, check-in one step away

One Feelings App Box has two Pages, with the chart preview showing first:

1. **Preview:** show recorded feelings across time with Month/Week/Day controls.
   Start the time view on the current week. Tapping an individual point reveals
   only its number beside that dot (December 21 simplification). Original notes
   and timestamps remain stored. Check in turns the same App Box
   to the dial. Keep missing observations visibly missing; no fabricated points,
   automatic explanation or assumption that an unrecorded day felt bad.
2. **Check-in:** ask How do you feel right now? with the dial as the main action.
   Allow several timestamped moments in one day. No answer is selected
   automatically; moving the dial alone does not save a record. Orange Add a note
   expands an optional text field near the primary action. Save
   accepts the value and optional note together and returns to the chart. A failed
   save retains the selection and text for retry. Back creates no saved moment.

Saved answers and their notes have no edit or deletion action. An unfinished
selection and optional note stay as a private recoverable draft across leaving
and reloading. Only Save creates the saved moment; the draft stays out
of the chart and Athena's context. An answer describes that moment, not the whole
day or the person's worth. These tool UI decisions do not redefine account-level
data/deletion rights or the remaining recovery/sync contracts.

A new feeling check-in records the present moment, even while browsing an older
period. After an accepted check-in, return the history to the current week so the
new record is visible. Choosing an old period never silently backdates a save.

Quiet orbit is accepted and the device-only multiple-moment Reflect path is
implemented. The onboarding answer is projected once alongside new records.
Cloud recovery and the earlier planned Home entry remain separate work
in the [onboarding contract](ONBOARDING_SPEC.md#preview-and-feeling-behavior).
This save does not change onboarding, enable daily popups or create a second
independent copy of the same check-in.

#### Gratitude: one small action, then quiet history

The exact reminder is **Tap when you're grateful.** The Gratitude App Box has
two Pages, with the check-in Page showing first:

1. **Check-in:** tapping the main touch surface records a gratitude moment's
   time. No text, category, rating, questionnaire or follow-up is required. The
   pause itself is useful; gratitude is not a daily task to finish.
2. **Your moments:** a separate footer cue turns the same App Box to its visual
   history. Back to gratitude returns to the touch surface. Visible controls
   provide access; swiping can provide the equivalent shortcut through the shared
   gesture engine. Browsing, navigating or swiping must not record gratitude.

Each accepted tap starts a calm wave at the actual touch position. The wave
spreads outward, stays clipped inside the Gratitude App Box and fades into
stillness. Wording stays still. The initial visual suggestion was a soft Bone
wave with restrained Orange warmth; exact appearance needs visual review.
Reduced motion needs a quiet direct acknowledgement instead of travelling motion.

Use the wave and settling period as the quiet pause before another tap can
record a moment. Extra taps during that period do not create records or restart
the animation. Start with this pause alone: no third-tap question, visible timer,
warning, streak, target or reward effect. About three seconds was discussed as a
visual trial, not a fixed approved duration. Animation acknowledgement is not
proof of a successful save; failure/retry remains to be specified. Accepted
gratitude moments have no Undo or deletion action. The quiet pause handles rapid
repeat taps; it does not introduce another confirmation or recording step.
New moments record the present, and accepted check-ins return the history to the
current week rather than leaving it on an older browsed period.

#### Gratitude time views and navigation

The developer wanted compact layers with consistent but slightly different
visuals, rather than displaying every scale at once. The agreed starting point:

| View | Role |
| --- | --- |
| Month | Show which days contain moments; one quiet mark per day, with no stronger mark for a higher count. |
| Week | Show moments distributed across seven days, with more detail than the month. This is the initial history view. |
| Day | Position moments by time; individual saved times are available on selection. |

Keep Month/Week/Day available as direct scale choices, alongside previous/next
period controls. A person may tap deeper or jump to a scale without repeatedly
climbing a hierarchy. Preserve selection and return position on Back. Exact
Week/Month forms, density handling and the transition between scales still need
visual review. Do not treat the earlier calendar or seven-clock mockup as chosen.

**Day clock agreed on December 20:** use one clean Bone circle with Orange marks
for saved moments. Keep the Circle day starting at 06:00 internally, but show no
hour labels (00:00, 12:00, etc.), axis ticks, hands or progress indicator. Selecting
a moment shows only its time, such as 4:15 PM. The selected date already appears
above the clock and is not repeated in its centre. Remove duplicate Back/Week
navigation and explanatory copy; keep only useful date/scale controls and one
return path. The generated clean Day study was accepted as a visual direction,
not implemented code or measured geometry.

The matching Week study with seven small clocks and the Month calendar study
were rejected. The developer wants something more unique and efficient. A single
circle changing scale and a continuous thread were subsequently suggested, but
neither has been selected. Continue that discussion without assuming that every
scale must be circular or that all alternatives will be built.

Moments are the records reached through these views, not a separate overview
layer. Hour does not need a separate screen in this starting direction; individual
times are reached within Day. The clean Day clock is now chosen; calendar,
chronological trail, month ribbons, field of dots and a shared feeling/gratitude
timeline were other brainstormed alternatives, not chosen implementations.
Year views are not
settled. Gratitude contains timestamps, so it can show when the person paused;
it cannot recover what they appreciated or prove a cause for a feeling change.

#### Looking back, letters and existing declarations

**Looking back — deferred on 2026-12-19.** The developer requested recording the
discussion and moving on. It remains a possible Reflect use case, not a settled
feature specification or a prerequisite for continuing the other discussions.

- The desired experience is to encounter personally meaningful things from a
  past period and feel reflective or nostalgic, rather than see everything that
  happened. Reuse existing records without another writing or recording task.
- Combining rediscovery with a deeper comparison path felt useful, but the
  developer wanted to explore further before settling the experience.
- The app and developer cannot know which moment will matter to a person.
  Significance can emerge only when someone encounters an ordinary old detail
  after life has changed. Do not label a selected record important or infer its
  personal meaning merely because it is long, frequent or completed.
- The proposed Remember this action was rejected as forced. The experience must
  not depend on users choosing in the present what they will want to remember
  later or maintaining a curated memory collection.
- Other ideas discussed included revisiting a day, then-and-now comparison,
  recorded beginnings/endings, following a saved activity across time, another
  older moment and the same period in an earlier year. A small glimpse with
  surrounding saved context was the latest suggestion, not a chosen algorithm.
- Selection is the central unresolved problem. Eligible records, how glimpses
  are chosen, period navigation, contextual detail, comparison, sparse states
  and whether this becomes a launch feature all remain open. Timestamps alone
  cannot supply an unrecorded story; no source or emotion may be invented.

History finds a record; the intended value here would be recognition and
reflection. Athena's interpretation stays distinct from original evidence.
Leave this area deferred until the developer explicitly resumes it.

##### Letters through time

December 21 follow-up: developer approved a writing cleanup after reviewing the
live page. Full-width fields, an 18px bold optional title, three-line empty body,
Open on scheduling grouped above Seal letter, and a plain invitation row replace
the initial composer layout. Existing letter lifecycle rules remain in force.

**Device-only baseline approved and implemented, 2026-12-21:** the reviewed
interactive preview supplied the baseline. The developer chose device-only
storage and allowed title-only letters, then explicitly approved implementation
and records. Reflect now uses the shared shell/Page/button engines, local draft
recovery/clearing, confirmation, hidden waiting state, current-local 06:00
delivery, received readers and the cross-page top notice. One unopened letter
blocks another on this device. This supersedes the planning-only status below
for that bounded local slice. Cloud/cross-device enforcement, explicit sharing,
account deletion integration and physical-device acceptance remain separate.
Current implementation contracts are in Product, Design, Page standard,
Architecture and the record contract; dated verification belongs in Journey
Testing. Saved historical discussion below retains its original context.

**Agreements saved 2026-12-19 and updated 2026-12-20.** The developer requested recording the following
letter decisions. These are future product behavior, not delivered functionality
or authorization to implement. The letter is a quiet encounter with one's past
self, not a goal deadline or progress grade. Receiving matters more than composing.

**Writing and drafts**

- Use a compact Letter Page within the existing App Box. Provide an optional
  title, the letter text, one tappable date and the primary Seal letter action.
  Let real content grow the App Box downward; do not add an inner text scroller
  or shrink type to force a long letter into a fixed preview.
- Default the date to tomorrow. Show the date itself, for example 25 Dec 2026,
  without a Deliver on label or other unnecessary explanation. Tapping it offers
  one month, six months and one year shortcuts plus Choose a date. The person
  may choose any future date; no minimum waiting interval was chosen.
- Title, body and chosen date recover automatically when an unfinished letter
  is closed or reloaded. No separate Save draft action is needed. Only Seal
  letter schedules delivery. Backspacing the title and body until the draft is
  empty discards it; there is no separate Discard/Delete action. An empty draft
  is not a scheduled letter. Drafts stay outside Athena's context. Device/cloud
  draft scope, durable clearing and conflict behavior still need a contract.

**Sealing, waiting and the next letter**

- Seal letter requires one final confirmation, with a way to return to writing.
  The confirmation may show the chosen date before the letter disappears into
  the waiting state. Its exact wording/layout still need visual review; another
  routine save confirmation is not being added to other tools.
- Only one sealed letter may wait at a time. Once sealed, its contents cannot
  be opened or edited before delivery. Sealed and received letters have no
  deletion action; received writing remains read-only. This is a letter-tool UI
  rule, not a change to the existing account-level data/deletion contract.
- Hide the waiting letter's title, delivery date and scheduled envelope from
  the active Reflect experience. No countdown, reminders, waiting status or
  new-letter invitation should keep bringing it to mind. The developer wants
  the person to forget about it and later experience its return as a surprise.
- The person must open the delivered letter before writing the next one.
  Delivery alone does not unlock the next letter. A dismissed notification does
  not count as opening it. Previously opened letters remain accessible.
- This supersedes the earlier suggested pending-letter preview and a visible
  scheduled-envelope list. Do not add another draft/composer path that bypasses
  the one-letter cycle. Exact collection/navigation layout remains to be reviewed.

**Delivery and the shared top notification bar**

- Deliver inside Reflect only: no email delivery or email notification.
  Make the letter available at 06:00 on its chosen date, using the Circle-day
  boundary in the person's current local timezone, including after travel. It
  does not stay tied to the timezone where the letter was sealed. Durable
  scheduling, offline return, clock changes and cross-device enforcement still
  need an implementation contract; the product timing choice is settled.
- Reuse the existing top feedback bar for a letter-ready notification across
  every app page, not just Reflect. The proposed wording is A letter from your
  past self is ready, with Open leading to the received letter. When the app is
  not in use, the notice can be seen on return; no OS push service is implied.
- The notice stays until the letter is opened or the person swipes the bar up
  to ignore it. Dismissal stays dismissed for that letter on future visits. The
  unread letter remains visibly available in Reflect, so ignoring the bar does
  not lose it or unlock the next composition.
- Upward swipe dismissal applies only to letter notifications. Errors retain
  their persistent behavior. Notice arbitration with errors/progress, keyboard
  access to dismissal and cross-device dismissal state still need review under
  [Design's feedback contract](../DESIGN.md#feedback). This is a planned scoped
  extension, not permission to make every feedback notice dismissible.

**Opening, reading and Athena privacy**

- Opening reveals the title, original written date and original letter text.
  Keep it read-only and available to revisit, with no reply step. The App Box
  grows naturally for long letters; keep the reading Page efficient.
- Opening clears the unread state and notification and permits the next letter.
  Persistence/retry rules must prevent an incidental render or failed opening
  from losing unread access or incorrectly advancing the one-letter cycle.
- Letters are private from Athena by default. Sealed letters remain outside
  her access entirely. A person may explicitly share a delivered letter with
  her; opening/reading it alone is not sharing or an AI request. The share UI,
  authorization, subsequent memory/exclusion/deletion behavior and reconciliation
  with broader planned evidence access remain to be specified.

**Remaining letter details:** final empty/draft/unread/read collection states;
optional-title/body validation and empty-letter handling; confirmation copy and
layout; date editing/relative shortcuts at boundaries; notification priority and
accessible dismissal; local/offline saves, durable draft clearing, recovery,
account isolation and exact retries; enforcement of current-local 06:00 delivery
and the one-letter cycle across devices; and explicit sharing. Do not reopen
settled retention, no-deletion UI or product timing choices as unanswered questions.
Do not treat the UI's sealed state as a verified storage/access protection.

##### Existing declarations

**Existing declarations — approved removal, 2026-12-20:** the developer approved
removing What matters to me and the empty What I'm learning panel and their
opened views. They explicitly confirmed no readable declaration archive is
needed. Stored records, dates, versions and Chapter runs remain untouched. No
archive route or History type is added. Athena's current readings panel stays.
Other Reflect features remain planning only.

#### Choices still needed before an implementation proposal

**Reconciliation, December 27:** this is the historical December 20–21 list.
Dial acceptance, Gratitude visuals/wave/retry, optional notes and the
Feelings/Gratitude backend have subsequent implementation evidence. The journal
supersedes Feelings chart-selection discussion. Use the current-status summary
for remaining scopes; do not restart completed items from this historical list.

- The device-only letter baseline is implemented under the December 21 approval.
  Remaining letter scopes are cloud recovery, cross-device enforcement, explicit
  sharing, account deletion integration and device/operating acceptance.
  Looking back is deferred. Do not silently adopt illustrative
  questions, examples or discarded visual alternatives.
- Review the feeling dial; default/range handling across scales; overlapping
  points; point-note reading; empty/short/dense states; durable draft recovery
  and history access. Draft retention and no saved-record edit/deletion actions
  are settled, as is returning the history to the current week after a save.
- Choose gratitude's Week/Month visuals, then review exact wave/pause and reduced-
  motion behavior, dense-point selection and failure/retry. The clean Bone Day
  circle/Orange moments, no Undo/deletion action and present-time recording are
  settled; selecting a past period must not backdate new evidence.
- Define saved timestamps, the 06:00 Circle-day attribution, month/week grouping
  at boundaries, timezone/travel, onboarding compatibility and multi-device
  behavior under the [record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md).
- Prepare local-first, owner-scoped storage/sync and exact-retry contracts for
  these new records. Existing writing sync does not automatically cover them.
  Separate UI rate limiting from durable retry deduplication; neither is an
  approved implementation here. No ordinary check-in triggers AI generation.
- Resolve final overview/detail geometry and return behavior,
  mockups, accessibility and accepted error cases. Preserve Athena/Explore's
  distinct uses and all existing records.
- Obtain review of the file-level implementation scope and meaningful tests,
  mobile runtime checks, offline/retry, account isolation and reduced-motion
  verification. No new application/browser/phone verification is claimed by
  saving this discussion. Release and deployment remain separate decisions.

**Next discussion:** continue the unique, compact Week/Month gratitude visuals,
then settle the other remaining Reflect interaction/data choices one at a time
before drafting the reviewed implementation
proposal. Looking back stays deferred with no selection method or implementation
scope approved. Nothing is implemented by this planning save.

### Earlier Reflect discussion retained for context

Consolidated 2026-12-18. The following is the older direction and its dated
implementation context. The December 19 agreements above supersede conflicting
future proposals here; they do not rewrite delivered behavior or earlier evidence.

Date: 2026-11-11, Asia/Bangkok.

Status: **two-panel overview implemented locally on December 1; discovery
records and other proposed expansion remain deferred**.

The developer requested saving this discussion and its concept for future work.
This authorizes preserving the proposal, not implementing its features or adopting
every suggested label, layout, record type or action as a product decision.
Application, database, personal-data, sync activation, migration and deployment
changes are outside this save. No new implementation task is started here.

### Start here when returning

Read [AGENTS.md](../AGENTS.md) and the session preflight. Then use this proposal
with [Audience and Purpose](AUDIENCE_AND_PURPOSE.md), the
[onboarding specification](ONBOARDING_SPEC.md), the
[Page standard](../app/os/APP_SESSION_STANDARD.md), and the owning Product, Design, Page, architecture
and decision documents. Review the open choices below before code.

The discussion began with a declaration-heavy proposal. After reading the
audience brief, it changed to a simpler Reflect experience. The developer then
clarified that Today may preview recent inputs and that Reflect must preview
different information. The earlier proposed "My days" activity summary is
therefore not the recommended Reflect preview.

### Audience and intended value

The primary audience in the brief is unemployed graduates in their twenties in
Myanmar who feel stuck or unsure how to move forward. The brief is based on the
founder's account and hypotheses, not verified research about every person.

Reflect should help someone discover interests, choose a direction gradually,
recognize real effort and understand what experience teaches them. They can
arrive without a purpose, goal or confident answer. Use simple English and
respect real limits such as money, safety, opportunity and family circumstances.

Starting, trying, learning that something does not suit them and returning after
an interruption may all matter. An activity is evidence of that activity, not a
score for worth or willpower. A missed day does not establish avoidance or erase
earlier effort. Encouragement must refer to actual evidence.

### Requirements and proposal boundaries

| Item | Status from this discussion |
| --- | --- |
| Today and Reflect preview different information, with taps opening full pages | Developer requirement. Avoid repetitive previews across roots. |
| Today previews recent Notes, Habit/Tasks and Log | Developer's possible direction; exact contents and composition are undecided. |
| Reflect fits the audience brief | Developer requirement. |
| Three Reflect previews: What matters to me, What I'm learning, Athena's reading | Assistant recommendation, saved as a potential implementation. |
| User-authored direction/discoveries; clearly separate Athena interpretation | Recommended source contract, explained in the discussion; still a proposal. |
| Keep in Reflect action, direct discovery writing, preview selection rules | Proposed new features requiring their own review. |
| Visible Character and Six-month pages and the Explore your direction entry | Possible deeper design, not adopted or implemented by this save. |

### Place in the overall experience

| Destination | Person's question | Proposed preview responsibility |
| --- | --- | --- |
| Home | Where am I in my life? | Personal Imprint and feeling check-in under their separate proposed contracts. |
| Today | What am I doing and recording? | Recent inputs and current daily activity; opens the working tools. |
| Reflect | What matters to me, and what am I learning? | Chosen direction, personal discoveries and saved Athena readings. |
| Explore | What could I explore? | Existing Chapters and Quests, preserving access, resume and review. |

Home's visual direction is recorded separately in
[Personal Imprint](PERSONAL_IMPRINT_HOME.md). Do not adopt its unresolved data
mapping or feeling interactions incidentally through Reflect work.

The roots can read the same underlying evidence for different purposes. They
must not maintain independent editable copies of an entry. Reflect may link to
a supporting Note or activity without showing another recent-input feed.

The intended loop is experience in Today, understanding in Reflect, then a
person-chosen next step when useful. Reflection does not have to end in another
commitment. Explore offers material the person may choose to try.

### Proposed Reflect overview

The [reviewed draft below](#reviewed-two-panel-draft--2026-12-01) now uses two
glass panels. The original layout proposal and content directions follow.

Use one continuous shared glass surface with three spacious, tappable sections.
Each has a short preview and opens its focused full page. Keep comfortable
mobile gutters, existing type roles, natural scrolling, stable frame behavior
and shared return/navigation engines. Avoid nested working panels.

This preserves Reflect's existing three-part meaning: wanted life, recorded
life and the space between. Athena's voice can contribute across them; the
proposal does not adopt a separate "Your life / Athena" tab split.

#### What matters to me

Preview the person's current chosen direction or interest in their own words.
The planned onboarding's Wanted Change is the proposed initial source. An
uncertain answer remains uncertain rather than receiving an invented direction.

Tapping opens a direction page where they can review and deliberately update
what matters now. Versioning, clearing and correction behavior need a contract.
An onboarding answer does not automatically become a declaration, goal, Habit
or permanent identity. Notes and Routine do not silently change their direction.

Possible deeper access is labelled "Explore your direction" in the concept:

- Vision: the life worth wanting.
- Character: who the person is becoming.
- Mission: how they intend to live.
- Typical Tuesday: an ordinary day in that wanted life.
- Six months: a nearer picture between today and the larger Vision.

These retain their existing distinct meanings and dated histories. Character
remains authoritative under the product decision. Current front pages expose
Vision, Mission and Typical Tuesday; Character and Six months require a separate
visible-page review. Do not require five completed declarations to use Reflect.

#### What I'm learning

Preview a discovery the person has explicitly recorded about their experience:
an interest, something that helped, a difficulty, a changed view or something
that did not suit them. Existing activity alone does not establish its meaning.

Two possible entry paths were discussed:

1. Write a reflection directly through a reviewed Reflect flow.
2. Select suitable existing saved writing with a proposed "Keep in Reflect"
   action. Reference the original entry rather than copying it into another
   notebook. Selecting writing does not request AI interpretation.

The exact path is unresolved. A selected existing sentence and a newly written
conclusion have different provenance: the former references existing writing;
the latter is a new dated reflection, with supporting links when relevant.
Reuse the account writing engine rather than inventing a second persistence
system. No discovery record kind, tag, selection model or schema is approved.

The preview rules should avoid featuring the same selected writing again as a
recent-input preview on Today. Its original tool/history remains accessible.
Whether and how this exclusion works across tools still needs review.

This gives a proposed free path without a required extra daily form: onboarding
supplies a starting direction, and existing writing can supply discoveries.
First-use/empty states can offer a simple optional question. They must not imply
that the system has discovered something about the person without evidence.

#### Athena's reading

Preview an actual dated reading, clearly attributable to Athena. Tapping opens
the complete reading, its optional question and access to reading History.
Existing authored editions remain immutable and earlier editions read-only.

The planned service runs only when requested, subject to account authorization,
paid access and allowance. Saving writing, a discovery, an answer or a direction
change does not request a reading or reply. Requested readings appear when ready;
answering the optional question saves personal evidence, while asking Athena to
respond is a separate action. Received readings stay available after paid expiry.

Athena may propose connections from permitted records. Those remain labelled
interpretations; they do not silently replace the person's direction or become
self-authored discoveries. Exact confirmation and memory-control flows need
review. Existing prepared content and future live generation remain distinct.

### Example journey and source meanings

The following is fictional, not evidence about the developer or another person:

1. Onboarding: the person chooses "Find a direction."
2. Today: they record drawing and write "I enjoyed drawing today."
3. Reflect: they deliberately keep that sentence as something they learned.
4. Later: they choose "I want to explore creative work" as their direction.
5. If they choose a next action, confirmation creates or updates the appropriate
   existing Task/Habit record. Reading a suggestion creates no commitment.

The activity, personal discovery, wanted direction and Athena interpretation are
different claims. Drawing does not automatically establish an artistic identity,
career choice or progress toward an unrelated goal. A Week step and its Routine
task remain the same task, not two actions.

### Proposed data flow

```mermaid
flowchart TD
    O[Onboarding answers and confirmed setup] --> S[Account-owned source records]
    T[Today tools] -->|Save locally first| S
    S -->|Recent input previews| P[Today overview]
    S -->|Explicit direction and selected discoveries| R[Reflect overview]
    Q[Person requests Athena] --> A[Planned authorized Athena service]
    S -->|Relevant permitted evidence| A
    A -->|New dated reading| R
    R -->|Person confirms a next step| T
```

"Source records" is a conceptual boundary, not a proposed single table or a copy
of all domains into CircleState. Keep the separate writing ledger, domain
records, declarations, calculations, personal reflections, inferred memory and
authored readings in their appropriate lifecycles. Preserve account ownership
and references to original source IDs/revisions.

For the planned Athena path, authenticate and check entitlement/allowance,
select relevant same-person saved evidence, exclude drafts/Trash/deleted or
invalid derived context, incorporate corrections, validate grounding, and store
the dated result. Login/payment details are outside the AI context. Opening a
page is not a generation request.

Corrections should refresh dependent current previews. Trashed writing leaves
active previews and Athena evidence; dependent interpretations need invalidation
or exclusion. Reading editions stay dated and immutable. How to qualify an old
reading after its source changes, and deletion propagation, remain open design
questions under the [records plan](PERSONAL_RECORDS_AND_ATHENA_PLAN.md).

Preserve local-first saves, exact acknowledgement before retiring queued work,
explicit clearing/deletion records, person-chosen conflicts and one profile per
account. Keep the 06:00 Circle day and original historical attribution. Review
each domain's sync and lifecycle rather than assuming writing sync covers all.

### Saved visual reference and limits

- [Standalone concept](design/reflect-page-concept.html).
- [Editable concept fragment](design/reflect-page-concept.fragment.html).

#### Reviewed two-panel draft — 2026-12-01

The overview starts with Athena’s readings in its own glass panel. What
matters to me and What I’m learning share the second panel, with an Orange
divider and separate tap targets. The standalone Reflect heading is removed.
The panels use Today’s glass finish, 24px gutters and inset, 16px panel gap,
and Geist type roles. Panel height follows the contents in this stacked layout.
The first-visit switch shows the same layout with empty previews. See the
[browser checks](USER_JOURNEY_TESTING.md#reflect-glass-panel-draft--2026-12-01).

The approved app slice brings this overview to `/os/mirror`. It previews the
saved authored edition with its available date and the completed Imprint
direction in the person’s words. Existing readers and histories stay behind
the corresponding buttons. The discovery detail is empty. Reflect’s suggestion
box, completed Chapter History and Resume Day One controls were removed in a
follow-up. Saved chapter runs stay in storage. See the
[latest checks](USER_JOURNEY_TESTING.md#reflect-glass-and-panel-removals--2026-12-01).

#### Reviewed draft order — 2026-12-01

Athena’s readings opens the overview, followed by What matters to me and What
I’m learning. The populated draft shows a dated reading, one first-person line
about a chosen direction, and a dated discovery in the person’s words.
Each preview opens its own detail. Back focuses the preview that opened it.
The mock navigation follows the current Today, Home, Reflect and Explore layout.

Use Preview first visit above the phone to see No readings yet, No direction
chosen yet, and No discoveries saved yet. Those details have no History
entry. The populated examples retain their illustrative History. The discovery
source remains open. Chromium checks for this draft are recorded in the
[journey record](USER_JOURNEY_TESTING.md#reflect-draft-review--2026-12-01).

#### Original save

The concept uses fictional writing and illustrative full-page details. Its labels,
icon approximations, dates, History examples and spacing are discussion aids,
not approved product records or final screen specifications. Deeper direction
entries are placeholders; direct discovery writing and live AI are not wired.
It must not override the existing shared navigation or visual system.

An inline concept was prepared in this discussion. Browser rendering and
interaction verification did not complete: the default preview browser was
unavailable and the installed browser could not start successfully. Do not
claim measured geometry, accessibility conformance, successful navigation tests
or runtime acceptance from the concept. No application tests were run for this
documentation save.

Current implementation has account-bound local writing and prepared Athena
reading/history surfaces. Bounded hosted writing transport/recovery checks have
separate evidence; automatic writing-sync activation remains off. General
lifestyle sync and requested live Athena remain planned. The new onboarding,
Reflect previews and discovery selection described here are not built.

Save-time checks: 11 local links in the new proposal and added pointers resolve;
new documentation whitespace and `git diff --check` pass. The concept's inline
script passes the installed Node syntax check. The bundled visualization renderer
produced the standalone export; its host-state change listener was removed for
export, leaving only optional widget-state read/write calls. Export structure
and size checks pass. These checks do not establish rendered UI behavior.

### Choices to settle when work resumes

1. Final Today preview ownership and selection, including whether featured
   Reflect writing is omitted from recent-input previews.
2. Direction's relationship to onboarding Wanted Change and declarations;
   multiple interests, uncertainty, edits, history and empty/cleared states.
3. Whether discoveries start with direct writing, Keep in Reflect or both;
   selection granularity, labels, ordering, unpinning, correction and deletion.
4. Whether Character and Six months receive visible pages in this slice and
   where the deeper direction entry belongs.
5. Exact overview order/length, tap targets, detail pages, History, Back, reload,
   return position, empty states and offline behavior.
6. Prepared versus requested readings, honest freshness, sources, question/reply
   controls, membership/usage states and basic memory-control semantics.
7. Source correction/deletion effects on discoveries, derived context and
   qualifications attached to old readings without rewriting them.

When returning, review this proposal against the then-current app and authorities.
Prepare a bounded file-level implementation proposal and obtain approval.
Do not infer permission to change product rules, create schemas, migrate data,
activate sync, integrate AI or deploy from this saved discussion.

Future verification should cover different Today/Reflect previews over shared
sources; explicit user ownership of discoveries/direction; no generation on
save/visit; confirmation before commitments; source edits/Trash/deletion;
account isolation, reload/offline recovery, immutable histories and return paths.
Use synthetic data and the shared mobile consistency checks when touching layout
or interaction. No new runtime or geometry result is claimed here.


## Feelings weekly preview implemented — 2026-12-21

The developer approved a read-only weekly first slice. Athena is followed by
Feelings with current-week navigation and selectable saved onboarding evidence.
No new check-in action, dial, Month/Day view or multi-moment storage is included.
The broader agreements above remain the target; remaining data/design choices
are not implicitly settled. See the journey ledger for bounded local evidence.


## Reflect outside titles approved — 2026-12-21

The developer approved external Athena's readings and Feelings section titles.
Design and Page standard now own their 28px/700, 24px gutter/gap treatment. This
bounded correction settles outside titles for the current overview only.


## Quiet orbit dial trial — 2026-12-21

The developer chose Quiet orbit: continuous ring, Orange bead and a breathing
ring at rest, slightly faster while calm. The local study trials a 5.5-second
opacity breath and 600ms smoothly decelerating settle. The developer approved
a further strength trial: bead grows 10–16 units and breathing brightens as
the value increases, keeping the same calm rhythm. Review at
/onboarding-preview/feeling-study in development. The device-only check-in flow
was approved but explicitly sequenced after dial review; no new moment storage,
saving or integration is implemented by this visual trial.


## Brighter Quiet orbit ring approved — 2026-12-21

Developer reported the ring was too faint even at ten and approved brighter
Bone, a soft glow and a 3px core across resting and selected states. The trial
uses .78–.90 opacity at zero/unanswered to .90–1.00 at ten, with Bone glow
4–8px blur and .35–.70 alpha. Rhythm, bead size and settling stay unchanged.
This remains the development dial study; onboarding retains the braid.


## Feeling check-in integrated — 2026-12-21

The developer accepted the dial and resumed the approved device-only flow.
Reflect now uses Quiet orbit with an optional note, explicit Save, recoverable
draft and retry, within the same App Box. The weekly chart includes original
onboarding evidence once and new moments; a selected day lists all its moments.
Saved moments have no edit/deletion action. Cloud sync/recovery, Month/Day
designs, Home prompting, Gratitude and Letters remain separate work.


## Gratitude visual study — 2026-12-21

The developer approved a reusable tap-and-wave surface on the local development
study page. The latest approved trial lasts 4.5s for both animation and pause,
with slower initial travel, earlier continuous deceleration, a broad soft Bone
crest/trail and restrained Orange warmth. Fade overlaps the final second.
Reduced motion uses a stationary acknowledgement for the same pause.
The developer first approved visual-only integration, then approved device-only
recording and Reflect audit fixes on December 21 after reviewing the concrete
proposal. Local timestamps, exact retries and pending reload recovery are now
implemented. The developer subsequently approved history integration: the final
flowing river with close fading companions for Month, lanes for Week and a circle
for Day, at one shared size. The later approved tap-and-slide interaction replaces
the floating chooser: tap nearby, then slide through dates or displayed minutes.
Same-minute Week/Day dots share a mark without changing saved records. Month
date labels stay Bone, with only chevrons Orange. Cloud recovery remains separate.
See Design and the December 21 history integration decision for the current scope;
earlier unchosen-visual discussion above is retained as historical reasoning.
