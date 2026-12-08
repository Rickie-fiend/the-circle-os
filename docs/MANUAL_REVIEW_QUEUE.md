# Deferred manual review

The developer has deferred these checks until they ask to resume. Record new
checks that need their device or review here. Automated work can continue.
Release gates still require the applicable evidence.

## Reported on the protected Preview - 2026-12-06

- **Imprint and Home.** The dial returned to a dash after browser reopen.
  Creating your Imprint… took over two minutes. Direct Notes entry had no
  background until the developer visited Home. The Imprint survived an
  offline reload. The Imprint and habit both returned after sign-in.
  The dial and direct Notes fixes passed a local browser check. Repeat them
  and measure first frame and Home handoff on a phone once a candidate is ready.
- **Writing.** Steps 2.1–2.4 passed. Steps 2.5 and 2.6 were untested. The
  developer requested removing Saved copies and keeping only the chosen
  version after conflict resolution, App Box glass for Sync and Deep Thoughts
  buttons, and hiding Try again while offline.
- **Phone interaction.** Step 3.1 failed in the gaps between glass panels on
  Today and Explore. Steps 3.2–3.4 passed. On 2026-12-08, the local fix in
  `work/combined-preview-2026-12-05` passed Chromium gap checks at 360, 390
  and 416px. Recheck both gaps on a phone once a build includes the fix.
- **Cross-device.** Completion and offline Undo passed. A rename on B was
  slower to reach A than completion. The developer wants Habit and Task
  Record to show the current name. An unidentified Imprint area was colored
  on A and uncolored on B. Fresh second-phone recovery was untested.

[Phone and local verification](USER_JOURNEY_TESTING.md#manual-phone-review-and-local-imprint-follow-up---2026-12-06)

## Writing sync on real devices

- Use the protected writing-enabled Preview and disposable test and control
  accounts. The phone-and-PC pass can start the checklist. Use two physical
  phones for full device verification.
- Check saved Notes and submitted Deep Thoughts across devices. Cover offline
  cold restart, retry, conflicts, clearing, permanent deletion, stale devices
  and account separation. Record build, OS, browser and installed-app status.
- Verify manual account deletion with a stale offline device and check whether
  expired or revoked access can still make remote writes.

[Writing verification plan](WORK_PLAN.md#two-phone-writing-verification)

## Imprint onboarding and Home

- On the exact protected release candidate, follow a fresh invite to Home.
  Check returning accounts with unfinished and completed Day One, a direct
  tool link, and an installed web app receiving the update.
- Check physical-phone first-entry centering, time to the first artwork frame,
  and personal artwork after an offline reopen. Review the glass treatment
  across Home, Today and Reflect on the phone.

[Imprint rollout checks](ONBOARDING_SPEC.md#invited-account-rollout)

## Phone interaction review

- Review the onboarding feeling dial's cue and settled state. Check that root
  swipes start in open space while carousels and Pages keep their own gestures.
- Review the daily-tool Back and Add marks, the Week chevrons, and the Today
  tool previews on a phone.

[Current review items](CURRENT_TASK.md) · [Daily tool review order](WORK_PLAN.md#home-today-and-daily-tool-review-order)

## Cross-device beta acceptance

- When the Routine and Week slice is ready, create a Week step on one phone
  and complete it in Routine on the other. Verify one task in both views, the
  original wording and Circle day in history after a rename, and a dated undo
  after offline restart and reconnect. [Proposed contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#proposed-routine-and-week-shared-task-sync-contract)
- As each sync area is ready, verify Chapter and Log, shared Routine and Week,
  and Protocol on two target phones using the agreed record rules. Finish with
  a second-phone sign-in that restores saved records, history and Imprint
  progress. Check that drafts and saves waiting for confirmation stay local.

[Sync order](WORK_PLAN.md#friends-and-family-sync-scope) · [Release gates](ROADMAP.md#release-gates)
