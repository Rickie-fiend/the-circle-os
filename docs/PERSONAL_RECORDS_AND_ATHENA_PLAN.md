# Personal records and Athena evidence contract

## Timetable account release — 2026-12-28

Hosted activation is explicitly authorized on the Ashen production site.
The additive migration is installed on CircleOS Server; owner/session denial,
atomic source/plan creation, exact retry, competing-copy retention, browser
recovery and cleanup have real hosted evidence. No personal record was migrated
or rewritten. The existing local-first ledger and dated completion contracts
below remain authoritative. Live deployed-editor saving, fresh-browser recovery,
completion upload/recovery and full Timetable entry pass in the 25-check hosted
run on b36e5d1; physical two-phone acceptance remains separate. Timetable
first-use metadata includes the actual accepted timestamp and timezone. Older
partial anchors cannot supply an invented colour age: the reader preserves them
and only uses known timings, including the active completion's own timestamp.

### Earlier local implementation — 2026-12-26/27

Routine visibility correction (2026-12-28): hiding a task outside its time window
is a read-only projection, never deletion, completion or rescheduling. Preview
and full Routine share the filter; Timetable and History retain the dated task
and completion snapshots. An active overnight row carries its original
plannedDay into both check and Undo, rather than using the new Circle day.
Clock ticks, focus/visibility refresh and date browsing create no evidence.

Whole-series Timetable edit follow-up (2026-12-28): timed-task editors omit the
scope selector and move control. An existing repeating task is edited from the
current Circle day, including when opened on a later date. Today's and later
versions/word-time overrides take the new terms; earlier versions/exceptions
remain unchanged. A future-created series does not gain earlier occurrences.
Existing removed/moved receipts and moved-to dates remain; added occurrences
retain their once-only scheduling. Dated completion snapshots remain separate.
Routine's untimed/habit editors retain their existing scoped/move behavior.

Local completion follow-up (2026-12-27): unfinished dated occurrences may move to today/future, including from an earlier date. Keep the original expectation and moved-to receipt; moving a repeat does not shift its series. A checked source or destination blocks a move. Earlier dates otherwise remain read only. Managed Routine/Week edits save personal plans without changing canonical Imprint/template definitions. Conflict choices retain both reviewed copies and preserve accepted earlier terms. History projects original dated completion words/time once, including archived sources. Browsing still creates no evidence.

The developer approved replacing active Log with Timetable, including the clean
Today preview and Home Now section described in UX Ideas. The scheduling model,
local saving/sync foundation and local-review product screens exist. Athena is
not connected. Default hosted behavior and Log records are unchanged.

The consistency follow-up composes a move and destination-only words/time edit
before one durable plan acceptance. The source-date receipt keeps its original
expectation; other repeats remain unchanged. Past source terms cannot be revised
while moving overdue work. Repeat changes must be saved separately from a move
and use onward scope. Complete device-local drafts include the move date; the
accepted destination is handed back to Week only after the shared editor closes.
No source identity, hosted schema or acknowledgement contract changes.

Conflict resolution never revives an earlier one-time occurrence on today's date.
An expired chosen series cannot replace accepted history; review keeps the saved
copy option available and queues no invalid replacement.

The foundation references existing habit/task IDs. Dated versions retain past
wording and schedule; single-date exceptions and explicit move receipts preserve
the original expectation. A stable occurrence key combines kind, item ID and
Circle day. Weekdays use JavaScript Sunday=0 through Saturday=6; optional end
dates are inclusive. Start-only slots end at the next distinct start or 06:00.
Explicit overnight slots keep their scheduled day. Checks are supplied separately;
reading an unopened day creates no evidence. Unchecked means not checked off.

The subsequent approved saving foundation adds account-scoped IndexedDB retention,
atomic source/plan creation, exact receipts, accepted snapshot history and conflict
copy retention. An additive locally tested SQL migration verifies source ownership
and leaves onboarding/template sources intact. Existing clients cannot overwrite
the separately stored timetable plans. That evidence was local; current hosted
status is recorded above.
See Architecture and User Journey Testing for the transport contract and evidence.

Shared occurrence actions and source/day projection are now integrated behind a
local-only review gate. Checks retain scheduled action/cue/identity/time and actual
check-off timestamp/timezone, using existing dated completion keys. Undo preserves
the plan snapshot; checking a repeat does not complete its source permanently.
An active overnight slot can target the prior Circle day. Past/future checks are
otherwise rejected. Completed occurrences remain readable/undoable on their day
if the repeat schedule subsequently excludes that date. Earlier legacy completions
before a plan begins remain visible through the legacy projection.

The redesigned screens and compact editor now have mounted local-review evidence
for new task/habit creation and dated check/Undo through reload. New row edits
retain expected plan copies; a changed saved plan rejects stale editor saves.
Drafts stay account-scoped and survive Close, while successful local acceptance
does not become a failure when draft cleanup fails. The dated completion
follow-up above connects managed editing, manual moves, conflict review and
completion History locally. Local evidence is not hosted or device acceptance.

## Feelings and Gratitude sync contract — 2026-12-26

Approved account sync includes existing accepted signed-in records, retained on
their device, and saved-source availability for Athena. Activated in Production
at efbfcd3 after explicit final approval. Hosted schema, Auth/RPC, browser-runner
and deployed endpoint checks passed with temporary accounts and verified cleanup.
Physical two-phone acceptance remains pending.
Accepted moments form the durable upload inventory. Drafts, staged unaccepted
moments and legacy/other-account stores never upload. Exact retries cannot
duplicate or rewrite saved moments. UTC time, original timezone, Circle day and
Feeling's 0–10 answer (including zero) stay immutable across recovery.

