# Deferred manual review

## Timetable phone acceptance — 2026-12-27

Local completion remains behind the localhost-only opt-in. A phone-accessible
candidate needs a separate reviewed activation scope. On an isolated test account,
review keyboard/focus and 44px controls; edit one date and a repeat onward; move
an overdue occurrence forward while retaining its old-date receipt; confirm a
completed occurrence cannot move; review both device-copy choices; reload offline
and reconnect; inspect dated History and old Log corrections. Record device,
browser, candidate and results. These are pending steps, not recorded acceptance.

## Reflect activation candidate: two physical phones — 2026-12-26

**Deferred by the developer on 2026-12-26.** Keep this checklist for later;
resume when the developer asks. Physical-device acceptance remains unverified.
This deferral does not change the live release or close its wider release gates.

Release approved and live: efbfcd3 / dpl_59pZKWLPe1MKUWhAqxdDs4A3ttkH. Physical
steps below remain unrun. Record candidate commit/deployment,
phone models, OS/browser versions and installed-app status. Use a dedicated test
account, not fictional entries in a person's real history. Keep credentials and
private text out of reports. Never clear browser storage or uninstall to test
recovery while unsynced work exists. Temporary-account setup/cleanup belongs to
the subsequently approved release check.

1. Sign into the same test account on A and B. A fresh account has no entries.
   On A save Feeling 0 with a short note, then a Gratitude moment with a note.
   Foreground B and confirm both appear once with matching original dates/words.
   Record sync delay; do not assume immediate delivery.
2. Begin a Feeling note on A without Save. Leave/reopen and reload A; the draft
   survives. B must not receive it. Check actual keyboard opening, date scrolling,
   Back and long-note growth in Safari/Chrome as applicable.
3. Disconnect A, save another Feeling and Gratitude note, close/reopen normally
   and confirm local retention. Reconnect/foreground A and B. Each saved record
   reaches B once; original time/Circle day stays unchanged. Errors retain words
   and expose retry, with no duplicate tap/record.
4. Sync a new Gratitude moment without a note to both phones. Disconnect both,
   add different notes to that same moment, then reconnect A followed by B.
   Review copies, choose a main note, and confirm both phones converge while both
   saved copies remain readable. A stale review must require updated copies.
5. Keep writing a Gratitude draft on A while B saves a note for that moment.
   Reconnect A: its words remain editable and reachable through Continue note
   after Back/reopen. Saving preserves both candidates for review.
6. Sign B out and into a separate test/control account. No A records are visible.
   Sign back into A's test account and confirm saved records recover automatically.
   A's unfinished drafts remain device-local. No Athena reply starts on save.
7. Report each result and gap against the exact deployed commit. After acceptance,
   remove only the temporary accounts and confirm their remote records are gone.

Rollback reference: Ready production deployment dpl_3qQrJ96PzYmNvLru5HKyYanZFb2W,
main/336091e, the-circle-os-ashen.vercel.app. Reflect's public switch is embedded
at build time: unset the switch and rebuild, or restore the prior deployment.
Keep the installed schema and accepted data; never drop tables to roll back.

## Inline Today local review — 2026-12-20

Outside-tap follow-up: implementation is unverified at runtime because the
developer requested no tests. Check empty-space dismissal, retained unfinished
Task/Activity drafts, Note latest-text acceptance/failure, inside controls and
scrolling. Earlier automated inline results do not cover this later change.

The local review build at http://localhost:3000/os/today has inline capture.
On a phone, tap each centered + and type without a second field tap. Add two
tasks/activities using Enter or Add; entry should stay ready. Close/reopen an
unfinished draft. Write a long Note, pause, continue and choose Done; reopen it
to verify the latest words. Check caret-only fields, natural growth and that
the native keyboard does not block the active field/actions. Local Chromium
checks do not establish phone, Safari, installed-app or live-account acceptance.

The developer resumed the live-release checks below on 2026-12-12. Older
deferred checks remain open unless a result explicitly covers them. Record new
checks that need their device or review here. Release gates still require the
applicable evidence.

## Live production manual checklist - 2026-12-12

