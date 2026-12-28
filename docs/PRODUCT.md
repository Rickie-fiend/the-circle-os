# Circle OS product

## Home Protocol stack — 2026-12-28

Home now includes today's Protocol terms between Tasks & Week steps and Goals.
The heading is the saved phase name, or Monk Mode. Non-negotiables (N/N) and
negotiables share one stack. Check/Undo shares dated Protocol records; sealed
terms are read only and missing phases are hidden. This supersedes the older
unimplemented Home Protocol references below. Editing/sealing remain in Protocol.

## Timetable day agenda and Routine restoration — 2026-12-27

Approved Routine visibility correction (2026-12-28): both Today's Routine preview
and the opened Routine task list show timed tasks only during their scheduled
window, including the start and excluding the end. They update automatically
with the shared clock and on return to the app. An optional end uses the existing
next-distinct-task-start/06:00 rule. Overnight tasks retain their scheduled day.
Outside the window, even checked timed rows leave Routine; Timetable and saved
completion/History records remain. Ordinary tasks and habits keep their existing
rules. Other-date Routine browsing does not project today's active timed tasks.

Approved follow-up (2026-12-28): repeating Timetable edits apply to today and
every future occurrence, preserving earlier dates. Timetable no longer offers
per-date scope or moving. Optional end time remains; removing it collapses the
setting. Home Now uses the shared Habits/Tasks stack presentation and browsing,
without another Now/time line above the task words.

Approved replacement of the earlier mixed Routine/Timetable layout: Today restores its original inline Add task flow, first-five/Show all list and checked-only Done disclosure. A separate compact Timetable card follows Routine. Timetable contains timed tasks only, in a full-width selected-day agenda; no habits, untimed tasks or empty hour grid. One entry wraps naturally; multiple entries starting in one hour expand together. Start is required, end optional, and actions read Add/Save. The complete Today seven-day selector is shared with Timetable, including selected styling and horizontal scrolling with a hidden scrollbar. Its week range opens a month calendar; selecting a date highlights it in that full week, including month/year boundaries. Timetable/Week titles remain outside the shared glass frame. Task rows sit directly on glass. The Timetable editor uses 24px anchors/major gaps, a centred 216px wheel group and an approved 32px number-row exception; other time wheels retain 44px rows. Neighbouring numbers are 16px/400, selected numbers 18px/700. Repeat adds All as the eighth cell below Wed and beside Sat; last-date editing is removed while saved cutoffs are preserved. The close cross and week arrows use brand Orange. The centred plus and shared CreationPanel/TimePicker/completion lifecycle apply. This supersedes the earlier split Add task/Add habit and combined Earlier & done design. The developer authorized hosted production activation on 2026-12-28, retaining the exact-host account-sync guard. Other hosts keep their existing gates. Verification and limits are in docs/USER_JOURNEY_TESTING.md.

Status reviewed 2026-12-18 against source and dated evidence. Production Imprint
onboarding, writing and combined sync have recorded activation evidence. Physical
two-phone recovery, public signup, personal migration and operating/release gates
remain separate. This review makes no new live-service verification claim.

## Purpose and destination

Approved Today follow-up: centered + actions open inline task, Note and activity
entry in their existing boxes. Add/Enter accepts task/activity and leaves entry
ready for another. Note autosaves quietly and Done finishes after local
acceptance. Empty composers create no record; unfinished drafts and failed
saves keep their words. Note previews/full notes retain device-local pins.
Existing section actions and paired full-tool navigation remain.

Approved 2026-12-12: [Today and Week](TODAY_WEEK_REDESIGN.md) provide a selected-day workspace and Circle-only weekly planning/history. Quick actions use existing records; device-local note pins override the selected-day/latest-note preview. This supersedes older Today carousel descriptions. Routine retains repeat-schedule management and full tools retain their histories. The earlier device/release queue is deferred by the developer; this is not live acceptance or a release authorization.

