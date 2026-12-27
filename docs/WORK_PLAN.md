# Circle OS work plan

Updated 2026-12-20. This owns outstanding work under [Roadmap](ROADMAP.md).
A queued item does not approve implementation, migration, activation or deployment.
Completed-task narratives are [archived](archive/2026-12-18-doc-cleanup/WORK_PLAN.md).

## Start here

Timetable local completion and UI/UX consistency follow-up (2026-12-27): shared managed Routine/Week
editing, explicit date moves, conflict choices and completion History are
implemented and locally checked behind the existing localhost opt-in. Current Task and User Journey
Testing own acceptance results. Phone/hosted/release gates remain separate.

### Reviewed categories and slices — 2026-12-19

Developer agreed to the categorized sequence with Reflect-related work excluded.
On 2026-12-20 the developer marked Faster entry complete and approved app-wide
typography defaults with existing context exceptions, declining an Orange pin
change. History/Trash's bounded global page and subsequent per-tool interface
consolidation were then approved and implemented locally. Further slices need review.

| Category | Next bounded slice / status |
| --- | --- |
| Entry | Developer marked Faster entry complete. Inline Task/Log Add/Enter, quiet Note autosave/Done, centered + and caret-only fields have recorded local evidence. Separate later outside-tap/plain-action and native-phone acceptance gaps remain in their records. Direct Add habit remains an unselected idea. |
| Consistency | App-wide role defaults and existing exceptions approved; current pin colors retained. Known type/target fixes have local evidence. Focused verification replaces the blanket required command. Any further code needs a demonstrated mismatch and reviewed scope; no fresh app-wide audit is claimed. |
| Home/Today previews | Review compact Protocol stack, Deep Thoughts placement and exact preview interactions before implementation. |
| Global History/Trash | Global page, Today shortcut, day boxes/filters, existing writing recovery and per-tool interface consolidation implemented locally. Focused evidence is in User Journey Testing. Planned Trash/Restore for Routine, Protocol, Log and Week dropped by developer decision; navigation warnings and device/release acceptance remain open. |
| Reliability | Measure offline Note flicker, per-domain sync delay and Imprint wait; reproduced safety/blocking defects take priority. |
| Recovery/release | Retain deferred physical-phone, compatibility, deletion, install/update and operating acceptance; no release authorization. |
| Admin/Explore | Existing core implementation is not new work; reconcile older plan wording, then review remaining operations/media/import/content work. |
| Analytics | Settle content-free events, identifiers, active-time rules, retention and controls before implementation or collection. |
| Later delivery | Membership, live Athena, Burmese UI, upgraded hosted backups and native delivery retain Roadmap dependencies. |


Today's outside headings and matching shortcut dots are locally verified. The
four measured consistency-audit fixes are also locally verified. Entry is no
longer queued as an upcoming implementation. [Current Task](CURRENT_TASK.md) and [Handoff](SESSION_HANDOFF.md) hold
the current session; [UX Ideas](UX_IDEAS.md) holds unfinished UX plans.
Today/Week is implemented at fff023d with bounded local checks, rather than
awaiting implementation. Latest explicitly inspected live delivery is 6e2851f;
a subsequent recorded push is not new deployment verification.

## Ordered work

Reflect Letters has an approved device-only implementation slice (2026-12-21).
Cloud recovery and cross-device one-letter enforcement remain separate; local
verification and phone acceptance are recorded in Current Task/Journey Testing.
The December 26 approved slice replaces Feelings' chart with a compact day
journal, refines its composer and aligns navigation including Gratitude's header
Back. Its 44px day strip scrolls on narrow phones by explicit developer choice.
Gratitude optional notes are implemented locally with focused evidence (2026-12-26);
phone review remains open. Feelings Month/Day expansion remains a separate future scope.

| Work | Next action and limit |
| --- | --- |
| UX discussions | Entry and consistency defaults are settled. Global History is locally implemented with writing-only Trash; non-writing Trash/Restore is removed from planned work. Choose further bounded work in UX Ideas. |
| Athena planning | Review core guidance, supply Burmese/Myanglish examples and settle language, provider and evaluation questions in Athena Foundation. |
| Critical defects | Reproduce data-safety or blocked launch journeys before dependent expansion. Bugs owns current triage. |
| Device/recovery acceptance | Manual Review owns actual two-phone recovery, offline/restart/conflicts, account separation, keyboard and installed-app steps. |
| Invited release | Roadmap owns integrated candidate, privacy, support, operating/rollback and regional/device gates. Release requires explicit authorization. |
| Later work | Membership, live Athena, Burmese UI, upgraded hosted backups and native apps retain Roadmap's dependencies. |

## Friends-and-family sync scope

Feelings/Gratitude account backend is implemented with hosted verification (2026-12-26), including
approved existing-account saved records, retained note copies/main selection and
Athena saved-source access. NEXT_PUBLIC_CIRCLE_REFLECT_SYNC is enabled in Production.
Hosted schema/access/recovery/advisor checks now pass on CircleOS Server with
temporary accounts and confirmed cleanup. Final approval released efbfcd3 through
fork/main; Ready deployment and live endpoint checks pass. The developer deferred
physical two-phone testing on 2026-12-26. Its full checklist is saved in
[Manual Review](MANUAL_REVIEW_QUEUE.md#reflect-activation-candidate-two-physical-phones--2026-12-26)
for resumption when requested; wider operating/release qualifications remain.

Production writing and combined sync are enabled in recorded deliveries.
Drafts remain on their device; offline accepted records remain local until exact
acknowledgement. Login is not whole-account recovery proof. Architecture owns
implementation details; Manual Review owns outstanding device steps.

## Engineering readiness

Carry forward older-record compatibility/import, eviction/concurrency,
clearing/deletion, stale-device suppression, account recovery, private admin
access/logging, install/update and rollback evidence. Hosted backups follow the
approved upgrade/test order. Optimize only a named measured problem.

## Two-phone writing verification

Use the [live manual checklist](MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12).
The reported phone/laptop pass does not establish two-physical-phone coverage.

## Home, Today and daily tool review order

Earlier slices have dated local evidence in the [journey ledger](USER_JOURNEY_TESTING.md).
Do not restart them as upcoming implementations. Review phone/native-keyboard
behavior, the reported Imprint wait and remaining live sync/blur reports against
a named build. New UX requests stay in UX Ideas until reviewed.

## Decisions needed by slice

| Before | Review |
| --- | --- |
| Sync/recovery | Production adapter/device evidence; live-role/session cases; real lock contention; operation/receipt retention; stale-device and restore suppression; deletion coverage/turnaround; log retention/read auditing |
| Onboarding | Exact validation and uncertain answers, birthday eligibility, email-link recovery, existing-user entry and recovery, owner/revision/history/deletion/sync contracts, feeling correction and multi-device prompting. [Approved pilot and handoff](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot). |
| Home | Replacement-onboarding inputs, unanswered-question treatment and how to carry the current signed-in Imprint forward. The review's current mapping and timing are in the [Home brief](PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23). |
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
  [saved proposal](UX_IDEAS.md#reflect-expansion-and-discussion-history).
- Further Home shortcut changes beyond the implemented stacks/Quick Add remain
  proposals. [Home brief](PERSONAL_IMPRINT_HOME.md).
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

Use [bugs](../bugs.md), [journey evidence](USER_JOURNEY_TESTING.md) and
[writing limits](ACCOUNT_WRITING_SYNC.md#verification-and-activation-gates).
Earlier queue entries and their evidence are preserved in the
[archive](archive/2026-11-11-doc-cleanup/WORK_PLAN.md).
