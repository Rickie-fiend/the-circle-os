# Circle OS roadmap

Updated 2026-12-12, Asia/Bangkok. This owns delivery dependencies and release
gates. [Product](PRODUCT.md) owns behavior; [Work plan](WORK_PLAN.md) owns the
ordered queue. No plan grants implementation or deployment approval.

## Delivery direction

Ship a mobile-first web beta for 10–20 friends/family testers, mainly in Myanmar
and Thailand, with accounts, automatic sync of saved personal records, Imprint
onboarding and a simple English UI. An earlier rehearsal with one or two people
can gather feedback on onboarding and daily use while sync work continues.
Paid membership, live Athena, Burmese UI translation and the Supabase upgrade
for hosted backups follow the larger test. iOS/Android follows learning from
the web beta.

The replacement onboarding is [ONBOARDING_SPEC.md](ONBOARDING_SPEC.md).
Creating your Imprint… is the only onboarding in the replacement pilot.
Existing accounts complete it once even if they have a previous Day One run.
Public signup is a target; public rollout and beta release are separate choices.

The earlier sequence requiring all stabilization and broad optimization before
accounts/Athena is retired. Critical safety and blocked launch journeys still
gate dependent work. Each approved slice follows the
[development cycle](DEVELOPMENT_WORKFLOW.md); optimize only a measured problem.
Already approved visual slices are not undone by the broad-optimization deferral.

## Admin-first priority

The developer prioritizes [Content Admin and the shared catalog](CONTENT_ADMIN_PLAN.md)
first: account-bound access, Supabase content/media, then editors for chapters,
articles/blogs with images, habits and Protocols; Explore consumption follows.
This supersedes the earlier after-beta publishing deferral. Critical safety and
blocked journeys still gate dependent changes; other release requirements remain.
Implementation, remote setup and publication need reviewed scopes.

## Current delivery state

Repository baseline is fff023d (December 14 Today/Week), with a recorded push.
Latest explicitly inspected live delivery is 6e2851f below; no later deployment
is inferred from the push. UX Ideas contains the current unfinished discussions.