Gratitude notes are immutable candidates linked to the original moment. The
first server-accepted note is initially main. Competing notes remain preserved;
the developer approved choosing the main note using Note's reviewed-copy flow.
A choice captures both the saved candidate set and server revision, is retained
locally before sending, and requires renewed review if copies changed. Exact
accepted choice retries replay receipts; all candidates remain readable after
choosing. A main-note change never rewrites either note or its saved time.

Cloud downloads merge saved records without replacing drafts or losing local
accepted copies. Account switches abort in-flight work. Server account deletion
cascades records, candidates and choice receipts; revoked/deleted sessions cannot
recreate them. Existing operating/local-device deletion and backup qualifications
remain separate. No per-moment deletion/expiry UI is added.
An already-started Gratitude draft can finish when another device's note arrives;
its words remain private until Save, and Continue note keeps it reachable after
Back/reload. This does not open a new draft over an already saved remote note.

Athena's constrained source lookup requires the caller's confirmed active
account, accepts at most 50 named sources, and returns saved data, source identity,
original attribution, revision and self-reported kind. Gratitude uses only the
main note; drafts and alternate copies never enter this projection. Eligibility
does not generate an interpretation, diagnosis, memory or edition on save.

## Device-only Letters — 2026-12-21

Letters use an account-scoped IndexedDB ledger. Title/body/date recover locally;
either title or body may stand alone, while all-whitespace content is empty.
Clearing both writes an explicit empty revision and rejects stale queued edits.
Drafts and all letters stay outside Athena context. No separate draft save,
discard, saved-letter edit, delete or reply action exists in this tool.

Sealing atomically validates the saved snapshot and future calendar date,
creates one immutable letter under the draft ID, and clears its recovery draft.
Exact retry returns the existing letter; changed ID reuse is rejected. One
unopened letter blocks further writing on this device, including after delivery.
Dismissal records only its time and never counts as opening. Opening commits
openedAt before unlocking writing; failed transactions retain unread access.
Read/dismiss metadata do not change original letter wording or written dates.

The written Circle day/timezone are captured when composition begins (before
06:00 belongs to yesterday). Default delivery is tomorrow's calendar date;
month shortcuts clamp at month ends. Delivery uses 06:00 on the chosen calendar
date in the current local timezone, including after travel and offline return.
Already opened writing stays readable if the clock moves backwards.
Scope changes abort old work; optimistic draft revision checks guard tab races.
Cloud recovery, cross-device draft/cycle enforcement, explicit Athena sharing,
account-deletion integration and verified storage/access protection are separate
work. The no-deletion tool UI does not change account-level deletion rights.

## Device-only Gratitude records — 2026-12-21

Optional notes (2026-12-26) are separate annotations keyed by immutable moment
ID. Adding a note never changes original time, timezone or Circle day. Notes
record their own saved UTC time and become read-only. Per-moment drafts carry
revision checks; clearing retains an explicit empty revision, stale tab writes
reject, and exact saved-note retries are no-ops. Draft writes serialize before
Back/Save; a failed draft blocks Back until retry or explicit Use saved draft.
Failed saves retain words. Old ledgers without notes/drafts remain valid.
Notes share account/device isolation and remain outside cloud sync and Athena.

A deliberate tap creates an immutable ID, canonical UTC time, original timezone
and Circle day (06:00 boundary). The account-scoped IndexedDB ledger durably
stages a pending snapshot, then atomically accepts it. Exact retry is a no-op;
changed reuse is rejected. Concurrent tabs retain independent IDs. Reload accepts
durable pending moments once without replaying animation. Before the first
commit, a failed tap exists only in the mounted recorder; closing it may lose
that unsaved attempt. Errors offer retry and never claim success.

Accepted records survive reload/offline use on this browser. Account changes
abort stale transactions and reset the recorder. There is no cloud queue,
cross-device recovery, migration, per-moment deletion, expiry or AI
request. Account deletion/recovery procedures still need this domain included
when reviewed. Navigation/dragging creates no evidence. Accepted saves start
the existing 4.5-second pause; pending saves also block repeated taps.

Your moments is a read-only projection of this same ledger. Month has one mark
per original Circle day; Week and Day show one dot per displayed minute per day.
All saved moments retain their independent IDs and original timestamps. Positions and
displayed times use the original timezone and clock offset from 06:00, including
pre-06:00 moments under the preceding day. Rendering, tapping and sliding through
marks create no evidence. Minute sharing is presentation only and never merges IDs.
An accepted new save resets history to the current week; other browsing state is
retained while turning between history and the touch Page. Reopening reads the
ledger again. Scope changes remove the history and its selection.

## Global History projection — 2026-12-20

The global page is a read projection over existing records, not another record
store. Keep source IDs, original writing attribution/first recording, Log days,
Routine completion days/snapshots, Protocol phase records, saved Week reviews
and authored Athena edition dates. Existing source helpers own legacy timestamp
fallbacks and the 06:00 day boundary; missing dates stay explicitly unknown.
Missing Routine snapshots must not present today's wording as past wording.
The same dated Routine/Week task completion appears once. Browsing writes no
completion, review outcome or publication. No writing-version browser is added.

