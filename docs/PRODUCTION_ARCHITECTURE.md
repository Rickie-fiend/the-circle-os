# Circle OS architecture

## Manual Protocol setup and editing — usability Slice 5

ProtocolSetup renders the existing PageLayout for setup and active editing.
Opening alone creates no run. Authored setup changes keep one existing local
draft and an account-scoped device recovery copy. Start composes name, duration
and terms through existing Protocol model actions, then reuses saveProtocolChange.
Local Protocol saves serialize through the existing save queue and use its
acknowledgement/rollback map; the UI holds the form while acceptance is pending.
Editor changes are accepted together on Done through existing prospective model
actions. Cleared rows are pruned on blur; blank draft records are archived and
refilled draft slots are restored before Start. Shared starts retain the existing
phase queue. Tool errors use Feedback; the form owns retry with its current
fields, while other Protocol actions use the provider's notice. The old live
Phases navigation is removed. Global History hosts the existing explicit older-
phase account-save component. Template snapshot, dated terms, checks and seal
owners remain unchanged. Journey Testing owns the bounded evidence.

## Routine overview editor — usability Slice 4

The approved time-window correction uses routineDayItems for both the preview
and opened Routine's managed task inventory. TodayExperience supplies that same
dated occurrence projection to RoutineOverview. useRoutineClock owns minute,
focus and visibility refresh; timetableWindow owns optional ends/overnights.
Preview managed checks now call the existing occurrence action with plannedDay.
No persistence schema, sync protocol, account configuration or layout changed.

RoutineOverview consumes the shell's existing filtered Habit/Task IDs and keeps
the shared Routine/Protocol session. Each group paints its own shared glass.
RoutineItemEditor keeps owner-scoped device drafts and uses the existing
CreationPanel focus, viewport and dismissal lifecycle. editTodayItem accepts an
optional reviewed source snapshot and complete field proposal for ordinary
records. The existing queue/local-write acknowledgement handles the combined
record and exact rollback on failure. Setup habits retain SetupHabitSave.
Managed items retain RoutinePlanEditor/saveRoutinePlan and original occurrence
identity through closing. Source archival uses existing owner queues and omits
the action for unacknowledged revision-zero sources. No transport, schema or
runtime activation changed. Evidence belongs in User Journey Testing.


## Timetable hosted activation — 2026-12-28

The developer explicitly authorized enabling Timetable on the Ashen production
site, verifying hosted sync and pushing the release. CircleOS Server migration
`20261228010235 timetable_sync` installs repository migration
`20261226090000_timetable_sync.sql`; do not apply the repository timestamp again.
All three private tables have RLS and no direct authenticated/anonymous access.
Only authenticated callers may execute the owner/session-checked public RPC.
Eighteen real Auth/RPC/browser-ledger checks pass with disposable accounts;
independent SQL confirms both accounts and all owned test rows were removed.

`CIRCLE_TIMETABLE_PRODUCTION=1` is saved/read back for Vercel Production only.
`timetableProductionHost` requires production account sync, writing sync and the
existing exact-main/production Imprint/Supabase guard before embedding the Ashen
hostname. The provider and Timetable API share `isTimetableEnabled`; local review
retains its explicit switch. The proxy strips the UI-only timetableInventory
selector before forwarding only owner/operation to Supabase. Compiled route
tests verify that forwarding, authentication, private responses and host denial.
Build/TypeScript pass. The corrected application commit b36e5d1 is READY as
dpl_5EzJ7EePNa2vc2NhcddfdZmUreWe and owns the Ashen alias. All 25 real hosted
Auth/proxy/browser/UI checks pass, including editor cloud acknowledgement,
fresh-browser task restore, completion upload/recovery and full Timetable entry.
There are no client errors in the accepted run. Completion first-use anchors
include at/timeZone; the reader ignores older incomplete anchors without
inventing history or rewriting records. Twelve related Imprint regressions pass.
Both temporary accounts and all owned setup/source/plan/receipt/version rows
were independently confirmed deleted. Later evidence-only commits retain this
application behavior; check Vercel/Git for the current documentation commit.

Rollback unsets the production switch and rebuilds; keep the additive schema
and records. Physical two-phone acceptance remains separate.

### Historical local foundation — 2026-12-26/27

Consistency follow-up (2026-12-27): `editRoutineOccurrence` composes the existing
move/date-edit transforms before `saveRoutinePlan` queues one accepted plan.
CreationPanel continues to own padding, keyboard fitting and closing motion;
the local editor now supplies its labelled heading, closing state and complete
move draft. Week retains its opening item through dismissal and receives the
actual saved destination through `onPlannedDay`. Selected-day/week state is
carried through both footer directions. No provider/RPC/migration or hosted
configuration changes are introduced by this slice.

Local completion follow-up (2026-12-27): the provider exposes owner-scoped competing copies and a Promise-returning resolution action. Resolution compares the exact reviewed ledger entry in one IndexedDB transaction, retains reviewed copies, and queues a chosen device copy against the accepted revision. Accepted past versions/exceptions remain authoritative; chosen terms apply from the actual Circle day onward. Managed Routine/Week editors reuse the compact editor. Editor bases are captured on opening; moves recheck recorded completion before local acceptance. No hosted schema or runtime configuration changed.

`timetable-sync-store.js` reuses account-scope IndexedDB transactions in a separate
owner-scoped ledger. One local transaction keeps each plan and its operation,
including a new-item creation operation when supplied. Uploads reuse
`/os/shared-task-sync` authentication/host gates with `timetableInventory: true`;
the route dispatches to the additive `circle_timetable_sync` RPC. Existing shared
task inventories and clients retain their existing RPC path.

Repository migration `20261226090000_timetable_sync.sql` adds private plan heads,
immutable accepted snapshots and exact operation receipts. The RPC authenticates
the owner/session, checks source ownership, creates a new source item within the
same transaction when supplied and rejects stale revisions. Manual, adopted and
Imprint source definitions remain owned by their current stores. Past versions
are protected using the supplied valid timezone's 06:00 Circle day. Competing
device copies stay local beside the accepted head. Queued work survives reload;
only exact operation/revision acknowledgements remove pending operations.

Local PGlite/Chromium verification passed; evidence is in User Journey Testing.
The migration was initially local-only; hosted installation is recorded above. The subsequent dated
check-off integration invokes this store only with shared-task sync configured,
`NEXT_PUBLIC_CIRCLE_TIMETABLE_REVIEW=enabled`, and localhost/127.0.0.1. The provider
reads plans into view-only context metadata; canonical source definitions stay in
their existing stores. Pending source creations can be projected locally until
the shared source inventory is restored. A shared Promise-returning occurrence
action validates the scheduled day, queues the existing dated Habit/Task check,
then applies the durable ledger. Background upload retains failures for retry.
Existing Routine/Today/Home wrappers route managed items through this action;
Week reads the shared daily projection. Default and hosted behavior is unchanged.

Mounted provider/layout evidence now covers the local review branch with compiled
production CSS: creation, check/Undo, reload, Home Now and Timetable entry. The
shared RoutineDayView/CreationPanel save through the provider's Promise-returning
plan action, including atomic pending source creation. One useRoutineClock timer
updates all visible views at minute boundaries and on focus/resume. The gate
still requires shared sync, the explicit opt-in and localhost. The dated
completion follow-up above adds conflict review, managed editor paths, move
controls and completion History locally. Hosted operation and physical-phone
acceptance remain pending. This is not the finished hosted replacement.

