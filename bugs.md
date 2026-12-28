# Circle OS bugs and verification gaps

## Hosted Timetable activation and completion — 2026-12-28

Verified hosted: exact-host activation, proxy selector stripping and the missing
at/timeZone in Timetable task first-use anchors. The writer now saves complete
timing; the Imprint reader ignores incomplete older anchors without inventing
history. The final 25-check hosted run on b36e5d1 covers real editor/cloud save,
fresh-browser task recovery, completion upload/recovery and full Timetable,
with no client errors and independently verified fixture cleanup. Twelve
related Imprint regressions pass. [Evidence](docs/USER_JOURNEY_TESTING.md#timetable-hosted-activation--2026-12-28).
Physical phone/Safari acceptance remains separate.

## Timetable day agenda and Routine restoration — 2026-12-27

Replaced the cramped/mixed view with a timed-task-only day agenda, optional end time, stable shared week range and month calendar. Today Routine has its original task entry and Done list, plus a separate Timetable preview. Removed the old narrow-header wrapping rule that created a second empty header row. Required-time, draft/retry, combined move/edit and shared-glass/type measurements are covered in [journey evidence](docs/USER_JOURNEY_TESTING.md#timetable-day-agenda-and-routine-restoration--2026-12-27). Physical phone and developer visual acceptance remain open.

Approved follow-up: the whole Today seven-day selector is now shared, task rows have transparent backgrounds, and the editor uses compact time wheels and corrected semantic typography/24px major gaps. All selects every weekday; last-date editing is removed without clearing saved cutoffs. Close/week arrows are Orange. Date dragging and horizontal wheel scrolling stay inside the strip. [Polish evidence](docs/USER_JOURNEY_TESTING.md#timetable-week-selector-and-editor-polish--2026-12-27) records checks and remaining device limits.

## Timetable UI/UX consistency — 2026-12-27

Verified locally: doubled editor inset, overridden action typography, undersized
date input, dropped words on combined edit/move, lost move drafts and incorrect
Timetable/Week date handoffs. Corrections also remove locked/irrelevant choices,
expose required time, preserve full drafts, connect dialog naming/closing, and
show relevant conflict fields. Combined-save, recovery, repeat/error, completion
protection and normal/reduced-motion checks pass, with compiled-CSS geometry at
390/320px. Default Week and opt-out cases pass. Physical Safari/keyboard and hosted
acceptance remain open; existing ResizeObserver warnings are not marked fixed.
[Evidence](docs/USER_JOURNEY_TESTING.md#timetable-uiux-consistency-corrections--2026-12-27).

## Feelings shared heading/spacing restoration — 2026-12-26

Audit identified local question/major-gap overrides despite the shared defaults.
Developer requested restoration. Overrides removed; final compiled-CSS cases
pass 2/2 at 390/320px with 28px/700 question and all four major gaps measured
24px. Draft/reload/retry and long-note growth pass. Owning rule corrected;
physical phone/Safari and existing shared focus/ResizeObserver gaps remain open.
[Evidence](docs/USER_JOURNEY_TESTING.md#restore-shared-feelings-heading-and-major-gaps--2026-12-26).

## Feelings date styling and note focus — 2026-12-26

Developer-reported date corner/colour differences and visible optional-note label
corrected after explicit approval. Final compiled-CSS selection passes 3/3 at
390/320px, comparing styles against actual Today and verifying focus within the
original Add a note click, plus unchanged draft/retry/readback behavior. The
screen-reader label remains. Actual phone keyboard/Safari acceptance is open.
[Evidence](docs/USER_JOURNEY_TESTING.md#feelings-today-date-parity-and-immediate-note-focus--2026-12-26).

## Compact Feelings journal — 2026-12-26

Approved journal/composer/navigation slice passes 7/7 compiled-CSS cases at
390/320px plus the final Save hit-test. A local CSS specificity mismatch was
corrected so shared Reflect styles no longer override the reviewed 16px gaps
and 24px question. The horizontal date strip stays inside its Page on real
touch input. Physical phone keyboard/Safari, global focus-outline suppression
and existing ResizeObserver notices remain open; no shared-engine fix claimed.
[Evidence](docs/USER_JOURNEY_TESTING.md#compact-feelings-day-journal--2026-12-26).

## Gratitude history integration — 2026-12-21

Approved Month/Week/Day views, Bone Month dates/Orange chevrons and native
crowded-dot chooser pass focused compiled-CSS checks at 390/320px. Existing
recording/recovery and wave checks pass. Entry grows to 422px for the history
cue; history modes share 618px. Existing ResizeObserver notices remain
unisolated; no shared-engine fix is claimed.
[Evidence](docs/USER_JOURNEY_TESTING.md#gratitude-history-integration--2026-12-21).

## Feelings simplification follow-up — 2026-12-21

Corrected shared footer specificity so Check in is centred. Approved date,
single-letter chart, one-dot number and shorter composer changes pass focused
compiled-CSS checks at 390/320px. Stored notes/time and save/retry are preserved.
[Evidence](docs/USER_JOURNEY_TESTING.md#feelings-simplification--2026-12-21).

## Reflect layout and type audit — 2026-12-21

Corrected Feelings footer Back placement, navigation weight, mobile note prose
size/border, Athena preview metadata, detail gutter and duplicate header spacing.
Focused compiled-CSS audit passes at 390/320px. See
[evidence](docs/USER_JOURNEY_TESTING.md#gratitude-device-records-and-reflect-audit--2026-12-21).
Global outline suppression is a source-level conflict with local focus-visible
styles, outside these scoped fixes; existing ResizeObserver notices also remain.

## Manually ended Protocol retained in today's preview — 2026-12-20

Reported during local review and reproduced with an isolated synthetic phase:
Protocol → Edit → End → Tap again → Today. The ended phase remained visible
with disabled checkboxes and no ended-state explanation. The domain correctly
blocked ended-phase checks; the read projection was the presentation defect.

Fixed locally after the developer chose an empty current-day box with +. The
projection excludes ended phases from today/future without deleting records.
After reload, Today remains empty with +; past terms are read only and global
History retains the phase. Completed/sealed final days are unchanged. Nine
model and eight focused browser cases have passing evidence in
[the journey record](docs/USER_JOURNEY_TESTING.md#protocol-hierarchy-and-ended-preview--2026-12-20).
Phone/Safari/live-account acceptance remains separate.

The same review clarified that checked Protocol words must stay Bone. Current
Design/Page-standard rules supersede the older dated Orange-word evidence below.

## Inline Note queued save rejected during display refresh — 2026-12-20

Found while verifying the approved inline implementation, then fixed locally.
Holding the first save while typing newer words and selecting Done left only
the first snapshot saved, with newer words retained and a misleading opening
error. Own acknowledged draft/base receipts now permit the next queued revision
during provider display refresh; store ownership/version/generation checks stay
in force. The held-save, Done, competing-edit and account tests pass with compiled
CSS. This was a defect in the in-progress slice, not a claim of a live failure.
[Evidence](docs/USER_JOURNEY_TESTING.md#inline-today-capture--2026-12-20).

## UI/UX consistency audit — 2026-12-19

Fixed locally after explicit approval of the four-part proposal. Fresh compiled
CSS checks pass at 320/390/1024px: Save/Close targets meet 44px in both dimensions
without overlap, action/cue read/edit metrics match, affected headings meet the
shared role, and Home errors use wrapping 16px/400 text. Existing failure/retry
journeys and three full-tool matrices pass (11/11), with a final role/cue recheck
passing 3/3. Physical-phone acceptance remains open. Original audit evidence:

Measured locally with isolated synthetic accounts and existing compiled
CSS. Today's inline Close target is 9.73px wide and Save 43.75px (44px required).
Action wording changes from 18px/700 at rest to 16px/400 in the mobile editor;
desktop editing is 18px/400. Notes/Trash headings use 0.98 line height with
normal tracking; Week History uses 1.15 and -0.02em, against the shared heading
role's 1.2 and -0.015em. Home Quick Add's 240-character validation renders at
14px, outside the shared type roles. These findings were separate from the
earlier title/icon slice and are resolved by the later approved correction.

Today inside section names were consistent with the previous approved rule;
outside placement is a newly approved change, not a retroactive bug finding.
The earlier six-tool matrix passed 3/3 while missing these role-specific gaps.
See [coverage, measurements and limits](docs/USER_JOURNEY_TESTING.md#uiux-consistency-audit-and-today-outside-headings--2026-12-19).

## Week menu glass did not blur Week content — 2026-12-14

Confirmed visually: the nested menu's computed 12px backdrop filter affected background pixels but left Week text/dividers sharp within its ancestor swipe compositor. A temporary native-popover diagnostic visibly blurred that content. Developer-approved correction uses the browser top layer with the same shared material and anchored positioning. Final compiled five-width popup/dismissal/navigation checks and three tool matrices pass (8/8). A 390px blur-on/off comparison and screenshot verify rendered blur; no filter-strength or data change. Smaller 16px labels, white This week and 180px width are implemented. Physical-phone/owner review remains. See the dated USER_JOURNEY_TESTING entry.

## Today inline save/recovery bugs — 2026-12-14

Developer-approved four-bug correction implemented locally. Read-only synthetic normal-motion Strict Mode audit reproduced task and habit edits applied in state while the editor stayed disabled on Saving; repeated task attempts showed the intermittent nature. A replay-generated updatedAt was part of the acknowledgement match. Today now prepares one revision timestamp and registers its local acknowledgement outside the updater. Local failure still rejects and rolls back only that matched item revision; no timeout or early-success bypass.

The same audit confirmed unchanged Save changes updatedAt, cleanup failure falsely reports failure after the item was accepted, and Escape returns focus to BODY. Corrections skip unchanged revisions/queueing, separate successful item writes from recovery cleanup (including reopening already-applied drafts), and return focus to the tapped action/cue. Focused compiled regression and shared-tool verification results are recorded in docs/USER_JOURNEY_TESTING.md. Physical phone/native keyboard and live account/sync checks remain separate.

## Filled Log Close-X growth glitch — 2026-12-13

Reproduced normal-motion close while a filled field was growing: sampled panel height increased from 345.19px to 456.95px during departure. Shared panel now freezes current height/cancels growth, blocks new resize work while departing and avoids restarting on callback changes. Focused source regression passes stable departure and reopened draft retention. Final compiled geometry/Routine checks are in the dated journey evidence; phone keyboard acceptance remains open.

## Log stays on Saving after accepted write — 2026-12-13

Reproduced under synthetic normal-motion React Strict Mode: Log activity appears but disabled capture dialog remains, blocking subsequent input. Day-object identity in saveHomeChange’s acknowledgement can refer to a replayed updater result rather than committed state. Log now matches the written slot using logBlockSignature. Rejections roll back only that slot. Source verification passes first/occupied-hour save, error/retry and one-record reload; final compiled results are in [journey evidence](docs/USER_JOURNEY_TESTING.md#ink-popup-alignment-and-log-saving-freeze--2026-12-13). Developer’s original account still needs confirmation. No timeout or early success bypasses persistence.

## Quick field fill/growth and disappearing Log action — 2026-12-13

Approved correction places Add activity below time rows so an occupied current hour cannot remove it; subsequent text appends a moment and preserves activity. Quick fields use scoped Charcoal fills despite the global transparent textarea rule. Overview capture was missing the growth timing tokens needed by its existing shared measured animation; scoped 600ms/easing tokens restore it. The focused source browser check observes the animation, fills, persistent Add action and moment preservation. Final compiled results and phone limits are in [journey evidence](docs/USER_JOURNEY_TESTING.md#charcoal-capture-growth-and-log-picker--2026-12-13).

## Today Note preview fades to blank — 2026-12-13

Developer reported Notes appearing briefly then fading away after tapping Today’s preview. Direct entry previously invoked a mount-effect collection flip; development effect replay can cancel its timers while the initial-open guard prevents retry. The approved local correction selects the initial editor with the shared reset operation. Synthetic normal-motion Strict Mode journeys verify opening, full opacity, editing, save via Back and reopening at 320/390/1024px. The original account’s pre-fix failure was not captured; developer confirmation remains open. Existing collection transitions and writing evidence are preserved. See [journey evidence](docs/USER_JOURNEY_TESTING.md#today-header-type-and-direct-note-entry--2026-12-13).

## Birthday wheel spacing and selected-year clipping - 2026-12-12

Reproduced selected 2026 at 47.281px inside a 45.328px birthday column. The local
fix uses a birthday-specific centered group with equal columns/gaps and tabular
numerals. Compiled checks passed at 320/360/390/416/1024px: all columns are 64px,
center gaps are 76px and selected four-digit years retain side clearance.
Leap-day validation, saved return, build/TypeScript and lint passed. The updated
localhost snapshot was checked; physical-phone appearance remains open.
[Evidence](docs/USER_JOURNEY_TESTING.md#balanced-birthday-wheels-and-selected-year-clipping---2026-12-12).

## Phone/laptop manual review reports - 2026-12-12

The developer reports all manual checklist tests passed at
`https://the-circle-os-ashen.vercel.app/os/home` using one phone and a laptop.
The exact build, device models, browsers and installed-app modes are unrecorded.
Two-physical-phone acceptance and separate release gates remain open.

- **Offline Note flicker:** The Note Page flickers repeatedly on offline reload.
  A related provider display fault was reproduced and fixed locally: a delayed
  same-account refresh exposed empty history and view despite a saved snapshot.
  The provider now retains that display under exact-input/scope guards while
  keeping refreshing status and action guards. Full phone offline-reload flicker
  remains open; cached navigation and cold-start transitions are not certified.
  Follow-up local production-route tests cover real service-worker offline cold
  startup and reload at 360px/390px, monitoring the saved Note for five seconds
  after first visibility and checking exact reopened text. This is bounded
  desktop Chromium evidence; the physical-phone report remains open.
- **Sync delay:** The developer sees delay in every sync. No per-domain timings
  or connectivity conditions are recorded. Measure local save, acknowledgement,
  polling and remote render before proposing a transport change.
  Read-only source inspection found 4-second Chapter/Log/shared-record polls,
  and writing's 750ms debounce plus 30-second background polling. These are
  possible contributors, not measured explanations for the reported delay.
  One local synthetic PostgreSQL/transport run measured 167ms local acceptance,
  2,271ms acknowledgement and 917ms fresh-session recovery. These include test
  polling overhead and are not live-phone latency measurements. No sync timer
  or transport behavior was changed.
  An already-open receiver follow-up measured 32ms local save, 858ms account
  acknowledgement, 29,848ms to the next inventory response and 30,279ms to
  visible recovery. The unchanged 30-second writing poll therefore explains
  the dominant wait in this local synthetic case; it does not explain every
  live-domain report. [Evidence](docs/USER_JOURNEY_TESTING.md#offline-note-startup-and-already-open-sync-timing---2026-12-12).
- **Imprint wait:** About 100 seconds from creation to Home. First visible
  artwork and exact start boundary are unrecorded. Presentation/generation
  redesign is a planning item, not a completed performance fix.
- **Vision/Athena blur:** Developer reports less/no blur than other App Boxes.
  Shared blur declarations already exist in committed code. Confirm the live
  device/build, backdrop and preferences; do not claim a missing gate or fix
  solely from the stylesheet.
  Local compiled-CSS checks open both details with the shared material; the
  Reflect pixel-stripe check measured contrast 28 blurred versus 236 sharp.
  This does not reproduce or close the live-phone report.
  Later local comparison reproduced a rendered mismatch: opened Vision retained
  the route arrival compositor, yielding stripe contrast 239 versus Learning's
  29 despite matching blur declarations. The local fix releases that compositor
  for opened Reflect sessions as well as overview panels. Learning now uses the
  same compact App Box; it had only one blur filter originally. Final compiled
  checks matched Learning/Vision contrast within two levels at three widths,
  with a sharp control of at least 238. Physical-phone appearance remains open.
  [Correction evidence](docs/USER_JOURNEY_TESTING.md#experience-decision-and-reflect-learning-glass---2026-12-12).

[Manual results](docs/MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12).

## Published Chapter restarts or stops on its result page — 2026-11-23

Fixed and verified locally. Fresh catalog readers were using temporary preview
state. A signed-in reader now saves after Begin and after each submitted step.
The result-page left swipe saves the finish before returning to Explore.
Device-save retry, exact-edition resume and Home reload passed in Chromium.
The developer later reported checking published Chapters. The build, device,
browser and steps were not recorded.
[Journey evidence](docs/USER_JOURNEY_TESTING.md#published-chapter-first-start-and-finish--2026-11-23).

## Local synthetic backup and restore — 2026-11-15

Approved rehearsal complete: two exact database/media restores and two complete
360/390px browser selections pass. Missing/corrupt backup rejection, pre-commit
connection-termination rollback, owner isolation and stable retry pass. Final
build/TypeScript, lint and existing focused suite 69/69 pass; cleanup confirmed.

**Open safety failure:** an older snapshot restores a later-deleted entry/account
and loses a newer accepted edit. Independent deletion suppression remains
unimplemented. Local timings do not certify production recovery or 30-day expiry.
No product-code, migration-file, hosted-resource or live-sync change; original backup untouched.
[Evidence](docs/USER_JOURNEY_TESTING.md#local-synthetic-backup-and-restore--2026-11-15)
and [procedure](docs/BACKUP_RESTORE_RUNBOOK.md).

Next: review independent deletion/account-revocation evidence and current/off-site
backup coverage before proposing the operating implementation.

Hosted recovery follow-up — 2026-11-15: final clearing-inclusive hosted
journeys pass twice at 360/390px with fresh A/B accounts per width. Corrected a
History-row click during a guarded Page transition; test-only Send diagnostics
remain. Earlier intermittent Send failure did not recur and is not marked fixed.
Build/TypeScript, focused lint and 58/58 model/transport tests pass. All temporary
accounts removed; scoped SQL confirms zero writing rows. No runtime/deployment
change; sync stays off, phones deferred. Next review backup/restore separately.
See [evidence](docs/USER_JOURNEY_TESTING.md#hosted-recovery-diagnostics-and-repeat-acceptance--2026-11-15).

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
acceptance remain open. See [evidence](docs/USER_JOURNEY_TESTING.md#hosted-production-writing-recovery--2026-11-14).

Storage-loss qualification — 2026-11-14: approved synthetic desktop checks now
cover partial and full local-data removal. Production recovery 24/24, store 22/22,
provider 16/16 and controller/proof 12/12 pass; build/TypeScript and lint pass.
Automatic writing sync stays off.
Full origin loss has no unbacked-writing recovery source. Phone/OS eviction,
hosted restore, retention and remote stale-copy suppression remain open.
Next review backup/restore separately. Earlier gap lists are qualified only by
this bounded evidence. See [results and limits](docs/USER_JOURNEY_TESTING.md#storage-loss-and-recovery--2026-11-14).

## Offline entry after browser crash — 2026-11-14

**Locally fixed and verified:** approved durable proof/closed-state store now
passes the entire 360/390px crash journeys. Exact writing/drafts, offline edits,
clearing, empty composer, completed logout/crash and account-return checks pass.
Final recovery 18/18; controller/proof 12/12; build/TypeScript/lint pass. Historical
reproduction below is superseded for synthetic desktop Chromium only. New actual
phone/hosted acceptance, eviction and backup/restore remain open. Sync stays off.
See [final evidence](docs/USER_JOURNEY_TESTING.md#durable-offline-entry-and-crash-recovery--2026-11-14).

Reproduced in isolated production routes with synthetic Auth at 360/390px.
Save a Note, retain an unfinished Deep Thought, confirm local storage, crash the
test browser main process, then relaunch the same profile offline. Service-worker
navigation succeeds, but Welcome back appears instead of restored writing tools.
Expected: verified local account entry restores saved writing and its unfinished
answer. Final recovery selection 15/17; both crash cases fail, existing checks
pass. Approved investigation confirms exact saved entries/revisions and drafts
survive; the offline proof is present before crashing and absent after reopening.
Closed/password-flow markers remain absent. Launching offline from creation still
fails, with one blank startup tab; the startup-gap hypothesis does not explain
this run. Exact proof-loss mechanism remains unestablished. Later crash scenarios
are unreached. No product fix made; next review durable proof and safe logout
invalidation. Phone testing deferred; sync off. See
[evidence](docs/USER_JOURNEY_TESTING.md#forced-browser-crash-writing-recovery--2026-11-14).

## Unused template Effort showing “evening” — 2026-11-14

Developer report: Effort shows “evening” when intended to be unused. Exact original-draft cause remains untraced. Blank fixed Effort does not reproduce the display in model/browser checks; an existing Effort answer link can produce it and previously had no direct remove action. Approved local follow-up adds Remove effort to clear its whole setting/link, trims blank output, and verifies remove/save/reload, blank re-add and clearing typed wording. Final model/publication 10/10 and production-CSS template 5/5 pass. Developer review of the original draft remains necessary before declaring that specific report resolved. No authored draft was silently changed.

## Template review follow-up — 2026-11-13

Locally addressed: numeric answers inherited a mobile-wide 16px !important rule; new glass numeric role is 18px/400. Native time UI is replaced for glass questions by a Circle picker with unsaved 6:00 AM hint. Admin routes formerly collapsed network/timeouts into 403 and the client unmounted editors; typed 401/403/503 handling and recovery are now distinct. Historic individual network incidents were not traced, so no claim is made about the developer's connection. Menu checks formerly started on every open; eager account-scoped lookup is reused. Image previews previously signed the entire library per instance; stable-ID targeted reads are shared. Generated preview text and obsolete Habit/Week entry dependencies are retired with old data preserved. See dated journey evidence for checks; physical-device acceptance remains open. Earlier unrelated verification gaps below remain open.


Updated: 2026-11-11, Asia/Bangkok. This is the current triage index.
Detailed reproductions, attempts and old conclusions remain in the
[bug archive](docs/archive/2026-11-11-doc-cleanup/bugs.md) and
[journey record](docs/USER_JOURNEY_TESTING.md). No application checks ran during
documentation cleanup; statuses below carry their dated evidence forward.

A report, non-reproduction, local fix and device acceptance are different states.
Replacing a planned flow does not mark its current runtime defects fixed.

## Current gaps

Natural-expiry qualification — 2026-11-14: a real one-hour offline wait,
unchanged expired signed token, service-worker tab reopening and real renewal
pass at 390px with exact saved writing/drafts preserved. Both temporary accounts
were removed and absence confirmed. This closes the bounded natural-expiry gap
in earlier entries, not wider device/session certification. Phone acceptance is
deferred by the developer. See
[evidence](docs/USER_JOURNEY_TESTING.md#natural-session-expiry-and-writing-recovery--2026-11-14).

Hosted-session qualification — 2026-11-14: actual production-route early renewal,
revocation/rejected-refresh lock, offline return and exact writing restoration now
pass at 360/390px using two temporary hosted accounts (cleanup confirmed). This
qualifies the broader Auth/hosted-writing gaps below only for those cases.
Natural JWT expiry, phone acceptance and operating recovery remain open. See
[evidence](docs/USER_JOURNEY_TESTING.md#hosted-account-session-recovery--2026-11-14).

| Area | Status and next check |
| --- | --- |
| Auth menu typography fixture | Full 2026-11-14 Auth selection passes 15/17. Two unchanged tests expect Edit alias font weight 650, while the current design renders 700. HEAD contains the same old assertion. These remain separate from the passing 15-case authentication/recovery runner; no assertion was removed or product defect inferred. |
| Changed-image retry classification | Hosted acceptance confirmed replacement bytes are rejected and original bytes retained, but current Admin media route reports 503 rather than a client/conflict error. Kept as a classification gap; no unrelated route fix made. |
| Protocol source-test marker | Expanded 2026-11-14 selection passes 135/136. The unchanged Footer source assertion in tests/protocol-home.test.mjs searches for the absent exact comment `/** The block`, producing an empty slice. Reconstructed pre-task Protocol source also fails. This remains a stale fixture gap; adopted Protocol runtime checks pass. No runtime defect is inferred or test removed. |
| Phone writing/caret | Developer reports fixed on 2026-11-14. Device/browser and detailed steps were not supplied; this closes the reported symptom without claiming a new measured phone test. |
| Runtime notices | ResizeObserver notices remain in recent test records. Do not infer resolution from passing journeys. |
| Tool lived acceptance | The developer reviewed Protocol and reported it working. Device and browser details remain unrecorded. [Journey evidence](docs/USER_JOURNEY_TESTING.md#protocol-seals-on-home-imprint--2026-11-22). |
| Hosted writing | Migrations and synthetic hosted/test-store checks passed. Actual store restart passes three local cases (37/37 combined checks). Real production-route service-worker offline startup, two restarts, Note/Deep Thoughts editing, logout and account separation also pass at 360/390 (15/15 Auth/recovery selection, 2026-11-14). Activation off; real-device restart/eviction, hosted session expiry/revocation, real lock contention and backup/deletion remain open. |
| Auth/device | Mail setup, session renewal/revocation, lost-device/manual lost-email recovery, regional/other-browser coverage remain incomplete. |
| Reflect regression | Older fixture-reference/first-swipe failures remain dated unresolved evidence, alongside earlier passing fixtures and later developer reports. Diagnose current code/fixture before a blanket closure or new release claim. |
| Chapter account chrome | Developer requested menu hiding during Chapters. Safe account/exit behavior needs review; saving the report did not approve a chrome change. |
| Beta | Published Chapter and Log sync have bounded pilot evidence. Production activation, broader sync, operational deletion/recovery, installation/update and physical-phone acceptance remain open under Roadmap. |

## Latest locally verified fixes

| Change | Evidence and scope |
| --- | --- |
| Birthday years clipped | Local Chromium at 360px and 390px checked four-digit years at both ends of the wheel, validation and saved birthday return. Hosted and physical-phone verification are open. [Evidence](docs/USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30). |
| Week Add step hidden after adding a goal | New goals expand their steps once created. Local Chromium at 360px, 390px and 416px checked Add step for eligible dates. A separate case covered Sunday rollover and selecting the first day of the planned week. [Evidence](docs/USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30). |
| Log current-hour alignment | Local Chromium verified a shared activity start across hours, 8px row padding and 44px targets. Log and Week Back returned focus and scroll to Today. [Evidence](docs/USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30). |
| Outdated button source checks | Developer-approved removal of nine obsolete test blocks/comments, 2026-11-14. Remaining checks 14/14, syntax and focused lint pass. No tests added or runtime bug fixed; prior browser evidence remains historical. See [record](docs/USER_JOURNEY_TESTING.md#retire-outdated-button-source-checks--2026-11-14). |
| Week setup test date | Fixed synthetic declaration timestamps match the September fixture and preserve separate Character versions. Approved test-only correction, 2026-11-14: prior model selection now 24/24, related declaration checks 21/21 and focused lint pass. No runtime date bug or app change. See [evidence](docs/USER_JOURNEY_TESTING.md#week-setup-test-timestamps--2026-11-14). |
| Habit source test gap | Two obsolete setup/identity source assertions replaced by saved-answer/projection model coverage and visible restoration/motion browser coverage, 2026-11-14. Focused model selection 42/42; final affected production-CSS browser selection 3/3. The motion fixture now measures copy independently of Schedule. No product defect or broad-suite certification is inferred. See [cleanup evidence](docs/USER_JOURNEY_TESTING.md#routine-presentation-cleanup--2026-11-14). |
| Protocol checkbox-only action | Passive words, immediate ✓/press, synchronized Orange liquid text/face, no strike; reload, keyboard undo and reduced motion. Six production cases plus final recheck, 2026-11-11. Both previously open checked/press defects are resolved locally. |
| Checkbox edge seams | All 24 fractional-offset/device-scale endpoint comparisons match hidden/unclipped references, 2026-11-11. |
| Shared tool consistency | 24px anchors, typography and common engines; obsolete Week completion waits removed. 41 distinct compiled-CSS cases across runs/rechecks plus focused checks, 2026-11-11. |
| Week refinements | Current day-filtered shared tasks, corrected action columns/header, folded record/history and archive behavior have bounded local evidence, 2026-11-10/11. Earlier weight/gap/delay trials are superseded. |
| Routine motion/glass | Measured resize and production glass refinements verified locally, 2026-11-09. Separate notices and device acceptance remain open. |
| Account alias/direct entry | Scoped alias greeting/menu and direct entry after completed Day One locally verified, 2026-11-06. No claim that the original midweek trigger was reproduced as a date bug. |
| Protocol history | Read-only past terms and prospective wording locally verified. Work plan records later developer phone review; it does not certify real sync or unrelated defects. |
| Quest setup/history | Shared setup evidence, View/Hide steps, saved-answer readers and stale-pin handling locally verified, 2026-11-05. |

See [latest Protocol checks](docs/USER_JOURNEY_TESTING.md#protocol-checkbox-only-action-and-liquid-words---2026-11-11),
[seam checks](docs/USER_JOURNEY_TESTING.md#checkbox-edge-seam-and-protocol-audit---2026-11-11)
and [shared-tool checks](docs/USER_JOURNEY_TESTING.md#shared-tool-consistency-and-stale-code-cleanup---2026-11-11).
Other exact commands/limits remain in dated journey entries; counts overlap.

## Original numbered reports

Keep these IDs for existing references. These are scoped historical statuses,
not freshly reproduced results against every current mode.

| ID | Report | Status carried forward |
| --- | --- | --- |
| 1–3 | Initial Today flash, Begin flash and onboarding skip | Historical reports/non-reproductions; current paths need risk-based checks until replacement. New onboarding is planned, not a runtime fix. |
| 4 | ResizeObserver overlay | Still observed as notices in later work; unresolved. |
| 5 | Today/Reflect overlap | Historical presentation report; current navigation needs affected-device acceptance. No blanket fix claim. |
| 6 | Placeholder becomes Note text | Account Note fixed/browser-verified 2026-11-02. Legacy editor reproduced it then; no personal-writing migration or all-mode fix claim. |
| 7 | Admin password prompt clipping | Historical report; current affected-browser verification needed. |
| 8 | Thoughts turns back to Note | Legacy idle rotation was policy, not automatically a bug. Opened full-page writing now stays selected; actual focus/draft guards still require affected-path checks. |
| 9 | Habit returns to first Page while idle | Older concern/developer use report; recheck if reproduced. Current policy keeps Routine selected. |
| 10 | First Habit Continue needs two taps | Not reproduced on two specific 2026-10-30 paths; not proof about every Continue. |
| 11 | Habit swipe direction/forward failure | Forward failure not reproduced 2026-10-30; right-swipe-back retained by explicit decision. |
| 12 | Habit outcomes ignore answers | Fixed/verified 2026-10-30, including recovery, missing rows, later-edit protection and repeat reloads. Preserve regression coverage. |
| 13 | Inconsistent Habit/task controls/title | Earlier size fix and later shared-control/type work have bounded local evidence; old concern does not prove all current/device paths accepted. |
| 14 | Nonfunctional Protocol name-field arrow | Not closed by later term-scrollbar changes; original affected control needs confirmation. |
| 15 | Protocol term separation | Later presentation/prospective-wording work delivered for bounded scopes; old grouping report is not a new failure or blanket device closure. |
| 16 | Past phase easy to alter/unclear | Accidental past tick changes fixed locally; later removed correction UI keeps history read only. Historical receipts preserved; presentation/device limits remain. |
| 17 | Repeating Log setup | Fixed/verified 2026-10-30, outcome recording and reload checked. Keep regression coverage. |
| 18 | Time picker gaps/overflow | Historical report; current picker and replacement onboarding need reviewed small-screen/keyboard acceptance. |
| 19 | Continue often needs two taps | Broader report not certified by the two passing paths for bug 10. Reproduce affected current paths if reported again. |

## Archived mobile findings

The original [mobile report](docs/archive/2026-11-11-doc-cleanup/MOBILE_TEST_FINDINGS.md)
also recorded empty Habit cue placeholders and manually completable Week goals.
The current record/display contract omits empty fields. Manual goal completion
is the later approved behavior; linked unfinished tasks/history are preserved.
These directions do not manufacture a device test of the old reports.

Use [WORK_PLAN.md](docs/WORK_PLAN.md) for triage order and
[Roadmap](docs/ROADMAP.md#release-gates) for release requirements.