Latest app delivery is `6e2851f` on 2026-12-12, pushed to fork/main and Ready
on the live Ashen alias. It includes the reviewed account/onboarding/Home/UI,
Note refresh, explicit experience decision, Reflect glass and birthday fixes.
Production onboarding, writing and combined sync remain enabled, with host,
origin and account checks preserved. Local review servers are stopped.
[Release evidence](USER_JOURNEY_TESTING.md#reviewed-main-delivery---2026-12-12).
The release gates below remain separate from this delivered candidate.

Production writing and combined sync were enabled with live app `10dd4cc` on
2026-12-09. Delivery, route availability and signed-out denial were verified;
fresh live email journeys and physical two-phone recovery remain pending.
The developer approved preparing the
[manual checklist](MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12)
on 2026-12-12. The developer subsequently reported all tests passed on a phone
and laptop at the live Ashen Home URL, with Note flicker, sync delays and an
approximately 100-second Imprint wait. Build/device/browser details are
unrecorded and two-physical-phone acceptance remains open. This changes neither
the release gates nor authorization for wider invitations.
[Delivery evidence](USER_JOURNEY_TESTING.md#production-sync-deployment---2026-12-09).

| Workstream | State and practical limit |
| --- | --- |
| Accounts/local isolation | Implemented. Hosted entry/reset/logout and offline return have recorded or developer-reported evidence. Isolated Chromium checks covered session renewal, rejected refresh and natural expiry. Mail delivery, lost-device recovery and wider-device coverage remain open. |
| Content Admin foundation | Chapters/Articles/media/Catalog, Routine/Protocol editors, Explore and local adoption have bounded evidence. Migration 004 is applied and synthetic hosted template acceptance passed with exact cleanup. Chapter resume and finish passed in a local production build with hosted data. The developer reported checking published Chapters. Exact deployed build/device evidence, the second invitation and operational checks remain open. |
| Existing tools and histories | Writing, Habit Record, prospective Protocol terms, Log correction/history, read-only Week/chapter/reading history delivered for bounded scopes. Six-tool local visual/interaction evidence is recorded; lived/device acceptance is separate. |
| Timetable replacement | Active on the Ashen production site as of 2026-12-28. Migration 20261228010235 is installed; application b36e5d1 is READY. All 25 real hosted Auth/proxy/browser/UI checks and independent cleanup pass, including editor save, fresh-browser recovery and completion. Other-host gates and old Log History remain; physical-phone acceptance stays open. |
| Writing cloud foundation | Both writing migrations are applied. Bounded two-account, conflict, reload and production-store recovery checks passed against hosted services. Production writing sync is enabled in the delivered app; fresh live two-phone/offline recovery remains unverified. [Delivery evidence](USER_JOURNEY_TESTING.md#production-sync-deployment---2026-12-09) |
| Chapter and Log sync | Production sync is enabled. Hosted Chapter browser checks passed for original edition, conflict choices, retry and offline reconnect after account deletion. Log sync, conflict choices and original Circle-day attribution passed in a disposable hosted rehearsal. Live two-phone checks await developer results. [Chapter evidence](USER_JOURNEY_TESTING.md#hosted-chapter-sync-browser-follow-up---2026-12-04) · [Log evidence](USER_JOURNEY_TESTING.md#hosted-log-sync-rehearsal--2026-11-25) |
| Routine and Week sync | Production sync and the Week goal completion migration are installed. Browser journeys against the isolated Imprint Preview passed for new one-time Week steps, standalone Routine tasks, new Routine habits, Imprint habit checks, new Routine template adoptions and completed Week reviews. Older records, integrated live recovery and physical-phone verification remain open. [Hosted evidence](USER_JOURNEY_TESTING.md#hosted-completed-week-review-rehearsal---2026-12-04) |
| Protocol sync | Production sync is enabled. Signed-in Chromium with hosted Preview Auth and catalog verified direct and Explore starts, exact retry, dated checks, Undo, seals and fresh-session history. Week rollover also passed a bounded hosted rehearsal. Older-phase compatibility, integrated live recovery and phone checks remain open. [Hosted starts](USER_JOURNEY_TESTING.md#hosted-protocol-direct-and-explore-starts---2026-12-04) · [Hosted rollover](USER_JOURNEY_TESTING.md#hosted-week-review-protocol-rollover---2026-12-04) |
| Recovery and operations | Local synthetic backup and reconciliation passed. Production sync is activated; personal import, whole-account device recovery and operating checks remain open. Hosted backup and restore work is deferred until the Supabase upgrade. |
| Onboarding/Home | The signed-in Imprint flow has bounded protected Preview evidence and is deployed with production settings retained. Fresh live invite-to-Home, existing-account, installed-app and physical-phone acceptance remain open. [Rollout](ONBOARDING_SPEC.md#invited-account-rollout) |
| Membership/live Athena | Planned; no provider, live generation or server-enforced paid service is certified. |
| Beta readiness/release | Bounded hosted rehearsals are recorded. The 10–20 person test still needs Protocol coverage, one integrated invited release candidate, whole-account recovery and operating checks. Release requires explicit authorization. |

Use [architecture](PRODUCTION_ARCHITECTURE.md), the
[sync contract](ACCOUNT_WRITING_SYNC.md), [bugs](../bugs.md) and
[journey evidence](USER_JOURNEY_TESTING.md) for bounded claims.
Applied non-idempotent migrations must not be reapplied.

## Dependency sequence

| Stage | Required outcome | Exit evidence |
| --- | --- | --- |
| 1. Contracts and critical journeys | Agree each bounded slice; resolve data-safety, cross-account or blocked-path defects before affected work | Reproduction or qualified non-reproduction, intended behavior, focused checks and isolated mobile runtime evidence |
| 2. Records and safe sync | Reviewable histories, durable owner-scoped local/remote writes, exact acknowledgements, chosen conflicts, clearing/deletion and recovery | Production adapters, offline/retry/lost response, two-account denial, device restart, account changes and stale devices |
| 3. Imprint onboarding | Implement the single onboarding flow after records/history and safe-sync prerequisites; retire Day One entry and tool gating | Public signup/verification recovery, branching, interruption/offline resume, one habit creation, actual previews, birthday/feeling ownership, no duplicate outcome or AI request |
| 4. Test readiness | Working target journeys, installation/update, privacy, account recovery and operations in the chosen environment | Actual phone/browser/region evidence, deletion, feedback/support/rollback, named accepted limits |
| 5. Authorized release and observation | Developer-authorized deployment; observe the invited test | Verification in the deployed tester environment, understandable tester outcomes and reverified fixes |

The sequence applies to readiness for the 10–20 person test. The earlier
one- or two-person rehearsal is for onboarding and daily-use feedback. The
sync implementation and verification order is in the [Work plan](WORK_PLAN.md#friends-and-family-sync-scope).
A finished Personal Imprint formula or the deferred Reflect
redesign is not silently added as a release gate. Required Home destination
behavior must be reviewed with onboarding; do not invent placeholder content.

## Release gates

- No unresolved data-loss, cross-user disclosure or core-path blocker.
- Before the 10–20 person test, verify on a second physical phone that signing
  in to the same account automatically restores saved Notes and submitted Deep
  Thoughts, Chapter progress and history, Log records, shared Routine and Week
  records, Protocol history, and Imprint progress. Drafts stay on the phone
  where they were written. Offline saves stay there until the account confirms
  them.
- Representative phone browsers verify setup, returning use, chapter resume,
  completion/corrections, reload, offline behavior and installation/update.
- One profile per account; owner checks also cover server/background paths.
  Offline-entry proof never grants remote write authorization.
- Migrations preserve representative histories and have a reviewed safety and rollback plan.
  Personal legacy import has explicit ownership and approval.
- Manual deletion, stale-device suppression, retained-local isolation, protected
  admin writing access and admin-only logs have evidence. No beta user
  export/download is required.
- Essential histories preserve wording, dates, immutable chapters/readings and
  deliberate corrections. Completed Week reviews stay read only; past Habit
  corrections and the shared day view are deferred.
- Published data-use facts, lost-email recovery, support/feedback,
  rollback and accepted operating limits are understandable.
- Agree supported devices/browsers, regional checks, duration and success
  criteria before readiness. The old 4–6 week estimate is retired.
- Local builds and synthetic checks do not stand in for hosted/device acceptance.
  Release always needs explicit authorization.

## Later work

After the friends-and-family test:

- Upgrade Supabase and verify hosted database and media backups, isolated
  restore, suppression of deleted data and revoked access on restore, the
  24-hour loss target for synced edits, and expiry of deleted backups within
  30 days.
- Add manual paid membership with server-enforced grants, renewal, expiry,
  revocation, audit, usage limits and failure accounting. Preserve free access
  to core tools, history, sync and received readings.
- Add requested live Athena after membership enforcement and same-owner evidence
  access are ready. Verify sourced observations, correction controls, Burmese
  and English input, failure behavior, cost and latency. Publish provider facts.
- Translate the UI into Burmese.

Use beta evidence to choose broad performance/refactor work, search, further
chapter simplification and optional gamification. Define fairness, privacy and
scoring before any leaderboard. Content Admin now follows the Admin-first priority above.
Native continuation requires separate framework, storage/session, accessibility,
lifecycle and release-migration decisions.

Next work is selected from [WORK_PLAN.md](WORK_PLAN.md), not from the retired
numbered-phase history in the [archive](archive/2026-11-11-doc-cleanup/ROADMAP.md).