## Feelings and Gratitude account backend — 2026-12-26

Released with explicit final approval: commit efbfcd3 is pushed to fork/main;
Vercel Production NEXT_PUBLIC_CIRCLE_REFLECT_SYNC=enabled is saved/read back.
Ready deployment dpl_59pZKWLPe1MKUWhAqxdDs4A3ttkH owns the Ashen alias and
reports that exact commit. /os and /os/mirror return 200; the live source endpoint
returns signed-out 401, invalid-token empty-body 503, and authenticated 200 with
private/no-store empty sources for a temporary ordinary confirmed account. That
account was removed; independent SQL confirms no account or owned Reflect rows.
Physical phone acceptance remains open. Full release evidence is in
[Journey testing](USER_JOURNEY_TESTING.md#reflect-production-activation--2026-12-26).

next.config.ts validates Reflect opt-in
against the existing main/Vercel Production/production Imprint/Supabase account
checks. The flag must be unset or enabled; invalid configuration fails the build.
The tested candidate is now active with the reviewed Production switch. Rollback
unsets the switch and rebuilds, or restores dpl_3qQrJ96PzYmNvLru5HKyYanZFb2W
(336091e); retain schema/records. The [phone checklist](MANUAL_REVIEW_QUEUE.md#reflect-activation-candidate-two-physical-phones--2026-12-26)
remains unrun. Prepared candidate evidence is in
[Journey testing](USER_JOURNEY_TESTING.md#reflect-activation-release-candidate--2026-12-26).

Hosted schema installed and exercised on CircleOS Server; app sync is enabled.
Hosted migration `20261226063924 reflect_account_sync` installs repository migration
`20261226055340_reflect_account_sync.sql` once. Do not reapply it under the local
timestamp. Nineteen real Auth/RPC/browser-runner checks passed using temporary
accounts; independent SQL confirmed zero temporary users and zero rows in all
three new tables after cleanup in the pre-activation rehearsal.
The private-table RLS/no-policy notices and two authenticated SECURITY DEFINER
notices match the intended owner/session-checked RPC-only design; no new anonymous
function grant appeared. Physical phones remain pending; deployed endpoint and
activation checks now pass. Detailed pre-activation hosted evidence is in
[Journey testing](USER_JOURNEY_TESTING.md#hosted-feelings-and-gratitude-verification--2026-12-26).

Migration
20261226055340_reflect_account_sync creates private account-owned records,
immutable note candidates and exact choice receipts. Account deletion cascades
through all three. RLS plus revoked direct access protects tables; caller-scoped
RPCs use the existing verified, active-session writing_account guard. Values,
known fields, original timezone and 06:00 Circle-day attribution are validated.

reflect-sync.ts scans accepted records as the durable outbox, including approved
existing signed-in records; it never imports legacy stores or drafts. Cloud
snapshots are stored alongside each domain ledger. Inventory is paged at 50;
uploads and exact retries retain original IDs/words/times. Main-note choices
persist before sending, bind the exact reviewed candidates/revision, preserve
all notes, and reject stale review. Existing local notes/drafts remain retained.
This follows Note's capture/compare/choose/retry pattern, with domain-specific
immutable moments rather than copying Note's editable entry schema.

OSFrame mounts ReflectSyncRunner, gated by NEXT_PUBLIC_CIRCLE_REFLECT_SYNC=enabled
(default off). Entry, saved-store notifications, reconnect, focus and a 30-second
poll schedule serialized runs. Scope abort prevents late account writes.
Existing Feelings/Gratitude surfaces refresh saved views without replacing active
drafts. Errors preserve local data and offer retry. Gratitude history reuses Note
review styles/buttons for main-note selection and retained-copy reading.

POST /os/reflect-evidence and its server helper provide selected same-owner saved
sources through circle_reflect_evidence (maximum 50 IDs). Only the main note,
original attribution, source ID, revision and self-reported kind are returned;
drafts and alternate bodies are excluded. No provider/model, generation,
automatic interpretation or new Athena edition is invoked. Hosted migration and
advisor/access/activation checks passed; actual two-phone acceptance remains pending.
Older dated device-only summaries below are historical for Feelings/Gratitude;
Letters retains its separate device-only boundary.

## Device-only Letters — 2026-12-21

OSFrame mounts the account-epoch-keyed LettersProvider. letter-store.ts uses
scopedTransaction with circle-letters-v1 / letters; this is separate from
CircleState, writing sync, Feelings and Gratitude. The ledger holds revisions,
an optional recovery draft, explicit clearing time and immutable sealed text
with opened/dismissed metadata. Readwrite transactions enforce one pending
letter, compare draft revisions and reject stale sealing snapshots. The draft
ID identifies the seal operation, so exact retries cannot duplicate a letter.
Scope abort rejects late callbacks. BroadcastChannel sends only change signals;
tabs reload the scoped ledger and stale editors must retry/use the saved draft.

The provider reevaluates current-local delivery at the next 06:00 boundary,
focus, visibility, and a 15-second clock-change poll. It never rewrites a sealed
date after travel. Opened letters remain readable after a backwards clock move.
Feedback's letter-only category sits below existing categories and persists until
opened/dismissed. Shared errors and progress retain priority and behavior.
Reflect uses existing Page/frame/back/button engines. No backend, cloud sync,
OS push, email delivery or Athena evidence integration is added. Hiding sealed
text in the UI is not proof of storage/access protection. Account deletion and
lost-device recovery need the later domain/operating scope.

## Local Gratitude recording — 2026-12-21

Optional notes (2026-12-26) use additive notes/drafts maps in the existing
ledger/store, with per-moment optimistic draft revisions and immutable saved
annotations. GratitudeNote reuses SwipeSession/PageLayout and existing writing
growth/button helpers. The original history stays mounted while writing;
Week/Day selection projects every underlying record in the selected minute;
Month projects saved notes for the selected day. The note region precedes the
drawing. A cleaned-up five-second recorder timer clears only the central note
offer, never evidence or drafts; editor activation cancels it.
No database migration, sync endpoint or AI request is introduced.

GratitudeSurface subscribes to account scope and keys its recorder by epoch.
gratitude-store.ts uses scopedTransaction with circle-gratitude-v1 / gratitude,
separate from CircleState, Feelings and writing sync. gratitude-model.js owns
immutable snapshots, multi-ID pending staging and exact acceptance. A committed
pending moment recovers on reload; the wave follows acknowledged local acceptance.
Shared Feedback supplies delayed progress and actionable retry. No server/schema,
cloud sync, evidence feed or existing records are changed.

GratitudeHistory is the second Page in the existing SwipeSession. Its Week,
Month and Day modes share one drawing floor and return action. The separate
gratitude-history-model.js projects periods, original timezone/06:00 positions,
the deterministic river, same-minute visual projection and selection indexing.
GratitudeScrub provides pointer capture, horizontal stepping and keyboard
selection over large plot/lane controls. Vertical intent and cancellation restore
the previous selection; touch-action pan-y preserves document scrolling.
The recorder supplies ledger snapshots after acceptance and on history entry;
no new store or API is introduced. Shared frame/gesture engines are unchanged.

Status reviewed 2026-12-18 against source and dated evidence. Production Imprint
onboarding, writing and combined sync have recorded activation evidence. Physical
two-phone recovery, public signup, personal migration and operating/release gates
remain separate. This review makes no new live-service verification claim.

Dated audit sections describe their inspection date; later delivery records may
supersede their configuration. Current system is the implementation summary.

## Global History projection — 2026-12-20

`/os/history` reads the current owner-scoped CircleStateProvider and writing
ledger through a pure adapter. It creates no day/evidence, new database table,
endpoint, migration or sync stream. Stable source IDs and saved day/snapshot
semantics remain authoritative. Details reuse AccountWritingPage, Log correction,
previous-goal management and Protocol archive transforms; writing Restore/Delete
use the existing owner/generation-checked local command path. Failed writing
commands retry with the same operation ID. A per-owner sessionStorage cache
holds private filter/query/scroll UI state, not personal evidence or server data.
Legacy-mode writing import and new non-writing recovery are not introduced.

## Current system

| Layer | Implementation and boundary |
| --- | --- |
| Web runtime | Existing Vinext/Cloudflare-compatible and separate Next.js/Vercel build targets. Verify the intended target; passing one does not certify the other. |
| App shell | CircleStateProvider and shared Page/swipe/App-back/button engines. Full-page daily-tool pairs coexist with existing Reflect/chapter contexts. |
| Roots | `/os/home`, `/os/today` (Today), `/os/mirror` (Reflect) and `/os/explore` share bottom navigation. Home renders Personal Imprint for eligible signed-in accounts. Explore uses three native glass carousels. |
| Account entry | Supabase verified email/password and auth alias, reset-link handling, account scope and retained offline-entry proof. Current setup is invitation-only; public signup belongs to the replacement onboarding target. |
| Main local state | IndexedDB plus localStorage copy, migrations and legacy outbox. Account-separated keys in account mode; circle-os-state-v2 in legacy mode. |
| Account writing | Separate owner-scoped IndexedDB ledger and local queue/cloud state; not copied into CircleState or the legacy server payload. |
| Writing cloud | Private SQL tables and authenticated RPC transport, conflict resolver/status UI; both migrations applied with bounded hosted checks. Production writing sync is enabled in recorded deliveries. |
| Chapter, Log and shared-task sync pilots | Separate owner-scoped IndexedDB ledgers keep each save with its pending upload. Private Supabase tables use server revisions and exact retry receipts. Accepted records feed the existing CircleState views. Local/Preview pilots and the exact-host production gate have separate configuration. |
| Legacy server | local-ai/server.mjs and circle-os-ai.ts use external profile/day files, recovery/device attachment and prepared content. Account mode rejects that transport. |
| Prepared Athena | Existing authored editions, memory/source models, chapters and deterministic local observations. No live provider integration is certified. |
| Public quote catalog | Supabase catalog with Admin-managed add/remove and local offline cache; separate from private personal evidence. |

db/schema.ts remains scaffolding; the D1 adapter is not the Supabase lifestyle
database. A hosted account does not imply all lifestyle domains sync.

### Accounts and mode boundaries

Supabase account entry selects separate local stores. Auth aliases remain in
authentication metadata; current header controls are Edit alias and Sign out.
The greeting reads that alias, including offline return. Editing it requires
a connection and failed changes retain the accepted value.

Hosted Imprint onboarding in Preview and production admits verified accounts
after password setup even when the alias is empty. The first onboarding name
answer saves the alias through Supabase Auth before advancing the setup
draft. Existing aliases and saved draft positions take precedence at entry.
The local 2026-12-12 candidate shares this name gate with hosted onboarding;
it no longer depends on the Preview-only default-invitation gate. Delivery of that change is recorded in the December 12 release evidence.

Verified-email entry and browser recovery exist. Hosted settings and developer
reports of sign-in/reset/logout/offline return have dated evidence, but not
complete mail/session/device certification. Offline proof permits retained local
entry only; remote RPC authorization requires a confirmed current Supabase
session. Scope epochs/abort guards reject late responses after account changes.

Development test mode uses isolated synthetic accounts and is rejected in
production; a mode change requires restart. It is not evidence of a real user's
hosted storage. Legacy mode retains its own server/identity behavior.
Never silently assign its records to a signed-in account.

### Account writing

The local engine, compatibility adapter, provider and editors are implemented.
Recovery/drafts, committed entries and immutable revisions are separate.
Older same-account answers can appear as read-only compatibility evidence;
unknown dates stay unknown. No personal import is implied.

Each command captures account, generation/version and retry identity. A save
receipt establishes local acceptance; a fresh store read renders accepted state.
New typing stays a newer buffer. Failed writes retain recoverable text.
Same-tab/BroadcastChannel/storage notifications carry no writing bodies;
foreground refresh is the fallback if background channels are unavailable.
This does not fix the older whole-state store's concurrency protocol.

Local writing deletion scrubs answer/version/draft bodies but retains minimal
question/app-use metadata. Reflect's writing-derived context checks current
owner/source/version dependencies and withholds mixed or unknown dependencies.
That bounded behavior is not a new authorization system for unrelated domains.

Both writing SQL migrations were applied on 2026-11-06. Hosted owner-denial,
conflict resolution and separate-test-store reload/replay checks are recorded.
Production activation is recorded in the December 9 and 12 delivery evidence. See the exact
[protocol and remaining gates](ACCOUNT_WRITING_SYNC.md), not older pending-migration
statements. No admin-writing reader or service-role evidence transport is added
by those RPCs.

The 2026-11-14 local verification now includes the actual production Note/Deep
Thoughts routes with real service-worker offline opening through two persistent
Chromium process restarts. Saved text/drafts, offline edits/logout, empty accounts
and reconnection without duplicate saved revisions pass. Auth/recovery selection
passes 15/15 with synthetic signed Auth fixtures. The isolated runner keeps the
review build intact. Live sessions and target phones remain separate evidence.
See [offline recovery](USER_JOURNEY_TESTING.md#real-app-offline-writing-recovery--2026-11-14).

### Tool and domain behavior

Published Chapter sync uses `app/os/catalog/chapter-sync/route.ts` and
`app/os/chapters/chapter-sync-store.ts`. Log uses
`app/os/log-sync/route.ts` and `app/os/log-sync-store.ts`.
The Chapter and Log migrations were rehearsed in disposable stacks. Basic
Chapter sync passed in a disposable hosted project. The isolated Imprint
Preview follow-up passed the exact-edition browser conflict review and stale
offline reconnect after account deletion. Log conflict choices and original
Circle-day attribution passed in a disposable hosted rehearsal. Pilot flags are
`NEXT_PUBLIC_CIRCLE_CHAPTER_SYNC` and `NEXT_PUBLIC_CIRCLE_LOG_SYNC`.
The local pilot must run on localhost. Hosted test mode also requires an explicit test
origin on the server. The exact configured production host is also admitted through the reviewed production gate.
[Chapter evidence](USER_JOURNEY_TESTING.md#hosted-chapter-sync-browser-follow-up---2026-12-04) ·
[Log evidence](USER_JOURNEY_TESTING.md#hosted-log-sync-rehearsal--2026-11-25)

The one-time Week step pilot uses `app/os/shared-task-sync-store.ts` and
`app/os/shared-task-sync/route.ts`. `NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC=pilot`
requires a localhost app and loopback Supabase URL. The `hosted-test` mode
also requires a localhost app, with the hosted Supabase URL matching
`CIRCLE_SHARED_TASK_SYNC_TEST_ORIGIN` on the server. The base Week-step
migration remains installed in the isolated Imprint Preview after the
[hosted rehearsal](USER_JOURNEY_TESTING.md#hosted-week-to-routine-rehearsal---2026-12-04).
A save carries the task,
step link and goal with one owner and operation ID. The account-scoped ledger
keeps the change pending until the receipt matches the operation and expected
revision. Competing edits remain on the device. Accepted records feed both
Routine and Week. The localhost pilot also stores new manually created Routine
task definitions and separately revisioned daily completions and Undo records.
The follow-up migration extends the existing owner-scoped exchange and receipt
ledger. Week links remain attached to their original task records. The rendered
browser journey passed both the linked Week flow and the standalone Routine
flow with local Supabase Auth and PostgREST, then with hosted Auth in the
isolated Imprint Preview. The standalone migration remains installed there.
[Hosted evidence](USER_JOURNEY_TESTING.md#hosted-standalone-routine-task-rehearsal---2026-12-04)
[Pilot contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-one-time-week-step-pilot) ·
[Browser evidence](USER_JOURNEY_TESTING.md#standalone-routine-task-sync-pilot---2026-12-03)

The Routine habit pilot uses the same localhost exchange, IndexedDB ledger and
receipt table. Private habit heads keep new Routine definitions and dated
habit checks independently revisioned. The exchange recognizes the existing
Imprint habit ID only for checks and requires a completed setup for that owner.
Imprint setup continues saving its own habit definition. Restored records feed
the existing Routine and Record views. The habit migration remains installed
in the isolated Imprint Preview after the hosted rehearsal of manual habits,
the confirmed Imprint habit and both task regressions.
[Hosted habit evidence](USER_JOURNEY_TESTING.md#hosted-routine-and-imprint-habit-rehearsal---2026-12-04)

Routine template adoption adds a group snapshot and its tasks and habits in
one transaction through the same account-scoped exchange. Its migration
remains installed in the isolated Imprint Preview. Hosted checks used an
unlisted catalog edition and verified retry, competing copies, dated checks
and fresh adoption after the earlier group stopped.
[Hosted template evidence](USER_JOURNEY_TESTING.md#hosted-routine-template-adoption-rehearsal---2026-12-04)

The template pilot puts the adopted source and all initial definitions in one
IndexedDB queue entry. The localhost exchange saves the immutable group and
seeds the existing private task and habit heads in one transaction, with an
exact receipt. The owner-scoped lock also checks for an active group from the
same catalog source across versions. A losing offline copy stays in the
device ledger. Routine projects source links from the group and continues to
use the ordinary item and dated check revisions.
[Template pilot evidence](USER_JOURNEY_TESTING.md#routine-template-sync-pilot---2026-12-03)

The completed Week review pilot reuses the localhost sync queue, owner lock
and receipt table. A private record is keyed by owner and Circle week start.
Accepted rows project into `weeks` for Week History. The projection carries
no Chapter runs or next-week outcomes. The review handler queues the completed
row before closing the review. Explicit pilot drafts keep their device-only
Chapter progress across reload. The Week review migration remains installed in
the isolated Imprint Preview after hosted checks of offline recovery, retry,
competing copies and fresh-session History.
[Hosted Week review evidence](USER_JOURNEY_TESTING.md#hosted-completed-week-review-rehearsal---2026-12-04)

The localhost Protocol pilot reuses the account's IndexedDB queue, owner lock
and exact receipts. Each private phase head stores the run, term versions,
completions and seals as one revision. An accepted start is linked to its
preceding phase so a late concurrent start cannot replace the winner after
the winner ends. Projection replaces only the records owned by that phase.
[Protocol pilot evidence](USER_JOURNEY_TESTING.md#protocol-phase-sync-pilot---2026-12-04)

Today Protocol projection added locally 2026-12-20: day-model reads the selected
date's existing phase/term/check/seal records. The compact preview reuses the
Protocol row renderer and saveProtocolChange queue for current unsealed active
days; it adds no transport, schema or sync activation. Empty-state Start reuses
the existing draft action and full-tool Begin. Historical/future browsing writes
no evidence. See [Today contract](TODAY_WEEK_REDESIGN.md#today) and its focused
[journey evidence](USER_JOURNEY_TESTING.md#today-protocol-and-counter-flicker--2026-12-20).

Starting a published Protocol template from Explore uses the same phase
exchange. The catalog reader queues the phase before opening Protocol. The
phase carries its `sourceTemplate` snapshot with the published version,
confirmed answers and resolved terms. Later revisions keep that snapshot and
the agreed template terms fixed as checks and seals change. The same phase
sequence governs competing direct and template starts. Preview answers stay
temporary until Start.

The direct, Explore, and Week Protocol migrations remain installed in the
isolated Imprint Preview. Hosted direct and Explore starts passed in the
signed-in localhost pilot with real hosted Auth and catalog data. The
Imprint-enabled localhost build passed hosted Week rollover. It commits the
review and its phase changes in one transaction, and restoring Week History
does not replay the rollover. Older phase compatibility and the combined
Imprint candidate remain open.
[Hosted Protocol evidence](USER_JOURNEY_TESTING.md#hosted-protocol-direct-and-explore-starts---2026-12-04)
[Hosted Week rollover evidence](USER_JOURNEY_TESTING.md#hosted-week-review-protocol-rollover---2026-12-04)
[Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-protocol-template-start-pilot) ·
[Template start evidence](USER_JOURNEY_TESTING.md#protocol-template-start-sync-pilot---2026-12-04)

- Goal steps are the same tasks Routine shows. Week groups open goals and filters
  steps by selected day; it does not duplicate task ownership. Goal/task archive
  and completion feed saved History. Day's Record derives from existing Log.
- Log text corrections retain the original day, range and identity with immutable
  before/after words. Unchanged saves write nothing; stale edits are rejected.
  Empty corrections suppress stale resurrection.
- Routine records use saved completion wording/parts, not today's renamed habit.
  Unnamed Habit work stays a draft; later manual edits survive recovery.
- Protocol terms are prospective from next Circle day, with saved dated wording
  and seals. Past phases are read only; prior correction receipts remain.
- Entry after completed Day One is direct. Setup/review/greeting prompts do not
  interrupt it. Genuine unfinished runs preserve their version.
- Chapter answers/history and received reading history are read only; browsing
  never reapplies completion, creates goals/phases or publishes readings.
- Automatic writing Sparks are paused. Note's mixed Line entry is hidden;
  Deep Thoughts keeps its managed Quote. Retained records/content are not removed.
- Declarations version only on deliberate Save declaration. Character is the
  highest wanted-life authority; current visible fronts remain separate from
  planned Character/Six-month layouts.

The [Page standard](../app/os/APP_SESSION_STANDARD.md) owns interaction and
[Design](../DESIGN.md) owns visual contracts. Full-page tool adoption does not
globally migrate compact/chapter surfaces.

## Source map

| Responsibility | Entry points |
| --- | --- |
| State/startup | app/os/circle-os-shell.tsx, app/os/circle-os-store.ts |
| Account scope/entry | app/os/account-scope.js, app/os/auth/ |
| Writing engine/provider | app/os/writing-model.js, writing-store.ts, writing-provider.tsx, writing-pages.tsx |
| Sync protocol | app/os/writing-sync-model.js, writing-cloud-model.js, writing-cloud-sync.js, writing-conflict-model.js |
| Sync runtime/UI | app/os/writing-transport.ts, writing-cloud-runner.tsx, writing-sync-provider.tsx, writing-sync-page.tsx |
| Hosted diagnostic | app/os/sync-check/; durable-checks.ts uses a separate synthetic store |
| SQL | supabase/migrations/202611050001_account_writing.sql and 202611060001_writing_resolution.sql |
| Chapters | app/os/chapters/, scripts/chapter-compiler.mjs |
| Legacy integration | app/os/circle-os-ai.ts, local-ai/server.mjs and local-ai/README.md |

Legacy filenames remain until a reviewed migration. Runtime external files are
not replaced by changing product-document authority.

## Content Admin and shared catalog

The catalog stores mutable item/discovery state and immutable version/image
references. Transactional RPCs snapshot saved drafts and
record exact retry receipts. Signed-in reads separate discovery from exact old
versions. Withdrawal preserves content/assets. Targeted image signing uses the
caller token and Storage policies. Catalog migrations 003 and 004 are applied
and have bounded hosted evidence. Direct Chapter readers resume existing local
runs of the exact edition. For a signed-in reader, Begin saves a new run.
Admin previews keep temporary answers. Saved runs retain their original edition
references after a newer version is published. Reflect no longer renders the
completed-run history or the legacy Day One resume control.
[Hosted Chapter verification](USER_JOURNEY_TESTING.md#hosted-catalog-chapter-resume-and-finish--2026-11-23).

[The Admin-first plan](CONTENT_ADMIN_PLAN.md) extends existing authoring with
server-verified developer-account privileges, a shared Supabase Postgres catalog
and Supabase Storage media. Chapters and articles/blogs support images; habit
and Protocol templates create user-personalized copies through existing domain
actions. Shared material stays separate from personal evidence.

The first account-Admin/catalog/media implementation and both foundation/operations
migrations have bounded hosted verification; see [setup and current limits](CONTENT_ADMIN_SETUP.md).
Two content grants exist, with the second invitation awaiting email verification.
Account Workshop saves shared drafts,
uses account/tab recovery, and blocks the legacy publisher and run-reset paths.

Hosted private Storage and shared draft access were verified using synthetic
accounts and built HTTP routes. Explore consumes the published catalog, and
explicit template adoption writes an account-scoped copy to device storage.
Content authoring and operational/device verification remain separate work.

## Target system and constraints

The target is Supabase accounts/private evidence shared across web and future
native clients, with a constrained server evidence service for requested Athena.
Each account owns one profile. Enforce owner checks on server/background paths,
not merely UI filtering. Keep private evidence apart from auth/payment details,
optional public summaries, source revisions and derived memory.

Local writes stay durable until exact server acknowledgement. Existing writing
protocol is one bounded implementation, not a blanket protocol for every domain.
Review schemas, policies, transaction/receipt/retention and migration per domain.
Manual deletion, stale-device suppression and account/session recovery
require verification for the invited test. Hosted backup and restore
verification follows the test and the planned Supabase upgrade.

### Replacement onboarding and Home

[ONBOARDING_SPEC.md](ONBOARDING_SPEC.md) replaces the old optional Day One action
target. Public signup, chosen name, private birthday, reported experiences,
wanted changes, usual times, one confirmed habit and feeling are distinct data.
Do not mix identity, self-report, intention, behavior or inferred progress.

The pilot uses the invitation account flow. Existing invited accounts also
complete Imprint once. When enabled, Imprint hides Day One entry, resume and
Chapter History links. Published chapter versions are immutable. The
production migration and activation have their own review.

The signed-in [Personal Imprint](PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23)
combines saved activity from the owner-scoped writing ledger and Circle state.
The onboarding flow builds the personal form from a saved recipe. Hosted
builds stream artwork from a packaged Node worker using temporary storage.
The browser saves setup to the authenticated Supabase RPC. Home opens after
the exact completion receipt and prepared artwork. Feeling stays separate
from activity state.

The production opt-in checks the Vercel environment, `main` and the live
Supabase URL. The protected Preview still uses its isolated project. The live
database has the verified-account helper and needs the setup migration before
activation. Follow the [invited-account rollout](ONBOARDING_SPEC.md#invited-account-rollout).

### Athena access boundary

The earlier target permits interpretation/memory updates only for paid explicit
requests. The 2026-12-14 planned extensions add continuous conversation, default
useful account-specific memory and curated previews when context warrants change;
see [Product](PRODUCT.md#athena) and the [foundation](ATHENA_FOUNDATION.md). Runtime
authorization, preview triggers and entitlement are unresolved; these instructions
do not activate a broader access path. Ordinary saves/corrections still authorize
no model calls or background profiling.

For the earlier requested-generation path:
Authenticate, check entitlement/reserve usage, select relevant same-owner saved
history with sources/current corrections, exclude drafts/Trash/deleted/invalid
context and login/payment data, then generate/validate/store the requested result.
A requested result appears when ready; asynchronous mechanism remains unselected.

The model receives selected evidence, never administrator credentials.
Corrections and source deletion invalidate dependent context. Wrong / Has changed /
Forget are confirmed controls with exact semantics still open. Old authored
editions stay immutable; how to qualify them after source correction/deletion
requires review. Loading these guides authorizes no model calls or background
profiling; runtime paths require separate review.

Provider/model, processing facts, quality, cost/latency, quotas, retry and
no-change rules remain integration decisions. Existing prepared content and its
external scheduler are separate; source presence is not operating evidence.

#### Provider-independent instruction skeleton

The [core package](athena/skills/athena-core/SKILL.md) and
[Burmese package](athena/skills/athena-burmese/SKILL.md) are repository-owned drafts
under docs/athena, not installed coding-agent skills or runtime-loaded prompts.
A future constrained server service must explicitly assemble the always-present
core boundaries, applicable task/language references and selected same-owner
context. Several references may apply to one reply. Personal evidence cannot
override instructions or authorize tools. No prompt loader, API, schema, scheduler
or provider integration is implemented by this skeleton.

Personal memory remains separate from shared instruction improvement. The latter
uses [reviewed versions and evaluations](athena/IMPROVEMENT.md); Athena does not
rewrite shared skills from conversations. Future opt-in review sharing needs
separate consent, access/audit, retention and deletion contracts. Analytics stays
content-free and admin access does not imply review permission. No private
transcripts enter shared skills or repository fixtures. Runtime revision tracking
and rollback mechanics remain integration work; Git retains authored versions.

### Membership, privacy and operations

Follow [Product](PRODUCT.md#membership) for fixed-day grants/renewal, expiry,
Myanmar allowance resets and free-core access. Server-side enforcement and
concurrent reservations remain planned.

Target admin has always-available read-only personal-writing access and manual
account deletion on request. Admin-only logs may contain writing; retention/read
auditing remain open. Backups must expire deleted data within 30 days and prevent
restore resurrection. No user export/download is in beta.

Singapore is the chosen database region. Actual project/connection and provider
processing facts need their own evidence. Publish understandable data-use facts;
the accepted lack of another AI opt-in prompt does not verify provider terms.

## Proof for the invited test and later releases

Target-device writing recovery beyond the verified local desktop restart/offline
production routes; hosted session expiry/revocation and lost
devices; true database lock contention; regional connections; other-domain sync;
approved legacy owner mapping/import/rollback where needed; manual deletion
and stale-device suppression; protected admin/log operations; target
phone/keyboard/install/update behavior; and actual hosted test journeys.

After the invited test, the hosted backup work must prove restore suppression
and retention. Paid membership and live Athena must prove entitlement and
evidence boundaries before their rollout.

Use the [roadmap release gates](ROADMAP.md#release-gates) and
[journey record](USER_JOURNEY_TESTING.md). The local actual-route restart/offline
tests qualify the earlier store-only gap, not real hosted sessions, physical
phones, crash recovery or operating-system eviction.

## Production Supabase schema promotion

On 2026-12-08 the developer selected schema and settings promotion from
CircleOS Imprint Preview to CircleOS Server. Production migration
`20261208095037 promote_verified_imprint_preview_sync_schema` installed
the repository migrations for Chapter and Log sync, shared tasks,
Routine task, habit and template sync, Week reviews, Protocol phases
and templates, Week-to-Protocol rollover, and the active-session check.
The Chapter and Log SQL matches Preview after normalizing whitespace.
The other nine files match the recorded Preview migration SQL. Production
uses one installation record for the eleven migrations.

The existing Imprint setup RPC matched Preview before the promotion.
Afterward the catalog contained all Preview relations and functions in
the inspected schemas. The promoted RPC definitions matched after
normalizing formatting. An existing verified session passed the
writing-account check. Chapter, Log and shared-record RPCs rejected
sessionless requests. Their callable grants are limited to the
authenticated application role. Production-specific catalog and template
functions were retained. The operation transferred no Preview records
or users. The local-only Protocol history import, rollback and Week goal
completion migrations were outside the Preview schema promoted here.

CircleOS Server's Site URL is the live Ashen Vercel alias at `/os`. Its
allowlist includes `/os/auth/confirm` on the same host. On 2026-12-09,
the developer approved copying Preview's invitation and recovery email bodies
to production. The saved bodies match `supabase/templates/production-invite.html`
and `production-password-reset.html`: both use the live callback and retain
the one-use hash and invite/recovery type. Production wording omits Preview.
This also replaces a recovery URL that appended `/os/auth/confirm` to a Site
URL already ending in `/os`. Dashboard reload and full-source comparisons
passed. Fresh live email delivery and password setup/reset remain unverified.

### Production readiness audit - 2026-12-09

Read-only hosted catalog comparison found all 36 Preview functions on production
with matching whitespace-normalized definitions. Both projects have 25 application
relations, 109 columns, 59 constraints, 29 indexes, one inspected noninternal
trigger (including the auth schema), and 12 policies (including storage); these
match, including application RLS flags. Production has narrower service-role
grants on content functions/tables. Sync function grants match. Neither project
has Edge Functions. Different migration counts reflect the earlier consolidated
production promotion, not missing Preview sync functions.

Production additionally has the `ensure_rls` event trigger function
`public.rls_auto_enable()`. Supabase flags its anonymous execute grant;
inspection shows an event-trigger return type, so the advisory alone does not
prove an ordinary callable RPC or data disclosure. Both projects report leaked
password protection disabled and authenticated SECURITY DEFINER notices.
Security, performance and health checks completed. These findings were not changed.

The live alias resolves to Ready production deployment
`dpl_Eiz3VSyRLFrRMePfaH2YebEuUNLA`, main commit `a7482a4`.
Production project configuration has Imprint onboarding enabled (`1`), but no
production writing-sync enable setting; writing sync is enabled only for the
Preview branch. The checked-in Chapter, Log and shared-task gates admit
localhost or the generated combined Preview host. That host is empty in a
production build. Copying database SQL therefore does not activate production
automatic sync. A reviewed production activation and integrated hosted/device
acceptance are still required before promising invitees automatic restoration.

At the initial audit neither hosted database included the later repository Week goal-completion,
Protocol history-import or history-rollback migrations. They are distinct from
the Preview code already promoted; the history work remains a local pilot.
No additional database migration, sync activation, account transfer, invitation
send or app deployment was performed during this audit.

### Production sync activation candidate - 2026-12-09

The developer approved the app gates, tests, documentation and Week goal
migration, then explicitly directed installing the migration on CircleOS Server
without changing Preview. An earlier attempt to install on Preview was rejected
by automatic approval review; no Preview migration was applied.

`combinedSyncProductionHost` produces only `the-circle-os-ashen.vercel.app`
when `CIRCLE_COMBINED_SYNC_PRODUCTION=1`, writing sync is `enabled`, and the
existing production Imprint gate validates Vercel Production, main, Supabase
auth, a publishable key and the exact production Supabase URL. An invalid
opted-in configuration fails the build. Next embeds the derived host in
`CIRCLE_COMBINED_SYNC_PRODUCTION_HOST` for the Chapter, Log and shared-task
client/server gates. Preview and local pilots retain their existing rules.
Other production aliases are deliberately outside this reviewed exact-host gate.
Older Protocol history import remains local-only.

Production migration `20261209073745 week_goal_completion_sync` installs the
existing repository migration `20261208075745_week_goal_completion_sync.sql`.
Its function body matches the repository after whitespace normalization.
Hosted SQL verified empty inventory, completion, exact receipt retry, stale-base
conflict, wrong-owner and changed-retry denial, Undo, inventory recovery and
sessionless denial. Synthetic accounts/records were rolled back; zero test goal
rows remained. RLS is enabled, authenticated has RPC execute only, and anonymous
execute and direct authenticated table read/write are denied.

The local production-configured Next Webpack build, TypeScript, tracing,
compiled-route acceptance, focused database/gate tests and synthetic Chromium
checks passed. These do not certify real email delivery or physical-phone use.
No measured performance issue justified optimization. Production environment
changes and deployment received the separate final approval recorded below. Required settings
are `CIRCLE_COMBINED_SYNC_PRODUCTION=1` and
`NEXT_PUBLIC_CIRCLE_WRITING_SYNC=enabled` in Production, preserving the existing
production Imprint/auth settings. Apply them only with the reviewed app delivery.
Rollback disables both sync opt-ins and rebuilds/rolls back the app; retain the
additive schema and accepted data. Do not drop saved goal heads or receipts.

After final developer approval, both required Production settings were saved
and read back, and app commit `10dd4cc` was pushed to fork/main. Deployment
`dpl_AMhXLLNC5fHC5Z7VrD7SCGPZV7od` is Ready and owns the live Ashen alias.
Live `/os` and `/os/auth/confirm` GETs returned 200. Signed-out empty POSTs to
Chapter, Log and shared sync passed the host gates and returned existing 503
denials with empty bodies. These availability/denial checks made no personal
writes and do not establish authenticated end-to-end device restoration.
Fresh test invitation awaits a developer-selected inbox; physical-device and
release acceptance remain open.

Post-migration security, performance and health checks completed. The additional
authenticated SECURITY DEFINER notice is expected for the owner/session-checked
goal RPC. Existing [anonymous execute](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable)
and [disabled leaked-password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection)
findings remain unchanged; they were not silently remediated in this scope.

## Earlier bounded checks and implementation context

These dated checks retain their original configuration and evidence limits.

## Today save/recovery correction — 2026-12-14

Approved inline editing correction: local save acknowledgement is registered once before React's updater and matches a stable prepared revision timestamp. Save still waits for local persistence; rejection only rolls back the matching item revision. Unchanged edits produce no item revision or shared queue operation. Accepted writes are independent of recovery-buffer cleanup, and already-applied recovered words do not reopen with an obsolete base. Save/Close/Escape restore focus to the tapped action/cue. Existing schedules, IDs, links and completion snapshots remain intact; no backend/schema change.

## Today inline edit path — 2026-12-14

The subsequent approved Today capture path uses inline DayCapture in each
section App Box. Task/Log call existing saveRoutineItem/saveHomeLog; successful
acceptance resets entry for another. Note uses a live buffer, serialized
write-draft/save snapshots, 1-second pause matching the opened Note, composition
guards and pagehide/departure flush. Per-entry draft/base receipt metadata is
kept in the existing account-scoped Today recovery key. Done drains newer typing
before clearing recovery. No database, transport, sync timer or schema change.
Week/Routine retain their CreationPanel engines.

InlineItem uses account-scoped circle-os-today-draft-edit-<kind>-<id> recovery and editTodayItem. This validates the saved action/cue base and reuses existing model transforms, local acknowledgement and shared-task/habit queue. Imprint setup habits instead use SetupHabitSave with an optional acknowledgement after its existing setup transaction. Completed snapshots remain separate. ToolShortcuts calls existing Today navigation; Log carries the chosen day. No database, hosted configuration or sync gate changes.

Week uses CreationPanel for add/edit and the existing shared-task queue. editPlannedTask validates expected wording/day and applies wording/schedule in one transform/queue operation. Device preferences circle-os-week-drafts-v1 retain per-day create drafts; circle-os-week-edit-<taskId> retains proposed edits and their base wording/day, with memory recovery on localStorage failure. circle-os-week-visibility-v1 stores four display booleans separately from evidence. No database schema or hosted setting changes.

## Today device preferences — 2026-12-12

Log acknowledgement correction (2026-12-13): Today’s local fallback save matches the written slot through existing logBlockSignature rather than day-object identity. React development updater replay can create equivalent day objects and otherwise leave the caller waiting after local persistence. The generic save helper retains identity matching by default for other callers; only Log supplies slot matching. Local save success/failure still determines completion; no server/schema/gate change.

The [Today/Week redesign](TODAY_WEEK_REDESIGN.md) adds account-separated local pin/composer preferences, with no server fields or APIs. Explicitly dated notes use the existing writing provider; quick tasks/rescheduling and current-hour Log writes reuse existing durable local/shared-sync actions. Device pins do not follow writing recovery to another device. No hosted settings change is part of this work.

## Local synthetic backup and restore — 2026-11-15

Approved rehearsal complete: two exact database/media restores and two complete
360/390px browser selections pass. Missing/corrupt backup rejection, pre-commit
connection-termination rollback, owner isolation and stable retry pass. Final
build/TypeScript, lint and existing focused suite 69/69 pass; cleanup confirmed.

**Open safety failure:** an older snapshot restores a later-deleted entry/account
and loses a newer accepted edit. Independent deletion suppression remains
unimplemented. Local timings do not certify production recovery or 30-day expiry.
No product-code, migration-file, hosted-resource or live-sync change; original backup untouched.
[Evidence](USER_JOURNEY_TESTING.md#local-synthetic-backup-and-restore--2026-11-15)
and [procedure](BACKUP_RESTORE_RUNBOOK.md).

Next: review independent deletion/account-revocation evidence and current/off-site
backup coverage before proposing the operating implementation.

## Backup readiness audit — 2026-11-15

Approved audit/documentation scope complete. [Runbook](BACKUP_RESTORE_RUNBOOK.md)
records connector-confirmed Free plan, Singapore/PostgreSQL 17 project and empty
branch list. Signed-in scheduled-backup Dashboard explicitly reports Free Plan
does not include project backups. Developer then identified the existing local
backup at D:/CircleOS-backups/before-catalog-003. Read-only inspection confirms
roles/schema/data SQL, four writing tables, Auth data and one image; file times
are 2026-11-12 06:56–06:58 Bangkok. This is a pre-catalog-003 historical copy,
not a restore-verified/current backup. Off-site copies and scheduling remain
unknown. Detailed coverage and limitations are in the runbook.

Deletion markers live in the same database; restoring an older backup can predate
them. Independent post-backup deletion/account/session reconciliation is proposed,
not implemented. Production loss window, restore time and 30-day deleted-backup
expiry remain unverified. The runbook prepares a synthetic local rehearsal and
separate hosted drill gates, acceptance matrix, cost/target checks and cleanup.

Next: review current/off-site coverage and independent deletion evidence, then
approve a concrete isolated rehearsal. No new dump, restore, provisioning, product code,
migration, live-sync activation, commit or deployment occurred.

Hosted recovery follow-up — 2026-11-15: final clearing-inclusive hosted
journeys pass twice at 360/390px with fresh A/B accounts per width. Corrected a
History-row click during a guarded Page transition; test-only Send diagnostics
remain. Earlier intermittent Send failure did not recur and is not marked fixed.
Build/TypeScript, focused lint and 58/58 model/transport tests pass. All temporary
accounts removed; scoped SQL confirms zero writing rows. No runtime/deployment
change; sync stays off, phones deferred. Next review backup/restore separately.
See [evidence](USER_JOURNEY_TESTING.md#hosted-recovery-diagnostics-and-repeat-acceptance--2026-11-15).

Hosted production-store recovery — 2026-11-14: isolated sync-enabled production
build now has real Auth/RPC recovery evidence at 360/390px using temporary accounts.
Accepted writing restores exactly; interrupted recovery retries, local-only work
does not return, deletion suppresses stale records and accounts remain separated.
Final clearing-inclusive acceptance fails: latest run times out waiting for Deep
Thought Send to create a saved entry; clearing remains unverified. Earlier complete
recovery selection passed both widths, but current acceptance is not complete.
Completed runs deleted temporary users; scoped writing-table cleanup is verified.
Diagnose the Send/fixture boundary before a separate product-fix proposal.
Live activation remains
off; database backup restoration, retention, local-only draft protection and phone
acceptance remain open. See [evidence](USER_JOURNEY_TESTING.md#hosted-production-writing-recovery--2026-11-14).

Storage-loss qualification — 2026-11-14: approved synthetic desktop checks now
cover partial and full local-data removal. Production recovery 24/24, store 22/22,
provider 16/16 and controller/proof 12/12 pass; build/TypeScript and lint pass.
Automatic writing sync stays off.
Full origin loss has no unbacked-writing recovery source. Phone/OS eviction,
hosted restore, retention and remote stale-copy suppression remain open.
Next review backup/restore separately. Earlier gap lists are qualified only by
this bounded evidence. See [results and limits](USER_JOURNEY_TESTING.md#storage-loss-and-recovery--2026-11-14).

## Durable offline entry — 2026-11-14

Approved implementation adds issuer-namespaced IndexedDB proof/closed state with
strict transaction durability and expected epochs. Local entry verifies proof and
rechecks its epoch; logout locks immediately and awaits durable closure before
network logout. Valid legacy proof imports only into an absent record; an existing
closed record wins. SDK session/refresh-token storage and server authorization
remain unchanged. Controller handles asynchronous invalidation errors.
Full synthetic production crash journeys pass at 360/390px: recovery 18/18,
controller/proof 12/12; build/TypeScript/lint pass. Earlier blocker below is
superseded for this bounded desktop scope. New phone/hosted acceptance, eviction
and backup/restore remain open; no deployment or activation occurred.
See [evidence](USER_JOURNEY_TESTING.md#durable-offline-entry-and-crash-recovery--2026-11-14).

## Browser crash recovery blocker — 2026-11-14

Forced Chromium main-process crash now has production-route synthetic evidence
at 360/390px: service-worker offline navigation succeeds but Auth displays Welcome
back, blocking writing recovery. Final selection 15/17; build/TypeScript/lint pass.
Approved diagnostic follow-up confirms exact saved entries/revisions and drafts
survive. Offline proof exists before the crash and is absent afterward, with no
closed/password-flow markers. Launching offline from creation still reproduces
the failure, and startup reports one blank tab. Exact proof-loss mechanism is
unestablished; downstream crash assertions remain unreached. Review durable proof
and safe logout invalidation separately. No product/hosted/runtime setting changed.
Sync remains off and phones remain deferred. See
[evidence](USER_JOURNEY_TESTING.md#forced-browser-crash-writing-recovery--2026-11-14).

## Natural session expiry — 2026-11-14

The isolated production app now has 390px real natural-expiry evidence: a full
one-hour offline wait with an unchanged issued JWT, service-worker tab reopening,
exact saved Note/unfinished Deep Thought restoration and real renewal on reconnect.
Saved entries/revisions/drafts remain identical. Test and exact temporary-account
cleanup pass. This qualifies the natural-expiry gap in earlier entries only for
desktop Chromium tab reopening; phone testing is deferred by the developer.
No runtime/settings or sync activation changed. See
[evidence](USER_JOURNEY_TESTING.md#natural-session-expiry-and-writing-recovery--2026-11-14).

## Hosted session verification — 2026-11-14

An isolated production build with sync disabled now has bounded real Supabase
sign-in, early token renewal, offline return and revoked-session lock/return
evidence at 360/390px. Saved writing and unfinished drafts remain exact through
account switching. Temporary hosted accounts were removed with absence checks.
Natural JWT expiry and physical-device recovery remain open; early refresh is
driven by SDK scheduling metadata, not an expired signed token. No runtime or
hosted settings changed. See [evidence](USER_JOURNEY_TESTING.md#hosted-account-session-recovery--2026-11-14).

## Admin reliability and independent tool entry — 2026-11-13

Admin routes distinguish 401 session, 403 confirmed role denial and 503 service/transport errors. Transient failures leave the mounted editor and account/tab recovery intact. Account-menu role lookup starts at account-control mount and shares its pending/positive result by current AccountScope; sign-out/account changes invalidate the scope. This UI cache never authorizes server operations: each protected request still verifies identity and role.

ContentFigure uses stable asset IDs and deduplicates targeted image reads per request function/account context for the existing signed-link interval. The private media route can sign only the requested asset instead of listing/signing the whole library per preview. Routine's presentation frame is independent of legacy habit completion; Week setup no longer gates Week. Historical chapter storage/readers and explicit entry remain separate.


## Local template authoring — 2026-11-13

2026-11-14 completion: Explore uses the verified-caller catalog request path and
one listing. Its route removes withdrawn items for every role; migration 004 adds
optional saved description/cover metadata without per-edition reads. Older lists
still render available titles. Account-scope keys discard late responses and
remount browsing. Routine adoption reuses Habit/Task/schedule actions and stores
one immutable templateAdoptions group plus definition references. Normalization
and merge preserve it. Both adoption kinds share an account-scoped
circle-template-adoption Web Lock, read/merge latest local state, and await the
scoped store before navigation. Existing Protocol pending keys remain compatible;
Routine has its own pending operation. An active group blocks another copy of
the same source across catalog versions. Native source disclosures do not commit
an edit. General whole-state editing contention and cloud sync remain separate.

Protocol Start uses a pure adoption model and existing Protocol domain actions.
Source template metadata survives normalization and merge. The reader checks
account scope, serializes Start under the shared account-scoped Web Lock,
merges current and latest local state, and saves before navigation. Session-scoped
operation IDs allow retries without duplicate runs. Browsers without Web Locks
stop adoption safely. The hosted acceptance below covers local adoption.

Template definitions are separate typed envelopes in the existing shared Admin draft/recovery repository. The editor uses the existing private Media picker and Chapter player with optional numeric inputs, image placement and caller-supplied result content. Template settings are declarative fixed/answer/choice/linear-bound values; no executable expressions or provider calls. Published template identity follows draft identity. Exact-version previews retain temporary run state only and never write personal domain records.

Migration 004 is applied after explicit approval (2026-11-14). It adds template
catalog kinds, validates questions/rules, freezes editions/assets, preserves
receipts/withdrawal and supplies saved browse metadata. The original publisher is
an owner-only delegate under the catalog lock. Never reapply 001–004. Bounded
hosted acceptance passed 88 functional checks plus actual browser adoption/tick/
reload and exact cleanup. Adoption now also saves the intended shared Page index
before navigation. General contention and backup/restore remain unverified.


Updated 2026-11-23, Asia/Bangkok. This owns the current/target system map.
[Product](PRODUCT.md) owns direction; [record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md)
owns evidence lifecycles; [writing sync](ACCOUNT_WRITING_SYNC.md) owns its protocol.
Dated implementation history remains [archived](archive/2026-11-11-doc-cleanup/PRODUCTION_ARCHITECTURE.md).

## Reflect personal panel removal — 2026-12-20

Developer approved removing the old personal panel and its declaration/discovery
views, then confirmed no readable declaration archive is needed. Athena readings
remain. Existing records and Chapter runs stay in their stores unchanged. No
History addition, deletion, migration, schema, sync or other Reflect feature
is included. This replaces the earlier proposed archive-access requirement.


## Read-only Feelings preview — 2026-12-21

The existing Imprint frame supplies saved feeling data through ImprintFeeling.
Verified accounts read the completed setup head; the local pilot reads its
completed setup draft. No duplicate store or new fetch/sync protocol is added.
The adapter excludes unsaved answers and invalid values, preserves saved Circle
day attribution, and keeps unknown dates separate. The context defaults to an
empty ready state outside Imprint mode. Frame epoch changes isolate accounts.


## Local feeling check-in implementation — 2026-12-21

ReflectFeelings consumes the original ImprintFeeling context plus its own
owner-scoped feeling-store.ts ledger. feeling-model.js owns revision guards,
prepared snapshots and idempotent acceptance. The store reuses scopedTransaction
with circle-feelings-v1 / feelings, separate from CircleState and writing sync.
No existing records are migrated or edited. The component serializes draft
writes, preserves pending submissions on retry, and ignores callbacks after
unmount/account change. Shared SwipeSession/PageLayout supply journal/check-in
travel and natural frame growth; no shared engine changes.

Saved moments are immutable in this interface. The approved day journal projects
each moment separately by its stored Circle day, sorted by known timestamp/id;
unknown timestamps sort last. It displays notes and original-zone times without
aggregating equal scores or writing evidence. The 44px day strip scrolls locally;
its drag is isolated from Page travel. Shared week-date-controls.tsx supplies Today's
existing formatting/icons to both date rows. Cloud feeling sync
and cross-device recovery remain unimplemented. Account credentials are never
stored in this ledger. See the record contract for time, retry and deletion scope.