**Status:** On 2026-12-12 the developer reported all checklist tests passed on
one phone and a laptop at the live Ashen Home URL. Exact build, phone model,
OS/browser versions, installed-app coverage and per-step timing are unrecorded.
This is developer-reported coverage, not agent-observed execution or acceptance
on two physical phones. No invitation or account change was made by the agent.
Use [the live app](https://the-circle-os-ashen.vercel.app/os), not the protected
Preview. The latest explicitly verified production app is `6e2851f`, delivered on 2026-12-12;
record the actual deployment used if it has changed. Production writing and
combined sync were enabled in that delivery.
[Delivery evidence](USER_JOURNEY_TESTING.md#production-sync-deployment---2026-12-09).

Use a disposable test account and two physical phones, called A and B, plus a
separate disposable control account for test 6. A computer can substitute for B
for an initial pass; that does not complete physical two-phone acceptance.
Record date/time/timezone, deployment, phone models, OS/browser versions and
browser-tab versus installed-app use. Keep personal records out of these tests.
Do not put passwords or email-link tokens into result notes.

### 1. Fresh invitation and onboarding

**Delivered correction:** the single-name flow shipped in the recorded December
12 release. Verify password setup opens the onboarding name question, blank names
cannot continue and failed saves retain text. Existing aliases/drafts resume
without a duplicate name question. Record the actual device/build.
[Delivery evidence](USER_JOURNEY_TESTING.md#reviewed-main-delivery---2026-12-12).

1. In the production CircleOS Server Supabase dashboard, invite a fresh test
   email you control. Record when it was requested and received.
2. Open the newest invitation email on A. Confirm the callback opens the live
   Circle site and shows password setup.
3. Set a password and complete Imprint onboarding.
4. Measure the time from the final Continue tap to the first visible artwork
   and separately to Home. Record any wait, retry or error.
5. Check that Home shows the chosen name, personal Imprint and one onboarding
   habit. Close and reopen the app.

**Expected:** Completed setup returns without repeating onboarding or creating
another habit. If email or password setup fails, record the screen and stop the
dependent steps rather than treating them as passed.

### 2. Password recovery

1. Sign out on A. Select Forgot password? and enter the test email.
2. Open the newest reset email and set a different password.
3. Sign out again. Try the old password, then the new password.
4. Sign out and reopen the used reset link.

**Expected:** The old password fails, the new password works, and the used
link cannot authorize another reset. Records and Imprint remain available.

### 3. Saved records across two phones

1. On A, create distinctly named synthetic records: a Note, submitted Deep
   Thought, Log entry, Routine task and habit, Week goal with a step due today,
   Protocol, and saved Chapter answer. Record their text and dates for comparison.
2. Keep A online so saves can finish. Record any pending or failed sync state.
3. Sign into the same account on B using a fresh browser session. Compare saved
   records, dates, histories, Chapter progress, onboarding habit and Imprint.
4. On B, complete the Week step through Routine and complete the Week goal.
   Check A, then undo the completions on B and check A again.

**Expected:** Saved records restore automatically without duplicates. Completion
and Undo agree across phones. Record delays, missing history or Imprint differences;
do not use a manual copy to count automatic recovery as passed.

### 4. Offline save and restart

1. Open the app online on A, then enable airplane mode.
2. Change the synthetic Note and check the synthetic habit.
3. Close the app completely and reopen while still offline. Check both changes.
4. Check B before reconnecting A, then reconnect A, keep the app open and check B.

**Expected:** Offline changes survive on A. B retains its earlier account copy
until A reconnects and sync finishes, then receives the changes. Do not clear
browser storage or sign out while a save is still pending.

### 5. Drafts and conflicting edits

1. Start a Deep Thought answer on A without submitting it. Check B.
2. Open the same saved Note on both phones. Take A offline and change its text.
3. Change that Note differently on B while online, then reconnect A.
4. Review both competing texts, choose the intended copy and reload both phones.

**Expected:** The unfinished answer stays on A. Both competing Note texts remain
available before selection; after resolution, both phones show the chosen text.
Record missing copies or an unexpected overwrite as failures.

### 6. Account separation and phone checks

1. Sign out on B and sign into the separate control account. Check that none
   of the first account's records appear.
2. Return to the first account and check its records recover.
3. On A, check the saved feeling dial after reopening and open Notes directly.
4. Repeat a basic reopen and synthetic save in the installed app, if used.

**Expected:** Accounts stay separate, the saved dial value returns, and direct
Notes entry has its background. Record browser-tab and installed-app results
separately. If no installed-app check is performed, leave it Not tested.

### Developer-reported result record

| Test | Status | Observed result / timing / setup |
| --- | --- | --- |
| 1. Invitation and onboarding | Reported pass | Phone/laptop; creation-to-Home took about 100 seconds; first-artwork timing unrecorded |
| 2. Password recovery | Reported pass | Phone/laptop; exact link and build details unrecorded |
| 3. Two-phone saved records | Reported pass on phone/laptop | Second physical phone remains untested; sync delays reported without timings |
| 4. Offline save and restart | Reported pass with defect | Repeated Note flicker on offline reload remains open |
| 5. Drafts and conflicts | Reported pass | Phone/laptop; detailed steps unrecorded |
| 6. Account separation and phone checks | Reported pass | Phone/laptop; installed-app coverage unrecorded |

Report each as `test number - Pass / Fail / Not tested - what happened`, with
the environment details above. Partial coverage stays explicit. This checklist
does not close separate clearing/deletion, stale-device/account revocation,
older-record compatibility/import, admin access, install/update, regional or
operating/rollback gates. Preserve the older reports below as historical evidence.
[Release gates](ROADMAP.md#release-gates).

### Follow-up from this report

Review the approved local account/control/navigation/Home changes on a phone
after a separately requested deployment. Measure Note flicker and per-domain
sync latency before a fix proposal. Vision/Athena blur remains a live-device
report even though committed code includes shared blur. The Imprint wait,
feeling-dial and Today redesigns, distinct Week purpose, Reflect check-ins and
palette exploration are saved in [UX ideas](UX_IDEAS.md#developer-review-ideas---2026-12-12).
The prior checklist's all-pending status describes its preparation date, before
the developer supplied this overall phone/laptop report.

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