Circle OS helps a person notice the life they live, the life they want, and
what they learn between the two. It supports chosen actions and reflection.
Athena offers grounded feedback, motivation and clear questions; the person
decides how to live. Tasks and records do not measure a person's worth.

The [audience brief](AUDIENCE_AND_PURPOSE.md) describes the founder's working
audience: unemployed young graduates in Myanmar who feel stuck or unsure where
to begin. Its social claims and expected benefits remain hypotheses, not user
research. A person may begin without a purpose, goal or confident answer.

The delivery goal is a mobile-first web MVP for 10–20 friends/family testers,
mainly in Myanmar and Thailand, with Home Screen installation. The long-term
destination is iOS and Android backed by Supabase. The friends-and-family test
requires accounts, Imprint onboarding and automatic sync of saved personal
records. On a second phone, the same account restores saved records, history
and Imprint progress. Drafts stay on the phone where they were written. Offline
saves stay on that phone until the account confirms them.

An earlier rehearsal with one or two people can gather feedback on onboarding
and daily use. Paid membership, live Athena and the Supabase upgrade for hosted
backups follow the 10–20 person test. Critical data-safety and blocked journeys
are release gates. Broad optimization is deferred. [Release gates](ROADMAP.md#release-gates)

The friends-and-family UI uses simple English. People may write Burmese,
English or both. Burmese UI translation follows the test. The earlier
simple-English-response target for live Athena is extended by the planned
language-controlled Burmese/English/Myanglish direction in [Athena](#athena).
Exact mixed-language and output-script behavior needs review. Thai is outside
this scope; the invited-test UI and release gates are unchanged.

## Current product and planned work

| Area | Current state | Target or limit |
| --- | --- | --- |
| Navigation | Normal /os entry opens Home; /os/today opens Today. Four roots share connected bottom navigation. | Old tool links retain their routes. |
| Daily tools | Full-page Note/Deep Thoughts, Routine/Protocol and Log/Week pairs, with supporting views | Preserve current functions while reviewing new root compositions. |
| Accounts | Supabase email/password entry and account-separated local stores; legacy and development-test modes remain distinct | Public signup is the new onboarding target; current invitation-only configuration is not changed by documenting it. |
| Writing sync | Production-enabled in recorded deliveries; both migrations applied. | Device recovery and operating gates remain open. |
| Other lifestyle sync | Chapter, Log, Routine/Week and Protocol use the approved production host/account gates. | Older-record compatibility, personal migration and whole-account recovery retain bounded evidence. |
| Athena | Prepared readings, immutable editions/history and local calculations | Live requested generation, membership enforcement and new memory controls remain planned. |
| Onboarding | Verified-account Imprint flow is implemented and production-enabled in recorded deliveries. | Public signup and wider release remain separate decisions. |
| Hidden tools | Dreamline and The Four retained behind disabled flags | No activation or data removal is implied. |

Implementation details and evidence limits belong in [architecture](PRODUCTION_ARCHITECTURE.md),
the [writing contract](ACCOUNT_WRITING_SYNC.md) and [journey record](USER_JOURNEY_TESTING.md).
Login is not a cloud backup. A historical passing test does not certify later code.

## Content Admin and Explore

The developer's priority is account-bound Admin and a shared Supabase catalog,
followed by Explore. Manage chapters, articles/blogs, habit and Protocol templates
inside the app, with images in chapters/articles. Ordinary content updates need
no code change. Users preview/personalize templates before adding personal copies;
catalog edits never rewrite their habits/phases or immutable chapter answers.
See the [approved direction and proposed contracts](CONTENT_ADMIN_PLAN.md).
Explore browsing and local template adoption are implemented. Migration 004
is applied, and synthetic hosted publication, adoption and reload checks
passed with exact cleanup. Real authored publication remains deliberate.
[Hosted template evidence](USER_JOURNEY_TESTING.md#approved-hosted-template-acceptance--2026-11-14).

## The experience

- **Home** shows the developer-reviewed Personal Imprint in the signed-in
  review. Saved activity colors the artwork as the person uses Circle OS.
  The long-term design also recognizes the person's starting point using
  their replacement-onboarding answers. [Personal Imprint](PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23).
- **Today:** selected-day Tasks & habits, Protocol, Note and Log sections offer direct
  completion, edits and capture. Headings/ellipsis open the six full tools.
  [Today/Week](TODAY_WEEK_REDESIGN.md) owns the detailed composition.
- **Reflect:** shows Athena's existing readings preview/reader, followed by a
  Feelings day journal and Quiet orbit check-in Page. Several account-separated
  moments may be saved per day, with recoverable drafts and optional notes.
  A weekly date strip selects a day; each moment shows its own score, original
  time and optional note without grouping equal scores. The strip scrolls on
  narrow phones to preserve 44px targets. The date row shares Today's
  format/artwork. Check in is centred; the compact composer offers Orange Add
  a note near Save. Date cells match Today's styling and today marker. Add a note
  opens a plain writing field and focuses it immediately. Saved moments remain read-only.
  Gratitude saves timestamped moments on this device, separated by account.
  Accepted taps play the existing wave; repeated taps during saving and the
  4.5-second pause are ignored. Your moments opens local Week lanes, a Month
  river trail and a Day circle. Selection shows a date or recorded time; crowded
  dots can be selected by tapping nearby and sliding through dates or times.
  Moments in the same displayed minute share a visual dot while all records
  remain saved. Month date text stays Bone; only its chevron is
  Orange. After a saved tap, Add a note replaces the central reminder for five
  seconds; opening writing cancels that timeout. It opens focused writing in the
  same compact App Box. Drafts recover on this device; one deliberately saved
  note per moment remains read-only. Notes sit between scale controls and artwork:
  Month selection shows that day's saved notes; Week/Day show notes or Add a note
  for the selected minute, including separate entries for records sharing a dot.
  Readback has no extra timestamp. Without a selection, the note area is absent.
  Account sync/recovery and same-owner saved-source access for Athena now have a
  production-enabled backend, with hosted Auth/RPC and
  browser-runner verification on synthetic accounts. Existing accepted
  signed-in records upload automatically; drafts stay on their device.
  Competing Gratitude notes retain both copies and allow choosing the main note
  through the existing Note review pattern. Production activation and endpoint
  checks pass at efbfcd3; physical two-phone acceptance remains pending.
  No live Athena response is generated.
  The onboarding answer remains a read-only source shown once. Their section
  titles sit outside the App Boxes. The old
  personal panel and declaration/discovery views are removed. No readable
  declaration archive is needed; stored records and Chapter runs stay intact.
  Letters through time follows Gratitude. It has account-separated device-only
  drafts, optional title/body (either can stand alone), a future delivery date,
  deliberate confirmation and one sealed/unopened letter at a time on this
  device. Waiting contents are hidden. Availability follows current-local 06:00;
  opening unlocks another letter. Received letters remain read-only. A shared
  notice can be dismissed without opening. No letter enters Athena context.
  Letter cloud recovery, cross-device enforcement and explicit sharing remain
  separate. Feeling cloud sync, Month/Day views and Athena entry changes remain in the
  [Reflect plan](UX_IDEAS.md#agreed-reflect-direction--2026-12-19).
- **Explore** browses published Chapters, Habit and Protocol templates, and
  articles. Previewing a catalog Chapter keeps answers temporary when there is
  no saved run. Existing Chapters and Quests remain reachable through their
  established paths.

Chapters teach or ask one thing at a time. Quests group chapters into paths.
Saving, browsing or answering does not request an AI reply.

### Replacement onboarding

The [replacement onboarding](ONBOARDING_SPEC.md) is available on the
protected Preview for invited accounts. It replaces Day One entry in that
pilot and opens Home after the Imprint reveal. Production activation requires
its own migration and rollout review.

The target includes public signup with verified email; one chosen name or
nickname; private full birthday; current situations and repeated past experiences;
wanted changes with one focus; required wake/bed times; read-only Log/Habit
previews; one explicitly confirmed daily habit; and an initial 0–10 feeling dial.
Each question has its own screen. No Skip actions are planned. Uncertain-answer
routes and validation still need review; do not invent an accomplishment, goal
or confident answer to satisfy a required screen.

A habit may be unrelated to the wanted change. Never infer progress toward an
ambition from an unrelated habit. Later Home feeling check-ins are available;
automatic daily popups are off by default and require Ask me each day opt-in.
The onboarding answer counts for its local Circle day, preventing a duplicate.

The invited test follows the records/history and safe-sync prerequisites.
Existing invited accounts complete Imprint once, including accounts with a
Day One run. Imprint retires the Day One entry, resume and Chapter History
links. Published chapter versions remain immutable. Public signup and public
rollout are separate future decisions.

### Current daily tools

Local completion and consistency follow-up (2026-12-27): managed Routine/Week
rows open the compact personal-plan editor. One save can move an unfinished
occurrence and revise its words/time together, retaining its original-date
expectation. Complete drafts survive Close/reopen. Repeating items offer date or
onward edits; irrelevant one-time/locked type controls are omitted. Required time
is exposed, optional settings summarize their values, and navigation retains
the chosen day/week with return to today. Competing plans show relevant field
differences and require a choice; earlier accepted records stay protected. Global
History reads dated words/planned time once, including archived sources. Hosted/
phone acceptance and activation remain separate gates.

Timetable replacement has a mounted day agenda as of 2026-12-27. It contains
timed tasks; Today Routine retains ordinary tasks/habits and original task
capture, followed by a separate compact Timetable preview. Exact times stay
above wrapping titles, multiple starts in one hour expand together, and end
time is optional. The shared week range opens a month calendar. Home Now and
local-first schedules remain. Hosted activation was authorized on 2026-12-28;
Architecture and User Journey Testing own current deployment evidence. Other-host Log
behavior and old records remain preserved. User Journey Testing owns evidence.

Approved 2026-12-20: Today adds a selected-day Protocol preview after Tasks &
habits. It shows phase name, dated term groups and day/seal status; only the
current unsealed active day permits check/Undo through existing Protocol saves.
Past/future/sealed views are read only. Missing phases offer a short empty state
and explicit setup/tool action without starting a run on browse. Today section
titles have a still chevron. Home titles stay passive and the counter stays
fully opaque during travel. Home Protocol and Deep Thoughts previews remain
separate unimplemented plans.

Home stack refinement approved 2026-12-20 keeps its three categories and dated
record selection. A position control and guarded swipes/keys browse the cards;
checking stays on the item for Undo. Travel and height settling are scoped to
Home under [the Home contract](PERSONAL_IMPRINT_HOME.md#glass-stacks-for-today).

Approved 2026-12-20: Home, Today, Routine, Protocol and Week use one square
completion face with a drawn Orange check. Check/Undo, local-first records and
Protocol's separate word response retain their existing meaning. This does not
implement Protocol/Deep Thoughts previews; the later Home stack refinement is
recorded separately above.

- **Notes:** the signed-in tool opens a single-column collection, newest first.
  Each full-width preview shows title, bounded excerpt and time/date. Tap a preview
  to open the full-page note or use the footer plus to write a new one. The
  editor saves silently after a pause and on Back. If a save fails, the
  editor keeps the open text and offers retry. Clearing an existing note
  saves an empty revision. Leaving a blank new note creates no entry. The
  open note's bin moves it to Trash. Open Trash from global History to
  restore a note or confirm permanent deletion. The collection shows current
  notes and local recovery copies. Older check-in writing stays in storage.
- **Deep Thoughts:** a question with Send, correction through Save changes,
  and a saved answer that remains until Next question. Quote returns to the
  same question/answer without sending it. Recovery is silent; clearing the
  answer clears its buffer. Historical ordinary Thoughts keep their record kind.
- **Writing pair:** the Notes collection and Deep Thoughts share manual swipes
  and tappable footer cues. The collection has Back; Deep Thoughts has Quote.
  Their History/Trash entry controls are consolidated in global History.
  Line access is temporarily hidden. Automatic writing
  Sparks are paused, with published content and unfinished runs preserved.
- **Routine:** separate Habits and Tasks boxes share one adding flow and the
  existing completion/undo and archive actions. Tapping wording opens an editor
  for all permitted fields. Remove in that editor archives the source without
  erasing prior evidence. Pending shared sources retain their existing removal
  restriction until acknowledgement.
  Global History shows saved completions; current-day Undo remains in Routine. Saved name,
  time/location and result stay distinct. A checked habit shows the person's
  **Who this makes you** wording when provided. Today shows the saved action in
  completed habit previews and **All done for today** after all due items are
  complete and at least one item was checked off.
- **Protocol:** draft/running phases keep their agreed terms and dated seals.
  Setup and editing share a content-sized form: phase name, duration, then both
  visible term groups with larger headings. One Edit opens the running phase's
  editor; global History replaces the separate Phases screen. Cleared draft rows
  collapse on blur. Errors use the shared top bar, retaining work for retry.
  Manual setup opens directly, with consecutive writing rows, optional Negotiable
  terms and an optional editable title first, showing Monk Mode as placeholder.
  It has horizontally scrolling duration choices and one Start. Back keeps
  unfinished work. Start accepts all authored fields together; empty rows do
  not become terms. Local acknowledgement precedes the running view.
  Only the checkbox toggles a term; words are passive, remain Bone and visible
  without strikethrough. The December 20 clarification retires the old Orange
  word animation. Editing is separate; changed agreements begin
  next Circle day. Past phases are read only. Durations are 1, 3, 7, 14 or 21 days.
- **Log:** the visible timeline starts at 06:00. The bottom plus adds one
  trailing hour at a time through 05:00. A row's plus opens a main activity
  in an empty hour and a smaller moment once one exists. History preserves
  original dates and times and supports deliberate past-day text corrections.
- **Week:** seven-day task planner with three-row previews, filters, shared
  add/edit panels and day navigation into Today. Routine owns repetition.
  Previous goals retains legacy linked steps and saved reviews; task identity,
  historical records and deliberate Protocol review outcomes remain intact.

[Design](../DESIGN.md) owns dimensions and type;
[Page standard](../app/os/APP_SESSION_STANDARD.md) owns interaction and motion.
These full-page tools grow naturally without the retired compact writing cap.

### Personal records and history

Today's tool-shortcut menu opens `/os/history`. Recent first is the default;
Find, Type and Sort by combine, including inclusive single-day/date ranges.
Daily glass boxes keep individual records chronological and Routine/Log
separate. Opening a record and returning preserves browsing choices.

The implemented projection includes saved writing, Routine completions, Log
blocks, past Protocol phases, Week reviews/legacy goals and retained authored
Athena editions. Shared dated task completions appear once. Existing writing
editing, past Log corrections, previous-goal management and Protocol record
archiving remain available through global details. Per-tool History/Trash,
Routine Record, Past phases and Athena archive entry controls are removed;
the Notes collection and current-day actions remain. This grants no new access
to retired Chapters/declarations or planned Reflect records.

Trash is limited to the existing writing lifecycle. The developer dropped
planned Trash/Restore for Routine, Protocol, Log and Week on 2026-12-20.
Their saved records remain reviewable in History under existing visibility and
archive rules; their current removal/archive behavior stays unchanged.
No schema, migration, sync activation or release gate changes accompany this page.

Free core access includes writing, corrections, tools, reviewable history,
received readings and sync. Paid access gates new AI generation.

The [record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md) owns source/revision,
time, correction, deletion and migration rules. Keep one profile per account.
Old wording and dates remain evidence. Completed Week reviews are read only;
past Habit completion corrections and the shared day view are deferred.

Trash is recoverable, excluded from Athena and has no automatic expiry.
Delete forever requires confirmation and must prevent stale restoration.
Trashing/deleting a Deep Thought keeps minimal question/app-use metadata so
the question remains answered, without retaining its answer/version/draft text.
Wider deletion coverage still needs verification.

### Wanted-life records

| Record | Meaning |
| --- | --- |
| Vision | The life worth wanting |
| Character | Who the person is becoming; authoritative top of Athena's chain of why |
| Mission statement | How the person intends to live |
| Typical Tuesday | An ordinary day in the wanted life |
| Six-month picture | A nearer milestone |
| Routine identity | Editable daily focus; a labelled fallback when Character is absent |
| Habit identity/result | Belongs to that habit; never replaces whole-person Character |
| Dreamline | Separate finite practical plan with costs and steps |

Declarations are dated/versioned. Newest unsuperseded Character is authoritative;
Routine identity, then Mission, are labelled fallbacks. Current visible Vision
pages remain Vision, Mission and Typical Tuesday. Adding other pages needs review.

## Athena

Athena distinguishes the person's words, recorded events, calculations and
inference. Never invent evidence. Keep uncertainty and sources explicit.
Authoritative philosophy and authored wisdom belong to the developer.

The earlier paid target is person-requested readings in Reflect with one optional
reflection question. A requested result appears when ready without a second
reveal request; this does not authorize unrequested preparation. Saving an answer
saves evidence only. AI follow-ups require a separate request and have no fixed
count limit beyond the allowance. This remains a separate reading experience;
the planned conversation extension below changes the answer-only reply behavior,
not the current runtime.

Readings are short, direct, calm and advisory, grounded in relevant same-owner
history. Drafts, Trash, deleted writing and login/payment details are excluded.
Saving or correcting records starts no model call or background profiling.
Sourced observations and Wrong / Has changed / Forget are required for live Athena;
their exact scope, undo, recurrence prevention and old-reading qualifications
remain open. Original evidence and derived memory stay distinct.

Authored editions are dated and immutable. Unchanged prose creates no edition;
derived screen observations are never published as authored readings. Preserve
received readings and chapter versions. The present browser archive is bounded;
older-edition paging/retention requires review.

### Planned conversation and skill direction — 2026-12-14

The [foundation](ATHENA_FOUNDATION.md) now records a continuous conversation,
account-specific default useful memory and brief curated Reflect previews as
planned extensions of the earlier paid-request-only target. Their runtime
authorization and entitlement contracts remain open. No ordinary save triggers
interpretation, background profiling or shared skill changes.

Start with one greeting: "Hey {chosen name}, I'm Athena. Good to meet you. What's
on your mind?" Follow the person's lead without interviewing or acting as a
therapist. Personalization and humor develop through actual familiarity; do not
use deliberate humor to manufacture closeness. Conversation can be worthwhile
without a task or self-improvement exercise.

A preview offers one grounded thought that stands without a reply. Before enough
context exists, use an invitation to meet Athena rather than force an insight.
Keep valid text until meaningful change; suppress invalid text after corrections
or exclusions. Requested readings remain separate, dated and immutable.

Two provider-independent [skill packages](athena/skills/athena-core/SKILL.md) now
contain draft guidance and supporting references; their creation activates no
product feature. The [Burmese package](athena/skills/athena-burmese/SKILL.md) extends
the earlier simple-English-response target to planned Burmese/mixed/Myanglish
communication. Detailed language conventions and examples remain unvalidated.

Personal learning stays within the account. Shared improvement follows a
[developer-reviewed loop](athena/IMPROVEMENT.md) using synthetic tests and exchanges
users explicitly choose to share, separately from content-free analytics. No bulk
conversation review, automatic shared self-modification or review-data collection
is activated. Sharing, retention and deletion controls need implementation review.

Provider/model, prompt instructions, evidence service, processing facts, quality
checks and operating budget remain integration work. The model receives selected
authorized evidence through a constrained server service, never administrator
credentials. Existing prepared-content operation is separate and not certified
merely because its source exists.

## Membership

Planned free core remains usable when AI expires or fails. Paid membership
was the earlier target for new requested Athena generation. Free trial versus
ongoing free access, conversation/preview entitlement and what paid access adds
are now open pending cost and quality evaluation; no free allowance is agreed.
Previously received readings remain readable after expiry. Existing prepared
content and current runtime access do not change from this planning work.

Admin manually confirms payment and grants 30, 90, 180 or 365 days. There is no
automatic payment collection in the initial membership rollout. Renew active access from current expiry;
renew expired access from grant time. Durations are fixed days, not calendar
months; expiry retains the starting time of day and displays in local time.

Server enforcement must cover grants/revocation/audit, expiry, concurrent usage
reservations and spending controls. Daily allowance resets in Myanmar time
(Asia/Yangon). Unused daily allowance carries within the membership cycle until
its monthly reset; monthly allowance does not carry. Failed requests use none.
Amounts/counting, reset hour, longer-grant cycle math, renewal effects,
retry/no-change accounting, prices and budget remain open.

## Privacy and identity

Email/password and verified email remain the account basis. The new target asks
for one chosen name/nickname and private birthday; it does not require a public
real name or a separate second alias field. Current account controls still edit
the existing auth alias. Review future storage/mapping before implementation.

Reset links use verified email. Manual lost-email recovery is intended; proof
and operating procedure remain open. Login should persist until logout, with
retained local data account-separated and unavailable to signed-out/other users.
Session renewal, revocation and lost-device behavior need verification.

Singapore is the chosen database region; actual regional connections need
measurement. A requested reading requires no additional AI opt-in prompt.
The developer will explain data use and discourage sensitive input on the
website/social pages. Actual provider retention, training use and processing
locations must be documented when selected; none is assumed verified.

Admin's target includes always-available read-only personal-writing access,
without a per-case support approval. Admin-only error logs may contain writing;
retention and read auditing need review. This planned access is not supplied by
the current writing RPCs.

Account/data deletion is manual on request. Verify deletion coverage, turnaround
and suppression of stale device copies for the friends-and-family test. Verify
provider-copy handling with provider integration. The planned hosted backup and
restore work includes restore suppression and expiry of deleted backup data
within 30 days. No user download/export is offered in beta.

## Deferred work and boundaries

Broad refactors/optimization, further chapter simplification, advanced search,
timers, gamification and native delivery are deferred. Streak/leaderboard
possibilities have no agreed score, fairness or release timing; never rank a
person through invented AI judgments. Oscar, the 3D Room, courses and older
Circle membership ideas are not current release gates.

Use repository-owned authorities. External runtime files remain integrations
until separately migrated; unavailable external product notes are not preflight.
Keep secrets and personal writing out of frontend bundles, docs and test fixtures.

Earlier requirements and verification remain in the
[dated archive](archive/2026-11-11-doc-cleanup/README.md), not as competing rules.

## Feature contracts and dated implementation context

These entries retain bounded implementation context. Current product status above
and the current Today/Week specification qualify older local-only descriptions.

## Today efficient preview — 2026-12-14

Today offers direct action/cue edits for unchecked current/future tasks and habits, with explicit Save and recoverable unfinished edits. Checkboxes remain separate completion/Undo actions; past/completed wording stays historical. Adaptive rows omit repeated type labels. Done is a counted disclosure. Section headings open tools; a Home-style ellipsis provides all six named destinations. Log omits blank surrounding hours. See TODAY_WEEK_REDESIGN.md for the approved composition.

Week arranges tasks across seven days with three-item previews. Tapping a day opens it in Today; +N more below tasks expands the preview. Bottom Add task and task wording open shared add/edit panels; standalone one-time task wording and day save together. The full weekday/date control opens the native browser/OS picker, without calendar-account access. Today owns completion and Routine owns repetition. Return to this week lives in the visibility menu. Global History opens legacy records and Previous goals management without conversion or deletion. Filters default to unfinished tasks. See TODAY_WEEK_REDESIGN.md.

## Template review follow-up — 2026-11-13

Routine and Week open without their retired setup chapters. Old Habit/Week definitions, answers and unfinished runs remain available through explicit chapter/history paths. Day One/replacement onboarding and Protocol gating are not replaced by this change.

Template quantities are targets; optional difficulty is labelled Effort in Admin. Authors can arrange action wording using target/unit/effort slots. The Routine result is a read-only tool Page with shared header/body/rows, without generated preview disclaimers or per-item type labels. Numeric answers match 18px prose roles; glass time questions offer a Circle picker and unsaved 6:00 AM hint.


## Admin templates — local implementation, 2026-11-13

Local completion follow-up — 2026-11-14: Explore browses published Chapters,
Habit/Protocol templates and Articles in three bounded glass carousels. Each row
retains its title and two blank panels when empty, or a blank neighbour for one
item. Display only available saved cover/title/description fields, retain the
header/account control and bottom navigation on Today's background, and open
exact published versions. Browsing creates no personal evidence.

Explicit Add to Routine creates the confirmed group for 21 days from the current
Circle day, or ongoing when selected. Keep existing identity/items and permit
individual stopping. Reopening the same template opens its existing group while
any item remains active, including when a newer catalog edition exists. All
stopped/expired permits a deliberate fresh copy, retaining old records. Local
save acknowledgement precedes navigation; failure retains the preview/operation.
Circle marks disclose immutable source versions, resolved settings and answered
configuration/reflection snapshots. That dated local slice preceded the later production sync activation.

Approved Protocol Start slice (2026-11-14): the signed-in exact-version reader can explicitly start a local Protocol from confirmed template terms/duration after Preview. Existing phases/drafts are protected; Day One remains required. Source/version, resolved settings and answered setup/reflection snapshots accompany the personal copy. Template terms remain fixed after starting, while phase name and ending remain accessible. Admin previews cannot adopt. This bounded slice does not provide Explore discovery, hosted template publication or cloud sync.

Admin has Habit/task and Protocol template editors with Explore titles,
descriptions, media, reorderable Pages and item groups. Questions configure
cue/time, target or Effort, or collect reflection. Fixed, direct-answer, choice
and bounded linear settings are authored in Admin; answers do not change the
authored task set. Previews stay temporary until explicit adoption in the signed-in
reader; Admin actions remain disabled. Completion is checkbox-only. Publishing
templates uses applied migration 004; bounded synthetic hosted/browser acceptance
passed on 2026-11-14. Real authored publication remains deliberate.


### Routine scheduling — 2026-11-13

Standalone Routine habits/tasks support Once, Daily for a chosen period, and Daily until stopped. New choices start on the current local Circle day. Once stays pending until completed or archived; finite daily periods count inclusive calendar Circle days, not successful ticks. Clear stops future occurrences and retains records. Existing habits retain ongoing repetition and existing tasks retain one-time behavior. Week-linked steps keep their existing date ownership. A repeat task has separate dated completion/undo records.


Updated 2026-11-23, Asia/Bangkok. This document owns product direction and
behavior. [Roadmap](ROADMAP.md) owns release dependencies; [decisions](DECISION_LOG.md)
records reasons and open choices. A target is not a claim of implementation.