Global Trash projects existing writing Trash using original writing attribution,
not a new trash-date contract. Restore and confirmed permanent deletion retain
existing IDs, generation checks, local-first acceptance and stale-copy suppression.
Protocol phase archiving retains its existing separate semantics; it is not
Trash. On 2026-12-20 the developer dropped planned Trash/Restore for Routine,
Protocol, Log and Week. Their saved History records and current removal/archive
rules remain; non-writing Trash is not deferred work. Draft, sync, account and
device recovery requirements remain separate. No personal migration or planned
Reflect record access is authorized here.

## Today save/recovery correction — 2026-12-14

Approved inline editing correction: local save acknowledgement is registered once before React's updater and matches a stable prepared revision timestamp. Save still waits for local persistence; rejection only rolls back the matching item revision. Unchanged edits produce no item revision or shared queue operation. Accepted writes are independent of recovery-buffer cleanup, and already-applied recovered words do not reopen with an obsolete base. Save/Close/Escape restore focus to the tapped action/cue. Existing schedules, IDs, links and completion snapshots remain intact; no backend/schema change.

## Today inline revisions — 2026-12-14

Inline action/cue saves preserve the existing item ID, schedule, goal links, identity wording and dated completion snapshots. Blank actions are rejected; historical/completed preview wording is read only. Proposed words/base values live in account-scoped device recovery, separate from evidence. Stale current wording rejects the proposal and offers Use saved words. Save waits for local acceptance/shared queue retention. Imprint-created habits retain their existing setup store with an optional save acknowledgement. No migration, schema or sync activation change.

Week task panel revision (2026-12-13): standalone task wording and one-time assigned day change in one validated transform/shared-task queue operation, preserving ID and history. Expected base wording/day rejects stale proposals without changing either field. Proposed edits remain account/device drafts under circle-os-week-edit-<taskId>; Use saved task explicitly replaces a stale proposal with current saved values. Creation retains existing per-day drafts and local acceptance. Close never submits an edit.

Week display filters and expansion are device UI state, not personal evidence. The approved compact refinement retains existing task IDs, per-day drafts and local acceptance; hiding a category never completes, archives or deletes records.

Week planning approved 2026-12-13 reuses standalone Routine tasks and schedule.start. Each confirmed entry waits for existing local acceptance; edits/moves preserve identity and completion evidence. Per-day unfinished text stays account-separated on the device. Existing goal links and saved reviews are retained; no migration, detachment or automatic goal completion is authorized.

Approved quick-capture refinement (2026-12-13): Note recovery retains optional authored title alongside required body; old body-only drafts remain valid. Draft retention is automatic and Close/Escape preserve it. Log quick capture keeps its explicitly selected whole-hour slot and Circle day across clock rollover, never moves words to the save-time hour, and appends a moment when its chosen slot already contains an activity, preserving that activity. Home current-hour capture remains guarded. No evidence schema or sync change.

## Today dated capture and device pins — 2026-12-12

The approved [Today/Week design](TODAY_WEEK_REDESIGN.md) reuses task schedules and writing attribution. A quick Note may deliberately target a past/future Circle day; its creation timestamp remains actual and occurrenceAt is null. Device-local pins reference existing note IDs and never enter evidence/sync payloads. Quick task dates use existing schedule.start. Moving an eligible standalone one-time task keeps its identity and does not rewrite completion history or linked goals. No backend schema/migration is added.

## Template adoption and preview boundary — 2026-11-14

Explicit Routine adoption stores one immutable templateAdoptions group record:
source ID/version, retry operation, adoption time, resolved settings, answered
question/value/display snapshots, original schedule and item references. Habit
definitions/tasks point to it; answers are not duplicated into each item or
Chapter runs. Normalization and record merge preserve the map. Stopping/expiry
retains it and prior completions. Reopening reuses a still-active group; deliberate
later adoption uses a new operation after all items stop/expire. Reading source
details saves no evidence. This activates no sync, AI use, quantity tracking or
separate writing-history entry.

Approved Protocol adoption exception — 2026-11-14: only explicit Start in the signed-in published-template reader creates a local phase, using existing domain actions and the current Circle day. Admin Start stays disabled. A started run carries a sourceTemplate snapshot: exact source ID/version, stable pending operation ID, adoption time, confirmed resolved items, and answered configuration/reflection question/value snapshots. Preview alone remains transient. Catalog changes never rewrite that snapshot. Repeated operations reuse the same run; existing active/draft phases are protected. Terms remain fixed after starting. Normalization and run-level merge preserve the snapshot. This does not enable cloud sync, AI use or quantity tracking.

Admin and signed-in previews keep answers transient and excluded from personal
evidence/AI until explicit adoption. Reload restarts preview; no adoption or
completion is inferred. Accepted source snapshots retain original choice labels
as well as values. Catalog revisions never rewrite adopted records.

### Local Routine template sync pilot

Explicit Add to Routine queues one immutable adoption snapshot and every new
item in the localhost pilot. The account accepts the group and its items in
one transaction. Definition changes and dated checks use the existing task
and habit revisions. Stopping an item preserves the group, original answers,
and past checks. The saved source retains the exact catalog version and the
initial schedule. Preview answers stay on the device until the person adds
the template.

