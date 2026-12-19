<!-- Historical snapshot before the approved 2026-12-18 cleanup; not current authority. -->

# Circle OS work plan

## Planned UX discussions — 2026-12-18

Keep unfinished UX plans in [UX ideas](../../UX_IDEAS.md), with related topics as
sections rather than separate task files. The
[consistency and efficient-entry review](../../UX_IDEAS.md#app-wide-consistency-and-efficient-entry--2026-12-18)
and [History/Trash redesign](../../UX_IDEAS.md#history-and-trash-redesign--2026-12-18)
are saved there for continued discussion. Saving/consolidating these plans does
not select every recommendation, approve implementation or change delivery order.

## Week date/menu follow-up — 2026-12-13

Approved full date target, menu grouping/colours and day-to-Today navigation are locally implemented and verified. Next: developer localhost/phone native-picker and keyboard review. See the dated journey/continuity records. No publication.

## Week panels and alignment — 2026-12-13

Approved bottom Add task/shared add-edit panel slice is implemented locally. Focused verification covers 24px visible/menu edges, reduced top controls, 44px task rows, preview expansion, combined edit rejection/staleness and draft recovery. Developer localhost/phone review follows checks; earlier work preserved, no deployment.

## Compact Week follow-up — 2026-12-13

Approved: one Add task session, day expansion, three-item previews and eye-consistent visibility options; remove repeated dates, Today suffix and per-day actions. Verify local candidate, then developer phone review. No deployment.

## Week planning — 2026-12-13

Approved current slice: implement the seven-day inline planner, retain Previous goals, verify and update owners. Developer visual/phone review follows local checks. Earlier Today/Log work remains preserved. No publication is included.

Updated 2026-12-12, Asia/Bangkok. This is the working queue under
[Roadmap](../../ROADMAP.md). A queued item is not approval to edit, provision, migrate,
activate sync or deploy.

## Start here

The seven Today localhost follow-ups below now have explicit code/test/document approval and a locally verified implementation. Developer review of the resulting candidate is next. [Verification and limits](../../USER_JOURNEY_TESTING.md#seven-today-localhost-follow-ups--2026-12-12). Replacement navigation and the broader UX ideas remain separate decisions; publication is not authorized.

**Next — Today localhost review follow-up, recorded 2026-12-12:** Match Notes' liquid-glass material, retain checked rows through existing checkbox/text animations, use white header actions and note words, reuse Routine's rising creation panels for task/Note/activity, replace preview/full-note ellipsis menus with direct white/Orange pin toggles, and remove Today's bottom tool links without inventing replacement navigation. The developer asked to record these for the next tasks; implementation remains pending a concrete reviewed scope. [Exact requests](../../UX_IDEAS.md#next-tasks-from-localhost-review--2026-12-12).

**Current priority — Today/Week redesign, approved 2026-12-12:** Implement the [selected-day layout, quick actions, device-local note pins and Week overview with expandable Goals](../../TODAY_WEEK_REDESIGN.md). The developer explicitly deferred the earlier phone/release-readiness queue. Delivery entries below retain their recorded live/historical status; no new deployment is authorized.

The reviewed changes are delivered as `6e2851f` on fork/main and Ready on the
live Ashen alias. Production Imprint onboarding, writing sync and combined sync
remain enabled, and the account/host/origin checks are preserved. Both local
review servers are stopped. Continue deferred phone review on the deployed app
when the developer is ready; a deployment is not device acceptance.
[Release evidence](../../USER_JOURNEY_TESTING.md#reviewed-main-delivery---2026-12-12).

The latest local review correction retains an explicit Add another experience
or Continue decision after onboarding status. What I’m learning now uses the
shared compact Reflect frame; the settled route release also fixes a reproduced
local backdrop mismatch between opened details. Ten selected compiled browser
cases and the build passed; the localhost review snapshot is refreshed. Physical
phone review and delivery remain separate.
[Evidence](../../USER_JOURNEY_TESTING.md#experience-decision-and-reflect-learning-glass---2026-12-12).

The developer reported the live manual checklist passed on one phone and a
laptop on 2026-12-12. Exact build/device/browser details remain unrecorded and
two-physical-phone acceptance stays open. The approved local follow-up covers
account gutters/eyes, transient notices, Ink buttons and single-choice setup,
shadow removal, joined navigation and the Home greeting. Preserve the earlier
single-name fix. Offline Note flicker, sync delays and live blur differences
need investigation; the 100-second Imprint wait and broader redesign requests
are in [UX ideas](../../UX_IDEAS.md#developer-review-ideas---2026-12-12).

Production writing and combined Chapter/Log/Routine/Week/Protocol sync were
enabled with live app `10dd4cc` on 2026-12-09. Deployment and signed-out route
checks passed; detailed authenticated full-journey evidence and physical
two-phone acceptance remain open. The review follows the approved
[live manual checklist](../../MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12):
fresh invitation-to-Home, password recovery, same-account recovery on two
phones, offline restart, drafts/conflicts and account separation. All six
tests now have an overall developer-reported phone/laptop pass in the manual
queue; exact details and physical two-phone execution remain open. Older dated
entries below describe their
historical environments and do not mean production sync is currently off.
[Delivery evidence](../../USER_JOURNEY_TESTING.md#production-sync-deployment---2026-12-09).

Chapter and Log passed bounded hosted browser checks. The isolated Imprint
Preview also passed the Routine and Week slices listed below. Direct and
Explore Protocol starts and the Week review rollover passed hosted browser
verification. The synthetic older-phase import passed locally. Real-history
import review and integrated candidate verification remain open.

Verified Imprint onboarding is implemented and has bounded Preview evidence.
The exact invited candidate still needs the
[rollout checks](../../ONBOARDING_SPEC.md#invited-account-rollout). Notes and Deep
Thoughts are first in the [deferred device queue](../../MANUAL_REVIEW_QUEUE.md).
[Current task](../../CURRENT_TASK.md) · [Engineering readiness](#engineering-readiness)

The developer reviewed Home Imprint, reported checking published Chapters,
and reported Protocol working. Device and build details for the latest
Chapter and Protocol reports remain unrecorded. Imprint onboarding has bounded
protected Preview evidence. The current branch also has locally verified
birthday, Week, Log, Routine preview, Explore and header changes.
[Latest local checks](../../USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30).

## Hosted backups after the invited test

The Supabase upgrade and hosted backup work follow the friends-and-family
test. Check the upgraded plan's database backup schedule and retention, then
review media coverage, deletion and revocation safeguards, and an isolated
hosted restore. The hosted backup targets are a 24-hour maximum loss window
for synced edits and a 30-day deleted-backup limit. The invited test still
requires manual deletion, account recovery, owner isolation and stale-device
suppression. [Backup runbook](../../BACKUP_RESTORE_RUNBOOK.md).

## Local synthetic backup and restore — 2026-11-15

Approved rehearsal complete: two exact database/media restores and two complete
360/390px browser selections pass. Missing/corrupt backup rejection, pre-commit
connection-termination rollback, owner isolation and stable retry pass. Final
build/TypeScript, lint and existing focused suite 69/69 pass; cleanup confirmed.

**Initial safety finding:** an older snapshot restores a later-deleted entry/account
and loses a newer accepted edit. Independent deletion suppression remains
unimplemented in production. The follow-up local replay is summarized in the
[runbook](../../BACKUP_RESTORE_RUNBOOK.md#local-reconciliation-follow-up).
Local timings do not certify production recovery or 30-day expiry.
No product-code, migration-file, hosted-resource or live-sync change; original backup untouched.
[Evidence](../../USER_JOURNEY_TESTING.md#local-synthetic-backup-and-restore--2026-11-15)
and [procedure](../../BACKUP_RESTORE_RUNBOOK.md).

## Backup readiness audit — 2026-11-15

Approved audit/documentation scope complete. [Runbook](../../BACKUP_RESTORE_RUNBOOK.md)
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

The audit was followed by the local rehearsals above and in the runbook.
No new dump, restore, provisioning, product code, migration, live-sync
activation, commit or deployment occurred during the audit.

Hosted recovery follow-up — 2026-11-15: final clearing-inclusive hosted
journeys pass twice at 360/390px with fresh A/B accounts per width. Corrected a
History-row click during a guarded Page transition; test-only Send diagnostics
remain. Earlier intermittent Send failure did not recur and is not marked fixed.
Build/TypeScript, focused lint and 58/58 model/transport tests pass. All temporary
accounts removed; scoped SQL confirms zero writing rows. No runtime/deployment
change; sync stays off, phones deferred. Next review backup/restore separately.
See [evidence](../../USER_JOURNEY_TESTING.md#hosted-recovery-diagnostics-and-repeat-acceptance--2026-11-15).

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
acceptance remain open. See [evidence](../../USER_JOURNEY_TESTING.md#hosted-production-writing-recovery--2026-11-14).

Storage-loss qualification — 2026-11-14: approved synthetic desktop checks now
cover partial and full local-data removal. Production recovery 24/24, store 22/22,
provider 16/16 and controller/proof 12/12 pass; build/TypeScript and lint pass.
Automatic writing sync stays off.
Full origin loss has no unbacked-writing recovery source. Phone/OS eviction,
hosted restore, retention and remote stale-copy suppression remain open.
Next review backup/restore separately. Earlier gap lists are qualified only by
this bounded evidence. See [results and limits](../../USER_JOURNEY_TESTING.md#storage-loss-and-recovery--2026-11-14).

## Ordered work

| Order | Work | Current limit and next review |
| --- | --- | --- |
| 0 | Content Admin/catalog/media | Habit/Protocol authoring, Explore and local adoption are implemented. Migration 004 is applied. Synthetic hosted/browser acceptance passed with exact cleanup. Second invitation, operational and device gaps remain open. [Template evidence](../../USER_JOURNEY_TESTING.md#approved-hosted-template-acceptance--2026-11-14) |
| 1 | Critical journey and current-tool acceptance | Home Imprint review is complete. The developer reported checking published Chapters and reported Protocol working. Build and device details remain open, alongside broader phone/browser coverage and ResizeObserver notices. [Current gaps](../../../bugs.md#current-gaps) |
| 2 | Production writing recovery and device acceptance | Production writing sync is enabled in the delivered `10dd4cc` app. Both migrations and bounded hosted checks passed; live two-phone recovery and offline restart are next. Device eviction, true lock contention and operational safeguards remain open. [Manual checklist](../../MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12) |
| 3 | Remaining record sync and operating recovery | Combined production sync is enabled; bounded hosted Protocol starts and Week rollover evidence also exist. Verify integrated live recovery and define compatibility for older records. Personal import needs separate owner mapping, backup and rollback approval. [Sync order](#friends-and-family-sync-scope) |
| 4 | Invited Imprint onboarding and Home | The one-habit flow is deployed with production settings retained. Verify a fresh live invite-to-Home, returning accounts, existing records, direct entry and install/update. Delivery does not close rollout acceptance. [Rollout](../../ONBOARDING_SPEC.md#invited-account-rollout) |
| 5 | Friends-and-family readiness and authorized release | Automatic recovery of saved personal records, history and Imprint progress on a second phone gates the 10–20 person test. Also verify installation/update, regions, privacy, manual deletion, account recovery, support, feedback and rollback. Agree on duration, devices and success criteria. Release only on request. |

A newly found data-safety or blocked-launch defect interrupts dependent work.
Follow [Roadmap's dependencies](../../ROADMAP.md#dependency-sequence). No broad optimization
or cosmetic checklist must finish before all other work. Each optimization
needs a named measured problem and verification before/after.

## Friends-and-family sync scope

The 10–20 person test requires automatic sync of saved personal records.
Drafts stay on the device where they were written. Offline saves stay there
until the account confirms them. An earlier rehearsal with one or two people
can gather onboarding and daily-use feedback while sync work continues. See
the [release gates](../../ROADMAP.md#release-gates).

| Order | Records | What to verify |
| --- | --- | --- |
| 1 | Notes and Deep Thoughts | Use the enabled live production implementation on two real phones. Confirm exact saved writing and history, offline edits, retries, conflicts, clearing, deletion and owner isolation. Hosted desktop Chromium has bounded recovery evidence; physical-device acceptance remains open. [Manual checklist](../../MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12) |
| 2 | Chapter and Log | Hosted checks passed for Chapter original edition, conflict and offline reconnect after deletion, and for Log conflict choices and original Circle-day attribution. Keep both in the integrated and device checks. [Chapter evidence](../../USER_JOURNEY_TESTING.md#hosted-chapter-sync-browser-follow-up---2026-12-04) · [Log evidence](../../USER_JOURNEY_TESTING.md#hosted-log-sync-rehearsal--2026-11-25) |
| 3 | Routine and Week | Hosted browser rehearsals passed for new one-time Week steps, standalone Routine tasks, new Routine habits and Imprint habit checks, template adoption and re-adoption, and newly completed Week reviews. Older records and integrated recovery remain open. [Hosted review and regressions](../../USER_JOURNEY_TESTING.md#hosted-completed-week-review-rehearsal---2026-12-04) |
| 4 | Protocol | Hosted browser checks passed for direct and Explore starts, with dated checks, Undo, seals and history. Explore phases retain the exact edition, answers and fixed terms. Hosted Week rollover passed with offline retry and fresh-session recovery. Older phases, integrated verification and phone checks remain open. [Hosted starts](../../USER_JOURNEY_TESTING.md#hosted-protocol-direct-and-explore-starts---2026-12-04) · [Hosted Week rollover](../../USER_JOURNEY_TESTING.md#hosted-week-review-protocol-rollover---2026-12-04) |
| 5 | Whole account | Sign in on a second physical phone and verify that the same account automatically restores saved records, history and Imprint progress. Confirm that local drafts and saves waiting for acknowledgement stay on the original phone. |

### Engineering readiness

1. Review ownership mapping, backup, and rollback before importing any real
   older Protocol history. The local rollback pilot adds account and phase
   approval and stale-retry rejection. The rendered disposable Supabase
   rehearsal passed. Real ownership, backup restoration and an isolated
   hosted rehearsal remain pending.
   [Rollback procedure](../../BACKUP_RESTORE_RUNBOOK.md#local-protocol-import-rollback)
2. Agree the invited environment and assemble one candidate with the
   required sync paths and Imprint onboarding. Verify combined same-account
   recovery, original dates and histories, and device-only drafts and
   pending saves. Review compatibility and rollback for existing records.
   The protected `paing-branch` Preview is deployed at `a90ae8e` with the
   branch-only `CIRCLE_COMBINED_SYNC_PREVIEW=1` flag. Hosted route and RPC
   recovery and the Edge task and habit repeat passed with disposable
   accounts. Carry forward the first Undo timeout, invite inbox, rollback
   and physical-device checks.
   [Evidence](../../USER_JOURNEY_TESTING.md#combined-protected-preview-rehearsal---2026-12-05)
   The signed-out session migration subsequently passed isolated hosted checks;
   the production schema/session check and enabled combined app are now recorded
   in the [delivery evidence](../../USER_JOURNEY_TESTING.md#production-sync-deployment---2026-12-09).
   Direct API revocation after hosted sign-out remains a separate release gate.
   [Session verification](../../USER_JOURNEY_TESTING.md#signed-out-session-access---2026-12-05)
3. Verify invite delivery, account recovery and revocation, owner isolation,
   deletion with a stale device, protected admin access, and install/update
   on that candidate. Exercise rollback and document operating limits.
4. Confirm supported browsers, Myanmar and Thailand connectivity, duration
   and success criteria. Prepare data-use information, support and feedback.
   The [roadmap gates](../../ROADMAP.md#release-gates) retain formal device
   acceptance and release authorization.

### Routine and Week evidence

The local model proof kept a single task ID from Week creation through Routine
completion and reload. Repeating tasks preserved old wording and dated undo.
New one-time completions now save the original wording and Circle day. The
Bangkok-to-UTC reload check verified Routine Record, Week History, Undo and
the older-record fallback. A localhost-only pilot now connects new one-time
Week steps to an account-scoped queue and exact receipts. The route/IndexedDB
fixture passed in Edge with synthetic Auth and a disposable database. The
later rendered browser test used local Supabase Auth and verified Week steps
and new standalone Routine tasks together. Follow-up localhost checks covered
new Routine habits, including checks for the Imprint habit, newly adopted
Routine templates, and newly completed Week reviews. Hosted browser checks
followed in the isolated Imprint Preview. Older records, integrated checks
and physical-phone verification remain open.
[Shared step evidence](../../USER_JOURNEY_TESTING.md#hosted-week-to-routine-rehearsal---2026-12-04) ·
[Task evidence](../../USER_JOURNEY_TESTING.md#hosted-standalone-routine-task-rehearsal---2026-12-04) ·
[Habit evidence](../../USER_JOURNEY_TESTING.md#hosted-routine-and-imprint-habit-rehearsal---2026-12-04) ·
[Template evidence](../../USER_JOURNEY_TESTING.md#hosted-routine-template-adoption-rehearsal---2026-12-04) ·
[Week review evidence](../../USER_JOURNEY_TESTING.md#hosted-completed-week-review-rehearsal---2026-12-04)

### Two-phone writing verification

Use two target phones with the same disposable verified account and a separate
control account in an isolated test environment. Record the build, OS, browser,
and whether each run uses the installed app.

1. Save a Note and submit a Deep Thought on phone A. After the account confirms
   each save, open a fresh session on phone B and compare text, dates and history.
2. Save offline on A and cold-restart it while offline. Check that the exact
   pending edits survive locally and only become recoverable on B once the
   server acknowledges them. Drop one reply and verify retry produces one revision.
3. Edit the same record on both phones. Verify both copies stay readable and
   choosing one creates the expected current revision while preserving saved
   history. Check real lock contention under the writing activation gates.
4. Clear one record and permanently delete another. Reconnect a stale device
   and verify the clear survives and the deleted record never returns. Verify
   manual account deletion as a separate journey with an offline phone.
5. Switch to the control account, sign out and check revoked or expired access.
   Verify account separation, local offline entry boundaries, and that a stale
   session cannot make remote writes. Record recovery and storage-loss limits
   for testers. [Writing activation gates](../../ACCOUNT_WRITING_SYNC.md#verification-and-activation-gates)

## Home, Today and daily tool review order

Saved 2026-11-25, Asia/Bangkok. Review one item at a time under the
[development workflow](../../DEVELOPMENT_WORKFLOW.md). The order below is for this
set of interface proposals. The release dependencies remain in the
[roadmap](../../ROADMAP.md#dependency-sequence).

1. **Home and the Imprint.** Open Circle OS on Home with the whole Imprint,
   Today to the left and Reflect to the right. The left half peeks in from
   Today's right edge, and the right half peeks in from Reflect's left edge.
   Keep the current artwork size, with Ink filling the rest of the background.
   Implemented locally. Chromium verified the crops at 360, 390 and 416px.
   A local production build with synthetic sign-in verified offline Home,
   cached artwork, unfinished Day One and the legacy Note link.
   The old decorative thread background was removed from the opened tools.
   [Current Imprint](../../PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23).
2. **Bottom navigation.** Implemented and verified locally. The 60px pill holds
   Today, Home and Reflect. A 60px Explore circle sits 8px to its right. The
   group keeps the existing width on each screen. Icon-to-label gaps are 4px.
   [Browser evidence](../../USER_JOURNEY_TESTING.md#home-imprint-and-compact-navigation--2026-11-25).
3. **Log.** Implemented and verified locally. The timeline starts at 06:00.
   The centered Orange plus below the timeline adds one hour at a time up to
   05:00. Browser checks covered the 06:00 boundary on reopen at the new day.
   [Log evidence](../../USER_JOURNEY_TESTING.md#log-timeline-layout--2026-11-26).
4. **Notes.** Implemented and verified locally. The two-column glass collection
   opens individual full-page notes. The body previews use 16px text and
   limits of two, four or six lines. The collection plus creates a note, and
   an open note has its own bin. Older check-in writing stays out of the collection.
   [Notes evidence](../../USER_JOURNEY_TESTING.md#notes-collection--2026-11-26).
5. **Today previews.** The locally verified panels show two recent note
   titles, two directly tappable Deep Thoughts questions, labeled Routine and
   Protocol preview items, five aligned Log hours with a current-hour plus,
   and a Week date range with one labeled goal and step. The three rows use
   Explore's glass, snap and peek. Physical-phone review remains open.
   [Preview decision](../../DECISION_LOG.md#2026-11-27--today-panel-refinements) ·
   [Browser evidence](../../USER_JOURNEY_TESTING.md#today-panel-refinements--2026-11-27).
6. **Deep Thoughts.** Implemented and verified locally. History shows the
   saved Circle-day date beside the time. Loved it and Not for me appear
   when Quote opens. Reacting or swiping returns to the same question and
   draft. [Browser evidence](../../USER_JOURNEY_TESTING.md#deep-thoughts-history-and-quote--2026-11-27).
7. **Week typography.** Implemented and verified locally. This week and
   Day’s record share 28px/700 type, 33.6px line height and −0.42px letter
   spacing. Day’s record keeps its keyboard and pointer disclosure.
   [Browser evidence](../../USER_JOURNEY_TESTING.md#week-typography--2026-11-27).
8. **App-wide icons.** First daily-tool pass implemented locally. Plain
   Back uses a small Orange left arrow. Standalone Notes and Log plus
   marks match, and Week disclosures use the side chevron turned downward.
   Review further changes individually. The bottom navigation has its own
   color treatment. [Browser evidence](../../USER_JOURNEY_TESTING.md#daily-tool-icons--2026-11-27).
9. **Birthday and shared app UI.** Local checks cover the Year wheel, Week
   Add step and date rail, Log alignment, both Back arrows, Today Routine
   completion copy, quiet Explore loading and header alignment. The hosted
   build and physical-phone checks remain open.
   [Browser evidence](../../USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30).

Today's glass stacks and Quick Add have an approved local implementation.
See the [Home design](../../PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08),
the [verification and phone review](SESSION_HANDOFF.md#home-glass-stacks-and-quick-add---2026-12-08),
and the separate [UX ideas](../../UX_IDEAS.md).

## Decisions needed by slice

| Before | Review |
| --- | --- |
| Sync/recovery | Production adapter/device evidence; live-role/session cases; real lock contention; operation/receipt retention; stale-device and restore suppression; deletion coverage/turnaround; log retention/read auditing |
| Onboarding | Exact validation and uncertain answers, birthday eligibility, email-link recovery, existing-user entry and recovery, owner/revision/history/deletion/sync contracts, feeling correction and multi-device prompting. [Approved pilot and handoff](../../ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot). |
| Home | Replacement-onboarding inputs, unanswered-question treatment and how to carry the current signed-in Imprint forward. The review's current mapping and timing are in the [Home brief](../../PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23). |
| Routine creation panel | Review the Habit/Task entry, schedule and cue fields, draft behavior, and what Save and dismissal do. |
| Athena, after the test | Wrong/Has changed/Forget scope, undo and recurrence prevention; old-reading qualifications; source invalidation; provider facts, tone/quality and budget |
| Membership, after the test | Allowance/counting, Myanmar reset hour, monthly-cycle/renewal math, retry/no-change accounting, price/payment operations |
| Release | Public signup rollout versus limited tester release; supported phones/browsers; Myanmar/Thailand connections; duration/success criteria; lost-email proof, data-use wording, support/feedback/rollback |

Do not reopen settled choices merely because implementation is unfinished.
The planned onboarding replaces the old flow; it requires one chosen daily
habit and has no Skip actions. Its uncertain-answer and existing-user details
are still open. A chosen name need not be a real name.

## Deferred work

- After the friends-and-family test: paid membership, requested live Athena,
  Burmese UI translation, and the Supabase upgrade and hosted backup work.
- Reflect discovery sources, direct discovery writing and Keep in Reflect:
  [saved proposal](../../UX_IDEAS.md#reflect-expansion-and-discussion-history).
- Home tool shortcuts. [Home brief](../../PERSONAL_IMPRINT_HOME.md).
- Past Habit completion corrections, shared day view, advanced search,
  timers, leaderboards, broad optimization/refactors and further chapter
  simplification.
- Native framework/delivery. Live chapter publishing is now in the Admin-first
  workstream, superseding its previous after-beta deferral.

## Verification to carry forward

Local tool and hosted-catalog checks cover desktop Chromium at mobile widths.
Physical phones, other engines, the deployed Chapter journey and the broad
suite remain outside that evidence. The earlier Habit source checks have passing
behavioral replacements. ResizeObserver notices remain open. Historical test
results carry their original dates and scopes.

The earlier writing test-store proof was followed by isolated hosted checks
using the production store. Production writing and combined sync were enabled
in the 2026-12-09 delivery. True lock contention, device eviction, live combined
recovery and older-record compatibility remain open. Hosted backup and retention
work follows the test.

Use [bugs](../../../bugs.md), [journey evidence](../../USER_JOURNEY_TESTING.md) and
[writing limits](../../ACCOUNT_WRITING_SYNC.md#verification-and-activation-gates).
Earlier queue entries and their evidence are preserved in the
[archive](../2026-11-11-doc-cleanup/WORK_PLAN.md).