Exact retry keeps one group. If another device already added the same source
and any item is still active, that group stays current. The competing group's
settings and pending item changes stay in the originating device's sync
ledger. A deliberate fresh adoption after all items stop or expire can save
another group. [Pilot evidence](USER_JOURNEY_TESTING.md#routine-template-sync-pilot---2026-12-03)


## Routine schedule records — 2026-11-13

Standalone definitions may carry a schedule with a mode and a starting
Circle day. **Daily for a period** records a whole number of consecutive
Circle days and an inclusive end date. **Once** stays pending until completed
or archived. **Daily until stopped** has no end date. The current editor
starts a changed mode or period on the current Circle day. An identical
save writes nothing. Repeating task completions live in `tasks.completions`,
keyed by Circle day and task ID, with saved wording and dated Undo values.
Normalization and the existing record merge keep these historical records
independent of the current definition. This is local behavior. Week steps
use the existing goal-to-task link and their assigned dates.


Updated: 2026-11-11, Asia/Bangkok. This owns source, revision, time, correction,
deletion and migration rules. [Product](PRODUCT.md) owns visible behavior;
[architecture](PRODUCTION_ARCHITECTURE.md) maps current/target systems;
[writing sync](ACCOUNT_WRITING_SYNC.md) specifies the implemented protocol.
Earlier proposals and implementation-stage reports are
[historical](archive/2026-11-11-doc-cleanup/PERSONAL_RECORDS_AND_ATHENA_PLAN.md).

## Scope and current state

The local writing engine, compatibility adapter, account-bound provider,
Note/Deep Thoughts UI and bounded App histories are implemented.
Writing cloud migrations/transport/resolution have bounded local/hosted evidence;
automatic activation is off. Published Chapter and Log sync have bounded pilots
for new account records. Live activation, wider domain sync, personal import,
operational recovery and requested live Athena remain incomplete.

Each account has one profile. A task linked from Week and Routine is one source,
not two actions. Different domains retain meaningful shapes rather than becoming
an undifferentiated text record. Exact future schemas need reviewed slices.

## Proposed Routine and Week shared-task sync contract

Week creates one Routine task. The Week step stores its own link ID, goal ID,
task ID and assigned Circle day. The task owns the words and completion state.
The assigned day and the day of actual completion can differ. Both views
must use the same task ID. Receiving or replaying the saved operation must
never create another task or another Imprint contribution.

| Record | Existing local behavior | Requirement for the first sync slice |
| --- | --- | --- |
| Saved Week step | `goals.steps` links a task in `tasks.items` with its goal and assigned day. | Publish the task and its required goal and step records together when the account lacks them. Apply them together on restore so both views use the same task. An empty account receives no sample or blank draft records. |
| One-time task, including a Week step | New completions in `tasks.items` save the original wording and Circle day in `completionSnapshot`. Routine Record and Week History use it. Undo clears it, and a later completion saves a new snapshot. Older completions use the existing wording and date fallback. | Restore the saved snapshot with its task and preserve it on rename. Keep existing IDs and mark missing historical wording or day evidence as unknown where it cannot be established. |
| Repeating Routine task | `tasks.completions` uses `Circle day:task ID`. The dated row keeps the wording and carries an explicit `completed: false` on undo. | Retain the dated completion or undo on restore. Keep earlier wording after renames and keep the undo from being overwritten by a stale copy. |

Save changes to the device first. Keep unsaved drafts there. Queue each saved
change with its owner, operation ID and base revision until the account confirms
that exact operation. Apply a retry once. Independent edits to different tasks
or completion days can both be saved. For competing edits to the same revision,
preserve the account's accepted record and the pending device copy for review.
The server revision controls acceptance. The device clock does not choose the
winner. Conflict presentation and the exact remote schema need review before
implementation.

The first journey is a saved Week step restored on a second device, completed
from Routine, then reflected in Week on both devices. Verify an empty account,
an offline save and restart, acknowledgement and retry, a competing save, a
rename after completion, and a dated undo. This slice covers the goal link and
shared task journey. Habit definitions and completions, template adoption and
completed Week reviews need their own coverage in the wider Routine and Week
sync work.

The local model proof used two serialized state snapshots. The task kept one
ID, Week reflected the Routine completion once, and the empty snapshot stayed
empty. A repeating task preserved the original wording after rename and its
dated undo after reload. The initial one-time wording gap was fixed locally.
The follow-up regression completed a Week step from Routine in Bangkok,
renamed it, and reloaded in UTC. Routine Record and Week History used the
original words and completion day, and Undo reopened the same shared task.
The focused selection passed 90/90, including the legacy fallback and
re-completion. [Work plan](WORK_PLAN.md#friends-and-family-sync-scope)

### Local one-time Week step pilot

On localhost with `NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC=pilot` and a loopback
Supabase URL, a newly saved one-time Week step adds an account-scoped queue
entry containing its task, step link and goal. The IndexedDB ledger records the
pending operation before projecting it into both tools. Imports supply a goal
only if the device lacks it. The server stores a revision and a receipt keyed
by owner and operation ID. The client retires that operation only when the
receipt matches both its ID and expected revision. Competing device copies are
retained locally while the accepted copy is shown. Clearing a saved open task
archives it so a stale copy cannot make it open again following a retry.

The automated Edge fixture used separate browser profiles, real IndexedDB,
the test-only route, synthetic Auth and the migration in disposable PGlite.
It verified restart with sync requests blocked, one shared task, dropped
reply, conflict retention, Undo, archive and account isolation. The rendered
Week-to-Routine flow also passed using local Supabase Auth.
[Browser evidence](USER_JOURNEY_TESTING.md#rendered-week-to-routine-sync-check---2026-12-03)

### Local standalone Routine task pilot

The same localhost pilot also handles new tasks created with Routine's
Add task control. The task keeps its ID and saved schedule. A one-time
completion carries its wording and Circle day with the task. A repeating
completion or Undo has its own revision for that task and Circle day.
Changing a task's wording or schedule preserves existing days. Undo sends
an explicit incomplete value for the selected day. Clearing an open task
archives the definition and retains its completion history.

Standalone tasks use no Week links. Saved changes queue on the originating
device and retire on an exact receipt. Competing edits retain the device copy
and use the account's accepted revision in the app. Existing standalone
records, habits, template tasks, Week reviews and conflict-resolution controls
remain separate work. Local database and rendered browser checks cover the new
record shapes, dated Undo and Week compatibility. Hosted and device evidence
remains open. [Verification](USER_JOURNEY_TESTING.md#standalone-routine-task-sync-pilot---2026-12-03)

### Local Routine habit pilot

The same localhost gate covers new habits saved from Routine and new checks
or Undo for those habits and the confirmed Imprint habit. Routine definitions
keep their ID, action, cue, identity and schedule. Blank drafts stay on the
device. The Imprint setup record remains responsible for its habit definition.

Each check has its own revision keyed by habit ID and the original local
Circle day. Undo saves an explicit incomplete value for that day. Checks keep
the action, cue and identity saved at the time. Renaming, rescheduling or
archiving a definition preserves the earlier checks. The same owner-scoped
queue and exact receipts handle offline saves and retry. Competing copies
stay on the device while the accepted revision is shown. Older manually
created records and template adoptions have separate sync scopes.
[Verification](USER_JOURNEY_TESTING.md#routine-habit-sync-pilot---2026-12-03)

### Local completed Week review pilot

Finishing a review queues the existing Week record for the reviewed Circle
week, with its answers and recorded time. One immutable review per account
and week appears in Week History under the original week. The first accepted
copy stands. The device ledger keeps competing words, including a device-only
review already present for that week. The local queue keeps the saved review
through reload and uses an exact receipt for retry.

An unfinished pilot review stays on its device. Review sync restores only
the completed Week record. Opening a copied review never triggers a next-week
goal, step or Protocol outcome. [Pilot evidence](USER_JOURNEY_TESTING.md#completed-week-review-sync-pilot---2026-12-03)

### Local manually started Protocol phase pilot

Today preview addition, 2026-12-20: selected-date browsing projects existing
phase windows, saved term versions/checks and seals; it creates no records.
Check/Undo uses the existing Protocol save queue only for the current unsealed
active day, revalidated against the latest state at execution. Historical,
future and sealed previews are read only; archived phases remain excluded.
Earlier wording not recorded is labelled unavailable. Setup creates/reuses a
local draft only after explicit Start, and normal Begin keeps its real Circle
day; selecting a past/future date never backdates a new phase. Full-tool sealing,
correction and sync contracts are unchanged.
Later manual-End correction: omit ended phases from today's/future previews,
keeping them readable on past dates and in global History. This is a read-model
filter, not deletion or a change to completion/correction permissions.

Explicit Begin in Protocol records the agreed terms, start Circle day and
duration. Drafts stay local. Each accepted phase revision carries its term
versions, dated checks and seals together. Approved usability Slice 5 renames
the manual action Start and accepts the complete latest setup together. Opening
the manual form creates no phase; authored unfinished setup stays local and
Back retains it. Empty trailing UI rows are not agreed terms. This does not
change fixed-template adoption or the Circle day boundary. Each revision keeps
its existing phase identity.
The setup/editor consolidation retains the same run and item identities for
authored terms. Clearing visible draft rows does not remove dated evidence.
Active edits commit together through the existing next-Circle-day term versions;
template terms and duration remain protected. Local writes wait for durable
acknowledgement through the existing serialized queue; failures retain the form.
A final seal and phase completion
arrive together. An edit takes effect the next Circle day and the original
term snapshots stay in history. A saved early ending or archive follows the
same phase identity. Opening a restored phase makes no new evidence.

The local queue keeps pending operations until the account acknowledges each
exact revision. The account keeps one accepted phase start in sequence, and
preserves its accepted revision when a competing edit arrives. Competing
copies stay in the device ledger. This slice covers phases explicitly started
in Protocol. [Pilot evidence](USER_JOURNEY_TESTING.md#protocol-phase-sync-pilot---2026-12-04)

### Local Protocol template start pilot

Explicit Start after Preview in the signed-in catalog queues the phase and
its immutable template snapshot together. That snapshot keeps the exact
edition, confirmed answers and resolved terms. The chosen duration and
initial Circle day stay with the phase. Preview answers stay temporary.
An existing active phase or local draft still opens through Open Protocol.

Template starts follow the same phase sequence and exact receipts as a manual
start. If one wins a concurrent start, the originating device retains the
competing phase and answers. Later revisions carry checks, Undo, seals and
phase history with the original fixed terms and source snapshot.
[Pilot evidence](USER_JOURNEY_TESTING.md#protocol-template-start-sync-pilot---2026-12-04)

### Local Week review Protocol rollover

An explicit Week finish can end the current synced phase and start the next
seven-day phase on the following Circle week. It keeps the exact agreement,
the answer about what to do after a missed day, and the link ID for the local
Week goal. A phase with its final-day seal is already complete. An active
phase ends without losing its term versions, dated checks or seals. If the
device holds a draft or an active older phase, it saves the Week review and
leaves that phase in place. Next-week goals and steps still use the existing
device save path.

The review and any phase changes are staged together in the account's local
queue. The server commits them in one transaction, with exact retry receipts.
A competing review or a changed Protocol predecessor keeps the original
attempt in its device ledger. The accepted account records take precedence.
Week History and Protocol history read their own saved records. Reading a
review creates no new outcome. Prior phases stored only on one device still
need a separate recovery decision.
[Verification](USER_JOURNEY_TESTING.md#week-review-protocol-rollover---2026-12-04)

## Sources, recovery and revisions

| Layer | Meaning and rule |
| --- | --- |
| Recovery buffer | Uncommitted text/context, account-separated and excluded from saved evidence/AI |
| Source record | Intentional saved writing/action/answer with stable owner, identity, type, dates and source links |
| Saved revision | Accepted wording/status/date correction; preserve earlier accepted versions |
| Current projection | Derived App lists, day groups and summaries; no duplicate ownership |
| Tags | Optional explicit labels; inferred labels remain separate and correctable |
| Athena memory | Sourced facts/patterns/questions/corrections with validity state |
| Reading | Authored dated immutable edition |
| Sync metadata | Pending operations, exact receipts/server versions and deletion suppression |

Generated Untitled labels, placeholders, suggestions/previews and untouched
empty composers are not the person's writing. A Note without an authored title
may display Untitled. Unchanged content creates no new saved version.
Clearing an existing entry saves an explicit empty revision.

Note autosaves after pause/departure and recovers silently. New Note accepts
current text before opening a separate entry. Deep Thoughts retains explicit
Send/Save changes, its question/source links and deliberate Next question.
Clearing an unsent answer clears its recovery buffer. Neither account editor
has Versions/Undo UI or a Discard draft control; internal revisions remain.
Embedded reading answers retain their own existing controls.

Today follows this Note autosave contract inline. Done waits for the latest
accepted snapshot; typing during an older save remains in the live/recovery
buffer and is saved next. Empty untouched entry creates nothing; clearing a
saved Note writes an empty revision. Tasks/activities still require Add/Enter,
keep unfinished drafts when closed and stay ready for another after acceptance.
An activity keeps its chosen day/hour; the next fresh entry uses the current
context. Accepted writes remain accepted if recovery cleanup fails.

Recovery has no automatic expiry. Cross-device drafts, technical cleanup,
revision compaction and receipt retention need review. Cleanup cannot turn an
old retry into a new write or erase reviewable history.

## Time, backdating and travel

The Circle day begins at local 06:00. New writing keeps the Circle day when
writing began, even if its first save crosses the boundary. Starting Tuesday
05:50 and saving 06:10 retains Monday attribution, with actual save time separate.
Editing saved writing preserves assigned day unless deliberately corrected.

Old records retain assigned day/timezone through travel; new records use current
local time. Distinguish attributed event day/timezone, known occurrence time,
first recording time, correction/version and server receipt/version. Do not
fabricate a precise completion time from a known day alone.

Backdated input is allowed as a target where a reviewed tool supports it.
Current Log corrections change saved text, not block times or date; new past
Log entries/time changes are separate work. Past Habit completion corrections
are deferred. Do not infer universal backdating UI from the general contract.

Date/timezone corrections are saved revisions protected like text conflicts.
Serialization, timezone acquisition, DST, travel and deliberate correction
interfaces still need review/testing. Myanmar-time Athena quota reset is a
different rule and does not replace local Circle days.

## Histories and correction boundaries

| Domain | Current rule |
| --- | --- |
| Note/Deep Thoughts | Circle-day groups, current entry editing, internal immutable revisions; saved-row Trash and restore |
| Routine | Combined Record: today with Undo, earlier days read only; saved completion wording/parts |
| Habit definition | Prospective edits; preserve historical snapshots, never replace them with today's wording |
| Protocol | Prospective terms from next Circle day; saved seals/wording; past phases read only |
| Log | Saved past-day text correction with ID/day/time preserved; immutable before/after words, stale-edit rejection, unchanged-save no-op |
| Week | Shared goal/task records; dated History and completed reviews read only |
| Declarations | Deliberate Save declaration creates a dated version; distinct wanted-life meanings |
| Chapter answers | Read-only saved question/answer snapshots or exact original version; no replayed outcomes |
| Received reading | Read-only immutable authored edition; no borrowing today's prose for missing parts |

In the Chapter pilot, the first accepted run stays active until the reader
chooses a copy. The device copy can replace progress while both copies are
unfinished. A synced finish stays read-only. In Log, the first accepted entry
occupies its hour. The device's words can become a correction only when both
entries are active and their day and time range match. The correction keeps
the accepted entry's ID, day, range and first-recorded time. A synced clear
remains cleared. Both pilots keep the reviewed copies on the device. A choice
can wait offline, and a newer server revision requires another review.
[Approved decisions](DECISION_LOG.md#2026-11-2324--chapter-and-log-sync-pilots).

The shared combined day view and past Habit corrections remain deferred.
Missing original dates, wording, chapter definitions and links stay visibly
unknown/unavailable. Derived setup satisfaction never manufactures completed runs.

## Trash, permanent deletion and retention

Approved Imprint study (2026-11-17): the isolated synthetic projection excludes
trashed, cleared, undone and deleted sources; another active source keeps the
group/day contribution. Restore keeps its original application age and does not
pulse. Definition archive retains completed evidence. Permanent deletion is
terminal in the study. This distinguishes projection from the existing writing
lifecycle below; it creates no production store or retention obligation. Missing
historical times/origins remain unknown. See the
[source audit and study boundaries](archive/2026-12-18-doc-cleanup/PERSONAL_IMPRINT_HOME.md#read-only-source-coverage-audit).

Trash is recoverable, excluded from Athena and has no automatic expiry.
Restore and confirmed Delete forever are distinct actions. Permanent deletion
must scrub accepted text, versions and drafts within its reviewed domain and
prevent stale copies from restoring it.

Deep Thought deletion retains minimal question/app-use metadata beside its
tombstone, so a deleted answer does not reset question/first-use state. No answer,
version or draft body remains in that metadata. Old missing metadata stays unknown.

Archived habits/tasks/phases, empty fields, discarded recovery and writing Trash
are different lifecycles; do not substitute one generic delete rule. Explicit
clearing writes a dated empty value; it does not remove all trace of the edit.

Wider derived/device/server/log/provider deletion and restore suppression need
review and evidence. The maximum 30-day deleted-backup retention is separate
from non-expiring recoverable Trash. Manual account deletion is the target;
no user download/export is offered in beta.

## Local-first sync requirements

- Commit a saved local change and its retryable operation together.
- Distinguish local durability from confirmed remote acceptance.
- Use stable operation IDs and server versions; device clocks never choose a winner.
- Accept revisions/receipts atomically; changed reuse of an ID is rejected.
- Persist exact acknowledgements before retiring only their named operations.
- Keep newer edits made during an upload and both competing versions until review.
- Reject late callbacks/reads/writes after logout or account change.
- Coordinate tabs without overwriting unrelated records.
- Offline-entry proof is never remote authorization.
- Represent clearing/deletion explicitly; stale upload/retry/restore cannot resurrect text.

The legacy reason-grouped outbox is not assumed to satisfy every new protocol.
Review domain schemas, owners, transaction/receipt/retention and deletion paths.
[ACCOUNT_WRITING_SYNC.md](ACCOUNT_WRITING_SYNC.md) supplies the current writing
implementation, limits and activation gates.

## Athena evidence and user controls

Intentional saved lifestyle inputs may contribute relevant evidence, not every
record to every request and not every sentence as a permanent fact.
Passwords, login/payment details, Admin codes, drafts, Trash and deleted/invalid
context are excluded. Optional tags are not a required classification exercise.

For present claims, the corrected current source is authoritative. Earlier saved
versions may provide labelled historical context; never duplicate their votes
or silently override a correction. Original evidence and AI output stay separate.

The planned request path authenticates/checks entitlement and allowance, selects
same-owner evidence with current corrections/source references, excludes invalid
material, updates relevant memory and generates the requested reading/reply.
Validate grounding/ownership and store a dated result. No interpretation on save,
correction or background profiling of free/paid people. Deterministic local
calculations remain allowed.

The 2026-12-14 [Athena foundation](ATHENA_FOUNDATION.md) extends that earlier
request-only target with useful conversational memory by default, separate
reviewable history and curated Reflect previews. These are planned contracts,
not activated access or generation. Eligible app areas are available by default
with exclusion controls; eligibility never sends every record to every request.
Owner/source/evidence kind/learned time/validity belong to individual memories;
a replaceable summary is derived from valid memories. No schema is selected.
Preview refresh authorization and conversational memory updates need reviewed
runtime paths; ordinary saves and corrections still start no model call.

Personal learning stays within its account. Shared behavior improvement may use
synthetic/developer tests and exchanges users explicitly choose to share through
a separately reviewed process. Sharing one exchange grants no history-wide access;
personal memory, admin access and analytics do not imply sharing consent. Do not
copy private transcripts or personal memories into shared skills or repository
fixtures. Review-sharing access/audit, retention, withdrawal and deletion remain
open and no collection is activated. See [the improvement process](athena/IMPROVEMENT.md).

Wrong / Has changed / Forget and source links are confirmed controls. Exact
semantics remain proposals:

| Control | Proposed scope to review |
| --- | --- |
| Wrong | Reject an interpretation and keep enough correction to prevent silent reinstatement |
| Has changed | End its current validity without erasing an accurate earlier period |
| Forget | Suppress active context; decide source recurrence, scope and undo |

These do not automatically delete original entries. Trash/deletion must invalidate
context derived solely from those sources, including summaries/retrieval indexes.
If refresh cannot be safe, withhold stale derived context.
Old authored readings remain dated/immutable; qualifications or user deletion
after source changes require review. Never feed superseded claims back as new
personal evidence. No provider receives database administrator credentials.

Additional planned conversation controls: Don't remember this conversation keeps
it readable but excludes it from future memory/retrieval; Delete conversation
uses a visible confirmed action and invalidates memories supported only by it.
Forget stops future use, including through summaries, separately from source
deletion. Retention, undo, independent sources and cross-device suppression remain
unresolved. Instructions must not claim a control succeeded without a confirmed
system result. [Memory guidance](athena/skills/athena-core/references/memory.md)
records these intentions without activating controls.

## Replacement onboarding records

[Replacement onboarding](ONBOARDING_SPEC.md) supersedes the old optional-action
plan. Account identity, private birthday, reported situations/experiences,
wanted changes, usual times, confirmed habit and feeling remain distinct.
A habit need not serve a stated ambition. Self-reported experience is not a
measured trait or completed life percentage.

The implemented pilot stores an owner-scoped setup head, artwork and exact
operation receipts. The phone retains pending changes until acknowledgement.
One confirmed, initially unchecked habit is reused across resume and retry.
The setup migration has local verification. Hosted recovery, deployment and
the separate production migration review remain open.

## Migration and compatibility

Use synthetic records first. Before personal import, preserve local/profile-server
copies and review ownership, backup, rollback and idempotent mapping.
Keep legacy identifiers such as checkin-note/checkin-idle-title until mapped.
Never silently claim old records for a login.

Preserve an old ongoing Note as a source with provenance; last-edit time does
not establish original creation day. Do not split it into fictitious old entries.
Preserve question IDs/text, answers, commitments, goal links, completions,
phases/seals, declarations, chapter versions/runs and reading editions.
Repeated import must compare counts/content/links and replay no outcome.
Unknown old snapshots/dates remain unknown.

### Local Protocol history import pilot

Past phases offers an explicit account confirmation for finished and ended
phases already stored under the signed-in account on that device. The pilot
copies the saved phase, wording, dated checks, seals, older corrections and
archive state. It uses a local-only flag with the localhost shared sync pilot.
Drafts and active device-only phases stay on their devices. The import
preserves a phase’s original goal ID.

Imported records use the existing account queue and exact receipts. A matching
account copy counts as saved. A different copy with the same phase ID stays in
the device ledger while the accepted account record remains authoritative. The
history exchange is separate from the active phase sequence. Archive markers
carry across devices and a stale retry cannot make an archived phase visible
again. Missing dates or original wording stay unavailable. A real-history
import still needs an ownership, backup and rollback review.
[Verification](USER_JOURNEY_TESTING.md#older-protocol-history-import-pilot---2026-12-04)

The local rollback pilot requires a database approval tied to the verified
account, phase ID and operator batch. A rollback only removes server copies
created by that batch. Revocation is checked before an old receipt can confirm
a retry. On reconnect, devices discard the revoked account copy and preserve
or restore any original local phase, including conflicting wording. Offline
devices may show their last synced view until they reconnect. A revoked phase
stays blocked from import in this pilot. Legacy unsigned records remain outside
this mapping. [Procedure](BACKUP_RESTORE_RUNBOOK.md#local-protocol-import-rollback)

The current 60-edition browser bound is not an unlimited archive promise.
Review server history/paging rather than discarding received readings.
External runtime files stay integrations until separately migrated. Never
hand-edit generated profile/day data to make migration or tests pass.

### Week goal completion sync

Week goal completion and Undo use a separate account revision and the existing
local queue. A step record may supply a missing goal. The accepted goal
revision controls its checkmark and completion time. It preserves goal
wording already on the device and does not complete any linked step.

On 2026-12-09 the developer directed installation on CircleOS Server.
Production migration `20261209073745` is installed; Preview remains unchanged.
Hosted rolled-back synthetic checks verified completion/Undo, exact retry,
conflict, inventory recovery and owner/session denial. App production activation
remains pending final review. This does not migrate older Protocol history or
establish whole-account/physical-device restoration.

## Verification and remaining work

Use the workflow's focused model and runtime checks, synthetic accounts and
isolated backend effects. Verify reload/offline/retry, conflict, empty correction,
Trash/restore/terminal deletion, ownership, source exclusion and old-run preservation.
Physical-device/production-store recovery, hosted session denial, backup/deletion,
other-domain sync and actual AI quality remain separate gates.

Exact source/revision retention, DST/corrections, import ownership, memory control
semantics, old-reading qualifications and new onboarding record contracts remain
open. [WORK_PLAN.md](WORK_PLAN.md) schedules the reviewed next slice.

## Reflect personal panel removal — 2026-12-20

Developer approved removing the old personal panel and its declaration/discovery
views, then confirmed no readable declaration archive is needed. Athena readings
remain. Existing records and Chapter runs stay in their stores unchanged. No
History addition, deletion, migration, schema, sync or other Reflect feature
is included. This replaces the earlier proposed archive-access requirement.


## Read-only Feelings preview — 2026-12-21

The chart projects the saved onboarding answer once. Unsaved setup selections
are excluded. Zero is valid; missing data is not zero. Saved Circle-day keys
remain authoritative after travel; the point detail uses the saved timezone
when valid. Missing dates stay outside the chart, labelled Date not recorded;
missing/invalid timestamps or timezone remain Time not recorded. Browsing and
selection write no evidence or drafts and request no Athena response.


## Device-only feeling check-ins — 2026-12-21

Developer accepted Quiet orbit and authorized the previously reviewed flow.
Feelings has a day journal and check-in Page in the same shared App Box.
Save accepts a whole-number 0–10 answer and optional note together. Several
moments may exist per day; saved moments have no edit/delete controls.
Back, navigation and reload retain the private draft without creating evidence.

New moments/drafts use the owner-separated circle-feelings-v1 IndexedDB ledger.
The existing scoped transaction wrapper aborts stale-account work and resolves
only after commit. Draft updates use expected revisions; a competing tab cannot
silently replace newer words. A rejected proposal remains on screen with retry
or explicit Use saved draft. Clearing a note saves an empty draft value.

Save first durably prepares an immutable ID/value/note/time/timezone/Circle-day
snapshot. An acceptance transaction adds that moment and clears its draft
together. Failed acceptance retains the pending snapshot for exact retry/reload.
An existing identical ID is a no-op; changed reuse is rejected. Retry preserves
the first Save timestamp even across 06:00 or travel. Journal returns to the current
week and selects that moment's day when in the current week. The journal shows
each original score, note and time separately, including repeated equal scores.
Unknown days remain labelled outside the dated list; missing/invalid time or
timezone shows Time not recorded. Browsing and reading never rewrite attribution.
New moments never use a browsed date.
The onboarding answer stays in its original setup store and is projected once.

This is device-only storage. There is no new remote API/schema, cloud queue,
cross-device recovery, hosted backup, export or Athena request/context feed.
Drafts remain private from Athena. Existing account-level deletion rights remain;
operating deletion/recovery procedures must include this domain when reviewed.
No per-moment deletion UI or automatic expiry is introduced.
