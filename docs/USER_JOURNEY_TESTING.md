# Circle OS user-journey test record

## Home Protocol stack — 2026-12-28

Approved scope: reuse HomeStack between Tasks & Week steps and Goals; saved
phase heading with Monk Mode fallback, mixed dated terms (required first),
faded N/N and shared Check/Undo. No naming/schema migration or deployment.

Commands used installed Node
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`
(the default shim is unavailable). Browser runs set CIRCLE_PRODUCTION_CSS=1
and PLAYWRIGHT_BROWSERS_PATH to the user's installed ms-playwright cache.

- `node node_modules/next/dist/bin/next build --webpack`: passed compile
  (17.6s), application TypeScript (17.9s) and 35 routes.
- `node node_modules/eslint/bin/eslint.js app/os/home/home-actions.tsx tests/writing.browser.mjs`:
  passed with no diagnostics, including after fixture changes.
- `node --test --test-name-pattern='^Home Protocol shared terms|^Home stacks and Quick Add at 390' tests/writing.browser.mjs`:
  3/3 passed, 26.34s. Original Home/Quick Add regression passes.
- Expanded failure/retry and cross-screen checks: final
  `node --test --test-name-pattern='^Home Protocol shared terms at 390' tests/writing.browser.mjs`
  passes, 54.02s total / 18.74s case. The expanded 320 case passed separately
  in 2.86s. Two earlier 390 attempts exposed fixture races: retry/Undo checks
  needed to wait for enabled controls and acknowledgement before continuing.
  Corrected those waits; no runtime workaround was added. Synthetic storage
  failures intentionally emitted local-save console errors.

Measured/asserted with compiled CSS at 390/320: main wording 18px, marker
16px and rgba(241,239,232,.55), left inset 24px, wrapping without horizontal
overflow; shared checkbox helper checks 24px face, 7px corners and >=44px
targets. Mixed input order renders required first. Check remains on its card,
persists after reload, and Undo changes the same dated completion. Optional
cards have no marker. Custom heading appears; sealed optional checkbox is
disabled; initial missing-phase Home contains no category. At 390, failed
save shows top Protocol Feedback; restored storage + Try again saves the check;
Today reads it and Undo there updates Home. Existing shared engines own
browsing; no motion/gesture engine was modified. Screenshot visually inspected:
outputs/home-protocol-390.png; companion capture at 320.

Functional and bounded design evidence only: physical phone/Safari, hosted
transport/conflicts, full-tool interaction and 06:00 rollover were not freshly
tested. No new optimization was justified. Pre-existing changes are preserved.

## Protocol 22px subheading follow-up — checks waived, 2026-12-28

Developer approved adding Design's 22px/700 subheading role and applying it to
the two Protocol setup/editing group headings, retaining the 28px phase title
and 18px tasks. Test expectations were updated for the new approved sizes.
The developer explicitly requested no verification or checks. None were run;
this final size change is unverified. Earlier passing measurements below refer
to the earlier 28px group-heading state, not this follow-up.

## Protocol setup and active editing consolidation — 2026-12-28

Approved scope: duration below the editable phase title; always-visible term
groups with 28px/700 headings and 18px/700 entries; 24px heading-to-first-row and
content-to-action gaps. Setup/editing alone are content-sized. One Edit replaces
Phases and the duplicate Edit. The active editor reuses ProtocolSetup with a
locked duration, protected template terms and Done/End. Global History hosts
the existing explicit older-phase account-save action. All Protocol tool errors
use shared Feedback; Design/AGENTS record the global rule and defer its app-wide
audit. No global frame, provider, schema or deployment configuration changed.

Source findings: the previous renderer retained every cleared row in its draft
array, rendering multiple placeholders. It now prunes cleared entries on blur
and recovery, retaining one trailing empty entry per group. The save transform
archives empty draft records and restores refilled draft slots before starting.
This prevents meaningful words remaining attached to an archived draft slot.
The user's original personal queue was not inspected; its precise original
Start rejection is not claimed as diagnosed. The exact reported sequence now
passes synthetic local and account-sync-review-gate journeys. Start/Done accept
complete fields through existing model actions and durable acknowledgement.
Local saves serialize through the existing queue so rapid writes cannot replace
one another's pending acknowledgement. Form retry uses current fields; other
Protocol failures use provider Feedback. Active wording retains dated versions.

Verification: final Next webpack build passes compile/application TypeScript and
35 routes. Scoped lint has zero errors and the existing shell unused `_` warning.
Six compiled-CSS cases pass: setup/recovery/error retry at 390/320px, three-row
clear/refill/Start and shared editor at both widths, adopted fixed-template terms,
and normal Routine/Protocol travel. After the final local queue correction, all
four persistence/editor cases pass again. Two source-CSS cases also passed with
the account-sync review gate enabled; this is local synthetic evidence, not a
hosted account exchange. One compiled attempt was started while build files
were regenerating and failed before test startup; its post-build rerun passes.

Measured at both widths: 28px title/placeholder and group headings; 18px term
input; 24px left anchor, Back-to-title, duration-to-group, heading-to-first-task
and last-content-to-footer gaps. Empty setup measures 639.1875px from actual
content rather than a floor; adding three terms grows it by over 70px. A first
compiled check caught doubled header spacing from an ancestor padding rule;
the scoped override and final assertions correct it. Horizontal durations keep
one row, hidden scrollbar and >=44px targets. Tests cover exactly three terms
cleared to one placeholder, refill and Start, Done/name edits, today's original
words versus tomorrow's new agreement, Back/reload draft recovery, blank-term
exclusion and failed local writes. Injected IndexedDB/state-localStorage failure
keeps fields and shows a retryable alert in `.os-feedback-bar`; no form alert
is required. The synthetic failure intentionally logs local-state-save errors.
One previously observed ResizeObserver notification recurred in the six-case
run, without assertion failures; its cause remains separately untriaged.

Inspected outputs/protocol-setup-390.png and protocol-content-sized captures.
The error screenshot shows the top notice and the content-sized form. Physical
phone/Safari/keyboard, real hosted conflict/transport, eligible older-phase offer
interaction and comprehensive 06:00/seal journeys remain unverified. The older-
phase action is moved by source reuse and compile checks, not a fresh migration
acceptance. Existing history/evidence remains. No commit, push or deployment.

## Routine timed-task visibility — 2026-12-28

Developer approved active-window-only timed tasks in both Routine views, hiding
them after the end. Root cause: the opened inventory converted every managed
task scheduled on the date into an ordinary daily task; it never checked the
clock. The preview's separate filter excluded all timed tasks, including active
ones. routineDayItems now owns a shared read-only projection. It reuses
timetableWindow, preserving inclusive start/exclusive end, next distinct timed
task start or 06:00 for optional ends, overlap and explicit overnight ranges.
Habits and untimed tasks retain their original projection; noncurrent date
browsing does not borrow today's active timed tasks. No CSS or layout changed.

TodayExperience and TodayDashboard subscribe to the existing useRoutineClock
minute/focus/visibility engine. RoutineOverview receives the same occurrence
rows used by the shell's inventory, preserving original overnight plannedDay
for display, editor read-only protection and check/Undo. The preview also uses
the existing setOccurrenceCompletion action with that date, catches save errors
in its existing alert slot, and keeps ordinary overdue task editing available.
Outside-window rows disappear without writing or deleting any task/evidence.

Checks: 18 direct day-model/completion tests pass, including before/exact start/
exact end, overlaps, optional ends, timed-habit separation, midnight, 06:00,
original overnight day, retained completion snapshots, unchanged ordinary tasks
and historical/future browsing. Application TypeScript passes; scoped ESLint
has zero errors and the existing shell unused-variable warning. Two focused
390px browser journeys pass with existing compiled production CSS: the first
checks automatic start/end changes while full Routine stays open, matching
preview visibility, focus refresh, active check, disappearance from Done after
end, retained evidence and Timetable completion after reload. The second checks
05:00–07:00 overnight visibility at 06:30 in both views, preview completion on
the original date, full-page Undo and hiding at 07:00. Final review caught an
overbroad editing-date condition; the corrected condition applies only to
managed occurrences, and the first journey additionally checks that an ordinary
overdue task remains editable. That corrected boundary journey passes again.

The isolated fixtures use synthetic state and no external backend/model traffic;
they do not change the normal localhost review session. CSS inputs are unchanged
by this slice, so its production CSS snapshot is reused rather than rebuilding
for a filtering-only change. Physical phone/background scheduling, Safari,
normal-motion exit while editing, actual hosted/device sync and failed-write
UI are not newly verified here. No performance optimization was justified and
no commit, push, migration or deployment was performed. Other local usability
and Protocol work remains preserved.

## Protocol setup design correction — 2026-12-28

Approved correction moves the optional phase name to the first content line,
with only Monk Mode as placeholder and an accessible Protocol name. The title
uses the 28px/700 heading role; term fields/labels use 18px/700. Negotiable has
an explicit left-side 16px Bone chevron, 8px label gap and right/down states;
native markers are hidden. PageLayout remains the single inset owner. Group
labels no longer inherit record-label margins. AGENTS adds explicit rules for
semantic field/placeholder roles and shared disclosure markers.

Root cause: the earlier implementation used blanket form typography and a
native summary marker rather than completing the semantic-role/reference map.
It also remained unverified. Fresh measurement found the mobile-wide input/
textarea/select rule at os-app.css reduced the title to 16px with !important.
The approved correction uses scoped role overrides, without changing global
tokens or other screens. The header includes its own padding; measure from
the Back control edge, not the padded header container. The adopted-template
test also needed tool-scoped selectors because Today contains the same title.

The earlier browser loading block is resolved for these tests by granting the
test process explicit local loopback access. Sandboxed HTTP requests timed out;
the loopback-enabled probe returned 200 and browser journeys reached the app.
Direct Vite OXC shell transformation passes. No server/account settings changed.

Final Next webpack build passes compilation, application TypeScript and all
35 routes; scoped ProtocolSetup lint passes. Two source-CSS journeys pass.
Final compiled-CSS recheck passes all three selected Protocol cases (21548ms):
direct setup at 390/320px and adopted-template fixed-term protection. The
normal-motion Routine/Protocol case passed in the preceding compiled run
(8247ms) and was not repeated after test-only fixes. Editable Protocol CSS is
suppressed in compiled mode so those role checks use actual build output.

Measurements at both widths: title and placeholder 28px/700, term input 18px,
24px left content anchor, 24px Back-control-to-title and title-to-first-group
gaps. Native marker is absent; chevron is 16px with 8px gap and the expected
right/down transform. Duration controls are one overflowing horizontal row,
with no visible scrollbar, no wrapping and targets at least 44px. Journeys
also pass stable typing focus, trailing empty fields, retained name/duration/
terms through Back/reload, full combined Start, storage-failure retention/retry,
and blank-term exclusion. The synthetic failure intentionally logs two local
state-save errors. Template check/Undo, read-only fixed terms and reload pass.

Inspected outputs/protocol-setup-390.png; final screenshots are also available
at outputs/protocol-setup-320.png (ignored local artifacts). Functional and
rendered local correction checks pass; physical phone/Safari, actual keyboard,
hosted transport and the remaining Slice 5 shared-account/06:00/seal coverage
are separate. Earlier blocked attempts below remain historical evidence.
No commit, push or deployment was made.

## Usability Slice 5 manual Protocol setup — verification blocked

Developer approved the reviewed Slice 5 and explicitly required horizontal
duration scrolling with no wrapping or visible scrollbar. Local implementation
adds ProtocolSetup inside the existing PageLayout, with consecutive stable-ID
writing fields, optional Negotiable disclosure/name and one Start. It retains
the account-local authored draft, including a device recovery copy; Back keeps
it. Setup stays mounted while Start awaits local acknowledgement. Non-pilot
starts use the existing local acknowledgement/rollback map. Running phases and
template previews retain their separate rendering and record owners.

Static evidence: the Next production build passes compilation, application
TypeScript and all 35 routes. Scoped ESLint for protocol-page.tsx and
protocol-setup.tsx passes after correcting ref reads during rendering. Earlier
typing failures in the draft record boundary were fixed. One initial build
attempt reported an existing build lock; the subsequent build completed.

Browser evidence is NOT acceptance: the pre-implementation baseline timed out;
the new 390px journey timed out repeatedly loading the synthetic Vite fixture
at http://127.0.0.1:5173/os/today before setup assertions. Detailed TAP reports
show page.goto exceeding 60000ms (one final attempt took 95046ms). An earlier
interrupted attempt also reported a Vite/oxc transform error near the shell's
closing markup; Next subsequently compiled that shell. The fixture cause is
unresolved. Hanging teardown was interrupted; these runs are failures, not
passing or skipped checks. No live personal account or hosted data was used.

Added focused 390/320px journeys cover direct empty setup, retained typing focus,
trailing blank fields, horizontal/no-scrollbar/no-wrap duration geometry, 44px
duration targets, role/inset measurements, Back/reload recovery and combined
Start. The 390px case injects both IndexedDB/localStorage state-write failure
and retry. None of their UI assertions has fresh passing evidence yet.

Next action: restore the fixture, rebuild final production CSS as necessary,
run both new cases, inspect their screenshots and computed styles, then cover
Negotiable/clearing, duplicate Start, shared-account queue behavior, protected
template preview/adoption and running-phase/06:00/seal regressions. Compare
Routine/Protocol travel with normal motion. Physical phone/Safari and real
keyboard/transport acceptance remain separate. Slice 5 remains unverified;
no commit, deployment or completion claim is made.

## Local review mode and restored date labels — 2026-12-28

Developer reported that localhost still displayed Test mode/New test session
and that Today's date labels had turned Orange without approval. The existing
Next development launcher used test authentication despite `.env.local` owning
normal Supabase authentication. Replaced only that identified app launcher and
its child with a hidden normal-account launcher at http://127.0.0.1:3000.
Process-local Timetable/shared-task review gates remain enabled; authentication
is Supabase. No browser storage, account, local records or cloud data were
cleared. A fresh real-app browser context (no fixture initialization or sign-in)
verified the normal email/password Sign in button and zero Test mode/New test
session controls. Screenshot: `outputs/local-normal-sign-in.png`. The first
probe expected a Sign in heading, but the actual heading is Welcome back;
the corrected probe checks the real form. No authentication source was changed.

The shared day-cell extraction lowered selector specificity. Today's broad
button rule could then override the date cells with Orange. Restored the
existing Bone/18px/700 cell rule's context specificity in `app/os/day-cells.css`;
no new visual rule or date layout was introduced. Regression checks assert the
actual Bone value rather than merely comparing two potentially wrong views.
Both selected and unselected labels are checked across Today, Timetable and
Feelings at 390/320px. Arrow Orange and existing selected frame/dot rules remain.

Verification: the full 320px Today/Timetable/Feelings date journey passes with
emitted production CSS. The 390px integration journey exceeded its 90-second
budget under concurrent builds/HMR; it is not recorded as passing. A separate
focused browser measurement using the actual emitted CSS and matching date-cell
ancestor markup passes at both 390/320px: all 21 selected/unselected cells across
the three contexts compute to Bone `rgb(241,239,232)`, 18px/700. This isolates the
changed cascade from account/session and unrelated setup loading. It does not
substitute for the timed-out 390px full journey. Whitespace checks pass.

Full build initially
compiled but stopped at a separate in-progress Protocol setup TypeScript error
(`item` inferred as unknown in `protocol-setup.tsx`). That file was not edited
for this correction. Concurrent build output replacement also interrupted one
CSS snapshot attempt. The final focused checks use emitted Webpack production
CSS copied in route-manifest order to `outputs/date-colour-compiled`, independent
of incomplete prerendered HTML. These checks are isolated from the normal review
server; they do not create a test account in the developer's browser. Physical
phone/Safari and signed-in account acceptance remain separate; no deployment.

## Usability Slice 4 two-box Routine

Approved and implemented locally on 2026-12-28. RoutineOverview consumes the
shell's original filtered inventory. ToolHeading owns headings; each shared
glass group owns its single 24px inset. The transparent session retains Page
travel but has no outer glass, full-page floor, rounded clipping or reflection.
CreationPanel owns editor padding, focus and dismissal. Ordinary records use
editTodayItem with a reviewed source snapshot; setup habits retain SetupHabitSave;
managed occurrences use RoutinePlanEditor/saveRoutinePlan. Remove archives the
source through its existing owner and remains absent for pending revision zero.

Functional evidence: ten focused Chromium cases pass with compiled production
CSS and the local Timetable review gate: two-box/editor journeys at 390/320px,
failed-save/stale-source recovery, managed combined edits/completion/archive,
ordinary task combined date/time/wording, normal-motion paired travel, outside
heading regressions at 390/320px, existing combined Timetable/Week handoff and
Habit/Task preview keyboard coverage. Two additional compiled-CSS cases pass
with Timetable disabled: regular combined editing and failed-save/stale recovery.
Storage failure injects failure in both IndexedDB state and its localStorage
fallback, retains proposed words, then accepts retry after storage is restored.
Managed acknowledgement uses the actual shared sync request adapter with synthetic
inventory; this is not hosted transport evidence. Moving a task to tomorrow saves
its wording/time/date together and removes it from today's filtered inventory.

Design/interaction evidence: group widths are 342px at 390px and 272px at 320px;
each has 24px padding and a 24px heading-to-box gap. Headings measure 28px/700
with no uppercase transform; Action inputs measure 18px/700, Cue 16px, and the
editor content starts 24px inside the panel's 1px rim. Measured Action, editor
Back/Save/Details, resting copy, completion, plus and outer Back targets are at
least 44px in both dimensions. Combined drafts survive closing/reopening and
save action, cue, identity and finite duration. Completed habits show identity
and Undo restores action/cue. A 224-character unbroken task wraps without document
horizontal overflow or a nested vertical scroller. Normal-motion RAF samples
retain the session document top and positive height through both paired directions;
Escape restores plus focus and reopening recovers the creation draft.

The first checks exposed real defects that were corrected: a committed Save
button blocked retry, an ancestor heading rule forced small uppercase titles,
managed cues/identity read stale canonical words, competing-source saves could
appear accepted, and unequal outside heading bands shifted paired travel. Final
screenshot review also caught the old transparent frame's rounded clipping and
reflection. After removing those, a fresh production build passes compile,
application TypeScript and all 35 routes; three affected compiled-CSS cases
(both widths and normal motion) pass. Adding explicit target measurements then
passes both width cases again. That last run emitted one ResizeObserver loop
notification without failed assertions; its cause is untriaged. Scoped ESLint
has zero errors and the existing shell unused `_` warning; standalone application
TypeScript also passes. No measured performance problem justified optimization.

Final local screenshots: `outputs/routine-two-boxes-page-390.png` and
`outputs/routine-two-boxes-page-320.png` (ignored artifacts). These checks cover
selected synthetic desktop Chromium journeys, not every source/template state.
Physical Android keyboard, phone/Safari appearance and touch acceptance, actual
two-device/account transport and release/deployment remain unverified. Existing
completed/linked-source rules were preserved in source; the pending-source
restriction is asserted, but every protected-source permutation was not retested.
Changes remain uncommitted and undeployed.

## Timetable editor and Home consistency — 2026-12-28

Developer approved the concrete cleanup and confirmed that the affected control
is the Today preview plus, and repeating edits mean today and every future
occurrence with earlier dates preserved. Home Now now renders the existing
HomeStack inside the same container as Habits and Tasks. CreationPanel owns
the single inset, focus, dismissal and growth; TimePicker retains the approved
32px Timetable rows. Local Timetable CSS owns plus centring and the 8px timing/
repeat settings group. No shared geometry or HomeStack engine was changed.

Functional evidence: twelve direct Timetable model/completion checks pass,
including whole-series changes across later versions/date overrides, a day
without a scheduled occurrence, a future-created series, preserved earlier
terms and existing move provenance. The SQL sync test accepts this new save
shape and confirms preserved earlier terms and changed today/future terms,
alongside its existing acknowledgement/owner/atomicity assertions. Six focused
compiled-CSS browser cases pass across the final targeted runs: compact editor/
Home parity at 390/320, approved visual polish at 390/320, combined-series draft
recovery/future-date edit/past read-only, and combined wording/time/optional-end/
Week handoff/completion reload/History. Home browsing covers two current tasks
using both the shared position button and keyboard, with durable completion.

Measured design invariants at both phone widths: preview plus target is at
least 44px in each direction; target and glyph centres are within 0.5px of
their containing centre. Sheet visible inset is 24–25px including border;
major form gap remains 24px and the settings group computes to 8px. Compact
wheels remain 216px wide with a 96px viewport and 32px rows. Home Now and Tasks
have equal computed glass background, padding, radius and font family; task
words compute to 18px/700, and shared checkbox targets remain at least 44px.
No redundant time element remains in Home Now. End removal hides its picker
and focuses Add end time. Scope/move controls are absent; earlier-date fields
and Save are disabled. Existing polish cases cover Orange close/arrows,
weekday selection, hidden rail scrollbars, transparent task rows and recovery.
Inspected `outputs/timetable-compact-editor-390.png` and
`outputs/timetable-home-stack-320.png`; screenshots complement measurements.

Production Next Webpack build/application TypeScript pass; after the final
past-date save guard, application TypeScript and scoped ESLint pass again.
CSS inputs were unchanged by that guard. A concurrent local build replaced
`.next` during a rerun; the final cases use the completed build's HTML/CSS
snapshot in `outputs/timetable-review-build` through
`CIRCLE_PRODUCTION_BUILD_PATH`. Test setup failures were obsolete focus and
restored-view expectations and one incorrectly nested heading locator; they
were corrected, not masked with retries. No performance change was justified.

Limits: isolated synthetic accounts/Chromium, not physical phone/Safari or new
hosted verification. Dedicated Home failed-write and overnight interaction
cases were not measured in this slice; direct completion/time tests retain
overnight coverage. No commit, push, deployment or backend migration. Existing
unrelated usability edits remain in the same working tree; the root checkout
also retains its separate, older-than-hosted code baseline.

## Usability Slice 3 single-column Notes

Developer approved the reviewed single-column proposal. The collection renders
its existing sorted rows once in newest-first order, replacing alternating
columns. One CSS grid owns the 4px gap. Card CSS owns 12px padding and 44px
trailing pin clearance. The former Today padding override was overridden by
compiled import order and has been removed. No persistence contract changed.

Next Webpack production build passes compilation, application TypeScript and
35 routes. Scoped writing-pages ESLint passes. Compiled-CSS collection cases
use installed Node v24.22.1, PLAYWRIGHT_BROWSERS_PATH and
CIRCLE_PRODUCTION_CSS=1. The outdated launcher/two-column collection test was
replaced with current-entry 390/320px journeys for this bounded collection scope.
Final result is 2/2 passing in 23.81 seconds. Inspected the 320px screenshot
at outputs/notes-single-column-320.png. Both widths have zero nested vertical
scrollers. The failure fixture holds device writes unavailable until explicit
retry. Reload recovery already reopens Notes from its hash, so the test now
respects that entry state instead of requesting the hidden Today launcher.
Earlier unrelated lifecycle assertions in that obsolete test are not fresh
verification of global History/Trash or other tools.

Measured card widths are 292px at 390 and 222px at 320, aligned at x=49 within
the frame's 24px inset plus border. Cards have 4px gaps, 12px top/left padding,
44px right clearance, 18px title/16px excerpt/12px metadata and 44x44px pin
targets. Existing 2/4/6-line clamps remain, including no excerpt for title-only
notes and Untitled for body-only notes. Empty creation, offline acceptance,
newest-first order, pin/unpin, edit/Back/focus and failed-save retry/reload are
covered by the focused journeys. Device keyboard/Safari and older-record
compatibility remain outside this new evidence.

## Usability Slice 2 outside tool headings

Developer approved shared outside headings for opened tools and named supporting
pages. ToolHeading owns the 28px/700 Bone heading and 24px title gap. The shell
measures the actual frame offset for the focused height budget, replacing the
Timetable-only 58px subtraction. Writing page callbacks provide committed
supporting-page titles. Existing content titles and navigation actions remain.

Next Webpack production build passes application TypeScript and all 35 routes.
Scoped ESLint has zero errors and the existing shell unused-variable warning.
Initial compiled-CSS six-tool matrices pass at 390/320px, with the Notes
normal-motion Body-focus/save/return journey also passing. Measured heading
alignment is 0px from the frame's outer edge, title gap is 24px and inner
padding is 24px. Short Notes/Deep Thoughts/Routine/Protocol frames are 601px
at both widths. Populated legacy Log grows to 1383.59px and Week to 757px.
Timetable's empty frame measures 601px. No horizontal document overflow.

Final gated compiled-CSS run passes 3/3 for both expanded heading matrices
and the existing combined edit/move/Week-handoff/durable-check journey. Earlier
two Timetable polish cases also pass. The default Log matrices plus Notes
normal-motion focus/save case pass 3/3. These are separate bounded selections,
not a full historical-suite run.

Expanded checks cover Notes/Deep Thoughts and Routine/Protocol footer handoffs,
Protocol draft entry, Notes authored title/body and accepted Back save. Header
controls retain 16px/700 metrics and 44px layout targets. An initial gated
matrix used Log instead of Timetable in its menu selector. A later sample caught
the existing arrival scale at 43.824px during animation. The matrix now waits
for finite animations to settle before target measurements. Timetable's two
approved polish journeys pass at 390/320px with updated heading selectors.

Phone/Safari, all populated Protocol lifecycle states, full supporting-copy/
confirmation journeys and normal-motion intermediate frame samples remain
outside this bounded evidence. Prior phone keyboard qualifications also remain.
Changes are local and uncommitted.

## Usability Slice 1 dates and writing keyboard

Developer approved Slice 1 plus Habits/Tasks preview keyboard handling.
New Notes focus Body during the initiating click. Shared writing-viewport
handling uses a styled text mirror for caret position and scrolls the document
when the active field/caret leaves the visual viewport. CreationPanel retains
modal fitting. Shared day-cells.css owns Today/Timetable/Feelings cell styling.

Next Webpack production build, application TypeScript and 35 routes pass.
Scoped ESLint has zero errors and the existing shell unused-variable warning.
Default tsconfig checking encounters the existing missing cloudflare:workers
declaration in db/index.ts. The production tsconfig.vercel.json build passes.
Initial source-CSS checks pass 2/2. Final compiled-CSS selection passes 5/5
using Node v24.22.1, installed PLAYWRIGHT_BROWSERS_PATH,
CIRCLE_PRODUCTION_CSS=1 and CIRCLE_TEST_TIMETABLE=1. Names selected are
Timetable approved visual polish, Habit and Task previews, Writing keyboard
viewport and Feelings day journal.

Invariants measured include equal Today/Feelings cell widths at 390px, 44px
floor at 320px, hidden scrollbar, computed selected/unselected styling, touch
scroll without Page turning, 24px journal anchors and zero nested scrollers.
Journal heights are 626.58/627.36px at 390/320px. Notes normal-motion tap
focuses Body within the original event. Simulated 350px visual viewport keeps
short writing visible. Back retains accepted writing. Habit/Task Action/Cue
focus, simulated keyboard visibility, close/reopen drafts and Save pass.
Timetable's 390/320px polish journeys also pass.

The old Notes collection test fails at its retired os-today-previews launcher.
The new focused Notes case uses the current launcher. Actual Android keyboard,
installed-app, Safari, long-caret positioning and deliberate scrolling remain
unverified on device. Viewport tests simulate keyboard geometry in Chromium.
Changes remain uncommitted. No deployment was performed.

## Timetable hosted activation — 2026-12-28

Developer requested hosted activation, real sync verification and push. Work is
isolated from newer uncommitted usability slices in
`work/timetable-hosted-activation`, starting at pushed 57f2ce9. The release changes
only the guarded activation, Timetable proxy arguments, tests and owning records.

CircleOS Server was inspected before DDL: shared-task RPC/source tables existed,
Timetable tables/RPC did not. Repository migration 20261226090000 installs as
hosted `20261228010235 timetable_sync`; no existing personal rows were rewritten.
RLS is enabled on all three private tables. Anonymous/authenticated direct table
reads are denied. Only authenticated callers have RPC execution; anonymous and
service-role execution are denied. The RPC retains its verified active-session
and exact-owner check.

Before release, `scripts/check-timetable-live.mjs --write` passed 18 real
Auth/RPC/browser-ledger checks using two disposable confirmed accounts: empty
inventory, anonymous/other-owner/revoked-session denial, invalid source rollback,
atomic source/plan save, exact retry, reused-ID rejection, combined word/time
revision, stale revision conflict, offline reload, lost-response retry,
second-browser restore, competing-copy retention and explicit choice, and browser
account isolation. Both users were deleted. Independent SQL confirms zero users,
source heads, timetable heads, receipts and versions for those exact IDs.

Production switch CIRCLE_TIMETABLE_PRODUCTION=1 was saved/read back only for the
Vercel Production target. The build derives the exact Ashen hostname only after
the existing main/production Imprint/Supabase/account-sync checks pass. Disabled
and wrong configurations fail the new guard test. The provider and route use
the same host helper. The route now strips timetableInventory before forwarding
owner/operation; passing the selector to PostgREST would have selected a missing
RPC signature. The compiled enabled route test passes inventory/operation,
signed-out denial, no-store response, upstream-error privacy and unknown-host
denial. Production build/application TypeScript and scoped lint pass. Eighteen
foundation tests plus the guard test pass; compiled route adds one separate
check. The two existing browser-store completion/retry/conflict journeys pass.

Local build setup note: the isolated worktree resolves shared dependencies from
the parent repository and emits a multiple-lockfile tracing-root warning. Passing
--env-file directly to Next initially broke worker NODE_OPTIONS; a parent process
loaded the ignored environment and spawned Next without that exec argument.
No credentials are printed, committed, copied into browser fixtures or exposed
to the client. The hosted runner gives the browser only ordinary account sessions.

Production deployment, real hosted editor/second-browser checks and final cleanup
are pending after the code push. The runner's --app mode verifies the deployed
proxy, signs into the real hosted UI with a disposable account, saves through the
editor, restores in a fresh browser and checks dated completion. Physical phones
remain a separate acceptance step. Rollback unsets the production switch and
rebuilds while retaining schema and saved records.

Deployment 9412c88 reached READY as dpl_938jBAvzbnmjKmNpHJK42XEn2PUg and owns
the Ashen alias. Real editor cloud acceptance and restoration in a second hosted
browser passed. Two integration failures were investigated before acceptance:
minimal synthetic source fixtures lacked the timestamps used by task sorting;
the runner now uses the app's canonical task factory. A real completion defect
then surfaced: Timetable's first-use anchors omitted at/timeZone, causing
Imprint's fade calculation to throw after completion or cloud restoration.
The writer now includes both fields; the reader ignores incomplete old anchors
and uses known active completion times without inventing missing history or
rewriting records. A regression covers new and older partial anchors, and all
12 related Task/Routine/Protocol/Chapter/Log Imprint checks pass. Production
build/TypeScript pass. The correction is awaiting push and a full hosted rerun.
All failed-run temporary accounts were removed by the runner.

Final accepted hosted run: application b36e5d1 is READY as
dpl_5EzJ7EePNa2vc2NhcddfdZmUreWe and owns the Ashen alias. The runner's --app
mode passes all 25 checks with no client errors. It uses canonical task records
and Asia/Bangkok consistently for the Circle day, ledger operations and both
hosted browser contexts. Ordinary Supabase sessions authenticate the actual UI;
the test completes only the disposable account's synthetic onboarding through
the normal owner-scoped setup RPC. No administrator credentials enter browsers.

Verified on the real site: Today displays Timetable and recovers saved plans;
the editor creates a task with start/end time and receives an accepted cloud
receipt; a fresh browser context restores it; completion uploads and restores
as Undo in the other context; full Timetable opens with seven dates. The broader
run also repeats empty/anonymous/other-owner/revoked-session denial, atomic
source creation, rollback, exact retry, conflict retention/choice, offline reload
and lost-response recovery through the deployed /os/shared-task-sync endpoint.
Screenshot: outputs/timetable-production-live.png (synthetic records only).

The runner deleted both accounts. Independent SQL confirms zero tested Auth
users, timetable heads/receipts/versions, task sources/completions and setup rows;
there are zero remaining timetable-UUID@example.com test accounts from any run.
The first-use writer regression and valid-data consumers pass 12 Task/Routine/
Protocol/Chapter/Log Imprint checks. No personal record or unrelated local
usability slice was changed. Physical devices remain separate acceptance; two
fresh browser contexts are not claimed as two-phone proof. Final evidence-only
commits retain the tested application code.

## Timetable week selector and editor polish — 2026-12-27

Push preparation follow-up: the developer accepted the visual result and asked
to commit/push all outstanding work to Rickie-fiend/the-circle-os main. A fresh
run of timetable-model, timetable-completion, timetable-review and timetable-sync
passes all 18 tests, including the atomic SQL save/retry/owner-isolation check.
The prior production build and browser evidence below remains the relevant
rendered verification. This request does not activate the hosted feature or
close physical-device gates.

Developer clarified and approved copying Today's complete seven-day selector,
scrolling it without a scrollbar when needed, removing Ink task backgrounds,
improving the panel, narrowing and tightening both time wheels, adding All,
removing last-date editing and using Orange close/week arrows. The approved
32px wheel number rows are a Timetable-only exception to the default 44px rows.
Existing saved repeat cutoffs must remain intact.

Contract/ownership: DayRail and its new day-rail.css own both Today and Timetable
dates; retired duplicate Today/Timetable date declarations were removed. Both
use the existing date-label line-height token and week formatting, including
selected appearance and 44px date targets. The rail owns pointer/wheel scrolling
so it cannot turn the outer Page. CreationPanel retains its one 24px inset and
closing/focus lifecycle. Timetable editor role selectors outrank broad Today/Week
button/prose rules. TimePicker opts into 32px geometry only for Timetable; its
shared Wheel uses the same row size for visual spacing, scroll snapping and
selection. Record IDs, sync and schedule model contracts are unchanged.

Observed with compiled production CSS at 390px and 320px:

- Seven date choices, matching Today selected/plain backgrounds, rims, colours,
  font stack, type, leading and padding. Week range matches Today/Feelings at
  16px/700 and 22.4px leading. Both week arrows are brand Orange. Overflow stays
  horizontal; scrollbar-width is none and WebKit scrollbar display is none.
  At 320px a touch drag scrolls the rail; horizontal wheel input scrolls it
  after the touch drag without opening Week.
- Task rows in Today preview and full Timetable compute transparent backgrounds.
  No extra rounded task frame remains; long wording/completion anchors still
  measure 24px from the App Box. Agenda grouping/navigation/save checks pass.
- Panel gap is 24px and heading 28px; close is Orange with an 8px cross and 44px
  target. Each compact wheel group is 216px wide with 8px column gaps; listboxes
  are 96px tall, number rows 32px, neighbours 16px/400 and centred numbers
  18px/700. Keyboard and 32px scroll selection work for start; end uses the same
  compact geometry. A visibility observer restores the compact wheel's centring
  when an initially closed end disclosure opens; all six start/end columns are
  measured at the viewport centre. Untouched hints remain unanswered.
  Ancestor-generated disclosure chevrons are suppressed.
- All sits beside Sat and under Wed. A tap selects all seven weekdays; another
  tap keeps them selected. Deselecting a weekday clears All's selected state.
  Targets stay at least 44px and selected labels use Orange. Draft reopening
  preserves words/weekdays. Last date has no control in Timetable; editing an
  existing fixture with a saved cutoff retains that cutoff after acceptance.
- Required-start validation, failed-save retry, complete drafts, optional ends,
  same-hour expansion, repeat/move guards, combined edits, selected-date Week
  return, completion reload/History and normal-motion dismissal remain covered.
  The existing Feelings journal/type parity journey passes at both widths.

Verification: production build/TypeScript pass; scoped ESLint has zero errors
or warnings. Eight affected feature journeys were selected with
`CIRCLE_TEST_TIMETABLE=1 CIRCLE_PRODUCTION_CSS=1` and pattern
`Timetable approved visual polish|Timetable day agenda|Timetable repeat settings|
Timetable preserves combined|Timetable editor uses shared closing|Feelings day
journal reads distinct` in `tests/writing.browser.mjs`. Seven initially passed;
320px horizontal wheel input after a touch drag failed. A local non-passive
wheel listener corrected it; both polish widths then passed against the same
compiled CSS. The other six journeys did not require rerunning for this local
wheel change. With review off, the two separate production-CSS journeys
`Routine task timing aligns|Timetable review remains off without its opt-in`
pass; they measure the original 132px viewport/44px Habit wheel rows and exercise
Task time entry. No foundation model or transport changes were made.

Earlier editable-CSS failures exposed generic Today selectors overriding the
shared dates' font/colour, the need to preserve the existing date-label leading,
and the default Routine fixture's different heading when review is enabled.
These were corrected/scoped and rechecked. One initial 320px retry/dismissal
assertion failed without a surfaced save error; the focused rerun and final
compiled-CSS journey pass. The existing ResizeObserver loop warning appeared
in the default Routine run and is not claimed fixed.

Actual localhost review at http://127.0.0.1:3000/os/today also confirms seven
Timetable dates, 24px editor gap, 96px wheel viewport/32px numbers and Orange
close in an isolated browser. Artifacts are
`outputs/timetable-polish-{editor,wheels,week}-{390,320}.png`.
Physical phone/Safari/keyboard and developer visual acceptance remain open.
Existing personal data, unrelated Imprint work and other working changes are
preserved. Nothing staged, committed, pushed or deployed.

## Timetable day agenda and Routine restoration — 2026-12-27

Developer explicitly approved the day-agenda preview and then requested Add/Save,
the shared Today/Feelings week label, tap-to-month calendar and shared glass.
This replaces the earlier mixed Today Routine and split Add task/Add habit work.
Existing Imprint study work and all other uncommitted work were preserved.

Contract: SwipeSession owns glass/frame geometry; PageLayout owns the focused
floor, 24px anchors and natural downward growth. Today/Feelings and DayRail own
date-navigation wording/type. Routine completion faces/button engine remain
shared. CreationPanel alone owns sheet padding, fitting and dismissal; the plan
editor owns its recoverable fields and existing durable save action. Timetable
owns selected-day projection and same-hour expansion. No persistence migration,
shared geometry/type token, activation or deployment changed.

Final production build and its TypeScript pass. Scoped ESLint has zero errors
and one existing shell unused-variable warning. Seventeen direct timetable
model/completion/review checks pass. Six focused Chromium journeys pass using
the final compiled Next CSS, with feature review enabled:

- Day agenda and restored Routine at 390px and 320px: ordinary tasks and an
  existing timed habit remain in Routine, excluded from Timetable; original
  inline Add and checked-only Done work. Timetable empty state, required-start
  validation, start/end draft recovery, failed local-save retry, wrapping
  9:50 PM title, two-task hour expansion and dated check/Undo pass.
- Measured 24px from Back's target to date navigation and 24px from frame to
  task wording/completion rim. Outside title-to-frame gap is 24px. Text field
  and placeholder are 18px/700, action 18px with 52px height, supporting times
  16px/400, completion targets at least 44px. Calendar dates are at least
  44px square, including at 320px. No task-title clipping or horizontal overflow.
- Dec 31 calendar selection produces Dec 30/Dec 31/Jan 1 choices, restores
  focus to the range and keeps a full-week label. Return-to-today leaves the
  navigation row's top stable. Month traversal to January also passes.
- Repeat changes select onward scope; combining them with a move reports an
  error, retains the whole proposal on close/reopen and saves after resolving it.
  A subsequent move from Today's preview selects its destination day and
  restores focus to that preview's plus; this follow-up passes with compiled CSS.
- Combined title/start/end/move saves select the destination. Week editing and
  return preserve that date; removing end time persists. Accepted completion
  survives reload and appears once in History. Normal-motion dismissal keeps
  panel height stable during departure and recovers the unsaved long title.
- Rendered comparison with Today and Feelings confirms identical week label,
  Geist fallback stack, 16px/700, 22.4px leading and Bone colour. The existing
  Feelings journal journey also passes at 390/320px with no nested scroller.

Checks used `CIRCLE_TEST_TIMETABLE=1 CIRCLE_PRODUCTION_CSS=1 node --test
--test-name-pattern='Timetable day agenda|Timetable repeat settings|Timetable
preserves combined|Timetable editor uses shared closing|Feelings day journal
reads distinct' tests/writing.browser.mjs`. Direct checks used
`node --test tests/timetable-model.test.mjs tests/timetable-completion.test.mjs
tests/timetable-review.test.mjs`. Node was the installed v24.22.1 executable;
Playwright used the existing local browser cache.

Test-driven corrections: calendar targets initially measured 43.14px and now
retain a 308px seven-column target grid; the narrow sheet permits invisible
targets into its side gutters. An obsolete mobile header rule created a second
empty header row; removing it restored the 24px forehead. The rendered comparison
also caught a missing sans-serif fallback, now matched. Earlier setup failures
included unsupported Home/End wheel test keys, a reload before the completion
receipt, and an unscoped selector matching hidden Timetable dates. Updated
journeys use supported wheel controls, await acceptance and scope Today.

Screenshots: `outputs/timetable-day-agenda-{390,320}.png` and
`outputs/timetable-day-long-title-{390,320}.png`. Screenshots supplement the
assertions and measurements above. The existing host review server responds
HTTP 200 at http://127.0.0.1:3000/os/today; a sandbox loopback probe timed out.
An isolated Chromium host check against that actual server also finds one
Timetable preview and the restored Routine heading after the app opens.

Limits: physical phone/Safari/keyboard, developer visual acceptance, fresh
two-phone transport/conflict journeys and hosted activation remain unverified.
Earlier transport/conflict evidence remains dated evidence, not a fresh claim.
One intermediate editable-CSS Feelings run logged the existing ResizeObserver
loop warning; the final compiled-CSS run passed. Nothing staged, committed,
pushed or deployed.

The production-CSS opt-out journey also passes separately with
`CIRCLE_TEST_TIMETABLE=0`: Timetable remains off without its explicit gate.

## Fast Imprint study — 2026-12-27

Sample progress follow-up: developer reported 296ms and 60fps on phone for
the earlier study and chose Soft stone and Warm glow for review. Added fictional
before/one-area/several-areas controls; positions do not yet represent named
tools or personal evidence. Scoped ESLint passes. Chromium at 390px with reduced
motion exercised both forms and all three states, confirming selected controls,
distinct rendered canvases and no page errors. Phone visual, speed and sustained
animation acceptance for these new states remain open.

Three-variation follow-up: developer reported the first single-form version at
366ms and 60fps on Android, 100ms after refresh. The approved follow-up adds
Soft stone, Fine lines and Warm glow, with the same slow motion. Scoped ESLint
passes. Isolated Chromium at 390px exercised all three and reduced motion with
distinct canvas captures and no page errors. Development-server navigation to
first frame measured 3,377ms (normal) and 218ms (reduced); these are separate
local samples, not a controlled speed comparison. Phone timings and visual
review of the variations remain pending. The first-frame number is from page
navigation, not the moment a variation is selected; fps resets on selection.

Synthetic recipe run on this computer using the real `build(recipe, true)`
worker: 32,753ms total, geometry 7,480ms (including 5,102ms checks), lighting
and material 25,268ms, output 960 x 1440. This excludes network, account save,
browser rendering and phone hardware; it is not the full onboarding journey.
Default Node shim failed; bundled Node v24 ran the worker. Development-only
`/onboarding-preview/fast-imprint-study` adds a synthetic 2D Canvas form with
slow movement, a reduced-motion still, fallback and client timing display.
Scoped ESLint passes. Browser verification is blocked: the existing Next dev
lock reports a running server, but localhost:3000 did not respond. No live
phone measurement, visual acceptance or under-two-second claim is established.
The prototype uses one fixed form, not a personal recipe or production artwork.

## Timetable inline entry and visual cleanup — 2026-12-27

Final follow-up: failed local-save injection retains words, retry creates exactly one task, fresh Enter creates a task, and reload restores the inline draft at both widths. Screenshot inspection found the fixed navigation overlapping the save row after consecutive entries. Inline creation now scrolls that row into view with navigation clearance. The final production build, scoped lint and both compiled-CSS quick-entry cases pass after this correction. The cases assert the save row stays above the bottom navigation. Final browser duration was 20.03s. Other measured behaviors remained unchanged by this scoped visibility correction.

Approved updated plan implemented locally on 2026-12-27. Today Routine uses inline immediate-focus entry, with Add task/Add habit in one 52px row. Fresh Enter adds a task. Plan details reuses the same draft and save path; configured drafts return with a summary and Continue plan so quick entry cannot silently drop settings. Timetable/Week titles share the outside row, aligned at x=24 with 24px title-to-frame spacing. Final compiled-CSS frame height is 602px at 390/320 rather than the old 660px plus an extra title. Selected weekdays are Orange, others Bone, with plain text controls. Timetable Page is transparent inside shared glass; its required start picker opens on demand or validation.

Verification uses Node v24.22.1 and PLAYWRIGHT_BROWSERS_PATH pointing to the installed local cache. Next Webpack production build and app TypeScript pass. Scoped lint has zero errors and the existing shell unused-variable warning. Eleven direct timetable model/completion checks pass. Compiled-CSS quick-entry/design cases pass at 390/320, including consecutive task/habit creation, Plan details draft handoff, weekday state, reload recovery, required-time validation, title alignment, stable frame top and focused-height budget. Shared closing-motion case passes. Existing repeat protection and combined words/time/move plus selected-date Week handoff pass at both widths. Review-gate opt-out passes. Final screenshots are outputs/timetable-cleanup-320.png and outputs/timetable-cleanup-390.png. Earlier runs exposed an animated-layout sampling problem and a mobile button-height conflict, both corrected. A CSS browser run started before build completion and failed at fixture setup, then ran successfully against the completed build.

Physical phone/Safari and real account/two-phone transport remain unverified. Default activation is unchanged. No staging, commit, push or deployment. All pre-existing uncommitted work is preserved.

## Timetable UI/UX consistency corrections — 2026-12-27

Approved implementation follows the root-cause prerequisite and the new AGENTS
gate. Existing uncommitted work is retained. All data below is synthetic,
account-isolated fixture data; no hosted migration, activation or deployment ran.

Contract map used before editing: CreationPanel owns the sole 24px sheet inset,
keyboard fitting, focus and 220ms departure. Design owns 28px headings, 18px/700
action wording (including editing/placeholder), 44px targets and 52px primary
actions. Shared TimePicker owns unanswered hints and wheel interaction. The
personal-plan model composes words/time/move before one local acceptance; the
shell/Week planner own selected-day/week state. Reference sources were the shared
sheet, Routine/Week editors and existing calendar controls. Reference defects
(including Week's older 16px writing) were not copied as design authority.

The editor no longer adds padding inside the sheet. A scoped semantic-role rule
beats the traced glass prose/mobile input cascade; no global font rule is changed.
Date input is 44px high with the existing calendar return-to-today icon. Narrow/
off-today header controls wrap rather than shrinking the native date value.
Edit omits locked type buttons and irrelevant one-time scope. Repetition controls
remain usable and explicitly select onward scope; repeat/move combinations that
would ignore settings are rejected while retaining the proposal. Required time is
open on entry; validation focuses its picker. Optional end/last dates summarize
saved values. Dialog headings are labelled and existing close motion is wired.

`editRoutineOccurrence` moves the original expectation first, then changes only
the destination's words/time. Source receipts and other repeats remain intact.
Past source edits, occupied destinations and recorded completions are protected.
The full device draft includes its move date. Week keeps the opening item through
dismissal so source removal does not unmount the editor before the destination
callback runs. Both footer directions retain the selected day/week. Conflict
review shows differing current/future fields, including cue/identity/moves;
earlier version prose remains disclosed and exact-copy selection is unchanged.

Commands used the installed Node executable at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`;
the default shim remains unavailable. Browser commands set PLAYWRIGHT_BROWSERS_PATH
to the installed user ms-playwright cache. `node` below abbreviates that executable.

```
node --test tests/timetable-review.test.mjs tests/timetable-model.test.mjs tests/timetable-completion.test.mjs tests/today-day-model.test.mjs tests/global-history-model.test.mjs
node node_modules/next/dist/bin/next build --webpack
node node_modules/typescript/bin/tsc --project tsconfig.vercel.json --noEmit
# CIRCLE_TEST_TIMETABLE=1; CIRCLE_PRODUCTION_CSS=1
node --test --test-name-pattern='^Timetable consistency|^Timetable editor uses shared closing|^Timetable mounted layouts' tests/writing.browser.mjs
node --test --test-name-pattern='^Timetable repeat controls' tests/writing.browser.mjs
# CIRCLE_TEST_TIMETABLE=0; CIRCLE_PRODUCTION_CSS=1
node --test --test-name-pattern='^Timetable review remains off|^Week panel planning' tests/writing.browser.mjs
```

Results: 31/31 direct checks pass in 0.91s, including combined destination words,
cue/identity/time, immutable source expectation, unchanged repeats, occupied-date
rejection and overdue protection. Next Webpack build passes 34 pages. The final
completed-while-open guard and exact cue/identity whitespace retention were then
checked by app-target TypeScript and the repeat case; compiled CSS was unchanged
and reused. Scoped lint reports no errors and the existing shell unused-variable
warning. A final scoped editor lint also checks the final source. Diff/whitespace
review covers the owning-document updates.

One source-CSS diagnostic case at 390px passed in 97.27s (114.01s total). Final
compiled-CSS selection passes 4/4 in 102.32s total: normal-motion close while the
draft grows (23.63s), complete combined-save/recovery/handoff journeys at 390px
(20.06s) and 320px (19.11s), and the retained mounted creation/check/Undo/Home/
reload/History journey (24.11s). The repeat/error/stale-completion case first
passed in 31.15s; its final whitespace-preserving rerun passed in 45.20s
(68.10s total). Opt-out plus legacy Week planning/atomic/stale-edit/filter cases
pass 2/2 in 41.97s total. Seven distinct selected browser cases ran; no skip or
zero-match result is counted. Existing ResizeObserver notification warnings were
observed and remain qualified.

Measured assertions at both phone widths: heading, textarea box and primary
button begin 25px from the outside dialog edge, i.e. 24px inside its 1px rim;
the existing field itself keeps 12px internal padding. Action text is 18px/700,
primary action is 52px/18px, date target is at least 44px, and the editor/Page
has no narrow overflow. Escape returns focus to the tapped row. Full drafts
recover through reload; accepted moves also survive reload. December-style
non-default dates open their correct Monday week and return with the chosen day;
an accepted Week move selects its actual destination. Both copies' differing
cue/identity fields are visible without repeating identical time fields.

Normal-motion samples show intermediate downward travel with frozen panel height;
reduced-motion journeys cover direct dismissal. Editor and conflict screenshots
under `outputs/timetable-consistency-*.png`, plus
`outputs/timetable-editor-review.png`, were inspected. The collapsed 320px editor
retains action-first reading and the expanded time/move controls use the shared
sheet's keyboard-fitting scroll, not another field/tool scroller.

No global geometry/type/gesture/frame engine changed. The selected Week consumer
regression is sufficient for the local callback extension; no six-tool matrix or
broad optimization was justified. Current gates remain localhost-only. Physical
Safari/keyboard, real account transport and physical two-phone recovery are not
verified by these emulated fixtures. The existing local review server remains
available; publishing and hosted acceptance require separate authorization.


## Timetable consistency root cause — 2026-12-27

Developer approved the UI/UX correction proposal, then explicitly requested this
investigation and AGENTS.md prevention rules before product implementation.
This prerequisite changes instructions/records only; the approved UI fixes remain
pending. Prior passing acceptance below covers its named journeys, not parity of
every editor/control or combined interaction.

Verified causes:

- `os-app.css` gives `.os-routine-sheet-scroll` 24px padding, while
  `routine-day-view.css` gives its `.os-plan-editor` child another 24px. The audit
  measured a 48px editor inset against the shared 24px reference. Container reuse
  was mistaken for reuse of the full layout contract.
- A Chrome DevTools Protocol matched-style trace on an isolated local 390px
  session confirmed two competing font rules: the shared
  `.os-content-glass :is(p, textarea, .os-chapter-inline-copy.sub)` applies prose
  weight 400, while a mobile `(max-width: 520px)` rule for
  `.circle-os input, .circle-os textarea, .circle-os select` supplies secondary
  font size with `!important`. The local 18px/700 action declaration therefore
  rendered as 16px/400. Reading-row assertions did not check the editor role.
- The date field has no 44px height rule; prior geometry assertions measured
  checkbox targets and page overflow, not the date control's roughly 22px height.
- The editor's move branch calls `moveRoutineOccurrence` without applying draft
  words/time; `moveTo` lives outside the persisted draft. Separate rename and move
  tests never exercised editing words and moving before one Save, or recovering
  the selected move date after Close. Both failures were reproduced in isolated
  UI audit sessions.
- Timetable's Week footer calls only the page-index switch; the existing Today
  Week entry also supplies `weekStartKey(selectedDay)`. From December 30 the
  footer opened December 21–27. Entry-only checks missed the date handoff.
- The new editor omits CreationPanel's labelled heading/closing-state wiring;
  conflict presentation enumerates stored versions but omits cue/identity fields.
  These source findings require the approved focused UI correction/verification.

The process failure was incomplete enforcement of existing rules, not missing
brand values: implementation copied pieces, added feature-local controls, and
accepted narrow positive-path/type/build evidence as sufficient. Existing Week
writing also measured 16px/400, showing why a live reference must be checked
against Design rather than treated as authority on its own. The new AGENTS gate
requires an explicit contract map, single layout owners, actual CSS tracing,
rendered state measurements and relevant combined-save/date-handoff checks.

Investigation used source/test review and an ephemeral Playwright/CDP browser
against the already running local test-mode server. No real account data or
hosted services were used. Source edits, new runtime tests and product builds are
not part of this documentation prerequisite; verification is diff/whitespace
and owner-link review. No code fix or fresh device acceptance is claimed.


## Timetable local completion — 2026-12-27

Approved scope: managed existing Routine/Week edit paths, explicit occurrence
moves, exact-copy conflict choices, dated completion History, checks and docs.
All fixtures use synthetic account data; no hosted migration or activation ran.

Commands use Node at `C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`
because the default Node shim cannot find its runtime. Browser runs set
`PLAYWRIGHT_BROWSERS_PATH` to the installed user ms-playwright cache.

```
node node_modules/next/dist/bin/next build --webpack
node node_modules/typescript/bin/tsc --project tsconfig.vercel.json --noEmit
node --test tests/timetable-review.test.mjs tests/timetable-model.test.mjs tests/timetable-completion.test.mjs tests/today-day-model.test.mjs tests/global-history-model.test.mjs
node --test tests/timetable-sync.browser.mjs
# CIRCLE_TEST_TIMETABLE=1; CIRCLE_PRODUCTION_CSS=1
node --test --test-name-pattern='^Timetable mounted layouts' tests/writing.browser.mjs
# CIRCLE_TEST_TIMETABLE=0; CIRCLE_PRODUCTION_CSS=1
node --test --test-name-pattern='^Timetable review remains off' tests/writing.browser.mjs
node --test --test-name-pattern='^Week panel planning' tests/writing.browser.mjs
```

Build passed (34 pages); final source is additionally checked by app-target
TypeScript. The build's unchanged compiled CSS is reused for browser checks.
The final focused model set passes 29/29 in 0.67 seconds. It covers date/onward
edits, unchanged-save identity, overdue moves/occupied dates, repeat preservation,
06:00/overnight rules, conflict rebasing with accepted history intact, and original
completion History after source archive. Browsing leaves input state untouched.

The isolated store/SQL browser passes in 194.01 seconds (201.04 total), including
offline reload, lost response, bad acknowledgement, second-context restore,
stale-review rejection, both conflict choices, chosen-plan upload, reload and
account switch. Reviewed copies remain retained in the owner-scoped ledger.

Mounted compiled-CSS acceptance covers creation, check/Undo, Home Now, managed
Routine and Week editor entry, date-specific rename, move out/back with retained
receipt, check and durable reload, one global History entry with planned time,
populated past-day disabled controls and the mounted conflict choice. At 390/320px
it checks 18px actions/28px heading, 44px checkbox targets, 24px painted inset,
Page overflow and editor fit. Screenshots `outputs/timetable-editor-review.png`
and `outputs/timetable-past-review.png` were visually inspected. The opt-out
case passes in 1.67 seconds and retains Tasks & habits/Log. Final mounted
acceptance passes in 37.34 seconds (39.43 total), including unchanged untimed
Routine Save; final app-target TypeScript also passes.

Legacy Week planning/atomic edit/stale draft/filters passes in 24.88 seconds after
replacing its obsolete per-tool History assertion with the current global-History
contract. Measured Back/more/arrows/menu outer edges are 24px; task pitch is 44px.
Scoped lint reports zero errors and the existing shell unused-variable warning.
Existing ResizeObserver notification warnings were observed during browser runs.

Initial attempts found an incomplete test completion-map fixture, ambiguous copy
versus checkbox selectors, and an obsolete Tasks & habits helper under opt-in.
Those fixtures were corrected. The journey exposed a real moved-receipt label
using old series wording rather than the date override; that display is fixed.
Explicit local-acceptance polling now precedes reload. An HMR-invalidated run is
not counted; passing acceptance ran with source held stable. Final review also
keeps unchanged saves revision-free, captures editor bases on opening, validates
against the actual Circle day, and allows existing untimed items to save without
requiring a new time. These corrections are within the approved behavior.

Final conflict review added a direct boundary check: choosing an earlier one-time
copy does not create a new occurrence today. Expired chosen terms are rejected
with the saved-copy option retained rather than queued for endless server retry.
All 29 direct checks pass after that correction. Prior store/browser guarantees
for unchanged transaction/UI paths remain applicable; no hosted behavior changed.

No global geometry/type/gesture/motion engine changed; the cross-tool matrix is
not required. No broad measured optimization was justified. Hosted installation,
real account transport, physical Safari/keyboard and physical two-phone recovery
remain unverified. Phone acceptance needs a separately reviewed accessible
candidate because the existing gate still restricts review to localhost.


## Timetable layouts without untimed heading — 2026-12-26

Developer approved Time above for Timetable/Today/Home and explicitly removed the
"Any time" heading. Code remains gated by shared sync plus the explicit local
review opt-in. Existing hosted/default behavior and old Log records stay intact.

Using bundled Node v24.24.0 and installed Chromium cache:

```
node node_modules/next/dist/bin/next build --webpack
```

Final Next build passes, including its existing tsconfig.vercel.json check and
34 pages. Earlier iterations exposed a source-builder type assertion, empty
selected-date startup, and narrow date/header typography defects. Those were
fixed before acceptance. The first browser fixture also had a test-parenthesis
typo, corrected before it ran. No production config or schema was changed.

```
# PLAYWRIGHT_BROWSERS_PATH points to the installed user cache.
# CIRCLE_TEST_TIMETABLE=1 and CIRCLE_PRODUCTION_CSS=1
node --test --test-name-pattern='^Timetable mounted layouts' tests/writing.browser.mjs
# CIRCLE_TEST_TIMETABLE=0 and CIRCLE_PRODUCTION_CSS=1
node --test --test-name-pattern='^Timetable review remains off' tests/writing.browser.mjs
```

Both named cases execute and pass individually. The opt-in journey mounts the
actual provider/components with synthetic account storage: add a timed task,
check it, reload and retain Undo; show Home Now; Undo through Today; create an
untimed Habit; open the full Timetable and resize to 320px. It verifies no untimed
heading, 18px action text, 28px Timetable heading, 44px checkbox targets, a 24px
painted-checkbox inset (within 2px), and no narrow Page overflow. The source-CSS
journey also passed after the header corrections. A synthetic screenshot at
outputs/timetable-local-review.png was visually inspected. Compiled CSS is loaded
from the Next build; the fixture suppresses source copies of the relevant styles.
The opt-out journey confirms Tasks & habits and Log remain, with no new day view.

Model regression command (20/20 passed in 0.57 seconds):

```
node --test tests/timetable-model.test.mjs tests/timetable-completion.test.mjs tests/today-day-model.test.mjs
```

Scoped lint has no errors; one unchanged unused-variable warning remains in the
shell. No shared geometry/gesture engine changed, so no six-tool matrix was run.
Only affected local contexts were measured; physical Safari/keyboard, real
two-phone recovery, nonempty past-day interactions, all legacy Routine/Week edit
paths, explicit manual-move UI, conflict review and complete History integration
remain outside this acceptance. A single shared boundary clock avoids per-row
timers; no broader measured optimization was justified. No staging/commit,
hosted SQL application, activation or deployment occurred.

## Timetable dated check-offs — 2026-12-26

Developer approved connecting saved plans to existing dated check/Undo actions
behind a local review gate. Default/hosted behavior stays off. Tests use synthetic
PGlite and Chromium with the installed browser cache, bundled Node v24.24.0.

```
node --test tests/timetable-completion.test.mjs tests/timetable-completion.browser.mjs tests/timetable-model.test.mjs tests/today-day-model.test.mjs tests/routine-imprint.test.mjs
```

23/23 passed in 25.8 seconds. The browser fixture imports the actual completion
model, daily projection, shared-task queue/restore and timetable stores. It creates
and syncs a plan, checks offline through the shared actions, reloads, reads the
same completion, saves Undo, reloads again and confirms an injected save failure
does not produce a check. It exercises the shared actions, not mounted app screens.

Model cases cover dated repeats retaining future occurrences, one-time Week link
preservation, unchanged habit source wording/first-use age, duplicate checks,
historical wording after edits, Undo after a weekday is removed, untouched untimed
items, and early/late/current/overnight versus past/future/archived rejection. An
initial overnight test incorrectly used UTC instants with the process's local
clock; setting the test process timezone to UTC made its intended wall-clock
assumption explicit. This was a fixture mismatch, not a runtime fix.

After preserving pre-plan legacy completions, reran affected completion/day-model
cases: 13/13 passed in 0.21 seconds. Scoped ESLint: no errors, one unchanged `_`
unused-variable warning in circle-os-shell.tsx. Whitespace check passes. TypeScript
still reports only missing cloudflare:workers in unchanged db/index.ts; no clean
baseline was run. No production build or geometry/motion change. No optimization
was justified. Vite appended diagnostics to the pre-existing debug.log.

Gaps: the real provider lifecycle, view callbacks and gated Routine/Today/Home/Week
controls have not been exercised in a mounted browser. UI integration is therefore
explicitly unverified. The clean Timetable layouts, conflict review, History,
hosted migration and physical devices remain pending. Review gate requires shared
task sync plus NEXT_PUBLIC_CIRCLE_TIMETABLE_REVIEW=enabled on localhost/127.0.0.1.

## Timetable saving foundation — 2026-12-26

Developer approved safe Timetable saving/recovery. Tests use synthetic A/B
accounts in disposable PGlite and two isolated Chromium contexts through a Vite
fixture. No hosted database or personal records were accessed. The UI/runner
does not invoke this store yet. SQL migration is repository-only.

Using bundled Node v24.24.0 (the default Node shim is unavailable), ran:

```
node --test tests/timetable-sync.test.mjs tests/timetable-sync.browser.mjs tests/routine-schedule.test.mjs tests/today-day-model.test.mjs tests/account-scope.test.mjs
```

23/23 cases passed in 24.2 seconds. Chromium required
`PLAYWRIGHT_BROWSERS_PATH=$env:USERPROFILE/AppData/Local/ms-playwright` because
its initial sandbox-default cache path had no executable. The earlier combined
new-domain run also passed seven Timetable model cases. After adding direct-table
and sessionless denial checks and a plan-identity unique index, reran the affected
SQL case: passed in 3.2 seconds. No browser source changed after its passing run.
Final malformed-action/creation-time validation changes were checked by the same
SQL case in 2.5 seconds; valid creation and retry still pass.

Observed: offline plan plus creation operation survives reload; a server-accepted
lost response leaves the operation pending and retries exactly; wrong receipt IDs
leave it pending; another context restores the same item ID; stale concurrent edits
retain both copies. Account switches expose an empty separate ledger, logout blocks
old scopes. SQL verifies source/plan atomic rollback, exact receipt replay, changed
ID reuse rejection, owner/anonymous/sessionless/direct-table denial, inclusive
schedule validation, stale bases, retained accepted snapshots, past-version rewrite
rejection and unchanged protected Imprint source wording.

Scoped ESLint and `git diff --check` pass. TypeScript `--noEmit --incremental false`
reports only `db/index.ts:1` missing `cloudflare:workers`; the file is unchanged,
but a clean-checkout baseline was not run. No build, compiled CSS, physical-phone,
hosted transport or product UI claim follows from these foundation tests.
Existing Log, Week, onboarding/template records and geometry remain unchanged.
No optimization was justified by the observed results.

## Reflect production activation — 2026-12-26

Developer explicitly approved publishing efbfcd3 and Production-only
NEXT_PUBLIC_CIRCLE_REFLECT_SYNC=enabled. Read-only preflight confirmed the target
CircleOS project/team, previous Ready deployment and absent Reflect switch.
Saved/read back the plain flag in Production only, preserving other settings.
Remote fork/main was 336091e; exact approved commit push fast-forwarded it to
efbfcd3e6fb929689654c94c4df2666f59542834. No extra code commit or force push.

Vercel Git deployment dpl_59pZKWLPe1MKUWhAqxdDs4A3ttkH reports main/efbfcd3,
Rickie-fiend/the-circle-os, target production and READY. Its aliases include
the-circle-os-ashen.vercel.app, the-circle-os-circle-os.vercel.app and
the-circle-os-git-main-circle-os.vercel.app. Live Ashen verification:

- GET /os and /os/mirror: 200.
- POST /os/reflect-evidence without auth: 401.
- Invalid synthetic token: 503 with empty body, no upstream details.
- Ordinary confirmed temporary-account token with sources=[]: 200, empty array,
  private/no-store. Real Auth and the deployed Next helper/RPC path were used.

The smoke script created one synthetic account without sending email, read no
personal records, then deleted it and verified admin GET=404. Independent SQL
confirmed zero matching auth users, records, notes and choice rows. Report at
outputs/reflect-production-smoke.json contains only synthetic ID/check statuses.
Credentials/tokens were not printed or persisted. The verification did not upload
personal records; production devices now upload eligible saved records when used.

Initial default-network Git read failed DNS; approved elevated read/push succeeded.
Prior candidate checks remain valid;
no product source changed and no rebuild/test repetition was needed locally.
The cloud build and live checks verify release/route access, not physical-device
recovery. Actual two-phone/Safari/keyboard acceptance remains open under Manual
Review. No Athena generation/model request was invoked.

Rollback reference remains dpl_3qQrJ96PzYmNvLru5HKyYanZFb2W / 336091e. Unset the
Reflect switch and rebuild or restore that deployment; retain schema and records.
Release records are updated locally after the approved commit was published.
They and existing debug.log additions remain uncommitted; no additional source
commit or push is authorized by this evidence update.

## Reflect activation release candidate — 2026-12-26

Developer approved candidate preparation and a local commit of reviewed
Feelings/Gratitude changes. Push, live settings and deployment await final review.
Added validateReflectSyncBuild in the existing build helper and called it from
next.config.ts. Reflect opt-in requires main, Vercel Production, production
Imprint/auth and the exact CircleOS Server URL. Unset remains off; enabled is
the only accepted opt-in value. Invalid configuration fails the build.

Candidate build uses child-process-only settings: NEXT_PUBLIC_CIRCLE_REFLECT_SYNC
and NEXT_PUBLIC_CIRCLE_WRITING_SYNC=enabled; VERCEL=1, VERCEL_ENV=production,
VERCEL_GIT_COMMIT_REF=main, CIRCLE_IMPRINT_PRODUCTION_ONBOARDING=1 and
CIRCLE_COMBINED_SYNC_PRODUCTION=1. Existing .env.local supplies the account
configuration; no file or Vercel environment was changed. Initial build stopped
because the temporary environment omitted writing sync; corrected the test
environment, leaving existing gates intact. Final installed Node v24.22.1
`node_modules/next/dist/bin/next build --webpack` passes TypeScript and 34 pages.
Build ID LWOCvKB3ywhMzXDiSpkah. Compiled CSS reused for final browser checks.

- Direct model/SQL selection (reflect-sync-model, reflect-sync-database,
  gratitude-model, feeling-model and feeling-history-model): 16/16 pass in 5.70s.
- With CIRCLE_TEST_REFLECT_PRODUCTION_BUILD=1 and
  CIRCLE_TEST_PRODUCTION_SYNC_BUILD=1, `--env-file=.env.local --test tests/reflect-production-build.test.mjs tests/production-sync-routes.test.mjs`:
  3/3 pass in 0.56s, no skips. Covers invalid branch/project/auth/settings,
  compiled enabled source endpoint, signed-out 401/no upstream call, same-owner
  request forwarding, private/no-store response and upstream-error body removal.
  Existing compiled Chapter/Log/shared sync host/account boundaries also pass.
- CIRCLE_PRODUCTION_CSS=1 and CIRCLE_TEST_REFLECT_SYNC=1 with installed browser:
  `--test --test-name-pattern='^Reflect backend|^Gratitude optional notes|^Gratitude note offer|^Feelings day journal|^Feelings check-in' tests/writing.browser.mjs`:
  5/5 pass in 60.63s. Covers drafts/retry, journal notes/date controls, recovery/
  choices/Continue note, five-second offer and all-mode note placement. Geometry:
  composer 626.70/624.70px at 390/320px, 24px anchor, no nested scroller; journal
  empty 346.36/368.75px with narrow date wrapping; long textarea 1890/2376px,
  18px prose, and 24px between notes and artwork in every time view.
- Scoped lint of helper/config/new test passes; diff/whitespace review passes.
  No optimization was justified; no shared geometry tokens changed.

Prepared physical-phone checklist in Manual Review. No phone acceptance claimed.
Ready production rollback reference freshly inspected: deployment
dpl_3qQrJ96PzYmNvLru5HKyYanZFb2W, main/336091e, owns the live Ashen alias.
Live Reflect opt-in remains absent. Release setting proposed for final approval:
NEXT_PUBLIC_CIRCLE_REFLECT_SYNC=enabled in Production only, preserving existing
auth/onboarding/writing/combined settings. Enabling will upload existing accepted
signed-in records automatically; drafts remain device-local. Rollback unsets the
switch and rebuilds, or restores the prior deployment, retaining schema/data.

Reviewed source/tests/owning documents are packaged in the local candidate commit;
debug.log stays unstaged. No push, production setting change, new hosted test
account or deployment occurred in candidate preparation. Hosted 19-check evidence
and installed migration remain recorded below; no migration was reapplied.

## Hosted Feelings and Gratitude verification — 2026-12-26

Developer approved CircleOS Server schema installation, two temporary accounts
at a time, synthetic hosted tests/cleanup, scoped fixes and owning records.
Preview was inactive and was not changed. No app deployment, production flag
change, personal record upload or Athena generation occurred.

Preflight confirmed the active-session helper exists and Reflect RPCs/migration
are absent. Applied repository 20261226055340_reflect_account_sync.sql once via
Supabase apply_migration. Hosted ledger records 20261226063924 reflect_account_sync;
these identify the same installation. Never reapply under the repository timestamp.

New scripts/check-reflect-sync-live.mjs and tests/reflect-sync-live.browser.mjs
use ordinary confirmed Auth users, the real SDK/reflectRemote, the real runner,
domain stores/models and hosted PostgREST. The secret stays in the Node process
for temporary account creation/deletion only. No emails sent. The browser fixture
enables Reflect sync only in its local Vite build; live configuration is unchanged.

Command: installed Node v24.22.1 `--env-file=.env.local scripts/check-reflect-sync-live.mjs --write`,
with installed PLAYWRIGHT_BROWSERS_PATH. Final result: passed=true, 19 checks,
two temporary accounts removed. Tests cover empty inventory, signed-out denial,
normal sign-in, blocked sync and reload retaining local saves/draft, lost accepted
note response, second-browser recovery of zero Feeling and Gratitude note, no
duplicate candidate, draft exclusion, other-account isolation, competing notes,
queued main-note choice, exact choice replay, stale review, main-note-only Athena
sources, original pre-06:00 Circle day and revoked-session denial. Total elapsed
time was not captured by this runner. Report: outputs/reflect-hosted-result.json
(synthetic IDs/counts only, no credentials).

Initial fixture routing stalled before browser checks. Stopped that process;
cleanup-only removed its two accounts after verifying their synthetic identity.
Independent hosted SQL confirmed zero temporary users/records before retry.
Moved middleware into Vite configureServer and added browser wait timeouts.
The subsequent full run passed. Cleanup was then hardened for independent,
idempotent account removal; `--write --cleanup-only` passes against the already
removed final accounts. Final scoped ESLint of both new files passes. No product
source fix, new CSS or build was needed; these are hosted fixture/test changes.

Independent SQL after the final run confirms zero temporary auth users and zero
rows across reflect_records, reflect_notes and reflect_choices. RLS is true for
all three; authenticated SELECT/INSERT and anonymous SELECT are denied. Both
public RPCs allow authenticated execute only, deny anon/service_role execute,
and have a fixed empty search path.

Security advisor comparison: RLS/no-policy info findings 17→20 (the three new
private tables); authenticated SECURITY DEFINER warnings 13→15 (the two intended
owner/session-checked RPCs). No new anonymous SECURITY DEFINER warning. Existing
rls_auto_enable and leaked-password-protection warnings remain unchanged and
were not modified. Expected notices are qualified by direct grant/access tests;
this is not a blanket security certification.

Gaps: these are two browser contexts, not physical phones. Deployed Next endpoint
acceptance, production app activation and actual phone/Safari checks remain open.
No shared UI invariants changed. Existing work remains uncommitted; no staging,
commit, push, live app switch or personal records changed. No optimization was
justified. Next is a reviewed activation/deployment candidate and phone checklist.

## Feelings and Gratitude account backend — 2026-12-26

Approved account sync, existing accepted signed-in records retained locally,
Athena saved-source access and choosing the main Gratitude note using Note's
review pattern. Locally implemented; NEXT_PUBLIC_CIRCLE_REFLECT_SYNC remains
off. No hosted migration, deployment, personal data upload or model request.

Migration 20261226055340_reflect_account_sync creates private records, immutable
note candidates and exact choice receipts with active-session owner checks.
The accepted-record inventory is a durable upload scan. Choices capture reviewed
copies/revision, persist locally before sending, reject stale review and preserve
both notes. App runner, saved-view notifications and Note-style review are wired.
Athena source lookup is caller-scoped and returns the main note, original dates,
source ID/revision and self-reported kind, excluding drafts and alternate bodies.

Commands use installed Node v24.22.1 at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.

- `--test tests/reflect-sync-model.test.mjs tests/reflect-sync-database.test.mjs tests/gratitude-model.test.mjs tests/feeling-model.test.mjs`:
  final 12/12 pass in 10.11s. Real PGlite migration/RPC calls cover zero score,
  invalid values/day/draft fields, exact retries, changed-ID rejection, foreign
  owner isolation, anon/service-role/direct-table denial, RLS flags, stale choices,
  exact choice replay, both candidates retained, selected main-note evidence,
  revoked sessions and account deletion cascades. Models cover saved-only upload,
  stable IDs, private drafts, protected owner/IDs and captured-review staleness.
  Final review added the case where another device's saved note arrives during
  an existing local draft: draft updates and Save remain possible, and history
  offers Continue note without allowing a new draft over an existing saved note.
- Initial SQL runs exposed ambiguous variable/column names; renamed variables
  and receipt columns. A later failure was the fixture asserting rejection
  inside a transaction that then attempted commit; moved rejection checking
  outside the aborted transaction. Final results above follow those corrections.
- `node_modules/next/dist/bin/next build --webpack`: production compile,
  TypeScript and 34 pages pass, including /os/reflect-evidence. Later source
  guards/copy UI use unchanged compiled CSS with final lint/TypeScript checks.
- Scoped ESLint for changed stores, Reflect components, sync/model/runner,
  copies and evidence code: pass. Final
  `node_modules/typescript/bin/tsc --noEmit -p tsconfig.vercel.json`: pass.
- Browser flags CIRCLE_PRODUCTION_CSS=1, CIRCLE_TEST_REFLECT_SYNC=1 and installed
  PLAYWRIGHT_BROWSERS_PATH. `--test --test-name-pattern='^Reflect backend|^Gratitude optional notes|^Gratitude note offer' tests/writing.browser.mjs`:
  3/3 pass in 112.49s. Real stores/components with synthetic remote replies cover
  response-loss retry/no duplicate notes, retained local records, drafts excluded,
  fresh-device recovery of zero Feeling and both tools' notes, queued main-note
  choice/ack/readback and retained-copy access. Existing offer/focus/draft/long
  note/save-failure/reload/isolation checks pass. All time views retain 24px gaps
  above artwork at 390/320px; long prose remains 18px and 1890/2376px tall without
  a nested textarea scrollbar.
- After matching Note's actual tappable copy controls rather than separate
  action buttons, final `--test --test-name-pattern='^Reflect backend' tests/writing.browser.mjs`:
  1/1 pass in 29.52s. Inspected outputs/reflect-note-copies-320.png. Both copies
  remain readable and main selection changes readback without rewriting text.
  After the in-progress draft recovery fix, final backend browser case passes
  1/1 in 29.66s, including Continue note, original draft words, immediate focus
  and Back retaining draft access while remote saved copies remain present.

Tooling: initial sandbox npm bootstrap failed DNS. Approved elevated npm exec
downloaded CLI 3.8.0 into ignored outputs/reflect-tooling/npm; no dependency or
lockfile changes. CLI .temp version change restored. CLI-scaffolded migration
is repository-owned. `supabase db advisors --type security --fail-on error`
could not connect to 127.0.0.1:54322 (no local Supabase daemon). RLS/grant/cascade
  tests do not replace hosted advisors. Supabase skill/changelog/functions docs
  were consulted.

Gaps: hosted migration/advisors and actual Supabase transport/runner acceptance,
real two-phone/offline recovery, Safari/keyboard, operating account-local
deletion/backups and activation/release approval. Browser remote replies are
synthetic. No shared geometry tokens changed; no measured optimization justified
churn. Owning records and continuity updated. Existing work/debug.log preserved.
No staging, commit, push or deployment.

## Gratitude note placement and timed offer — 2026-12-26

Developer approved removing repeated note timestamps, moving note readback
between scale controls and artwork in Month/Week/Day, and replacing the central
reminder with Add a note for five seconds. Opening writing cancels the timeout;
Back restores the reminder. No storage/model changes or deployment.

All commands use the installed Node v24.22.1 executable recorded below. Browser
checks set CIRCLE_PRODUCTION_CSS=1 and the installed PLAYWRIGHT_BROWSERS_PATH.

- Scoped ESLint for reflect-gratitude.tsx, gratitude-history.tsx and later
  gratitude-scrub.tsx: pass. Production Webpack build, TypeScript and 33 pages:
  pass. Final `node_modules/typescript/bin/tsc --noEmit -p tsconfig.vercel.json`:
  pass after the gesture fix. Compiled CSS remained unchanged after that build.
- Initial browser selection `^Gratitude note offer|^Gratitude optional notes|^Gratitude records offline|^Gratitude history tap`:
  timed offer and offline checks pass (11.91s/3.01s). History exposed artwork
  moving during selection when notes were inserted above it; note growth also
  hit a test measurement before ResizeObserver delivered its resize callback.
- Fix: GratitudeScrub retains live highlights but commits the note selection on
  pointer release (keyboard selection commits immediately), keeping the reading
  region stable during the gesture. A resize poll now waits for the measured
  growth guarantee rather than measuring the previous frame.
- Final `--test --test-name-pattern='^Gratitude optional notes|^Gratitude history tap' tests/writing.browser.mjs`:
  2/2 pass in 57.24s (40.14s history, 6.84s note journey). Includes normal/cancelled
  touch slides, keyboard selection, navigation without writes, account isolation,
  initial note focus, draft clearing/reload, save failure/offline retry and
  separate same-minute records. Every mode at 390/320px places notes below scale
  controls and above artwork, with exactly 24px before the drawing. No repeated
  time element exists in note readback. Switching scale clears the note region.
- Timed offer check confirms equal touch-area height before/after recording,
  return to the reminder within the five-second window, initiating-tap focus,
  writing retained beyond five seconds and reminder restoration on Back.
- `--test --test-name-pattern='^Gratitude note placement' tests/writing.browser.mjs`:
  1/1 pass in 22.56s. Captured short notes with artwork in all three modes at
  both widths. Inspected outputs/gratitude-reading-month-320.png,
  outputs/gratitude-reading-week-390.png and outputs/gratitude-reading-day-320.png.

Unselected Month/Week/Day frames remain 610px at 390/320px. Long writing retains
18px prose and 1890/2376px natural textarea growth without a nested scrollbar.
No shared geometry/type/gesture engine changed; Gratitude's local selector gained
a commit callback. Storage, immutable moment times and saved-note contracts
remain unchanged. No optimization justified further changes. Actual phone
keyboard/Safari, enlarged text and prior cloud/deletion/release qualifications
remain open. Existing unrelated source/docs/debug.log preserved; no commit.

## Optional Gratitude notes — 2026-12-26

Approved optional writing after the existing saved tap, recoverable drafts,
read-only saved annotations and individual Week/Day readback. Synthetic isolated
accounts only; no personal or hosted writes. Existing Feelings work preserved.

Commands below used the installed executable
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`;
the default Node launcher failed before checks ran. Browser runs set
`CIRCLE_PRODUCTION_CSS=1` and
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- `--test tests/gratitude-model.test.mjs tests/gratitude-history-model.test.mjs`:
  8/8 pass in 0.31s. Includes original attribution/exact retry, old ledger
  compatibility, draft clearing, stale revision rejection and immutable notes.
- `node_modules/next/dist/bin/next build --webpack`: compile, TypeScript and
  33 pages pass. Rebuilt after correcting mobile note prose to 18px.
- `--test --test-name-pattern='^Gratitude optional notes|^Gratitude records offline|^Gratitude history tap' tests/writing.browser.mjs`:
  existing history/offline cases pass 2/2 (22.05s and 4.70s). Notes initially
  exposed a mobile 16px override. Subsequent note reruns exposed width-change
  textarea clipping and Save retaining its committed button state after failure.
  Fixed local font precedence, width-based resizing and the failed Save lifecycle.
- Final `--test --test-name-pattern='^Gratitude optional notes' tests/writing.browser.mjs`:
  1/1 pass in 33.02s (journey 18.15s). Immediate focus, blank Save, Back/reopen,
  clearing, long draft reload via history, failed-save retry, offline acceptance,
  immutable original moment, saved reload, account isolation and two separate
  entries behind one minute dot all pass.
- Final scoped ESLint for gratitude-note.tsx, reflect-gratitude.tsx,
  gratitude-history.tsx and gratitude-model.js: pass. Final
  `node_modules/typescript/bin/tsc --noEmit -p tsconfig.vercel.json`: pass.
  Final editor source uses unchanged compiled CSS from the successful build.

Long prose at 390/320px measures 18px, with textarea heights 1890/2376px and
matching scroll/client heights; no nested textarea scrolling or horizontal
document overflow. Existing unselected history frames remain 610px at both
widths. Inspected outputs/gratitude-note-320.png. Shared engines/tokens unchanged;
selected notes and writing deliberately grow downward. No broad cross-tool
geometry claim or measured optimization is made.

Physical phone keyboard/Safari and enlarged text remain unverified. Draft-write
failure UI and live multi-tab races are implemented but not browser-certified;
stale draft rejection is directly tested. Existing global focus suppression,
ResizeObserver notices, account deletion integration, cloud recovery and release
gates remain qualified. Owning documents and continuity updated. Uncommitted;
no deployment.

## Restore shared Feelings heading and major gaps — 2026-12-26

Following the Design audit, developer explicitly requested restoration. Removed
the four local CSS overrides for the 24px question, 16px layout/body gaps and
8px footer margin. Existing shared Reflect/Page rules now supply the 28px/700
heading and 24px major gaps. Journal/date styling, 224px dial, label-free note
field, synchronous tap focus, persistence and account boundaries are unchanged.
The owning Design rule and current decision records are corrected; the earlier
compact overrides are recorded as withdrawn, not as independently approved rules.

Using the same installed Node v24.22.1/direct CLI and Playwright paths below:

- Source `^Reflect audit`: 1/1 pass in 89.92s total (73.48s case) at 390/320px.
  Asserts question 28px/700 with 33.6px leading, then measures each of
  Header-to-Heading, Heading-to-Body, Main-to-Sub and Body-to-Footer as 24px.
  Header Back remains at the 24px anchor with a 44x44 target; writing remains
  18px/400 with 27px leading, borderless and without document overflow.
- Final Next Webpack build: compile/TypeScript/33 pages pass (compile 33.2s,
  TypeScript 42s). No application source changes after that build.
- `CIRCLE_PRODUCTION_CSS=1` with
  `--test --test-name-pattern='^Feelings check-in|^Reflect audit' tests/writing.browser.mjs`:
  2/2 pass in 46.12s. Every major gap measures 24px at both widths; heading,
  Back alignment and note metrics pass. Draft/reload, offline failed-save exact
  retry, owner separation and long-note growth remain covered. Composer layout
  heights are 626.70/624.70px at 390/320px; long-note layout grows to 1228.70px,
  with 24px padding/anchor and no vertical inner scroller. Inspected final
  outputs/reflect-audit-320.png. Prior date/focus evidence remains applicable to
  the unchanged code. No optimization is justified. Final diff/whitespace checked.

Only local CSS, affected assertions and owning records change in this restoration;
no shared token or engine is edited. Other tools are outside this local evidence.
Physical phone keyboard/Safari, enlarged text and existing global focus-outline/
ResizeObserver gaps remain qualified. No deployment or live-account verification.

## Feelings Today date parity and immediate note focus — 2026-12-26

Developer reported differing corners/colours from Today and requested no visible
Note — optional label plus immediate keyboard opening. The reviewed scope was
explicitly approved. Only Feelings' TSX/local CSS and focused expectations changed;
Today, persistence and the previously uncommitted work remain intact.

Cells now match Today's 12px corners, Ink selected fill, Bone labels, Orange
inset outline/today dot, three-letter weekdays, 18px bold dates and shared
line-height. Record-presence text remains nonvisual. The note field retains its
accessible name but no visible label/placeholder. Add a note uses flushSync to
mount the textarea and focus it in the original click, without timers or waiting
for Page motion. Recovered drafts do not focus automatically on load.

Using the installed Node v24.22.1/direct CLI and Playwright path below:

- Scoped ESLint of app/os/reflect-feelings.tsx: exit 0.
- Source journal case: 1/1 pass, 119.91s total (65.29s case). The initial comparison
  caught a remaining line-height mismatch (27px versus Today's 30.96px); using the
  existing label-line-height token corrected it before the final build.
- `node_modules/next/dist/bin/next build --webpack`: compile/TypeScript/33 pages
  pass (compile 34s, TypeScript 44s). No application changes after this build.
- `CIRCLE_PRODUCTION_CSS=1` with
  `--test --test-name-pattern='^Feelings day journal|^Feelings check-in|^Reflect audit' tests/writing.browser.mjs`:
  3/3 pass, 64.48s total. Compares selected/unselected button, weekday and date
  computed styles against actual Today, including background/colour, corners,
  inset outline, type/line-height, padding and border. Checks the marker, 44px
  targets, narrow touch scrolling and no Page turn at 390/320px. A click-bubble
  probe confirms the textarea is already focused before the original click
  finishes. Visible field text is empty, while its accessible name remains.
  Draft/reload, failed-save exact retry, note readback and long growth still pass.

Journal layout heights with four records are 626.58/627.36px; empty frame heights
are 346.36/368.75px at 390/320px (narrow date text wraps). These replace the earlier
slice's date-strip geometry below. Anchor/padding stay 24px and no vertical inner
scroller or horizontal document overflow occurs. Long journal grows to 1123.36px;
long composer grows to 1195.11px without its former visible-label row. Inspected
outputs/feelings-journal-320.png and outputs/reflect-audit-320.png. Local review
URL on port 3013 returns HTTP 200. Diff/whitespace checked. No optimization needed.

Desktop Chromium focus timing is verified; physical phone keyboard opening and
Safari remain for developer review. Existing global outline/ResizeObserver gaps
remain. No production/deployment acceptance, storage change or new model calls.

## Compact Feelings day journal — 2026-12-26

Developer approved proposal items 1/3 and the compact day-journal preview,
then chose a scrollable weekly strip with 44px day targets. Replaced the
score-only chart with read-only individual score/time/note entries, tightened
the composer and moved Gratitude history Back to the Page header. No new store,
migration, sync or Gratitude notes. Fixtures use isolated synthetic accounts;
the harness blocks external backend/model traffic.

Commands use Node v24.22.1 at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`
and PLAYWRIGHT_BROWSERS_PATH at the existing user-local ms-playwright installation.
The ordinary node shim could not find the installed runtime; the direct CLI worked.

- `--test tests/feeling-history-model.test.mjs tests/feeling-model.test.mjs`:
  7/7 pass, 4.51s. Covers original-zone time, unknown attribution, stored Circle
  days, repeated scores, original records and draft/acceptance/retry rules.
- Scoped ESLint of reflect-feelings.tsx, feeling-history-model.js and
  gratitude-history.tsx: exit 0.
- Next Webpack production build: compile, TypeScript and 33/33 pages pass
  (compile 35s, TypeScript 37.1s). Two later TS-only safeguards constrain an old
  selection after week rollover and preserve keyboard clicks after a drag;
  final `tsc --project tsconfig.vercel.json --noEmit` also exits 0. CSS did not
  change after the production build, so its output remains the visual target.
- `CIRCLE_PRODUCTION_CSS=1` selection
  `^Feelings day journal|^Feelings check-in|^Reflect Feelings|^Reflect audit|^Gratitude history tap|^Feeling dial drag|^Feeling stale tab`
  in tests/writing.browser.mjs: 7/7 pass in 114.65s. Actual components with
  compiled CSS at 390/320px cover touch, keyboard, offline/reload, failed save
  retry, competing drafts, owner separation, loading/error and unknown setup data.
  A long note saved while browsing an old week returns to today and reads back
  exactly after reload. Browsing changes no ledger. A final journal-only check
  adds hit-testing after scrolling Save clear of fixed navigation: 1/1 pass in
  32.41s (28.16s case). No application source changed between these passing runs.

Measured geometry: journal content anchor/padding 24px, arrow edges 24px inside
the frame and Check in centred. Day targets are at least 44px; real touch dragging
scrolls the narrow strip without changing Page. Four-moment journal layout heights
are 610.58/611.36px at 390/320px; empty frame heights are 346/352.75px (narrow
date text wraps). Long journal grows to 1107.36px. No inner vertical scroller or
horizontal document overflow. Composer layouts are 593.11/591.11px, with 16px
local section gaps replacing 24px. Frame padding and header Back's left anchor
remain 24px. Add a note to Save remains 24px. Long-note composer grows to
1234.63px. Gratitude's three history frames all measure 610px at both widths,
replacing the previous 618px context; header Back has a 44x44 target.

Inspected compiled-CSS journal/composer and Gratitude Day screenshots in outputs.
The initial source run exposed a fixture ordering assumption and an outdated
three-section count from before Letters; affected expectations were corrected.
A local CSS specificity fix was needed to override shared Reflect spacing;
no shared engine/token changed. Source follow-up passed 3/3 in 116.16s; final
compiled results above supersede source geometry. No optimization is justified.
Existing ResizeObserver notices, global focus-outline issue, physical Safari,
enlarged text and actual phone keyboard remain qualified. No hosted/production
acceptance is claimed. Browser activity also appended to tracked debug.log;
it was preserved without staging.

## Letters writing cleanup — 2026-12-21

Developer explicitly approved the reviewed UI cleanup and its tests/records.
Before: live composer fields occupied about 192px of a 342px content area;
the empty body was one 27px line and the optional title used heading type.
After: full-width writing grid, 18px/700 composer title with 44px target,
three-line (81px) empty body, labelled Open on footer disclosure and Seal action,
and a single-row invitation. Received titles and persistence contracts remain.

Bundled Node commands: `node_modules/next/dist/bin/next build --webpack`,
`node_modules/eslint/bin/eslint.js app/os/reflect-letters.tsx`, then
`--test --test-name-pattern='^Letters ' tests/writing.browser.mjs` with
`CIRCLE_PRODUCTION_CSS=1` and the installed `PLAYWRIGHT_BROWSERS_PATH`.
Final build/TypeScript/33 pages and scoped lint pass. An earlier build preceded
the final field-error selector adjustment; only the final build supplied the
browser CSS. Browser selection passes **4/4 in 33.37s** with synthetic isolated
accounts and external traffic blocked. New assertions verify full body width,
81px empty space and the date label. Existing cases cover draft/reload, clearing,
empty/title-only validation, expired date correction, sealing confirmation,
save/open failures and retries, account separation, contention, notices and
long natural writing/reading. Both 390/320px frames measure 346px high, 24px
top/left anchors, 36px corners and 52px primary targets. Updated writing
screenshots in `outputs/letters-writing-390.png` and `outputs/letters-writing-320.png`
were inspected. `git diff --check` passes with existing line-ending notices.
Existing ResizeObserver notices recur. No shared geometry engine or storage
model changed; no broad matrix/model rerun or optimization was warranted.
Physical phone/Safari keyboard and enlarged-text acceptance remain unverified.

## Device-only Letters — 2026-12-21

Developer approved the reviewed Reflect screens, shared design integration,
device-only storage and title-only letters, including tests and owning records.
All fixtures use isolated synthetic accounts and block external backend/model
traffic. Existing modified/untracked work is preserved.

Implemented entry after Gratitude; title/body/date recovery; durable clearing;
confirmation and immutable sealing; hidden waiting state; current-local 06:00
delivery; received readers; and lowest-priority cross-page feedback. One unopened
letter blocks another on this device. Opening and dismissal are separate
committed metadata operations. Draft ID seal retries are idempotent; transaction
revisions reject competing editors and account changes abort work.

Commands used the installed bundled Node because the default shim cannot find
its runtime. PowerShell (browser-cache value below abbreviates the local path):

```powershell
$letterNode = (Get-Command node -All)[1].Source
& $letterNode --test tests/letter-model.test.mjs
& $letterNode node_modules/eslint/bin/eslint.js app/os/reflect-letters.tsx app/os/letters-provider.tsx app/os/feedback-bar.tsx app/os/letter-store.ts app/os/letter-model.js tests/letter-model.test.mjs
& $letterNode node_modules/next/dist/bin/next build --webpack
$env:PLAYWRIGHT_BROWSERS_PATH = '<installed browser cache>'
$env:CIRCLE_PRODUCTION_CSS = '1'
& $letterNode --test --test-name-pattern='^Letters ' tests/writing.browser.mjs
git diff --check
```

- Five model cases pass (final run 1.51s): title-only/body-only/empty rules,
  immutable text/exact retry, clearing/stale snapshots, 05:59/06:00 delivery,
  dismissal versus opening, travel, original written Circle day, backwards-clock
  received access and date/month-end rules.
- New-code scoped lint passes. Shell/Mirror/browser-file lint passed with the
  existing unused underscore shell warning. Final Next Webpack production build,
  TypeScript and all 33 pages pass.
- Final compiled-CSS selection passes **4/4 in 39.63s**: lifecycle at 390/320px,
  local transaction contention/late-account denial, and notice priority,
  cross-page opening, failed-Open retry and long writing. A new notice replaces
  an already open older reader correctly.
- Lifecycle covers focus/scroll return, empty guard, title-only draft/reload,
  date controls/inline expired-date correction, confirmation, injected seal
  failure/retry, exactly one record, hidden waiting, ready notice, real upward
  touch swipe (390px) or labelled dismissal (320px), persisted dismissal, offline
  reading, original date, clearing/reload and account isolation.
- Both widths measure 24px top/left anchors, 36px corners, 346px short frame
  height (344px content floor), 28px/700 title and 52px primary target within
  .01px animation tolerance. Date action is 16px; reader heading tracking is
  -.015em; metadata is 12px. Long writing/reading grows past 1000px without an
  inner editor scroller or horizontal overflow. Normal/reduced motion run.
  Writing/reader screenshots were inspected at both widths, under
  outputs/letters-writing-*.png and outputs/letters-reading-*.png.

Initial checks caught detached focus targets, mobile title sizing, reader
heading metrics and inherited pointer-events:none preventing notice swipe
outside its buttons. Corrections remain local to Letters. Review added
operation-specific Open retry and same-reader notice switching. Fixture fixes
wait for confirmation/post-render textarea sizing and allow press-animation
rounding. A compiled-CSS attempt before build output existed supplied no evidence.

An older regression, `the notice bar waits for a slow local save…`, stops at its
retired Notes launcher before feedback. It remains an unrepaired test gap;
new direct cases cover priority and preserve error/progress behavior. Existing
shared ResizeObserver notices recur. No optimization was justified. No shared
geometry/frame/gesture engine changed, so no six-tool matrix or broad suite ran.

Physical phone/Safari/native keyboard, enlarged text, lived multi-tab use,
account deletion integration and lost-device recovery remain open. No cloud,
cross-device enforcement, Athena sharing, email/OS delivery, staging, commit or
deployment is claimed. Sealed UI hiding does not certify storage/access protection.

## Gratitude tap-and-slide — 2026-12-21

Developer approved implementing the tried preview in the app. Local history
controls replace the chooser; the model projects same-minute Week/Day records
as one dot without editing the ledger. Shared frame/gesture engines and the
approved river remain unchanged. Risks checked: dense selection, captured touch
versus document scroll/Page swipe, cancellation, keyboard access, frame sizing
and accidental record changes.

Using installed Node v24.22.1 at the previously recorded absolute path:

- `node --test tests/gratitude-history-model.test.mjs tests/gratitude-model.test.mjs`:
  7/7 pass, 289ms. Covers dense indexing/clamping, same-minute projection with
  intact IDs, AM/PM/day separation, periods, original timezone/06:00 and retries.
- Scoped ESLint of gratitude-scrub.tsx, gratitude-history.tsx and
  gratitude-history-model.js: exit 0.
- `node node_modules/next/dist/bin/next build --webpack`: production build,
  TypeScript and all 33 pages pass.
- Source CSS: `node --test --test-name-pattern='^Gratitude history tap'
  tests/writing.browser.mjs`: 1/1 pass, 23.91s case / 29.35s total.
- Final compiled CSS (CIRCLE_PRODUCTION_CSS=1, installed Playwright browsers):
  `node --test --test-name-pattern='^Gratitude history tap|^Gratitude records offline'
  tests/writing.browser.mjs`: 2/2 pass, 23.60s history and 6.93s saving cases,
  55.71s total including harness setup.

At 390/320px: touch steps through tightly clustered minutes; pointer cancel
restores selection; vertical dragging actually scrolls while restoring the
previous time. Mouse dragging and arrow/Home/End selection work. Month selected
date is rgb(241,239,232) and only its chevron rgb(227,107,55); it opens Day.
All modes measure 618px, with no horizontal overflow. Ledger snapshots remain
identical after browsing, offline use, Page swipe and injected failed-read retry.
New accepted saves reset history to Week; reload preserves them; another account
has empty history and no slider. The separate saving journey covers local
failure/retry and account isolation. Inspected final Day screenshots at both
widths: outputs/gratitude-scrub-day-{320,390}.png.

The initial rerun log redirection used an unavailable /tmp path on Windows;
corrected to PowerShell's TEMP before running. No product fix was needed after
the selected checks. No measured optimization was justified. Phone/Safari,
cross-timezone real-account hydration and enlarged-text operating acceptance
remain unverified. Existing shared focus suppression and ResizeObserver notices
remain qualified; this interaction does not close them. Earlier chooser evidence
below is historical and its interaction is superseded.

## Compact Gratitude chooser — 2026-12-21

Developer approved 140px width, 0/8px padding and 4px anchor gap, then explicitly
requested 4px between rows. Retained 44px targets and the existing 280px maximum
height. Changed only reflect-gratitude.css, the chooser position calculation in
gratitude-history.tsx and focused measurement in the existing history case.

Using installed Node v24.22.1 at the previously recorded absolute path:

- Scoped ESLint of app/os/gratitude-history.tsx: exit 0.
- `node node_modules/next/dist/bin/next build --webpack`: final production
  build/TypeScript and 33 pages pass.
- With CIRCLE_PRODUCTION_CSS=1 and the user-local PLAYWRIGHT_BROWSERS_PATH,
  `node --test --test-name-pattern='^Gratitude history' tests/writing.browser.mjs`:
  1/1 pass, 20.43s case / 22.70s total. No intermediate failure or fix was needed.

Month date and Week time choosers at 390/320px measure 140x94px for two rows:
44px targets, 4px gap, 0px vertical/8px horizontal padding. No label overflow;
both stay within 24px viewport gutters. History modes remain 618px. Existing
selection, keyboard/Escape, periods, offline browsing, swipe, retry, save/reset,
reload and account separation in the same case pass. No records are changed by
the styling slice. Inspected outputs/gratitude-chooser-{week,month}-320.png;
390px versions were also captured. Final scoped whitespace/diff check passes.

No shared tokens/engines, model rules, backend or cloud behavior changed.
No optimization or broader test run was justified. Prior phone/Safari,
real-account hydration, enlarged-text and shared outline/ResizeObserver gaps
remain qualified by the integration evidence; they were not reverified here.

## Gratitude history integration — 2026-12-21

Developer approved all reviewed history behavior, including a floating chooser
for crowded dots, and specified Bone selected Month dates with Orange chevrons.
The final interactive study supplies the continuous river geometry. The app
uses procedural SVG and local saved records, not generated sample evidence.

Source: reflect-gratitude.tsx/css, new gratitude-history.tsx and
gratitude-history-model.js/d.ts. The recorder retains its existing owner-scoped
ledger and acceptance protocol. History reads snapshots on entry, resets to Week
after a new accepted save, keeps other browsing state across Back and aborts on
account changes. The client Circle-day clock uses a stable server snapshot to
avoid server/client timezone-dependent markup. A ResizeObserver measures the
client drawing after hydration and on resize. Shared engines/tokens unchanged.

Commands use installed Node v24.22.1 at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.
Browser runs set PLAYWRIGHT_BROWSERS_PATH to the existing user-local installation.

- `node --test tests/gratitude-history-model.test.mjs tests/gratitude-model.test.mjs`:
  6/6 pass in 969ms. Leap months/year rollover, original day/timezone and 06:00,
  one Month mark per day, immutable records, exact retry, stable contours and
  grouping without overlapping interactive rectangles are covered.
- Scoped ESLint of gratitude-history.tsx, gratitude-history-model.js and
  reflect-gratitude.tsx passes. Next Webpack production build/TypeScript/33 pages
  passed during implementation; final run and compiled-CSS results follow below.
- The first editable-CSS browser history run reached all interactions and failed
  only its fixture's expected week count: previous-day evidence was outside the
  current week. That expectation now derives the fixture's visible week count.
  Expanded history case passed in 34.12s, including retry and account separation.
- Initial compiled-CSS run: history passed in 9.41s and existing save/recovery in
  7.29s. Wave geometry assertions retained an obsolete entry height. Your moments
  deliberately grows the old 346px entry frame to 422px, not the estimated 414px;
  assertions now reflect the measured replacement. Existing shared ResizeObserver
  notices recurred during normal motion and remain unisolated.

Measured at 390/320px: Month/Week/Day each 618px, with a 308px drawing floor and
no horizontal overflow. The single-date button is Bone; its chevron is Orange.
Crowded groups preserve each mark and provide native floating 44px date/time
rows. Outside/Escape dismissal, keyboard opening, Week selection, Month-to-Day,
Day centre time, period controls, offline browsing, history swipe, read failure
retry, save-to-current-week reset, reload and account change are in the selected
journey. Browsing leaves the ledger unchanged. The wave is visible only on the
touch Page while its existing pause continues across navigation.

- Final pipeline: scoped lint exit 0; `node node_modules/next/dist/bin/next build --webpack`
  passes with TypeScript and 33 pages. Then
  `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='^Gratitude history|^Gratitude records offline|^Reflect Gratitude accepted wave' tests/writing.browser.mjs`:
  4/4 pass in 75.80s (normal wave 33.23s, reduced 12.25s, history 10.03s,
  recording/recovery 8.06s). No product source changed after this final build.
  Scoped diff/whitespace checks pass. Inspected outputs/gratitude-history-month-320.png.
  Prior Feelings/Today work was preserved. No optimization justified.

No cloud migration, sync, deployment,
shared frame modification or broad optimization was performed. Phone/Safari,
real-account server hydration across timezones, enlarged-text operating checks,
and existing global outline suppression remain outside this bounded evidence.

## Feelings simplification — 2026-12-21

Developer approved the reviewed chart proposal and added Orange Add a note
closer to the primary action, renamed Save. Changed reflect-feelings.tsx/css,
extracted shared week-date-controls.tsx and reused it in Today DayRail without
changing its behavior. No persistence/schema change; original notes/time remain
stored. Detailed chart notes are no longer rendered.

Commands use installed Node v24.22.1 (absolute path in prior evidence), with
PLAYWRIGHT_BROWSERS_PATH pointing to the existing user-local browser installation.

- Scoped ESLint of reflect-feelings.tsx, week-date-controls.tsx and
  today/day-rail.tsx: exit 0.
- `node node_modules/next/dist/bin/next build --webpack`: final production
  compile, TypeScript and all 33 pages pass.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='^Feelings simplified|^Feelings check-in|^Reflect Feelings|^Reflect audit' tests/writing.browser.mjs`:
  save/recovery passes (15.39s), simplified chart passes (3.24s), Feelings preview
  passes (1.86s). Audit exposed a floating-point assertion, 24.000004 versus 24;
  the tolerance is now .01px. The focused audit rerun is recorded below.

- Final compiled-CSS `^Reflect audit` rerun: 1/1 pass, 11.19s case / 16.06s
  total. Both local anchor and header-gap assertions use .01px tolerance;
  the observed 320px anchor is 24.000004px. All selected guarantees now pass.
  Final scoped diff/whitespace check passes. No source changed after the final
  production build; later changes were tests and documentation only.

At 390/320px, visible arrows are 24px inside both borders; Check in has zero
horizontal centre offset. M T W T F S S replaces short weekday names while full
names remain available to assistive technology. No check-ins is inside the plot
in 65% Bone. Scores 0/6/10 each reveal only their own number, switching replaces
the label and a second tap hides it. Labels stay inside the frame. Date text,
family, size, weight, leading and colour match Today. Original notes remain in
the ledger and never appear in chart selection. Orange Add a note is 24px from
Save. Empty composer heights: 650.70/624.70px; long note at 320px: 1268.22px;
24px anchor/padding and zero nested scrollers.

Initial fixture checks needed reload after inserting synthetic ledger points.
A local specificity fix was needed to override the shared left-aligned footer.
The generic type audit cannot judge the already-approved 48px dial artwork;
the chart test now exits the composer before that audit. No dial style changed.
Screenshots outputs/feelings-simple-{390,320}.png and
outputs/feelings-simple-composer-320.png were inspected. Existing shared outline
suppression/ResizeObserver issues and physical-phone/Safari acceptance remain
open. No new shared tokens or frame/gesture changes; no optimization justified.

## Gratitude device records and Reflect audit — 2026-12-21

Approved scope: device-only timestamped Gratitude, exact retry/pending recovery,
and confirmed local Reflect design corrections. Synthetic isolated account
fixtures only; no hosted writes or personal migration. Existing work preserved.

Commands use installed Node v24.22.1 at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`;
browser checks set `PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- `node --test tests/gratitude-model.test.mjs`: 2/2 pass, 184ms. Original
  timestamps/day, exact retry, changed-ID rejection, concurrent pending recovery
  and the 06:00 boundary are covered. Initial fixtures lacked canonical
  milliseconds; moment construction now canonicalizes timestamps.
- Scoped ESLint for reflect-gratitude.tsx, gratitude-model.js,
  gratitude-store.ts and reflect-feelings.tsx: exit 0.
- `node node_modules/next/dist/bin/next build --webpack`: production compile,
  TypeScript and all 33 pages pass. Initial Turbopack attempt stalled and was
  stopped; Webpack is the existing successful target.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='^Reflect Gratitude visual-only|^Reflect audit|^Gratitude records offline|^Reflect Feelings' tests/writing.browser.mjs`:
  4/5 pass in 165.70s. Accepted-wave normal/reduced, saving and Feelings preview
  pass. The wave cases were subsequently renamed `Reflect Gratitude accepted wave`.
  The audit exposed the mobile 16px override on note prose; a local 18px override
  corrects it. Normal-wave shared ResizeObserver notices remain unisolated.
- Compiled-CSS follow-up: Feelings save/recovery passes (16.61s), Gratitude
  offline/reload/acceptance-failure/exact retry/account isolation passes (3.23s).
  Audit then exposed Athena detail's 16px shell gutter; it now uses 24px.
  Feelings header also removes duplicate bottom padding so the flex gap owns
  the 24px header-to-heading distance. Final visual verification follows below.

- Final Webpack rebuild passes with TypeScript and 33 pages. Final
  `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='^Reflect audit' tests/writing.browser.mjs`:
  visual case passes in 18.93s at 390/320px. Feelings Back is 44x44 at 24px,
  header-to-heading gap is 24px, both Athena outer Back controls start at x=24,
  metadata/navigation/prose metrics pass, and no horizontal overflow occurs.
  Screenshots outputs/reflect-audit-390.png and outputs/reflect-audit-320.png
  inspected. Final scoped diff/whitespace checks pass. No measured optimization
  was justified. Pre-existing global outline suppression conflicts with local
  focus-visible styles; a shared accessibility fix needs separate review.

Gratitude remains 346px high, 342/272px wide at 390/320px, with 24px gutter and
title gap. Feelings Back target measured 44x44 at its 24px anchor. Main/Sub now
uses 24px; metadata uses 12px and navigation 16px/700. Notes use borderless
18px/400 prose. A repeat-tap fixture originally waited through the wave before
clicking again; direct activation during the pause now checks suppression.

Storage guarantee: stage failure before commit can retry only while mounted;
durably pending taps recover across reload with original attribution. No cloud
recovery, history UI or deletion operation was introduced. Physical phone/Safari,
manual visual acceptance and the existing ResizeObserver issue remain open.

## Protocol hierarchy and ended preview — 2026-12-20

Developer approved trying 28px bold phase name, 18px bold group titles and 18px
regular Today terms, with 40/24/0/40/24px spacing and separate 44px touch rows.
Replace empty-state Start a phase wording with a centered +, retaining its
accessible name/draft action. Developer then clarified: checked text must not
turn Orange; a manual End should leave today's preview empty with +, while past
dates and History retain the phase.

Provenance: Design's Orange word-fill rule, the Page standard and the dated
November 11 journey record explained its inheritance through ProtocolBlock.
That ledger recorded it as requested behavior; it is historical evidence, not
authority against the developer's current clarification. Updated current owners
and removed the shared text overlay/CSS. Wording stays Bone in both views;
checkbox drawing/press behavior remains. No record/schema/sync change.

Manual-End baseline used the real isolated UI: Protocol → Edit → End → Tap
again → Today. It reproduced retained disabled terms (11032ms). The projection
included ended runs through their ending date, while the domain correctly
blocked checking. The fix excludes ended runs from today/future only, preserving
all records and past-date visibility without enabling ended-phase edits.

Checks use the installed Node executable, synthetic isolated profiles and
compiled production CSS with external backend/model traffic blocked:

- `node --test tests/today-day-model.test.mjs`: 9/9, 222ms. Includes manual-End
  exclusion, past/end-day recovery after rollover, non-mutation, completed/sealed
  preservation, phase-window/06:00 boundaries and legacy wording.
- `node node_modules/next/dist/bin/next build --webpack`: production build and
  tsconfig.vercel TypeScript passed (15.5s compilation/17.7s TypeScript).
- With `CIRCLE_PRODUCTION_CSS=1` and installed `PLAYWRIGHT_BROWSERS_PATH`,
  `node --test --test-name-pattern='^Today Protocol|^Protocol interaction audit' tests/writing.browser.mjs`
  passed 7/8 (104864ms): layout/direct check at 320/390/416px, date/seal/title
  navigation, centered +/draft-only setup, rejected-save/retry, and full-tool
  Protocol check/reload/keyboard Undo. The remaining case's product assertions
  passed, but hard navigation to /os/history timed out: the Vite fixture serves
  that route through client navigation, not direct GET.
- Corrected that fixture navigation. Final `node --test
  --test-name-pattern='^Today Protocol manual ending' tests/writing.browser.mjs`
  passed (13352ms): actual End, empty box/+ after reload, read-only past phase
  and visible retained History title. All eight selected cases have passing
  final evidence; unchanged successes were not repeated.
- Measured 40px phase-to-first-group, 24px title-to-row, zero extra row gap,
  40px between groups and 24px before footer; 24px word/checkbox edges and 44px
  targets. Group titles are 18px/700 and terms 18px/400. Long 320px terms wrap
  without horizontal overflow. The + is centered within one pixel, at least 44px.
- Full-tool samples kept every word frame Bone while the Orange check drew.
  No overlay/strikethrough remains; .86 press scale, dated records, reload,
  keyboard Undo and reduced motion pass. Inspected
  `outputs/today-protocol-390.png` and `outputs/protocol-bone-words.png`.
- Scoped ESLint and `git diff --check` passed. No further optimization was
  justified. Existing ResizeObserver notifications recurred during full-tool
  navigation; their cause remains separately unresolved.

No migration, hosted activation, commit or deployment. Shared frame/type tokens
and other tools' geometry are unchanged. Removing an absolute overlay is covered
by the real Protocol journey; no new six-tool matrix was selected. Phone/Safari,
live-account and broad regression remain unverified. Earlier uncommitted/untracked
work is preserved. The local server is refreshed at 127.0.0.1:3013; its HTTP
availability check does not establish signed-in/device acceptance.

## Today Protocol and counter flicker — 2026-12-20

Approved scope: selected-day Today Protocol preview after Tasks & habits;
24/12/8/24/24px spacing for phase/groups/rows/footer; still Bone chevrons on
Today titles; fix the Home position-counter flicker. Home headings remain
passive. Developer chose the short empty message “No Protocol for this day.”
and an explicit setup/tool action. Home Protocol/new-phase reminders and Deep
Thoughts are not implemented by this slice.

Implementation reuses ProtocolBlock and saveProtocolChange. dayProtocol is a
read-only projection over known phase windows, term versions, completions and
seals, excluding drafts/archives and respecting early endings. It labels unknown
earlier wording. Current unsealed active-day check/Undo is revalidated against
the latest phase/date at execution; other dates and sealed days are read only.
The full tool retains editing/sealing and existing sync. Empty-state Start
creates/reuses today's draft via the existing action, not a begun/backdated run.
Continue setup/Open Protocol protect existing drafts/runs. Rejected saves retain
the prior state and show a checkbox retry message; acceptance remains quiet.
No schema, transport, sync activation or personal-runtime data edit.

Checks used the installed Node runtime executable, isolated synthetic profiles
and external traffic blocking:

- Counter reproduction before the fix: `CIRCLE_PRODUCTION_CSS=1 node --test
  --test-name-pattern='^Home position stays' tests/writing.browser.mjs` failed
  with opacity samples 1 → .65 → 1 (12329ms). Removed only the disabled fade,
  retaining the navigation guard. The same compiled-CSS case then passed
  (2044ms); no later Home style change invalidates that evidence.
- `node --test tests/today-day-model.test.mjs`: final 8/8, 355ms. Covers phase
  windows, immutable date projection, completion attribution, current/past/future
  editability, sealed days, ended/completed phases, pre-06:00 early ending,
  absent drafts/archives/unknown windows and labelled legacy wording.
- Final `node node_modules/next/dist/bin/next build --webpack` passed production
  compilation/tsconfig.vercel TypeScript (21.4s/20.4s). An initial missing
  day-model.d.ts export was corrected; its typed return was added. The next
  browser run caught an inherited button-label layout rule: the checkbox sat
  44px inside the border instead of 24px. Scoped the label/face alignment to
  Today Protocol, rebuilt, and reused that final compiled CSS.
- With `CIRCLE_PRODUCTION_CSS=1` and installed `PLAYWRIGHT_BROWSERS_PATH`,
  `node --test --test-name-pattern='^Today Protocol layout|^Today Protocol selected|^Today Protocol rejected' tests/writing.browser.mjs`
  passed layout/check/Undo/reload at 320/390/416px (21115/4995/6860ms) and
  rejected-save/retry (1717ms). Every measured gap was exactly 24/12/8/24/24px;
  left/right visible insets were 24px and targets 44px. The 320px fixture uses
  long terms; no horizontal overflow. Words remain passive without strikethrough
  and retain the Orange response. All four title targets retain names and 44px
  height with decorative chevrons hidden from accessibility names.
- The date/seal/navigation case initially used an incorrect date-label format,
  then tried sealing before the button engine's delayed acceptance. Corrected
  the fixture to select the existing rail labels, wait for the real Circle day
  and explicitly await accepted term checks. Final `node --test
  --test-name-pattern='^Today Protocol selected' tests/writing.browser.mjs`
  passes (14829ms): past/future disabled terms, empty dated view, current sealed
  read-only terms, and Protocol/Note/Log title navigation.
- Empty Start/Continue setup passes (2122ms), proving navigation creates only
  a draft and no completions. Together with the unchanged counter case and the
  final cases above, all seven selected browser cases have passing evidence.
- Scoped ESLint passed for changed Today components, read model, Protocol page
  and tests. `git diff --check` passed after removing one extra EOF blank line.
  Inspected `outputs/today-protocol-390.png`; other captures cover 320/416px.
  No measured optimization justified additional implementation changes.

The requested local production review server was refreshed at
http://127.0.0.1:3013/os/today and returned HTTP 200. This is local availability,
not fresh signed-in account/device acceptance or deployment. Physical-phone,
Safari, hosted sync and broad regression were not run. Shared frame/type/gesture
engines and opened-tool geometry were not changed, so no new six-tool matrix was
selected. All pre-existing uncommitted/untracked work is preserved; no staging,
commit or deployment. Prior History/navigation and device warnings remain in
their owning records.

## Home stack refinement — 2026-12-20

Approved: implement the discussed improvements to existing one-item stacks.
HomeActions and home-actions.css retain categories, due-day selection, shared
completion records and Quick Add. Stack wording/checkbox edges now use 24px
insets, a 64px short minimum and natural 18px/700 wrapping. Heading/position
share a 44px row with 8px before the bar. The 16px/700 Bone position control
advances one item and disappears for a single item. Both browse directions
wrap. Stable lower rims replace animated clipping. Travel crossfades with 8px
movement over 320ms, without shrinking/blank midpoint. The frame holds during
travel, then uses animateFrameHeight for a 320ms height settle. The outgoing
card keeps its inert checkbox image; active completion is disabled during
travel. Busy gestures are guarded; checkbox/cancelled/sideways touches do not
browse. Reduced motion settles directly. Shared frame/type/gesture engines,
Imprint placement, Quick Add and record selection were not changed.

Verification with the installed Node runtime executable and isolated Chromium:

- Final `node node_modules/next/dist/bin/next build --webpack` passed production
  compilation/tsconfig.vercel TypeScript (14.1s/17.6s). Two earlier builds passed;
  a final rebuild was needed after the position type and inert outgoing checkbox
  adjustments. Final compiled CSS was reused for all final browser evidence.
- With `CIRCLE_PRODUCTION_CSS=1` and the installed Playwright browser path,
  `node --test --test-name-pattern='^Home stacks and Quick Add|^Home stack long wording|^Home stacks blur' tests/writing.browser.mjs`
  passed the three Home/Quick Add cases at 360/390/416px and the rendered
  backdrop case (16952/7611/5716/1942ms). The long-content tests were then
  corrected to count active stack animations rather than retained finished
  animations/unrelated button transitions; wheel and checkbox-swipe checks
  were added. Final `node --test --test-name-pattern='^Home stack long wording' tests/writing.browser.mjs`
  passed 3/3 at 320/390/416px (28855ms total). Seven selected cases have passing
  final evidence; unchanged successes were not repeated.
- Coverage: empty/single/two/three-plus stacks, counter visibility/advancement,
  both keyboard directions/wrap, touch, wheel, rapid-input guarding, fixed height
  during travel, natural long-content growth/shrink, no horizontal overflow,
  no checkbox activation from swiping, completion/Undo without advancement,
  reduced motion, real glass backdrop and existing Quick Add save/reload.
  Intermediate samples verify 320ms travel, no scale collapse and overlapping
  incoming/outgoing cards. Screenshot inspected: `outputs/home-stack-long-390.png`;
  other long-wording captures cover 320/416px.
- An existing exact Quick Add/Explore x-coordinate assertion exposed the
  unchanged one-pixel border difference. The assertion now allows that pixel;
  Quick Add source/placement was not altered. Initial long-motion assertions
  counted unrelated or already-finished animations, corrected to active stack
  travel/height only. No product completion failure was observed.
- Scoped ESLint for HomeActions/tests and whitespace/diff checks passed.
  No further measured optimization justified another implementation change.

Limits: no physical-phone/Safari/live-account acceptance or broad regression.
This local geometry change was measured within Home only; opened tool frames
were unchanged, so no new six-tool height/forehead matrix was selected.
No data/schema/sync change, commit or deployment. Existing uncommitted and
untracked History/checkbox/planning work is preserved. Protocol/Deep Thoughts
previews remain discussion and have not been added to Home or Today.

## Drawn Orange checkbox — 2026-12-20

Developer reviewed the isolated three-option study and approved implementing
Draw the check with an Orange mark. Shared CheckboxFace now renders a 16px
SVG path in a 24px/7px Ink square with a 55% Bone rim. The normalized dash
offset draws/reverses over 300ms; no checkbox background fill remains. Existing
150ms press/.86 scale and 400ms release remain. The larger 44px target no longer
inherits the old sinking shadow; shading is applied to the visible face.
Today's old material override is removed. Native Admin inputs, Log save marks,
Protocol's kept-word fill and existing persistence are unchanged. Shared previews
inherit the visual; no new Home stack design or preview layout was implemented.

Verification using the installed Node v24.22.1 runtime executable:

- `node node_modules/next/dist/bin/next build --webpack`: production build and
  tsconfig.vercel TypeScript passed; compilation 10.1s, TypeScript 8.5s.
- With `CIRCLE_PRODUCTION_CSS=1` and installed `PLAYWRIGHT_BROWSERS_PATH`,
  `node --test --test-name-pattern='^Orange square checkbox|^shared Orange check|^Protocol interaction audit' tests/writing.browser.mjs` initially
  passed the shared draw and Protocol cases (2626/5431ms) and failed three
  consumer cases because the test assumed the current Week planner had
  completion checkboxes. Week owns planning; completion stays in Today.
- Corrected the consumer fixture to use the retained Previous goals route,
  seed a synthetic goal, and explicitly open its existing disclosure before
  measuring. Two diagnostic attempts exposed hidden retained Page controls;
  these were fixture/locator errors, not product defects. Final
  `node --test --test-name-pattern='^Orange square checkbox' tests/writing.browser.mjs`
  passes 3/3 at 320/390/416px (15443ms total). The unchanged shared-draw and
  Protocol cases retain their passing evidence: all five selected cases pass.
- Coverage: actual Home/Today/Routine/previous-Week-goal consumers, 24px faces,
  44px targets, Today's 24px right anchor, Orange mark/Ink background, keyboard
  checkoff, Undo, reload, no horizontal overflow; intermediate SVG draw frames,
  absence of large-target sinking shadows, Protocol passive words and preserved
  .86 press scale, reduced motion/transparency, forced colors and native Admin
  input check/Undo. Screenshots inspected: `outputs/orange-square-390.png` and
  `outputs/checkbox-routine.png`.
- Scoped ESLint and `git diff --check` passed. No optimization was justified.

Limits: isolated Chromium and compiled CSS, no physical-phone/Safari/live-account
acceptance. No fresh six-tool geometry matrix: frame/type/height tokens did not
change. Older tests still asserting liquid children, round 28px faces or retired
per-tool History entry points are not evidence for this design and need updating
before a broader regression run. Existing ResizeObserver notifications recurred
in the Protocol journey; their cause remains separately unresolved. No commit,
deployment, runtime-data edit, sync or schema change. Pre-existing work preserved.

## Global History and Trash — 2026-12-20

Approved scope: global /os/history from Today's tool-shortcut menu, followed by
removal of per-tool History/Trash/Record/Past phases/Athena archive entry controls.
Existing editors/recovery remain; no new non-writing Trash or backend migration.
Evidence is local synthetic-owner Chromium, not live-account/device acceptance.

**Checks and results:**

- `node --test tests/global-history-model.test.mjs`: 5/5 passed. Combined
  query/type/inclusive range, invalid dates/ranges, unknown-date ordering,
  original writing attribution, read-only projection, saved Routine snapshots,
  missing-wording labels, shared dated task deduplication and named Log days.
- Selected `global History` cases in `tests/writing.browser.mjs`: 5 cases passed
  across the four-case run and a final focused Deep Thought run,
  using compiled production CSS. At 320px and 390px: Today entry, Find/Type,
  Orange selection without a checkmark, date range validation, Note edit saved
  before Back, retained filters, failed Restore with retry, empty Trash and
  no horizontal overflow. At 390px: permanent deletion confirmation/cancel and
  accepted deletion; at 320px: account change removes the prior owner's record.
  A separate 390px journey verifies past Log correction, previous-goal management
  and return, preserved Protocol outcome/wording/counts and existing archive.
  The final Deep Thought case verifies direct saved-answer editing, its moved
  bin action, global-list return, Trash and Restore. Its first run found the
  return branch navigating before closing global detail; the branch order was
  fixed and that affected journey passed on rerun.
  Six-tool entry inspection verifies removal of old History/Trash/Record and
  Past phases controls, including Week's menu.
- Rendered review: screenshots `outputs/global-history-320.png` and
  `outputs/global-history-390.png` (ignored local artifacts). Assertions measure
  24px outer padding, matching title/day-box left edges, pill/day-box right
  edges, 52px pill height and equal Type/Sort control tops. Initial missing
  gutters/stacked filters were corrected and the journeys rerun successfully.
- Next production Webpack build, including TypeScript, passed with /os/history
  and the named-Log-day projection adjustment. The subsequent writing-return
  branch reorder is verified by the final affected browser journey; CSS and
  shared types did not change after that build.
- Scoped ESLint passed with no errors and one existing unused `_` warning in
  circle-os-shell.tsx:2140. Whitespace/diff review found no patch errors.

**Invariants and limits:** shared geometry/type tokens, frame engine, persistence
protocol and sync activation are unchanged. Local day boxes reuse the exported
height helper; reduced motion follows the endpoint. No cross-tool geometry
matrix or whole suite was claimed. Two ResizeObserver loop warnings appeared
during the six-tool entry inspection; their origin is not isolated. Assertions
passed, but this remains an explicit runtime-warning gap. Older browser cases
that navigate retired per-tool interfaces require adaptation before a broad
suite can certify the consolidated flow. Real phones/Safari/native keyboard,
offline restart/two-device conflicts, live sync and old-record compatibility
remain separate acceptance. No deployment or review-server restart occurred.

## Stable Today and Week submit labels — 2026-12-20

Developer approved the three-component label-only scope, then requested stopping
testing and starting the review server. Today capture retains Add, inline edits
retain Save, and Week retains Add/Save changes while pending. Only the label
branches changed; disabling, pending-save guards and retry behavior remain.

Before the stop request, the production Webpack build including TypeScript and
scoped ESLint passed. An ignored runtime probe derived from the existing isolated
writing fixture passed 5/5 normal-motion, non-Strict checks at 390px with compiled
production CSS. Held saves verified stable labels, disabled controls, one save
despite a duplicate form submission, and completion after release. Existing
selected acknowledgement, retry and inline-capture journeys also passed.

The broader selection was not wholly green: fixture startup timed out twice;
the 390px inline case passed on retry. Week's older +2-more assertion failed,
and a Strict Mode held Week edit remained disabled after its state text changed.
The latter also reproduced with the old Saving label restored by a fixture-only
loader, so this is not a demonstrated label regression. Its cause remains open.
No shared save-engine or unrelated Week fix was attempted. Logs and the ignored
probe are under outputs/stable-action-labels-*. The final probe includes one
fixture startup reload before assertions; no dependencies were installed.

No further tests were run after the developer's stop request. Phone, live-account,
other-browser and full-suite acceptance are not claimed. Earlier outside-tap
and transparent-action runtime gaps below remain separate. The local review
server uses the completed build; no staging, commit or public deployment.

## Plain inline Add and Done — 2026-12-20

Developer approved removing the boxes behind Today inline Add and Done. Source
review found the old `.os-day-actions button[type=submit]` Ink background. One
scoped rule makes the inline submit backgrounds transparent without changing
type, alignment, touch dimensions or behavior. Other submit contexts retain
their own styles. No tests were added or run, carrying forward the developer's
request; no rendered/runtime acceptance is claimed. Production Webpack build and
TypeScript pass (`outputs/today-plain-actions-build.log`) using installed Node
v24.22.1. The localhost server was restarted and reports Ready. Outside-tap
runtime verification also remains open below.

## Outside-tap inline closing — 2026-12-20

Developer approved the reviewed follow-up and explicitly said tests were not
needed. No tests were added or run. Runtime behavior remains unverified; earlier
inline checks below do not verify this later source change.

DayCapture listens for a primary outside press followed by a click outside its
form. Internal controls (including the contained top-layer hour popup) are
excluded. Pointer movement over 8px or cancellation prevents dismissal. Closing
is queued after the tapped control's action and skipped during composition.
It reuses the current Task/Activity Close or Note Done function: draft retention,
busy handling, latest-Note acceptance and save errors retain that implementation.
Listener cleanup is paired with mount cleanup. No layout, storage or sync change.

Source was reviewed against the approved scope. Installed Node v24.22.1 runs
`node_modules/next/dist/bin/next build --webpack` successfully including TypeScript
(`outputs/today-outside-close-build.log`). The localhost server was restarted
on port 3000 and reports Ready; no HTTP/browser check was run. No browser/runtime
or phone acceptance is claimed. Manual review should tap empty space after
typing, reopen Task/Activity drafts, check Note words after outside closing,
and confirm internal Add/hour controls and scrolling still work.

## Inline Today capture — 2026-12-20

Developer approved the earlier inline proposal for all three Today + actions and
confirmed Task/Activity stays ready after Add/Enter, Note autosaves until Done,
and Close retains unfinished Task/Activity drafts. Prior focus/+ evidence is
historical; this slice supersedes its retain-panels boundary. Earlier uncommitted
and untracked work is preserved. No staging, commit, public deployment, hosted
setup, personal record edits or external model/backend test traffic occurred.

**Implementation.** DayCapture renders inside the existing section box, with
Task/Activity Add and Enter acceptance through existing domain actions. Note
reuses write-draft/save commands, 1-second pause matching the opened Note,
composition guards and departure flush. A live buffer keeps typing independent
of older saves. Own accepted draft/base receipts serialize subsequent revisions;
Done drains newer text before clearing recovery. Draft keys, chosen day/hour,
clearing revisions, account scope guards and conflicts remain. Account changes
remount capture by owner. The centered + is hidden while its entry is open;
Note replaces its preview while writing. Close returns focus to +. Week/Routine
retain their shared panels. Inline fields are transparent/caret-only and grow
without nested text scrolling. Scoped type overrides retain 28px/700 Title and
18px Body despite the existing mobile field-size rule.

**Commands and results.** Installed Node v24.22.1 runs
`node_modules/next/dist/bin/next build --webpack` successfully including TypeScript
(`outputs/today-inline-complete-build.log`). Scoped ESLint passes for DayCapture,
TodayDashboard and writing.browser.mjs. `git diff --check` passes. The requested
local production server was rebuilt/restarted on port 3000; GET /os/today returns
HTTP 200. This is local review, not a public deployment.

With the installed Playwright browser cache and `CIRCLE_PRODUCTION_CSS=1`,
`node --test --test-name-pattern='Today inline entry|Today inline Note|Inline Log|Log local save failure|Today drafts survive|Today current-hour entry|Quick capture fields|Today corrections preserve|tool consistency' tests/writing.browser.mjs`
passes 18/19 (`outputs/today-inline-complete-browser.log`). Only the older quota
test expectation fails: it expected draft-only Close, while Done now saves and
finishes accepted text. After correcting that expectation, selection
`Today corrections preserve|Note pins share|Today quiet header` passes 6/6
(`outputs/today-inline-regression-recheck.log`), including quota/read errors,
direct Note entry at 320/390/1024px and both pin-motion preferences. No product
change was made to satisfy that stale expectation.

The final checks cover immediate typing without a modal, repeated Task/Activity
Enter/Add, empty entries, same-hour activity/moments, Close/reload recovery,
one Note across repeated autosaves, clearing to an empty revision, long natural
growth, no field border/ring, correct title/body type, a held save with newer
typing and Done, failed autosave/reload/retry, composition, competing saved text,
account switching, hour selection and 06:00 attribution. All three six-tool
matrices pass at 360/390/416px, retaining 24px content/logo anchors, 660px short
Note/Deep Thoughts/Routine/Protocol frames and 600ms growth. Log/Week retain
natural growth without overflow. The 390px inline Note screenshot was inspected.

**Attempts and fixes.** The actual held-save test exposed provider display
refresh rejecting a queued own revision after local acceptance. Diagnostic
state showed newer words intact in recovery and only the first saved snapshot.
The corrected path permits only an acknowledged own draft revision during
refresh; the existing store still checks ownership, draft version and generation.
The race passes in the final compiled selection. Initial autofocus-era/modal
tests were updated for the changed interaction; older test finishing intent
uses the new controls. A diagnostic assertion syntax mistake was corrected.
One isolated fixture startup timed out before product interaction; its later
account test and final selection passed. Logs prefixed today-inline preserve
these attempts. Automatic approval review once hit a usage limit; that command
was not executed, and the authorized diagnostic resumed after the developer's
continue instruction when review became available. Expected injected storage
errors and existing ResizeObserver notices remain distinct from product faults.

**Limits and next review.** No measured optimization was justified. Physical
phone keyboard/Save visibility, Safari and live-account recovery remain separate.
On the local review page, tap each +, type immediately, add two tasks/activities,
close/reopen an unfinished draft, and write a Note through autosave and Done.

## Centered Today plus actions — 2026-12-19

Developer explicitly approved + only, horizontally centered at the bottom of
each existing Today App Box. Dashboard retains accessible names (+ Add task,
+ New note, + Add activity), availability/disabled guards and the existing
immediate-focus panels. One scoped style centers 44px targets with auto side
margins. Existing color, field/caret appearance, drafts, Save/retry and record
contracts remain. Earlier working-tree changes are preserved.

Installed Node v24.22.1 runs `node_modules/next/dist/bin/next build --webpack`
successfully including TypeScript (`outputs/today-centered-add-build.log`).
Scoped ESLint for today-dashboard.tsx and writing.browser.mjs passes.
`git diff --check` passes. The requested production review server was restarted
on port 3000 with this build; GET /os/today returns HTTP 200. No public deployment,
staging, commit, real backend writes or personal record edits occurred.

Browser selection uses the installed Playwright cache and
`CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Today capture is ready|Today drafts survive|tool consistency' tests/writing.browser.mjs`.
The first sandboxed attempt stalled without output and was stopped; the isolated
runner was restarted outside the sandbox. Selection passes 6/7: the 390px
entry case times out waiting for the fixture's window.api before exercising
the product. Its isolated recheck passes 1/1 in
`outputs/today-centered-add-390-recheck.log`; all remaining cases pass in
`outputs/today-centered-add-browser.log`. No product change was made for this
fixture-start timeout. Checks
extend the existing behavioral journey with + only, at least 44px targets and
horizontal center within 1px, followed by immediate typing, draft reload and
Save. The existing failure/retry and full-tool geometry matrices are included.
Physical-phone appearance/native keyboard and other engines remain separate.

All three six-tool matrices retain 24px content/logo anchors, 660px short
Note/Deep Thoughts/Routine/Protocol frames and 600ms structural growth.
Log/Week retain natural growth without overflow. Centering measures within
1px at 360/390/416px. No measured optimization was justified.

## Immediate capture focus and caret-only fields — 2026-12-19

Developer approved the first entry slice and clarified immediate typing for all
three Today actions, with no Orange/Bone field boxes or rings. Today now focuses
Task, Note Body or Activity after showModal in the shared before-paint opening
effect. Routine creation focuses its action instead of Close. An explicit
data-creation-focus target survives Strict Mode effect replay. Routine creation
writing fields lose their animated underline; existing Ink fills remain.
No record, schema, sync timer, Reflect or deployment change is included.

Installed Node v24.22.1 runs `node_modules/next/dist/bin/next build --webpack`:
final build/TypeScript pass (`outputs/entry-focus-final-build.log`). Scoped ESLint
passes for creation-panel, routine-create-panel, day-capture and writing.browser.
Browser checks use synthetic isolated accounts, intercepted external traffic,
the installed Playwright cache and `CIRCLE_PRODUCTION_CSS=1`.

Selection `Today capture is ready|Routine orange plus|Today drafts survive|Log
local save failure|Routine creation keeps a failed|Quick capture fields|tool
consistency|Charcoal capture` passes 11/14 in `outputs/entry-focus-final.log`.
All three Today widths (360/390/416) pass initial focus, keyboard typing without
a field tap, empty disabled Save, caret/no border/ring/shadow, draft reload and
accepted Save. Existing draft/failure/retry and shared growth checks pass. Three
six-tool matrices retain 660px short frames, 24px content/logo anchors, 600ms
growth and natural Log/Week growth without overflow.

Initial autofocus-only attempts failed real focus checks; explicit focus after
modal opening corrected them. The Routine test helper then clicked Habit before
checking initial focus; it now opens directly. A later old At 06:00 selector
matched both Today and Routine; it is now scoped to Routine. These are recorded
test assumptions, not product changes to satisfy the tests. Final selection
`Routine orange plus|Routine creation keeps a failed` passes 4/4 with fresh
production CSS (`outputs/entry-focus-routine-recheck.log`), including initial
action focus, caret-only fields, save, reload and retry at three widths.
Earlier logs: entry-focus-browser, entry-focus-production and
entry-focus-routine-final. The default Node shim could not find a compatible
runtime; commands used the installed executable instead.

Physical-phone keyboard display and Safari/other engines remain unverified.
Local Chromium focus is not phone acceptance. Existing ResizeObserver notices
and expected injected save errors recur. No measured optimization was justified.
The developer should tap each Today Add action on a phone and type immediately;
check caret-only fields, Close/reopen and keyboard/Save visibility.

## Neutral visibility controls and Note pin motion — 2026-12-19

Developer approved the combined visibility, pin-motion, focused-test and document
scope. Main remains at fff023d. All earlier uncommitted work is preserved; no
staging, commit, deployment, real account, hosted or evidence-store changes.

Password controls and four Week filter labels/icons use Bone in both states.
One shared SVG shows an open eye for visible and animates the slash for hidden
with the existing 420ms timing. Week retains labels, aria-pressed, Show all,
preference key, 180px menu, 44px rows and top-layer behavior. Orange dividers
are unchanged. NoteActions animates only its inner SVG group after accepted
local writes: 150ms push/lift, then 400ms settling. Press/release remains
150/400ms. No frame, rest anchor or touch-target motion is introduced.

**Commands and results.** Installed Node is
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.
`node_modules/next/dist/bin/next build --webpack` passes including TypeScript
(`outputs/neutral-visibility-build.log`). Scoped ESLint passes for the shared
icon, auth boundary, Week planner, NoteActions and both edited browser scripts.
Browser tests use the installed Playwright browser directory, isolated synthetic
accounts and intercepted external traffic. No real backend/model calls occur.

With `CIRCLE_PRODUCTION_CSS=1`, initial selection
`Note pins share|Quick note Untitled|Today drafts survive|Compact Week menu|tool consistency`
passes 10/12 (`outputs/neutral-visibility-writing.log`). All three full tool
matrices at 360/390/416px pass: Note, Deep Thoughts, Routine and Protocol keep
660px short frames, 24px content/logo anchors and 600ms structural growth;
Log/Week grow naturally without horizontal overflow. Five Week menu widths
(320/360/390/416/1024px) pass. The two failures were test assumptions: an older
pin-centering assertion contradicted the intentional Today painted 24px anchor;
the new pin test expected Orange in an opened header whose existing stronger
rule renders Bone. No product geometry or pin color was changed to satisfy them.

After correcting these checks, selection
`Note pins share|Quick note Untitled|Compact Week menu` passes 8/8
(`outputs/neutral-visibility-recheck.log`). Final behavioral selection
`Note pins share|Neutral Week eyes` passes 3/3
(`outputs/neutral-visibility-final.log`). This measures both animation directions
at 150ms, full 550ms duration, immediate accepted state, fixed frame bounds,
44px targets, keyboard Space/Enter, no replay on reload, reduced-motion direct
endpoints, unchanged state on failed pin/Week writes, saved Week visibility
after reload and Show all. The auth selection
`auth fields have neutral|password setup shows four` passes 2/2
(`outputs/neutral-visibility-auth.log`), including sign-in visibility, both setup
fields, neutral states, slash endpoints and reduced motion. The five-width menu
checks also verify neutral filter colors, eye/pressed agreement and keyboard
toggles. Local Week and opened-Note screenshots were visually inspected.
After moving the Week screenshot before the synthetic save failure and waiting
for its slash endpoint, the final Week-only rerun passes 1/1
(`outputs/neutral-visibility-week-final.log`). Final scoped lint and
`git diff --check` pass. A read-only link/heading audit passes 223 relative
links across the ten touched design, planning, evidence and continuity records.

**Limits and remaining conflict.** Known Vite/ResizeObserver and bundle-size
notices recur; no new uncaught application error is accepted. This is local
Chromium evidence, not physical-phone or all-browser acceptance. Existing
opened-header pin Bone differs from the Today brief's pinned-Orange rule;
colors were preserved and the conflict remains for developer review. Broad
palette cleanup, blue and light/dark mode remain deferred. No justified measured
optimization was identified, and no unrelated cleanup was performed.

## Remaining consistency corrections — 2026-12-19

Developer approved the concrete four-part CSS/test/document proposal. On main
at fff023d, existing changes are preserved; no staging, commit, deployment or
personal-record change. Today Save/Close now have 44px minimum dimensions;
Action read/edit is 18px/700/1.3 including mobile; cues retain matching
16px/400 metrics. Scoped writing and Log heading rules use 28px/700/1.2 and
-0.015em without changing global compact/chapter tokens. Home local validation
uses 16px/400/1.5 and wraps inside its existing composer.

Installed Node v24.22.1 runs `node_modules/next/dist/bin/next build --webpack`
including TypeScript successfully; scoped ESLint passes. With the recorded
Playwright cache and `CIRCLE_PRODUCTION_CSS=1`, selection
`remaining consistency|Today failed local edit|Today efficient preview edits|tool consistency|Home Quick Add retries`
passes 11/11. Final `remaining consistency` recheck adds cue comparison and
screenshots and passes 3/3. Logs: `outputs/consistency-fixes.log` and
`outputs/consistency-roles-final.log`. No product change followed the checks.

At 320/390/1024px, tests compare actual read/edit typography, measure target
size and non-overlap, exercise blank Save and retained long drafts, compare
Notes/Trash and Log/Week History headings, and check Home's 241-character
validation, retained words and bounds. Cue reading/editing match. Existing
normal-motion edit, failed local save/retry, Home retry and all three tool
matrices pass. Short Note/Deep Thoughts/Routine/Protocol frames retain 660px
height, 24px foreheads/logo gaps and 600ms growth at 844px viewport height;
Log/Week grow naturally. The 320px validation screenshot was inspected.
Synthetic isolated accounts block external traffic; induced save errors are
expected. Known ResizeObserver notices recur. No measured optimization was
warranted. This is local Chromium evidence, not physical-phone, live-account,
all-browser or full-suite acceptance. Developer phone review remains.

## Smaller Week menu and actual backdrop blur — 2026-12-14

Developer approved 16px menu labels, white This week return action, 180px width and native-popover glass. Implemented locally on main at 7e05c50 with existing uncommitted/untracked work preserved; no staging, commit or deployment. Week's menu now renders in the browser top layer so the shared 12px glass blurs Week content behind it. Escape restores trigger focus, outside click and repeated trigger click dismiss cleanly, filter controls remain usable, and scroll/resize update the popup position. This week retains the accessible Return to this week name. All rows retain 44px targets; existing filter-state colors/grouping remain.

Verification: installed Node runs `node_modules/next/dist/bin/next build --webpack` successfully including Vercel TypeScript; scoped ESLint for week-planner passes. Compiled selection `Compact Week menu and inline Today return|tool consistency` passes 8/8. At 320/360/390/416/1024px: 180px width, 16px labels, 44px rows, white one-line This week, top-layer visibility, no overflow, fixed positioning at the existing 24px right/68px top anchors, navigation and all three dismissal routes pass. Rendered 390px blur-on/blur-off comparison differs in 18,813 color channels; the final screenshot confirms Week content is blurred beneath the menu. Full-tool matrices at 360/390/416px retain 24px anchors, 660px short-tool floors, 600ms growth and natural Log/Week growth without overflow. Known ResizeObserver notices recur; whitespace passes.

The preceding audit found an active 12px filter in the nested menu, yet sharp Week content remained behind it. A temporary top-layer diagnostic demonstrated the visual correction before source editing. No opacity, blur-strength, data, schema or sync-gate change was needed. No additional measured optimization was warranted. Design/Page/Today owner and decision record updated. Gaps: physical phone/browser-engine and actual owner-account acceptance remain; no new live-sync or whole-suite verification is claimed. Next: developer refreshes localhost Week and reviews compact text and visible glass blur.

## Compact Week menu, bold ranges and inline Today return — 2026-12-14

Developer approved the combined visual/navigation scope. Local implementation on main at 7e05c50 preserves all preceding uncommitted/untracked work; no staging, commit or deployment. Week's menu uses shared App Box glass with 200px width, 16px side/8px vertical padding and the existing responsive cap, grouping and 44px controls. Both date ranges are 16px/700. Today's calendar-dot return shares the navigation row, appears only outside the current week, and returns to the actual Circle day. No separate return row remains; ranges wrap inside the middle group on narrow screens. Existing Today/Week destinations, filters, records and tool geometry remain.

Verified: installed Node runs `node_modules/next/dist/bin/next build --webpack`, including Vercel TypeScript, successfully. Scoped ESLint for day-rail/week-planner passes. Compiled selection `Compact Week menu and inline Today return` passes 5/5 at 320/360/390/416/1024px; three full-tool matrices pass at 360/390/416px. Checks cover 16px bold ranges, exact 24px painted arrow insets, 44x44 return target, no overflow, return selection/disappearance, Week navigation, 200px menu sizing/responsive cap, padding, rendered 12px glass blur/window background and absolute menu anchors (24px right/68px top). Matrices retain 24px anchors, 660px short-tool floors, 600ms growth and natural growth/no overflow. Today 320px and final Week 390px screenshots inspected. Whitespace passes.

Intermediate checks caught a narrow-menu width assumption and screenshot review caught the shared window class changing popup positioning; explicit absolute positioning restores the overlay. A measurement assertion also incorrectly subtracted a nonexistent border; corrected to read actual computed border widths. Rebuilt and reran the focused five-width journeys after the fix; no geometry/style changes followed the passing matrices. Known ResizeObserver notices recur. No measured optimization justified unrelated changes.

Design, Page standard, Today/Week owner and decision record updated. Physical-phone/native-browser review, live account/sync and full historical-suite acceptance remain outside this synthetic selection. Next: developer refreshes localhost /os/today and reviews the inline return and Week menu.

## Today title, colors and visible-edge alignment — 2026-12-14

Developer approved 28px bold Note preview title/18px regular body, Bone Log activity and shortcut words, tighter 16px shortcut labels, and 24px visible checkbox/pin insets while retaining 44px targets. Implemented through Today-scoped CSS; no shared-tool styling, data, pin/completion behavior or sync changes. Main at 7e05c50; prior uncommitted/untracked work preserved. No staging, commit or deployment.

Production `node node_modules/next/dist/bin/next build --webpack` passes including Vercel TypeScript using the installed Node executable. Compiled browser command with installed Playwright cache: `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Today visible edges|tool consistency' tests/writing.browser.mjs` passes 6/6. At 360/390/416px both visible edges measure exactly 24px from the inner frame border; both targets remain 44x44px. Checks confirm title/body sizes, Bone activity/menu text, 16px labels and contiguous 44px menu rows. Full six-tool/supporting-view matrices retain 24px anchors, 660px short-tool floors, 600ms growth and natural Log/Week growth without overflow. The 390px screenshot was visually inspected. Whitespace passes.

First compiled visual run confirmed correct edges but caught a stronger shared button font rule overriding the menu size; corrected the scoped selector, rebuilt and passed the complete six-case rerun. No further measured optimization was warranted. Owning Design/Page/Today references and decision record updated. Physical-phone appearance and actual-owner review remain; no new live-sync or whole-suite verification is claimed. Next: developer refreshes localhost /os/today to review the visual changes.

## Today save freeze and recovery corrections — 2026-12-14

Developer explicitly approved the four-bug scope after a read-only synthetic audit. Fixed locally on main at 7e05c50 alongside preserved pre-existing uncommitted/untracked work; no staging, commit or deployment. Today now registers acknowledgement before React updater replay, uses one stable prepared revision timestamp, skips unchanged item revisions, separates accepted saves from draft cleanup and restores focus after Save/Close/Escape. A recovered draft already applied to the saved item opens against the current base. IDs, schedules, links, completion snapshots and local-first acknowledgement remain; no visual, schema or hosted change.

Verified: installed Node executable runs `node_modules/next/dist/bin/next build --webpack` successfully including Vercel TypeScript. Scoped ESLint passes with the existing unused-underscore shell warning. Compiled browser selection `Today save acknowledgement regression|Today efficient preview|Today shortcut destinations|tool consistency` passes 9/9. New task/habit cases each repeat five normal-motion Strict Mode saves, verify unchanged timestamps and focus, inject draft-cleanup failure and reload. A further compiled forced-local-write failure/retry/reload case passes 1/1. Three-width matrices retain 24px anchors, 660px short-tool floors, 600ms growth and no overflow. Known ResizeObserver notices recur; injected storage errors are expected. Whitespace passes.

Owning architecture, record/Page contracts, decision log and bug/journey records updated. No measured optimization justified unrelated changes. Gaps: physical phone/native keyboard, actual owner account, Imprint setup and live multi-device sync remain unverified by these synthetic checks; the full historical suite was not run. Next: developer refreshes localhost /os/today and confirms task/habit editing on their account.

## Efficient Today and inline editing — 2026-12-14

Developer approved the revised proposal in this chat. Synthetic isolated accounts, external profile traffic blocked, installed Node v24 and Playwright Chromium with `PLAYWRIGHT_BROWSERS_PATH` pointing to the installed user browser cache. No owner records or hosted settings were changed.

Production command: installed Node executable runs `node_modules/next/dist/bin/next build --webpack`; build and Vercel TypeScript pass. Scoped ESLint passes with the existing unused-underscore shell warning; `git diff --check` passes. `node --test tests/today-day-model.test.mjs` passes 3/3. General `tsc --noEmit` still reports the existing unresolved `cloudflare:workers` import; the Vercel build uses its established separate configuration.

Compiled browser command: `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Today efficient preview|Today shortcut destinations|tool consistency' tests/writing.browser.mjs`. Seven cases pass: adaptive cues, removed captions, empty Log current-hour-only, menu names and Escape/focus, inline keyboard focus, Close/reload draft recovery, action/cue saves, stable task ID and habit identity, completion/Done/Undo at 360/390/416px; all six destinations and blank/stale-save recovery; full six-tool/supporting-view matrices at the same three widths. The matrices measure 24px anchors/logo spacing, 660px short-tool floors, 600ms shared growth and no overflow. Log/Week still grow naturally. Refreshed `outputs/today-efficient-390.png` inspected for cue Bone color and round centered shortcut. Known ResizeObserver notices recur without failing checks.

Initial browser launch failed because the sandbox browser-cache path was empty; setting the installed browser path resolved it. An earlier geometry run used retired navigation selectors and was interrupted during source HMR; the helpers now use section headings and the complete seven-case rerun passed. Final review retained the existing local path for legacy items and corrected shortcut DOM tab order. Focused verification after these final changes is recorded below when complete.

Final recheck after legacy-local-save and shortcut DOM-order corrections: rebuilt production/Vercel TypeScript passes; scoped lint has zero errors and the existing underscore warning; day models pass 3/3. Compiled selection `Today efficient preview|Today shortcut destinations` passes 4/4 at 360/390/416px and the six-destination/stale-save journey. No geometry/style changes followed the successful three-width matrices. Whitespace check passes.

Limits: physical-phone/native keyboard behavior, hosted Imprint-created habit save acknowledgement, storage-failure injection for that setup store and live multi-device sync are not newly exercised. The whole historical browser suite was not run. No measured optimization justified unrelated changes. No staging, commit or deployment.

## Week date target, menu and day navigation — 2026-12-13

Developer approved the full weekday/date touch target, native-picker continuation, white History/Show all, divider and indented filter grouping, then explicitly restored day-label navigation into Today. Existing uncommitted work on main at 7e05c50 preserved. No staging, commit, deployment or data/protocol migration.

WeekTaskPanel now renders one 64px-minimum-width, 44px-minimum-height button covering both weekday/date text. It requests the existing native date input’s showPicker; unsupported or rejected opening reveals the editable native field. This delegates to browser/OS UI and has no external calendar integration. Menu navigation and Show all have white wording; one divider separates navigation from the Show all/filter group. Filter icons/text indent 12px under Show all, with zero extra group gaps and 44px filter rows. Day labels invoke the existing onDay callback to open that exact date in Today. Only +N more expands the preview.

Production Webpack build/Vercel TypeScript and focused ESLint pass; whitespace check passes with existing CRLF notices. The three compiled-CSS tool-consistency cases pass at 360/390/416px. The corrected focused Week case passes 1/1 separately. It covers weekday/date-span taps and Space invoking a stubbed native showPicker three times, full-button target size, unsupported-picker fallback and editable native date entry, continued create/edit/draft/reload checks, white menu actions, divider, measured 12px filter indent/44px row height, task-preview expansion and restored Today selection. Real platform-native picker appearance/selection is not certified by that stubbed dispatch check.

At 390px Back, ellipsis, both navigation arrows, menu right rim and menu content remain at 24px. Task pitch is 44px; first day starts 161px below the frame top. Three-width matrices preserve 24px anchors, 660px short-tool floors, 52px bottom creation face and no overflow. The refreshed outputs/week-menu-refinement-390.png was visually inspected.

Commands use bundled Node: next build --webpack; eslint app/os/today/week-planner.tsx app/os/today/week-task-panel.tsx tests/writing.browser.mjs; PLAYWRIGHT_BROWSERS_PATH=<installed cache> CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Week panel planning|tool consistency" tests/writing.browser.mjs; focused rerun with "Week panel planning"; git diff --check. Tests use isolated synthetic accounts and block external browser traffic.

Initial fixture startup timed out before window.api became available; the subsequent matrix passed. Focused rerun exposed a test locator matching both Choose task day and Task day; exact native-input labels corrected the ambiguity, and the final focused run passed. Known ResizeObserver loop notices recurred. Source stayed stable during final verification. No measured optimization justified extra changes.

Product, design, Page and Today/Week owners plus decision/continuity/work records are updated. Physical-phone/native-picker/keyboard and screen-reader review, live multi-device recovery and full historical browser-suite acceptance remain open. Next: developer localhost/phone review.

## Week shared panels and alignment — 2026-12-13

Developer approved the bottom Add task placement, Routine-style shared CreationPanel for create/edit, one Save changes for wording/day, alignment fixes including the menu, tighter task rows, and +N more below task previews. All prior uncommitted work on main at 7e05c50 is preserved. No staging, commit, deployment, schema migration or personal-record conversion.

Implemented: shared Back/ellipsis header plus date-range navigation; History/Return to this week moved into the menu. Bottom primary Add task opens WeekTaskPanel using CreationPanel and existing action/motion engines. Add/Enter retains date and focus for consecutive tasks; Shift+Enter allows a line break. Close/Escape retain per-day create drafts or task-specific edit proposals. Task wording opens the same panel. editPlannedTask applies wording and one-time schedule changes in one validated transform/queue operation, preserving ID and completed evidence; expected base wording/day rejects stale proposals. Use saved task explicitly replaces stale proposed fields with current saved fields. Existing linked-step management and repeating schedule ownership remain unchanged.

Final production Webpack build/Vercel TypeScript passes. Scoped ESLint has no errors and the existing shell unused-underscore warning. Whitespace checks pass with existing CRLF notices. Final compiled-CSS browser selection passes 4/4: Week panel journey and six-tool/supporting-view matrices at 360/390/416px. A focused rerun including create-draft reload passes 1/1. Tests cover consecutive entry and focus, Close/reopen/reload draft recovery, three-row previews and under-task expansion, editing wording/day with unchanged ID, rejecting both fields together on invalid moves, stale edit retention/recovery, filter states and shared geometry.

Measured at 390px: Back, ellipsis, previous/next glyphs, menu right rim and menu text all meet their respective 24px inner-border anchors. Task text pitch is 44px (extra gaps removed; targets remain 44px). First day section starts 161px below frame top, versus the read-only pre-change audit’s 305.86px when browsing another week. Three-width matrices retain 24px header/body/logo anchors, 660px short-tool floors, 600ms shared growth tokens, full-width 52px Add task face with 24px side rims, and no horizontal overflow. Empty Week measures 757px in this fixture. Screenshots outputs/week-panel-planning-390.png and outputs/week-edit-panel-390.png inspected.

Commands use bundled Node: next build --webpack; eslint changed source and tests/writing.browser.mjs; PLAYWRIGHT_BROWSERS_PATH=<installed cache> CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Week panel planning|tool consistency" tests/writing.browser.mjs; focused rerun with "Week panel planning"; git diff --check. Browser accounts are synthetic and isolated, with external browser traffic blocked.

An intermediate run was invalidated by editing source while its fixture was running: HMR lost the synthetic context during the 416px matrix. The final run started with stable source and all four cases passed. No measured optimization justified unrelated work. Physical-phone/native date-picker/keyboard acceptance, hosted concurrent-device sync, full historical browser-suite adaptation and screen-reader testing remain outside this focused selection. Next: developer localhost/phone review.

## Compact Week planning and visibility — 2026-12-13

Developer explicitly approved implementation after confirming password-eye colour consistency. DESIGN.md and auth CSS establish white when shown, Orange when hidden. Week uses the same colours for four labelled pressed options in the ellipsis disclosure: Tasks, Habits, Unfinished, Completed. Show all resets all four; defaults show unfinished tasks. Filters are account/device preferences, never evidence. One Add task/Done session selects day headings and opens one input without another date caption. Confirmed entries restore focus for continued typing; drafts retain their original day. Normal day headings expand in place; the first three matching rows show initially and the same heading reveals more. Today suffix, repeated empty messages and daily Add buttons are removed.

Changed week-planner.tsx and today.css; updated the focused Week browser journey and owning Product/design/Page/Today-Week/architecture/record/decision/work-queue documents. Pre-existing working-tree changes on main at 7e05c50 preserved. No staging, commit, deployment, schema or personal-record migration.

Production Webpack build/Vercel TypeScript passes; after the final focus restoration, standalone Vercel TypeScript and focused ESLint pass without errors/warnings. Final compiled-CSS browser selection passes 4/4: Week multi-day entry, focus after save, three-row gating/expansion, per-day drafts/quota recovery, edit/move identity, reload, white/Orange filter states, hiding tasks/Show all and Previous goals access; plus six-tool/supporting-view matrices at 360/390/416px. Day labels explicitly measure 16px/400, date/task text bottom edges differ below 3px, menu target is at least 44px wide. Matrices preserve 24px anchors, 660px short-tool floors, 600ms shared growth tokens and no horizontal overflow; compact empty Week measures about 754.91px. Final 390px screenshot inspected at outputs/week-inline-planning-390.png.

Commands use the bundled Node: next build --webpack; tsc --noEmit -p tsconfig.vercel.json; eslint app/os/today/week-planner.tsx tests/writing.browser.mjs; PLAYWRIGHT_BROWSERS_PATH=<installed cache> CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Week inline planning|tool consistency" tests/writing.browser.mjs. git diff --check passes with existing CRLF notices. Isolated synthetic accounts block external browser traffic. Model/transport functions are unchanged; earlier focused 25/25 evidence remains separate.

An initial reload test raced tool restoration and searched for an already-replaced Open Week button; readiness now waits for the restored planner or its entry. Screenshot review found generic button specificity overriding regular day labels; stronger scoped CSS was rebuilt and explicitly checked. Focus restoration was added and verified. No measured optimization justified additional changes. Physical phone/native-keyboard behaviour, live sync, screen-reader usability and the full historical browser suite remain outside this focused selection. Next: developer localhost review/tweaks.

## Week inline planning — 2026-12-13

Developer approved the reviewed local code/test/document scope. Work remains uncommitted on main at 7e05c50 alongside all preceding Today/Log changes. No hosted settings, migration, staging, commit or deployment.

Main Week now has a single range row and seven day sections, inline consecutive task creation, standalone wording edits and one-time date changes. Per-day account-separated drafts retain words and IDs, with memory recovery on storage quota failure. Moving after a wording change first accepts the wording and then the date; failure retains the editor/error and the original assigned day until the date is accepted. The two writes use existing task queue operations, not a new atomic multi-field protocol. Linked steps use retained Previous goals. History offers that view for existing accounts, with a selector for old goal weeks. Main Goal creation, duplicate rail, daily Log record and separate move/manage forms are removed. Independent entry uses the current calendar week; legacy review/Protocol outcomes are unchanged.

Final Next Webpack production build and Vercel TypeScript pass. Scoped ESLint passes with zero errors and the existing shell unused-underscore warning. git diff --check passes (existing CRLF notices only). Model selection passes 25/25: today-day-model, week-planning, week-app and routine-schedule. Legacy model rollover tests still validate the retained helper; the main UI now chooses the calendar week explicitly.

Final compiled-CSS browser selection passes 4/4: “Week inline planning” and all three “tool consistency” cases at 360/390/416px. The Week case creates two tasks on one day, retains another day’s draft, forces localStorage quota failure and recovers current words, changes wording while moving, verifies the same ID, renames, reloads, restores the unfinished draft and saved tasks, then opens Previous goals without mutating goal records. The three six-tool/supporting-view matrices preserve 24px header/body and logo anchors, 660px short-tool floors, 600ms shared growth tokens and no horizontal overflow. Empty Week grows naturally to about 791.58px in this fixture. Refreshed 390px screenshot inspected at outputs/week-inline-planning-390.png; date range reads at 16px and non-current day headings use Bone.

Commands use the bundled Node executable: next build --webpack; tsc --noEmit -p tsconfig.vercel.json; eslint for the changed source and browser file; node --test with the four model files; PLAYWRIGHT_BROWSERS_PATH pointing at the installed Chromium cache and CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Week inline planning|tool consistency" tests/writing.browser.mjs. Tests use isolated synthetic accounts and block external browser traffic.

Initial sandbox launch lacked the redirected browser-cache executable; specifying the installed cache resolved launch. Earlier source runs exceeded the original Week timeout and used a retired Goals selector in the matrix. The matrix now follows the new surface. A compiled run exposed a test expectation that reload returns to Today, while the existing app restores Week; the test now accepts the restored tool. Initial screenshot exposed inherited Orange day labels and a small range; scoped CSS corrections were rebuilt and reverified. No measured performance issue justified optimization.

Limits: physical phone/native keyboard, live account/two-device sync, conflict rehearsal and full historical browser-suite adaptation were outside this focused selection. Some older browser cases still exercise retired main Goal-creation paths; no full-suite pass is claimed. Next: developer reviews localhost Week and requests visual refinements.

## Log header grouping and filled Close-X departure — 2026-12-13

Final compiled selection passes 17/17: five Today widths, three filled Close-X/spacing cases, three Routine creation widths, three full-tool matrices, capture recovery/content sizing, strict Log save/picker and storage-failure retry. Close frame variation is below 1px at 320/390/416px, with retained drafts, shared 16px field gap and aligned ×/hour. Normal-motion growth/picker/save remains verified; reduced-motion quick journeys and Routine Escape/focus return pass. Matrices retain 24px anchors, 660px short-tool floors, 600ms growth and no overflow. Final production Webpack/Vercel TypeScript, focused lint and whitespace pass. Known ResizeObserver notice and intentionally forced storage errors occurred in isolated tests. The updated 390px Log picker/header screenshot was inspected. Developer phone/native-keyboard review remains open; no publication.

Developer approved the ×/hour shared header, Activity 16px below like Task, preview hours 16px/700, no Now caption, and confirmed the glitch was on Close ×. A normal-motion source baseline records height increasing from 345.19px to 456.95px while the dialog travels down. Growth and departure were running together. Shared CreationPanel now freezes the visible height, cancels growth, guards resize/viewport work while departing, and reads the latest close callback without restarting the existing 220ms exit. Shared 600ms growth/reduced-motion behavior remain.

Source cases pass close during filled growth, stable exit height, reopened draft retention and the existing growth/picker/occupied-hour save path. A direct style assignment lint failure was corrected to the existing DOM setProperty pattern, and scoped lint passes. Final production Webpack/Vercel TypeScript and compiled checks are recorded below when complete. Browser command selects `Log Close X|Charcoal capture|Log local save failure|Quick capture fields|Today redesign quick|Routine orange plus|tool consistency` in `tests/writing.browser.mjs` with compiled production CSS. Close regressions measure frame height at animation frames at 320/390/416px and assert 16px header-to-field gap, aligned ×/hour, bold 16px preview times and absence of Now. Routine is included because it shares the panel engine. Synthetic profiles/external traffic blocking only; phone keyboard/device acceptance remains open. No commit/deployment or measured optimization.

## Ink popup, alignment and Log Saving freeze — 2026-12-13

Final popup-only correction verified: rebuilt production/Vercel TypeScript passes; focused compiled `Charcoal capture|Log local save failure` passes 2/2 after the 12/12 full run. Done measures within 1px of the popup’s 17px inner right inset and under 100px wide; both selected wheel rows align within 1px. Final rendered popup screenshot inspected with Done on the right. Final whitespace passes; scoped lint has only the existing underscore warning. All approved local checks are complete; original-account and phone/native-keyboard review remain.

The full compiled selection passed 12/12, including five measured overview baseline widths, three full-tool/supporting-view matrices, Strict Mode first/occupied Log saves and forced-storage failure/retry/reload. Full-tool anchors remain 24px and short-tool floors 660px, with natural Log/Week growth and no measured overflow. A known ResizeObserver notice recurred. Visual inspection then caught Done inheriting full width/text-left from generic picker styling; a popup-only fit-content/right alignment correction follows, with focused compiled recheck recorded below. Other matrix contexts are unaffected by that scoped rule.

Developer confirmed Log remained on Saving and approved Ink fields, compact Ink right-side popup, selected AM/PM Orange, alignment audit and save fix. A normal-motion synthetic Strict Mode reproduction failed after the first Log save: activity appeared, but the disabled modal intercepted subsequent Add activity taps for 30 seconds. The helper registered an acknowledgement inside a replayable state updater and matched transient day-object identity. Log now supplies a written-slot signature comparator; other helper callers keep identity matching. Persistence still governs success; errors become retryable. Rollback restores only that hour, preserving other day edits. No timeout pretends a write succeeded.

Source tests pass the repaired strict first/occupied-hour save, modal removal, one-record reload after forced local-storage and IndexedDB write failures/retry, and 320px heading/action baseline markers. The top-layer native popover is 184px wide, Ink, right-anchored with right-side Done; visible mounting of wheels produces selected-row delta below 1px. Both selected Hour and AM/PM are Orange. Ink writing fields keep shared padded growth. No popup height is added to sheet layout. Text baselines, not different font-size bounding boxes, align overview headings and section links; narrow headings wrap inside their column. Six-tool supporting views are checked by the existing matrix.

Final production Webpack/Vercel TypeScript build and scoped lint/whitespace checks pass (existing unused-underscore shell warning). A first final browser run was interrupted to narrow rejection rollback to the saved slot, then rebuilt. An earlier test invocation inadvertently enabled Strict Mode on an unrelated case; the actual reproduction explicitly enabled it on the Log case. Final compiled selection: `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Charcoal capture|Log local save failure|Quick capture fields|Today redesign quick|Today drafts|tool consistency' tests/writing.browser.mjs`. Results are recorded after completion. Names containing Charcoal are historical fixture names; expectations now require Ink.

External traffic is blocked; all data is synthetic. No developer account writes, hosted setting change, migration or publication. The original account’s confirmation and physical-phone/native-keyboard acceptance remain open. No measured optimization justified unrelated changes.

## Charcoal capture, growth and Log picker — 2026-12-13

Final compiled selection passes 11/11: five quick-action widths, capture recovery/content-sized cards, normal-motion growth/picker/occupied-hour append, offline retry/account isolation and three full-tool matrices. Matrix anchors remain 24px, short-tool floors 660px, growth 600ms, with natural Log/Week growth and no horizontal overflow. The final 390px `outputs/charcoal-log-picker.png` was visually inspected. Final scoped lint and whitespace pass. All checks use synthetic isolated data; physical keyboard/device review remains open.

Developer approved Charcoal quick-entry fields, shared measured App Box growth, persistent Add activity below time rows, occupied-hour moments and a compact separate glass picker. Fields use 12px padding/radius and Bone text. A scoped important background declaration overrides the existing global important transparency rule. Padded fields opt into existing textarea measurement. The overview sheet now receives the same 600ms/easing tokens as opened tools, activating its existing CreationPanel/animateFrameHeight engine; no competing animation controller was added. Reduced motion remains direct.

The picker has two 64px columns/8px gap, selected Hour Orange, other options Bone and selected AM/PM bold Bone. While open, wheels replace the top time button; Done collapses them. Add activity remains below rows after saving. New text in an occupied hour uses the existing moment append path and preserves activity. Draft/date/hour storage and Home guards remain.

Source-CSS regression passes observed dialog height animation with 600ms duration, field fills, glass filter, 8px gap, option colors, persistent action and main-activity/moment preservation. Intermediate checks caught the global transparent override and missing overview growth tokens, both corrected. Final production Webpack build/Vercel TypeScript, scoped lint and whitespace checks pass. Final compiled browser selection uses `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Charcoal capture|Quick capture fields|Today redesign quick|Today drafts|tool consistency' tests/writing.browser.mjs`; results are recorded after completion. Installed Node v24.22.1 and installed Playwright browsers run the isolated fixture outside the sandbox. No private accounts, hosted changes or publication are involved. Phone/native keyboard acceptance remains open. No measured optimization justified additional work.

## Quick capture and Notes cards — 2026-12-13

Additional compiled recovery selection `Today corrections preserve|Today future` passes 2/2: storage quota failure retains current text and failed reads retry honestly; future-task recovery/rescheduling preserves one identity. Total final selected browser cases: 13 passed across two runs.

Approved capture/card follow-up implemented: Bone preview dates, optional Note Title/required Body, automatic account-separated recovery, Close/Save only, removed captions/resize grips, shared Hour/AM-PM Log picker and content-sized collection cards. Pin rules previously reached the card button; scoping to the pin restores the card’s own finish/type. The existing 2/4/6-line excerpt budget is unchanged. Log explicitly selected slots retain original Circle day/hour across rollover, reject occupied slots and leave Home’s current-hour guard intact. No record schema/sync change.

Installed Node v24.22.1: production `next build --webpack` including Vercel TypeScript passes. Scoped ESLint on day-capture/shell has zero errors and the existing unused-underscore warning; whitespace passes. Source-CSS capture case passes. Compiled command `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Quick capture fields|Today redesign quick|Today drafts|Today current-hour|tool consistency' tests/writing.browser.mjs` passes 11/11. Coverage includes five viewport widths, Title/Body Close/reload/save, Bone dates, disabled resize, long versus short card height, chosen hour, offline/retry/account separation, original-day 05:00 saving across 06:00 and three full-tool matrices. Matrices preserve 24px anchors, 660px short-tool floors, 600ms growth and no horizontal overflow. Known ResizeObserver notice occurred without failing this run. Old tests use Body via last textarea and Close instead of removed controls; date assertions read scoped recovery rather than removed captions.

Only isolated synthetic profiles with external traffic blocked were used. Physical phone/native keyboard and developer appearance acceptance remain open; no live account or deployment verification is claimed. No measured optimization justified churn. All prior uncommitted/untracked work remains; no staging, commit or publication.

## Today header, type and direct Note entry — 2026-12-13

Approved revised scope removes Today/full-date headings and Week →. The range opens Week without an added reflection; headings use 28px/700, section navigation 16px/700 and range 16px/400. An accessible calendar-dot returns from another week; within this week today’s marked date remains directly selectable. Arrow SVG tips align with the 24px app-screen gutters and retain 44px targets. On desktop the existing inset/bordered app shell remains, so the inset is measured from its inner edge rather than the browser edge. The earlier 592px section maximum remains.

Direct preview entry now selects editor via the existing reset operation instead of a mount-effect flip. Inspection identified a possible development replay failure: flip timer cleanup plus the one-time initial-open guard can strand the leaving phase. Final Strict Mode, normal-motion journeys confirm visible editor opacity, no stuck leaving phase, correct selected content, editing, saving through Back and reopening at 320/390/1024px. The developer’s original account was not used and its exact pre-fix failure was not captured; this is synthetic regression evidence, not a claim of original-account reproduction.

Final production Webpack build including Vercel TypeScript, scoped lint of dashboard/date rail/writing pages and whitespace check pass. Compiled-CSS browser command: `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Today quiet header|Today redesign quick|tool consistency' tests/writing.browser.mjs` with installed Node v24.22.1 and Playwright browser path. All 11 cases pass: quick journeys at 320/360/390/416/1024px; strict direct-entry cases at 320/390/1024px; full matrices at 360/390/416px. Matrices retain 24px anchors, 660px short-tool floors, 600ms measured growth and no horizontal overflow; Log/Week grow naturally.

Intermediate failures caught stronger legacy font rules and overflow from a viewport-width row inside the centered column; those were corrected and rebuilt. Desktop measurement now respects the existing framed app shell. An initial run was interrupted after a source edit caused fixture HMR. Known ResizeObserver notices occurred during an intermediate run. The refreshed 390px Today screenshot was inspected for hierarchy/material; the isolated fixture shows existing header/navigation rendering limits. No hosted traffic, personal data, commit or deployment. Phone/native keyboard and original-account acceptance remain open. No measured performance issue justified optimization.

## Today glass, white Note titles and pushpin — 2026-12-13

Developer approved this correction after localhost review. Today’s section finish was missing the shared diagonal window wash; it now composes that wash with the existing glass base and includes WebKit blur. The Bone rules now include collection `strong` titles and opened-note review `h2`, covering the “Untitled” fallback without changing stored writing. The pushpin uses a simple outline body and separate stem, centered in its existing 44px target.

Verified with installed Node v24.22.1: `node node_modules/next/dist/bin/next build --webpack` passes including Vercel TypeScript; scoped ESLint for `app/os/today/note-actions.tsx` and `git diff --check` pass. Compiled-CSS browser selection `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Quick note Untitled|Today glass|tool consistency' tests/writing.browser.mjs` passes all five selected cases: actual rendered Today/Notes blur, quick-created untitled collection color and editable body, centered pin target/white-to-Orange state, and six-tool/supporting-view matrices at 360/390/416px. All matrices preserve 24px content/logo anchors, 660px short-tool floors, 600ms growth and no horizontal overflow; Log/Week grow naturally. The opened-note screenshot was inspected for white writing and the clean pin outline. No geometry tokens, evidence, sync or record identities changed.

An initial source-CSS sandbox browser attempt stalled/timed out and was interrupted; the completed verification ran outside the sandbox with installed Playwright browsers and compiled production CSS. External traffic is blocked by the fixture and profiles are synthetic. Physical-phone appearance remains for developer review. No measured optimization was warranted. Work remains uncommitted and unpublished alongside preceding changes. Localhost serves current source at port 3000; refresh `/os/today` for review.

## Seven Today localhost follow-ups — 2026-12-12

The developer approved the concrete seven-item proposal. Local implementation uses Notes’ frame finish on Today, retains checked rows for the shared 300ms response, makes the named header actions and Note words Bone, shares Routine’s extracted creation dialog with quick task/Note/activity capture, replaces Note menus with direct white/Orange pins, and removes the bottom labeled tool links. Quick Close/Escape retain drafts. Existing records, date/hour attribution, account separation, local acceptance and retry remain.

Final Next Webpack build and Vercel TypeScript pass. Scoped ESLint and git diff --check pass. The focused Today day-model, Routine schedule and writing-model selection passes 34/34. The final compiled-CSS selection covers 18 browser cases: five quick-action widths (320/360/390/416/1024), quota/read-error recovery, rendered glass, intermediate completion frames, offline draft/retry/pin isolation, 06:00 destination recovery, three Routine creation widths, Routine failure/retry and account drafts, and three full-tool matrices. Seventeen passed together; the offline Note retry fixture failed in that run and passed on its isolated rerun (1/1), including the new rejected-unpin recovery check. Do not describe the combined run as uninterrupted green.

Rendered stripes verify actual blur on Today and Notes: blurred contrast is less than one third of sharp contrast and the two blurred samples differ by less than 15. Normal-motion samples retain wording and checked state through intermediate fade frames before Done; sampling accounts for the unchanged button engine’s 70ms registration beat. Routine creation restores focus after Escape at 360/390/416px. The tool matrices retain 24px content/logo anchors, 660px short-tool floors, 600ms growth, role typography, 44px header targets and natural Log/Week growth without measured horizontal overflow. The refreshed 390px Today screenshot was visually reviewed, including white headers/body/unpinned icon. Screenshots remain in ignored outputs/today-redesign-*.png and outputs/tool-consistency-*.png.

Intermediate checks caught Orange unpinned icons and header specificity, missing extracted-dialog labeling and focus-close ordering; these were corrected and affected checks rerun. Older test entries were updated to use All notes, Manage and paired-tool navigation after removal of the bottom links. The reduced-motion matrix now lets an already-running header animation finish before testing the next press. Known ResizeObserver notices recur. An initial browser lookup failed at the sandbox default; using the installed PLAYWRIGHT_BROWSERS_PATH allowed the fixture to run. One duplicate browser attempt was interrupted; no acceptance is based on it.

Commands used the installed Node v24.22.1 executable:

```
node node_modules/next/dist/bin/next build --webpack
node node_modules/eslint/bin/eslint.js app/os/creation-panel.tsx app/os/routine-create-panel.tsx app/os/today
node --test tests/today-day-model.test.mjs tests/routine-schedule.test.mjs tests/writing-model.test.mjs
CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Today redesign|Today glass|Today completion|Today drafts|Today corrections|Today current-hour|tool consistency|Routine orange plus|Routine creation keeps|Routine creation drafts" tests/writing.browser.mjs
CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Today drafts" tests/writing.browser.mjs
git diff --check
```

External browser traffic is blocked and profiles are synthetic. No hosted changes, personal records, staging, commit or deployment. Physical-phone appearance, native keyboard behavior and live recovery remain outside this local verification. No measured performance concern justified an optimization pass.

## Today and Week review corrections — 2026-12-12

Developer approved correcting the reviewed local candidate without publishing. Focused model checks pass 52/52. Next Webpack build and its Vercel TypeScript pass; generic tsc retains the existing unresolved cloudflare:workers import. Scoped ESLint reports no errors and the existing unused-underscore warning.

The compiled-CSS browser selection passes 12/12: five 320/360/390/416/1024px quick-action cases, quota/read-error recovery, draft/long-press recovery, future planning/rescheduling, current-hour boundary and three six-tool matrices. Assertions measure a 44px checkbox wrapper, at least 100px task copy, 44px date targets and Goals targets. Reference tools retain 24px anchors, 660px floors for short contexts and natural growth without measured horizontal overflow. A separate isolated compiled audit passed cleared/moment-only Log previews, dated Week headings, current-week return and independent Log entry. Save measured 18px/700, Ink and 52px; screenshots were inspected under outputs/today-corrections-populated-390.png and outputs/week-corrections-390.png.

Intermediate checks exposed 320px min-content overflow; the date-rail parent now shrinks. An earlier source run was interrupted after HMR invalidated the fixture during edits. Screenshot inspection exposed a legacy Day’s record specificity override; the stronger scoped correction and explicit 18px assertion pass the final compiled rerun, 8/8 (five quick-action widths and all three shared-tool matrices). Final build passes again. Log: outputs/today-corrections-geometry-final.log. Known ResizeObserver notices recur. No hosted/device certification, remote record mutation, commit or deployment. No measured performance concern justified optimization.

Commands use the bundled Node executable: next build --webpack; node --test tests/today-day-model.test.mjs tests/week-planning.test.mjs tests/week-app.test.mjs tests/routine-schedule.test.mjs tests/writing-model.test.mjs; CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Today corrections|Today redesign|Today drafts|Today future|Today current-hour|tool consistency" tests/writing.browser.mjs. Logs: outputs/today-corrections-{build,model,final,audit,lint}.log. External traffic is blocked and account data is synthetic. Physical-phone/live recovery remain deferred.

## Today and Week redesign - 2026-12-12

Approved local implementation follows [Today/Week](TODAY_WEEK_REDESIGN.md), from clean main `7e05c50`. No backend schema, migration, hosted setting, live account mutation, commit or deployment is included. Earlier release/device acceptance is deferred.

Initial verification: 52/52 focused Today/Week/Routine/writing model cases passed; Next Webpack build and Vercel TypeScript passed. Scoped ESLint reported zero errors and only the existing unused-underscore warning. Browser checks use synthetic isolated account stores and block external traffic.

New 320/390/416px journeys verified inline task creation/completion, Note save, pin/unpin, reload, future-date attribution, exact-note entry, current-hour Log save and Week entry without horizontal overflow. Additional cases verified all six tool entries at 360/390/416px, failed offline Note save/retry without duplicate entries, local draft recovery, long-press pinning and account separation, future task creation/one-ID rescheduling/reload, and rejecting a stale current-hour destination across 06:00 while retaining text.

Six-tool/supporting-view geometry passed at 360/390/416px: retained 24px logo/content anchors, 660px minimum, shared header/checkbox behavior and no measured horizontal overflow. Week grows naturally for its new overview. Screenshots are generated under ignored outputs/today-redesign-* and outputs/week-redesign-*.

Intermediate failures: corrected the new test’s Note-body accessible name and inherited small-text sizing. An existing bundled-run reload fixture conflicted with existing signed-in bundled-run retirement; its preservation check is now explicitly legacy. Week completion checks exposed Goals collapsing after an edit; the disclosure now maintains its own open state, and a newly added goal opens its steps. Week History return checks now explicitly expand Goals after the full Week view remounts. Older Today carousel-specific tests were replaced with action/date/pin/tool-entry checks rather than retaining retired geometry assertions. Existing ResizeObserver notices remain a known runtime audit limitation.

Final compiled verification: 21/21 selected browser cases pass (18 in the main run and the three updated Week history cases on isolated rerun). Today quick actions/pins/Week entry cover 320, 360, 390, 416 and 1024px. Other selections cover all six tool entry paths, offline Note failure/retry, draft reload, account-local pins/long press, future task rescheduling, 06:00 rejection followed by explicit Use current hour recovery, legacy setup preservation, day-filtered Week steps/history, immediate step/goal completion in normal/reduced motion, and the three-width full-tool geometry matrix. Compiled screenshots were visually inspected.

Commands used the bundled Node executable because the shell's node shim reports no installed runtime:

```
node --test tests/today-day-model.test.mjs tests/week-planning.test.mjs tests/week-app.test.mjs tests/routine-schedule.test.mjs tests/writing-model.test.mjs
node node_modules/next/dist/bin/next build --webpack
node node_modules/eslint/bin/eslint.js app/os/today app/os/week-page.tsx app/os/writing-pages.tsx app/os/routine-create-panel.tsx app/os/circle-os-shell.tsx
CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Today redesign|Today dashboard|Today drafts|Today future|Today current-hour|tool consistency|Routine and Week open|Week day-filtered|Week tasks fade|Week goals share" tests/writing.browser.mjs
CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Week day-filtered" tests/writing.browser.mjs
```

Remaining limits: these are isolated local store/browser checks with external traffic blocked. They do not certify hosted rescheduling/recovery, physical phones, live two-device sync, or every older journey. No measured performance problem justified an additional optimization pass. Test servers close through runner cleanup; no review server is left running.

## Reviewed main delivery - 2026-12-12

The developer authorized stopping localhost servers and committing/pushing all
uncommitted work to main, preserving production gates. The existing tracked
remote is fork/main at Rickie-fiend/the-circle-os; the current production alias
metadata confirms that same repository/main. Both review process trees on
ports 3000 and 3001 were stopped, including their child servers. Other Codex
runtime processes were left running. The reviewed set contains 37 application,
test and document files; ignored environment files, scratch builds, screenshots
and the test-mode review snapshot are excluded.

Authenticated Vercel inspection confirmed Production
CIRCLE_IMPRINT_PRODUCTION_ONBOARDING=1,
NEXT_PUBLIC_CIRCLE_WRITING_SYNC=enabled and CIRCLE_COMBINED_SYNC_PRODUCTION=1.
Separate public-configuration checks matched Supabase auth, the production
project origin and a configured publishable key; values of private secrets were
not requested or recorded. Production host/auth/build gate source is preserved.
No hosted setting was changed. Local review's disabled-sync override is ignored
and does not change Production.

The release verification uses a disposable credential-free production copy with
VERCEL=1, VERCEL_ENV=production, main, production project origin, a synthetic
publishable key, and all three production feature opt-ins enabled. This checks
the hosted-onboarding build path, Vercel TypeScript and the Imprint source-map
runtime trace. Compiled UI checks read that exact build's CSS.

The production-enabled Webpack build, Vercel TypeScript and runtime trace passed.
All compiled review-UI cases passed 16/16; selected compiled app regressions
passed 15/15, including primary actions, six-tool/supporting-view matrices,
offline saved-Note visibility, rapid navigation, Reflect entry and pixel blur.

Production gate/Auth/button model checks passed 29/29; selected synthetic
production-invitation Auth browser cases passed 5/5. The provider selection
passed 16/17 initially: its first 390px case timed out during page.goto while
other heavy checks ran, before the test's writing steps. That exact case passed
on its isolated rerun (1/1); no timeout or product code was changed. The two
synthetic sync-timing cases passed. Lint on all pending JS/TS/test files passed
with the existing shell unused-underscore warning. Whitespace checks passed.
Initial content review found no local private configuration values in the 37
files and resolved all 45 added local Markdown links/anchors.

The release retains qualified device/live-journey gaps and deferred performance
work. In particular, the 30-second writing poll is unchanged; this delivery
does not claim a sync-speed improvement, physical-phone flicker certification
or completion of the broader older onboarding/Note fixtures.

**Delivery outcome.** All 37 reviewed files were committed as `6e2851f`
(`Polish onboarding and Reflect, stabilize saved Note display`) and pushed
without rewriting fork/main. Vercel deployment
`dpl_2E4DFSuo2hsVSV3mTVzoTZ6kDmNj` is Ready with exact matching commit metadata
and the live Ashen alias. Hosted Turbopack compilation and its Vercel TypeScript
build completed successfully. No database migration or hosted setting changed.

On the live alias, Home and Auth callback GETs returned 200. The development
onboarding-preview route returned 404. Signed-out POSTs to Chapter, Log and
shared sync returned the existing empty 503 denial after passing their host
gates. Imprint returned empty 403 without a matching origin and empty 401
with the same origin but no signed-in account, preserving both checks. The
initial smoke expectation of 401 without Origin was corrected to the source's
earlier 403 origin check; no application behavior changed. These probes perform
no authenticated account writes. Production environment inspection after Ready
again confirmed onboarding=1, writing sync=enabled and combined sync=1.

The final content check resolved 47 added local links and found no local
private configuration values in the 37 reviewed files. Git was clean after
the app push and the preview/test listener ports were closed. A following
documentation-only commit saves these observed results. Device acceptance and
broader journey gaps stay explicit; this record certifies delivery and bounded
route/configuration checks only.

## Balanced birthday wheels and selected-year clipping - 2026-12-12

Developer requested balanced Day/Month/Year spacing and fully visible selected
years such as Orange/Bold 2026. Work is local on main at `abf275d`, preserving
all earlier onboarding, Reflect, account and Note changes. No commit/deployment.

Reproduced on the current component/CSS: the picker was 144px wide, giving a
year column 45.328px. Selected 2026 occupied 47.281px and extended 1.953px past
the right clip. Selected 1900 also had less than 0.3px clearance on each side.
The existing tracks were equal, but the cramped four-digit column produced
the visible imbalance and cutoff. The new birthday-only wrapper scopes a
centered responsive 216px group with three equal columns, 12px gaps and tabular
numerals. It preserves selected 18px/700 Orange type and shared wheel behavior;
wake/bedtime and Admin time wheels are not restyled.

New focused cases passed 5/5 with compiled production CSS at viewport widths
320, 360, 390, 416 and 1024px. Each measured 64/64/64px columns and 76/76px
center spacing. Selected 2026, 1900, 1999 and 2000 all retain at least 4px
clearance on both sides of their wheel, with the expected Orange/Bold role.
The 390px case also rejects 29 February 2001, accepts and saves 2000-02-29,
and restores the selected year after Back. The older onboarding journey's gap
expectation was updated to 12px; its whole flow was not rerun or certified.

An isolated credential-free Next Webpack production build, Vercel TypeScript
and focused ESLint passed. Installed Node v24.22.3 and Playwright ran
`node --test --test-name-pattern='birthday columns' tests/review-ui.browser.mjs`
with CIRCLE_PRODUCTION_CSS=1 and CIRCLE_PRODUCTION_BUILD_PATH pointing at the
disposable build. The final 390px picker screenshot was visually inspected.

The port-3001 test snapshot was refreshed with birthday-picker.tsx and the
onboarding stylesheet. A fresh isolated browser then opened that actual Next
preview, reached birthday through the name form, selected 2026 and measured
all three columns at 64px. The main port-3000 preview follows source changes.
No owner records or hosted settings were changed; browser checks use fresh
synthetic contexts. Phone appearance remains for the developer's later review.

## Experience decision and Reflect learning glass - 2026-12-12

Developer requested that Are you still doing it? retain the status choice and
offer Add another experience or Continue, and reported a different/double-blur
appearance on What I’m learning. Work is local on main at `abf275d`, preserving
all earlier UI, single-name and Note changes. No commit or deployment.

Status selection now updates the selected choice without advancing. Both
explicit actions remain disabled until a status is chosen. Continue saves and
opens Wanted Change; Add another saves and opens the next experience picker.
The current save/retry and Back paths are retained. The focused compiled UI
cases passed at 360px, 390px and 416px (3/3), covering failure/retry, selection,
Continue, saved status and adding another entry. Existing broader onboarding
expectations for this step were updated; that whole older journey was not
rerun or certified. An isolated browser also passed both paths on the refreshed
port-3001 Next review snapshot after correcting the scratch fixture's step
number from Wanted Change (6) to status (5).

The initial learning page had one 12px blur owner, not two. At 390px/844px it
used a 670px standalone full-height glass container versus Vision's 346px
compact session. After moving Learning onto the shared session, pixel checks
exposed a separate existing cause of inconsistent appearance: Vision showed
stripe contrast 239 while Learning showed 29 even though both declared the
same blur. The settled-route compositor release selected panels but omitted
opened Reflect sessions. The selector now covers both, preserving route entry
and using the established glass tokens. The learning page retains its heading
and empty-state text in the compact shared session; no discoveries are created.

Final compiled-CSS checks passed 7/7: three six-tool/supporting-view matrices,
three new learning/Vision comparisons, and the existing Reflect overview blur
check. All three detail comparisons had 346px boxes, matching material,
24px padding and exactly one blur owner. Pixel contrasts were Learning
29/28/29 and Vision 30/30/29 at 360/390/416px. Disabling the learning frame's
blur produced 238/239/240, confirming a visible blur effect. The 360/390px
cases use normal motion and 416px uses reduced motion. The overview check
measured 28 blurred versus 236 sharp. An early sharp-control assertion lacked
enough CSS specificity; the final test explicitly confirms the override is
none before measuring. No product defect was inferred from that fixture error.

Installed Node v24.22.3 and the installed Playwright cache ran a disposable,
credential-free Next Webpack build and Vercel TypeScript successfully. The
focused ESLint selection passed. The two browser suites now accept an optional
CIRCLE_PRODUCTION_BUILD_PATH so compiled checks can use an isolated build
without interrupting the developer's active localhost servers. Commands:
`node --test --test-name-pattern='single choices' tests/review-ui.browser.mjs`
and `node --test --test-name-pattern='Reflect discovery uses|Reflect glass matches|tool consistency' tests/writing.browser.mjs`,
with CIRCLE_PRODUCTION_CSS=1 and that build path. The temporary verification
script/build is separate from the running review snapshot.

Both localhost review servers remain available. The port-3001 snapshot was
refreshed with the changed onboarding component, Reflect component and CSS.
Physical-phone appearance and haptics, the earlier live blur report and other
whole-journey gaps remain qualified; these checks certify local Chromium only.
Sync timing, account records, publication behavior and the 06:00 boundary are
unchanged. Next: developer reviews these corrections on localhost when ready.

## Offline Note startup and already-open sync timing - 2026-12-12

Developer approved continuing Note startup investigation and sync measurement,
with personal review deferred. Work remains local on main at `abf275d`, keeping
all pending UI and single-name onboarding work. This follow-up changes tests,
the isolated check runner and owning records only; no new product fix, timer,
transport, hosted account, setting, commit or deployment change was made.

The new production-route check signs in using synthetic signed Auth responses,
creates a Note through the current Notes collection, caches the app, closes its
disposable browser process and relaunches fully offline. Both the cold navigation
and subsequent offline reload must come from the real service worker. At 360px
and 390px, the test samples every animation frame for five seconds after the
saved Note first becomes visible, checks that it never disappears and opens the
editor to verify exact text. This uses compiled Next Webpack production CSS and
the actual Auth/store/components; writing cloud sync is disabled to isolate
startup. It does not certify phone rendering, eviction or a forced crash.

Both production cases passed (2/2). Final arrival measurements were:

| Viewport | Cold restart first visible | Reload first visible | Disappeared frames |
| --- | --- | --- | --- |
| 360px | 473ms | 563ms | 0 / 604 sampled |
| 390px | 1,788ms | 2,199ms | 0 / 601 sampled |

The two modes each cover at least five seconds after first visibility. These
are one final desktop run under local test load, not phone timing targets.
The isolated Webpack production build and Vercel TypeScript also passed.

The new two-context timing case uses the real writing runner, IndexedDB store,
transport and local PostgreSQL fixture. The receiver is already open with an
initial empty inventory. No manual sync, focus/reconnect event, accelerated
clock or direct receiver store mutation triggers recovery. One run measured:

| Boundary from save request | Observed elapsed time |
| --- | --- |
| Local save completed | 32ms |
| Account acknowledgement observed | 858ms |
| Receiver inventory response observed | 29,848ms |
| Note visible in receiver collection | 30,279ms |

These include browser/fixture observation overhead and are one synthetic local
sample, not live network or phone measurements. They establish that the existing
30-second writing poll can dominate already-open recovery even when the upload
is acknowledged in under a second. Source inspection separately confirms
four-second Chapter/Log/shared-record retry polls; those are code intervals,
not measured end-to-end latency for those domains. No latency improvement is
claimed and their live timings remain open.

Focused commands use the installed Node v24.22.3 and Playwright cache:
`node --test --test-name-pattern='already-open receiver' tests/writing-cloud.browser.mjs`
passed 1/1; `node --test tests/writing-provider.browser.mjs` passed 17/17.
`CIRCLE_OFFLINE_TEST_PATTERN='production offline Note collection' node scripts/check-writing-offline.mjs`
selects the new production cases without running the older stale journeys.
The runner still builds a disposable credential-free production copy and
removes its own build/profile directories. Targeted ESLint passed.

Investigation attempts: the default sandbox denied Vite cache writes; the
approved local test ran with the required filesystem permission and its own
cache. The first timing assertion expected an editor although Notes now opens
as a collection. Initial startup attempts reloaded before sign-in finished or
expected the retired entry heading. The final fixture waits for the account
control and leaves the mounted provider before seeding unrelated setup gates.
These were fixture failures, not reproduced product defects. Older full
onboarding/Note journey gaps stay open; no unrelated assertions were removed.

Next: retain the existing Note candidate for later developer review and actual
phone verification. Live measurements should separate save, acknowledgement,
receiver polling and rendering before selecting a production latency change.

## Offline Note readable snapshot - 2026-12-12

Developer approved reproducing/fixing offline Note instability, preserving local
evidence, measuring Note sync and updating the owning records. Work is local on
main at `abf275d`, preserving all pending UI/single-name/checklist changes. No
commit, hosted account, deployment or remote setting change was performed.

A deterministic provider test saves a synthetic Note and holds the next
IndexedDB read. Before the fix, status became refreshing but history was empty
and view null. It failed on the missing saved text. The fix retains only a
snapshot with matching exact inputs and current account scope during refreshing.
Status and version-dependent action guards remain unchanged. Initial empty
loading, read failures, changed inputs and account switches keep their guards.
The provider suite passed 17/17, including failed reads, competing writes,
cross-tab changes and late callbacks across account switches. The regression
also checks that version access remains rejected during the held read; an
additional offline run covers this explicitly. Physical-phone cold reload and
the full Note Page flicker are not yet certified.

An isolated Note sync baseline uses the real runner/store/transport with local
PostgreSQL and synthetic bearer identities. One measured run produced 167ms
local acceptance, 2,271ms account acknowledgement and 917ms fresh-session
recovery after starting the second runner. These wall-clock values include
fixture and expect.poll overhead. They do not measure an already-open second
device's polling delay or live network/Auth latency. No timing target, faster
sync claim or production optimization is inferred. No transport/polling change.

Commands used installed Node v24.22.1 and the installed Playwright cache:
`node --test tests/writing-provider.browser.mjs` (17/17), and
`node --test --test-name-pattern='Note sync baseline' tests/writing-cloud.browser.mjs`
(1/1). The explicit offline pending-read regression passed after adding the
version-access guard assertion. Next Webpack/Vercel TypeScript and scoped ESLint
passed. The compiled-CSS saved-offline-Notes visibility case also passed (1/1).
Broader pre-existing UI verification gaps remain.

Next: verify full offline reload/reopen on the developer's phone and measure
live local-save, acknowledgement and second-session display boundaries. Keep
the phone report open until that actual journey has evidence.

## Manual review UI follow-up - 2026-12-12

**Approval and starting state.** Developer approved the reviewed local
account/control/navigation/Home implementation, focused tests and owning docs.
Work is on `main` at `abf275d`, preserving the earlier five-file checklist work
and the uncommitted single-name production onboarding fix. No commit, deployment,
hosted setting, invitation or personal-record change was made.

**Developer report, separate from this candidate.** The developer reports all
manual checklist tests passed on one phone and a laptop at the live Ashen Home
URL. Exact app build, OS/browser versions and installed-app mode are unrecorded.
This is not two-physical-phone acceptance. The reported creation-to-Home time
was about 100 seconds; first-artwork timing and the exact starting boundary are
unknown. Offline Note flicker, sync delays and different Vision/Athena blur
remain reported defects, not qualified away by the overall pass.

**Implemented locally.** Account forms use 24px phone gutters and retain the
centered desktop maximum. Sign-in uses the animated eye; either setup eye
toggles both password fields. Non-action notices expire after four seconds;
action notices, active progress and inline field corrections remain. Primary
actions/choices use brand Ink with the shared type, size, motion and supported
haptics. Auth, onboarding, Routine creation and declaration actions use the
existing button engine. Single-choice setup saves then advances; custom text
and multiple choices keep Continue. Back preserves editing and access to Add
another experience. Orange shadows are removed throughout Circle OS; the
four named navigation/header surfaces lose their white edge reflections.
Explore shares the outer navigation bar with the rounded Reflect divider.
Home replaces the Imprint title with date/greeting at a 4px internal gap;
Today no longer renders that group. No Chapter payload/version was changed.

**Checks.** Used installed Node v24.22.1 directly and the installed Playwright
cache. The final Next Webpack build and its Vercel TypeScript configuration
passed. Scoped ESLint passed with the pre-existing unused `_` warning in the
shell. Default `tsc --noEmit` still reports the existing `cloudflare:workers`
import; `tsc --noEmit -p tsconfig.vercel.json` passed. Button-model tests passed
11/11 (`node --test tests/button-engine.test.mjs`).

`CIRCLE_PRODUCTION_CSS=1 node --test tests/review-ui.browser.mjs` passed 11/11
at 360, 390 and 416px: save failure/retry, single-choice navigation, preserved
additional experiences, custom text, Ink type/fill, supported haptic dispatch,
connected nav/divider, four-second expiry versus retained actions/progress,
and the 06:00 Home date boundary. Screenshots were inspected after settlement.
Source-CSS checks also passed before the final compiled selection.

Seven selected synthetic Auth cases passed with production invitation settings
(`CIRCLE_TEST_PREVIEW_INVITES=disabled`): one-name retry/resume, account widths,
sign-in eye, inline email errors, timed wrong-password feedback, paired setup
eyes/requirements, and recovery/revocation. No delivered email is certified.

The compiled writing selection passed primary-action comparisons, Reflect
entry and declaration editing at all three widths, rapid navigation and the
Reflect blur pixel check. The initial combined run passed 13/14; the 390px
matrix sampled after its 240ms header animation had expired. Moving trigger
and measurement into one browser task made that isolated case pass.
The final rebuilt selection then passed all three matrices plus rapid
navigation together, 4/4. Added local documentation links/anchors passed 32/32,
and the final diff passed whitespace review. Resting
Note/Deep Thoughts/Habit/Protocol contexts retain the 660px floor and 24px
anchor at 844px viewport height; the six-tool/supporting-view matrix retains
natural growth and no nested overflow. Three compiled Routine creation cases
and saved-offline-Notes visibility passed. Reflect pixel contrast measured
28 blurred versus 236 sharp; this is local evidence, not the live phone.

**Attempts and gaps.** Separate-process loopback blocked the older onboarding
fixture, including a permitted retry. A same-process isolated fixture reached
the journey but both widths stopped at the unchanged birthday-year digit-fit
assertion, before the changed choice branches. The older Note autosave journey
expects a directly open editor and stopped before entering the current Notes
collection. Its full journey remains unverified; it does not establish the
reported offline flicker's cause. The focused new journeys cover changed paths.
Existing ResizeObserver notices recurred in declaration tests. No live sync
latency, physical haptic sensation, physical-phone visuals, complete Home artwork
handoff, or new delivery is verified here.

**Investigation and next action.** Committed styles already include shared
Vision/Athena blur. Source inspection found 4-second Chapter/Log/shared polling
and writing's 750ms debounce/30-second background interval; no transport timing
was changed or claimed to explain the observed delay. Review this local UI on
a phone after separately authorized delivery. Then measure offline Note startup
and local-save/account-acknowledgement/remote-render timings. Broader Imprint,
Week, Today and dial redesigns, Reflect feeling/gratitude shortcuts and palette
exploration are [planning items](UX_IDEAS.md#developer-review-ideas---2026-12-12).

## One name question in production - 2026-12-12

The developer approved extending the Preview single-name behavior to production,
with focused tests and documentation. On `main` at `abf275d`, the local candidate
replaces the Preview-only name gate with `isHostedOnboardingName()` in both the
auth boundary input and the onboarding name-save callback. It follows the
already-approved hosted-onboarding gate. Default Preview invite credentials,
password verification, account isolation and remote authorization are unchanged.
No migration, hosted account edit, commit, push or deployment was performed.

Using bundled Node v24.22.3 directly:

- `--test tests/supabase-auth.test.mjs tests/imprint-preview-gate.test.mjs`:
  18/18 passed.
- With `CIRCLE_TEST_PREVIEW_INVITES=disabled`, `--test
  --test-name-pattern='Production invitation asks|Production accounts with|invite link is scrubbed|successful password recovery'
  tests/supabase-auth.browser.mjs`: 4/4 passed.
- With the default Preview invite setting, `--test
  --test-name-pattern='Preview invitation asks|Preview accounts with|default Preview invite'
  tests/supabase-auth.browser.mjs`: 3/3 passed.
- Scoped ESLint on the three changed product files and Auth browser test, and
  `node_modules/typescript/bin/tsc --noEmit -p tsconfig.vercel.json`: passed.
- `node_modules/next/dist/bin/next build --webpack`: passed with synthetic
  publishable key, production Supabase origin, Supabase auth, Vercel production,
  main branch and `CIRCLE_IMPRINT_PRODUCTION_ONBOARDING=1` supplied to the local
  process. This was a local build, not deployment or live Auth verification.
- `scripts/trace-imprint-preview.mjs` and final `git diff --check`: passed.

At 360px the synthetic invitation saved a password, bypassed the separate alias
form, and reached the first onboarding name question. Empty and whitespace-only
names disabled Continue. An injected Auth save failure preserved the name for
Try again. Retry saved one alias and setup answer, advanced to birthday and
retained that step after reload. At 390px an existing alias started at birthday;
Back and reload preserved the saved name step without another alias write.
The separate legacy alias flow, password recovery/revocation and Preview default
invitation password/reload checks also passed in their selected cases.

The first browser run failed before any journey because Playwright used a
sandbox cache without Chromium. Rerunning with `PLAYWRIGHT_BROWSERS_PATH` set
to the installed user cache passed. Default Node's launcher also failed, so
the bundled runtime was invoked directly. Fixture builds emitted existing
font/asset resolution and bundle-size warnings. No broad optimization was
justified. React review found no added hooks, fetches, state or accessibility
changes. Geometry, immutable content and local-first storage are untouched.
Fresh delivered email, completed-account live return and physical phones remain
unverified. All six live manual tests remain pending; review this local candidate
before separately authorized delivery and a fresh production invitation check.

## Production sync deployment - 2026-12-09

The developer approved committing the reviewed candidate, enabling both
Production settings and pushing fork/main. Remote main matched the local
`a7482a4` base before delivery. Explicitly staged the 16 reviewed source,
test, email and document paths; committed `10dd4cc` and pushed fork/main.
No unrelated files were staged. The first sandbox network/index operations
failed; the permitted Git operations succeeded without changing scope.

Vercel saved and read back `CIRCLE_COMBINED_SYNC_PRODUCTION=1` and
`NEXT_PUBLIC_CIRCLE_WRITING_SYNC=enabled` for Production only. Preview writing
sync remains enabled with its existing branch scope. Production Imprint/auth
settings were retained. Git integration built deployment
`dpl_AMhXLLNC5fHC5Z7VrD7SCGPZV7od` from exact SHA
`10dd4cc9149eb0e5f4a1e13081bb0905d1528a54`; Vercel reports Ready, no alias
error, and the live Ashen alias assigned to that deployment.

On the live alias, `/os` and `/os/auth/confirm` GETs returned 200. Empty
signed-out POSTs to `/os/catalog/chapter-sync`, `/os/log-sync` and
`/os/shared-task-sync` returned 503 with zero body bytes, as the existing
unauthenticated handlers expect. A disabled host gate would return 404.
No token, personal payload or account write was used for these probes.

These checks establish delivery, route availability and signed-out denial,
not authenticated hosted browser sync. A developer-selected inbox is needed
for the first fresh live invitation; no invitation was sent in this delivery.
Fresh password setup/reset/replay, onboarding to Home, second-phone cold
restart/offline restoration, older-record compatibility and remaining release
gates are still open. The goal migration and earlier synthetic/compiled checks
are recorded below. Rollback retains the additive schema and accepted data.

## Production sync activation candidate - 2026-12-09

**Scope and state.** The developer approved production gate implementation,
focused checks, continuity/owning records and Week goal completion migration.
Automatic approval review rejected installing on Preview because it interpreted
the initial approval as verification only. The developer then explicitly said
to install on CircleOS Server. No Preview mutation was performed. Work is local
on main at `a7482a4`, preserving the earlier email-template/document changes.
No commit, push, Vercel setting change or app deployment was performed.

**App behavior.** The production build derives only the exact Ashen live host
after validating the explicit production opt-in, writing-sync setting and
existing production Imprint/auth gate. Chapter, Log and shared client/route
gates reuse that value. Preview/local rules and local-only Protocol history
import are retained. No layout, ratios, motion or personal records changed.

**Checks.** Used installed Codex Node v24.22.3 directly because the default
node shim cannot find its runtime. `node --test tests/imprint-preview-gate.test.mjs
tests/shared-task-sync-database.test.mjs` passed 17/17. The writing cloud database,
transport, sync and compatibility suites plus Chapter and Log database suites
passed 66/66. These include account denial, session revocation, retry, conflicts,
clearing/deletion and attribution coverage.

`node tests/shared-task-sync.browser.mjs` passed the isolated Chromium task,
Habit, Week goal completion/Undo, Protocol, offline reload, lost-response,
conflict and atomic-rollover journey. The first sandbox run failed with
`ERR_NETWORK_ACCESS_DENIED` on its local fixture; the approved localhost-capable
run passed. Four selected `tests/supabase-auth.browser.mjs` cases passed:
invite hash/password/reload, default Preview invite, expired recovery/unverified
denial, and successful recovery/revocation. These use synthetic Auth, not a
delivered email. Existing Vite asset-resolution/chunk warnings recurred.

The default Next Turbopack build stopped producing output and was interrupted.
`node node_modules/next/dist/bin/next build --webpack` compiled and passed
TypeScript, then hit sandbox `EPERM` creating a generated prerender directory.
The localhost-capable/unsandboxed build completed all 31 static pages and passed
`node scripts/trace-imprint-preview.mjs`. Its process environment simulated
Vercel Production/main, production Supabase URL, synthetic publishable key,
production Imprint opt-in, combined-production opt-in and writing sync enabled.
No settings file or hosted environment was modified.

With `CIRCLE_TEST_PRODUCTION_SYNC_BUILD=1`,
`node --test tests/production-sync-routes.test.mjs` passed against those compiled
Next handlers. A synthetic fetch adapter verified exact production-host
acceptance, lookalike/unapproved host denial without network, signed-out denial
without network, correct Chapter/Log/shared RPC forwarding and empty inventory,
upstream owner-denial propagation without private error bodies, Week goal RPC
selection, and closed legacy-history import. Signed-out handlers retain their
existing 503 response. The test skips in ordinary runs without its build opt-in.
Scoped ESLint and diff checks passed. No measured problem justified optimization.

**Hosted migration.** CircleOS Server recorded
`20261209073745 week_goal_completion_sync` using the exact repository SQL. The
installed function body matches after whitespace normalization. A transaction
created random synthetic Auth users/session and exercised the actual installed
RPC under the authenticated role: empty account, complete at revision 1,
identical retry receipt, stale-base conflict, wrong-owner denial, changed retry
denial, Undo at revision 2, inventory recovery and missing-session denial.
The transaction rolled back. Follow-up found zero synthetic goal rows. RLS is
on; anonymous execute and direct authenticated table read/write are denied;
authenticated RPC execute is granted. Security, performance and health issue
checks completed; the new authenticated-definer notice is expected, and the
earlier anonymous event-trigger/leaked-password notices remain recorded.

**Remaining review.** Production writing and combined sync are still off on
the deployed `a7482a4` app. Final candidate delivery/settings require explicit
review. Fresh delivered invite/reset/replay, exact deployed-candidate use,
physical two-phone cold restart/offline restoration, older-record compatibility
and the wider release gates remain open. SQL/local fixtures do not close them.
Keep the additive goal schema and saved records on rollback.

## Production email templates and server readiness - 2026-12-09

The developer approved the two production email bodies, repository copies and
continuity records, then requested a read-only Preview/production sync audit.
On main at `a7482a4`, with an initially clean tree, copied the saved Imprint
Preview invitation and recovery sources into CircleOS Server through the
Supabase dashboard. Only the callback host and Preview account wording changed.
Subjects were retained. Both saved production sources matched the intended
full HTML exactly after dashboard reload. Both target
`https://the-circle-os-ashen.vercel.app/os/auth/confirm` with the one-use
`TokenHash` fragment and the correct `invite` or `recovery` type. The existing
Site URL and callback allowlist were inspected and retained.

The default node shim failed to find a suitable runtime. Using the installed
Codex runtime's Node v24.22.3 directly, `--test tests/supabase-auth.test.mjs`
passed 13/13. This is existing controller/link regression evidence, not proof
of a delivered production email. No fresh invitation, password change, real
account write, browser journey or two-phone sync check was performed.

Read-only catalog queries compared functions, relations/RLS, columns, policies,
constraints, indexes and noninternal application/auth triggers on Preview
`qxlcgruzrrifulnqefag` and production `gcqmblrkpfvjnewzdycj`. All 36 Preview
function definitions match after whitespace normalization. The 25 relations,
109 columns, 59 constraints, 29 indexes, one trigger and 12 policies match;
content service-role grants differ, while sync function grants match.
Both Edge Function inventories are empty. Migration history was inspected;
production's consolidated promotion explains its shorter history.

Vercel reports the live production alias Ready at `a7482a4`. Its project
configuration enables production Imprint but contains no production writing-sync
enable variable. Chapter, Log and shared Routine/Week/Protocol app gates still
exclude production. Neither database has the newer Week goal-completion or
Protocol history import/rollback migrations. The architecture audit records
these gaps and the Supabase advisory findings. Matching SQL is not hosted
production sync acceptance. SMTP delivery, fresh invite-to-Home, reset/replay,
offline retry, second-device recovery and release gates remain unverified here.

No data-safety or geometry invariants were changed. No schema, account, sync
activation, commit or app deployment was included.

## Shared page spacing trial - 2026-12-09

Nine focused compiled-CSS Chromium cases passed. Temporary fixtures measured
24px after the logo bar on Today, Reflect and Explore at 360, 390 and 416px.
The signed-in Explore fixture measured 24px before its first title, between
title and card, and between the card and the following title. Today measured
24px from greeting to card and between its three card rows. Both Reflect
details measured 24px before Back and between Back and the App Box.

The synthetic Imprint setup fixture measured 24px before the completed title
and 24px before the artwork at 360 × 740, 390 × 844 and 416 × 896. It included
the real Home actions and measured the first stack 24px below the art. The
reveal handoff retained its artwork bounds and offline reopening passed.
The separate source onboarding journey passed new persistent assertions for
24px from logo to progress, progress to frame, heading to body and the Home
title/artwork gaps. The visible artwork shape may contain transparent space
inside its measured bounds. The synthetic artwork fixture checks geometry.

The compiled six-tool matrix passed all supporting views at 360, 390 and
416px. Notes, Deep Thoughts, Habit and Protocol rest at the new 660px floor
in an 844px viewport, replacing 670px. Their outer gap is 24px and the internal
forehead remains 24px. Protocol's longer draft and Log grow naturally.
Compact/chapter minimum tokens were retained. The Next Webpack build with
TypeScript, scoped ESLint and diff check passed. Physical phone review and
other browser engines remain open.

## Remove app outlines - 2026-12-09

The synthetic verified-setup Chromium journey passed with added assertions
that the heading after Continue and the completed Home Imprint title have no
outline. Visible focusable Home elements also had no outline after focus.
The existing journey retained its completion retry, artwork handoff, offline
reopen, account isolation and 360/390px navigation checks.

A separate 390px Chromium fixture loaded compiled production CSS and focused
headings, Auth buttons, navigation links, Routine buttons, onboarding buttons,
feeling radios, text areas and selects. All measured `outline-style: none`,
including the feeling radio's enclosing control. These checks used temporary
fixtures. The Next Webpack build, TypeScript and diff check passed. Physical
phone review remains open.

## Solid Ink app background - 2026-12-09

Four focused Chromium cases passed. The navigation fixture used compiled Next
CSS at 360, 390 and 416px. It checked solid Ink (`rgb(25, 24, 19)`) on Today,
Home without a completed Imprint, Reflect, Explore and opened Routine. It also
checked the navigation and tool glass in Routine and Notes. The verified setup
fixture used a synthetic account at 360 and 390px. It checked the completed
Home background, the absence of the panorama and Imprint panel, matching
artwork bounds through the reveal handoff, the Today and Reflect edge artwork,
and offline reopening. The checks used temporary copies of
`tests/writing.browser.mjs` and `tests/imprint-setup.browser.mjs` with focused
background and artwork assertions.

The Next Webpack production build and TypeScript passed. Scoped ESLint
reported the existing unused `_` warning. The browser fixture also logged
existing ResizeObserver notices during resize. Physical phone review is open.

## Shared primary button finish - 2026-12-08

The production Next Webpack build, TypeScript, scoped ESLint and all 14
button engine checks passed. The three final comparisons with
`CIRCLE_PRODUCTION_CSS=1` matched Create habit, Create task, Vision setup
and save, and Deep Thoughts Send at 360, 390 and 416px. They compared the
fill, rim, shadow, radius, label and enabled or disabled opacity. Chromium
verified the six-tool layout at 360, 390 and 416px and the 670px App Box
floor and 24px content anchor at 360 and 390px. Routine retained keyboard
return, draft recovery and failed-save retry. Vision, Deep Thoughts,
Protocol, reduced transparency and the Chapter writing check passed.

Three isolated Auth cases passed, including sign-in and reset appearance,
password setup and a failed name save followed by retry. The localhost
onboarding fixture confirmed the 52px minimum, 18px label, soft rim and
neutral shadow on Create habit and the read-only completion face.

Two broader onboarding cases stopped at the birthday wheel text-fit
assertion. A separate Protocol adoption case matched two copies of the
same title. Those failures were not verified against the baseline in this
pass. Existing ResizeObserver notices recurred. Physical-device review is
open.

## Merge the Preview branch into main - 2026-12-08

The merged Next Webpack build with TypeScript passed. Thirty-eight focused
model and database cases passed. Chromium passed ten Auth cases, including
the four-step password meter, retrying a name save, and returning to the
same account after recovery. Both Imprint setup checks passed, including
exact receipt recovery and refreshing the offline Home document.

Three browser checks against a disposable writing database passed. They
covered choosing the visible Cloud or Device text, offline and stale-copy
guards, lost-reply recovery, long comparison scrolling, and quiet Notes
reconnect. The checks used synthetic accounts and local fixtures.

The 21 compiled Circle OS browser checks covered root swipes, Routine
creation, Reflect, Athena History, Vision, rapid route changes and quiet
offline Notes at 360, 390 and 416px. Retry handled both a local state
write failure and a shared ledger write failure. The latter recovered
exactly one task and one habit. Existing ResizeObserver notices recurred
in some transitions. The production email journey was outside this check.

## Main integration with Routine creation and sync - 2026-12-08

The production Webpack build and TypeScript check passed. Twenty compiled
Chromium cases exercised 360, 390 and 416px root gestures, Routine panel
entry and drafts, Reflect and Athena History. Both earlier Habit draft
recovery cases passed. In the separate synthetic sync pilot, an IndexedDB
failure left the typed task and retry message in the panel. Retry queued
one task. A habit queued independently while offline. Both appeared once
after reload. Existing ResizeObserver notices recurred during some
transitions.

## Week goal completion sync and writing copy selection - 2026-12-08

The developer's two-phone check found that completing a Week goal on A left
it open on B, although step completion synced. The writing comparison still
used separate choice buttons. The goal change adds an independently
revisioned copy and uses the existing account scope, pending ledger and
exact receipt path. The writing comparison uses the visible Cloud and
Device copy text as the two controls.

The shared-sync browser fixture used the actual route and IndexedDB on two
sessions. It verified that a queued check survives reload and reaches the
other session, a stale step change leaves it checked, the step itself stays
open, and Undo reaches both sessions. The revised RPC also passed exact
receipt, stale revision, owner-isolation and legacy-inventory checks. The
focused database and model selection passed 31 tests.

The Preview writing comparison passed four Chromium checks, covering Device
text activation at 360px, Cloud selection by keyboard at 390px, both original
histories, offline and stale-copy guards, a lost reply and retry, and long
comparison scrolling and terminal deletion. Focused lint and the
Preview-configured Webpack build with TypeScript passed. Hosted and
physical-phone verification of these changes remains open.

## Manual phone review and local Imprint follow-up - 2026-12-06

On protected Preview, the developer reported that the selected feeling
returned to a dash after browser reopen, Creating your Imprint… took over
two minutes, and direct Notes entry showed the background only after visiting
Home. Offline reload retained the Imprint, and signing in again retained both
the artwork and the habit. The stable Preview was at `5d42e8f` when the report
was reviewed.

In the local candidate based on `5d42e8f`, the unsubmitted dial value now
survives a browser reload in the account's device storage. Continue commits
it through the existing setup flow. Direct Notes entry loads the saved artwork
independently of writing activity loading. Verified-account timing measures
cover artwork requests, transfer and decode, and time until the reveal can
start. The existing first-frame measurement remains available at the surface.

With `CIRCLE_TEST_IMPRINT_PREVIEW=1`, the compiled Chromium setup fixture
passed dial selection and reload before Continue, exact completion retry after
a lost reply, saved Imprint on reload with remote requests blocked, fresh
same-account artwork recovery, and direct Notes entry in a new context with
the render endpoint blocked. The same check exercised the exact record on the
account and the conflicting-account setup path. In that synthetic still-image
run, the first visible frame followed the saved feeling by 161 ms and the
retry reached Home in 147 ms. The browser check used fixture artwork. Separately,
the local renderer took 22.77 s for one synthetic recipe, with 11.97 s of
geometry and 10.80 s of lighting. The Home and reveal responses were 4.21 MB
and 4.46 MB uncompressed. These runs leave the reported hosted phone delay
unexplained. Scoped ESLint passed. TypeScript still reports the existing
unresolved `cloudflare:workers` import in `db/index.ts`.

The developer approved pushing the exact four changed files to the fork's
`paing-branch`. A Preview-configured local Next.js Webpack build passed,
including its TypeScript check and the Imprint renderer trace script. Vercel
marked `c6e6429` Ready and the stable protected alias resolved to its deployment
`dpl_8R5Xf59Lu7bMjPc7C15AmHHV5sou`. Protected smoke requests to `/os`,
`/os/auth/confirm`, and `/os/today` returned HTTP 200. Physical-phone dial
reopen, direct Notes artwork, and timing from Continue to first visible
artwork and Home are pending.

Writing steps 2.1–2.4 and phone review steps 3.2–3.4 passed in the developer's
run. Writing 2.5–2.6 and the fresh second-phone recovery in 4.4 were untested.
The Today and Explore gaps missed root swipes. Week-to-Routine completion
and offline Undo passed; rename propagation lagged and Record displayed the
earlier name. The developer reported a color difference in one unidentified
Imprint area. [Manual review queue](MANUAL_REVIEW_QUEUE.md)

## Preview password setup controls - 2026-12-06

The local candidate uses one Ink bar with Orange fill, four password rules,
and white visible or Orange crossed-out controls for both fields. Compiled
synthetic Chromium verified the position of the bar at 360px, all four fill
increments, deleting and entering a complete value at once, the eye and
slash states, reduced motion, and independent visibility. It also verified
the shared unboxed errors, focused correction, blocked invalid submissions,
and plain-text sign-out. Invitation and recovery still completed in the
fixture. The final run passed all eight focused browser cases and 13 Auth
unit tests. Focused ESLint and diff checks passed.

The broader browser run passed 17, failed two, and skipped 13 production-only
cases. Both failures also occurred on untouched `3ca2713`: the account-header
fixtures at 360px and 390px expected a Day One dialog. TypeScript reported the
same unresolved `cloudflare:workers` import in both checkouts.

At the developer's request, the password change was pushed as `c3af479` on
`paing-branch`. Vercel marked `dpl_6xrnfTf7fbp78RmqWE2ii9i6wg6D` Ready and
assigned the stable protected Preview URL to that commit. Both `/os` and
`/os/auth/confirm` returned HTTP 200 on that URL. The updated form still
needs hosted visual review from a fresh email and a physical-phone check.

## Local sign-in redesign - 2026-12-06

Node 24.22.1 ran `node --test tests/supabase-auth.test.mjs` with 13 passes.
The six selected cases in `tests/supabase-auth.browser.mjs` passed in Chromium
using the compiled Vite fixture. The first run could not reach loopback under
the sandbox. Sign-in and reset rendered at 360, 390 and 1280 pixels, with
Bone focus and caret colors and a visible email field at least 44 pixels high.
The fixture verified invitation, password and alias setup, reset request and
recovery, expired links, and the invalid configuration state. Supabase
responses were synthetic. Hosted email delivery, the reported Preview reset
failure and review on a physical phone still need verification.

After approval, the invitation and recovery bodies were saved in Supabase
Imprint Preview. Reopening the invitation and reloading recovery showed the
saved Circle OS copy and the expected invite and recovery callback types.
The hosted template check did not involve sending email or using a one-use
link. The signed-out web deployment was still `a90ae8e` on `paing-branch`.

The first redesigned deployment `d6061e5` revealed two CSS conflicts in
Opera: a shared input rule erased the border, and a public footer rule
padded the help area. The six focused synthetic tests passed again after
the fix. Vercel assigned the stable protected Preview alias to `551bab6`.
In Opera, sign-in and reset had an Ink field fill, a visible neutral
border and Bone caret. The email field measured about 53px high at the
browser's current zoom, the help area had no footer padding, and Forgot
password followed by Back to sign in returned to the form.

The follow-up `4b8514f` passed all six focused Chromium cases again.
At 360, 390 and 1280 px, keyboard entry into email and password kept
the same border and caret, added no outline and tinted the field fill.
The primary and secondary buttons shared the App Box fill, rim and shadow
and measured at least 44 px tall. Once the stable Preview alias pointed to
`4b8514f`, Opera confirmed the same typing behavior and both button finishes
on sign-in and reset.

The approved error-notice follow-up `aa2bec4` passed seven focused synthetic
Chromium checks. At 360, 390 and 1280 px, the wrong-password message kept its
wording and shared the panel glass and rim. A single live region persisted
through sign-in. The decorative 24px white square with an Orange
exclamation mark was hidden from the accessibility tree. Reset confirmation
remained plain text. Hosted Opera reproduced and visually verified the same
wrong-password notice after Vercel assigned the stable Preview alias.

The email-validation correction `e0067b3` passed eight focused synthetic
Chromium cases. At 360, 390 and 1280 px, sign-in and reset showed the glass
message for an address without an `@`, focused the email field, and set
its accessibility error association. Both request counters stayed at
zero until a valid address was submitted. The corrected address reached
the synthetic sign-in and reset endpoints. Hosted Opera confirmed the
warning, focus and appearance on both forms, and the notice cleared
when the address was corrected.

The approved local styling follow-up passed eight focused Chromium cases.
At 360, 390 and 1280 px, the invalid-email and wrong-password notices had
no panel border or fill. The Orange exclamation mark in its white square
remained visible. Forgot password and Back to sign in had no underline,
border or fill. The checks verified at least 44 px of button height,
keyboard focus on Forgot password and navigation in both directions.

All eight cases passed again on the `3ca2713` Preview candidate. The hosted
Opera check confirmed the missing-`@` notice had no fill, border or shadow
and retained the Orange and white icon. Both recovery actions were 44px
high with no underline, border or fill. The actions opened reset and
returned to sign-in.

## Preview password reset email - 2026-12-06

The developer received an invite, reported that it opened sign-in, and also
reported that a reset link failed. Hosted Auth confirmed the test account
had a verified email and no password. The isolated Imprint Preview Reset
password template used the default Supabase confirmation URL. With developer
approval, its link was updated to the protected Preview callback using the
one-use recovery hash. The subject and copy stayed the same. The new link
persisted after reloading the dashboard. The 13 focused Auth tests passed,
and hosted Auth returned HTTP 200 for a fresh reset request for that account.
The developer reported opening the new reset email and landing on the Circle
OS sign-in form. The password step was still blocked. The cause remains open.
The developer deferred the [manual review queue](MANUAL_REVIEW_QUEUE.md)
until the end-to-end Preview sign-in journey is complete. Fresh invitation,
password setup, normal sign-in, and password recovery still need verification.

On the approved follow-up, the hosted Preview callback returned HTTP 200.
Supabase accepted a new reset request for the confirmed test account. Gmail
received the Preview-branded message. Its one-use recovery code targeted
the protected callback. Clicking the email link in Opera opened Set your
password and cleared the code from the address bar. A new invitation sent
from the Imprint Preview dashboard to a separate test alias also arrived and
opened Set your password. Both hosted email clicks used the existing Opera
profile. The previous reset failure was not reproduced and its cause remains
open. No code or hosted configuration change was needed for these results.

All 13 Auth unit tests passed. On the `3ca2713` Preview checkout, four focused
synthetic Chromium checks passed for the two invite formats, expired recovery,
and successful recovery. The browser runner needed the installed Playwright
browser path and loopback access. A read-only hosted Auth check confirmed the
fresh invited account was confirmed and had saved a password. First sign-in,
password replacement and replay checks remain open.

## Signed-out session access - 2026-12-05

On the protected Preview, disposable-account sign-in, refresh rotation and
fresh recovery of a Log record passed. Global sign-out denied the refresh
token and the guarded Log route. The old access token still read and wrote
through the writing RPCs with about an hour until token expiry. Cleanup
removed all five disposable accounts and found zero rows across 19 checks.

Two follow-up Edge runs completed and reopened Week-to-Routine steps after
offline queueing and an exact lost-reply retry. The database showed revision
4 and open status in both runs. One browser verification poll returned HTTP
401. The previous deployment `c4bbcce` loaded through authenticated Vercel
access while the stable Preview alias stayed on `a90ae8e`.

Against the unpatched local database, the new authorization regression failed
because a missing session claim could still read records. With the migration,
40 focused PGlite tests passed. They cover the revoked-token read, saved retry
and pending write cases, explicit expiry, mismatched ownership, and recovery
in an active session. The writing, resolution, Chapter, Log, Imprint and
shared Routine/Week/Protocol suites passed with session checks enabled.

The disposable `circle-sync-revocation-local` stack used actual Supabase
Auth, Postgres and PostgREST. Before applying the migration to that database,
a signed token still read and wrote after global sign-out. After applying the
migration, the same token was denied on inventory, an exact replay and a new
save. A fresh sign-in recovered both saved records and the exact receipt. A
local sign-out blocked that device while another verified device still read
and saved. Cleanup found zero users, sessions, writing heads and receipts.
The disposable containers and volumes were removed. Scoped ESLint and the
diff checks passed.

The approved hosted recovery check used the isolated CircleOS Imprint Preview.
Supabase recorded the reviewed migration as
`20261205003732 require_active_sync_session`. The installed function body
matched the repository migration. A disposable confirmed account signed in
through Supabase Auth, started with empty writing, and saved one synthetic
Note. After normal sign-out, a separate verified Auth session recovered the
exact Note and original save receipt through the writing API. Cleanup found
zero users, identities, sessions, writing heads and receipts for the test
account.

A separate regression ran against the installed Preview database with
synthetic Auth session rows. An active session saved one Note and read its
receipt. After removing that session row, the writing inventory, receipt
lookup and pending save returned SQLSTATE `42501`. The other active session
and a newly created session read the same Note and receipt. The test rolled
back its transaction, and a separate query confirmed zero users, sessions,
writing heads and receipts for the fixture. This covered the hosted database
authorization boundary.

On the protected Preview at `a90ae8e`, two separate Edge contexts at 390 × 844
signed in to the same disposable account. The writing API accepted a
synthetic Note and both signed-in sessions retrieved it. After the first
browser used Circle OS **Sign out**, hosted Auth confirmed local sign-out
and reload returned to sign-in. A read-only query found the signed-out Auth
session gone and the second session and fresh sign-in session still present.
The second session retained writing access, and the fresh sign-in recovered
the exact Note and original receipt. Cleanup found zero users, identities,
sessions, writing heads and receipts for the account. Direct writing API
revocation after hosted sign-out remains unverified.

## Combined protected Preview rehearsal - 2026-12-05

Vercel reported the protected `paing-branch` deployment Ready at `a90ae8e`.
The stable branch URL resolved to that deployment and unauthenticated
requests redirected to Vercel SSO. The combined flag was scoped to this
branch and the rehearsals used the existing isolated Imprint database and
disposable accounts. No migration was applied.

The authenticated deployed Chapter, Log and shared-sync routes accepted and
replayed synthetic saves. A fresh sign-in recovered the exact Chapter
edition and page, dated Log entry, completed Week review and sealed Protocol
evidence. The writing RPC recovered a Note and Deep Thought with their exact
text, and the Imprint RPC recovered completed setup and its habit. The
control account was isolated, older Protocol imports were rejected on the
hosted route, and after deletion the old disposable token was denied by all
three deployed sync routes and by writing and Imprint RPCs.

The rendered Edge run at 390 × 844 timed out on Week-to-Routine Undo on the
first pass. A fresh-account repeat showed the Undo reaching the hosted route
and receiving the next revision, followed by the shared Week step, Imprint
habit and standalone Routine task checks. The first timeout remains open.

The writing browser checks used the current Notes and Deep Thoughts controls.
A saved Note and a submitted Deep Thought appeared in a separate authenticated
session. An unfinished answer remained in the originating IndexedDB ledger
and the control account had no writing. The shared-task browser journey
covered offline pending work and lost-reply retry. Cleanup removed four
disposable accounts and the withdrawn Chapter fixture. A scoped query found
zero remaining rows across 22 Auth, sync and catalog checks.

The previous build still redirects to Vercel SSO. Switching the Preview alias
back, invite inbox delivery, fresh onboarding from the message, installed-app
updates and the two-phone check remain open.

## Combined Preview local verification - 2026-12-05

Next.js Webpack built with synthetic settings for the protected Preview,
including the combined opt-in, Imprint onboarding and writing sync. Scoped
ESLint and 17 focused gate and database tests passed. Gate cases covered
production, another branch, the wrong Supabase project, missing opt-ins,
missing writing sync, other hostnames and the existing localhost pilots.

A smoke check called the built Chapter, Log and shared-sync POST handlers.
They returned 404 on other hosts, rejected requests without sign-in, and
forwarded authorized requests on the exact Preview host to the expected
RPC with a private, non-cacheable response. The shared route rejected older
Protocol import on the Preview host. Auth and RPC responses were mocked.
The existing local Edge shared-sync fixture passed task, habit, Week and
Protocol recovery, including atomic rollover. Hosted all-domain recovery,
operating checks and phone acceptance remain open.

The same verification passed on the isolated `af1bdcf` candidate with the
23-path overlay. Webpack used the existing dependencies and warned that its
trace root was the parent workspace because both directories have lockfiles.
The Imprint trace script passed. The focused suite used local fixture copies
and an in-memory database, and Edge served the candidate source. The compiled
handler smoke checks again used mocked Auth and RPC responses. The review
patch passed a reverse apply check against the candidate.

## Local Protocol history rollback - 2026-12-08

The disposable database test scoped rollback to one approved batch, forced
an interruption before commit, verified repeated rollback, and replayed the
original operation and a new operation for the revoked phase. The unrelated
accepted phase survived. A Chromium fixture exercised the actual app route
and shared sync ledger with a disposable PGlite database. A fresh session
recovered the imported words before rollback. After rollback, the source
and stale device kept their respective original wording, other sessions lost
only the revoked account copy, and a control account stayed isolated.

The database test restored a synthetic pre-import snapshot into an independent
PGlite instance and matched the existing history and retry receipt. It also
verified the wrong-account plan denial and denied direct authenticated calls
to the private unchecked handler and operator rollback. The focused suite had
15 passes, with the strengthened rollback case rerun separately. Focused
ESLint and the final Preview-configured Webpack build with TypeScript passed.
The compiled-CSS six-tool checks passed at 360 and 416px, and at 390px on
isolated retry after the Notes header animation check missed its 240ms
animation on the first run. Note, Deep Thoughts, Habit and Protocol measured
the 670px floor and 24px body anchor without an inner scroller at 360 and
390px.

The rendered follow-up used Next Webpack build `io51R-mrfLJ9RUZhVkcn2`
and disposable loopback Supabase Auth, PostgREST and Postgres. The fixture
used `CIRCLE_SHARED_TASK_TEST_HISTORY_DB_CONTAINER` to seed approved phases
for a disposable account. In the first run the exact lost-reply retry,
second-device recovery, archive, batch rollback, repeat rollback, rejected
stale replay and preservation of both originals passed. A cached-session
assertion timed out reopening Protocol after rollback. The fixture now checks
the cached session from its already-open Past phases page, and closes two
completed browser sessions before the final checks. The full Chromium rerun
passed at 390 × 844. Both source devices showed their own original wording
after rollback. Cached and fresh sessions showed the rollback notice and
the unrelated undated phase, with the revoked account copy absent. A repeated
rollback removed zero rows and replay of the original operation returned
`history-revoked`. Cleanup found zero users, sessions, approvals, imported
phase heads and receipts before removing the disposable stack. Real backup
restoration remains outside this rehearsal.

## Older Protocol history import pilot - 2026-12-04

The Next.js 16.2.6 Webpack build `j7mX_KeR_SbDkDV5k2Spx` ran the
[rendered history import journey](../tests/shared-task-sync-live.browser.mjs)
in Edge at 390 × 844 with disposable localhost Supabase Auth and PostgREST.
The app used `NEXT_PUBLIC_CIRCLE_PROTOCOL_HISTORY_IMPORT=1` with the loopback
shared sync pilot. `CIRCLE_SHARED_TASK_TEST_HISTORY_IMPORT=1` selects the
journey. The local stack applied the
[history migration](../supabase/migrations/20261204095032_protocol_history_import.sql).

- Preview and cancel created no account records. Confirm showed the account
  and queued three older phases, including one archived phase. The origin
  draft and active phase stayed local. Pending state survived reload and a
  lost reply retried the same operation.
- The account kept one copy per ID. A competing browser retained its own
  copy, and a device that joined later retained its differing record before
  showing the account copy. A fresh sign-in showed the dated seal and check,
  the missing wording label and an undated phase with unavailable dates.
- Removing a recovered phase synced its archive marker. A stale import
  attempt could not make that phase visible again. A control account had no
  recovered phases and was denied access to the owner's operation.

The shared-sync browser fixture passed. Across the focused database and model
checks, 38 tests passed, including observed evidence with a missing duration.
Scoped lint and diff checks passed. After cleanup the local database had zero
test users, sessions, imported phases or shared receipts. Real-history import,
integrated recovery and physical-phone checks remain pending.

## Hosted Week review Protocol rollover - 2026-12-04

The isolated Imprint Preview retains the
[Week Protocol migration](../supabase/migrations/20261204084416_week_protocol_sync.sql),
recorded there as `20261204092904 week_protocol_sync`. The shared RPC allowed
authenticated callers and denied anonymous execution. The localhost
Imprint-enabled Next.js 16.2.6 Webpack build `1PKrBCdMWiimcmEBXL70o` ran the
[Week browser journey](../tests/shared-task-sync-live.browser.mjs) in Edge at
390 × 844 with real hosted Auth and PostgREST. The build and 35 focused tests
passed.

- An unfinished review resumed locally. Two sessions finished offline. The
  accepted review and phase survived reload, a dropped reply and an exact
  retry. The competing copy stayed in its browser. A fresh sign-in restored
  the original Circle week, timestamp, full agreement and missed-day answer.
  Opening History kept the saved records and did not replay the local Week goal
  or step.
- Reviewing on the unsealed final day moved the previous phase to Ended and
  started the next seven-day phase. The control account saved reviews with a
  local draft and a separate older active phase, keeping those phases intact.
- Before cleanup, the owner had two reviews and two phases. The control had
  two reviews and zero phases. The two accounts had seven shared receipts.
  Cleanup verified zero fixture users, identities, sessions, reviews, phases,
  shared receipts, Imprint setups and Imprint receipts.

Older phase recovery, integrated account recovery and physical-phone checks
remain open.

## Week review Protocol rollover - 2026-12-04

The Next.js Webpack production build passed. Edge at 390 × 844 used disposable
local Supabase Auth and PostgREST with the
[Week Protocol migration](../supabase/migrations/20261204084416_week_protocol_sync.sql).
The rendered Week review resumed before finish and recovered the offline save
after reload. A lost reply retried the same operation. The accepted review and
one new phase restored on fresh sign-in. The competing device kept its review
words and phase changes in its own ledger. Week History showed the original
review time and created no new records. The full agreement and missed-day
answer survived beyond the Protocol editor's limits. A final-day phase without
a seal appeared as ended. The device-only draft and older active phase stayed
in place while their Week reviews synced. The Week-created goal and step stayed
on the originating device.

The isolated Edge fixture passed with the production route and an in-memory
database. It verified that a pending phase edit goes before the rollover and
a later edit to the new phase waits for it. It also checked exact retry,
competing edits, fresh-session recovery and account separation. The rendered
direct and Explore Protocol regressions also passed with local Supabase Auth
and PostgREST. The focused database and model suite passed 35 tests, including
transaction rollback, owner checks and a final seal retaining its existing
completed revision. Scoped ESLint and diff checks passed. The local database
had zero fixture users, Week reviews, Protocol phases, or receipts after cleanup.
The new migration still needs an isolated hosted rehearsal. Older device-only
phase migration, integrated recovery and physical-phone acceptance remain open.

## Protocol template start sync pilot - 2026-12-04

All 44 focused tests passed. The [migration](../supabase/migrations/20261203215243_protocol_template_sync.sql)
tested exact retry, rejection of changed template provenance or terms,
malformed answers, cross-account denial, and duplicate starts competing
with both template and manual phases. The isolated Chromium fixture passed
its manual Protocol and earlier sync checks. TypeScript and scoped lint passed.

`CIRCLE_SHARED_TASK_TEST_PROTOCOL_TEMPLATE=1` selects the rendered
[two-session journey](../tests/shared-task-sync-live.browser.mjs). It passed at
390 × 844 with a synthetic catalog response and disposable local Supabase Auth
and PostgREST. An earlier fixture used the wrong duration selector. The final
run verified explicit Start, offline reload and a lost reply. Two different
template versions and answers competed. The second session restored the
first accepted version, kept its own answer in IndexedDB, and displayed the
fixed terms and original answer. Checks, Undo and the final seal reached the
other session. The control account used Open Protocol to return to its existing
draft and its sync inventory stayed empty. Cleanup found zero test accounts,
phase records or receipts before the disposable stack was removed. Existing
GoTrue client notices recurred. Hosted and phone checks remain open.

## Protocol phase sync pilot - 2026-12-04

All 45 focused tests passed after correcting two JSON expression precedence
errors in the [migration](../supabase/migrations/20261203093634_protocol_phase_sync.sql)
and a stale Protocol footer assertion. The checks covered phase history,
next-day wording at 06:00, exact retry, account denial, and rejection of a
delayed competing start even after the first phase ended. The isolated
Chromium store fixture passed and checked the retained competing copy.

The rendered [two-session journey](../tests/shared-task-sync-live.browser.mjs)
passed at 390 × 844 with local Supabase Auth and PostgREST. Use
`CIRCLE_SHARED_TASK_TEST_PROTOCOL=1` to select it. It verified the draft stayed
local, an offline-started phase survived reload, a dropped acknowledgement
recovered, the other device converged on the accepted phase, checks and Undo
restored, and the one-day final seal arrived with the completed phase. The
three-day case retained first-day wording after a term edit, showed the edit
on the next Circle day, then recorded an early ending in Phases. A separate
control account stayed empty. An earlier run missed the transient seal reward
during navigation. The final run checks the durable seal. TypeScript, scoped
lint and diff checks passed. Cleanup found zero test accounts, phase records
or receipts before the stack was removed. Existing GoTrue client notices
recurred. Hosted and physical-phone checks remain open.

## Completed Week review sync pilot - 2026-12-03

All 32 focused tests passed. The [migration](../supabase/migrations/20261203092230_week_review_sync.sql)
verified exact retry, competing same-week saves, original week and timestamp,
independent weeks and account isolation. The isolated Chromium fixture also
verified reload, the retained competing and older device-only copies, and
the existing Week-step and Routine sync regressions.

The rendered test passed at 390 × 844 against disposable local Supabase Auth
and PostgREST. `CIRCLE_SHARED_TASK_TEST_REVIEW=1` selects it in the
[shared sync suite](../tests/shared-task-sync-live.browser.mjs). Two sessions
finished through the explicit Workshop entry while sync was blocked. The
first session resumed its unfinished draft after reload, then recovered the
completed review and an exact retry after a lost reply. The second session
retained its local copy. A fresh same-account session displayed the accepted
review and original recording time in Week History, with empty goal, step and
Protocol records. The control account showed empty History. The browser
fixture shifted calendar reads by one week while leaving the Auth clock
alone. An earlier run hit a selector race as Continue advanced the Page.
Vercel TypeScript, scoped ESLint and diff checks passed. Existing GoTrue client
notices recurred. Cleanup found zero users, Week reviews or receipts before
the disposable stack was removed. Hosted and physical-phone checks remain open.

## Routine template sync pilot - 2026-12-03

The focused migration, adoption, Routine schedule and Week selection passed
27/27. The [template migration](../supabase/migrations/20261203090814_routine_template_sync.sql)
rolled back a malformed group and passed exact retry, cross-account denial,
re-adoption after stopping all items, and duplicate prevention across catalog
versions. The rendered template test uses
`CIRCLE_SHARED_TASK_TEST_TEMPLATE=1` in the [shared sync test](../tests/shared-task-sync-live.browser.mjs).
It passed at 390 × 844 with two sessions on one disposable Supabase account
and a separate control account. The synthetic catalog response supplied an
exact edition, while Auth and the sync exchange used the local stack. Preview
saved nothing. Both sessions added while sync was blocked. The first group
survived reload and a lost reply. The second session restored its edition,
answers, schedule and two items, and retained its own competing answer in
IndexedDB. Both checks appeared in the other session and both Undo saves
reached the account.
Stopping the habit kept the task active. The control account stayed empty.
Vercel TypeScript, scoped ESLint, the existing isolated Chromium regression
and diff checks passed. Cleanup found zero test accounts, group heads, item
heads or receipts before the disposable stack was removed. Existing GoTrue
client notices recurred. Hosted and physical-phone acceptance remain open.

## Routine habit sync pilot - 2026-12-03

The focused shared-task database, Routine schedule, Week model/history and
Imprint setup database selection passed 22/22. It covered the three schedule
modes, dated revisions, retained wording, retry, stale Undo and archive,
confirmed Imprint habit ownership and account isolation. The schedule model
checked local 05:59 and 06:00 attribution. The pilot migration is
[Routine habit sync](../supabase/migrations/20261203081256_routine_habit_sync.sql).
The isolated Chromium fixture passed against the sync route and disposable
PGlite. Separate browser profiles verified IndexedDB recovery, a lost Undo
reply, the retained competing habit check, exact retry and account isolation.

The [rendered browser journey](../tests/shared-task-sync-live.browser.mjs)
passed at 390 × 844 in Chromium with disposable local Supabase Auth and
PostgREST. With `CIRCLE_SHARED_TASK_TEST_IMPRINT=1`, the same onboarding
habit appeared once, accepted a check and cleared it from the other session.
The manual habit survived offline reload, recovered its lost reply, and
restored its action, cue and identity. The new habit passed Once, Daily until
stopped and Daily for a period. Pago Pago and Kiritimati sessions recorded
two Circle days. Routine Record kept the earlier wording after rename and
archive, and Undo changed only the later day. The separate control account
stayed empty. The same run passed the Week-to-Routine and standalone task
journeys. Earlier attempts hit a loopback timeout and a nested schedule test
locator. Existing multiple GoTrue client notices recurred. Vercel TypeScript,
scoped ESLint and `git diff --check` passed. Cleanup found zero test users,
task heads, habit heads, Imprint setups or shared receipts. The disposable
stack was stopped and removed. Hosted and physical-phone acceptance remain
open.

## Standalone Routine task sync pilot - 2026-12-03

The focused database, Routine schedule, Week app and Week history tests
passed 20/20. The new database case exercised a Once completion and Undo,
independent dates for a daily task, preservation of the original words after
a rename and schedule change, exact retry, stale-update rejection after Undo
and archive, and cross-account denial. The migration applied on disposable
local Supabase. TypeScript with `tsconfig.vercel.json` and scoped ESLint passed.

Focused tests ran with `node --test tests/shared-task-sync-database.test.mjs
tests/routine-schedule.test.mjs tests/week-history.test.mjs tests/week-app.test.mjs`.
The standalone [migration](../supabase/migrations/20261203063936_routine_task_sync.sql)
ran after the original Week task migration.

The [rendered browser journey](../tests/shared-task-sync-live.browser.mjs)
passed 1/1 in 390 × 844 Chromium with local Auth and PostgREST. Week-to-Routine
sync passed in the same run. A saved standalone task survived reload with
sync blocked, arrived once in the second session, completed as Once, and
reopened with Undo. The test changed it to Daily until stopped, then Daily for
a period. Browser sessions in Pago Pago and Kiritimati recorded distinct
Circle days without changing the clock used by Auth. The earlier wording
remained in Routine Record after rename, Undo affected only the later date,
and archive preserved the earlier check. Hosted and physical-phone checks
remain open. The existing multiple GoTrue client notice recurred.

## Circle OS screenshot set - 2026-12-03

The approved [gallery](../artifacts/circle-os-screenshots/index.html) indexes
98 PNGs at a 390 × 844 Chromium viewport. The capture includes
invited sign-in and password reset, the Imprint setup questions and
conditional screens, Home, Today, Reflect, Explore, and the six daily tools.
The tool set shows representative editors, saved entries, histories, and
empty states. Explore shows sample Chapter, Habit template, Protocol template,
and Article publications.

The onboarding capture used the local Next app and its Imprint renderer.
The automatic handoff timed out in Chromium. Home was reopened with a
completed sample profile and the generated artwork. The other member
screens used the repository’s isolated browser fixtures with the product
components and styles. Catalog and account data were synthetic. Capture checks
confirmed the PNG dimensions and reviewed the visible screens. Hosted auth
and email, internal admin pages, legacy flows, and physical phone behavior
were outside this capture.

## Rendered Week-to-Routine sync check - 2026-12-03

The [local browser test](../tests/shared-task-sync-live.browser.mjs) uses two
independent 390 × 844 Chromium profiles for the same disposable account and
a third profile for a separate account. It signs in through local Supabase
Auth and uses the rendered Week and Routine controls. It seeds only the
prerequisite Chapter runs and creates the task records through the app.

Run `node --test tests/shared-task-sync-live.browser.mjs` with a disposable
Supabase stack that has the repository migrations. Start the local Next app
with Supabase Auth, the loopback Supabase URL and publishable key, and
`NEXT_PUBLIC_CIRCLE_SHARED_TASK_SYNC=pilot`. Set
`CIRCLE_SHARED_TASK_TEST_APP`, `CIRCLE_SHARED_TASK_TEST_SUPABASE`,
`CIRCLE_SHARED_TASK_TEST_PUBLIC_KEY` and `CIRCLE_SHARED_TASK_TEST_ADMIN_KEY`
for the runner. The runner creates and removes its own synthetic accounts.
Both endpoints must be on loopback. The runner blocks nonlocal browser
requests and uses the admin key only from Node.

The rendered journey passed 1/1 in a webpack Next development server against
disposable local Supabase Auth and PostgREST. A saved Week step reached the
second session with one task identity. Routine completion appeared in Routine
Record and under the saved day in Week History on both sessions. Undo
reopened the same task. A blank step stayed off the account. A save made with
the sync route blocked stayed visible after reload, then reached the second
session once after retry. The control account stayed empty and the route
returned 403 for a request targeting the other owner.

The focused shared-task database, Week app and history, and Routine schedule
selection passed 19/19. The test file passed scoped ESLint. Cold compilation
and the move to Home after sign-in required adjustments to the runner.
Chromium logged the existing multiple GoTrue client notice. Physical phones,
hosted runs, and a fully offline app restart remain outside this evidence.

## Routine and Week shared-task pilot - 2026-12-03

A local model regression completed a Week step from Routine in Bangkok and
reloaded in UTC after a rename. Routine Record and Week History preserved the
original wording and Circle day. Undo reopened the same task, and re-completion
captured the new wording and day. Older tasks kept their existing fallback.

The [browser fixture](../tests/shared-task-sync.browser.mjs) passed in Edge
with two independent profiles for one synthetic account and a profile for a
separate control account. It used real IndexedDB, the shared-task route and
the migration in disposable PGlite. The fixture checked an empty account,
excluded blank drafts, restored a pending save after reload with sync requests
blocked, and loaded one shared task in the other profile after sync. A lost
reply left the operation pending until an exact retry succeeded. The accepted
completion stayed visible after a conflict, and the device retained its
competing edit. Undo and archive reached both profiles. The control account
stayed empty, a request for the other account was denied, and the database
counted four receipts for creation, completion, Undo and archive.

The focused database and model selection passed 91/91. Scoped lint passed.
Repository-wide TypeScript stopped on the unresolved `cloudflare:workers`
import in `db/index.ts`. The Edge fixture used synthetic sign-in and called
model actions. The [rendered local journey](#rendered-week-to-routine-sync-check---2026-12-03)
covered the controls and local Supabase Auth in the follow-up. Physical phones are in the
[deferred review queue](MANUAL_REVIEW_QUEUE.md).

## Hosted Protocol direct and Explore starts - 2026-12-04

With developer approval, the isolated Imprint Preview retained the existing
Protocol phase and template migrations. The connector recorded them as
`20261204055729 protocol_phase_sync` and `20261204055733 protocol_template_sync`.
The shared RPC allowed authenticated execution and denied anonymous execution.

The [browser runner](../tests/shared-task-sync-live.browser.mjs) passed three
hosted journeys with real Auth in Edge 158.0.4370.45 at 390 × 844. Both builds
used Next.js 16.2.6 Webpack and working-tree sources at `64407eb`.

- Direct starts kept drafts local, restored an offline start and returned
  the original receipt after a lost reply. Competing starts left one active
  phase. Dated check and Undo synced, the final seal finished the first
  phase, and the second phase kept sealed wording after a next-day term
  edit and early ending. Both phases appeared in a fresh session.
- Explore loaded editions 2 and 3 from the hosted unlisted catalog fixture.
  Preview saved nothing. Edition 2 won and its answers, duration and fixed
  terms survived exact retry, cross-session checks and Undo, final seal and
  fresh-session history. The competing edition and answer stayed in its
  browser ledger. Opening a template kept the existing control draft.
- Completed Week History restored its original date and time without
  creating a goal, step or Protocol phase.

Protocol passed in the signed-in localhost pilot (build
`ly-crr4cnL-cSJNj2CxTD`). Initial Protocol runs in the Imprint-enabled
build timed out during browser navigation. That build
(`gPUWExGKpPjNqw8tMx7Ff`) passed the Week regression. The combined candidate
still needs verification. Both builds, 53 focused tests and scoped lint
passed. Cleanup found zero fixture accounts, identities, sessions, phases,
reviews, receipts, Imprint setups and catalog items, drafts or editions.

## Hosted completed Week review rehearsal - 2026-12-04

The existing [Week review migration](../supabase/migrations/20261203092230_week_review_sync.sql)
was applied and retained in the isolated Imprint Preview. The connector
recorded it as `20261204054453 week_review_sync`. The shared RPC continued
to allow authenticated callers and deny anonymous execution.

The [browser runner](../tests/shared-task-sync-live.browser.mjs) passed the
Week review, Routine template adoption and re-adoption, and the combined
task and habit regressions in three runs with real hosted Auth. Isolated
Edge 158.0.4370.45 profiles used a 390 × 844 viewport. The localhost
Next.js 16.2.6 Webpack build used working-tree sources at `64407eb`
(build `QMbMTsF0Myx4eyQPiaL44`). The review fixture set the Workshop pin
and adjusted calendar reads while preserving the Auth clock. It opened
Today because the verified Imprint frame redirects the root entry to Home.

- An unfinished draft resumed after reload with an empty account review
  inventory. Two profiles completed the same review week with sync blocked.
  A completed review survived reload and the dropped-reply retry returned
  the original operation receipt. The owner had one review and one receipt.
- The second profile rendered the accepted review and kept its competing
  words locally. A fresh same-account session showed the accepted review in
  Week History with the original Circle week and the exact timestamp saved
  before sync. It had no goal, step or Protocol records. Control History
  stayed empty.

The Webpack build, 38 focused tests and scoped lint passed. Cleanup found
zero fixture users, identities, sessions, reviews, task and habit heads,
template groups, shared receipts, Imprint setups and receipts, catalog items,
editions and drafts. Physical-device acceptance remains open.

## Hosted Routine template adoption rehearsal - 2026-12-04

The existing [Routine template migration](../supabase/migrations/20261203090814_routine_template_sync.sql)
was applied and retained in the isolated Imprint Preview. The connector
recorded it as `20261204030304 routine_template_sync`. Test accounts loaded
edition 2 of an unlisted synthetic template through the hosted catalog.

The [browser runner](../tests/shared-task-sync-live.browser.mjs) passed the
template journey and a separate Week-to-Routine, standalone task, new habit
and Imprint habit regression run using real hosted Auth. Isolated Edge
158.0.4370.45 profiles used a 390 × 844 viewport. The localhost Next.js 16.2.6
Webpack build used working-tree sources at `64407eb` (build
`j27uuNTupbaOGjpPHBz9Y`).

- Previewing and answering saved no account record. Explicit adoption saved
  one group with both items, the original answer, edition and schedule.
  The group survived a reload with sync blocked. Retrying a lost reply
  returned the original operation receipt without creating a duplicate.
- Two profiles added the same edition offline. The accepted habit and task
  restored on the second profile, and its competing answer stayed in its
  local ledger. The control account had no imported records.
- Both items could be checked and undone across profiles. Stopping the habit
  left the task active. After both stopped, explicit re-adoption created
  one fresh group, preserved the prior group and dated records, and restored
  one active habit and task. The host held exactly two accepted groups.

The Webpack build, 31 focused tests and scoped lint passed. Cleanup queries
found zero fixture users, identities, sessions, task or habit heads, groups,
shared receipts, Imprint setups or receipts, catalog items, drafts and
editions. Physical phones remain open.

## Hosted Routine and Imprint habit rehearsal - 2026-12-04

The existing [Routine habit migration](../supabase/migrations/20261203081256_routine_habit_sync.sql)
was applied and retained in the isolated Imprint Preview with developer approval.
The connector recorded it as `20261204024919 routine_habit_sync`.
Authenticated callers could execute the shared RPC and anonymous callers could not.

The [rendered browser runner](../tests/shared-task-sync-live.browser.mjs)
passed the new Routine habit, the confirmed Imprint habit, and the Week-to-Routine
and standalone task regressions in one run. It used real hosted Auth and
isolated Edge 158.0.4370.45 profiles at 390 × 844. The localhost Webpack build
used working-tree sources at `64407eb` and the existing Imprint Preview build
configuration (build `w6lrT1lw97HXYxJCxhfCF`).

- A new habit saved with sync blocked survived reload. Dropping the first
  successful reply retried the exact save and returned the original revision.
  Another profile restored the action, cue and identity. The three schedule
  modes passed. Checks on two different Circle days kept their saved wording
  through a rename, schedule change and archive. Undo changed only the later
  day. The control account could not write for the owner and had no habit rows.
- A completed synthetic Imprint setup showed one habit. A check from one
  profile appeared in the other profile, which then undid it. Its check kept
  the setup wording, and the account stored no separate Routine definition
  for that habit.

The Webpack build, 26 focused database and model tests, and scoped lint
passed. Cleanup found zero fixture users, identities, sessions, task heads,
habit heads, shared receipts, Imprint setups and Imprint receipts. Physical
devices remain open.

## Hosted standalone Routine task rehearsal - 2026-12-04

The developer approved applying and retaining the standalone Routine migration
in the isolated Imprint Preview. Repository migration
`20261203063936_routine_task_sync.sql` was recorded by the connector as
`20261204024124 routine_task_sync`. Inspection confirmed that the shared
head permits standalone records and anonymous callers lack RPC access.

The [rendered runner](../tests/shared-task-sync-live.browser.mjs) passed both
the Week-to-Routine regression and the standalone Routine path in one run.
It used real hosted Auth and Edge 158.0.4370.45 profiles at 390 × 844. The
localhost Next.js 16.2.6 Webpack build used working-tree sources at
`64407eb` (build `KsFULjn7H9Ca2EgQQ_RvU`).

- A blank draft stayed local. A saved one-time task survived reload with
  sync blocked. The lost-reply retry returned the original revision and a
  second profile saw one task. Completion and Undo kept its task ID.
- Pago Pago and Kiritimati sessions exercised separate Circle days. After
  a rename and schedule change, the earlier Record entry retained its
  wording. Undo affected the later day only, and archiving retained both
  dated records.
- A competing edit stayed in the originating profile's ledger while both
  profiles showed the accepted words. The control account could neither
  read nor write owner records. It had zero heads and receipts. The owner
  had five heads and 17 receipts before cleanup.

Post-cleanup queries found zero fixture users, identities, sessions, heads
and receipts. The Webpack build, 25 focused database and model tests, and
scoped lint passed. Physical devices and the wider Routine and Week paths
remain open.

## Hosted Week-to-Routine rehearsal - 2026-12-04

The developer approved applying the base Week-step migration to the isolated
CircleOS Imprint Preview when both Free project slots were occupied. Preview
already had the writing prerequisite. Repository migration
`20261203013238_shared_task_sync.sql` was applied and recorded by the connector
as `20261204022715 shared_task_sync`. Inspection confirmed that authenticated
callers can execute the RPC and anonymous callers cannot.

The [rendered browser journey](../tests/shared-task-sync-live.browser.mjs)
passed 1/1 using a localhost Next.js 16.2.6 Webpack build from the working
tree at `64407eb` (build `IhIx9IA6pPCr_HH3Ik6AQ`), real hosted Auth and
isolated Edge 158.0.4370.45 profiles at 390 × 844.

- A blank step stayed off the account. A saved Week step kept one task ID
  through Routine completion and Undo. Both histories kept the original
  wording and Circle day after a synthetic rename through the signed-in
  sync route. The completed row itself is read-only in the app.
- A step saved with sync blocked survived a reload. The other profile received
  it once after reconnect. The first successful reply was dropped, and the
  browser retried the same operation. A competing edit stayed in the
  originating profile's ledger while the accepted wording appeared in both.
- The control account had an empty inventory, and attempts to read and write
  for the owner returned 403. Before cleanup the owner had two task heads and
  six receipts. The control had zero of each.

The two disposable accounts were removed. Post-cleanup queries found zero
fixture users, identities, sessions, heads and receipts. The migration remains
installed in the isolated Preview. Physical phones and broader Routine and
Week hosted acceptance are open.

Seven shared-task database tests and the isolated Edge route and IndexedDB
regression passed. The browser fixture covered local recovery, a lost reply,
conflict retention, Undo, archive and account isolation. Six pilot gate cases
and four route guard cases passed, including a missing or mismatched hosted
test origin and a non-loopback app request. The route guard cases used mock
upstream responses. TypeScript and scoped ESLint passed.

## Hosted Chapter sync browser follow-up - 2026-12-04

Both conflict choices and offline reconnect after account deletion passed
against real Supabase Auth and the Chapter RPC in the isolated CircleOS
Imprint Preview project. The localhost Next.js 16.2.6 Webpack build used
working-tree sources based on `64407eb` (build `LzhDV4YQfumLZxfLnuWaZ`).
Isolated Edge Chromium 158.0.4370.45 profiles used a 390 × 844 viewport and
blocked service workers to control network loss.

- With edition 2 listed in Explore, the conflict review opened edition 1
  and showed both answers with the original question. Both choices survived
  reload and a fresh profile resumed the selected progress. A newer synced
  edit required another review. Dropping the server's successful reply
  retried the same operation and left one run and three receipts. A synced
  completion left both copies readable with no choice buttons.
- Before deletion, the offline profile held reviewed copies and a pending
  answer. Deleting the fixture's Auth user by exact ID and email in the
  isolated database removed its one run and two receipts. The old session
  could not read or upload. Upon reconnect the profile returned to sign-in,
  and Explore and the exact-edition review stayed gated. Signing in with a
  recreated account at the same email opened a fresh cover with empty Chapter
  inventory. The control account's synced run matched before and after.

The [browser journey](../tests/chapter-sync-deletion.browser.mjs) exited
successfully. All seven focused Chapter database and history tests passed,
along with scoped ESLint. Cleanup queries found zero fixture users, identities,
sessions, runs, receipts, catalog items, editions and drafts. Physical-phone
acceptance remains in the [manual review queue](MANUAL_REVIEW_QUEUE.md).

## Hosted Chapter sync database follow-up - 2026-12-03

The isolated CircleOS Imprint Preview project had the Chapter sync RPC. A
transaction used two synthetic accounts and an unlisted Chapter with two
editions. The authenticated RPC read edition one while edition two was current,
kept the accepted head on a competing save, returned the exact receipt on a
finish retry, and left one run and two receipts. The control inventory stayed
empty. Deleting the synthetic owner removed its run and receipts, and the RPC
denied a replay under that identity. The test rolled back the fixture and
checked for residual account and catalog rows.

`node --test tests/chapter-sync-database.test.mjs tests/chapter-history.test.mjs`
passed 7/7 using bundled Node 24. The hosted test called the database functions
under the authenticated role with synthetic claims. Hosted Auth and browser
conflict review, offline reconnect after deletion, and physical-phone behavior
remain unverified by this run. The available local configuration targets a
different Supabase project. [Deferred device checks](MANUAL_REVIEW_QUEUE.md)

## Isolated writing sync Preview - 2026-12-03

The developer approved using one phone and the PC with disposable accounts on
a protected Vercel Preview. The branch-scoped `NEXT_PUBLIC_CIRCLE_WRITING_SYNC`
setting is enabled for `paing-branch`. Vercel reported Ready for the
[protected build of c4bbcce](https://the-circle-rju34cui5-circle-os.vercel.app/os).
Opera opened CircleOS sign-in on the PC. The branch settings point to the
isolated CircleOS Imprint Preview project. Database inspection confirmed both
writing migrations and authenticated-only execution grants for the five writing
RPCs. Production writing sync remains off.

The local model, database and transport selection passed 89/89. Focused
Chromium selections passed 7/7 and 4/4, covering automatic upload, separate
browser recovery, offline saves, lost replies, clearing, deletion, conflicts
and account isolation. The isolated Next.js Webpack build and TypeScript passed.
The broader writing browser selection passed 48/55. Seven cases waited for the
older Note History control. The full-app auth/offline selection passed 12/25.
Several cases stopped at the older Day One heading before reaching writing.
The developer will return to the physical phone and PC check later. The
disposable accounts had yet to be created at the last check. Manual account
deletion and a second physical phone remain open.

## Hosted Imprint phone report and offline Home refresh - 2026-12-02

The developer reported that new and existing accounts completed onboarding on
Vercel. The reveal felt slower than the earlier creation-page test. An offline
reopen or reload showed Testing Sori. Home first looked off-center, then looked
centered after scrolling to the bottom of Today and returning. The phone has a
1080 × 2400 physical display. The deployed commit and browser were not recorded.

Chromium reproduced a stale offline Home document from the real service worker
after a simulated deployment and online app entry. Client navigation had not
requested a new Home document. The worker now refreshes the offline shell on
online entry and stores the new documents after their entry assets are cached.
The account fixture checks the actual personal image after reload with setup
and rendering requests blocked, as well as the existing account-isolation path.
At 390 × 844 and 360 × 800, the artwork was horizontally centered and its Home
bounds matched after scrolling Today and returning, with a 3× device pixel
ratio. `CIRCLE_TEST_IMPRINT_PREVIEW=1 node --test tests/imprint-setup.browser.mjs`
passed both Chromium cases. The build-gate and database selection passed 3/3.
The physical-phone shift remains open. The glass treatment is pending design
review.

One local run of the renderer used by the hosted route took 12.63 s for a fresh
synthetic recipe. Geometry took 1.60 s and lighting and artwork preparation took
11.03 s. The Home and reveal JSON payloads were 4.21 MB and 4.46 MB respectively
before transport compression. These timings exclude hosting, transfer, browser
playback and the account save. The hosted save-to-first-frame timing remains open.

## Stable glass, quiet Notes and shared header slot - 2026-12-08

On `c619057`, Chromium reproduced an offline Note save that added a Sync
button to the collection. A stripe test showed sharp stripes during the
Today and Reflect route fade, even though computed blur was 12px. At 390px,
Add Note ignored an immediate tap during the collection's arrival. The
bottom navigation was 60px, the header row 62px on mobile and 76px on desktop,
and the feedback bar varied from 54px to 93px across tested messages.

The candidate removes the fading route layers, uses the 60px header slot
for feedback, accepts Add Note during arrival, and keeps normal Note sync
out of the collection. Original resolution records remain in storage.
Eleven Chromium checks passed with compiled CSS. The header, docked notice
and navigation all measured 60px at 360, 390, 416 and 1280px. The docked
notice matched the wordmark bounds and floated when the header scrolled away.
The Reflect sample measured 28 levels of stripe contrast with blur and 236
without it. The six-tool layout checks passed at 360, 390 and 416px. Nine
writing-sync tests and the Preview-configured production build passed.
Physical-phone compositor behavior and hosted review are open.

## Quiet feedback, one-tap Back and route transitions - 2026-12-08

On the `c6e6429` baseline, a visible Note editor could ignore Back until
its arrival settled. A normal tap during a slow local save eventually returned
to Notes without showing progress. Native tab transitions could ignore the
next tab tap. Under the Imprint crossfade, an outgoing Explore page held the
old background for about 300 ms after navigation.

The local candidate accepts Back during arrival and holds the request until
local acceptance. The browser fixture delayed a real local writing commit,
injected one storage failure, and verified retained text plus a successful
offline retry and return to the collection with one saved entry. Explore
waits before showing progress, hides network retry offline, and retries on
reconnect. The first Reflect frame uses its own background while the outgoing
Explore layer is still present. Rapid tab taps, carousel gestures and root
swipes passed.

The 19-case compiled-CSS Chromium selection covered 360, 390 and 416px,
including Today tool entry and the six-tool matrix. The shared short-tool floor
was 670px in the tested viewport, with a 24px anchor and no nested overflow.
Eight final focused browser checks passed, including two versions of a Note
saved through overlapping typing and durable Deep Thoughts acceptance.
Six catalog and two Log checks passed for save, retry, reading and correction.
The Preview-configured Webpack build, TypeScript, Imprint dependency trace,
scoped ESLint and diff check passed.
Six local auth cases passed for field validation, wrong password, password
setup, reset and expired links, and delayed session checking. The signed-in
Imprint fixture passed exact completion retry through the bar, navigation
during crossfades, direct Notes artwork and offline return. The standalone
Imprint build and retry check passed. Two broader standalone onboarding
journeys stopped at the four-digit birthday-wheel fit assertion at 360 and
390px. An in-memory diagnostic recorded the assertion failures and continued
through the remaining steps at both widths. The normal assertions are still
in the suite. Physical-phone, installed-app and hosted acceptance remain open.

## Open-space swipes on Today and Explore - 2026-12-08

In the synthetic writing browser fixture at 360, 390 and 416px, a left swipe
from the gap between the first two Today rows left Today active on the
`c6e6429` baseline. At 390px, the browser delivered the touch to the carousel
track even though the starting coordinates hit the open space below it.
A CSS-only trial left the failure in place. The shared shell now checks the
visible starting point for track touches beyond the carousel's vertical bounds.

With `CIRCLE_PRODUCTION_CSS=1`, nine Chromium cases passed using the modified
shell and the existing compiled Preview CSS. The tested gap gestures move from
Today to Home and Explore to Reflect. The same run covered carousel swipes at
their ends, a Reflect Page swipe, vertical scroll, bottom navigation by
keyboard, and opening all six tools from Today. Scoped ESLint and the diff
check passed. Existing ResizeObserver notices recurred in the Today and
navigation cases. Standalone TypeScript
reported the existing unresolved `cloudflare:workers` import. Hosted and
physical-phone verification remain open.

## One name question in Imprint Preview - 2026-12-06

Compiled Chromium at 360px used a synthetic invitation and saved a password,
then reached the first Imprint question without opening a separate alias form.
An injected Auth error kept the typed name on screen. Retry saved the name
once as both the account alias and the setup answer, advanced to birthday,
and reopened birthday after reload. At 390px, an existing alias seeded
birthday without another name prompt. An existing draft resumed its saved
step without writing the alias again.

Seven focused Auth browser checks and 15 Auth and build-gate unit tests
passed. Focused ESLint passed. TypeScript still reports the existing
unresolved `cloudflare:workers` import. The browser checks used an isolated
fixture. A fresh inbox-to-app review remains a hosted check.

## Default Supabase invite in Imprint Preview

The first hosted email landed on the isolated project's localhost Site URL.
The default template used Supabase's verification link, and the account had
already been confirmed by the time the expired-link error was reported.
The Preview callback now accepts the default invitation session at
`/os/auth/confirm` and clears the fragment. The existing password gate
continues across reload. The 15 focused unit checks, four Chromium Auth
journeys, TypeScript and focused lint passed. A fresh email on a physical
phone still needs verification.

Vercel Preview build `c4bbcce` was Ready. The isolated Supabase project saved
the branch callback as its Site URL. The Dashboard accepted a fresh invite
and showed the pending Preview account. Inbox delivery, password setup and
Home on the physical phone remain open.

## Home glass and Ether background - 2026-12-01

The signed-in Explore fixture verified that the top controls match the bottom
pill and circle in horizontal position, size, radius, background, shadow and
blur. The 60px account trigger opened its menu and recovered focus on Escape.
The LAN preview uses Test mode, which supplies no account menu.

Home measured zero vertical scroll at 360 × 740, 390 × 844 and 416 × 896.
At 390px the wordmark pill measured 274 × 60px and the Imprint panel measured
342 × 505px, enclosing the whole artwork. At 1100 × 860 the 438 × 550px panel
fit below the alias and above the navigation. Chromium measured 50% opacity
across the four roots and checked the extension behind the phone header.
The six-tool geometry matrix passed at all three phone widths. The 390px case
passed on isolated rerun after an intermittent animation assertion.
Root swipe tests passed at 360, 390 and 416px with gestures starting on open
glass beside the wordmark. Chromium had retargeted earlier swipes from the
8px split onto the nearby full-width link.

The full Imprint pilot journey timed out during reload. An isolated animated
handoff replay passed at 360 × 740. It confirmed the artwork element and
its bounds held from the reveal to completed Home, where the panel appeared.
The physical-phone contrast review remains open.

## Ether background review - 2026-12-01

After the developer approved the wider view, a focused Chromium fixture
decoded the background WebP and measured the rendered scale and opacity at
360 × 800, 390 × 844, 416 × 900 and 1100 × 844. The image width was 75% of
the previous rule at each size, with 32–33% of the panorama visible and
0.8 artwork opacity over Ink. It checked the four pan positions, the edge
mask, reduced motion and forced colors. Chromium at 390 × 844 and 3× pixel
density requested and decoded the 117,084-byte 3402 × 1848 AVIF. With AVIF
marked unsupported in the fixture, Chromium requested and decoded only the
1701 × 924 WebP. All seven tests in `tests/explore.browser.mjs` passed with
local fixture access. The live Imprint and foreground contrast still need a
physical phone review.

### Original framing

The existing local Next server served `os-ether.webp` as `image/webp`
with HTTP 200. The 1701 × 924 asset is 49,860 bytes. Explore's existing
Chromium layout and carousel tests passed at 390, 416 and 1100px. The 360px
test and the existing root swipe fixture timed out during startup.

A separate Chromium check against the running app at 390 × 844 opened all
four routes directly after seeding a completed synthetic Imprint setup. It
confirmed the intended crops, full viewport coverage and reduced motion.
Explore kept the background fixed during scrolling and showed Ink when the
image request was blocked on reload. Root touch swipes reached Home, Reflect
and Explore with the corresponding artwork crop. The final visual review of
the live Imprint and glass cards is on a phone.

## Required Imprint onboarding release candidate - 2026-12-01

The Vercel production settings were rehearsed locally with a synthetic key.
The Next.js Webpack build and post-build trace check passed. The trace kept
the renderer worker, native Sharp binary, source-map dependency and generated
CommonJS manifest. The source ESM manifest was excluded. Gate tests covered
the Production opt-in, the wrong branch or Supabase target, and the existing
isolated Preview. The selected model and database suite passed 10/10. Focused
lint and `git diff --check` passed. The local Turbopack build stalled and was
stopped during compilation.

Chromium passed the verified setup journey against a disposable PostgreSQL
fixture. Home stayed gated until exact completion acknowledgement. Retry,
one saved habit, cached offline Home, a second browser and account isolation
passed. The same fixture passed with the hosted direct RPC, including a
dropped response after save. The local app journey reproduced a dropped
Reflect tap after Home and Today. The shared Imprint shell now uses the
existing page crossfade. The local replay passed with no Day One, unfinished
Day One and completed Day One. Hosted invite delivery, physical-phone and
installed-app update checks remain open.

Vercel built `3cdb7cf` on the [protected Preview](https://the-circle-iy0kxgw9v-circle-os.vercel.app/os)
with the isolated Supabase schema. The Turbopack build ran the renderer trace
step. The protected entry and invite-confirm route returned Circle OS sign-in.
The standalone development preview returned 404. The same candidate passed
the isolated local Chromium entry, Day One and Home navigation replay. Invite
delivery and token redemption still need a real email and phone journey.

The full local question flow passed at 390px, including legacy draft resume,
branching, retry and a fresh browser. The fixture treats an omitted feeling
attribution as empty when checking older saved drafts. Preview commit
`ef34781` records the test correction and evidence.

The [earlier protected Preview](https://github.com/Rickie-fiend/the-circle-os/blob/44cb9f1/docs/USER_JOURNEY_TESTING.md#protected-vercel-imprint-preview--2026-11-29)
used real hosted Auth and artwork from the habit step. It verified owner
denial and recovery after the first completion response was dropped.

## Imprint on Ink - 2026-12-01

A focused Chromium run against the existing Next development server at
`http://localhost:3226` used the Imprint pilot fixture with a cached synthetic
Maya render. The animated handoff ran at 360×740 and the reduced-motion
handoff ran at 390×844 and 416×896. The focus check held the same artwork
element at the same bounds through the reveal-to-Home handoff and measured
zero vertical scroll on Home. The frame heights were about 467, 537 and
576px, with 4, 12 and 22px between the frame and navigation, respectively.
Direct visits verified the shared art at the right edge on Today, left edge
on Reflect, and center on Home at all three widths.

Plain Ink and a temporary faint Charcoal light were compared at each size,
with a saved synthetic experience adding a small Orange patch at 416px.
Plain Ink kept the strands distinct without a visible pool of light behind
them. The temporary style was removed after capture. Local screenshots use
`outputs/imprint-ink-{360,390,416}.png` and
`outputs/imprint-charcoal-{360,390,416}.png`. Physical-phone review is open.

Focused shell ESLint and whitespace checks passed. The four archived assets
matched their original SHA-256 hashes, and the active source and public
directory no longer contain gallery references or assets. The unmodified
`node --test tests/imprint-onboarding-pilot.browser.mjs` run timed out once
waiting for the Reflect tab to change views and once waiting for a test
session to open. The full suite remains unverified.

## Museum gallery preview - 2026-12-01

Local Chromium checked Home, Today and Reflect at 360×740, 390×844 and
416×896 using a synthetic setup and a transparent Imprint from the preview
renderer. All three WebP assets decoded and each navigation link selected its
gallery view. Home showed the plinth rim and Greek key below the floating
Imprint, Today showed the wave on the left, and Reflect used the open right
side. Forced colors hid the gallery. The existing low contrast of the active
Reflect tab over the Orange reading card was still visible. Focused shell
ESLint passed. Physical-phone review remains open.

## Gallery around the Imprint - 2026-12-01

Local Chromium opened Home, Today and Reflect with an isolated test account
at 360×740, 390×844 and 416×896. The transparent Imprint came from the local
preview renderer. The estimated gap from the lowest visible strand to the
plinth rim on Home was 12.9px, 14.8px and 16.3px, respectively. Screenshots
showed the Greek-key face and current on Home, the partial current on Today,
and Athena on Reflect, with both pillars removed. Computed gallery color was
`rgb(25, 24, 19)` and the camera settled immediately with reduced motion.
The three navigation links completed their routes at each size and the bar
stayed in the viewport. Focused shell ESLint passed. Physical phone review is
pending. At 390px, the original gallery CSS and the revised gallery both show
low contrast for the active Reflect tab over the Orange reading card and the
same top crop on Athena. The separate design-system check could not run
because `.vinext/fonts` was missing.

## Braided onboarding feeling dial — 2026-11-30

The Next webpack production build and its TypeScript check passed. The
compiled-CSS `feeling strand study` cases in `tests/writing.browser.mjs`
passed at 360, 390 and 416px. The cases exercised the traveling cue in
normal motion, still artwork in reduced motion, tap at 0, a drag to 5, drag
cancellation, keyboard movement through 10, and the forced-colours track.

On the actual development onboarding Page at 360px, the unanswered dial's
cue travelled without selecting a value. A touch at 8 selected the answer
and held its fill. The 360px capture shows the braid within the onboarding
App Box. Physical phone rendering and cue pacing remain open.

The signed-in synthetic Imprint pilot passed at 360 and 390px. It restored
the selected dial value, played the reveal or loaded its reduced-motion still,
and kept the canvas bounds through the return to Home. The first concurrent
run timed out during a route reload. The warmed rerun passed.

The 390px development preview also passed the focused `pending Imprint builds`
case. Continue started disabled. Keyboard selection enabled it, a simulated
save failure retained the selected value and fill, and retry reached
Creating your Imprint. The fixture then retried a failed artwork response,
opened Home and verified the saved feeling value. The test was updated to
scope the save alert and match the existing artwork error wording.
Focused ESLint and the repository diff check passed.

## Completion checkbox panel glass - 2026-11-30

The Next webpack production build and TypeScript check passed. With
`CIRCLE_PRODUCTION_CSS=1`, the 13 selected `tests/writing.browser.mjs`
cases passed. They cover the Routine checkbox and Record Undo, Week task
completion, Protocol toggle and reload, liquid endpoints at device scale
factors 1–3, and the six-tool matrix at 360px, 390px, and 416px.

The face has a 28px diameter, a 22px liquid fill, a Bone border, and the
shared 12px panel blur with a neutral shadow. Interactive targets are at
least 44px. The Protocol press measured .86 scale. Its words and checkbox
filled together, and the white checkmark appeared before the 300ms fill
finished. Reduced-motion, reduced-transparency, and forced-colors checks
passed. The short tool views measured a 670px floor and 24px content anchor
in the matrix.

The focused `onboarding habit preview uses panel glass` case in
`tests/onboarding-preview.browser.mjs` passed at 390px in Chromium. Touching
the unchecked face left the saved draft untouched. The broader preview
branches cases stopped earlier at 360px and 390px because the expected
draft omits the existing `feelingAttribution` field. Local browser runs
required loopback access outside the sandbox. Physical-device review
remains open.

## Required Imprint onboarding release candidate - 2026-12-01

The local Next.js Webpack build passed with production configuration and a
synthetic key. The packaged worker, native Sharp binary, source-map dependency
and generated CommonJS manifest were present. The selected 10 model and
database tests and focused lint passed. Local Chromium with the disposable
database confirmed the exact setup receipt, one habit, retry, second-browser
return, owner isolation and cached offline Home. The local Turbopack build was
stopped after it stalled during compilation. The first Preview build compiled
with Turbopack and served `/os` and `/os/auth/confirm`. The standalone
development preview returned 404.

The local app journey reproduced a dropped Reflect tap after Home and Today.
The shared Imprint shell now uses the existing page crossfade. The local
Chromium replay passed with no Day One, unfinished Day One and completed Day
One, including direct tool links and the same artwork across root routes. The
hosted invite, installed-app update and physical-phone checks remain open.

The full local question flow passed at 390px, including legacy draft resume,
branching, retry and a fresh browser. The fixture treats an omitted feeling
attribution as empty when checking older saved drafts.

## Birthday and shared app UI — 2026-11-30

Both UI passes were checked with local Chromium on the `paing-branch`
worktree at `44cb9f1` plus uncommitted changes. The tests used synthetic
accounts and local fixtures. The hosted and physical-phone checks for these
edits remain open.

### Birthday, Week and Log

- In `tests/onboarding-preview.browser.mjs`, both **onboarding preview
  branches** cases passed at 360px and 390px against local Next in test auth
  mode. The first and last four-digit years fit inside the wheel. The cases
  covered touch, keyboard selection, invalid dates and return to a saved
  birthday.
- In `tests/writing.browser.mjs`, all six **Week day-filtered** and **Week
  compact rows** cases passed at 360px, 390px and 416px. A new goal exposed
  Add step after text entry. Past days kept their record view. The date rail
  only faded at the edge with more dates beyond it, and Day's Record times
  used Bone. The visual check at 390px showed the fade at the clipped edge.
  The **Today Log plus follows** case passed with the Sunday-to-Monday
  planning rollover and the 06:00 Circle-day boundary.
- **Log quiet hour** passed at 360px and 390px. Row padding was 8px, current
  and other activity starts aligned, and controls kept 44px targets.
  **Today previews share** passed at 360px, 390px and 416px and verified
  both Back arrows, keyboard and pointer return, focus and scroll.
- `node --test tests/week-refinement.test.mjs tests/week-planning.test.mjs
  tests/week-history.test.mjs tests/log-history.test.mjs
  tests/imprint-preview-gate.test.mjs` passed 30 of 30.

### Routine, Explore and header

- The focused `tests/writing.browser.mjs` run passed all eight cases
  selected by **Today shows a plain**, **completed Habit restores**, **Habit
  result fades**, **tool consistency across six** and **shared App Box
  geometry**. It covered an empty day, both item types checked off,
  **All done for today** after reload, Undo, and the user's Habit result.
- In `tests/explore.browser.mjs`, the three **Shared app header** cases
  passed across all four root routes at 360px, 390px and 416px. Measurements
  found an 8px logo gap, visible ink within 2px of the 24px gutters, and
  at least 44px targets. Enter opened the account menu and Escape returned
  focus. The delayed-load and retry case passed. The glass rows stayed
  visible during loading and the failure exposed **Try again**.
- Routine measured 670px high with a 24px content anchor at 360px and
  390px in the six-tool fixture. Notes, Deep Thoughts and the short
  Protocol frame matched that reference. Longer content could grow.
  `node --test tests/habit-identity.test.mjs tests/routine-schedule.test.mjs`
  passed 22 of 22. Focused ESLint, Vercel TypeScript and diff checks passed.

The two app design source assertions also fail against the committed
baseline. One rejects an existing Today heading font shorthand and the
other rejects an existing literal `8px` Routine schedule gap. The final
browser passes ran separately after parallel fixtures interfered through
Vite's dependency cache. Existing ResizeObserver notices remain.

## Protected Vercel Imprint preview — 2026-11-29

Commit `c715a95` passed on the
[protected deployment](https://the-circle-2vvtwmlg5-circle-os.vercel.app/os).
The branch-scoped settings point to a separate Free Plan Supabase project
with the repository migrations applied. Two confirmed synthetic accounts
signed in through hosted Auth. The second had an empty setup and was
denied access to the first account's artwork.

Chromium at 390px verified one-tap habit creation, two live artwork responses,
a completed save of about 4.21 MB, exact replay after dropping the first
response, automatic Home handoff, and cached Home after reload with the setup
RPC and artwork requests blocked. The test started from a synthetic draft at
the habit step and used password sign-in. The two fixture accounts were removed.
Invitation links, a full journey from the first question, existing Day One
fixtures and a physical phone remain unverified on this deployment.

Early hosted runs exposed Next.js route packaging errors. The preview build
now excludes the source ESM package boundary from the renderer function trace
and retains the Next.js source-map dependency. Artwork transfers use a longer
timeout after the first hosted replay failed to reach Home. The local preview
browser regression check passed after the timeout change.

## Vercel Imprint preview local verification — 2026-11-29

The default Next.js build and the Webpack build passed with synthetic Preview
settings. The deployment trace included the worker, material settings and
native Sharp dependency. The built route streamed the actual reveal in 69
chunks and reused Home artwork from temporary storage. The build gate rejected
production, other branches and mismatched Supabase origins.

Chromium passed in both hosted-config and loopback development modes using
synthetic sign-in and a disposable PostgreSQL fixture. One tap created the
habit. After a connection reset following database acknowledgement, retry
sent the identical completion operation and Home opened automatically.
Reload with setup and artwork requests blocked restored Home. A second account
in the same browser profile started its own setup. These checks exercised
local code and fixtures. Hosted authentication, Linux function runtime and
physical-phone verification remain pending.

## One-tap habit and open Imprint reveal - 2026-11-29

The isolated Chromium account journey at 390px confirmed one tap on Create habit
opens feeling. It checked that the Habit created message is absent and that the
reveal panel is transparent and has no shadow. Home still waited for the exact
account receipt. The same artwork container retained its bounds through the
handoff. Retry, competing drafts, a fresh browser for the same account, and
returning with network requests blocked also passed.

The production-CSS navigation journey passed at 360px, 390px and 416px.
The bar stayed at the 24px shell inset and 60px height across all four root
routes. It still matched the open Routine and Note frame. The harness emitted
ResizeObserver notices during resize.
The signed-in pilot harness also checked the bar across all four roots at
360px and 390px after restoring completed Home offline.

Fresh Sweep, Return and Curl renders passed the geometry checks and all
six one-day activity colors were measurable at 390px. Their minimum Orange
counts were 44, 48 and 52 pixels, respectively. The three full worker builds
took about 45, 24 and 15 seconds. The synthetic Curl still showed a sharp lower
fold. Its mean neighboring depth jump fell from 39.95 to 38.15 model units,
with zero near crossings. Physical-phone appearance and playback timing
remain open.

## Verified Imprint setup pilot - 2026-11-29

The 71 focused model, recipe, strand, Routine and database tests passed.
The isolated PostgreSQL harness executed the migration and checked owner
denial, exact replay, changed-payload rejection, a stale competing draft,
feeling 0 across the 06:00 boundary, terminal habit archive, and account
deletion. Repainting one qualifying day per tool across the six generated
study forms produced 10–77 Orange pixels per case at 390px under the pixel
check. Phone visibility and sustained motion remain open.

The isolated Chromium journey at 390px used the application frame with a
disposable PostgreSQL-backed transport. Create habit showed Habit created
on the same Page. Home stayed gated after the database committed but the first
response was lost. Retrying sent the identical completion operation. Chromium
then opened Maya’s imprint on Home and reopened it with account and artwork
requests blocked. The artwork container retained the same element and
bounds through the handoff. A second account opened fresh setup and was
able to inspect both drafts and keep the device copy after a conflict. A fresh
browser for the original account opened its existing Imprint. The harness uses
synthetic sign-in and prepared artwork. During the first runs it caught a JSONB
recipe ordering issue and a skipped habit acknowledgement Page.

The full local Supabase stack applied the migrations in a disposable project.
Two verified GoTrue users signed in with passwords. Through PostgREST, the
owner replayed the exact completion receipt and recovered the artwork. The
second account had an empty setup and was denied access to the owner's
artwork. Both test users were deleted. This API check was separate from the
Chromium journey.

The standalone preview checks against the existing server on port 3224 timed
out waiting for page load. The earlier synthetic pilot entry check used that
server without the pilot enabled. Those runs supply no regression evidence.

## Imprint-only app pilot - 2026-11-29

Local Chromium tested the pilot at 360px and 390px with three disposable
development accounts. A fresh account and accounts seeded with unfinished
or completed Day One each opened the Imprint setup, including from the direct
Protocol link. Controlled reveal data exercised the normal animation on one
account and the reduced-motion still on two accounts.

All three reached `/os/home` and showed **Maya’s imprint**. The artwork
container was the same element at the same bounds through the handoff.
Reopening `/os` returned to Home, Reflect had no Day One entries, and the
direct Protocol link reached the app after completion. Nineteen focused
model tests also passed. The pilot uses disposable browser drafts.

## Day One retention and resume - 2026-11-28

At 360px and 390px, desktop Chromium in development account mode loaded
a synthetic account with completed Day One v1 and unfinished Day One v2.
Reflect showed the v1 answer in Chapter History and opened v2 at its
original saved question. Saving an answer and reloading resumed the next
original Page. Dismissing the sheet and starting a different test account
hid both entries. The 14 Day One, history and bundled-run model checks,
focused lint and the Vercel TypeScript check passed.

These checks use disposable browser state. Recovering absent Day One
runs and the signed-in onboarding save and Imprint handoff remain open.

## Compact Imprint bases and split artwork - 2026-11-28

The prepared family cache now stores full-precision strand coordinates
once. The worker derives the surface and triangle order from those
coordinates and checks the prepared file's checksum. The three ordinary
bases are about 9.1 MiB each and the higher-resolution bases about 18.1 MiB,
down from about 41 and 82 MiB. The previous prepared files can seed the
compact cache. Across all three families at both resolutions, strand
routes, vertices, triangle indices, fit and raster depth matched. A byte
change in each compact file was rejected.

The real preview API sends reveal data without a still for the normal
animation. Reduced motion and unavailable WebGL request the transparent
still directly. The still uses the same validated reveal geometry and
lighting, which the API can reuse by recipe. Seven matching live artifacts
and one transparent still matched the previous combined response byte for
byte.

In desktop Chromium at 392px and DPR 2.75, actual API requests using six
fresh gallery recipes took 9.15–13.79 seconds from feeling save to the first
visible live frame, and a prepared reveal took 1.20 seconds. The fixture
began at wake-up with a saved recipe. The first fresh live case kept the
same canvas bounds as Home opened. The reduced-motion request returned
only the still and displayed it in 2.73 seconds. A separate browser with
WebGL disabled requested that still and displayed the cached result in
0.35 seconds.

The generator suite and three focused browser journeys passed. A completed
draft also reopened Home from the previous browser cache with the artwork
network request blocked.

The temporary HTTPS Wi-Fi preview opened a test session and supported
recipe hashing in laptop Chromium. The preview uses a local certificate.
The three-second fresh-reveal target remains open. Physical-phone timing
and frame pacing still need device evidence.

## Independent Imprint family loading - 2026-11-28

The preview worker prefetches the three family files and decodes only the
base needed by the requested recipe. The higher-resolution path still loads
its own base on demand. Validation thresholds and render settings are
unchanged.

Chromium at 392px and DPR 2.75 used the real localhost preview endpoint.
Before tuning the spatial grid, the six fresh artwork requests started as the
fixture entered the wake-up Page with a saved recipe, then continued through
feeling. The first case
suppressed worker warmup to exercise cold startup. Its request also included
11.3 seconds of Next.js development route compilation.

| Case | API request | Feeling save to first frame |
| --- | ---: | ---: |
| Sweep, short answers, cold | 15.96 s | 11.35 s |
| Sweep, several experiences | 8.41 s | 4.96 s |
| Return, short answers | 12.07 s | 9.33 s |
| Return, uncertainty | 8.20 s | 5.26 s |
| Curl, several experiences | 12.04 s | 8.76 s |
| Curl, uncertainty | 12.62 s | 9.82 s |
| Prepared artwork, repeat Sweep | 0.19 s | 1.07 s |

The API reported zero queued milliseconds for these single-user requests.
The first case kept the canvas bounds as Home opened. Warm-worker cases
still missed the three-second target, with different runs spending the most
time in base loading, loop checks, or still generation. Physical-phone
timing and frame pacing remain open.

A read-only crossing profile tested six spatial grid sizes against those
same gallery recipes. Changing the cell size from 2 to 2.5 reduced the
median crossing check from 388 ms to 254 ms and was faster in five of six
cases. Crossing counts, near-crossing counts and minimum clearances
matched in all six and in a separate 6,144-sample Curl. A worker check also
finished Sweep with both unrelated family reads intentionally held pending.

With the final grid, a separate journey saved a new recipe at Wanted Change
and called the real API. The first artwork frame arrived 9.84 seconds after
feeling saved, and the artwork bounds stayed the same as Home opened.
The worker spent 7.01 seconds getting the requested base and 2.51 seconds
on loop checks in that run.

## Imprint validation and save-to-frame timing - 2026-11-28

The development preview measures from the successful local feeling save to
the first visible artwork. An interrupted run that reloads directly into
creation measures from the resumed Page. Worker timings separate family
base loading, personal shape construction, loop and crossing checks, opening
checks, strand samples, lighting, and still encoding.

The preview uses smaller spatial bins to check crossings and stops a
3,072-sample attempt as soon as it knows it needs the 6,144-sample retry.
The retry runs every geometry check. The prewarm command prepares the bases
for both resolutions. Archived Sori sources and artwork are still covered
by the generator tests.

The desktop browser regression suite passed the two viewport journeys and
the pending-render, retry, restart and reduced-motion case. The production
route check was skipped because the test had no production origin.

The six renderer comparisons across Sweep, Return and Curl matched the
reference checks and produced byte-identical artwork. In a separate desktop
Chromium benchmark at 392px and DPR 2.75, the browser fixture loaded each of
the six gallery recipes at wake-up and ran through feeling. It passed the
render request to the updated worker directly and returned that result to the
preview through Playwright. This measures the preview with a real worker
and controlled request transport.

| Case | Save to first visible frame |
| --- | ---: |
| Sweep, short answers | 11.17 s |
| Sweep, several experiences | 10.26 s |
| Return, short answers | 9.00 s |
| Return, uncertainty | 10.80 s |
| Curl, several experiences | 7.29 s |
| Curl, uncertainty | 7.89 s |
| Prepared artwork, repeat Sweep | 1.15 s |

All fresh cases missed the target in this run. Loop checks remained the
largest measured worker stage. The first Sweep kept its canvas bounds as
Home opened. The physical-phone journey, visual and frame-pacing review,
and integrated updated-worker API timing remain open.

## Faster, transparent Imprint preview - 2026-11-28

The worker uses prebuilt family geometry from
`node scripts/lib/onboarding-imprint-render.mjs --prewarm`. It starts on
preview entry, then applies each saved numeric recipe, checks its geometry and
prepares transparent artwork. Queue wait, geometry and checks, lighting, image
encoding, transfer and browser setup were logged separately.

At 392px and DPR 2.75, desktop Edge ran the current six synthetic profiles
through Wanted Change, the time wheels, habit and feeling without deliberate
pauses. Each profile generated fresh personal artwork with prepared family
bases. The timed finish was the first visible reveal frame after saving feeling.

| Case | Wait after feeling |
| --- | ---: |
| Sweep, short answers | 5.24 s |
| Sweep, several experiences | 6.37 s |
| Return, short answers | 9.17 s |
| Return, uncertainty | 4.19 s |
| Curl, several experiences | 4.79 s |
| Curl, uncertainty | 3.49 s |
| Mean | 5.54 s |
| Prepared artwork, repeat Sweep | 0.32 s |

Geometry and validation took 4.42–7.79 s and the compact bake took 1.30–1.73 s.
Transfer and decoding took 21–52 ms. The current runs miss the three-second
target on fresh personal artwork. The standard and prepared Sweep reveals
kept the same alpha-enabled canvas at the same bounds as Home opened. Reload
redrew the final pose. The new lighting is a compact approximation of Sori's
reference bake. Physical-phone playback and the user's visual review remain open.
The focused browser test passed retry, restart, reduced-motion fallback and
stable artwork bounds. Seventeen cached fallback assets had transparent
pixels and visible strands. Focused ESLint and the documentation diff check passed.

## Onboarding Imprint reveal and Home - 2026-11-28

The development-only preview starts the render after Wanted Change saves.
After the feeling answer, Creating your Imprint… waits for the artwork and
plays the reveal in place. The budget remains 11.9 seconds. Reduced motion
and unavailable WebGL use the finished still. After the reveal, preview Home
uses the same saved recipe.

The onboarding browser journeys passed at 360px and 390px. They cover
existing branches, save failure, reload, isolated drafts and a prepared
artwork handoff. The focused pending-build case held the render while the
feeling answer was saved, returned a failure, and confirmed that Try again
sent the same recipe and reached Home using the finished still. These
browser journeys use a controlled artwork response. The production-route
check was skipped because a production preview origin was not supplied.

The real local worker and reveal were also exercised in Edge at a 392px
viewport and DPR 2.75. The Curl example reached its first visible frame
73.44 seconds after feeling was saved when the work was still running, and
277 ms after feeling when the artwork had already arrived. These are single
development runs. The renderer used its original 11.9-second timeline, and
the wait measurement stops at the first submitted visible reveal frame.
Both real runs reached Home and reloaded there with the same saved recipe.
An earlier live run reloaded during the animation. The final runs used a
render cache under `.next/cache` and completed playback and reload.
Focused ESLint passed. Full TypeScript checking reports the existing missing
`cloudflare:workers` declaration in `db/index.ts`. The integrated physical
phone timing remains open.

## Generated Imprint comparison - 2026-11-28

The standalone `prepare-generated.mjs` script generated two synthetic
onboarding forms each from Sweep, Return and Curl. All six had distinct
render hashes and passed every geometry gate, including closed strands,
curve continuity, depth clearance and small openings, at 3,072 samples.
Every form exported Bone and fresh and faded Orange with the Home painter.

| Desktop stage in the six-form batch | Observed time |
| --- | ---: |
| Recipe | 2–9 ms |
| Fresh family geometry | 6.06–7.14 s |
| Apply the personal geometry | 59–131 ms |
| Geometry checks | 1.38–1.56 s |
| Material render and lighting bake | 13.05–15.94 s |
| Progress images and reveal asset export | 1.11–1.30 s |

The second form in each family reused the family base in memory. The
material timing includes the offline reference render and its outputs.
The gallery uses prepared assets. The separate simulated Wanted Change
path sends a fixed synthetic case to a local desktop worker, then draws the
returned asset in the browser.

At a 392px viewport and DPR 2.75, desktop Edge displayed all 18 stills.
Each form showed measurable Orange coverage and a fresh-to-faded change.
All six 990px WebGL reveals averaged 30 fps, with 357 submissions per
reveal. The 95th-percentile intervals ranged from 33.5 to 49.9 ms and the
longest was 50.2 ms. The desktop contact sheet showed the closest silhouettes
in the two Curl examples. Physical-phone timing and visual review of these
six forms remain open.

The `verify.mjs --generated-build` check replayed the same short Sweep case
through the simulated Wanted Change button. Both timing posts returned 204,
and browser screenshots confirmed the first frame contained lit strands.
The first frame uses the 0.35-second pose, drawn before playback. The browser
time includes the worker request, transfer, upload and two animation frames.

| Desktop worker and desktop Edge | Fresh build | Reused family geometry |
| --- | ---: | ---: |
| Recipe | 5 ms | 12 ms |
| Family geometry | 9,833 ms | 0 ms |
| Apply the personal geometry | 91 ms | 111 ms |
| Geometry checks | 1,736 ms | 2,071 ms |
| Material render and lighting bake | 15,183 ms | 16,044 ms |
| Wanted Change to first visible frame | 27,128 ms | 18,442 ms |

The earlier combined gallery check verified all six prepared playbacks and
stills before stopping on its frame capture. The focused rerun used a browser
screenshot of the composited canvas and passed both build paths. All timing
posts are in the Git-ignored study log. The local desktop worker performs
geometry checks and the reference-quality material bake in this trial.

## Sori reference phone reveal - 2026-11-28

Chrome on the physical Android phone used an Adreno 618, a 392px viewport,
DPR 2.75 and local Wi-Fi. The Sori reveal rendered at 992px wide. Each run
submitted 357 WebGL frames over the 11.9-second reveal. Times are Bangkok local.

| Run time | Average fps | 95th percentile frame interval | Longest gap |
| --- | ---: | ---: | ---: |
| 13:18:29 | 30.0 | 33.4 ms | 49.9 ms |
| 13:18:44 | 30.0 | 33.4 ms | 33.5 ms |
| 13:18:59 | 30.0 | 33.4 ms | 33.5 ms |
| 13:19:25 | 30.0 | 33.4 ms | 33.5 ms |

All four runs shared one 553 ms preparation measurement. Cache state was
unspecified. This measures loading and preparing supplied artwork. Geometry
generation and lighting preparation from fresh onboarding answers remain
unmeasured on the phone. Frame intervals are WebGL submissions.

The earlier Deeper Shadows study on the same phone averaged 30 fps in all
three 992px runs. Its 95th-percentile intervals were 33.4–33.5 ms, with a
33.6 ms maximum. The two Reviewed Lighting runs averaged 30 fps and had
maximum gaps of 33.5 and 49.2 ms. All five shared one 725 ms preparation
measurement. Cache state was unspecified for that page load too.

The standalone desktop check, `node outputs/onboarding-imprint/phone-quality-study/verify.mjs --sori`
with `IMPRINT_STUDY_URL` set to the running study page, checked the artwork
controls, three reveal positions, original Home Bone and
fresh/faded progress renders, and successful timing posts. At 990px both
desktop runs averaged 30 fps. Cold and warm preparation took 142.2 and
136.5 ms. The 95th-percentile intervals were 49.8 and 49.9 ms, with a 50.2 ms
maximum for both. The local raw log is in the Git-ignored study folder.

## Earlier Imprint reveal phone benchmark - 2026-11-28

The earlier standalone WebGL2 study used a prepared synthetic form. Chrome
on the same phone sustained the following results over the 11.9-second reveal.
Each cold load transferred 3.35 MB. Both warm loads used the browser cache.

| Internal width | Cache | First shaded frame | Average fps | 95th percentile frame interval | Longest gap |
| --- | --- | ---: | ---: | ---: | ---: |
| 1,536 | Cold | 1,348 ms | 19.75 | 134 ms | 183 ms |
| 1,536 | Warm | 827 ms | 19.54 | 117 ms | 167 ms |
| 1,170 | Cold | 820 ms | 23.24 | 100 ms | 133 ms |
| 1,170 | Warm | 791 ms | 23.30 | 100 ms | 133 ms |

The offline reveal's final frame matched its reference still pixel for pixel.
At 1,536px the reference filter came 26% closer to the approved still by mean
pixel-color difference than the prior filter. The desktop Intel GPU submitted
357 frames in 11.91 seconds. Fine strands still differed slightly from the
offline reference. The original preview and clip are in the Git-ignored
`outputs/onboarding-imprint/live-renderer/` and
`outputs/onboarding-imprint/orange-tip-growth/` folders.

## Habit confirmation on the preview - 2026-11-28

`node --test tests/onboarding-preview.browser.mjs` passed at 360px with
standard motion and 390px with reduced motion. Cue Continue opened Your
Habit page with the Habits heading at computed weight 700. Both former saved
screens resumed there. A simulated save failure retained the row and offered
retry. Successful confirmation displayed Habit created. Reload retained the
saved entry, and reconfirming after an edit replaced it. The checkbox stayed
unchecked when tapped. The production route check was skipped.

## Habit setup preview - 2026-11-28

`node --test tests/onboarding-preview.browser.mjs` passed against localhost in
Chromium at 360px with standard motion and 390px with reduced motion. Both
runs covered a suggested habit, a custom habit, and keeping an existing habit.
The custom cue and custom habit blocked blank answers. The progress bar held
between choice and confirmation. Simulated storage failure retained both
answers. Retrying saved one confirmation. Back and reconfirmation replaced it,
and reload restored the preview. Tapping the unchecked face left the draft
unchanged. No page errors or external requests appeared.

Focused ESLint and `git diff --check` passed. TypeScript still reports the
unresolved `cloudflare:workers` import in `db/index.ts`. The production route
check was skipped. Quick-tap timing and physical phone review remain open.

## Your usual day labels - 2026-11-28

`node --test tests/onboarding-preview.browser.mjs` passed at 360px with standard
motion and 390px with reduced motion. The preview showed only Wake up and
Bedtime in the activity column, beside the 07:00 and 01:00 hour labels. Changing
bedtime to 02:01 moved Bedtime to the 02:00 row. Reload retained the updated row
and the draft kept the exact selected times. Focused ESLint passed. The
production route check was skipped, and physical phone review remains open.

## Wanted Change and Log preview - 2026-11-28

`node --test tests/onboarding-preview.browser.mjs` passed at 360px with standard
motion and 390px with reduced motion against the running localhost preview.
The journeys exercised a single focus, both directions of the exclusive unsure
choice, and multiple choices with two follow-ups and a focus picked using the
person's wording. Reload resumed a conditional question. A tap and keyboard
input confirmed the time wheels. The read-only Log excerpt showed 07:01 before
01:00 in Circle-day order, updated after Back changed bedtime to 01:01, and
retained both times after reload. No page errors or external requests appeared.

The legacy draft comparison now compares records by value. The frame check
measures the panel's document position to account for automatic viewport
scrolling. Focused ESLint and `git diff --check` passed. TypeScript still reports
the unresolved `cloudflare:workers` import in `db/index.ts`. The production route
check was skipped in this run. Physical phone review remains open.

## Past-experience onboarding preview - 2026-11-28

`node --test tests/onboarding-preview.browser.mjs` passed at 360px with standard
motion and 390px with reduced motion. The test used the running localhost
preview and fresh synthetic accounts. The journey covered the original four
questions, earlier draft compatibility, the uncertain answer, blank description
and status prevention, two separate entries, save retry, Back and reload. It
measured the description heading and Back icon at 24px from the inner border
after motion settled, matched the text field's type to the name field, and
confirmed the progress bar holds during the experience loop. No page errors
or external requests were observed.

Focused ESLint and `git diff --check` passed. The production route check was
skipped in this run. The repository-wide
TypeScript check reported an unresolved `cloudflare:workers` import in
`db/index.ts`. Quick-tap timing and physical phone review remain open.

## Onboarding preview - 2026-11-28

The development-only route is `http://127.0.0.1:3224/onboarding-preview` with
`NEXT_PUBLIC_CIRCLE_AUTH_MODE=test`. Automated tests use synthetic data.

- **Initial preview.** `node --test tests/onboarding-preview.browser.mjs`
  passed at 360px and 390px in Chromium. It covered stable frame edges during
  Page travel, reduced motion, touch and keyboard wheels, invalid and leap
  dates, save retry, reload and a fresh isolated session. Focused ESLint and
  TypeScript passed. The Next webpack production build served the route as 404.
- **Visual follow-ups.** The in-app browser showed the arrow-only Back,
  glass actions and bold choices with Orange selected text. Chromium layout
  fixtures measured the arrow and heading at 24px from the inner border
  at 360px and 390px, with a 44px by 44px button target.
- **Shared shadows.** Chromium CSS fixtures at 360px, 390px and 416px
  confirmed the Orange App Box shadow, neutral shadows on eight representative
  controls, a neutral pressed action and Orange selected text.
  `node --test tests/button-standard.test.mjs` passed 13 of 14 checks.
  The pre-existing Dreamline check expects an old inline version literal.
- **Still open.** Loopback permissions blocked the revised onboarding
  browser suite and the six-tool matrix. The fixtures cover computed styles
  and geometry. The revised full journey, quick-tap animation and physical
  phone review remain open.

## Log and Week Back — 2026-11-28

The Next webpack production build, TypeScript and focused ESLint passed.
All 12 selected Chromium checks passed with compiled CSS, using test-name
pattern `Today previews share|Today Log plus follows|Week compact rows|tool consistency across six|shared App Box geometry`
in `tests/writing.browser.mjs`.

At 360, 390 and 416px, the Log keyboard exit and Week pointer exit restored
the originating Today panel's focus and scroll. The arrows had at least
44px targets. At 390px, Back restored focus to the Log plus while it
was available and to the Log panel after saving removed it. Week's
disclosures and History remained usable. The six-tool matrix passed at
all three widths. At 360 and 390px the four reference App Boxes measured
670px tall with 24px anchors and no nested scroll. Existing ResizeObserver
notices appeared. Physical phones were outside this selection.

## Daily-tool icons — 2026-11-27

Next webpack production build and TypeScript passed. Focused ESLint passed
for the shared controls, Week pages and browser test. With Node 24.22.1
and the installed Playwright cache, all 18 compiled-CSS Chromium cases
passed over local loopback. The pattern was
`Week compact rows|tool consistency across six|shared App Box geometry|Log quiet hour controls|Today Log plus follows|Notes collection and full-page writing|Routine approved edges|Routine header reflection`
in `tests/writing.browser.mjs` with `CIRCLE_PRODUCTION_CSS=1`.

At 360, 390 and 416px the Notes Back arrow retained the Back name and
at least a 44px target. The Notes and Log plus marks used 16px/700.
Week’s goal, Day’s record and History marks rendered the existing
right chevron turned 90 degrees. Keyboard and pointer interaction
passed, and both Week headings retained the verified typography.
The 390px Week, Week History and opened Note screenshots were inspected.

The six-tool matrix checked visible anchors and the 670px floor at
360, 390 and 416px. Note, Deep Thoughts, Habit and Protocol measured
670px with 24px anchors and no nested scroll at 360 and 390px in the
844px-tall geometry selection. The 360×740 Notes case retained its
566px floor and natural growth. Existing ResizeObserver notices
recurred. Physical phones and other engines were outside this selection.

## Week typography — 2026-11-27

Next webpack production build and TypeScript passed. Focused ESLint passed
for `tests/writing.browser.mjs`. With Node 24.22.1 and the installed
Playwright cache, `CIRCLE_PRODUCTION_CSS=1` and test-name pattern
`Week compact rows|tool consistency across six|shared App Box geometry`
passed all eight selected Chromium cases over local loopback.

At 360, 390 and 416px, This week and Day’s record both measured 28px/700,
33.6px line height and −0.42px letter spacing. The disclosure measured at
least 44px high and its arrow stayed Orange. Enter opened the empty
record, Space closed it, and a pointer click on the populated disclosure
showed the two seeded activities. Week’s header and content anchors
measured 24px.

The six-tool matrix passed at all three widths. At 360 and 390px, Note,
Deep Thoughts, Habit and Protocol measured 670px tall with a 24px content
anchor and no nested scroller. Physical phones and other engines were
outside the verification.

## Deep Thoughts History and Quote — 2026-11-27

`node node_modules/next/dist/bin/next build --webpack` passed, including
TypeScript. Focused ESLint passed. With Node 24.22.1 and the installed
Playwright browser cache, all eight selected Chromium cases passed using
`CIRCLE_PRODUCTION_CSS=1` and the test-name pattern
`Deep Thoughts History/Trash|Quote visits rotate|normal-motion Quote flips|legacy Deep Thoughts keeps|tool consistency across six`
in `tests/writing.browser.mjs`. The sandbox blocked browser loopback, so the
successful checks ran with loopback access outside it.

The signed-in journey checked immediate reaction controls, both reactions
and both swipe exits, unchanged question and unsent draft, reload, cached
offline quotes and an empty catalog. The legacy journey checked immediate
controls, forward-swipe return to the same answer and deliberate Next
question. The normal-motion quote flip kept the frame filled.

History showed the saved Circle-day date alongside the original timestamp.
The unsent row retained its Unsent marker. Trash, restore and permanent
deletion passed at 360 and 390px, and a long History grew without a nested
scroller. The six-tool matrix measured the 670px floor and 24px anchor
at 360, 390 and 416px. Earlier browser attempts exposed an asynchronous
History fixture read and an older legacy entry path. Both passed after
fixture corrections. Physical phones and other engines were outside
this selection.

## Today panel refinements — 2026-11-27

The Next webpack build and focused ESLint passed. The first refinement pass
passed 14 writing-browser cases and seven Explore cases with the compiled
CSS. It covered the new preview content, independent Deep Thoughts draft
recovery, Log's current-hour plus, Week's Sunday evening change and cross-month
date range, and the opened-tool layout.

After adding the preview labels, question spacing, and five-hour Log, all 12
selected cases passed with `CIRCLE_PRODUCTION_CSS=1` in
`tests/writing.browser.mjs`. The selection covered Today previews,
Deep Thoughts draft recovery, both Log boundary cases, and the six-tool
consistency matrix. At 360, 390 and 416px the populated and empty panels
stayed 344px tall. The second question started just below mid-panel, and
both questions opened the expected editor. Routine, Protocol and Week
labels measured 18px/700 with 18px/400 values. The Routine and Protocol
status dots used Orange. All five Log activities shared the same left edge.
At 06:00 Log changed from 03:00–07:00 to 04:00–08:00 and retained the
closing day's 05:00 activity. The plus opened the correct hour and return
focus fell back to the Log panel after a save removed it.

After the divider-color change, the webpack build passed again and the
restarted [local Today preview](http://127.0.0.1:3001/os/today) returned HTTP 200.
Its served CSS used the Orange token for the shared Notes and Deep Thoughts
divider. That last change was checked against the served CSS. The Chromium
results above are from before the color change. Physical-phone review and
the existing ResizeObserver notices remain open.

## Today preview carousels — 2026-11-26

The local Next webpack build passed, including TypeScript. The isolated
Chromium fixture used the compiled CSS at 360, 390 and 416px. Each Today row
had one 344px-tall lead panel, a 24px leading inset and a visible neighbour.
The shared 36px radius, horizontal snap, 260ms scale transition and reduced
motion were measured. A touch swipe settled on Deep Thoughts at 390px, and
tapping the peeking edge opened Deep Thoughts directly. Each tool opened
directly at all three widths, including Week, and Today restored focus to
the panel after returning.

Empty panels showed their tool names, with the question and clock present.
The populated fixture checked the saved note and clipped excerpt, today's
Routine items and completion count, the running Protocol terms and day, the
current Log activity, and the first Week goal with a step due that day. The
Log preview changed from 04:00/05:00/06:00 to 05:00/06:00/07:00 while Today
stayed open. The 05:00 entry remained on the closing Circle day.

The compiled-CSS six-tool matrix passed at all three widths. Note, Deep
Thoughts, Routine and Protocol kept the 670px opened floor and 24px content
anchors at 360 × 844 and 390 × 844, with no inner scrolling in the resting
geometry checks. The three Notes journeys and the full Log rollover journey
passed. Three bottom-navigation fixtures initially targeted the retired Note
flow. All three passed after updating the fixtures for the Notes collection.
Across those runs, the 17 distinct writing-browser cases and all seven Explore
cases passed with `CIRCLE_PRODUCTION_CSS=1`. Focused ESLint also passed.
The local production preview served Today and Explore with HTTP 200
on port 3001 and returned the updated carousel CSS. Known ResizeObserver
notices and physical-phone acceptance remain open.

## Notes collection — 2026-11-26

Local Chromium with synthetic sign-in and compiled production CSS verified
the empty collection, panel order, both 4px gaps, 16px excerpts and the 2-, 4-
and 6-line limits at 360, 390 and 416px. The newest and second newest notes
aligned at the top. Today's notes showed a time. A separate case verified
the short date `Nov 25` on older recovered notes. A synthetic legacy
check-in record stayed in the compatibility view and was absent from the
collection. An empty collection had no status message.

The focused selection covered the footer plus, returning focus to a saved
panel, offline creation, reload, storage failure with text retained and
retry, individual-note Trash and Restore, and `/os#note` entry. The selection
passed 10/10 after the preview limits and legacy display changes. After the
16px excerpt change, the three Notes journeys, three six-tool consistency
cases and two App Box geometry cases passed 8/8. The latter measured a
670px floor and 24px content anchors at 360 × 844px and 390 × 844px. Long
notes grew with the document and had no inner scroller. The final webpack
build and focused lint passed for this selection.

The later shadow-only build passed `next build --webpack`. A Chromium
fixture using the styles served by the restarted local preview measured the
exact shadows at all three widths. The Notes panels kept the two inner
highlights and outer Ink shadow. The Notes App Box, navigation pill, Explore
navigation circle and Explore panel matched the prior full glass shadow.
The Today and Explore routes returned HTTP 200.

The compatibility model selection passed 31/31. Earlier writing and Imprint
model checks passed 29/29. Physical phones and hosted use remain outside
this evidence. Existing ResizeObserver notices still appeared. Some older
browser fixtures still use the retired Notes History or New Note controls,
and the full browser suite was not run.

## Log timeline layout — 2026-11-26

Local Chromium using the production CSS verified the 06:00 first row, a
centered 44px Orange plus that adds one hour, and retention of the added row
after reload. The layout passed at 360, 390 and 416px. At 05:59 the fixture
added 05:00 as the last row, and the plus disappeared. An activity logged in that
row stayed on the closing Circle day when Log reopened at 06:00.

The focused browser selection included History, past corrections, the
six-tool matrix and shared App Box geometry. Thirteen cases passed on the
first run. Four assertions needed the new control label or a settled frame
before reading the target size. A rerun of the six affected cases passed,
giving 17 distinct passing cases across the two runs. The production build,
focused lint, and 13 Log History and Imprint model tests passed. Phone review
remains open. The [hosted Log rehearsal](#hosted-log-sync-rehearsal--2026-11-25)
covers the separate sync pilot.

## Home Imprint and compact navigation — 2026-11-25

The Home launch, Imprint crops and compact navigation passed the local Chromium
checks at 360, 390 and 416px. The Imprint used the same dimensions in all three
positions. The old decorative threads were absent. The removal run passed all
12 selected browser checks, including Routine alignment at 1280px.

In a local webpack production build with synthetic sign-in, three checks
passed for offline Home and its cached Imprint, an old `/os#note` link, and
unfinished Day One at 360 and 390px. An initial offline test found Today’s
entry script missing from the cache. The worker now primes the route assets
and explicitly caches the Imprint files. The final production rerun passed.
The writing-to-Imprint pulse cases passed at 360 and 390px. Three template
adoption cases passed with the updated Today links.

The final webpack build and focused lint passed. With
`CIRCLE_PRODUCTION_CSS=1`, all 11 selected writing-browser cases passed for
navigation, Imprint placement and the six-tool layout. Five Explore cases
passed in an isolated run. The combined run timed out waiting for Explore
fixtures to mount. The isolated run completed all five cases.

The bar measured 60px high, the Explore circle 60 × 60px, the split 8px and
the icon-to-label gap 4px. Navigation and focused frames shared horizontal
edges and kept a 16px vertical gap. At 360 and 390px on an 844px viewport,
Note, Deep Thoughts, Routine and Protocol had a 670px floor, 24px content
anchors and no inner scrolling. A separate first-entry Routine check still
found extra document scroll. At 390 × 844px, toggling between the old and
compact bar in the same fixture measured a 930px document in both cases.
Physical phones and the hosted version of these interface changes remain
outside this evidence.

## Hosted Log sync rehearsal — 2026-11-25

Two isolated 390 × 844 Chromium profiles used a localhost production Next.js
build and disposable Free Supabase in Singapore. The project received the
account-writing prerequisite and Log migrations. Two synthetic accounts used
hosted password sign-in. A separate account started with an empty inventory
and received 403 when it attempted a write for the first account.

The [browser journey](../tests/log-sync.browser.mjs) passed after including the
first-sign-in alias step. It checked an empty Log, offline saves and reload,
exact retry after a dropped server reply, both review choices, Saved copies,
the original time range and pre-06:00 Circle day, a newer clear during review,
a stale upload after clearing, and mismatched ranges. The independent offline
entry appeared once on the other profile. The final hosted database held three
records including one clear, seven receipts, and zero records for the second
account.

`next build --webpack`, focused ESLint, and all 14 tests from `node --test
tests/log-sync-database.test.mjs tests/log-history.test.mjs
tests/log-imprint.test.mjs` passed. The hosted route returned 404 with a missing
or mismatched `CIRCLE_LOG_SYNC_TEST_ORIGIN`. The disposable build and project
were removed, and the project was absent from the Supabase project list.
Physical phones and beta activation remain pending.

## Log sync and conflict choices — 2026-11-24

Two isolated 390px Chromium profiles used a production Next.js build with real
Auth and PostgREST on disposable local Supabase. Activities and moments saved
offline survived reload. A dropped reply retried the exact write without
duplication. Different hours synced independently. When two entries claimed
one hour, the first accepted entry appeared in Log and the other stayed
readable in History. An entry made before 06:00 kept its assigned Circle day
after reopening the same browser storage in a different time zone.

The follow-up checked both conflict choices. Using the device's words kept
the synced ID and timing and wrote a correction. The offline choice survived
reload and a lost reply, and both copies remained under Saved copies. When a
newer clear arrived during a same-entry choice, the app asked for a fresh
review. Keeping the synced copy kept the clear. Different ranges offered only
the synced choice. Stale uploads and a separate account were denied.

[Browser journey](../tests/log-sync.browser.mjs). The production webpack build,
focused lint and 14 tests from `node --test tests/log-sync-database.test.mjs
tests/log-history.test.mjs tests/log-imprint.test.mjs` passed. The 390px
compiled-CSS six-tool matrix and Log correction journey passed on a rerun
after Vite reloaded during the first selection. Shared focused floors measured
648px and content anchors 24px. Existing ResizeObserver notices remained.
Disposable stacks and builds were removed. Hosted Log and phone checks remain
open.

## Chapter sync and conflict choices — 2026-11-23

Two isolated 390px Chromium profiles passed exact-edition resume, offline save
and reader reopen, and exact finish retry after a lost reply. Home kept the
original finish color on both profiles and pulsed on the originating device.
A separate account could neither read nor change the run. The production
Next.js route, Auth and PostgREST ran on disposable local Supabase.

Basic sync also passed on disposable hosted Supabase. Simultaneous writes
produced one accepted revision and one competing copy. The exact finish retry
left one completed run at revision 3 with three receipts. A prerequisite
migration hit a timestamp collision in the migration tracker. Its schema was
verified before the remaining migrations continued. The Free project was
deleted and checked absent. [Hosted browser runner](../tests/catalog-chapter-live.browser.mjs).

The later review flow passed locally. Explore opened the original edition even
when a newer one was listed. Both choices, reload, a lost reply, and a newer edit
were covered. A synced finish stayed read-only and a finish present only on the
device remained readable. Both reviewed copies stayed on that device. The
production webpack build, focused lint, six focused tests and four Chapter
browser checks passed. [Local browser checks](../tests/content-admin.browser.mjs).
Hosted evidence covers basic sync. The later review and deletion have local
evidence.

## Chapter sync account deletion — 2026-11-23

Two isolated 390px Chromium profiles signed into the same synthetic account
through a production Next.js build, local Supabase Auth, and PostgREST. One
profile kept a competing copy, chose the synced answers, then saved its next
answer offline. Before deletion the server held one run and two receipts. The
offline profile held both the reviewed copies and the pending answer.

The local Auth admin deletion reduced that owner's run and receipt counts to
zero. The Chapter sync route denied the old token's read and the captured
pending upload. Reconnecting the offline profile returned it to sign-in.
Explore and the exact-edition review URL stayed behind the sign-in screen.
Recreating the same email produced a new account ID with empty Chapter
inventory, no review link, and a fresh cover. A request from the recreated
account claiming the old owner was denied. The control account's synced run
was identical before and after the deletion.

`node --test tests/chapter-sync-database.test.mjs` passed both tests. Focused
ESLint passed for the database and browser tests. The full-stack rehearsal
invoked [the browser journey](../tests/chapter-sync-deletion.browser.mjs) with
the disposable stack and isolated build helpers from the local backup runner.
The disposable containers, volumes and build were removed and cleanup passed.
This evidence covers account isolation for retained local copies. Physical
phones and hosted backup restoration and retention remain separate checks.

## Published Chapter first start and finish — 2026-11-23

The developer reported that published Chapters restarted and did not end on a
left swipe. The reader had been using temporary preview state unless an exact
run already existed. The earlier hosted check seeded a run before opening the
reader. The developer reported a pass for legacy Chapters on the deployed
site and later reported checking published Chapters. The later report did not
include the build, device, browser or steps.

The production-CSS Chromium selection passed three cases at 390px. The new
journey opened the reader with an empty account, began from the cover, entered
an answer, and forced both device stores to reject the save. The same answer
stayed available and retry succeeded. A version 2 Explore link resumed the
unfinished version 1 run. Reload retained the position, the final left swipe
returned to Explore, and the stored record showed one completion with the
original answer. Home rendered the new color and retained it after reload.
Opening the explicit version 2 link showed version 2. The other cases covered
existing-run reload and an Admin preview that saved no personal run.

`node node_modules/next/dist/bin/next build --webpack` passed. The browser
selection used `CIRCLE_PRODUCTION_CSS=1` and `node --test --test-name-pattern
'published Chapter starts|new Chapter exact-version|existing catalog run'
tests/content-admin.browser.mjs`. The updated hosted runner, deployed app and
physical phones were outside this verification.

## Home Imprint strand renderer — 2026-11-23

The developer reviewed the Home Imprint changes and confirmed they look good.
The focused Node checks passed 22/22 on `602ef9d`. They cover strand growth and
packed artwork coverage, distinct saved days, fading, pulse behavior, account
separation, Chapter finish retry and the Routine, Protocol and Log adapters.

```text
node --test tests/personal-imprint-strands.test.mjs tests/personal-imprint-activity.test.mjs tests/chapter-imprint.test.mjs tests/routine-imprint.test.mjs tests/protocol-imprint.test.mjs tests/log-imprint.test.mjs
```

The browser evidence below records the earlier local and hosted-data runs. The
documentation update added no browser run. The deployed Chapter journey and
physical-phone coverage remain open.

## Hosted catalog Chapter resume and finish — 2026-11-23

An isolated production Next.js build used real Supabase Auth and catalog reads
with writing sync off and the signed-in Imprint review enabled. At 390px in
Chromium, a temporary account with a saved version 1 run resumed on its question
after reload, with the original answer, while version 2 was published. The
normal finish swipe saved one completed run. A reload preserved the completion
and Home rendered its saved contribution. A second account previewed the same
Chapter with an empty run store and unchanged Home artwork. The unsigned
catalog request returned 403.

The real History projection, given the persisted run and both hosted versions,
returned the exact version 1 title, question and answer. The developer confirmed
that standalone catalog Chapters need saved evidence for internal use and future
Athena retrieval. A user-facing History entry is outside this acceptance scope.
The test verified device storage. Server-side Chapter sync and Athena's authorized
access to records for the same account remain future work under the
[evidence contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md#athena-evidence-and-user-controls).
The browser used a local production build and hosted data. Physical devices
and the deployed UI remain unverified.

The production webpack build and nine focused catalog, Chapter History and
Imprint tests passed. The hosted runner
`node --env-file=.env.local scripts/check-content-admin-live.mjs --write --app --catalog --chapter-browser`
passed 17 checks before cleanup. Two temporary accounts, the grant, draft,
versions, and operation receipts were removed by exact identity. Absence checks
passed. The first hosted run stopped on an incorrect preview selector and also
confirmed cleanup. No product code, migration or deployment changed.

## Chapter finishes on Home Imprint — 2026-11-22

Two compiled-CSS Chromium cases passed at 390px in the synthetic signed-in
harness. The Chapter case resumes Day One and a bundled published Chapter
from their saved finish Pages. The actual final swipe saves each while
offline, Home pulses twice with one day's growth, and reload shows the
saved color without replay. Forced failures in both local stores leave the
last saved patch intact. The delayed-artwork Home pulse case also passed.
See the [November 23 follow-up](#hosted-catalog-chapter-resume-and-finish--2026-11-23)
for the hosted catalog route. Physical devices remain unverified.

40 focused model tests passed, including the 06:00 boundary, old-run exclusion,
retry age, and preservation of exact-version history. The Chapter compiler
checked 33 sources and zero quests. Focused ESLint and TypeScript passed.
Two other Day One simplification assertions still expect the retired Week
gate and fail independently of this Chapter Imprint change.

## Log blocks on Home Imprint — 2026-11-22

The synthetic signed-in Chromium journey at 390px saves a Log block offline
before its end, enters Home, advances the clock through the boundary, and
observes a single pulse. A later save for an already-ended slot pulses in the
same patch and preserves the first day's age. The journey also checks settled
color on reload, a forced failure of both local stores, removal of a supporting
block and the last block, and word edits without another pulse. The model
checks pin midnight and 06:00 attribution, DST
ambiguity, the shared Week clock, and stale-copy suppression after clearing.

The compiled-CSS selection also verified full-page Log adoption at
360/390/416px, past Log corrections at 360/390px, the Week task Imprint path,
and 360/416px tool matrices and reference geometry at 360/390px. The 390px
matrix missed a Deep Thoughts Trash header animation sample in that selection
and a Protocol draft header animation sample on rerun. It passed in isolation
against the freshly built CSS. The Log-specific and Week Imprint paths
passed both selections. Hosted and physical-phone journeys
remain outside this local evidence.

## Protocol seals on Home Imprint — 2026-11-22

The developer later reported reviewing Protocol and said it worked. The device
and browser were not recorded.

The 390px Chromium case uses the actual Protocol controls, account-scoped local
stores and Home canvas in the synthetic signed-in harness. A term tick alone
leaves the canvas unchanged. A seal while offline colors one patch and pulses on
Home arrival. Reload shows the same settled pixels without a pulse. Undo of a
required term removes the color, and re-sealing returns the same color and
original fade clock. When both local stores reject the next seal, Home stays
empty through reload. Browser networking was restricted to the local harness.

`CIRCLE_TEST_HOSTED_IMPRINT=1 CIRCLE_PRODUCTION_CSS=1 node --test` on the selected
`tests/writing.browser.mjs` cases passed the final eight-case run. It covered the
Protocol seal journey and interaction audit, Routine/Week and delayed Home pulse
regressions, the 390px tool matrix and both geometry checks. The 360px and 416px
tool matrices passed in the earlier run. The first 390px matrix missed a
Deep Thoughts Trash header animation sample and passed on rerun. The earlier
Protocol journey clicked the re-check during its busy state; waiting for the
control to settle allowed the failure and reload checks to run. The shared
Note, Deep Thoughts, Habit and Protocol references measured 648px high with
24px anchors and no nested scroller at 360/390px. Chromium emitted the known
ResizeObserver notification during other tool journeys.

41 focused model tests passed. They include original age after re-sealing,
duplicate acceptance, two seals sharing one day, older untracked seals, required
and optional terms, archive behavior and the 06:00 boundary. The pre-existing
Protocol Footer source assertion also failed before editing. This is local
Chromium evidence. Real phones and the deployed signed-in journey were not tested.

## Local synthetic backup and restore — 2026-11-15

Developer approved the automated local rehearsal, official image downloads,
disposable resources, deletion/interruption diagnostics and listed records.
Added scripts/check-backup-restore.mjs and tests/backup-restore.browser.mjs.
No product runtime, migration-file, hosted-resource, live-sync, commit or deployment
change. Existing working-tree changes and real November 12 backup preserved.

Final command: node scripts/check-backup-restore.mjs --write
(Supabase CLI 3.1.0; Docker engine 29.9.3; local PostgreSQL 17.11.0.011).
The runner creates unique source/target project IDs under outputs, copies only
repository migrations into the source, excludes hosted environment files/variables
and privileged app configuration, and uses generated local identities/keys.
CLI-default published ports are rebound to loopback before fixtures; gateway
certificates are retained in temporary snapshot images and dependent services
restart after DB rebinding. Source/target Auth uses ES256; no private key enters
the browser. Source public/private schema ownership and a synthetic custom role
are restored using the disposable local bootstrap administrator.

Fixtures use real writing models/sync/RPCs: 6 heads, 10 receipts, 1 stored conflict
and 1 resolution; Note revisions, dated empty clearing, Deep Thought source and
Trash are present. Three synthetic Auth users/identities, two immutable article
editions, catalog/media links, receipts and one pixel image are included.
Exact row digests across 16 selected tables compare all restored values without
printing Auth rows. Only auth.users/auth.identities are backed up here, not full
Auth sessions/provider configuration. Media uses a separately hashed 5,632-byte
archive of the actual owned local volume (/mnt), cleared before each restoration;
downloaded pixel bytes must match. This file-backend method is local-specific.

Final run circle-rehearsal-075be178 passes two normal restores. Each includes
exact rows, media hash, same-account login, empty B/anonymous denial and stable
retry preserving writing/receipts. Each restored app run passes 360/390px,
including Note/Deep Thought exact text, clearing, reload and empty B History:
1/1 browser test per restore, 30478ms and 32125ms, with no page errors.
Setup gates are seeded; writing fixture creation uses models/RPCs, not authoring UI.
Build/TypeScript and final focused lint pass. Existing writing/model/transport/
resolution suite passes 69/69 (23866ms). git diff --check passes.

Missing backup and modified digest are rejected. Interruption terminates the
actual import connection after a pre-commit marker; subsequent metadata confirms
rollback. This is a pre-commit SQL transaction failure test, not power-loss or
mid-COPY certification. No incomplete restore is offered to a production reader.

Measured diagnostic FAIL: after backup, a newer Note edit is accepted, an entry
is permanently deleted through the model/sync path, and another Auth account is
deleted. Restoring the older snapshot loses that newer edit and brings back
the deleted entry/account. No independent deletion safeguard was implemented;
the rehearsal intentionally records this open release gate.

Measurements: backup/archive creation 1090ms; SQL import/schema-notification
626ms and 452ms; simulated post-backup loss window 1321ms; cleanup 7967ms.
The data/schema/role SQL artifact is 98,659 bytes. Full run before cleanup is
227661ms including local stacks, build and both browser runs. These tiny-sample
timings are not a production RPO/RTO, media-inclusive restore time or safe
reopen time. The loss window is the scripted scenario, not a chosen backup cadence.

Evidence: outputs/backup-restore-final.log, outputs/backup-restore-result.json
and outputs/backup-restore-focused.log. Earlier iterative failures are in
outputs/backup-restore-run*.log: initial network binding, generated certificates,
stale DB connections, server-conflict fixture, storage path/copy, acknowledged
deletion state and restore role privilege. Those failures were not product fixes
or passes. One earlier successful rehearsal preceded the final measurement change.

All final owned containers/volumes, network, snapshot images, synthetic dumps,
credentials/build directories were removed and absence checked. Official image
caches remain for reuse; no global Docker prune. The owned preflight config was
removed. Historical schema.sql/data.sql hashes still match earlier inspection.
No real backup contents were imported. Phones, provider backups, off-site cadence,
full Auth/session configuration, 30-day retention and deletion replay remain open.
No geometry/type/motion, Circle-day or immutable product content change; no
geometry measurements or broad optimization were needed.

Next: review durable deletion/account-revocation evidence outside the restored
failure domain and the backup cadence/off-site route before an operating recovery
implementation. See [runbook](BACKUP_RESTORE_RUNBOOK.md).

## Hosted recovery diagnostics and repeat acceptance — 2026-11-15

Developer approved test-side diagnostics, isolated accounts per width, fixture
corrections, hosted writes/cleanup and seven records. paing-branch/main at
3d96cb1; ten pre-existing modified files and two untracked recovery files preserved.
No product runtime change, staging, commit, push, deployment or sync activation.

The browser test now uses a fresh A/B pair for each width. Test-only capture
records Send click/submit timing, answer lengths, button/form readiness and local
entry/draft/queue counts on failure; it does not log credentials or answer text.
The first diagnostic run passed Send and recovery but failed opening the restored
Note from History (59980ms). Source inspection shows History can render during
the App Back transition, while another flip is guarded. The fixture now waits
for the Note Page's os-app-flip class to clear before clicking the History row.
Its exact original-content assertion and all recovery assertions remain.

Final complete hosted runs both pass 1/1 with sequential 360/390px journeys:
77294ms and 71815ms. They cover exact accepted entries/versions/source links,
interrupted recovery/retry, deliberate loss of local-only writing, dated empty
Note revision/history after clearing, stale-copy/fresh-store deletion suppression
and empty account B. Deletion construction remains protocol-level, not new UI
deletion certification. Logs: outputs/writing-recovery-diagnostic.log (failed
History attempt), outputs/writing-recovery-diagnostic-second.log and
outputs/writing-recovery-diagnostic-repeat.log (passes).

Commands: node --env-file=.env.local scripts/check-writing-recovery-live.mjs
--write; node --test tests/writing-cloud-database.test.mjs
tests/writing-transport.test.mjs tests/writing-model.test.mjs
tests/writing-sync.test.mjs; node node_modules/eslint/bin/eslint.js
scripts/check-writing-recovery-live.mjs tests/writing-recovery-live.browser.mjs.
Both final disposable webpack builds/TypeScript and final lint pass; focused
tests pass 58/58 (3464ms). Sandbox Node shim failed; installed Node outside the
sandbox completed these checks. Existing multiple-lockfile warning persists.

All ten temporary users across three runs have confirmed 404 absence. Scoped
read-only SQL verifies zero heads/receipts/conflicts/resolutions for each pair.
The earlier intermittent Send failure did not reproduce; its cause remains
unestablished and it is not marked fixed. Diagnostics remain for recurrence.
No geometry/type/motion, immutable content, Circle-day or personal-data change;
no new geometry measurements or measured optimization were needed.

Next: review this bounded result, then separately scope operating backup/restore
and deletion suppression. Live sync stays off; phones remain deferred. These
passes do not certify backups, retention or protection of unsent/local-only work.
Earlier failed snapshots below are historical evidence.

## Hosted production-writing recovery — 2026-11-14

Developer approved the actual production-store hosted recovery proposal, isolated
sync-enabled build and temporary-account writes/cleanup. paing-branch/3d96cb1;
previous ten-file storage-loss work preserved. Two new files:
scripts/check-writing-recovery-live.mjs and tests/writing-recovery-live.browser.mjs.

The runner copies app/public/config into an outputs temporary build, excludes
.env files, passes public Auth config and enables writing sync only in that build.
The secret key reaches only the Node test worker for temporary-account lifecycle,
never the app server or client bundle. Real Auth, writing RPCs, production CSS,
actual account IndexedDB and production runner are used at 360/390px.
Unrelated setup/delivery gates are seeded while unmounted. Writing is authored
through actual Note and Deep Thought UI; no personal data is accessed.

The rehearsal compares accepted entries, stable IDs, original versions and
attribution against server inventory and recovered ledger. It checks an interrupted
restore with RPC requests blocked; retry recovers exact accepted records. A later
unsynced Note edit and unsent answer are deliberately erased and do not return.
Deletion is authored through existing model/queue code and authenticated RPC,
then tested through product recovery using a captured stale ledger and fresh store.
B's inventory/ledger stays empty. Final run adds actual UI clearing, exact server
empty-revision acceptance and fresh-browser restoration of its original history.

Commands (installed Node v24.22.1 on PATH; existing Playwright installation):

~~~powershell
node --env-file=.env.local scripts/check-writing-recovery-live.mjs --write
node --test tests/writing-cloud-database.test.mjs tests/writing-transport.test.mjs tests/writing-model.test.mjs tests/writing-sync.test.mjs
node node_modules/eslint/bin/eslint.js scripts/check-writing-recovery-live.mjs tests/writing-recovery-live.browser.mjs
git diff --check
~~~

Model/SQL/transport 58/58 pass (3865ms). Corrected hosted rehearsal passed 1/1,
sequential 360/390px journeys (124846ms); production build/TypeScript and lint pass.
Final clearing-inclusive acceptance is NOT complete. The clearing fixture initially
targeted a new blank composer; it now opens a saved History row and asserts its
exact original content before clearing. An assumed Untitled label failed, so the
fixture now selects an actual writing row with the exact-content assertion kept.
Latest final run (outputs/writing-recovery-live-final-result.log) fails at 360px
waiting 45 seconds for Deep Thought Send to create a saved entry (54916ms total).
The screen still shows the question and Send. There is no established cause:
runtime behavior versus fixture/timing remains unresolved. Clearing, stale-copy
and fresh-account checks are unreached in this final run, even though earlier
pre-clearing selection passed both widths. Retain the failing test. First attempt reached interrupted
recovery but assumed a missing ledger was persisted empty; fixture now accepts
absent storage. Second attempt hit default five-second polling during acceptance;
explicit 45-second network polling fixes the harness. No product runtime changed.
Earlier temporary users were deleted with 404 checks; scoped SQL confirmed zero
heads, receipts, conflicts and resolutions for each completed pair. Final users
also have confirmed 404 absence; scoped SQL verifies final writing-table cleanup.
The local account-ID report contains only generated IDs; no credentials or tokens.

Consulted Supabase changelog and official User Management documentation before
implementation. No relevant SDK/schema change required. Outside-sandbox execution
was approved for junctions, browser launch and hosted network access.

Limits: this proves recovery from surviving accepted server records. It does not
restore damaged/deleted server data, certify backups or 30-day deleted-backup
retention, protect unsent/local-only writing or certify physical devices. Terminal
deletion request construction is protocol-level; no new UI deletion acceptance
is claimed. Live sync remains disabled. No migration, personal import, deployment,
geometry/type/motion change or optimization. Next review diagnostics for the
intermittent Send/fixture boundary; any runtime fix needs separate approval.
Operating backup restore and deletion suppression remain later work.

## Storage loss and recovery — 2026-11-14

Developer approved the tests-and-records proposal. Clean paing-branch/3d96cb1;
product runtime, hosted configuration, migrations and writing activation unchanged.

Production checks use a disposable Next webpack build, production CSS, synthetic
signed Auth and disposable persistent Chromium profiles at 360/390px. Note saves
and unsent Deep Thoughts are made through actual UI; unrelated setup/delivery gates
are seeded. Cases remove localStorage only, all local Auth state only, or all origin
data through Chromium's storage API. These are explicit removal simulations, not
evidence of spontaneous OS/phone eviction.

Store cases delete A's writing database, retaining B's exact ledger and an opaque
older local copy. No old copy becomes a saved writing entry. This is a bounded
store-layer import check, not full compatibility-display or cloud resurrection proof.

Commands use installed Node v24.22.1 on PATH and installed Playwright browsers:

~~~powershell
node scripts/check-writing-offline.mjs
node --test tests/writing-storage.browser.mjs
node --test tests/writing-provider.browser.mjs
node --test tests/supabase-auth.test.mjs
node node_modules/eslint/bin/eslint.js tests/supabase-auth.browser.mjs tests/writing-storage.browser.mjs scripts/check-writing-offline.mjs
git diff --check
~~~

Final production recovery 24/24 (137424ms), store 22/22 (8025ms), provider 16/16
(57951ms), controller/proof 12/12 pass. Final isolated production webpack build
including TypeScript, focused lint after fixture corrections and diff checks pass.
Two unchanged menu typography cases remain outside the runner selection; they
are not counted as passing. Initial selection passed 24/24 with
a small raw-store sentinel for Auth loss; the final fixture was strengthened to
real saved writing and drafts. Intermediate stronger run found setup overlay
timing and a nullable empty-draft fixture assumption. Setup is now seeded while
the app is unmounted, and draft reads handle empty content. A Windows EBUSY during
disposable profile cleanup led to bounded retries after existing path validation.
Default Node shim failed; explicit installed Node resolved it. Sandbox junction
and browser-launch restrictions required approved outside-sandbox execution.

No backups, export feature, sync activation, migration, deployment or personal data
changes. Full origin erasure removes the offline shell and unbacked local writing;
sign-in is not a backup. Phone acceptance remains deferred. No measured optimization
or fresh geometry measurement justified. Logs are local ignored outputs/storage-loss-*.

| Removal/failure | Observed recovery boundary |
| --- | --- |
| localStorage only | Durable Auth permits offline return; saved entries, revisions and drafts match exactly. |
| All Auth state only | Offline entry locks; fresh online sign-in exposes unchanged saved Note and unfinished Deep Thought. |
| A writing database only | A ledger opens empty; B's exact ledger survives. Opaque old local copy is not imported by the writing store. |
| All origin data | Offline navigation fails after cached shell removal; online sign-in leaves writing empty. |
| Temporary storage refusal | Existing store/provider checks reject writes, retain retryable draft/open state and recover after storage works again. |
| Clearing/deletion | Existing crash regression checks clearing; store/provider checks scrub deleted bodies and prevent old receipt state from rendering. Remote/backup resurrection remains unverified. |

Next: review a backup/restore design covering saved records, local-only unsent drafts,
ownership, exact acknowledgements and deletion suppression. No such implementation
is authorized by these tests. The absence of recovery after full removal is a
release-readiness gap, not a defect newly repaired in this slice.

## Durable offline entry and crash recovery — 2026-11-14

Developer approved the implementation proposal. main/6a09b62; previous work
preserved, no stage/commit/deployment/hosted change or sync activation.
New offline-auth-store.ts stores proof or closed state in one IndexedDB row with
strict transaction durability and expected epochs. Adapter/controller/types await
local acceptance before opening/signing out. Offline entry rechecks its epoch
after signature validation. Legacy proof imports only into an absent row after
validation; durable closed state wins. Corrupt restore is denied; fresh sign-in
can first write a closed row. Signature validation and backend authorization are
unchanged; refresh tokens are not added to the new store.

Final production-route recovery selection **18/18**, 72938ms. Both 360/390px
crash journeys finish: saved entries/revisions and unsent drafts match; offline
edits survive; clearing remains empty; untouched empty composer creates no saved
entry; completed offline logout remains locked after crash; B is empty and
returning A has exact writing without duplicate revisions. Service worker serves
offline navigation. localStorage proof may still disappear, while the durable
record successfully restores local entry. That qualifies the earlier blocker.

New browser checks cover valid legacy upgrade, closed-state precedence, stale
epoch publication rejection, corrupt state and refused IndexedDB. Forged-proof
and expired-proof fixtures now modify the authoritative durable record. Existing
password recovery, rejection, late restore, alias and cross-tab cases pass.
Controller/proof tests **12/12**, including waiting for durable invalidation before
network logout and handling its rejection while keeping the screen locked.
Final isolated production webpack build/TypeScript, focused lint and diff checks
pass. No new geometry measurement or optimization justified.

Commands used installed Node v24.22.1 on PATH and the installed Playwright cache:

~~~powershell
node scripts/check-writing-offline.mjs
node --test tests/supabase-auth.test.mjs
node node_modules/eslint/bin/eslint.js app/os/auth/offline-auth-store.ts app/os/auth/supabase-client.ts app/os/auth/auth-controller.js tests/supabase-auth.test.mjs tests/supabase-auth.browser.mjs
git diff --check
~~~

Runner outside-sandbox access was approved. Initial run found the forged fixture
still targeting localStorage and a fresh B database without its writing store;
fixtures were corrected, preserving assertions of identity and empty state.
Logout helper now waits for completed sign-out rather than only the immediately
locked screen. Intermediate selection passed 18/18; final code was rerun after
the epoch recheck and expired durable-proof fixture updates. Existing Next/Vite
lockfile, asset and chunk warnings remain. Two old menu typography cases remain
outside the runner's printed behavior selection, not counted as passing here.
Supabase changelog and official onAuthStateChange reference were consulted; no
SDK dependency or hosted configuration changed.

Limits: synthetic local Auth and desktop Chromium; actual phones remain deferred.
Hosted renewal/revocation evidence predates this runtime change, so new hosted
acceptance is not claimed. OS/storage eviction, backup/restore, wider operations
and activation readiness remain open. No personal records, shared geometry,
Circle-day or immutable-content changes. Next review locally, then choose a
separately reviewed operating-recovery slice. Previous failure history follows.

## Forced browser crash writing recovery — 2026-11-14

### Approved diagnostic follow-up

Developer approved investigation, test corrections and the same six records.
Only tests/supabase-auth.browser.mjs changed further. The helper now passes
offline mode to launchPersistentContext before browser startup, and logs startup
tab paths. The test compares entries and drafts before requiring unlocked UI and
reports only proof-presence/shape/owner-match booleans, logout/password-flow markers
and navigator.onLine. No tokens, keys or credentials are logged.

Final runner result remains **15/17** (57908ms). Both crash cases report one blank
startup tab, offline=true, proof present/parsed/confirmed/owner-matching with token
and keys before crashing, and proof absent afterward. Closed marker is null and
password-flow marker false both times. Exact saved entries (including revisions)
and drafts compare equal at both widths before the restored-answer UI assertion
fails on Welcome back. This establishes writing retention and missing local proof
in this bounded journey. Startup-gap correction does not resolve it. The exact
proof-loss mechanism is still unknown; this does not certify hosted/phone behavior.
Later crash scenarios remain unreached. Earlier uncertainty below is qualified
by this follow-up rather than treated as current evidence.

Same documented runner/lint/diff commands: final isolated production build and
TypeScript pass, focused lint and scoped diff checks pass. Outside-sandbox runner
execution was approved for the dependency junction and local browser. All test
profiles are cleaned. No runner or runtime change was needed in this follow-up;
no measured optimization justified. Next review a concrete product proposal for
durable offline proof with safe logout invalidation, then repeat full crash
acceptance. Product sync stays off, phones remain deferred, prior work preserved;
no staging, commit, deployment, migration or hosted modification.

**Approval/Git.** Developer approved the test-and-six-records proposal. main/6a09b62;
pre-existing modified/untracked work preserved. Only tests/supabase-auth.browser.mjs,
scripts/check-writing-offline.mjs and the six named verification/continuity records
changed. No product runtime, hosted data, migration, deployment or sync activation.

**Implementation.** Existing persistent-profile helper now optionally crashes the
Chromium main process through CDP Browser.crash. Before the command it checks that
the browser command line names exactly its disposable profile under outputs.
Disconnection, rather than a normal close or a crash-command reply, proves exit.
The runner explicitly disables writing sync in its disposable production build.
Synthetic Auth and isolated setup gates remain; this does not verify onboarding.
New 360/390px journeys retain existing normal-restart coverage and add planned
crash/offline edits, clearing, empty composer, logout and account-return checks.
Exact entries/drafts are compared; expected downstream cases remain unreached.

**Final observed result: 15/17 pass, 2 fail.** Production webpack build/TypeScript
and focused lint pass. Both normal-restart writing cases and the existing Auth
selection pass. At both widths a saved Note and unfinished Deep Thought reach
IndexedDB before the crash. Offline navigation after actual browser disconnection
is served by the service worker, but the app shows Welcome back rather than the
writing tools. The first restored-answer assertion fails (textbox absent).
This is a reproducible offline-entry blocker in the synthetic Chromium crash
journey, not proof of writing deletion or of a hosted/phone defect. Stored writing
after the crash and the exact Auth cause have not been established. Subsequent
offline-edit/clearing/empty/logout/account-return crash assertions are unverified.
Failing tests remain enabled; no product correction was authorized in this slice.

Commands used installed Node v24.22.1 on PATH and PLAYWRIGHT_BROWSERS_PATH set to
the installed local ms-playwright cache:

~~~powershell
node scripts/check-writing-offline.mjs
node node_modules/eslint/bin/eslint.js tests/supabase-auth.browser.mjs scripts/check-writing-offline.mjs
git diff --check -- tests/supabase-auth.browser.mjs scripts/check-writing-offline.mjs bugs.md docs/USER_JOURNEY_TESTING.md docs/ACCOUNT_WRITING_SYNC.md docs/PRODUCTION_ARCHITECTURE.md docs/CURRENT_TASK.md docs/SESSION_HANDOFF.md
~~~

**Attempts.** Default Node shim could not find Node; used installed v24.22.1.
Sandbox dependency junction failed; approved outside-sandbox execution followed.
First run stopped at ownership inspection because --enable-automation was absent;
the helper now supplies it. Next run crashed the browser but awaited a command
reply that never arrived. The isolated test worker was stopped after checking its
command line; its residual synthetic profile was removed after checking its exact
resolved path remains under outputs. Waiting for disconnection fixes the harness.
Final run reaches the offline-entry failure at both widths. Existing Next
multiple-lockfile and Vite asset/chunk warnings remain. No optimization justified.

**Next/limits.** Review a focused Auth/offline-proof crash investigation and any
concrete product fix separately, then rerun the entire crash journey. Phone testing
stays deferred. OS eviction, cleared storage, backup/restore and hosted crash
acceptance remain open. Shared geometry/type/motion, Circle day and immutable
content are untouched; no new geometry measurement. Sync remains off.

## Natural session expiry and writing recovery — 2026-11-14

Developer approved the natural-expiry follow-up and explicitly deferred the phone
checklist. main/6a09b62; all pre-existing changes preserved. Extended only the
existing hosted verification runner/test and these six records. No product
runtime, hosted setting, migration, deployment or writing-sync activation change.

`--natural-expiry` selects a bounded 390px journey. The isolated Next production
build uses real public Supabase configuration with writing sync disabled; the
secret stays in the Node test process. Two disposable confirmed accounts are
created. Unrelated synthetic setup gates remain seeded, not onboarding proof.

Final production webpack build/TypeScript and focused lint pass. Final hosted
test **1/1 passes**, taking **3628 seconds** after build. The browser remained
offline for the real server-issued token lifetime (initial wait 3600 seconds),
using the signed JWT exp plus five seconds. No clock, token or SDK expiry metadata
was altered for this natural-expiry phase. After the wait the test verified the
issued token was unchanged and actually expired, closed the app tab and reopened
the real /os route in a new tab of the same browser context. Navigation came from
the service worker. The unfinished Deep Thought and saved Note returned exactly.
On reconnect/reload a different, unexpired signed token was issued. Saved entries,
versions and unfinished drafts matched the before-wait snapshots exactly.

The existing early-renewal/revocation/account-switch checks also passed at 390px:
refresh token rotation, rejected revoked refresh, app lock, empty B entry and
returning A. After revocation /user returned 403 with 3598 seconds remaining on
the issued token. Both exact synthetic accounts were deleted and GET absence
checks returned 404. Disposable build cleanup completed; process exit was zero.

Commands with installed Node v24.22.1 and installed Playwright cache:

~~~powershell
node --env-file=.env.local scripts/check-auth-recovery-live.mjs --write --natural-expiry
node node_modules/eslint/bin/eslint.js scripts/check-auth-recovery-live.mjs tests/auth-recovery-live.browser.mjs
git diff --check
~~~

The approved outside-sandbox command was needed for build junction, loopback and
hosted access. Existing Next multiple-lockfile warning remains. No product defect
was found and no optimization justified. Geometry/type/motion, Circle day and
personal evidence were untouched; no new geometry measurement claimed.

This closes the bounded natural-token-expiry gap left by the earlier early-refresh
run. It verifies tab reopening in desktop Chromium at 390px, not a physical phone,
new browser-process restart after expiry, crash or OS eviction. Phone acceptance
is deferred at the developer's request. Lost devices, unconfirmed hosted denial,
true contention, backup/deletion and other activation gates remain open.


## Hosted account-session recovery — 2026-11-14

Developer approved the verification-only runner/browser/records slice, including
two disposable hosted accounts. main/6a09b62; prior modified/untracked work
preserved. No product runtime, hosted configuration, migration, deployment,
personal evidence or writing-sync activation changes.

New `scripts/check-auth-recovery-live.mjs` copies the allowlisted production
sources into a disposable build without .env files, sets writing sync disabled,
and starts a separate loopback app. Only the public Auth configuration reaches
the app. The secret remains in the Node verification process. The browser allows
only that app and the configured Supabase origin. Two confirmed synthetic accounts
are created with harmless credentials/writing; exact account deletion and 404
absence checks run in finally, including after failed assertions.

Final production webpack build/TypeScript and focused lint pass. Browser test
passes **1/1**, containing sequential actual-app journeys at **360/390px**:
real sign-in; Note autosave; unfinished Deep Thought; offline reload/return;
real refresh-token rotation; global revocation; rejected refresh; app lock after
rejected renewal; fresh B onboarding without writing controls; logout and restored
A. Saved entry/revision and unfinished-draft snapshots match exactly after
revocation and return, without duplicate saved revisions. Unrelated setup/delivery
gates are seeded in synthetic A; onboarding is not certified.

The test deliberately sets only persisted SDK expires_at scheduling metadata to
request renewal early. Signed tokens are not forged or changed. **Natural JWT
expiry is not verified.** Direct hosted /user requests after global revocation
returned **403** at both widths with **3596 seconds** remaining on the issued
token. Revoked refresh requests were rejected. This measures the configured
service's immediate response in this run, not a universal revocation-time promise.

Commands (installed Node v24.22.1 and existing Playwright cache):

~~~powershell
node --env-file=.env.local scripts/check-auth-recovery-live.mjs --write
node node_modules/eslint/bin/eslint.js scripts/check-auth-recovery-live.mjs tests/auth-recovery-live.browser.mjs
git diff --check
~~~

Initial sandbox dependency-junction creation failed EPERM before hosted accounts
were created; approved outside-sandbox rerun was required. First hosted attempt
hit the default five-second sign-in wait and confirmed cleanup of both accounts.
With a 30-second browser assertion allowance the final run passed in 29 seconds
after build. Existing Next multiple-lockfile warning remains. Diff check passes
with an existing debug.log line-ending warning. No optimization justified.

Remaining: natural token expiry, physical phones/PWA, crash/OS eviction,
unconfirmed-user hosted denial, lost devices, true contention, backup/deletion
and activation readiness. This does not certify all writing-sync gates. The
previous phone checklist remains the immediate device acceptance action.


## Real-app offline writing recovery — 2026-11-14

**Scope/Git.** Developer approved the production-route offline verification proposal,
runner, existing Auth suite extension and six owning/continuity records.
main/6a09b62; prior modified/untracked work preserved. No product runtime code,
shared geometry, migration, hosted account/database, environment, staging, commit
or deployment changes. Product writing sync stays off.

**Implementation.** scripts/check-writing-offline.mjs copies an allowlist of app,
public and build configuration into a disposable workspace build, links installed
dependencies and builds Next with synthetic Auth configuration. It does not copy
.env files. A separate loopback server leaves the original review build intact.
Existing ES256/Auth fixtures are reused. Unrelated setup/delivery completions are
seeded only in isolated account A; this is not onboarding/delivery certification.
Notes and Deep Thoughts themselves are authored through the actual production UI.

At 360/390px, persistent Chromium profiles close completely and reopen with
offline mode set before navigation. Both offline navigation responses explicitly
come from the actual service worker. Saved Note and unfinished Deep Thought return;
offline Note edits and draft edits survive a second offline process restart.
The Deep Thought stays unsent, with no saved answer. Offline logout stays locked
through reload. Reconnecting and switching to fresh B gives an empty writing ledger;
returning to A retains its exact saved entries, with no duplicate revisions.
HTTP/Auth requests outside the approved local/synthetic fixtures are blocked;
synthetic Auth also refuses requests during the offline phases. Profiles/builds
are cleaned after checking resolved paths remain under workspace outputs.

**Checks.** Installed Node v24.22.1 on PATH and installed Playwright cache:

~~~powershell
node scripts/check-writing-offline.mjs
node node_modules/eslint/bin/eslint.js scripts/check-writing-offline.mjs tests/supabase-auth.browser.mjs
~~~

Final isolated production webpack build/TypeScript passes. Final focused Auth/
recovery browser selection passes **15/15**, including the two new real-app cases.
Focused lint and scoped diff checks pass. Earlier full Auth selection was 15/17:
two unchanged menu tests expect 650 weight, while current shared design renders
700. git show HEAD confirms the old assertion. They remain unchanged and are
explicitly outside the runner's printed authentication/recovery selection. No
blanket full-suite pass or product defect is inferred.

Earlier fixture attempts found absent fresh-account main-state bytes, then
body-free retired draft markers, then an empty B ledger that has never been
written. The fixtures now seed unrelated setup explicitly, wait for actual
accepted records/draft bodies, and accept an absent ledger only for the empty
account. No product correction was needed. Existing Vite asset/chunk-size and
Next multiple-lockfile warnings remain. No optimization was justified.

**Limits/next.** This establishes normal Chromium process restart of the real
production route using local signed Auth fixtures. Real phone browsers/installed
PWA, live hosted expiry/revocation, crash/OS eviction, cleared-site storage,
backup/deletion and other-domain sync remain open. Geometry/motion were untouched;
no fresh geometry measurement is claimed. Next run the phone checklist below,
then prepare separately reviewed hosted-session/operating recovery work.

### Phone acceptance checklist

Use the current reviewed build on your primary phone; record phone model, OS,
browser/version and whether opened from a browser or Home Screen. Use harmless
test text and an account that already has access to the writing tools.

1. While online, open Note and Deep Thoughts once. Save a short test Note and
   leave a different answer unfinished. Wait for the Note's normal autosave.
2. Turn on airplane mode and ensure Wi-Fi is off. Fully close the app/browser,
   then reopen Circle OS. Check both texts return with the same question.
3. Edit the Note and unfinished answer offline. Pause, fully close and reopen
   again while still offline. Check both exact texts return.
4. Reconnect. Check the Note appears once in History, with its latest wording;
   the unfinished answer remains unfinished.
5. If testing logout, sign out offline and reopen: local writing must stay hidden.
   Reconnect and sign into the same account to confirm the retained writing returns.
   Do not clear site data or remove the installation as part of this check.

Report the first failing step, or all passed, with the device details.
Device acceptance remains pending until actually run.

## Writing browser-restart recovery — 2026-11-14

**Approval and scope.** Developer approved the concrete test/documentation proposal.
main/6a09b62; prior modified/untracked work preserved. Only the two existing writing
browser suites and the five approved records changed. No product code, hosted
database, environment, migration, staging, commit or deployment changed.

**Developer reports.** Explore reviewed; Protocol and Article publishing tested.
The developer also reports the Note caret issue fixed. Device/browser and detailed
steps were not supplied; this is reported acceptance, not a new measured phone test.

**Implementation and evidence.** Persistent synthetic Chromium profiles retain
the actual writing-store IndexedDB across a full normal browser-process close
and relaunch on the same origin. Storage equality verifies saved history and
unfinished drafts; account B starts empty and returning to A retains its state.
The local PostgreSQL fixture remains alive independently of the browser. A denied
upload and a server-accepted upload with its reply lost both retain the exact
pending operation across restart. Recovery drains that operation; repeating sync
creates one saved version, and the lost-reply case leaves the accepted head exactly
unchanged. External requests are blocked. Profiles are removed only after checking
their resolved paths stay under the workspace outputs directory.

Final command with installed Node v24.22.1 on PATH and
PLAYWRIGHT_BROWSERS_PATH pointing to the installed ms-playwright cache:

~~~powershell
node --test --test-reporter=tap tests/writing-storage.browser.mjs tests/writing-cloud.browser.mjs
~~~

**37/37 pass**, including three new restart cases. Focused ESLint passes for both
files. Initial restart assertions passed, but Vite watchers emitted EBUSY on locked
Chromium Cookies files. Both test servers now ignore outputs; the final complete
run has no such failure. Earlier Note diagnostic browser checks hit sandbox
ERR_NETWORK_ACCESS_DENIED before reaching the app. The writing suites ran with
approved outside-sandbox loopback access.

**Boundaries.** This is normal desktop Chromium process restart using the actual
product adapter with synthetic local HTTP/Auth/PostgreSQL fixtures, not a crash,
hosted Auth/session test, real-phone test, offline page startup or OS eviction.
Existing offline writes, rollback, quota, corruption, conflicts and account guards
also pass in the final suites. No geometry/type/motion changes; previous measured
tool dimensions are unchanged by this test-only work, not remeasured here.
No measured optimization justified. Product writing sync remains off.
Next prepare a separately reviewed production-route offline-startup and target
device recovery slice; hosted expiry/revocation and operating recovery remain open.

## Approved hosted template acceptance — 2026-11-14

Developer explicitly approved the prepared migration/test/cleanup and requested
continuation. Preflight confirmed template helper absent and existing publisher
present. Applied migration 004 once successfully through Supabase; subsequent
query confirmed helper present, anonymous publisher execution false and ordinary
delegate execution false. Do not reapply 001–004.

Final command (installed Node v24.22.1/Playwright cache, approved outside sandbox):
`node --env-file=.env.local scripts/check-content-admin-live.mjs --write --app --catalog --templates`.
Final exit 0: **88 functional checks**, the real browser Explore → setup →
Routine Add/Protocol Start → checkbox completion → reload, followed by both
template types' withdrawal/restore and **Synthetic cleanup confirmed**. Both
accounts, temporary grant, four draft/catalog identities, immutable versions,
asset references/image and operation receipts were removed by exact registered
identities, with absence checks. All earlier attempts also confirmed cleanup.

Attempts identified old signed-out expectation (403 versus current 401), changed
image expectation (400 versus current 503), a real destination bug and a browser
fixture SecurityError. Changed-image rejection now independently checks original
stored bytes; the 503 classification remains unresolved. The actual product fix
stores the intended shared Routine/Protocol page index atomically with adoption,
using the unchanged shared version identifier. Final webpack build/TypeScript and
focused lint pass; updated production-CSS local Add/Start checks pass 3/3,
including persisted Protocol index 1. Hosted browser then passed both tools and
reload. Fixture initialization now skips opaque/foreign origins; errors are
audited with URL/token redaction. No unexpected product error remained.

Preflight advisors reported pre-existing RLS-without-policy informational entries,
definer execution warnings (including rls_auto_enable), and disabled leaked-password
protection. No unrelated policy/auth setting was altered or declared resolved.
No real authored publication, deployment, sync activation, staging or commit.
Physical phones, true contention, backup/restore, ResizeObserver, original Effort
draft diagnosis and earlier stale source assertion remain outside certification.

## Explore and local template completion — 2026-11-14

Developer approved local completion, then specified Explore's three glass rows,
retained header/navigation, optional saved fields, vertical scrolling, outside
titles, bounded carousels, two blank panels when empty, a blank neighbour for one
item and exact-version opening. They chose to reopen any active Habit group and
allow a fresh group after all items stop/expire. Work began on main/6a09b62 with
substantial modified/untracked work; it is preserved. No stage, commit, remote
write, authored publication, deployment or sync activation.

**Implemented.** Native scroll-snap rows use shared glass/type/spacing and Today's
compact minimum, with raised selections/Orange shadow. Explore excludes withdrawn
items for every role; migration 004 adds saved metadata in one listing. Routine
adoption reuses domain/schedule actions, one immutable group/source/answer record
and definition references. Add/Start share the account lock and await local save.
Epoch checks reject stale operations. Source disclosures save no evidence and
template tasks retain supporting wording. Protocol's fixed terms, protection and
Day One gate remain. Admin Add/Start are disabled.

**Verification.** Installed Node v24.22.1 and existing Playwright cache. Final
browser commands use `$env:CIRCLE_PRODUCTION_CSS='1'`.

- `node node_modules/next/dist/bin/next build --webpack`: final pass including
  TypeScript and the adoption account-epoch safeguard. Focused ESLint across
  changed app/model/route/source/runner/test files passes. Both runner files pass
  `node --check`. `node scripts/chapter-compiler.mjs --check`: 33 sources/0 quests.
- `node --test tests/routine-template-adoption.test.mjs tests/protocol-template-adoption.test.mjs tests/template-model.test.mjs tests/template-routes.test.mjs tests/template-publication.test.mjs tests/catalog-routes.test.mjs tests/content-template-live-gate.test.mjs tests/routine-schedule.test.mjs`: 30/30 pass. Covers source/choice-label snapshots, preserved items/identity, inclusive dates/ongoing, individual stopping, retry, active groups across editions, later re-adoption, history/merge, invalid answers/bounds/collisions, publication access/metadata and hosted-runner gates.
- `node --test --test-reporter=tap --test-name-pattern='template|Admin Protocol preview' tests/content-admin.browser.mjs`: 13/13 pass. Add/Start recover from both local-store failures, retain answers and save one copy. Cover/time/Effort/editor/image/Protocol-duration paths remain passing.
- `node --test --test-reporter=tap --test-name-pattern='adopted Routine template|adopted Protocol template|bottom navigation routes|tool consistency across six|shared App Box geometry' tests/writing.browser.mjs`: 10/10 pass. Real rows, first-row checkbox alignment, supporting wording, source reading without evidence mutation, completion/reload and fixed terms pass. Matrix covers 360/390/416; settled Note/Thoughts/Habit/Protocol references at 360/390 stay 648px/24px without nested scrolling.
- Final post-safeguard/Admin-denial recheck: `node --test --test-concurrency=1 --test-reporter=tap --test-name-pattern='Explore|Routine template Add|Protocol template Start|template Start cannot|Admin templates build' tests/content-admin.browser.mjs tests/explore.browser.mjs`: 12/12 pass, comprising 5 overlapping template checks and 7 Explore checks. Explore covers 360/390/416/1100, native touch, both neighbour edges, ends/Home/End, roles/24px anchors, no outer frame, blank/single-item rows, optional fields, exact opening, retry, normal depth motion, reduced motion/transparency, forced colors, account changes and late-response exclusion. Initial metadata request count is one.

**Expanded selection/baseline.** Adding circle-os-model, habit-identity,
protocol-home and protocol-wording produces 135/136 pass. The unchanged Protocol
Footer source assertion searches for absent exact comment `/** The block` and
slices an empty string. Reconstructing the file in memory without this task's
Protocol import/render additions also gives marker/start -1 and an empty slice.
Leave this fixture unchanged; no runtime defect or broad-suite pass is inferred.
Actual Protocol runtime checks above pass.

**Attempts/QA.** The Node shim was unavailable; installed Node worked. Sandbox
EPERM for generated output and loopback denial required approved outside-sandbox
execution. Initial virtual-fixture JSX/duplicate region labels were corrected.
Desktop scaling initially hid a neighbour; its scoped scale is corrected. Glass
initially borrowed the 648px focused floor; Explore now captures the existing
344px mobile/420px wider compact floor. The Add rim initially measured 28px from
the outer bottom due to a legacy 3px key lift; shared glass action rules restore
25px outside/24px inside. Visual QA corrected source opacity/roles and kept
adopted checkboxes on row one. Inspected outputs/explore-middle-390.png,
outputs/explore-empty-390.png and outputs/routine-template-adopted-390.png; other
widths are captured too. Expected synthetic disk-error logs and existing
ResizeObserver notices remain. No broad optimization justified; one listing and
shared targeted image reads avoid per-edition metadata requests.

**Hosted boundary/next.** Read-only discovery/query confirmed the configured
CircleOS Server project and absent template migration marker. Public config
matches the project and uses Supabase account mode. No hosted rows changed.
The write-gated runner prepares real synthetic publication plus an isolated
production-browser flow and exact cleanup; runtime remains unverified pending
separate approval. See [procedure](CONTENT_ADMIN_SETUP.md#prepared-hosted-template-acceptance).
Physical phones, true cross-tab contention, backup/restore, original Effort-draft
diagnosis and ResizeObserver remain open. debug.log has three added lines and is
preserved. The built local review server is ready at port 3012.

## Retire outdated button source checks — 2026-11-14

Developer approved removing nine outdated button test blocks/comments, retaining
the other 14 and adding no tests. Removed Protocol top-edge key lighting, universal
Page-action recipe, 18px App Box gap, universal action height, choice JSX/key
form, no release animation, tick active/sunk face, old Send persistence/departure
function and old Thoughts departure selector checks. These are the nine failures
recorded in the preceding Routine CSS cleanup; passing retained checks are intact.
Redundant blank lines tidied. No app code/style/data change or runtime bug fix.

Installed Node v24.22.1:

- `node --check tests/button-standard.test.mjs`: pass.
- `node --test tests/button-standard.test.mjs`: 14/14 pass after final cleanup. Log: `outputs/button-source-cleanup.log`.
- `node node_modules/eslint/bin/eslint.js tests/button-standard.test.mjs`: pass.
- Final diff review and `git diff --check`: pass.

No new tests or behavioral coverage. Browser/build were not repeated for this
test-only removal; earlier runtime evidence remains dated evidence. main/6a09b62;
prior modified/untracked work preserved. No stage, commit, migration, publication,
deployment or sync activation. Existing device/ResizeObserver/Effort-draft/hosted
gaps remain open. No broad-suite certification.

## Unused Routine/task CSS cleanup — 2026-11-14

Developer approved six unused CSS families and corresponding existing assertion
selector updates. Removed os-extra-mission-done, os-primary-mission-copy,
os-add-habit-row, os-task-done, os-habit-session-label and os-yesterday-undo.
Ten whole rules removed and six mixed rules trimmed; read-only PostCSS comparison
confirms every retained selector group's declarations match its pre-edit snapshot.
CSS parses and no retired selectors remain. Retired dotted-control comment was
removed. Two selector lists in button-standard now refer to retained controls.
No new tests or app/record/content/token/motion changes.

- Installed Node v24.22.1: `node --test tests/button-standard.test.mjs`: 14/23 pass. Nine source assertions fail on unchanged key-light, action-lift, 18px gap, survey-choice height, JSX formatting, sunk-key and Thoughts departure expectations. They are not repaired or removed within this scope. Log: `outputs/routine-css-cleanup-controls.log`.
- `node node_modules/eslint/bin/eslint.js tests/button-standard.test.mjs`: pass.
- `node node_modules/next/dist/bin/next build --webpack`: final production build/TypeScript pass. Sandbox generated-output mkdir hit EPERM; approved outside-sandbox rerun passes. Log: `outputs/routine-css-cleanup-build.log`.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Routine schedules repeat tasks|Habit result fades|Record matches Habits|tool consistency across six|shared App Box geometry" tests/writing.browser.mjs`: 9/9 pass with installed Node directory on PATH, installed Playwright cache and approved outside-sandbox execution. Log: `outputs/routine-css-cleanup-browser.log`.
- Final diff review and `git diff --check`: pass.

Isolated synthetic browsers block external backend/model requests. Repeat task
completion, Record Undo/reload, saved historical wording and restored Habit Undo
remain intact. Record styling passes at 360/390px, shared matrix at 360/390/416px.
Reference Note/Thoughts/Habit/Protocol frames remain 648px with 24px foreheads at
360/390px and no nested scrolling. `outputs/record-shared-style-390.png` inspected.
Existing ResizeObserver, physical-device, Effort-draft and hosted gaps remain
open. No full-suite or performance claim. main/6a09b62; prior modified/untracked
work preserved; no commit, deployment, migration, publication or sync activation.

## Unused Note/check-in CSS cleanup — 2026-11-14

Developer approved removing five unused Note/check-in style families and their
responsive variants. Removed 11 rules for os-save-state, os-checkin-card,
os-note-mode-toggle, os-line-cue and os-note-deck-note, plus the obsolete footer
status comment. No runtime app/public references to these classes were found.
Current writing tools, retained Line content, historical Chapters, records,
shared tokens and motion remain untouched. No new tests added.

- PostCSS parsing and retired-selector absence check pass. The first scan had a regex escaping error; corrected scanning identified all 11 rules. Patch hunk ordering was corrected before applying the source change.
- Installed Node v24.22.1: `node node_modules/next/dist/bin/next build --webpack` passes including TypeScript. Sandbox generated-directory EPERM required approved outside-sandbox execution. Log: `outputs/note-css-cleanup-build.log`.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="writing pair shares glass|Deep Thoughts opens directly|tool consistency across six|shared App Box geometry" tests/writing.browser.mjs`: 9/9 pass with installed Node directory on PATH, installed Playwright cache and approved outside-sandbox execution. Log: `outputs/note-css-cleanup-browser.log`.
- Final diff review and `git diff --check` pass.

Synthetic isolated browser checks block external backend/model traffic. Writing
pair behavior and shared matrix pass at 360/390/416px; saved Deep Thoughts persist
and advance only on Next question. Reference Note/Thoughts/Habit/Protocol frames
remain 648px tall with 24px foreheads at 360/390px and no nested scroller.
`outputs/writing-pair-note-390.png` was inspected. No performance improvement,
broad-suite, physical-device or hosted acceptance claim. Existing ResizeObserver
and other recorded gaps remain open. main/6a09b62, prior modified/untracked work
preserved; no stage, commit, deployment, migration, publication or sync activation.

## Retired Log CSS cleanup — 2026-11-14

Developer approved removing unused old Log CSS and responsive variants. Removed
the os-log-gate, os-section-heading, os-day-hint, os-close-log, os-add-time,
os-hour-being-edited, os-main-activity-field, os-note-field and os-save-log rules.
No app source references remain; dynamic Log class construction was inspected.
Shared os-form-error grid placement and the responsive os-mission h2 rule remain.
Prior modified/untracked work preserved on main/6a09b62; no commit or deployment.

- Existing PostCSS parser successfully parses the stylesheet. A read-only selector scan finds none of the retired families and confirms `.circle-os .os-form-error { grid-column: 1 / -1; }` remains.
- Installed Node v24.22.1: `node node_modules/next/dist/bin/next build --webpack` passes, including TypeScript. Initial sandbox execution hit generated-directory EPERM; approved outside-sandbox rerun passes. Log: `outputs/log-css-cleanup-build.log`.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="full-page Log adoption|Log corrections save, cancel and reload|tool consistency across six|shared App Box geometry" tests/writing.browser.mjs`: 10/10 pass with installed Node directory on PATH, installed Playwright cache and approved outside-sandbox execution. Log: `outputs/log-css-cleanup-browser.log`.
- Final diff review and `git diff --check` pass. No new tests added.

Synthetic isolated browser checks block external backend/model requests. Entry,
editing, save/reload and corrections remain functional. Shared matrix covers
360/390/416px; Note/Thoughts/Habit/Protocol reference frames remain 648px tall
with 24px foreheads at 360/390px and no nested scroller. The current Log screenshot
`outputs/log-adoption-390.png` was inspected. No app logic, record, published
Chapter, shared token or motion change. No measured performance improvement or
broad-suite/device/hosted acceptance is claimed. Existing ResizeObserver notices
and other recorded gaps remain open. No migration, publication or sync activation.

## Remove stale first-use tests — 2026-11-14

The developer explicitly requested deleting the three obsolete first-use tests,
with no replacement tests. Removed the published-setup precedence, setup-sealing
and cross-version setup source-assertion blocks/comments from
`tests/first-use-setup.test.mjs` (67 lines). Read-only baseline was 5/8: these
three failed on retired shell identifiers. The remaining five blocks are intact.

Installed Node v24.22.1: `node --check tests/first-use-setup.test.mjs` and
`node node_modules/eslint/bin/eslint.js tests/first-use-setup.test.mjs` pass.
Final diff review and `git diff --check` pass. No tests were added; no test
suite, browser or build was run for the removal. No new behavioral verification
is claimed. App code, personal records, published content and design are unchanged.
main/6a09b62, prior modified/untracked work preserved; no staging, commit,
migration, publication or deployment. Existing verification gaps remain open.

## Week setup test timestamps — 2026-11-14

Developer approved the test-only fixed-timestamp correction and bug/continuity
records. main/6a09b62; previous modified/untracked work preserved. No staging,
commit, runtime code change, migration, publication or deployment.

`tests/week-setup.test.mjs` now passes explicit `declaredAt` options to the
existing declaration API: September 7, 2026 at 08:00, 09:00 and 09:01 UTC. The
fixture already plans September 7 and expects a March 2027 six-month target.
Distinct Character timestamps keep the starter and later four-trait versions
separate. Existing assertions still verify both versions, retained earlier
wording, six-month target, Week goal/step and Protocol terms/link/slip line.
The prior failure expected 2027-03 but received 2027-05 using today's clock.

With installed Node v24.22.1:

- `node --test tests/phases.test.mjs tests/day-door.test.mjs tests/week-setup.test.mjs tests/chapter-history.test.mjs`: 24/24 pass. Log: `outputs/week-test-clock-model.log`.
- `node --test tests/character.test.mjs tests/vision-declaration.test.mjs tests/the-four.test.mjs`: 21/21 pass. Log: `outputs/week-test-clock-declarations.log`.
- `node node_modules/eslint/bin/eslint.js tests/week-setup.test.mjs`: pass.
- Final diff review and `git diff --check`: pass.

No new browser/build run was needed: app code, styles, stored data, content,
Circle-day boundaries and runtime date rules were untouched. Earlier browser
evidence remains dated evidence, not a new run. No broad-suite or physical-phone
acceptance is claimed. The date-dependent test gap is closed within this scope;
other previously recorded gaps remain open. No optimization was justified.

## Week lock cleanup — 2026-11-14

Developer approved removing the unreachable Week lock branch, redundant access
lookup, obsolete comments and matching test expectations. main/6a09b62; previous
modified/untracked work preserved. No staging, commit, migration or deployment.
Week now renders its current/history Page directly; its runtime access policy
was already open. Protocol's Day One gate, historical setup handlers, saved
records, phase helpers and shared CSS/tokens are unchanged.

- Installed Node v24.22.1: `node --test tests/phases.test.mjs tests/day-door.test.mjs tests/week-setup.test.mjs tests/chapter-history.test.mjs`: 23/24. Phase access checks pass, including unfinished Day One denial, completed old-version Day One access and unchanged Week setup records. The unmodified Week setup integration test fails at its hard-coded six-month target: expected 2027-03, actual 2027-05. Its declaration uses the current clock; the affected model code was not edited. This separate fixture issue remains open. Log: `outputs/week-lock-cleanup-model.log`.
- `node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx app/os/phases.js tests/phases.test.mjs`: pass.
- `node node_modules/next/dist/bin/next build --webpack`: final production build/TypeScript pass. Sandbox compilation/type checking passed but generated prerender directory creation hit EPERM; approved outside-sandbox execution completed. Log: `outputs/week-lock-cleanup-build.log`.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Routine and Week open without legacy|tool consistency across six|shared App Box geometry|Protocol interaction audit" tests/writing.browser.mjs`: 7/7 pass with installed Playwright cache, Node directory on PATH and approved outside-sandbox local browser execution. Log: `outputs/week-lock-cleanup-browser.log`.

The browser uses isolated synthetic accounts and blocks external backend/model
traffic. Saved unfinished Habit/Week runs survive entry and reload; no Routine
presentation run is saved. Live Protocol toggle/reload passes. The six-tool and
supporting-view matrix passes at 360/390/416px. Note/Thoughts/Habit/Protocol
reference frames remain 648px tall with 24px foreheads at 360/390px and no nested
scrolling. No visual or performance change is claimed. Existing ResizeObserver
notices and physical-device/hosted acceptance gaps remain. The date-dependent
test was not changed outside this scope; no broad-suite pass is claimed.
Final diff review and `git diff --check` pass.

## Routine presentation cleanup — 2026-11-14

Developer approved the bounded Routine frame/condition/comment cleanup, stale
Habit test replacement and continuity records. main/6a09b62; prior modified and
untracked work preserved. No commit, hosted write, migration or deployment.

**Change and baseline.** The shared Routine definition/run is created together
once. Always-completed presentation checks are removed; historical Chapter
definitions/runs, projection handlers, styling, gestures and local persistence
are unchanged. Two selected Habit source tests failed before editing because
they required removed `habitSetupPublication` wiring and old identity-timer
expressions. They are replaced by behavioral checks of saved setup answers,
one-time completion projection/reload and visible result restoration.

**Commands and results.** Use installed Node
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`,
its directory first on PATH, and
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- `node --test tests/habit-identity.test.mjs tests/habit-spacing.test.mjs tests/routine-schedule.test.mjs tests/chapter-engine.test.mjs tests/chapter-history.test.mjs`: 42/42 pass. Covers legacy answer/version preservation, unfinished setup, starter/fallback projection, idempotence, historical words and schedule/Undo/merge behavior. Log: `outputs/routine-cleanup-model.log`.
- `node node_modules/next/dist/bin/next build --webpack`: final production build and TypeScript pass. Initial sandbox build compiled and type-checked, then hit EPERM creating a generated prerender directory; approved outside-sandbox execution passes. Log: `outputs/routine-cleanup-build.log`.
- `node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx app/os/routine-presentation.tsx tests/habit-identity.test.mjs tests/writing.browser.mjs`: passes after final test corrections.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="Routine and Week open without legacy|completed Habit restores|Habit result fades in and out|tool consistency across six|shared App Box geometry|real Habit and Protocol rows|Protocol interaction audit" tests/writing.browser.mjs`: initial 8/10. Seven unaffected cases pass: live Protocol toggle/reload, matrix at 360/390/416px, geometry at 360/390px, long Habit/Protocol growth. The new result-restoration case also passes. Log: `outputs/routine-cleanup-browser.log`.
- Final affected selection uses `--test-name-pattern="Routine and Week open without legacy|completed Habit restores|Habit result fades in and out"` with the same production-CSS browser command: 3/3 pass, one case overlaps the main run. Ten distinct cases have passing final evidence. Log: `outputs/routine-cleanup-browser-final.log`.

**Fixture corrections and observed behavior.** Browser sandbox loopback access
was denied; approved outside-sandbox runs use isolated synthetic state and block
external backend/model requests. The baseline browser selection passed preserved
unfinished runs but failed the motion test's fixed 44px whole-row assumption:
Schedule makes the completed row 96px. Motion now measures the copy region and
its actual minimum (about 33.7px inside the existing top offset), preserving
300ms word response, 600ms settling, both directions and no overlap. The extended
reload check first tried the hidden Routine entry while Week's hash restored
Week; it now explicitly reloads Today. No product fix was made for either test
assumption. Final checks preserve unfinished setup runs through tool entry and
reload, never save `routine-surface`, restore completed wording without replay
through opening/edit return/reopen/reload, and keep deliberate tick/Undo motion.

**Measurements and limits.** Note/Thoughts/Habit/Protocol reference frames remain
648px with 24px foreheads at 360/390px, with no nested scroller. The cross-tool
matrix also covers 416px. Long Habit/Protocol frames measure approximately
1386/1016px and grow naturally. `outputs/routine-cleanup-restored.png` was visually
inspected. Existing ResizeObserver notices remain. Physical phones, other browser
engines, true contention, hosted template acceptance and the broad suite were
not certified. Shared tokens, old content/records, Circle-day rules and sync
activation are unchanged. No performance improvement or broad optimization is
claimed. `git diff --check` passes after final records.

## Explicit local Protocol Start and footer spacing — 2026-11-14

Approved Start slice on main/6a09b62, preserving prior work.

- `node --test tests/protocol-template-adoption.test.mjs tests/template-model.test.mjs tests/template-routes.test.mjs tests/template-publication.test.mjs`: 16/16. Fixed terms, source/answer snapshots, normalization/merge, retry identity, historical-ID collision protection, no skipped-reflection evidence, existing active/draft protection, length/answer validation and Day One gate.
- `node node_modules/next/dist/bin/next build --webpack`: final build/TypeScript pass. Focused ESLint covers changed model/Protocol/preview/reader and tests.
- With `$env:CIRCLE_PRODUCTION_CSS='1'`, `node --test --test-name-pattern='template|Admin Protocol preview' tests/content-admin.browser.mjs`: 10/10. Preview rim measures 25px from outer bottom, equal to 24px inside border, at 360/390/416 across durations. Admin Start disabled. Signed-in reader simulates both local-store failures, retains preview, retries successfully, saves one phase with exact source/version/reflection snapshot, opens destination and protects existing phase after reload.
- Final reader follow-up: `--test-name-pattern='template Start|signed-in template reader'`: 3/3, including new account-scope invalidation. Counts overlap the prior selection.
- Same production CSS, `node --test --test-name-pattern='adopted Protocol template|Protocol interaction audit|tool consistency across six|shared App Box geometry' tests/writing.browser.mjs`: 7/7. Adopted phase renders on actual Protocol, completion survives reload, name/End remain available while term editors are absent. Existing live toggle audit and shared tool matrix/geometry pass; reference Note/Thoughts/Habit/Protocol 648px/24px without nested scrolling.

The reader navigation/store test and real-Protocol rendering test use separate isolated fixtures; no real hosted template or owner's data was used. Initial footer measurement found the legacy 8px margin. A save failure exposed Start's one-shot lifecycle; keeping it mounted restores retry. Initial fixture seeded Day One before account load finished; corrected ready/valid-run fixture passes. Synthetic save-error console output is expected; existing ResizeObserver notifications remain. No broad optimization justified. True cross-tab contention, physical phones, hosted template acceptance and original Effort-draft diagnosis remain open. Migration 004, publication, deployment and cloud-sync activation remain untouched.

Final build/TypeScript and lint rechecked after the account-epoch guard and historical-ID/skipped-answer safeguards. Final reader recheck covered account scope and duration/spacing; its Start case initially raced a diagnostic DOM read against successful navigation. Replaced that diagnostic poll with waitForURL; isolated final Start save/failure/retry/reload case passes 1/1. The review server was restarted from the final build on 3012 and Admin returned HTTP 200. Inspected outputs/protocol-template-390.png with the Start action.

## Faithful Protocol template preview — 2026-11-14

Approved read-only setup/running preview on main/6a09b62, preserving prior changes.

- `node node_modules/next/dist/bin/next build --webpack`: final build/TypeScript pass.
- Focused ESLint for protocol-page.tsx, template-preview.tsx, template-editor.tsx and content-admin.browser.mjs: pass.
- Production CSS enabled, `node --test --test-name-pattern='template' tests/content-admin.browser.mjs`: final 8/8. Protocol checks all five durations at 360/390/416, Preview N days, Day 1 identity, Back retaining selection, disabled completion, absent Edit/Phases, 28px/700 heading, 18px/700 labels, 24px header gap, reload and no saved Chapter/Protocol evidence.
- Same environment, `node --test --test-name-pattern='Protocol interaction audit|tool consistency across six|shared App Box geometry' tests/writing.browser.mjs`: 6/6. Existing live toggle/reload behavior passes. Matrix 360/390/416, reference Note/Thoughts/Habit/Protocol 648px/24px, no nested scrolling.

Screenshot inspection found glass prose rules overriding scoped heading/label weights; reordered the scoped rules and rebuilt/reverified. Screenshot fixture waits for shared frame resize before capture. Outputs/protocol-template-360.png, -390.png and -416.png capture read-only phase presentation. Existing ResizeObserver notification appeared during the live audit; no fix claimed. Runtime checks used approved outside-sandbox execution. No broad optimization justified. No personal evidence, stored definitions, migration, adoption or deployment changed. Physical phones and original Effort-draft diagnosis remain open.

## Template cover and bounded AM/PM — 2026-11-14

Approved follow-up on main/6a09b62, preserving all prior work.

- `node node_modules/next/dist/bin/next build --webpack`: final build/TypeScript pass.
- Focused ESLint: time-picker.tsx, template-preview.tsx, content-admin.browser.mjs pass.
- Production CSS enabled with `$env:CIRCLE_PRODUCTION_CSS='1'`, `node --test --test-name-pattern='template' tests/content-admin.browser.mjs`: 8/8.
- Expanded `--test-name-pattern='template cover'` selection: 3/3, verifying keyboard (360px), tap (390px) and swipe (416px) entry. Headings 28px/700; prose 18px/400; top/left 25px outer-border offsets equal 24px inner anchors, body gap 24px, no 12ch heading cap, cue target at least 44px. Inspected outputs/template-cover-390.png.
- AM/PM option count is exactly two; ArrowDown at PM remains PM. Hour/minute independence, midnight, unsaved 6:00 AM hint, Back retention, Effort remove/save/reload and answer-line growth remain passing.
- Shared tool consistency/geometry selection initially 4/5: Week History animation response at 390px returned [] instead of [240]. Other matrices and both Note/Thoughts/Habit/Protocol geometry cases pass at 648px/24px without nested scrolling. No Week code changed. Isolated final 390px matrix rerun passes 1/1, including the animation assertion. Final lint passes and refreshed Admin returns HTTP 200 at localhost:3012.

Runtime checks used approved outside-sandbox execution. No broad optimization, publication, hosted migration or deployment. Physical phones and original-draft Effort diagnosis remain open.

## Effort removal and separate time columns — 2026-11-14

Approved local follow-up on main/6a09b62, preserving all earlier work.

- `node --test tests/template-model.test.mjs tests/template-routes.test.mjs tests/template-publication.test.mjs`: 10/10. Blank/whitespace/removed Effort cannot borrow an evening cue or answer; existing configured links remain explicit.
- `node node_modules/next/dist/bin/next build --webpack`: final production build and TypeScript pass.
- Focused ESLint over time-picker.tsx, template-editor.tsx, template-model.js, template-preview.tsx and the two edited tests: pass.
- `$env:CIRCLE_PRODUCTION_CSS='1'; node --test --test-name-pattern='template' tests/content-admin.browser.mjs`: final 5/5. Synthetic saved Effort linked to an evening answer is removed, saved, reloaded and remains absent; Add effort starts empty and clearing typed Effort also removes output. Cue “After dinner” is preserved. Independent Hour/Minute/AM-PM selection covers click, wheel, keyboard, initial unsaved 6/00/AM, minute 59/00 wrap without hour changes, midnight formatting and selected-answer retention after Back. No personal Chapter run is created. Both generated schedule sentences are absent before/after toggling the retained checkbox. Draft recovery, typed-answer lines and Protocol previews remain passing.
- Same CSS environment, `node --test --test-name-pattern='tool consistency across six|shared App Box geometry' tests/writing.browser.mjs`: 5/5. Matrix 360/390/416px; reference Note/Thoughts/Habit/Protocol frames stay 648px with 24px foreheads at 360/390, without nested scrolling.

Inspected outputs/template-time-picker.png with all three columns. The original reported draft was not inspected, so its precise “evening” origin remains unconfirmed. Empty Effort is not a baseline model reproduction; a stored answer link can reproduce the display and the new removal control clears it durably. Physical-phone acceptance and hosted template migration/publication/adoption are unverified. First build failed on an inferred string return type in fixedValue; the explicit TemplateValue return annotation passed the final build. Initial choice fixture waited for Continue despite automatic single-choice advance; corrected fixture passes. Runtime checks used approved outside-sandbox execution. No broad optimization justified; no deployment or personal evidence changes.

## Template wheel, authoring guidance and answer lines — 2026-11-14

Approved local follow-up on main/6a09b62, preserving pre-existing changes.

- `node --test tests/template-model.test.mjs tests/template-routes.test.mjs tests/template-publication.test.mjs`: 9/9. Missing question wording, invalid and duplicate references identify the Page; immutable publication/access checks remain passing.
- `node node_modules/next/dist/bin/next build --webpack`: final build/TypeScript pass.
- Focused ESLint for time-picker.tsx, template-editor.tsx, template-model.js, template-preview.tsx and the two edited tests: pass.
- `$env:CIRCLE_PRODUCTION_CSS='1'; node --test --test-name-pattern='template' tests/content-admin.browser.mjs`: final 4/4. Verifies initial visible 5:59/6:00/6:01 times with no selected answer, required Continue disabled, arrow/scroll/click selection, no personal Chapter evidence, fading Bone line and 25px outer-border offsets (24px inner anchors), multiline growth, draft recovery, personalized Routine results and Protocol preview.
- Same CSS environment, `node --test --test-name-pattern='tool consistency across six|shared App Box geometry' tests/writing.browser.mjs`: 5/5. Tool matrix at 360/390/416px; Note/Thoughts/Habit/Protocol reference heights 648px and foreheads 24px at 360/390px, without nested scrolling.

Inspected outputs/template-time-picker.png and outputs/template-answer-line.png. Initial answer-line test exposed shared transparent-input background and inherited 34ch width; moved the decoration to the scoped form and removed only its width cap. A subsequent geometry assertion caught intermediate Page travel; fixture now waits for settled position. First production-CSS attempt preceded build completion and found no os.html; final run uses completed output. Sandbox Node/runtime limitations required approved outside-sandbox execution. No physical-phone, hosted template migration/adoption/publication or deployment acceptance is claimed. No broad optimization justified.

## Seven-point template review corrections — 2026-11-13

Explicitly approved local changes on main/6a09b62 tracking fork/main, preserving all earlier uncommitted work. Synthetic browser fixtures intercept external requests; SQL uses isolated PGlite. No personal evidence edits, hosted migration, real authored publication, sync activation or deployment.

Final commands use the CodexPrimaryRuntime.v26-1111-570-0 bundled Node executable:

- `node node_modules/next/dist/bin/next build --webpack`: production build and tsconfig.vercel TypeScript pass.
- Focused ESLint covers Admin account server/client/menu/media/catalog/publication/status, template model/editor/preview, account menu, shared player/Routine presentation/time picker, shell, phases and day-door: pass without warnings.
- `node --test tests/template-model.test.mjs tests/template-publication.test.mjs tests/template-routes.test.mjs tests/content-admin-routes.test.mjs tests/content-admin.test.mjs tests/phases.test.mjs tests/day-door.test.mjs`: 33/33. New wording preserves saved definitions, private RPC validation, typed network/permission failures and updated Week access contract.
- `node scripts/chapter-compiler.mjs --check`: 33 sources/0 quests; immutable published definitions unchanged.
- `CIRCLE_PRODUCTION_CSS=1 node --test tests/content-admin.browser.mjs`: 17/17. Numeric answer measured 18px/400 at 390px, versus the initial failing 16px. Time hint cannot submit untouched; picker click/keyboard selections format 12-hour cues without saving Chapter evidence. Transient media failure keeps editor mounted; genuine denial locks access and Retry restores the owned recovery draft. Menu status is requested before opening, with no new request on repeated opens. Stable image ID produces one targeted request shared by editor/player across draft edits. Full Routine Page preview has Back/Record header, authored item content and no disclaimer. Existing Media/Article/Chapter/Catalog/recovery tests pass.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="^Routine and Week|^Routine schedules|^tool consistency|^real Habit and Protocol" tests/writing.browser.mjs`: 6/6. Habit Building and Week Setup runs are seeded unfinished; both tools open and the exact stored runs remain unchanged. Reference empty tools 648px/24px at 360/390/416; long Habit/Protocol fixtures 1385.96875/1015.90625px with no nested tool scroller. The picker's small listbox scrollers are intentional input controls, not tool scroll owners.

Visual QA inspected `outputs/template-result.png`, `outputs/template-number-page.png` and `outputs/template-time-picker.png`. Initial integration and font failures were corrected before the final production run; the important remaining typography cause was the legacy mobile-wide !important rule. Old native time controls remain for unmarked chapters. Menu/media work addresses measured repeated requests; no broad optimization was performed. No assertion is made about the cause of the developer's individual historical connectivity incidents.

Local review server restarted on 3012 from the final build. `/os/admin` returns 200; unsigned `/os/admin/status` returns 401. Physical-phone input/access, real session expiry/revocation, hosted template acceptance, contention and backup/restore remain open. Earlier unrelated Habit source assertion and Protocol-history return test gap remain recorded. Migration 004 remains unapplied remotely.

## Admin template builder and Catalog — 2026-11-13

Approved local implementation on main/6a09b62 tracking fork/main, preserving all uncommitted Routine scheduling work. Synthetic isolated browser accounts with external requests intercepted, plus isolated PGlite migrations/RPCs. No hosted write, migration application, real publication, personal answer/adoption, sync activation or deployment.

Commands below use the bundled Node executable under CodexPrimaryRuntime.v26-1111-570-0; the shell Node shim is unavailable:

- `node --test tests/template-model.test.mjs tests/template-publication.test.mjs tests/template-routes.test.mjs tests/catalog-publication.test.mjs tests/catalog-routes.test.mjs tests/content-admin-routes.test.mjs tests/content-admin.test.mjs tests/content-design.test.mjs`: 20/20. Direct answers, bounds, choice coverage, invalid/reflection-linked rules, duplicate/broken IDs, unchanged authored sets, numeric/image Markdown round trip; isolated migration 004 and old paths, Admin/ordinary/signed-out access, receipts/retry/conflicts, immutable editions, private-to-published images, withdrawal/restore, rejected type changes, unavailable-image rollback. New route validation rechecks live Admin before publication.
- Focused ESLint covers new template model/types/editor/preview, account Admin, Catalog manager/publication route/reader, shared player/types, authoring/compiler and new tests: pass without warnings.
- `node scripts/chapter-compiler.mjs --check`: 33 sources/0 quests; no published definitions changed.
- `node node_modules/next/dist/bin/next build --webpack`: production build and tsconfig.vercel TypeScript pass.
- `CIRCLE_PRODUCTION_CSS=1 node --test tests/content-admin.browser.mjs`: 14/14, including new group authoring, Page/item duplicate/reorder, media placement, quantity binding, unsaved account/tab recovery, save/reload, actual result preview, group duration choice and publication with the draft's identity. Protocol reader uses its existing durations, fixed terms and skipped optional numeric reflection; reload and no personal Chapter/Protocol evidence verified. Existing Admin/Media/Article/Chapter reader paths also pass.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="^Routine schedules|^tool consistency|^real Habit and Protocol" tests/writing.browser.mjs`: 5/5. Reference empty tools remain 648px with 24px anchors at 360/390/416; content-heavy Protocol draft 678.78125px. Long Habit/Protocol fixture 1385.96875/1015.90625px, no nested scrollers. New glass Chapter cover retains 704px frame/24px inner anchor at 390x900. Shared geometry/motion tokens were not edited.

Attempts/fixes: initial TypeScript missing result-item type corrected; initial model test used the wrong compiler export and was corrected. Browser checks found ambiguous wrapped-select labels, a fixture that tried Continue on swipe-only information Pages, and a navigation-before-Undo race in the preceding schedule slice. Optional numeric input now preserves empty rather than inventing zero. Screenshot review corrected 44px-stretched checkbox proportions, inherited Record opacity and missing UTF-8 fixture response headers. `outputs/template-result.png` inspected. No broad optimization was justified.

Migration 004 remains unapplied remotely. Hosted template saves/publication, real contention, backup/restore and physical phones remain unverified; existing Habit source assertion and Protocol-history return gap remain open. Developer review precedes hosted migration/acceptance. Personal adoption/reflection saving and Explore composition are separate reviewed work.

## Routine scheduling — 2026-11-13

Approved standalone Routine schedule implementation on main/6a09b62 tracking fork/main. Synthetic account/browser storage only; remote requests intercepted. No hosted personal writes, migration, deployment or writing activation.

Commands use the bundled Node executable under CodexPrimaryRuntime.v26-1111-570-0 because the shell Node shim reports no runtime:

- `node --test tests/routine-schedule.test.mjs tests/habit-identity.test.mjs tests/week-planning.test.mjs`: 30/31. Four new schedule cases pass (inclusive dates/06:00, repeating task snapshots/Undo/archive/stale merge, once/finite habits, legacy/Week isolation). The recorded pre-existing Habit source assertion expecting an obsolete identity-animation expression fails; do not interpret as a runtime regression.
- `node node_modules/next/dist/bin/next build --webpack`: final production build and tsconfig.vercel TypeScript pass after the checkbox alignment fix.
- `node node_modules/eslint/bin/eslint.js app/os/routine-schedule.js app/os/routine-schedule-control.tsx app/os/circle-os-model.js app/os/circle-os-shell.tsx tests/routine-schedule.test.mjs`: pass.
- `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="^Routine schedules|^tool consistency|^real Habit and Protocol" tests/writing.browser.mjs`: final CSS selection 5/5. Schedule choice, dated task completion and reload; matrix at 360/390/416px; long content without a nested scroller. Schedule screenshot `outputs/routine-schedule.png` inspected. Reference empty Note/Thoughts/Routine/Protocol-home frames remain 648px, 24px content anchors; content-heavy Protocol draft measures 678.78125px. Long Habit/Protocol fixture measures 1385.96875/1015.90625px with no nested scrolling. No shared minimum/anchor/motion tokens changed. The new schedule disclosure intentionally adds content beneath each standalone row, keeping its checkbox in the first row.

The earlier expanded selection including `^Routine redesign keeps` failed at a Protocol-history return visibility assertion after its Routine editing/tick/Undo checks. Baseline attribution remains unresolved; no full Routine/Protocol regression pass is claimed. Physical phones, other engines and hosted other-domain sync remain open. Existing clock-based merge limitations are not solved by these bounded local checks. No optimization was justified.

Final additional checks: `node --test tests/routine-schedule.test.mjs tests/circle-os-model.test.mjs tests/week-planning.test.mjs` passes 75/75. The scheduling browser case now also checks invalid-period errors and Record Undo after reload. Its first extension navigated before the completion control delivered Undo; waiting for the actual saved Undo before Back fixes the fixture sequence. The focused production-CSS case passes 1/1. No product code changed for that test correction.

Final review also made duration validation use the actual current Circle day, so an oversized period cannot pass a different reference date and fail during the state update. After this fix, production build/TypeScript, focused lint, the 75 model checks and the full five-case production-CSS selection all pass again.


## Hosted catalog acceptance — 2026-11-12

Developer reported successful manual migration 003 application, then explicitly
approved extending the runner and hosted synthetic testing/cleanup. No migrations
were reapplied. main/9f2425f; pre-existing uncommitted work preserved. Only runner
and setup/verification/continuity records changed in this pass.

With bundled Node first on PATH,
`node --env-file=.env.local scripts/check-content-admin-live.mjs --write --app --catalog`
passes **62 functional checks**, then exact cleanup and absence checks. Real
Supabase Auth/RPC/RLS/Storage and an isolated built Next server verify protected
drafts, retry/conflicts, Chapter image placement, v1/v2 publication and unchanged
v1 content, Article publication, signed-in HTTP Article reading and image signing/
download, signed-out reader/signing denial, ordinary/anonymous publication denial,
withdrawal/discovery removal, original-version reads, restore/discovery return
and grant revocation. Image bytes match the uploaded synthetic fixture.

Both accounts, temporary grant, two drafts, all synthetic versions/references,
image object/metadata and all receipts were removed; exact-ID absence checks
passed. The isolated server stopped. No credentials, signed URLs, private writing
or account IDs are recorded. No real authored item was published or touched.

Syntax and focused ESLint pass. `node --test tests/catalog-publication.test.mjs tests/catalog-routes.test.mjs`
passes 3/3. `git diff --check` passes. First sandbox attempt failed to reach the
services, logged no successful resource creation and ended with fetch/cleanup
errors. Approved outside-sandbox execution passed fully and confirmed cleanup.
No product code/migration changed; earlier build/browser evidence retains its
dated scope. Real URL expiry, true contention, full Reflect, backup/restore,
second invitation and physical phones remain open. No optimization was justified.
No staging, commit, deployment, personal migration or writing activation occurred.

## Catalog publication local checks — 2026-11-11

Developer approved repository implementation. Migration 003 is prepared only;
001/002 were not reapplied. Pre-existing work remains preserved. No hosted writes,
authored publication, personal migration, deployment or writing activation.

Bundled Node was invoked directly because the first PATH entry is an unavailable
nvm shim. `node --test tests/catalog-publication.test.mjs tests/catalog-routes.test.mjs tests/content-admin.test.mjs tests/content-admin-routes.test.mjs` passes
11/11. Real local SQL covers publication, stale edits, exact retry, v1/v2 content,
reader denial, published-image RLS, withdrawal/restore. Transpiled reader/media
routes verify identity, caller-token transport, no-store and targeted signing.
Storage tables are stand-ins, not hosted proof.

`node --test tests/content-admin.browser.mjs` passes 9/9 in isolated Chromium.
The new test loses a publication response, reloads, retries the exact operation,
then withdraws while retaining version links. Existing editor/Media/recovery cases
pass. Glass still measures 25px from outer edge and 704px high. Sandbox loopback
denial required approved outside-sandbox execution.

Production `node node_modules/next/dist/bin/next build --webpack` passes including
TypeScript. Initial Turbopack worker found the nvm shim; the first webpack build
hit sandbox mkdir EPERM. Final run used bundled Node first on PATH outside the
sandbox. Production TypeScript and focused lint pass; full tsconfig still reports
cloudflare:workers. Chapter compiler checks 33 sources/0 quests. No optimization
was justified. Full Reflect presentation, true contention, real URL expiration,
hosted policies, second invitation and physical phones remain unverified.

Additional production-CSS browser selections pass: Article exact-version reload
and targeted image retry; new Chapter reading/reload without creating evidence;
existing Chapter run reload and exact-definition hook resolution. Together with
the prior 9-case Admin run, these cover 12 distinct cases (not one full 12-case
invocation). The reader fixture initially ignored query parameters, then a test
incorrectly assumed a region role; both fixture assertions were corrected.
Final focused selection of Chapter/Article/publication passes 3/3, followed by
the existing-run case passing 1/1. The reader waits for local hydration; completed
runs are protected and new previews do not bypass Chapter delivery budgets.

## Article cover-first order - 2026-11-11

Developer approved cover image, title, summary, body in both Article editing and
reading preview. Reordered article-editor.tsx without changing saved data or CSS.
Extended the existing isolated new-content browser journey to fill/save/reload
Summary, verify editor and preview DOM order and measure ascending visible top
positions for image/title/summary. The first run exposed an ambiguous filled
Summary textarea label; explicit aria-label fixes it.

Final `node node_modules/next/dist/bin/next build` passes including TypeScript.
Focused ESLint on article-editor.tsx and content-admin.browser.mjs passes.
With installed Node v24.22.1, Playwright cache and `CIRCLE_PRODUCTION_CSS=1`,
`node --test --test-name-pattern='new chapter glass' tests/content-admin.browser.mjs`
passes 1/1 after the final rebuild. The synthetic 390px journey verifies actual
image loading, saved paragraph/summary restoration and visible cover-first order.
Screenshot outputs/new-article-glass.png was inspected. No remote writes occurred.
The exact repository preview process was stopped and restarted from this build
with a hidden window on port 3012; /os/admin returns HTTP 200. git diff --check
passes. No shared geometry, chapter definition or personal record changed;
physical-phone acceptance remains manual. No commit or deployment.

## New glass Chapters and Articles - 2026-11-11

Developer confirmed Media review and approved the editor/images proposal with
glass design for newly created Chapters and Articles only. Existing published
JSON, drafts and runs are not converted. New blank/template chapters and new
independent copies carry glass-v1; revisions of existing definitions retain
their design. Images retain stable asset references, alternative text, captions
and natural proportions. Articles use the existing account/tab recovery and
revision-checked shared save protocol, separated from Chapter lists.

Commands use installed Node v24.22.1 on PATH and the installed Playwright cache:

- `node node_modules/next/dist/bin/next build`: final pass including TypeScript.
- Focused ESLint on article-editor, content-media, account-admin, chapter-editor,
  chapter-authoring, chapter-player and new/updated tests: pass.
- `node --test tests/content-design.test.mjs tests/content-admin.test.mjs tests/content-admin-routes.test.mjs tests/chapter-engine.test.mjs`:
  23/23 pass. Tests verify legacy design preservation, new-copy defaults, image/
  design Markdown round trips, invalid alt rejection and existing access/retry/
  immutability behavior.
- `node scripts/chapter-compiler.mjs --check`: 33 sources/0 quests pass.
- With `CIRCLE_PRODUCTION_CSS=1`, `node --test tests/content-admin.browser.mjs`:
  8/8 pass. New 390px journey selects/saves a Chapter image, checks the glass
  marker, creates an Article paragraph/cover/caption, saves, reloads and verifies
  actual image loading and restored text. Seven existing Media/account cases
  pass. All transport is intercepted and synthetic; no hosted records are written.
- With compiled CSS, `node --test --test-name-pattern="tool consistency|shared App Box geometry|reading-only Chapter" tests/writing.browser.mjs`:
  7/7 pass. Reference Note, Deep Thoughts, Habit and Protocol remain 648px with
  24px content gaps at 360/390px; matrix includes 360/390/416px. Legacy reading
  cover/info retain their type scale.
- After the final glass-only cover anchor correction and production rebuild,
  `node --test --test-name-pattern='new chapter glass' tests/content-admin.browser.mjs`:
  1/1 pass; cover title top/left 25px from the outer frame (24px inside border),
  704px frame at 390x900. Screenshots inspected under ignored outputs:
  new-chapter-glass.png and new-article-glass.png. Full browser logs are
  content-glass-admin-final.log and content-glass-regression-final.log.

Initial sandbox loopback access failed; outside-sandbox checks pass. A sandbox
build stalled in CSS workers and was stopped; the outside-sandbox build passes.
Browser testing caught an ambiguous textarea label; screenshot review caught
missing Admin field styling and inherited old-cover spacing. These were fixed
and affected checks repeated. No measured optimization justified further changes.

No physical-phone or new hosted Article/image acceptance, broad-suite result,
publication, migration, deployment or writing-sync activation is claimed. Existing
session-expiry, backup/restore, contention and other device gaps remain. Catalog
publishing, reader/asset audience and withdrawal require their own reviewed slice.

## Media controls and gallery - 2026-11-11

**Approval/scope.** Developer approved the concrete Media control/gallery
proposal before edits. Existing uncommitted Admin code was preserved. The slice
changes account-admin.tsx, Media-only os-app.css selectors, the Admin browser
harness and continuity records. No server route, Storage policy, personal data,
publication or writing-sync activation changed.

Choose file opens the native picker and shows the filename plus accepted formats
and size. Upload image is a distinct Orange primary action, enabled only with
an image and nonblank alternative text. A separate busy flag prevents duplicate
submits even if a gallery copy action changes the status message. Upload failure
retains the same bytes, reference and description; success clears the actual
file input/state, announces success and refreshes the gallery. Per-image copy
actions retain full accessible descriptions. Previews crop within square tiles;
captions clamp to two lines. A missing signed preview keeps a square placeholder.

**Final checks.** Installed Node v24.22.1 with its directory first on PATH;
PLAYWRIGHT_BROWSERS_PATH points to the installed ms-playwright cache. Browser
checks use CIRCLE_PRODUCTION_CSS=1 and the final Next-generated CSS:

- `node node_modules/next/dist/bin/next build`: pass, including TypeScript.
- `node --test tests/content-admin.browser.mjs`: **7/7 pass**. Four Media
  journeys cover native pointer picker opening, Tab/focus outline, selected long
  filename, disabled blank description, distinct button styling, 44px targets,
  busy-state duplicate prevention, copy action during upload, retained retry
  payload, success reset, same-file reselection and gallery reload. The earlier
  three Admin draft/account-scope cases also pass. All HTTP is intercepted with
  synthetic accounts/images; external requests are blocked and no uncaught
  browser errors occur. This is UI evidence, not a new hosted upload check.
- `node --test --test-name-pattern="tool consistency|shared App Box geometry" tests/writing.browser.mjs`:
  **5/5 pass**, after the final scoped button-weight correction/rebuild. Matrix
  covers six tools/supporting views at 360/390/416px. Note, Deep Thoughts, Habit
  and Protocol retain 648px frames, 24px content gaps and no nested tool scrolling
  in the reference measurements at 360/390px. Shared tokens are unchanged.
- `node node_modules/eslint/bin/eslint.js app/os/admin/account-admin.tsx tests/content-admin.browser.mjs`:
  pass. Standalone `tsc --noEmit --incremental false -p tsconfig.vercel.json` also
  passed before the final CSS-only adjustment. Final build rechecks TypeScript.
- `git diff --check`: pass.

| Viewport | Columns | Square thumbnail edge | Gallery width |
| --- | --- | --- | --- |
| 360px | 3 | 101.33px | 328px |
| 416px | 3 | 120px | 384px |
| 640px | 4 | 102.5px | 446px |
| 1280px | 4 | 290.5px | 1198px |

The 640px viewport retains the existing narrow app shell; the desktop shell
expands at its existing breakpoint. Every gallery fills its shell's available
width within the existing gutters, with no horizontal document overflow. Final
360px/1280px screenshots were visually inspected. Ignored evidence:
`outputs/admin-media-{360,416,640,1280}-production.png`,
`outputs/media-admin-production.log`, `outputs/media-tool-geometry-production.log`.

**Attempts/limits.** Original three-case baseline passes outside the sandbox;
inside it Chromium receives ERR_NETWORK_ACCESS_DENIED. Turbopack's CSS worker
also fails to connect inside the sandbox; the approved outside-sandbox build
passes. Initial focus and shell-border assumptions were corrected in the
harness, which now includes the real globals/app-shell structure. Headless
keyboard picker activation was intermittent in an earlier fixture run; final
picker opening uses pointer activation and Tab focus is separately verified.
Synthetic SVG fixtures were corrected to fill their declared aspect ratios.
Visual review found the existing Admin font shorthand overriding the new action
weight; scoped specificity was corrected and both final browser selections were
rerun. No additional measured optimization was justified. Physical-phone/native
picker acceptance, other browser engines and broad-suite acceptance remain open.

The exact existing local Next process on port 3012 was identified/restarted from
the final passing build. Fresh /os/admin returns HTTP 200 and linked production
CSS contains os-admin-media-grid. This refreshed only the local preview; no
deployment or commit occurred. Developer phone review is the next acceptance.

## Hosted Content Admin setup - 2026-11-11

**Approval and preflight.** Developer approved hosted policy review, migration,
two requested account grants, the second account's invitation, and temporary
synthetic verification/cleanup. The authenticated CircleOS SQL console was used
through the computer-use skill. A read-only query confirmed all four checks:
new tables absent, new functions absent, bucket absent, and no existing Storage
object policies. Earlier user SQL queries were preserved in their original tab.
No credential, private writing, account address/UUID or signed URL is recorded.

**Applied changes.** `202611110001_content_admin.sql` succeeded transactionally.
The first hosted check then found missing service-role grants for bootstrap and
cleanup. Its cleanup stopped at that permission error; the two created synthetic
Auth accounts were identified by the exact fixture format/recent creation and
removed. No draft or image had been created. The already applied foundation was
preserved; `202611110002_content_admin_operations.sql` separately added trusted
bootstrap/inspection/cleanup grants and succeeded. Browser permissions remain
unchanged; the service role receives no publication/update grants.
The initial cleanup failure masked the first grant failure; the live script now
attempts every cleanup step even after an individual error, as recorded in the
completed hosted-session handoff.

The existing verified account received its content grant. Supabase accepted an
email invitation for the second requested account, whose grant remains gated by
email verification. A final metadata check confirmed both grants, the first
verified and the second invited/unverified. Receipt/delivery and first sign-in
on the second account remain user acceptance, not a claim from the API response.

**Final checks.** With bundled Node on PATH:

- `node --env-file=.env.local scripts/check-content-admin-live.mjs --write --app`:
  **38 functional checks passed**, followed by exact fixture cleanup and absence
  checks. It starts a separate built Next server on an ephemeral loopback port;
  that server stops afterward. Real Supabase accounts/tokens, RPC/RLS and Storage
  verify admin allow, ordinary/anonymous denial, draft save/reload/exact replay,
  stale-edit rejection, private bucket metadata, image upload/read/signing,
  overwrite/public-read denial and grant revocation. Actual production HTTP
  routes verify status, forged-cookie denial, draft save/retry/reload, Media
  listing and signed previews, same-byte upload retry, changed-byte rejection,
  and ordinary upload denial. No browser mocking substitutes for these backend
  checks. The preceding direct-only run passed 27 checks and cleaned its fixtures.
- `node --test tests/content-admin.test.mjs tests/content-admin-routes.test.mjs tests/quotes.test.mjs tests/admin-access.test.mjs`:
  **18/18 pass**, including the operations grant regression.
- Focused ESLint for the live script and migration tests passes. `git diff --check`
  passes. Earlier three Admin browser cases/types/builds retain their dated scopes;
  no new full-suite or physical-phone result is claimed.

Both successful runs removed their exact synthetic accounts, grant, draft,
receipts, asset metadata and image. Post-cleanup checks found no matching rows
or image/account resources. The final Auth inventory found zero `admin-check-*`
accounts, including the first failed attempt. No authored content was published,
personal records changed, writing activated, deployment made or commit created.

**Remaining limits.** Second invitation acceptance, actual session revocation,
signed-preview expiry, real database contention, operational backup/restore,
production-store/device recovery and physical phones remain unverified. Existing
CSS assertions and broader beta gaps remain separate. The owner's long-running
local preview initially returned 404 for the new Admin endpoint. After the final
Next build passed, its exact repository-owned `next start -p 3012` process was
restarted with a hidden window and output under ignored `outputs/`. A fresh
HTTP check returned the expected unauthenticated 403. Refreshing the browser
loads the new UI. No hosted deployment or personal-record test was performed.

## Account Content Admin foundation - 2026-11-11

**Continuation: account-switch readiness check.** Review identified that draft
JSON decoding could finish after the request-level scope check and cache data
under a newly selected account. Admin now captures its mount's owner scope,
rechecks it after decoding and replay receipts, and refuses stale recovery writes.
Media state updates also recheck the captured scope. The regression harness
pauses the decoded draft body, switches accounts, then releases it; no old draft
enters the next account cache. All three Admin browser cases pass after the fix,
including the existing 360px/1280px save/reload/Media journeys. The 17 focused
SQL/route/access checks pass again; final type and focused lint checks pass.
No shared geometry changed. Existing CSS-only assertion failures remain separate.

Read-only hosted checks requested zero table rows and received HTTP 404 for all
five new Admin tables. Account metadata checks confirmed the first requested
account exists with verified email; the second requested account does not yet
exist. Addresses, UUIDs and credentials are not recorded here. No table, bucket,
role, account or invitation was created. The Opera connector was unavailable;
no SQL-console connection is established. Hosted migration and invitations still
need the separately reviewed scope. No deployment or writing activation occurred.

Developer approved the concrete first repository implementation proposal. Started
main/9f2425f with a clean tree; no commit/deployment/hosted setup. Details and
remaining scope are in [Content Admin setup](CONTENT_ADMIN_SETUP.md).

The isolated browser harness mounts the real AccountAdmin/ChapterEditor, auth
context, account scope and Admin CSS. It supplies a synthetic token and intercepts
all Admin HTTP; external requests are blocked. Chromium at 360x900 and 1280x900
verifies online save, failed save with edited title retained, reload/reopening
the recovered draft, Media entry and a 44px upload button. Both cases pass.
This is mock-transport browser evidence, not hosted Supabase acceptance.

Focused commands use bundled Node with its bin directory first on PATH:

- `node --test tests/content-admin.test.mjs tests/content-admin-routes.test.mjs tests/quotes.test.mjs tests/admin-access.test.mjs`: 17/17 pass. Real PGlite migration/RLS/RPC execution covers admin/ordinary/missing identity, grant denial/removal, exact retry receipts, changed-payload/stale-edit rejection and version/asset mutation denial. Actual transpiled route handlers cover old-cookie/forged/unconfirmed denial, live role rechecks, invalid MIME rejection and byte-compared immutable upload retry. Storage tables are local stand-ins, not the hosted service.
- `node --test --test-name-pattern='editing a published chapter' tests/chapter-authoring.test.mjs`: 1/1 pass; source version/Pages stay independent.
- `node --test tests/content-admin.browser.mjs`: 2/2 pass with `PLAYWRIGHT_BROWSERS_PATH` pointing to installed Chromium. Network-dependent loopback checks needed approved execution outside the sandbox.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false -p tsconfig.vercel.json`: pass.
- `node node_modules/eslint/bin/eslint.js app/os/admin app/os/auth/account-menu.tsx tests/content-admin*.mjs`: final check recorded with the slice; no shell-wide lint pass is claimed.
- `node scripts/chapter-compiler.mjs --check`: 33 chapter sources and zero quests checked. This command's source inventory differs from bundled runtime versions.
- `node node_modules/next/dist/bin/next build` and `node node_modules/vinext/dist/cli.js build`: production builds pass; Vinext retains its existing unknown-route classification notice.

Initial failures: the shell Node shim could not locate Node 22; bundled Node
works. Turbopack's CSS workers needed the real runtime on PATH and approved
execution outside the sandbox. The initial browser harness emitted an untransformed
JSX syntax error; using the existing createElement harness pattern corrected it.
The migration test caught an ambiguous PL/pgSQL argument, which was qualified
and rechecked. Two unchanged CSS-only typography assertions in the full chapter
authoring test file still fail; the stylesheet is unchanged by this slice.
No full-suite pass is claimed. No measured performance problem justified optimization.

Local-first personal stores, 06:00 attribution, immutable existing chapters/runs,
readings and shared tool geometry are untouched. New published edits prepare a
new version; account catalog code cannot invoke personal run-reset/door publication.
Legacy local drafts are preserved without automatic import. Remote migration,
actual Storage access/retry, signed-preview expiry, session revocation, true lock
contention, backup/rollback and physical phones remain unverified. Existing
writing/sync/ResizeObserver/device gaps carry forward; writing activation is off.

## Protocol checkbox-only action and liquid words - 2026-11-11

**Approval/change.** Developer rejected whole-term word tapping as approved
behavior and requested its removal, plus Orange liquid words without a
strikethrough. `ProtocolBlock` now renders passive wording alongside a shared
row checkbox. Orange text overlays are aria-hidden; the ordinary words remain
the accessible content. Text and circle share the same clip polygons, 300ms
duration and easing. Reduced motion switches directly; forced colors preserve
the checked words. This also repairs checked fill/tick and press feedback.
Phase editing, next-day changes, completion evidence and day-seal are unchanged.

**Checks.** Installed Node v24.22.1 on PATH; final Next production build passed
with TypeScript. Confirmed compiled CSS contains the final specificity override
removing the old strikethrough. Focused Protocol ESLint and design checks 2/2
passed. With PLAYWRIGHT_BROWSERS_PATH set to the installed ms-playwright path
and CIRCLE_PRODUCTION_CSS=1, ran `node --test
--test-name-pattern="^Protocol interaction audit|^tool consistency|^Routine redesign"
tests/writing.browser.mjs`: 6/6 passed. Final `^Protocol interaction audit`
recheck passed 1/1 after adding the delayed inert-word assertion, explicit
Orange-color check and screenshot. Log: `outputs/protocol-checkbox-only.log`.

The real synthetic phase proves tapping words leaves state false, checkbox
press scales to .86, tick opacity becomes 1, and Orange word/checkbox clips
match during intermediate frames. Checked text decoration is none; text stays
visible. Checked face is a direct child, target width 44px and face 28px.
State survives reload and Space undoes it. Reduced-motion text duration is 0s.
Inspected `outputs/protocol-orange-words.png`. The 17-view matrix passes at
360/390/416px, retaining reference frames and 24px anchors. Routine/Protocol
editing, completing and reloading journeys pass at 360/390px.

**State/limits.** Sandbox compiler/loopback access required approved reruns.
Existing ResizeObserver notices and the earlier unrelated Habit source-string
test mismatch remain. Physical phones, other engines, hosted sync and broad
suite were not rerun. No optimization was justified. Owning design/Page/
decision records supersede the rejected whole-row rule. Local preview was
restarted with the final build on port 3012 and returned HTTP 200. No deployment,
staging, commit or personal-data edits; all earlier work is preserved.

## Checkbox edge seam and Protocol audit - 2026-11-11

**Scope.** Developer requested the unchecked Orange sliver/checked dark seam
fixed, and Protocol differences investigated and reported. Changed only shared
liquid clipping and browser coverage; Protocol code and behavior are unchanged.

**Reproduction and fix.** Against the prior compiled CSS, compared actual
checkbox screenshots with a fully hidden liquid (unchecked) or an unclipped
liquid (checked). Tested offsets 0/.25/.5/.75 and device scales 1/2/3: 24 cases.
At scale 3, offset .5, 38 unchecked and 76 checked pixels differed. Original
clip vertices touched the bottom/side paint boundaries. Moving those vertices
outside the box eliminated all 24 differences. No opacity fade, new delay,
geometry, color or persistence change. Kept 300ms liquid and immediate tick.
Scratch diagnostic: `outputs/checkbox-edge-diagnostic.cjs`; prior defect pixel
crops are `outputs/checkbox-edge-*.png` (ignored synthetic local evidence).

**Checks.** Used installed Node v24.22.1 on PATH,
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`, and
`CIRCLE_PRODUCTION_CSS=1`. Final `node node_modules/next/dist/bin/next build`
passed including TypeScript; `node --test tests/app-design-system.test.mjs`
passed 2/2; `git diff --check` passed. Production browser command:
`node --test --test-name-pattern="^checkbox endpoints|^Protocol interaction audit|^shared checkbox|^tool consistency|^Week tasks fade" tests/writing.browser.mjs`.
Eight of nine passed initially. Week's <220ms sample was missed during the
combined run; isolated `^Week tasks fade` recheck passed, showing liquid and
text start together and run for 300ms. Nine distinct cases verified across
runs/recheck, not an initial 9/9 claim. Full log:
`outputs/checkbox-seam-checks.log`. Pixel regressions cover shared/native faces
at scales 1/2/3. Tool matrix covers 17 views at 360/390/416px, retaining 648px
resting reference frames and 24px content gaps. Shared check covers immediate
tick, 300ms liquid, reload, reduced preferences and native states.

**Protocol findings.** Actual synthetic phase had two terms. Tapping the term
wording toggled its state; the kept term survived reload and undo worked.
Nevertheless `aria-pressed=true` produced tick opacity 0 and the empty liquid
clip: the face is inside `.os-creative-button-label`, but shared checked CSS
uses a direct-child selector. This is an open feedback defect, correcting the
earlier verification gap (state/size were checked, checked paint was not).
Pressing Protocol's 292px-wide row left its 28px face at scale 1: the shared
.86 compression only targets `os-row-tick`. Also observed visible line-through
wording at opacity 1; no inline textarea on the daily front; explicit Edit.
Source and the Page standard confirm that full-row toggling, separate editing,
next-Circle-day term changes at 06:00 and the 900ms authored day-seal reward
are existing Protocol rules. Both shared-control defects remain open/report
only; do not silently change those product rules in the follow-up.

**Limits/state.** Browser checks use isolated synthetic account state and block
external backend/model requests. Sandbox compiler/browser access required
approved reruns. Existing ResizeObserver notices persist. Physical phones,
other browser engines, hosted sync and broad suite were not rerun. Earlier
unrelated Habit source-text test gap remains. No extra optimization justified.
Local Next preview on 3012 was restarted for this build; no deployment, staging,
commit or personal-data edits. Existing work is preserved.

## Shared Orange glass checkboxes - 2026-11-11

**Approval/change.** Developer reviewed the preview and requested every page,
with the liquid duration matching text departure. Existing shared duration is
300ms. Added `CheckboxFace`, reused by row buttons, Protocol and retained
Dreamline. Native admin checkboxes share the visual CSS. Orange 28px glass
rim, 22px liquid, 2px dark gap and immediate white Geist ✓ (Log's 16px/400
glyph). Kept domain actions, storage and hidden-feature flags.

**Verification.** Used installed Node v24.22.1, its directory on PATH and
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.
`node node_modules/next/dist/bin/next build` passed on final source, including
TypeScript. Focused ESLint passed for checkbox-face, button-engine,
protocol-page and dreamline-pages. `node --test tests/app-design-system.test.mjs`
passed 2/2. `git diff --check` passed.

With `CIRCLE_PRODUCTION_CSS=1`, ran `node --test
--test-name-pattern="^shared checkbox|^tool consistency|^Routine redesign|^Week tasks fade"
tests/writing.browser.mjs`: six passed; native glyph check initially failed
because fixture CSS omitted UTF-8. Corrected fixture response encoding.
Focused `^shared checkbox|^Routine controls press` recheck passed the checkbox
and ordinary press cases; reduced-motion press exposed a test that measured
before the opening frame settled. Added the existing `logSettled` precondition;
final `^Routine controls press` recheck passed 2/2. Nine distinct cases verified
across these runs, not a claim of an initial 9/9 pass.

Coverage includes actual Routine/Protocol edit/complete/undo/reload journeys,
Week task text and fill moving together over 300ms, immediate ticks, native
checkbox rendering/toggling, 28/22px geometry, glass, reduced transparency,
reduced motion, forced-color styling and fixed 44px press bounds. The six-tool
matrix checks 17 views at 360/390/416px; resting Note, Thoughts, Routine and
Protocol references remain 648px/24px. Content grows without nested panels.
Inspected `outputs/checkbox-routine.png`; full main-run log is
`outputs/checkbox-production-checks.log` (ignored local evidence).

**Attempts/gaps.** Sandbox blocked compiler workers and browser loopback;
authorized outside-sandbox reruns used the same isolated synthetic harness.
Corrected old pseudo-element measurements for the new real liquid/face nodes,
the Done/Undo locator change and native fixture encoding. An earlier header
reflection sample missed its animation; final 390px matrix recheck passed.
Global reduced-motion timing was overridden to direct checkbox endpoints.
Existing ResizeObserver notices remain. Focused Habit/Protocol/Week/design
selection passed 46/47: `arriving on the Page is not an event the identity
animates through` expects an obsolete source string in untouched shell code.
That source-test mismatch was not changed in this visual slice. Broad suite,
physical phones, other engines, full admin authoring, hosted sync and the
hidden Dreamline journey remain unverified. No performance change was justified.
No deployment, staging, commit or personal-data edits.

## Shared tool consistency and stale-code cleanup - 2026-11-11

**Approval and scope.** The developer approved the reviewed Note, Deep Thoughts,
Routine, Protocol, Log and Week consistency pass, including supporting views,
24px content anchors, shared controls/motion, tests and owning/session records.
They also requested scanning obsolete/conflicting code, naming Week's delayed
task text as an example. Main/eb38011; extensive pre-existing tracked/untracked
work is preserved. No staging, commit, push, deployment or personal-data edits.

**Implemented.** Opened tools and supporting views share 16px/700 headers,
24px content anchors, 600ms structural growth and the existing Page/swipe/back
engines. Protocol, Week History and writing sync reuse the header-light control.
Week tasks and goals start the same 300ms completion fade immediately; the
checkbox-first path and three-second goal dwell are removed. Retired unreachable
Week day-view state/rendering, unused callbacks and unused legacy Week CSS.
Week/Protocol completion controls share the 28px glass rim/22px fill. Protocol
creation/footer actions and Week review use the common 52px/12px glass action.
Deep Thoughts sync keeps its tool-family class. Preserved domain actions, local
evidence, contextual labels, immutable content and historical wording.

**Final checks.** All **41 distinct compiled-production-CSS browser cases are
verified across the main run and rechecks**, not a single 41-case command.
The main run passed 32/35; its three failing test setups subsequently passed.
The 9-case recheck passed 6/9; its remaining three passed in the final history
run. An audit of case names across these logs reports 41 passed, zero unresolved:

- `outputs/tool-consistency-production-final.log`: 35 cases, with
  `CIRCLE_PRODUCTION_CSS=1 node --test --test-reporter=tap --test-name-pattern="tool consistency|Week tasks fade|Week goals share|Week compact|shared App Box geometry|writing pair shares|full-page Log adoption|Week day-filtered|Task completion shares|Routine redesign keeps|Deep Thoughts History/Trash|normal-motion Quote flips|Note shares immediate|normal-motion writing cues|real Habit and Protocol|Routine Record uses|Protocol finished history|Protocol wording edits" tests/writing.browser.mjs`.
- `outputs/tool-consistency-production-recheck.log`: 9 cases, using pattern
  `tool consistency.*390|Week goals share.*reduce|Routine redesign keeps.*390|Log history reads all|Week history reads saved|Log corrections save`.
- `outputs/tool-consistency-history-final.log`: final **3/3**, using pattern
  `Log history reads all|Log corrections save.*390`.

Commands use installed Node v24.22.1 at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`
and `PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.
Tests use actual components/stores, the compiled Next CSS, isolated synthetic
accounts, Asia/Bangkok and blocked external requests. The matrix covers 17
views at 360/390/416px, normal/reduced header reflection, keyboard/touch sizing,
primary actions and Week's Sunday review. Related cases cover Trash/restore,
offline evidence, corrections, reload, task links, read-only Protocol/Week/Log
history, long content, reversible completion and motion/preference fallbacks.

Focused command
`node --test tests/app-design-system.test.mjs tests/week-app.test.mjs tests/week-history.test.mjs tests/week-planning.test.mjs tests/week-refinement.test.mjs tests/goal-model.test.mjs tests/protocol-home.test.mjs`
passed **58/58** (`outputs/tool-consistency-models-final.log`). Shared style
checks were rerun after final CSS: **2/2**
(`outputs/tool-consistency-style-final.log`). Next build and its TypeScript
check passed (`outputs/tool-consistency-release-build.log`). Focused ESLint
passed without warnings (`outputs/tool-consistency-lint-final.log`).
Final read-only Node link/fragment audit passed 20/20 targets across updated
current sections/workflow; `git diff --check` passed.

**Measurements.** Note/Thoughts/Habit/Protocol rest at 648px at 360/390x844,
all with 24px foreheads and no nested scroll. The matrix checks 24px visible
header edges, 44px minimum targets, 16px/700/1.4 headers, 600ms growth ownership,
and 52px/12px/18px-bold full-width actions. Week retains its 24/44/64px action
columns, 28px rims and 24/12/8px group/goal-task/task-add rhythm. Text and fill
animate together after completion; no extra Week dwell remains. Synthetic
writing, Week and updated Protocol screenshots were visually inspected.

**Attempts and limits.** Earlier runs found stale 48px assertions, tests that
did not open the full-page Note, midnight current-hour assumptions, measurements
taken during travel/release, incomplete synthetic pointer sequences, reduced
motion removing a row before a sample, and nested App-back waits ending early.
Corrected the setup to use complete pointer sequences, settled geometry,
keyboard focus, accepted-state timing and the actual nested transition lifecycle.
Old source-string Week tests that required retired layouts/delays were replaced
by browser coverage; meaningful model checks remain. Removed one obsolete
Protocol source assertion about a retired aggregate summary. Visual QA caught
and corrected the remaining Protocol pill action. Node shim/compiler-worker
failures required the installed Node path/PATH and authorized outside-sandbox
reruns. Existing ResizeObserver notifications remain; physical phones, other
engines, real hosted sync and the broad suite are not certified. No further
performance optimization was justified.

**Preview and next.** Refreshed the identified existing Next preview on port
3012. HTTP 200 and zero asset-set differences against the final built os.html
were verified. Developer lived review at http://localhost:3012/os is next.

## Week corrected action anchors and header - 2026-11-10

Developer corrected the prior action alignment and explicitly approved the
diagram plus bold Routine Header. Goal cross/Add goal plus share 24px; goal
wording/Add goal label and task cross/Add step plus share 44px; task wording/
Add step label share 64px. Tasks are regular 18px/400; goals remain bold.
Week Header is bold 16px/700 and Header-to-heading gap is 24px. Removed Day's
Record Open Log button and its unused callback; footer Log cue remains.

Source-CSS and final compiled-CSS Chromium selections each passed 5/5:
`CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Week compact|shared App Box geometry" tests/writing.browser.mjs`.
Environment: Asia/Bangkok, installed Chromium. Final log:
`outputs/week-corrected-production.log`; source log:
`outputs/week-corrected-source.log`. Next build/TypeScript passed
(`outputs/week-corrected-build.log`); focused ESLint including Week, shell and
browser tests passed (`outputs/week-corrected-lint.log`); design checks 2/2
passed (`outputs/week-corrected-design.log`).

At 360/390/416px every measured plus/cross and label/text offset is exactly
zero. Header-to-heading gap is 24px. Header weight is 700, task weight 400,
task size 18px, add label 16px/400. Existing 24px goal-group, 12px goal/task,
8px task/add gaps and right-aligned 28px rims at 24px remain verified. No Open
Log button exists in the unfolded record. Reference frames at 360/390px remain
648px tall with 48/48/24/48px foreheads and no inner scroll. Inspected synthetic
390px screenshot at `outputs/week-compact-390.png`; 360/416 images generated.

Sandbox blocked initial localhost and CSS-worker connections; authorized
reruns passed. Existing ResizeObserver notices persist. Physical phones,
keyboards, other engines, hosted sync and broad-suite acceptance remain
unverified. No further optimization justified. Next: developer lived review.
No staging, commit or deployment performed.

## Week indentation follows Routine - 2026-11-10

Developer approved the concrete indentation/spacing/typography scope before
editing. Week CSS now indents tasks 20px, aligning task clear glyphs to goal
wording and add controls to their respective text columns. Task text adopts
Routine's bold 18px Geist role. Existing filters/actions/persistence stay intact.

Verification: source-CSS browser selection passed 5/5; after adding explicit
type-role assertions, final compiled production-CSS selection passed 5/5:
`CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Week compact|shared App Box geometry" tests/writing.browser.mjs`.
Both browser runs use Asia/Bangkok and the installed Chromium runtime. Logs:
`outputs/week-indent-source.log`, `outputs/week-indent-production.log`.
Next build/TypeScript passed (`outputs/week-indent-build.log`), focused ESLint
passed (`outputs/week-indent-lint.log`), and the two app design-system checks
passed (`outputs/week-indent-design.log`).

At 360/390/416px, goal/task crosses measure 24/44px from the inner frame border;
task cross aligns with goal wording, task wording is 20px farther inward, and
Add goal/Add step match goal/task wording exactly. Actual goal-group gap is
24px, goal-to-task 12px, task/add gaps 8px. All 28px checkbox rims retain the
24px right anchor. Task font is 18px/700 and add control 16px/400. Header insets
and Orange arrow gap remain 24px and about 4px. The four reference frames at
360/390px retain 648px heights, 48/48/24/48px foreheads and no inner scroll.
Synthetic screenshot `outputs/week-compact-390.png` visually inspected;
corresponding 360/416 screenshots are also generated.

Sandbox localhost access and build-worker startup failed; authorized external
reruns passed. Existing ResizeObserver notices remain. Physical phones,
keyboards, other browser engines, hosted sync and broad-suite acceptance were
not certified by this visual slice. No extra optimization was justified.
Next is developer lived review; no commit or deployment performed.

## Week compact rhythm and folded records - 2026-11-10

**Approved scope.** The developer requested the disclosure beside goal wording,
a shared goal/task checkbox column, tighter grid spacing, checkbox response
before Routine-style text departure, matching 24px Log/Week Header insets,
folded structured Day’s Record and History grouped by day then goal. They
clarified that crosses belong on goal/task rows like Routine, not Log activity
rows. Main/eb38011; all earlier tracked/untracked work preserved. No stage,
commit, deployment or hand edits to personal records.

**Implementation.** Clear crosses reuse Routine’s styling and archive handlers.
The arrow follows field-sized wording rather than occupying the checkbox column.
Both circles use 28px rims, 22px checked faces and at least 44px targets. Week
task completion persists immediately, retains the row during the existing
300ms checkbox response, then uses Routine’s 300ms opacity fade before release.
Routine’s default path and reduced-motion direct updates remain unchanged.
Padded Week editors opt into padding-aware shared textarea measurement; other
callers retain the previous sizing contract.

Day’s Record starts folded, resets folded on day selection and renders each
saved main activity beside its hour, with smaller moments below. It reads
logEntryWords and sorts by the existing Circle-hour helper, including after-
midnight hours. History derives event-day groups using the 06:00 boundary,
then nests each goal and its own tasks. Both levels start folded. Read-only
saved calendar weeks/reviews remain reachable under folded Saved weeks.

**Final verification.** Installed Node v24.22.1 with TZ=Asia/Bangkok and the
existing PLAYWRIGHT_BROWSERS_PATH cache:

`CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Week compact|Week checkbox response|Week day-filtered|Week history|shared App Box geometry|full-page Log adoption" tests/writing.browser.mjs`

Final selection passes **16/16** (outputs/week-rhythm-production-final.log).
It covers 360/390/416px measured geometry, disclosure/day filtering, clear
actions and linked-task archive/history, structured folded records, nested
day/goal History, offline/account separation, reload/no-write history, long
records/resize, Log entry and unchanged reference App Boxes. Normal-motion
frame samples show intermediate checkbox fill with text opacity 1, followed
by text opacity falling while checkbox fill stays 1, then row removal.

`node --test tests/week-refinement.test.mjs tests/week-planning.test.mjs tests/goal-model.test.mjs tests/week-history.test.mjs tests/log-history.test.mjs tests/app-design-system.test.mjs`
passes **43/43** (outputs/week-rhythm-model.log). Added checks verify day/goal
grouping, ownership, no state mutation, 05:59/06:00 grouping and main/moment
hierarchy with Circle-hour order. Next build including TypeScript passes
(outputs/week-rhythm-build.log); focused ESLint includes the changed Week/
History/Log projection, sizing helper and tests (outputs/week-rhythm-lint.log).
Whitespace and document references are checked for delivery. No broader
performance optimization was justified.

**Measured and inspected.** Header glyph boxes are exactly 24px from the top/
right inner edges on both Pages. Arrow-to-goal-wording gap is about 4.005px;
goal/task rim ends and cross starts are exactly 24px inside the relevant edges.
Rims measure 28px. Goal-to-first-task gap is 12px; task-to-task gap is 4px.
Goal groups use 8px and major blocks 16px. Note/Thoughts/Habit/Protocol remain
648px at 360/390x844 with 48/48/24/48px foreheads. Synthetic
outputs/week-compact-{360,390,416}.png and
outputs/week-grouped-history-{360,390,416}.png inspected. Local Next preview
was refreshed on port 3012.

**Attempts and limits.** The first build needed an explicit return type for the
new grouping helper; corrected without changing data behavior. Initial Header
measurements caught swipe travel, so checks now await settled geometry. Padded
textarea measurement counted padding as an extra line; the guarded Week path
corrects it. The first compiled selection passed 15/16; one legacy History
reload hit the harness’s five-second startup wait. The loader/API and route
wait now matches initial setup, its focused recheck passed 2/2, and the final
full selection passed 16/16. Existing Vite ResizeObserver notices remain.
Physical phones/keyboards, other engines, hosted lifestyle sync and broad-suite/
beta acceptance remain unverified. Next: developer lived review of the compact
Week, completion sequence and folded History.

## Day-filtered Week refinement - 2026-11-10

Developer approved all goals on every day, tasks filtered by selected tab,
folded goals with only an Orange downward arrowhead, no task date selector,
past-day reading without new tasks, shared task removal/completion and History,
reliable empty-row cleanup, aligned text/checkboxes and a date-free day record.
The prior all-week step presentation and in-page completed section are superseded.
Main/eb38011; existing working changes preserved; nothing staged or deployed.

Week uses the existing shared task IDs. Completed and archived tasks leave both
live views. Clearing an authored goal archives linked unfinished tasks while
preserving words and links. Removed goals retain removedAt and are distinguished
from completed goals; no unfinished task is falsely marked complete. previousText
backs up saved wording until an edit ends. Untouched blank composers do not
become History entries. Guarded cleanup also repairs abandoned blank rows from
the earlier UI, while new/focused editors stay usable. History derives current
and past completion/removal rows from those records, with Circle-day labels such
as Write a note  Tue 10. Day titles remain stored and editable in Log but are
omitted with the date from Week's day record. The reverse tappable Log cue stays.

Focused model/design command:
`node --test tests/week-refinement.test.mjs tests/week-planning.test.mjs tests/goal-model.test.mjs tests/week-history.test.mjs tests/app-design-system.test.mjs`
passes 30/30 (outputs/week-refinement-model.log). It covers retained wording,
task identity/history, blank cleanup, parent removal and unfinished-task
preservation, plus the prior date/merge/06:00 and design checks.

Production-CSS selection uses installed Node v24.22.1, TZ=Asia/Bangkok and the
existing PLAYWRIGHT_BROWSERS_PATH cache:
`CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Week day-filtered|Week history|shared App Box geometry" tests/writing.browser.mjs`
Final selection passes 9/9 (outputs/week-refinement-production-final.log). The nine cases
cover 360/390/416px disclosure/day filtering, creation in selected future days,
past-day restrictions, no date selectors, clearing tasks/goals, preserved History
words and compact dates, completion/reload, existing blank-row cleanup, archived
linked tasks, read-only/offline/account-separated/long History and shared geometry.
Next build/TypeScript and focused lint pass (outputs/week-refinement-build.log,
outputs/week-refinement-lint.log). Whitespace is checked before delivery.

Initial alignment checks caught an inherited 4px raised-button offset; Week now
centres the control shell and suppresses that offset. Final goal-row centre
measurements pass within 2px at all three widths. Reference Note/Thoughts/Habit/
Protocol frames retain 648px heights and 48/48/24/48px foreheads at 360/390x844.
The first corrected run reached the expected Tue 10 history label but failed an
over-escaped test regex; corrected the test. A normal-motion legacy History
fixture changed shape during asynchronous normalization; seed normalization now
precedes the no-write snapshot. Existing Vite ResizeObserver notices remain.
Physical phones/keyboards, other engines, hosted lifestyle sync and the broad
suite remain unverified. No broad optimization or review/Protocol change was
introduced. Next: developer lived review after local preview refresh.

## Week goals and lived records - 2026-11-10

**Approval and scope.** The developer approved the Week preview and interaction
description, correcting only the Log return to a bottom-left tappable swipe
cue. Main/eb38011; extensive pre-existing tracked/untracked work preserved.
No stage, commit, push, deployment or owner-data edits. Existing Sunday review
and next-week/Protocol outcomes are unchanged. The new WeekPage reuses the
frame, SwipeSession, App-back, inline editors, button engine and domain actions.

**Implemented.** Week range and readable dated rail; folding goal groups with
all their dated steps; inline edits and contextual creation; step moves within
the parent week; current-week completed goals and Undo; selected-day Log preview
and complete count; current-day Log travel and past-day reading/corrections
with direct return to Week. The previous Sunday stays reachable and clearly
marked Previous week. Goal-step updatedAt falls back to createdAt on older
records; merges preserve a later date assignment in either order. Task identity,
words, actual completion time and unfinished status are preserved by a move.
The accepted preview's Orange/no-tick completion face supersedes the Week trial.

**Final checks.** Commands use installed Node v24.22.1 directly, its directory
first on PATH, TZ=Asia/Bangkok and PLAYWRIGHT_BROWSERS_PATH pointing to the
existing ms-playwright cache. The following production-CSS selection passes
**18/18**, log outputs/week-redesign-production-final.log:

`CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Week overview|Week selected-day|Week glass checkbox|Week history|shared App Box geometry|full-page Log adoption|Entry leaves Sunday" tests/writing.browser.mjs`

This uses actual components and minified Next CSS with the existing synthetic
account/router harness. Cases cover 360/390/416px planning, typing/focus,
fold/unfold, task moves and reload, exclusion from Routine on another day,
completion from Routine reflected in Week, Week completion reflected in the
same task, Undo, separate goal completion, preserved unfinished steps, current
completed-goal recovery and empty-row cleanup. They also cover correct selected
past-day Log reading, all nine activities versus a six-entry preview, correction
and return, offline reading, account isolation, genuine rail touch/trackpad
ownership, manual Sunday entry and read-only History across resize/long records.

`node --test tests/goal-model.test.mjs tests/week-history.test.mjs tests/week-planning.test.mjs tests/app-design-system.test.mjs` passes **25/25** (outputs/week-redesign-model.log).
New behavior checks cover invalid/out-of-week/unchanged moves, stale merge in
both orders and legacy fallback, task/evidence identity, full preview counts,
independent Log words, Sunday 20:00 planning and the 06:00 Circle-day boundary.
Next production build, including TypeScript, passes
(outputs/week-redesign-build.log). Focused ESLint for WeekPage, goal/week models,
LogHistoryPage and the two changed/new test files passes
(outputs/week-redesign-lint.log). Whitespace and local-document references are
checked for delivery. No broad performance optimization was justified.

**Measurements and visual review.** Day targets measure approximately
56x73.58px. The Log cue is 44x44px with its visible left mark exactly 24px
inside the frame at all three widths. Week has no vertical inner scroller or
horizontal frame overflow; the rail owns horizontal scrolling. Note, Thoughts,
Habit and Protocol remain 648px at 360/390x844, with 48/48/24/48px foreheads.
History's forehead remains 48px; long saved records grow naturally.
Synthetic outputs/week-overview-{360,390,416}.png inspected. The local Next
preview on 3012 was refreshed and the new Week view observed after Opera reload;
no personal records were edited during that observation.

**Attempts and gaps.** The first build hit the Node shim, then the sandbox CSS
worker failure; direct Node/PATH plus unrestricted execution passed. Browser
navigation was denied in the sandbox; isolated unrestricted runs block external
requests. Early checks found the Log cue narrower than 44px and screenshot
review exposed a duplicate visible accessibility label; both were corrected
before final compiled checks. The date wording and rail's initial Monday
position were corrected too. A second-account onboarding overlay broke the
test's single-root audit; account restoration and auditing all app roots fixed
the setup. Rapid test re-clicks during the shared button's busy period were
corrected to await aria-busy=false. Sunday entry works without writing a review.
The earlier compiled pass was 14/18; the final corrected selection is 18/18.
Existing Vite ResizeObserver notices remain. Physical phones/keyboards, other
engines, hosted lifestyle sync, broad-suite and beta acceptance remain unverified.
The earlier read-only review's legacy Week-suite failures are baseline evidence,
not a passing broad-suite claim. Next: developer lived review; review/planning
and Protocol separation requires a separate proposal.

## Log fixes and Week goal hierarchy - 2026-11-10

Developer approved the combined Log fixes, Week hierarchy and four-size/two-weight typography proposal. Implemented in circle-os-shell.tsx/os-app.css with focused writing.browser.mjs regressions. Log's empty-hour plus opens the main editor; populated hours add a moment. Saved main text, hours and plus share the first row; moment bullets and copy stay together. Week now starts with day/date/tabs, then one goal heading per group with selected-day steps, actions and The day. History is regular 16px. Content uses 28/18/16/12px and 400/700; reading/editing/placeholders retain matching roles. Existing task identity, completion/Undo, History and dates remain.

Final compiled-CSS Chromium selection passes 13/13; Next build including TypeScript, focused ESLint, design checks 2/2 and git diff --check pass. Exact browser selection: CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Log quiet hour|Week glass checkbox|full-page Log adoption|shared App Box geometry|Log history" tests/writing.browser.mjs, using installed Node and Chromium cache. Logs: outputs/log-week-layout-{build,lint,design,final}.log. Tests cover empty-hour plus/main entry, main/moment save/reload, actual text-node vertical alignment, 24px right glyph anchors, four-size roles, Week ordering/History/cues/completion/Undo, corrections/offline/isolation and geometry. Note/Thoughts/Habit/Protocol remain 648px at 360/390x844 with 48/48/24/48px foreheads. Synthetic final Log/Week screenshots inspected. Source ink checks pass 3/3.

Earlier box-only alignment checks missed real text drift. Screenshot review caught wrapping bullets and first-row plus placement. New visible-text checks exposed inherited column direction on hour labels; corrected and final production checks pass. The measurement excludes the visually hidden current-hour prefix and allows the existing 1px control border in box-top comparisons. Existing Vite ResizeObserver notices remain; physical phones/keyboards, other engines, hosted sync and broad-suite/beta acceptance remain unverified. No broad optimization justified. No domain/storage/owner-data changes. Prior work preserved; no staging, commit or deployment. Local Next preview refreshed on 3012. Next: developer lived review of Log and Week.

## Log and Week controls refinement - 2026-11-10

Approved Log/Week refinement implemented in circle-os-shell.tsx and os-app.css; focused writing.browser.mjs journeys updated. Production Next build (including TypeScript), focused ESLint and design checks 2/2 pass. Final compiled-CSS Chromium selection passes 13/13 at 360/390/416px, covering Log recording/reload, edited/new moments, History/corrections, Week goal/step completion/Undo, conditional Add Step, History and return cue, and shared geometry. All four reference frames remain 648px at 360/390x844, with 48px foreheads except Routine's 24px. Range measurements verify plus and all three save glyph types at the 24px inner right anchor with 44px targets. Synthetic screenshots inspected.

Commands use installed Node v24.22.1 and PLAYWRIGHT_BROWSERS_PATH pointing to the installed cache. Final browser command: CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern="Log quiet hour|Week glass checkbox|full-page Log adoption|shared App Box geometry|Log history" tests/writing.browser.mjs. Logs: outputs/log-week-refinement-{source,build,production,lint}.log and outputs/log-week-alignment.log. Initial source checks passed 9/9; alignment checks 2/2. Sandbox build worker/browser-cache failures required unrestricted execution. Initial design checks caught literal font/spacing values; shared-token corrections pass. The first compiled-CSS selection exposed two obsolete Now assertions in older History tests; updated and final 13/13 pass. Existing Vite ResizeObserver notices remain. Physical devices/keyboards, other engines, hosted sync and broad-suite/beta acceptance remain unverified. No broad optimization justified.

## Quiet Log controls and Week checkbox glass (2026-11-10)

Approved shell/CSS refinement removes Log hour rules and the current-hour arrow,
colors the current time Orange, adds a screen-reader prefix/aria-current=time,
uses shared glass Add hour actions and plain Orange inline save ticks. Week's
checkbox-only trial preserves the existing Orange rim, Ink fill and warm Bone
tick with glass reflection and reversible 300ms fade/slight expansion. Existing
goal/step actions, linked task identity and restored completion remain.

Installed Node v24.22.1, PLAYWRIGHT_BROWSERS_PATH pointing to the installed cache:

`node --test --test-name-pattern="Log quiet hour|Week glass checkbox|full-page Log adoption|shared App Box geometry" tests/writing.browser.mjs`

With CIRCLE_PRODUCTION_CSS=1, **9/9 pass** (outputs/log-week-controls-production.log).
Log checks cover 360/390px new controls, three-width write/moment/reload/Week/exit
journeys, range expansion, no visible rules/arrow and accessible current-hour
wording. New and edited moment saves remain functional. Save controls measure
16px Orange, transparent backgrounds and 44x44px targets. Add hour measures
52px height/12px radius with solid glass rim. Week goal/step controls remain
30x30px with at least 44px hit areas and 8px blur, Orange rims, checked Ink
rgb(25,24,19) and tick rgb(255,248,241).

Normal-motion samples show intermediate tick opacity on completion and Undo;
reduced-motion samples show endpoints directly. Reload restores the checked
step directly. Undo returns its same underlying Task to open. Reduced-
transparency checks verify opaque Ink/no blur; forced-color checks verify
distinct mark/fill colors. Four reference App Boxes at 360/390x844 remain
648px high: Note/Deep Thoughts/Protocol foreheads 48px, Routine 24px, no inner
scrollers. Synthetic Log/Week screenshots were inspected.

Baseline Log checks passed 3/3 against the previous production CSS. Initial
new source checks exposed an actual accessibility issue: aria-label on strong
was not exposed in the accessibility tree. Replaced it with a visually hidden
prefix, verified through the browser accessibility snapshot. The Week fixture
also expected pending rather than the model's existing open status; corrected
the assertion. Final source checks passed 4/4; final built-CSS selection 9/9.
Next build/TypeScript, focused shell/browser-test ESLint, design checks 2/2 and
whitespace pass. Logs: outputs/log-week-controls-{source,production,build}.log
and outputs/log-week-design.log. No broader optimization was justified.

Source inspection corrected the recommendation's filled-circle shorthand:
Week already had a Bone tick, which is preserved. Week's broader Page design
remains pending. Existing Vite ResizeObserver notices persist. Physical devices/
keyboards, other engines, hosted auth/sync and the full suite remain unverified.
No model/schema/persistence, owner-data, staging, commit or deployment change.
Prior tracked/untracked work remains. Local preview refreshed on port 3012.

## Full-page Log adoption and left Note cue (2026-11-10)

Approved shell/Log History/CSS slice implemented using the existing Page, swipe,
header-light, activity/moment editing and correction engines. Today opens Log
at #log; reload retains the selected pair index and root Today exits. History/
Now use sentence-case shared headers. Now retains its earlier top-right place.
Saved-day/correction views use the same glass/type/action family; Week's own
controls remain outside adoption. Deep Thoughts' Note cue is left aligned.

Installed Node v24.22.1 and installed PLAYWRIGHT_BROWSERS_PATH:

`node --test --test-name-pattern="full-page Log adoption|Log history|Log corrections|writing pair shares|shared App Box geometry|normal-motion writing cues" tests/writing.browser.mjs`

With CIRCLE_PRODUCTION_CSS=1, the initial run passed 15/17. Two test faults
remained: a long-day case tried to reopen a Log already opened by its shared
fixture; a writing case measured frame growth before its resize settled. Fixed
the setup and added an eventual-growth assertion. The targeted final command
`node --test --test-name-pattern="writing pair shares.*390|Log history grows" tests/writing.browser.mjs`
passes 2/2. All 17 selected cases are covered by the initial passes and affected
rechecks; counts are not separate unique suites. Logs: outputs/log-adoption-
production.log and outputs/log-adoption-recheck.log.

New journeys at 360x740, 390x844 and 416x844 verify Today entry, Header/Now,
activity and small-moment saves, reload, Week cue/gesture return and root exit.
Existing cases cover all recorded days, original dates/legacy moments, no-write
browsing, offline/account separation, text correction/save/cancel/reload,
stale-edit rejection, clearing/merge safety, left Note cue/gap and normal-motion
travel. Synthetic screenshots outputs/log-adoption-*.png were inspected.

Log heights with the fixture's real hour rows: 1544.56/1541.34/1549.22px at the
three widths; forehead 48px, Bone color, zero inner scrollers. A 24-entry saved
day grows to 5680.44px at 360px and 4359.69px at 390px, with no horizontal or
inner scrolling overflow. Four reference frames remain 648px at 844px viewport
height: Note/Deep Thoughts/Protocol foreheads 48px, Routine 24px. The moved Note
cue has a 24px left inset, 44px target and unchanged 38.016px visible action gap.

Next production build/TypeScript, targeted ESLint, log-history/design tests
13/13 and whitespace pass. Source baseline passed 3/4; one existing correction
case timed out taking an unstable screenshot. Both final production correction
cases pass. Earlier source adoption faults were incorrect shared-class assertions;
the test now checks Week explicitly. No data/model/schema/sync/chapter change,
owner-data edit, staging, commit or deployment. Existing Vite ResizeObserver
notices remain. Physical devices/keyboards, other engines, hosted sync and the
full suite remain unverified. No broader optimization was justified.

The confirmed local Next process was refreshed on port 3012. A fresh isolated
390x844 browser loaded /os#log with HTTP 200 and no page errors, with external/
API requests blocked. This checks the production client load, without hosted
account/device sync acceptance or edits to owner records.

## Deep Thoughts and writing-pair cues (2026-11-10)

Approved adoption verified with actual components/stores, synthetic isolated
accounts and blocked external traffic. Deep Thoughts uses the Note glass family,
Quote/History Header, full-width question/body-scale answer and shared actions.
Today offers the writing pair. RoutineSwipeCue drives Note/Deep Thoughts through
the existing swipe index action; #thoughts reloads Deep Thoughts and root Today
navigation exits it. Note retains Back. Quote keeps its existing flip, reactions
and return to the same question/unfinished answer without submission.

Installed Node v24.22.1, with PLAYWRIGHT_BROWSERS_PATH set to the installed cache:

`node --test --test-name-pattern="writing pair shares|full-page Note is button-only|shared App Box geometry|Deep Thoughts History/Trash|Quote visits rotate|normal-motion Quote flips|normal-motion Deep Thoughts waits|Routine approved edges|automatic writing Sparks|bottom navigation" tests/writing.browser.mjs`

With CIRCLE_PRODUCTION_CSS=1, **21/21 pass** against final Next-built CSS
(outputs/deep-thoughts-production.log). New pair journeys cover 360x740,
390x844 and 416x844: entry/cues/swipes, Note persistence, Deep Thoughts draft
reload, same-question Quote return, long natural growth, Send, correction,
Next question, direct entry and root exit. Supporting cases verify History/
Trash/Restore/permanent deletion, offline/empty quotes, durable-acceptance and
normal-motion flips, unchanged Spark pause, navigation and four-frame geometry.

An additional production-CSS command,
`node --test --test-name-pattern="normal-motion writing cues" tests/writing.browser.mjs`,
passes 1/1 (outputs/deep-thoughts-motion.log). Intermediate-frame samples verify
forward/back cue taps and forward/back wheel gestures: each shows up to 30.6px
of actual Page travel, returns to its anchor, keeps the 648px frame at y=74px
and clips travel inside the shared frame. Note words survive all four moves.

| Measurement | Result |
| --- | --- |
| New habit-to-Tasks layout gap | 40px |
| Visible heading gap / Routine cue / both writing cues | 38px / 38.016px / 38.016px |
| Writing cue right inset / touch height | 24px / 44px |
| Writing action height | 52px |
| Note/Deep Thoughts/Routine/Protocol frame floor at 390x844 | 648px each |
| All four floors at 360x740 | 544px each |
| Note/Deep Thoughts/Protocol forehead / Routine forehead | 48px / 24px |
| Long Deep Thoughts frames at 360/390/416px | 1038.33 / 1065.75 / 1072.22px |
| Inner scrolling panels in long writing | 0 |

The 40px layout token is shared. Cue hit areas enter its upper gap; a static
2px optical shift matches Geist's heading/cue ink. Short Routine content now
follows Add task with this gap and leaves unused minimum-frame room below the
cue, superseding the old fixed bottom inset. Writing retains its bottom action/
cue group. Synthetic screenshots in outputs/writing-pair-{routine,note,deep}-*.png
were inspected; the new Deep Thoughts heading/body and stable single frame are
readable. Baseline full-page/geometry checks passed 5/5 before edits; the initial
new source checks exposed cue optical/CSS-specificity mismatches, then passed
3/3 after correction. Final production checks verify the later implementation.

Next production build including TypeScript, targeted ESLint on shell/writing/
shared controls/browser tests, design rules 2/2 and whitespace pass. The first
build hit the Node version shim; selecting installed Node in PATH fixed that,
then the sandbox blocked Turbopack's CSS worker. The authorized unrestricted
build passed. Browser localhost access also required unrestricted execution.
No broad optimization was justified. Existing Vite ResizeObserver notices
remain; no physical keyboard/device, other-engine, hosted auth/sync, full-suite
or beta-readiness claim. No owner records, schema, sync activation, content
versions, staging, commit or deployment changed. Existing work was preserved.

The confirmed older preview process on port 3012 was refreshed after an initial
EADDRINUSE attempt. A fresh isolated 390x844 browser with external/API traffic
blocked loads localhost:3012/os#thoughts with HTTP 200 and no page errors. This
is a production-client load check, not signed-in device/sync acceptance.

## Automatic writing Sparks paused (2026-11-10)

Approved temporary pause verified with actual published spark-animal-today@1
and spark-brain-noise@1 definitions, public on-view publications to Note and
Thoughts, and an unfinished animal Spark. With CIRCLE_PRODUCTION_CSS=1 and
PLAYWRIGHT_BROWSERS_PATH pointing to the installed browser cache:

`node --test --test-name-pattern="automatic writing Sparks" tests/writing.browser.mjs`

Installed Node v24.22.1: passed 2/2 at 360/390x844. The ordinary Note editor
opens without either question; text saves and survives reload; the unfinished
Spark run remains byte-for-byte unchanged; Deep Thoughts still shows its
separate question. Uses isolated synthetic account data and blocked external
requests, actual components/stores and Next-built production CSS. No live
AI/provider, hosted sync or personal profile data is involved. Initial fixture
attempts used the wrong brain-noise ID and lacked chapterRunId/createChapterRun
exports in the harness; corrected before final passing run. No product change
was needed to correct the fixture. Next build including TypeScript and focused
shell/test ESLint passed. No geometry changes or new measurements required.
No broad optimization justified; physical devices, hosted sync, broad suite and
Vinext build remain unverified. Existing geometry/runtime gaps remain in prior
entries. All previous working changes preserved; no staging/commit/deployment.

## Navigation and App Box matching glass (2026-11-10)

Approved material/spacing refinement implemented in os-app.css and the existing
RoutineThreadBackground shell measurement helper. The bar uses the panel's
background/wash, rim, shadow, radius and blur tokens. Its side edges follow the
opened frame; root pages use their content gutters. Focused frame sizing now
reserves the bar and a 16px gap. Note's inherited outer 8px top padding is removed.
This supersedes earlier 666px/562px focused floors in prior entries. Existing
foreheads, icons, labels, domain actions and natural long-content growth remain.

Final command, with installed Node v24.22.1, PLAYWRIGHT_BROWSERS_PATH pointing to
the user's ms-playwright cache, and CIRCLE_PRODUCTION_CSS=1:

`node --test --test-name-pattern="bottom navigation|full-page Note is button-only|shared App Box geometry" tests/writing.browser.mjs`

Passed 8/8 against final Next-built CSS and actual components/stores in isolated
synthetic accounts. Checks include computed rim/radius/shadow/backdrop-filter
equality, matching left/width, a 16px resting gap, all four routes, accepted writing
across route switches, simulated keyboard hiding, long-content Footer clearance,
reload, History/Trash/Restore and manual swipe geometry. Resting measurements:

| Viewport | Frame x / width / height | Nav x / width / y | Gap |
| --- | --- | --- | --- |
| 360x844 | 24 / 312 / 648 | 24 / 312 / 738 | 16 |
| 390x844 | 24 / 342 / 648 | 24 / 342 / 738 | 16 |
| 416x844 | 24 / 368 / 648 | 24 / 368 / 738 | 16 |
| 1280x900 resize | 49 / 652.953 / 665 | 49 / 652.953 / 794 | 16 |

At 360x740, the shared focused frame is 544px. At both 360x844 and 390x844,
Note/Thoughts/Habit/Protocol each measure 648px, with foreheads 48/48/24/48px
and no inner scroll panel. Inspected final outputs/navigation-paired-rest-390.png
and the phone/desktop resize evidence. Final build including TypeScript passed;
focused ESLint for shell/test passed; design checks passed 2/2; whitespace passed.
Local production preview refreshed on 3012 outside the sandbox.

Initial checks caught Note's extra padding, a route-transform measurement that
could alter the resting floor, desktop shell-border accounting, and temporary
height measurements before existing transitions settled. Fixed those causes;
the focused floor now uses the tool root's layout offsets, including parent
borders, rather than a moving Page or the temporary outer Deep Thoughts Back.
Checks wait for the established resting state before comparing geometry. The
final complete production-CSS run passed after these fixes. Existing Vite
ResizeObserver notifications remain, particularly during resizing. Physical
devices/keyboards, other engines, real hosted sync, broad suite and Vinext build
remain unverified. No merging animation or broad optimization was added. Prior
tracked/untracked work is preserved; nothing staged, committed or deployed.

## Hide Line below New Note (2026-11-10)

Developer requested removing the Line action and hiding jokes/facts pending a
future presentation decision. Removed the secondary Note Footer action only;
content/store identifiers remain. New Note is the only Footer action. Updated
the existing full-page phone checks to assert no Line/Show a Line action or
Line Page is exposed. Deep Thoughts quotes are unchanged.

With PowerShell `$env:CIRCLE_PRODUCTION_CSS = '1'`, installed Node runs
`--test --test-name-pattern="full-page Note is" tests/writing.browser.mjs`:
3/3 pass (outputs/note-hide-line-production.log). This also rechecks writing,
History/Trash/Restore, reload, Back and the shared full-page floors at 360x740,
390x844 and 416x844. Floors remain 562/666/666px, foreheads 48px, and long Note
has no inner scroller. Its long fixture is 52px shorter after action removal.
Next build including TypeScript, targeted ESLint and whitespace pass. The old
preview was paused during build and replaced with one current server on port
3012. Fresh Chromium at the exact localhost URL renders the sign-in screen
with no asset/client failures; this is not signed-in hosted acceptance.

Synthetic fixtures only. Physical-keyboard, other-engine, hosted-sync and
existing ResizeObserver gaps remain as recorded above/below. No content,
owner records, stage, commit or deployment changed. No optimization warranted.

## Full-page Note and button-only Today (2026-11-10)

Developer approved replacing Note's inline preview and compact cap with the
Routine/Protocol full-page floor and natural growth. Note stays mounted but
invisible/inert on Today, with its entry visible. Back moves into the editor
Header; History stays opposite. Footer New Note remains primary and Line text
preserves content access. The shared deck keeps one floor during manual travel;
neighboring content/control design remains its own slice. No store/schema change.

Using installed Node recorded below,
`node --test --test-name-pattern="full-page Note is" tests/writing.browser.mjs`
passes 3/3 against source (outputs/note-full-page-final-source.log) and 3/3 with
PowerShell `$env:CIRCLE_PRODUCTION_CSS = '1'`
(outputs/note-full-page-production.log). Each phone case uses the actual Today
entry and checks hidden surrounding tools, writing/autosave, long natural growth,
New Note, History/Trash/Restore, Line and its return, reload, Routine/Protocol
and browser Back. All evidence is synthetic with mocked transport.

| Viewport | Empty Note / Thoughts / Routine / Protocol frame floor | Long Note height | Inner scrollers |
| --- | --- | --- | --- |
| 360x740 | 562px each | 2483.875px | 0 |
| 390x844 | 666px each | 2483.875px | 0 |
| 416x844 | 666px each | 1403.875px | 0 |

Note/Thoughts/Protocol foreheads measure 48px. Routine keeps its existing 24px
exception; its CSS/behavior is unchanged. Frame growth is downward. Inspected
outputs/note-full-page-written-390.png: one frame with Back/History and bottom
New Note/Line. Empty/written screenshots exist for all three widths.
Next production build/TypeScript, targeted ESLint on shell/writing/browser test,
app-design-system 2/2 and whitespace pass. The first patch failed atomically on
an incorrect context and was reapplied. Initial source checks passed 3/3, then
the extended four-frame/Line checks passed against source and production CSS.
No performance change was justified.

The current preview was stopped during build and restarted once on port 3012,
avoiding the earlier stale IPv6/IPv4 pair. Broad historical browser scenarios
that assume inline/compact Note were not migrated or run in this focused slice;
the new three phone cases replace that sizing expectation. Physical keyboards,
other engines, hosted auth/sync and the 06:00 boundary remain unverified. Existing
Vite ResizeObserver notifications remain. No owner records, stage, commit or
deployment changed. Product/design/Page and continuity records were updated.

## Temporary Today Note entry (2026-11-10)

Developer requested a temporary Note entry like Routine/Protocol and deferred
Today redesign. Added a full-width Note button above that pair. #note opens the
existing deck in a focused view with Back to Today; other sections stay mounted
but hidden. Existing writing bounds and stores are retained. The opened view
pauses idle turning; ordinary Today behavior is unchanged.

`node --test --test-name-pattern="temporary Today Note entry|shared App Box geometry" tests/writing.browser.mjs`
passes 3/3 using the installed Node runtime recorded below and isolated Chromium.
The new path checks actual button entry, hidden surrounding tools, Back, saved
writing/reopen/reload, selection of Note after Deep Thoughts and browser Back.
Shared 346/346/666/666px heights and 48/48/24/48px foreheads remain at 360/390px.
Attempts to return automatic focus to the button failed; that optional behavior
was removed rather than claimed verified. Visible Back and text retention pass.
Final production-CSS recheck passes 3/3 (outputs/note-entry-production.log).
Next production build including TypeScript, targeted lint, design checks 2/2
and whitespace pass. Synthetic data only; no owner records, commit or deployment.
Existing ResizeObserver/device/hosted-sync gaps remain.

## Note adopts the Routine visual standard (2026-11-10)

Approved first redesign slice: account Note and its supporting views adopt
Routine's visual language. Panel/action material tokens are shared; the account
check-in deck owns one stable glass frame through Note/Line/Deep Thoughts travel.
Neighboring content layouts and the existing idle policy remain unchanged.

Baseline `node --test --test-name-pattern="Note, History and Trash stay bounded|shared App Box geometry" tests/writing.browser.mjs`
passed **4/4** before application edits (outputs/note-redesign-baseline.log).
Commands use installed Node
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`;
the ordinary launcher failed. Prepending that directory to PATH lets Next's
child workers find Node. Sandbox browser lookup/CSS-worker attempts failed;
successful browser/build commands used approved execution outside the sandbox.

Final production-CSS browser command passes **29/29**
(outputs/note-redesign-production-final.log). Set PowerShell
`$env:CIRCLE_PRODUCTION_CSS = '1'` and run the installed Node with:

```text
--test --test-name-pattern="Note adopts Routine|Note shares immediate|shared App Box geometry|Note header alignment|Note, History and Trash stay bounded|Note autosaves silently|New Note flushes|Note Line keeps|Deep Thoughts History/Trash|Routine fixed threads|Routine approved edges|Routine header reflection|older Note recovery|another tab's correction|leaving Note|new typing during delayed autosave|erasing a new Note|account change closes autosave|History bins move" tests/writing.browser.mjs
```

`node node_modules/next/dist/bin/next build` passes including TypeScript.
Targeted ESLint for writing-pages.tsx, routine-controls.tsx, circle-os-shell.tsx
and writing.browser.mjs passes. `node --test tests/app-design-system.test.mjs`
passes **2/2**. No dependency, provider, store or schema changed.

At 360x740, 390x844 and 416x844, empty Note rests at 346px. Actions are 52px
with 12px corners and visible 24px side anchors. Header wording is 16px/700
at matching 24px edges; History times use 12px. Note/Routine computed panel
backgrounds, borders and shadows match. At 360/390x844, Note/Thoughts/Habit/
Protocol heights remain 346/346/666/666px and foreheads 48/48/24/48px. Long
Note/History/Trash keep one Body scroller and fixed Header/Footer, capped at
480px or 400.1875px for 390x844/360x667. At a 560px viewport, controls remain
reachable. Routine background bounds/filtering also pass at 360/390/1280px.

Browser paths cover offline autosave/clearing/reload, delayed/failed saves,
older recovery, conflicts, account switching, History/Trash/restore/delete,
Line exits, neighboring Deep Thoughts, Routine navigation, header reflection,
reduced preferences and forced colors. Inspected synthetic screenshots:
outputs/note-glass-empty-360.png, note-glass-writing-390.png,
note-glass-history-390.png and note-bounded-trash-390.png.

Attempts: the first source run passed 14/15. The new test used an unsupported
emulateMedia transparency option; CDP now sets and verifies that preference.
An early return click raced the existing App-back handoff; the test waits for
its settled class. Initial production checks passed 25/27 and found a real new
pressed-state specificity defect under reduced motion. Giving that fallback
priority fixes it. Fast-clear/History also failed once. The pre-session Note
source and current source each passed that case in isolation; the affected
source recheck passed 2/2, and the final 29/29 includes it. No save/navigation
behavior was changed to conceal that non-reproduced timing failure. The first
documentation patch failed atomically on a mismatched heading; corrected and
reapplied without overwriting existing entries.

Existing Vite ResizeObserver notifications remain. These checks use isolated
Chromium fixtures and mocked transport with production CSS; they do not certify
hosted/auth/sync behavior. Actual device keyboards, other engines, 06:00 rollover
and lived visual acceptance remain open. No broad optimization was justified.
Existing working changes were preserved; no stage, commit, deployment or owner
record write occurred.

## Slim actions, bold headers and first-entry phone fit (2026-11-10)

Approved: 52px actions/12px corners, existing 18px bold labels/24px gutters and
finish, 16px/700 Back/Record with existing directional text light; standardize
the reusable appearance and interaction rules for later page-by-page adoption.
No frame floor, outer padding or data-model change was required.

Using installed Node v24.22.1 and the existing ms-playwright cache, Next build
and TypeScript pass (outputs/routine-slim-build.log). Targeted ESLint covers
routine-controls.tsx, circle-os-shell.tsx, app-session.tsx and protocol-page.tsx
(routine-slim-lint.log). `node --test tests/app-design-system.test.mjs` passes 2/2.
Whitespace passes. Root glass tokens are consumed by the approved controls/frame;
other pages keep their previous style until reviewed migration.

CIRCLE_PRODUCTION_CSS=1, `node --test --test-name-pattern="Routine first entries|
Routine approved edges|Routine header reflection|shared App Box geometry|Small
cross stays|Record matches Habits|Routine controls press|Task completion shares|
Habit result fades|Routine resize survives|real Habit and Protocol|Routine
reduced transparency" tests/writing.browser.mjs` passes 22/22
(routine-slim-production.log). Actual 52px/12px action geometry, bold Back/Record,
24px anchors, cue bounds, text-reflection directions, reduced motion/transparency,
completion/Undo, resizing, Record and manual navigation pass.

The final affected `Routine first entries` selection passes 3/3 against built
production CSS (routine-slim-entry-journey.log). Each viewport checks empty,
one Habit, one Task, and one of each by clicking actual New habit/Add task,
typing a short action/cue/task and leaving the editor. Synthetic fixture resets
isolate each state and mocked transport prevents external evidence writes.
Keyboard is closed. Every state yields:

| Viewport | Document height | Frame top / height / bottom |
| --- | --- | --- |
| 360x740 | 740px | 74 / 562 / 636px |
| 390x844 | 844px | 74 / 666 / 740px |
| 416x844 | 844px | 74 / 666 / 740px |

Thus the first short entries do not introduce whole-page scrolling. This is
not a guarantee for arbitrary wording, many entries or an open device keyboard.
The updated synthetic routine-approved-390.png was inspected: straight-sided
Slim controls, bold Back/Record and the current cue are visible.

Resting Note/Thoughts/Habit/Protocol sizes remain 346/346/666/666px and foreheads
48/48/24/48px at 360/390x844. Real Habit/Protocol rows grow to 975.56/959.91px in
the selected long-content fixtures, without nested scrolling. Initial header
bold specificity failed two press tests; corrected before the production run.
The first fit pass used stored fixture rows; the final recheck uses real typing
journeys. Existing Vite ResizeObserver notifications and device/other-engine/
hosted-sync gaps remain. No personal data, stage, commit or deployment.

## Routine visual trial and visible 24px anchors (2026-11-10)

Approved: softer shared panel, 64px creation buttons/18px bold labels/24px side
gaps, 40px section gap, stronger small controls, text-only directional header
light and tappable footer cues. Developer explicitly kept crosses at 24px and
row copy at 44px. Existing silver highlights/shadows and data behavior remain.

Used installed Node v24.22.1 and PLAYWRIGHT_BROWSERS_PATH=
`C:/Users/wickie''/AppData/Local/ms-playwright`. Production build command:
`node node_modules/next/dist/bin/next build` (routine-approved-build.log).
TypeScript passes as part of build. Targeted ESLint covers routine-controls,
circle-os-shell, app-session and protocol-page (routine-approved-lint.log).
`node --test tests/app-design-system.test.mjs` passes 2/2.

With CIRCLE_PRODUCTION_CSS=1, `node --test --test-name-pattern="Routine approved
edges|Routine header reflection|shared App Box geometry|Small cross stays|Record
matches Habits|Routine controls press|Task completion shares|Habit result fades|
Routine resize survives|real Habit and Protocol|Routine reduced transparency"
tests/writing.browser.mjs` passes 19/19 (routine-approved-production.log).
After the final cue padding correction, the affected pattern `Routine approved
edges|Routine header reflection|shared App Box geometry` passes 6/6 against the
rebuilt production CSS (routine-approved-final.log). Final design checks 2/2.

Measured at 360/390/416px: creation faces 64px high, Geist 18px, equal 24px
inside-border side gaps, widths 262/292/318px. Header labels, cross glyphs,
completion rims and cues meet their 24px anchors. Cross-to-copy offset remains
20px and visual gap 12px. Cue text/arrow gap is 4px; forward chevron's actual
element bounds are 24px from inside right and bottom borders. Tap cues use
existing switching; Record and Back return without changing Habit evidence.
Header native animations have complementary directions, 240ms duration and
text clipping; reduced motion omits them. Screenshots routine-approved-360,
-390 and -416.png use synthetic evidence; the 390px result was inspected.

At 360/390px, Note/Thoughts/Habit/Protocol resting heights remain
346/346/666/666px and forehead gaps 48/48/24/48px. Real Habit/Protocol content
grows without nested scroll (measured 1015.56/975.91px in the broader selection).
Existing completion/Undo, resizing, reduced transparency and type audits pass.

Attempts: sandbox denied browser localhost and the Turbopack CSS worker;
escalated runs passed. Initial Back text was 3.25px inward. Visual inspection
then exposed inherited footer action padding around the cue despite correct
button bounds; its visible arrow was corrected and remeasured. A new polling
assertion's syntax error and one Node-path quoting error were corrected.
Existing Vite ResizeObserver loop notifications persist. Owner data untouched;
physical-device, other-engine and actual hosted sync acceptance remain open.
No further optimization justified. Preview 3012 refreshed; no commit/deploy.

## Centered Routine buttons and reversed fades (2026-11-10)

**Approved behavior.** Creation faces have equal 48px inside-border side gaps,
48px height and existing 16px/700 labels/shadows. Habit check/uncheck should
feel like reversed motion; keep 300ms fades, response hold and 600ms settle.

**Change.** os-app.css uses 24px button side margins within existing 24px Page
padding. Checked results now enter with ease-in; uncheck and Task exits retain
ease-out. Both previously used ease-out, making incoming text readable early.
No runtime state or persistence code changed in this slice.

**Commands/results.** Installed Node v24.22.1, ms-playwright cache and
CIRCLE_PRODUCTION_CSS=1. node --test --test-reporter=tap with pattern
"Habit result fades|Habit completion hides|Routine controls press|Record matches Habits|shared App Box geometry|Task completion shares|Routine resize survives"
against tests/writing.browser.mjs passes 13/13 (outputs/routine-centered-browser.log).
Tests verify real incoming ease-in/outgoing ease-out transitions, complementary
native progress and opacity, no overlap, live/restored Undo, row holds/settle,
editor/reduced-motion behavior, Task Undo, controls, resize and geometry.
Next build/TypeScript passes (routine-centered-build.log), targeted ESLint
passes (routine-centered-lint.log), design tests pass 2/2
(routine-centered-rules.log), and git diff --check passes.

**Actual production client.** Isolated Chromium synthetic profile with mocked
auth/backend: existing/fresh Habit fades and restored Undo show intermediate
opacity with correct curves and no overlapping faces. Task fades without a
strike and leaves at about 311ms; Record Undo and final frame agreement pass.
Both creation faces measure inside gaps 48/48px, height 48px, weight 700 and
widths 214/244/270px at viewport widths 360/390/416px. See
outputs/routine-centered-production.log and visually inspected
outputs/routine-centered-production.png. Preview refreshed on port 3012.

**Invariants/gaps.** At 360/390px, Note/Thoughts/Habit/Protocol heights remain
346/346/666/666px and foreheads 48/48/24/48px, with no inner scrolling.
No real owner data edited. Existing Vite ResizeObserver warnings remain;
physical devices, other engines and real hosted auth/sync remain unverified.

## Mirrored Habit fades (2026-11-09)

**Approved behavior.** Habit result fades in on check and out on uncheck,
each over 300ms. Original words disappear cleanly on check and return only
after fade-out; no crossfade, uncover, blur or movement. Both directions hold
row geometry for the response then settle height over 600ms. Existing/fresh
Habits and deliberate Undo after a restored completed arrival must animate;
restoration/editor arrivals, reduced motion and unchanged words remain direct.
Task completion/Record Undo, bold labels and Orange shadows stay intact.

**Implementation.** Updated os-app.css and HabitCopySwap in circle-os-shell.tsx.
A scoped returning phase holds height on uncheck and expires after response
plus settle. The immediate-arrival flag no longer suppresses an unchecked
face. Its timer parses both CSS time units: compiled production CSS contains
--os-routine-text-ms:.3s, so plain parseFloat would expire the phase early.
That serialization was found during final inspection and corrected; the
strengthened test measures phase retention late in the visible settle and
cleanup afterward. No saved model fields or JavaScript domain actions changed.

**Commands/results.** Installed Node v24.22.1 and ms-playwright cache,
CIRCLE_PRODUCTION_CSS=1, synthetic isolated profiles and blocked external
traffic. Initial node --test --test-reporter=tap selection with pattern
"Habit result fades|Habit completion hides|Routine shares Task|Routine controls press|shared App Box geometry|Task completion shares|Routine resize survives"
against tests/writing.browser.mjs passes 12/12
(outputs/routine-bidirectional-browser.log). Return-state cleanup recheck
passes 1/1 (routine-bidirectional-return-recheck.log). After correcting CSS-time
units and rebuilding, final affected pattern
"Habit result fades|Habit completion hides" passes 3/3
(routine-bidirectional-final-browser.log). Samples verify partial result
opacity, no overlapping faces, held geometry, 600ms settle, complete endpoints,
live/restored Undo, phase lifetime/cleanup, editor return, reload, reduced motion
and unchanged words. Initial checks retain controls, Task Undo and resize
regression coverage. Next build/TypeScript passes (routine-bidirectional-build.log),
targeted ESLint passes (routine-bidirectional-lint.log), design tests 2/2 pass
(routine-bidirectional-rules.log), and whitespace passes.

**Actual Next client.** Read-only in-memory diagnostic uses generated synthetic
auth signatures and local fixture records, intercepted auth/JWKS and blocked
backend traffic. It verifies fade-in/out on an existing Habit, unchecking after
a real reload of its completed record, and both directions on a freshly edited
Habit. Every sequence has intermediate opacity with no overlapping original
words, no mask and correct final row height. The final diagnostic also checks
the return flag stays active late in the full settle with minified .3s CSS.
Task text still fades without a strike and leaves at about 325ms, Record Undo
restores it, and Back ends at the live page height. Logs:
outputs/routine-bidirectional-production.log (initial) and
outputs/routine-bidirectional-final-production.log (final). Settled screenshot:
outputs/routine-bidirectional-production.png, visually inspected. No real token,
owner data or external provider used.

Shared Note/Thoughts/Habit/Protocol heights remain 346/346/666/666px and foreheads
48/48/24/48px at 360/390px, no inner scrolling. Existing Vite ResizeObserver
notifications remain open. Physical devices, other engines and actual hosted
auth/sync are not certified. Preview refreshed on port 3012; no staging,
commit or deployment.

## Habit result uncover and bold creation labels (2026-11-09)

**Approval/change.** Developer approved a 100ms old-word hold followed by a
200ms top-to-bottom uncover of the supplied Habit result, retaining its position,
sharp Bone text and the existing 300ms response/600ms settle. They clarified
only New habit/Add task labels should become bold. os-app.css uses an atomic
opacity handoff at 100ms and a delayed 200ms clip-path transition. Restored/
editing/reduced-motion faces reveal directly. Creation labels now use 16px/700;
the shared normal-weight rule excludes them, while Back/Record remain 400.
Existing control faces, shadows, Task fade/removal, saved records and model
behavior stay intact. No JavaScript runtime edits were required.

**Checks.** Installed Node v24.22.1 and ms-playwright browser cache,
CIRCLE_PRODUCTION_CSS=1, synthetic isolated profiles with external traffic
blocked. Command: node --test --test-reporter=tap with test-name-pattern
"Habit identity uncovers|Habit completion hides|Routine shares Task|Routine controls press|shared App Box geometry|Task completion shares"
against tests/writing.browser.mjs. Result: 10/10 pass in
outputs/routine-uncover-browser.log. Samples verify hidden result/visible old
words during the first 100ms, partial reveal between 100-300ms, full reveal
afterward, atomic opacity, no overlap/blur/travel, fixed anchors and the held
row/600ms settle. Other cases verify fully uncovered restored/reduced-motion
results, editing/Undo/reload, unchanged Habit words, bold creation labels and
normal header labels, existing Task completion/Record Undo and control geometry.

Next build/TypeScript passes (routine-uncover-build.log), targeted test ESLint
passes (routine-uncover-lint.log), design tests 2/2 pass
(routine-uncover-rules.log) and whitespace passes. The existing normal-weight
creation override was corrected before browser verification and the build was
repeated. No failing browser run preceded the final 10/10 selection.

**Full production client.** Repeated the isolated in-memory diagnostic against
the actual Next preview with generated synthetic auth signatures, local fixture
records and mocked backend/JWKS requests. Both existing and freshly edited
Habit results show an intermediate reveal mask with full opacity, then a fully
open mask; creation labels compute to [700,700]. Task fade/no strike and Record
Undo still pass; frame calls remain [600,600,600,600], checkbox effects 0.3s,
and the restored Orange control shadow remains. Log:
outputs/routine-uncover-production.log. Settled screenshot:
outputs/routine-uncover-production.png, visually inspected.

At 360/390px shared Note/Thoughts/Habit/Protocol heights remain
346/346/666/666px, foreheads 48/48/24/48px, no inner scrolling. Existing Vite
ResizeObserver notifications remain unresolved. Physical devices, other engines
and real hosted auth/sync were not certified. Local preview refreshed on 3012;
no owner-data editing, staging, commit or deployment.

## Quiet shared Habit and Task response (2026-11-09)

**Approval/implementation.** Developer approved quiet replacement, a shared
300ms checkbox/text response and 600ms row/frame settle, no Task strikethrough
or three-second dwell. CSS uses an end-step opacity switch for Habit words:
both faces remain at opacity 0 or 1, with a shared anchor; no overlapping fade.
Unchanged words do not pulse. Task text fades immediately while row geometry
holds, then the row departs at 300ms. Checkbox fill and opacity share that clock.
Completion still uses the existing saved model action; Record Undo and reload
retain their behavior. Reduced motion is direct. No data schema/geometry change.

**Browser verification.** Installed Node v24.22.1, installed ms-playwright
cache, CIRCLE_PRODUCTION_CSS=1, synthetic isolated accounts and external traffic
blocked. Initial command used node --test --test-reporter=tap with pattern
"Task completion shares|Habit identity switches|Routine shares Task|Habit completion hides|Routine controls press|Routine field hierarchy|Record matches Habits|shared App Box geometry|Routine resize survives"
against tests/writing.browser.mjs. Result: 14/16 in
outputs/routine-quiet-browser.log. Both new Task assertions read state before
the shared button's existing press-registration beat; they now poll for that
registration. The runtime does not add a waiting period. Also aligned remaining
checkbox opacity from 400ms to 300ms, rebuilt and repeated affected checks.

Final affected pattern:
"Task completion shares|Habit identity switches|Routine shares Task|Habit completion hides|Routine controls press".
Result: 8/8 in outputs/routine-quiet-final-browser.log. Tests capture real frames,
assert sharp old/new Habit faces with no partial opacity, hold/settle timing,
unchanged-word stability, Task intermediate fade, no strike/color change,
held row geometry, prompt departure, matched checkbox timing, final frame/page
agreement, Record Undo, reload and normal/reduced motion. Existing clearing
tests now expect completed Tasks in Record rather than a three-second on-page
Undo window. Broader initial checks also preserve Routine/Record shadows,
clearing and 360/390px geometry.

**Actual production client.** Repeated the read-only in-memory diagnostic on
the final Next preview with an isolated synthetic account, generated test
signatures and mocked auth/JWKS/backend requests. Existing and freshly edited
Habit faces stay at opacity 0 or 1; Task text visibly fades with no strike,
leaves at 306ms, checkbox transform/opacity both compute to 0.3s, frame calls
remain [600,600,600,600], and Record Undo returns the Task. Log:
outputs/routine-quiet-final-production.log. Synthetic screenshot:
outputs/routine-quiet-production.png. No real token, owner data or external
provider used. Preview restarted on port 3012 with the final build.

The first screenshot was taken during the Back transition. A repeat waited
for the flip to finish and frame/page heights to agree before capture:
outputs/routine-quiet-settled-production.log passes, including Task departure
at about 304ms and Record Undo. The settled screenshot was visually inspected.
Strengthened Task checks also wait for that endpoint after Undo; both motion
modes pass 2/2 in outputs/routine-quiet-undo-recheck.log.

**Other checks/gaps.** Next build/TypeScript passes
(outputs/routine-quiet-build.log), targeted ESLint for shell/browser tests
passes (routine-quiet-lint.log), design tests 2/2 pass
(routine-quiet-rules.log); whitespace passes. Shared heights remain
346/346/666/666px and foreheads 48/48/24/48px at 360/390px without inner scrolling.
Vite ResizeObserver notifications persist and are not declared fixed.
Physical devices, other engines and real hosted auth/sync remain unverified.
No staging, commit or deployment. Earlier snapshots remain historical evidence.

## Balanced Routine motion and Orange shadows (2026-11-09)

**Scope/cause.** Developer approved restoring the faint Orange shadow on
New habit/Add task and Habit/Task checkbox rims, including Record, then selected
700ms text/checkbox feedback, 600ms row/frame resize and 300ms clear fade.
They confirmed Windows animation settings caused the prior missing-motion
report: matchMedia returned true with No emulation in DevTools. Full production
diagnostics with normal motion reproduce the existing effects; reduced motion
suppresses Routine while Log-to-Week still uses its 260ms JavaScript resize.
No system/browser preference or reduced-motion policy changed in code.

**Implementation.** os-app.css shares local timing variables between text,
fill and frame rules; circle-os-shell.tsx retains clears for 300ms after the
immediate archive. The 10% Orange 0/3/9px shadow returns beneath existing Ink
edges/reflections, with a quieter pressed shadow. Existing targets, glass,
new-row fade/lead, anchored text, curves, saved records and geometry remain.
Design, Page standard and decision records describe the superseding values.

**Commands/results.** Installed Node v24.22.1, installed ms-playwright cache,
CIRCLE_PRODUCTION_CSS=1; synthetic profiles and blocked external requests.
Initial command: node --test --test-reporter=tap with test-name-pattern
"Routine resize survives|Routine additions stagger|Routine small growth|Habit identity dissolves|Routine Record uses|Routine controls press|Routine shares Task|Habit completion hides|Record matches Habits|Routine reduced transparency|shared App Box geometry"
against tests/writing.browser.mjs. Initial result 15/18
(outputs/routine-balanced-browser.log). Failures were late observations of
already-finished 600ms animations and an addition sequence no longer overlapping.
Tests now capture frame/clear events at their start and deliberately slow a
test animation while issuing an interrupt, without changing its 600ms duration.

Affected runs:
- routine-balanced-recheck.log: rapid additions and reduced-motion case pass;
  typing capture and a post-transition CSS assertion still required correction.
- routine-balanced-final-recheck.log: Record passes with actual intermediate
  600ms frames; clear sampling landed after its shorter visual row was removed.
- routine-balanced-clear-recheck.log: final normal-motion typing/clear path
  passes 1/1, sampling the 300ms inert fade from its attribute event and verifying
  live endpoints, saved archive and reload.

Thus all 18 selected paths have passing coverage across the initial and affected
runs. No runtime source changed after the production build. Targeted ESLint
passes (routine-balanced-lint.log), design tests 2/2
(routine-balanced-rules.log), Next build/TypeScript
(routine-balanced-build.log) and whitespace pass.

**Actual production client.** A read-only in-memory Playwright diagnostic opened
localhost:3012 with an isolated synthetic signed-in account, generated test
signing keys, synthetic local records, mocked auth/JWKS and blocked backend
requests. No real token or owner evidence was used. The actual Next JS/CSS
verified existing and freshly edited identity transitions at 0.7s, intermediate
clear opacity and removal before 500ms, frame calls [600,600,600], and 10% brand
Orange shadows on both creation faces and rims. Proof log:
outputs/routine-balanced-production.log; screenshot
outputs/routine-balanced-production.png was visually inspected.

**Invariants/gaps.** At 360/390px Note/Thoughts/Habit/Protocol remain
346/346/666/666px with 48/48/24/48px foreheads and no inner scrolling.
Vite ResizeObserver notifications remain open. Physical devices, other engines
and actual hosted auth/sync are not certified by synthetic interception.
Preview refreshed on port 3012; no staging, commit or deployment.

## Routine resize coordination (2026-11-09)

Approved runtime/test/continuity scope. app-session.tsx shifts active growth
keyframes with typing and animated-row deltas, preserving the clock and live
endpoint, including subpixel deltas. circle-os-shell.tsx and os-app.css retain
cleared rows inert for a 500ms fade after immediate archive; reduced motion
removes directly. Existing timings, minimum geometry and data semantics remain.

New checks cover wrapping input during growth, clear while another Habit is
edited, immediate archive, intermediate fade opacity, final frame/page
agreement and reload in normal/reduced motion. Initial source-CSS selection
passed identity/Record but failed its obsolete original-target assertion.
Addition checks now measure the live content endpoint and tolerate minified
numeric easing syntax. Small-growth fixtures measure content at a short
viewport before choosing a floor-crossing viewport, accounting for compact rows.

Final run uses installed Node v24.22.1, installed ms-playwright browser cache,
CIRCLE_PRODUCTION_CSS=1 and synthetic isolated profiles with external traffic
blocked. Command: node --test --test-reporter=tap with test-name-pattern
"Routine resize survives|Routine additions stagger|Routine small growth|Habit identity dissolves|Routine Record uses|shared App Box geometry"
against tests/writing.browser.mjs: 10/10 pass. Log:
outputs/routine-resize-production.log. Next build/types pass:
outputs/routine-resize-build.log. Targeted ESLint passes for app-session.tsx,
circle-os-shell.tsx and writing.browser.mjs; design tests 2/2 pass in
outputs/routine-resize-design.log. Whitespace passes.

At 360/390px Note/Thoughts/Habit/Protocol heights remain 346/346/666/666px,
foreheads 48/48/24/48px, without inner scrolling. Vite ResizeObserver
notifications persist as an unresolved warning. Physical devices, other engines
and hosted sync were not certified. No owner-data edits. Local production
preview restarted on port 3012 for developer lived review.

## Stronger Routine control glass (2026-11-09)

Approved CSS-only finish for New habit/Add task and Habit/Task checkboxes,
including Record. Brighter Bone rims/reflections, clearer centres, dark lower
edges and checked Orange sheen; no owner data or domain engine changes.

Exact production CSS verified with `CIRCLE_PRODUCTION_CSS=1` and
`node --test --test-reporter=tap --test-name-pattern="Routine controls press|Routine reduced transparency|Record matches Habits|shared App Box geometry" tests/writing.browser.mjs`:
7/7 pass (`outputs/control-glass-browser.log`). Normal/reduced-motion press,
release, cancellation, completion and Undo work. Creation faces remain 48px;
checkbox targets 44px, rims 28px, Orange fills 22px with 3px inset. Orange base
remains rgb(227,107,55) under sheen. Compiled standard filters: controls 8px,
panel 24px, both saturation 1.2. Reduced transparency removes filters/sheen
and makes control faces opaque Charcoal. Record/type/alignment pass at
360/390px. Note/Thoughts/Habit/Protocol heights at 390px remain
346/346/666/666px; forehead gaps 48/48/24/48px.

Next build/TypeScript, targeted browser-test lint and 2/2 design-rule tests pass:
`node node_modules/next/dist/bin/next build`,
`node node_modules/eslint/bin/eslint.js tests/writing.browser.mjs`,
`node --test tests/app-design-system.test.mjs`. Logs:
`outputs/control-glass-{build,lint,rules}.log`. Whitespace checked separately.
Visually inspected synthetic `outputs/routine-controls-glass-checked.png` and
loaded Opera preview at 416x747 after production rebuild/restart on port3012.
No owner clear/checkbox actions performed. No measured optimization needed.
Existing motion/source-string/no-snap and Vite ResizeObserver reports,
physical-device/other-engine and real auth/sync gaps remain outside scope.

## Shell-contained threads, production glass and small crosses (2026-11-09)

**Approval/scope.** Developer approved correcting actual preview blur, fading
threads over 16px into the outer app-shell border, and 8px/1px cross glyphs with
44px targets/row alignment retained. Main at eb38011; existing tracked/untracked
work preserved. No staging, commit, deployment or owner-data editing.

**Cause and correction.** Owner's Opera preview at localhost:3012 still showed
sharp strands inside Habits after reload. Readonly inspection of compiled Next
CSS found only trailing `-webkit-backdrop-filter`; the editable stylesheet used
in prior tests still had the standard property. Reordering prefix before standard
retains both in the production output and restores actual blur. Earlier isolated
source-CSS evidence did not verify this production result.

`RoutineThreadBackground` reads the outer shell's bounds/radius with a layout
effect and ResizeObserver; scroll/resize updates are batched into one animation
frame, without React state/layout writes. The fixed layer clips to that rounded
rectangle and intersects horizontal/vertical 16px fades. No thread pixels escape
the shell. Crosses are 8x8px, strokes 1px; 44px targets, heading alignment, 20px
copy offset and creation-button edges stay. Visible cross-to-copy gap is 12px.

**Production verification.** Browser harness now supports `CIRCLE_PRODUCTION_CSS=1`,
reading stylesheet paths from the built `/os` HTML and serving those exact
minified assets instead of Vite's editable CSS. Components/stores remain real,
with synthetic accounts, blocked external traffic and Bangkok time. Used Node
v24.22.1 on PATH and
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- With `CIRCLE_PRODUCTION_CSS=1`, final command
  `node --test --test-reporter=tap --test-name-pattern="Routine fixed threads|Small cross|Record matches Habits|Routine reduced transparency|shared App Box geometry|real Habit and Protocol|Routine full-page touch|Page spacing across" tests/writing.browser.mjs`
  passed 14/14; `outputs/routine-shell-glass-verified.log`. Includes mixed
  lowercase/capital/number Habit and Task names, keyboard clear without clearing
  the same-named Task, 8px/1px glyphs, 44px targets, 12px visual gap, fixed
  background, border bounds during scroll/Record changes, no horizontal overflow,
  route/shell close restoration, reduced transparency, navigation and geometry.
- Sharp pixel analysis on actual production styles gives inside-glass fine-edge
  ratios 0.755/0.735/0.915 at 360/390/1280px; outside-panel pixels are unchanged
  when toggling only the glass filter. Comparing shown/hidden threads confirms
  the last border pixel has less than one quarter of the inner strip's thread
  difference, and no difference exists outside the desktop shell rectangle.
- `node --test tests/app-design-system.test.mjs`: 2/2;
  `outputs/routine-shell-glass-rules.log`.
- `node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx tests/writing.browser.mjs`
  passes; `outputs/routine-shell-glass-lint.log`.
- `node node_modules/next/dist/bin/next build` passes compilation, TypeScript and
  prerender; `outputs/routine-shell-glass-build.log`. Built CSS contains both
  prefixed and standard backdrop-filter. Whitespace check passes.

**Actual Opera and visual review.** Opera connector was unavailable. Computer-use
skill inspected the owner preview read only. Its console paste protection blocked
a readonly diagnostic expression; no protection was bypassed. Compiled styles
were inspected from disk instead. After rebuild/restart and normal reload,
Opera's 416px emulated view visibly shows diffuse strands beneath Habits and
smaller glyphs. No owner habit/task was clicked or edited. DevTools returned
to the original Elements panel. Inspected synthetic production images
`outputs/routine-shell-fade-production-1280.png` and
`outputs/routine-small-cross-production-390.png`.

**Measurements/limits.** Resting Note/Thoughts/Habit/Protocol remain
346/346/666/666px, foreheads 48/48/24/48px at mobile widths. Record keeps its 24px
anchor and button-edge alignment. Long Habit/Protocol rows grow to
891.5625/891.90625px with no inner scroller. An initial fade comparison was
timing-sensitive; waiting for compositor paint after hiding the layer fixed
the test setup. Final production-focused recheck 8/8 preceded the 14/14 pass.
No separate optimization was justified. Existing ResizeObserver notifications,
motion/source-assertion/no-snap reports, physical-device/other-engine and real
sync/auth gaps remain. Preview is rebuilt and running on 3012 for lived review.

## Sharp fixed full-page threads (2026-11-09)

**Approval/scope.** Developer rejected thread softening and explicitly approved
a fixed, sharp full-page background for Routine, Record and Protocol. Existing
tracked/untracked work preserved on main at eb38011. No staging, commit,
deployment, personal-data editing or external transmission.

**Implementation.** Added one aria-hidden, noninteractive root background layer
beside the app shell. Reused the existing SVG ribbon, filling viewport width
across the lower 72% from bottom to right. It no longer has a blur or frame-edge
mask, and remains fixed while the App Box scrolls. Opened tools make the shell
transparent over Ink, including on mobile; close hides artwork/restores normal
shell styling. Reduced transparency and forced colors hide the layer.

Actual backdrop filtering required scoped compositing corrections: opened tools
release the named route capture and the completed arrival animation's retained
opacity fill. Close restores both normal route settings. Frame isolation,
24px blur/1.2 saturation, Page motion timings, dimensions and data remain.

**Verification.** Installed Node v24.22.1 on PATH, existing synthetic account/
component harness with blocked external traffic and Bangkok time, plus
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- `node --test --test-reporter=tap --test-name-pattern="Routine fixed threads|Record matches Habits|Routine reduced transparency|shared App Box geometry|real Habit and Protocol|Routine full-page touch|Page spacing across|Routine field hierarchy" tests/writing.browser.mjs`
  passed 14/14; `outputs/routine-fixed-threads-final.log`. At 360/390/1280x844,
  verifies fixed 0,0 viewport bounds through scroll/Record/Protocol, App Box
  movement over that background, no horizontal overflow, noninteractive artwork,
  close/restored route capture/fill/shell and existing type/controls/geometry.
- Pixel checks use the existing Next Sharp dependency to decode screenshot PNGs.
  Temporarily disable only the glass filter, then compare the same inside and
  outside regions. Fine-edge energy inside glass is 0.758/0.738/0.916 of the
  unfiltered reference at 360/390/1280px (threshold below 0.95). Outside RGB
  pixels are exactly identical. This verifies actual glass filtering while
  source artwork stays sharp, rather than trusting computed CSS or PNG bytes.
- `node --test tests/app-design-system.test.mjs`: 2/2;
  `outputs/routine-fixed-threads-rules.log`.
- `node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx tests/writing.browser.mjs`
  passed; `outputs/routine-fixed-threads-lint.log`.
- `node node_modules/next/dist/bin/next build` passes compilation, TypeScript
  and prerender; `outputs/routine-fixed-threads-build.log`. Whitespace passes.

**Geometry and visual review.** Note/Thoughts/Habit/Protocol retain resting
346/346/666/666px heights and 48/48/24/48px anchors at 360/390px. Record's 24px
anchor/44px targets and both creation-button edges remain. Real Habit/Protocol
frames grow to 891.5625/891.90625px with no inner scroll panel. Inspected fresh
full viewport images `outputs/routine-fixed-threads-final-390.png` and
`outputs/routine-fixed-threads-final-1280.png`: crisp strands outside the glass,
softened covered portions, continuing across the frame boundary. Source PNGs
with filter on/off are retained as `outputs/routine-thread-glass-{on,off}-{width}.png`.

**Attempts/limits.** Initial placement/scroll checks passed, but visual review
showed strands still sharp inside. PNG byte differences were insufficient:
decoded edge detail was unchanged. Releasing the retained opacity fill and named
route capture fixed actual compositing; a lower-specificity fill override did
not apply and was corrected. Frame isolation was tested independently and kept
at its original value. Final pixel-based checks now guard the real result.
Vite ResizeObserver notifications continue; their cause and earlier missing-motion/
rapid-addition/no-snap/source-assertion gaps remain open. Physical devices,
other engines and real sync/auth are not certified. No separate optimization
was justified. Local preview rebuilt/restarted on 3012 for developer review.

## Literal Record, compact rows and glass (2026-11-09)

**Approval/scope.** Developer explicitly approved literal Record fields,
compact heading-aligned crosses/rows, creation-button edges, background thread
and richer glass, including selectors, tests and owning records. Preserved
existing tracked/untracked work on main at eb38011. No staging, commit,
deployment, generated-state editing or owner-data testing.

**Implementation.** `habitHistoryRecord` projects detached saved parts, retaining
its existing text/provenance fallback. Structured snapshots supply raw fields;
text-only snapshots do not borrow later definition fields. Shared readonly
`HabitRecordCopy` renders name/cue/result independently, hides empty fields and
adds no sentence framing. Today's displayed words use the same snapshot, while
`dayRecord` membership/counts and Undo remain. Past records stay read only.
Snapshots, composed compatibility text, merge and storage are untouched.

Row grids reserve 20px before copy. The 12px Orange two-stroke cross begins at
the heading edge; its 44px target extends 24px into the existing gutter and
ends at the copy edge. Both creation buttons start there and end at tick-target
start. The thread is now outside the frame on Routine's background; the frame
above it has 24px blur/1.2 saturation and stronger translucency/rim. A 4px thread
diffusion removes the sharp surface-ink appearance. Reduced transparency uses
opaque Ink, no thread/blur; forced colors hides artwork too.

**Checks.** Existing synthetic account/component harness, Bangkok time, blocked
external traffic, installed Node v24.22.1 on PATH and
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- `node --test --test-reporter=tap --test-name-pattern="Record matches Habits|Routine reduced transparency|Routine field hierarchy|Habit dated history|shared App Box geometry|real Habit and Protocol|Routine shares Task|Habit identity dissolves|Routine redesign|Routine full-page touch|Habit completion hides" tests/writing.browser.mjs`
  passed 17/17; `outputs/routine-fields-glass-final.log`. Includes normal/reduced
  motion, literal saved fields after rename, no read writes, mobile history/
  reload/Undo, optional fields, full-page touch switching, first-line alignment,
  cross clearing, frame floors and long content without inner scrolling.
- Final recheck after thread diffusion, open Task fixture and legacy alignment:
  `node --test --test-reporter=tap --test-name-pattern="Record matches Habits|Routine reduced transparency|Record keeps text-only|Habit dated history" tests/writing.browser.mjs`
  passed 6/6; `outputs/routine-fields-glass-visual-final.log`. Both Habit and Task
  glyphs align to heading edges; copy is 20px inward with 8px glyph gap; creation
  edges match actual remove/tick targets. CDP reduced-transparency preference
  removes thread/blur. Hit-testing both ends of the remove target confirms an
  effective 44px target without text overlap. Record Undo controls are visible
  and hittable; snapshot fields remain unchanged through browsing. Text-only
  legacy records keep raw wording, first-line Undo and a saved-wording action
  label without borrowing current fields; Undo leaves their past evidence intact.
- `node --test --test-name-pattern="one-click archive|Habit history|legacy Habit|new completion|saved empty|Record fields|unnamed|resuming|completed Habit setup|chapter-shaped|two habits|legacy text-only|editing action|habit typing|published and compiled|one gap|normalising|committing|habit is still|app typography|app layout" tests/habit-identity.test.mjs tests/habit-spacing.test.mjs tests/app-design-system.test.mjs`
  passed 23/23; `outputs/routine-fields-glass-model-verified.log`. Includes raw
  snapshot parts, detached projection, text-only/empty legacy cases, stale merge,
  immutable wording, existing typing/draft behavior and design-rule checks.
- `node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx app/os/circle-os-model.js tests/habit-identity.test.mjs tests/writing.browser.mjs`
  passed; `outputs/routine-fields-glass-lint.log`. Final
  `node node_modules/next/dist/bin/next build` passes compile/TypeScript/prerender;
  `outputs/routine-fields-glass-build-final.log`. Whitespace check passes.

**Measurements/visuals.** At 360/390x844, Note/Thoughts/Habit/Protocol remain
346/346/666/666px with 48/48/24/48px gaps. Record remains 24px below Header; glass
surface height is 664px inside the 666px frame, ending 1px before its border.
All Undo targets measure 44x44; the name shares its first-line anchor with Undo,
and the secondary cue follows beneath it. Text-only fallback uses that anchor too.
Long Habit/Protocol frames reach 891.5625/891.90625px with no inner scroller.
Inspected fresh copies of final screenshots:
`outputs/routine-layout-glass-final-390.png`,
`outputs/routine-record-fields-final-390.png`, plus 360px Record and controls.

**Attempts/limits.** First browser pass 12/14: two history assertions still
expected sentence text or assumed timestamp-tied row order. Replaced them with
field assertions located by the saved action; affected recheck 4/4 passed.
Moved artwork outside the actual glass frame so it can sit under the surface;
final 17-case pass followed. Added diffusion after visual review and rechecked
3/3 initially, then 6/6 including the final legacy fallback alignment and label.
A broad model attempt was 23/24; the already-recorded source-string arrival
assertion still expects a removed motion branch. It remains unchanged; the
positive focused selection passes. Vite ResizeObserver notifications continue;
their cause is not certified by this task. Other engines, physical-device feel,
real sync/auth and earlier rapid-addition/no-snap/missing-motion reports remain
open. No further optimization was justified. Local preview rebuilt/restarted
on 3012; `Invoke-WebRequest http://localhost:3012/os -UseBasicParsing` returned
HTTP 200 after the final restart. Developer reload and lived review are next.

## App-wide type, spacing and Record (2026-11-09)

**Approval and scope.** Developer explicitly approved matching Record to Habits,
reducing x spacing, and migrating all functional app surfaces to shared four-size/
two-weight type and a four-pixel spacing grid. Changes: app-scoped roles/legacy
aliases and component declarations in `app/os/os-app.css`; only the Circle OS
section of `app/globals.css`; spacing primitives in `app/tokens.css`; shared
tokens in the dev sync-check control; browser tests and a new design-rule guard.
Existing unrelated changes remain. No model, data, motion engine or transport
changed in this pass. No staging, commit or deployment.

**Implemented.** Geist, sizes 12/16/18/28px, weights 400/700. Removed fluid/raw app
font sizes and intermediate weights; retained role aliases so existing components
share the scale. Placeholders inherit field metrics. Layout declarations use
shared `--space-*` tokens, including 24px Main/Sub/Footer and 16px App gaps.
Typography leading/tracking and derived centering remain separate from layout
spacing. Record headings/wording now use full Bone, 28px/700 and 18px/700, 8px
lists and the same 24px forehead as Habits. Old dimming/dividers/padding removed.
The x is aligned to the text-side edge of its 44px target, giving an actual 8px
glyph-to-copy gap. Record keeps Undo/read-only history and two-column rows.

**Verification.** Used installed Node v24.22.1 on PATH, the existing isolated
component/store browser harness, synthetic accounts, Bangkok time, blocked
external traffic, and `PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright`.

- Final command: `node --test --test-reporter=tap --test-name-pattern="Record matches Habits|Routine field hierarchy|shared App Box geometry|Page spacing across|read and write typography|Chapter .*typography|Vision and Week read|reading-only Chapter|Habit dated history|real Habit and Protocol|Routine shares Task|Note header alignment|Protocol term inputs|Note, History and Trash stay bounded|Habit identity dissolves|Routine redesign|Quotes Admin|real Reflect reading reply" tests/writing.browser.mjs`
  passed 34/34; `outputs/app-type-spacing-verified.log`. Covers 360/390px and
  360x667 bounded writing, plus 1280px Protocol fields. Every checked screen is
  audited for computed family, size, weight and placeholder metrics. Existing
  editing/reload, Undo/history, Chapter runtime/Workshop, Vision/Week, Admin and
  Reflect paths passed, as did completion dissolve and Routine/Protocol flows.
- After the final two Log/Week list indents moved from 1em to shared 16px,
  `node --test --test-reporter=tap --test-name-pattern="Log history|Week history|Record matches Habits" tests/writing.browser.mjs`
  passed 10/10; `outputs/app-type-spacing-history.log`. Includes account isolation,
  offline/reload, resize, long and incomplete history with unchanged evidence.
- `node --test tests/app-design-system.test.mjs` passed 2/2;
  `outputs/app-type-spacing-rules.log`. Guards app/base declarations against raw
  type/intermediate weights, serif app text, off-grid/raw layout spacing.
- `node node_modules/eslint/bin/eslint.js app/os/sync-check/sync-check-client.tsx tests/writing.browser.mjs tests/app-design-system.test.mjs`
  passed; `outputs/app-type-spacing-lint.log`. Final
  `node node_modules/next/dist/bin/next build` passed compile, TypeScript and
  prerender; `outputs/app-type-spacing-build-final.log`. `git diff --check` passed.

**Measurements.** At 360/390x844, Note/Thoughts/Habit/Protocol retain heights
346/346/666/666px, forehead gaps 48/48/24/48px and no inner overflow. Record's
heading matches Habits' computed size/weight/leading/color and its 24px anchor;
clear glyph spacing is 8px, targets at least 44px. Long Habit/Protocol rows grow
to 891.5625/891.90625px without nested scrolling. Checked Page body/footer gaps
are 24px. Inspected final Routine 390px, Record 360/390px and Note 390px images.
Confirmed the public/brand prefix of globals.css is byte-identical to startup.

**Attempts and limits.** Sandbox localhost access was denied; reran outside the
sandbox. First affected browser pass 27/27 passed; the added computed audit then
found inherited 550-weight time labels in the older global app section. Migrated
that section; audit recheck 4/4 passed. The rule guard caught a faulty serif
matcher (it matched sans-serif), then the two 1em list indents; both were corrected.
The earlier expanded pass was 34/34 too (`outputs/app-type-spacing-final.log`).
Vite emitted ResizeObserver loop notifications during navigation; selected cases
had no uncaught page errors, but the notifications' cause is not certified here.
No animation issue, general performance issue, real sync/auth or physical-device
acceptance is declared resolved. The prior source-string animation assertion,
rapid-addition/no-snap failure and other earlier gaps remain open. No extra
optimization was justified. Rebuilt local preview restarted on port 3012.

## Routine type hierarchy and clearing (2026-11-09)

**Scope.** Developer explicitly approved the reviewed Routine-only 28/18/16/12px
scale, 400/700 weights, inherited placeholder metrics, left Orange x controls
inside 44px targets, necessary model helpers, tests and owning records. Existing
shell/CSS changes were preserved. Archive helpers keep original wording and
completion evidence, write updatedAt and queue the existing revision/outbox.
Completed Tasks keep completed status/Record while their visible exit is ended.
Record retains two columns; editable rows have clear/copy/completion columns.

**Checks.** Installed Node v24.22.1 on PATH and PLAYWRIGHT_BROWSERS_PATH set to
`C:/Users/wickie''/AppData/Local/ms-playwright`, using the existing synthetic
account/component harness, Bangkok time and blocked external requests.

- Initial broader browser command, `node --test --test-reporter=tap
  --test-name-pattern="Routine field hierarchy|Routine shares Task|shared App Box geometry|real Habit and Protocol|Habit identity dissolves|Routine redesign|new Habit accepts|Habit dated history"
  tests/writing.browser.mjs`: 13/13; `outputs/routine-type-clear-browser.log`.
- Final affected command after protecting completed Tasks and restricting row
  layout, `node --test --test-reporter=tap
  --test-name-pattern="Routine field hierarchy|Habit dated history|shared App Box geometry|Routine shares Task|real Habit and Protocol"
  tests/writing.browser.mjs`: 8/8; `outputs/routine-type-clear-final.log`.
  Covers 360/390px field/placeholder computed size, weight and color; clear target
  size/color/position; Habit/Task clear and reload; past wording; draft clearing;
  completed-Task Record preservation; today's Undo; alignment and row gaps.
- Focused model command, `node --test
  --test-name-pattern="one-click archive|Habit history|legacy Habit|new completion|saved empty|unnamed|resuming|habit typing|chapter-shaped|two habits|legacy text-only|editing action|published and compiled|completed Habit setup"
  tests/habit-identity.test.mjs`: 16/16; `outputs/routine-type-clear-model.log`.
  New archive check verifies unchanged wording/completion evidence, reload,
  stale merge, idempotence and completed-Task preservation.
- Targeted ESLint for model/shell/two changed tests passes;
  `outputs/routine-type-clear-lint.log`. Final `node node_modules/next/dist/bin/next build`
  passes compile, TypeScript and prerender; `outputs/routine-type-clear-build.log`.
  `git diff --check` passes. Synthetic `outputs/routine-design-390.png` inspected.

**Measurements and limits.** At 360/390x844, Note/Thoughts/Habit/Protocol heights
are 346/346/666/666px; forehead gaps 48/48/24/48px. Real Habit/Protocol rows grow
to 891.5625/900.65625px without nested scrolling. Existing motion timings and
engines were not changed; no measured optimization was warranted.

Sandbox localhost denial and CSS-worker startup failure required reruns outside
the sandbox. Early completed-Task test attempts used an unnamed draft that
collapsed on blur, the wrong completion label, and then failed to wait for the
shared completion lifecycle; final setup names the draft and waits for Undo.
Full habit-identity.test.mjs was 17/18: its older source-string arrival assertion
expects a removed branch in the already-modified motion code. That unrelated
baseline assertion remains unchanged. Physical phones, wider engines, real sync
and the previously recorded rapid-addition/no-snap issue remain unverified/open.
Computer skill previewed the owner's Routine read-only before edits; later
window captures returned the wrong foreground surface, so final visual QA used
the isolated component screenshot. No owner records were modified for testing.

## Compact Routine UI (2026-11-09)

Developer approved only two UI corrections before further motion diagnosis:
remove Record's right-hand label, and reduce Habit/Task list gaps from 24px to
8px. Existing font metrics, 44px targets, controls, data and motion engines/
timings are unchanged. Updated the existing shell/CSS and focused assertions.

Final UI-only browser command (installed Node/cache paths below):
`node --test --test-reporter=tap --test-name-pattern="Habit dated history|Routine shares Task" tests/writing.browser.mjs`
passes 3/3, log `outputs/routine-compact-ui.log`. It verifies both 8px list gaps,
unchanged 18px/540 content, first-line alignment/44px controls, and a Back-only
Record header at 360/390px while preserving today Undo and dated snapshots.
Targeted shell/test ESLint passes. Production Next build/types passes, log
`outputs/routine-compact-build.log`. Whitespace passes. Browser/build used
isolated synthetic data and outside-sandbox local worker/socket access.

A broader five-case run (`outputs/routine-compact-browser.log`) passed 4/5;
its normal-motion rapid-addition test failed the final-height/no-snap assertion
at the former test line 308. Do not call motion fixed or dismiss that failure:
retain it as the starting evidence for the separately deferred animation audit.
No animation implementation was changed to satisfy this bounded UI task.
Preview rebuilt/restarted on port 3012. Developer should reload for current
client code. Physical-device acceptance and the reported missing effects remain
open. Nothing staged, committed or deployed.

## Unified Routine audit, typography and Record (2026-11-09)

Developer approved consolidated Routine styles/timing, Task-matched Habit
typography, ordinary-checkoff feedback and a merged Record page. Changed the
existing shell, CSS, App-back/session controllers and focused browser tests.
Removed the superseded separate Record rendering branch and redundant earlier
Routine bubble appearance/checked-state overrides; shared legacy styles remain.
No store, model, migration or personal records changed.

Served production CSS from port 3012 was exercised with real components and
synthetic accounts in an isolated mobile browser. Both headings measure
28px/700/33.6px; Habit, Task and identity content measure 18px/540/23.4px.
The dedicated alignment check measures first-line centers against the 44px
completion target. Ordinary labels retain their element/anchor and pulse from
opacity 1 through 0.65 near 701ms to 1 near 1401ms. Identity incoming/outgoing
opacity measures 0.226/0.774 near 312ms and 0.512/0.488 near 713ms, using the
1400ms dissolve. The served header reads Back / Record. Reported identity-fade
absence in the developer's actual tab remains unreproduced, not declared fixed.

The audit found App-back resize still used 440ms and released on its shorter
schedule. It now reads Routine's local 1800ms duration, preserving other apps'
defaults. A dedicated normal-motion check found the session growth controller
competing with App-back. It now yields while App-back owns the held frame.
After correction, actual Record height starts at 664px, passes 1147.55px while
the 1800ms transition is running, and finishes at 1585.52px without snapping
back. Reduced motion stays direct. The 3px inset fill remains unchanged.

Record now contains today's Undo rows followed by read-only past dates newest
first. Tests retain original snapshots despite definition edits/archiving,
verify Undo affects today only, and check Back, reload, empty/long records and
no inner scrolling at 360/390px. Legacy side identifiers are retained.

Verification used installed Node/cache paths below, Bangkok time, synthetic
accounts and blocked external traffic. Main selected run in
`outputs/routine-unified-final.log`: 20/22 passed; two tests still clicked the
old Record-labelled return control. Updated to Back. A separate normal-motion
test exposed the real controller conflict described above. Final affected
recheck in `outputs/routine-unified-recheck.log`: 10/10 pass; dedicated Record
resize recheck in `outputs/routine-record-motion.log`: 1/1 passes. An earlier
control polling timeout passed its isolated 3/3 rerun and the main final run.
A temporary new-test syntax error was corrected before the final checks.

Commands: `node --test --test-reporter=tap --test-name-pattern=... tests/writing.browser.mjs`
(patterns cover identity, typography/pulse/alignment, controls, additions,
small growth/shrink/typing, completion variants, Routine/Protocol flows,
merged records, drafts, empty records and geometry); final affected pattern:
`Routine redesign|Routine Record uses|Routine small growth|Routine shares Task|Habit dated history|empty Habit History`.
`node node_modules/eslint/bin/eslint.js app/os/app-back.ts app/os/app-session.tsx app/os/circle-os-shell.tsx tests/writing.browser.mjs`
passes. Final production Next build/types passes, log
`outputs/routine-unified-build.log`. Whitespace passes. Browser/build required
outside-sandbox local socket/worker access. No external AI or owner data used.

Resting App Boxes remain 346/346/666/666px and forehead gaps 48/48/24/48px at
360/390x844. Physical devices, other engines and hosted sync/auth are not newly
certified. Rebuilt local preview runs on 3012. Developer should reload the tab
to load the rebuilt client code before lived review. No deployment or commit.

## Anchored Bone text and matched slow height motion (2026-11-09)

**Approval/baseline.** Developer approved the recommendation after rejecting
the blur/Orange-text trial. A read-only isolated browser audit reproduced the
legacy 4px parent offset and extra re-centering (one label moved 11.5px despite
unchanged 24px type), a nearly invisible middle of the blur exchange, a 15px
instant frame expansion, and a row hitting its visible floor in about 500ms
despite a nominal 1200ms transition. Earlier child-transform assertions missed
the parent offset. These findings supersede those earlier completeness claims.

**Implementation.** Checked words stay Bone. Name-only/name-cue habits retain
their original textareas, with no text swap or strikethrough. Only a supplied
identity dissolves in: simultaneous 1400ms linear opacity crossfade, no blur
or travel. The whole copy block is anchored to the first line and checkbox,
overriding the old checkbox-state offset and removing vertical re-centering.
The row holds its height through the dissolve, then settles spare space over
1800ms. Measurement includes its actual 44px row floor. Restored/edit arrivals
are direct; undo removes the hold. Orange inset fill now takes 1400ms.

The existing frame engine gives local structural growth and reduction the
same 1800ms timeline, including small deltas. Actual captured input/focus
identifies typing instead of guessing from a 40px threshold. Typing follows
directly; an already settling copy supplies the page geometry without another
frame animation competing with it. Other App Box defaults remain unchanged.

**Measured behavior.** At 390px, the identity's x/y relative to its row stays
0/7.59375px through every sampled frame, matching the outgoing text. Font
size/weight/line-height/letter-spacing match throughout; filter stays none.
At 717ms incoming/outgoing opacity is 0.512/0.488. At 1350ms it is
0.964/0.036 and row height is still 69.59px. After the dissolve, row height
is 65.61px near 1817ms, 47.69px near 2501ms, 44.02px near 3117ms and 44px
at rest. It remains visibly in motion near the end of the full settle period.
Both faces remain Bone. No empty-opacity interval or parent movement.

The new floor-crossing test measures actual expansion from 692px to 709.56px
and reduction back to 692px: both 1800ms, real intermediate heights, anchored
headings and final endpoints. It deliberately exercises deltas below 40px.
Reduced motion creates no height animations. A real multiline fill creates no
decorative height animation and frame/page heights match immediately. Existing
normal/reduced tests cover rapid additions, cancellation, stable 44px targets,
the 3px glass inset, name/cue variants, editing, early undo, reload, keyboard
creation, history and existing touch switching.

**Checks.** Installed Node v24.22.1 and cache paths remain recorded below.
Synthetic accounts, Bangkok time, blocked external traffic:

```text
node --test --test-reporter=tap --test-name-pattern="Habit identity dissolves|Routine controls press|Routine additions stagger|Routine small growth|Habit completion hides|Routine redesign|shared App Box geometry|new Habit accepts|Habit dated history|real Habit and Protocol|Routine full-page" tests/writing.browser.mjs
node node_modules/eslint/bin/eslint.js app/os/app-session.tsx app/os/circle-os-shell.tsx tests/writing.browser.mjs
node node_modules/next/dist/bin/next build
git diff --check
```

Final browser regression **19/19 passes**, targeted lint passes, production
Next build/types/static generation passes, whitespace passes. Logs:
`outputs/routine-stable-focused.log`, `outputs/routine-stable-regression.log`,
`outputs/routine-stable-build.log`. Browser/build ran outside the sandbox for
local socket/worker access, with installed Node on PATH. Inspected actual
`outputs/habit-completion-refined-390.png`; Bone text, inset glass and anchored
first-line alignment are visible. No owner records or external AI used.

**Invariants/limits.** At 360/390x844, resting frames stay 346/346/666/666px
and forehead gaps 48/48/24/48px. Real Habit rows grow to 1085.94px after the
first-line alignment change; Protocol remains 900.66px, without inner scroll.
No model/store, migration, chapter or shared page-travel change. No measured
performance issue called for more optimization. Physical-device feel, other
engines and hosted sync/auth remain unverified. Rebuilt local preview on 3012
serves /os. Next: developer lived review, rather than treating pixel checks as
proof of preference. Nothing staged, committed or deployed.

## Routine blur handover and inset fill (2026-11-09)

**Approval/scope.** Developer explicitly approved the full reviewed pass:
300ms outgoing blur/fade, incoming Orange words starting at 220ms over 1000ms,
no upward travel, no habit strikethrough, retained name/cue when identity is
absent, 900ms inset fill, 1200ms gentler growth and 24px rows without dividers.
Existing shell/CSS and shared growth easing hook changed, plus tests and owning
design/session records. No model, store, dependency or publication change.

**Actual frames.** Browser sampling confirms outgoing opacity 0.500/blur 3px
around 157ms; incoming opacity 0.002/blur 5.99px with outgoing 0.056 around
257ms; incoming 0.163/blur 5.02px around 505ms; incoming 0.787/blur 1.28px
around 905ms; final Orange at opacity 1/blur 0 around 1256ms. Both faces have
nonzero opacity in the overlap. Vertical offset stays zero throughout.
The Orange disc's scale progresses through 0.056 near 157ms, 0.160 near 257ms,
0.595 near 505ms and 1 near 905ms. Its final 22px diameter inside the 28px
glass bubble gives a measured 3px inset. Rim color remains distinct from fill;
the hit area remains 44px. Actual new-row gaps measure 24px, borders 0px.

**Behavioral coverage.** Name-only and name/cue habits show their original
words on the completed Orange face, retain a quieter Bone cue, omit empty
placeholders and have no strikethrough. Their completed face opens the original
action editor. Identity-backed habits open their identity field. Edit return
and reload restore completed faces directly without replay. Early undo removes
the in-progress reveal. Normal/reduced-motion tests also cover cancellation,
Orange fill, rapid additions, anchored growth, keyboard creation, persistence,
history, existing touch switching and Protocol journeys. Inspected actual
`outputs/habit-completion-refined-390.png` for inset glass and Orange hierarchy.

**Checks.** Using installed Node v24.22.1/cache paths recorded below, synthetic
accounts, Bangkok time and blocked external traffic:

```text
node --test --test-reporter=tap --test-name-pattern="Habit identity blurs|Routine controls press|Routine additions stagger|Habit completion hides|Routine redesign|shared App Box geometry|new Habit accepts|Habit dated history|real Habit and Protocol|Routine full-page" tests/writing.browser.mjs
node node_modules/eslint/bin/eslint.js app/os/app-session.tsx app/os/circle-os-shell.tsx tests/writing.browser.mjs
node node_modules/next/dist/bin/next build
git diff --check
```

Final regression **17/17 passes**, targeted lint passes, production Next build
including types/static generation passes, whitespace passes. Logs:
`outputs/routine-blur-regression.log`, `outputs/routine-blur-build.log`.
Initial focused run verified blur/fill but its new no-strike assertion matched
two textareas; corrected the test to address the action field, then reran the
full selected suite. Browser/build used outside-sandbox local socket/worker
access and the installed Node on PATH. No personal records used.

**Geometry and limits.** At 360/390x844, Note/Thoughts remain 346px with 48px
gaps; Routine/Protocol remain 666px with 24/48px gaps. Eight real Habit rows
now grow to 1025.19px after divider/padding removal; Protocol remains 900.66px.
Neither has inner scrolling. Other shared growth keeps its prior defaults.
No measured performance issue justified further optimization. Physical-device
feel, other engines and hosted sync/auth remain unverified. Rebuilt local
preview on 3012 serves /os; developer visual review remains. Nothing deployed.

## Slower, staggered Routine motion (2026-11-09)

**Approval/scope.** Developer approved slowing Routine, then approved immediate
control feedback with an 80ms identity lead and 100ms new-row lead. Changed
the existing shared growth engine, shell row classes, CSS, focused browser
checks and owning design/session records. Domain actions, storage and page
travel are unchanged. Earlier timing entries below are historical.

**Implemented.** Identity uses 750ms/8px after 80ms; frame/copy growth uses
700ms; press/release use 150/400ms; fill uses 350ms. New Habit/Task rows fade
over 500ms after 100ms. The shared engine reads a local Routine timing token,
leaving other tools' default growth at 260ms. Reduced motion bypasses this
JavaScript height animation and shows row/text states directly. Creation
classes are local UI state and do not replay on reload.

**Actual growth evidence/fixes.** A real New habit followed rapidly by Add task
exercises interruption. First growth starts at 967.19px toward 1079.19px; the
next begins at the visible 1039.67px edge. Subsequent field-size changes
retarget from the current edge and settle around 1104.19px, within 0.5px of
the final measured target. Samples contain intermediate heights and a constant
heading anchor. Initial checks found two real issues: focus scrolled the
overflow-hidden frame (briefly shifting the heading 28px), and small final
field-size adjustments could leave a snap when growth finished. Routine now
uses overflow:clip and active growth tracks small final changes; ordinary
typing outside expansion still follows directly. Retested after both fixes.

**Checks.** Installed Node v24.22.1 and Playwright cache paths remain as
recorded below. Synthetic accounts, Bangkok time, blocked external traffic:

```text
node --test --test-reporter=tap --test-name-pattern="Habit identity follows|Routine controls press|Routine additions stagger|Habit completion hides|Routine redesign|shared App Box geometry|new Habit accepts|Habit dated history|real Habit and Protocol|Routine full-page" tests/writing.browser.mjs
node --test --test-reporter=tap --test-name-pattern="Habit completion hides.*360px" tests/writing.browser.mjs
node node_modules/eslint/bin/eslint.js app/os/app-session.tsx app/os/circle-os-shell.tsx tests/writing.browser.mjs
node node_modules/next/dist/bin/next build
git diff --check
```

Main regression: 16/17 passed; the remaining reduced-motion assertion expected
a zero-translation matrix instead of the equivalent transform:none. Changed
it to measure actual zero travel, then the affected completion case passed
1/1. All 17 selected cases pass across the final main run and recheck. Final
lint, production Next build/types and whitespace pass. Browser/build ran
outside the sandbox for local socket/worker access, with installed Node on
PATH. Logs: `outputs/routine-slow-motion-regression.log`,
`outputs/routine-slow-motion-reduced-recheck.log`,
`outputs/routine-slow-motion-build.log`. Earlier focused/recheck logs retain
the initial attempts. Inspected `outputs/routine-design-390.png`.

**Geometry/limits.** At 360/390x844, Note/Thoughts stay 346px with 48px gaps;
Routine/Protocol stay 666px with 24/48px gaps. Long rows grow to
1056.19/900.66px without nested scrolling. Tests exercise normal/reduced motion,
real intermediate opacity/travel/growth, lead times, cancellation, rapid
additions, editing, undo, persistence/reload and existing touch switching.
No measured performance issue justifies further optimization. Local rebuilt
preview on 3012 returns HTTP 200 for /os. Nothing deployed. Physical-device
feel and other browser engines remain unverified; developer review is next.

## Routine motion trial (2026-11-09)

**Scope and baseline.** Developer approved the 450ms/8px identity reveal,
soft glass creation-button press and completion-bubble compression. Existing
CSS and the focused browser harness changed; no shell, lifecycle, model or
store change was necessary. Baseline isolated Chromium reproduced 300ms/4px
motion. The developer's completely unseen reveal was not reproduced on their
device; reduced-motion preferences intentionally suppress it.

**Behavioral checks.** The sampled reveal starts at opacity 0/rise 8px, has
opacity 0.218/rise 6.25px near 107ms, 0.465/4.28px near 157ms,
0.907/0.74px near 307ms and reaches opacity 1/rise 0 near 457ms.
The CSS transition is 450ms and begins immediately. An early attempt's strict
300–400ms sampling window failed under load; the assertion now checks actual
intermediate opacity/travel and the computed duration, without requiring a
frame in that narrow window. Actual frame sampling remains in place.

Normal/reduced-motion control tests verify press, cancelled press without
committing, release, Orange fill, undo, fixed 44px targets, stable App Box height
while held and keyboard creation. Existing completion cases verify optional
fields, identity editing, reload without replay and early undo. Actual completed
Routine screenshot `outputs/habit-completion-refined-360.png` was inspected.

**Commands/results.** Used the installed Node v24.22.1 and browser cache paths
recorded below. Browser checks run outside the sandbox with synthetic accounts,
Bangkok time and external traffic blocked:

```text
node --test --test-reporter=tap --test-name-pattern="Habit identity starts|Routine controls press|Habit completion hides|Routine redesign|shared App Box geometry|new Habit accepts|Habit dated history|real Habit and Protocol|Routine full-page" tests/writing.browser.mjs
node --test --test-reporter=tap --test-name-pattern="Habit completion hides.*390px" tests/writing.browser.mjs
node node_modules/eslint/bin/eslint.js tests/writing.browser.mjs
git diff --check
```

Main run: 14/15 passed; the remaining assertion expected the old 0.3s duration.
Updated to 0.45s and its isolated recheck passed 1/1. All 15 selected cases
therefore pass across the main run and corrected recheck. Logs:
`outputs/routine-motion-trial-browser.log`, `outputs/routine-motion-trial-recheck.log`.
Targeted lint and whitespace pass. Initial shell Node shim was unavailable;
direct installed Node was used. Browser access to the local server required
leaving the sandbox. Production Next build (including types/static generation)
passes: `node node_modules/next/dist/bin/next build`, log
`outputs/routine-motion-trial-build.log`. Its process PATH was prefixed with
the installed Node directory. Two sandbox attempts failed to launch/connect
the CSS worker; the final build outside the sandbox passed. Local rebuilt Next
preview started on port 3012, leaving the prior preview process alone.

**Geometry/limits.** At 360/390x844, Note/Thoughts remain 346px with 48px gaps;
Routine/Protocol remain 666px with 24/48px gaps. Real row stacks grow to
1056.19/900.66px without inner scrolling. No measured performance issue calls
for optimization. Physical-device feel, non-Chromium engines and the cause of
the developer's missing animation remain unverified. Hosted sync/auth are not
certified by synthetic fixtures. Developer visual review is the next action.

## Immediate habit reveal and natural thread flow (2026-11-09)

**Scope.** Developer approved removing the completion pause/settling gate and
allowing smooth decorative threads behind buttons, keeping 7px border fades.
Existing shell/CSS only; no data model or store changes.

**Behavioral evidence.** The new browser test samples every animation frame
after the row becomes completed. The final run starts at opacity 0/rise 4px,
shows opacity 0.048/rise 3.81px around 43ms, opacity 0.464/rise 2.14px around
109ms, and opacity 1/rise approximately 0px around 310ms. This verifies actual
intermediate motion rather than only a final state. No second tap or dwell.
Undo restores action. Existing completed arrivals do not replay.

**Checks.** Direct installed Node v24.22.1 ran:

```text
node --test --test-reporter=tap --test-name-pattern="Habit identity starts|Habit completion hides|Routine redesign|shared App Box geometry|new Habit accepts|Habit dated history|real Habit and Protocol|Routine full-page" tests/writing.browser.mjs
node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx tests/writing.browser.mjs
node node_modules/next/dist/bin/next build
git diff --check
```

All 13 browser cases, lint, whitespace and build/types pass. Logs:
`outputs/habit-immediate-regression.log`, `outputs/habit-immediate-build.log`.
Browser fixtures cover 360/390px, normal/reduced motion, filled/empty optional
fields, undo, reload, editing, drafts/history and touch switching. At 844px
viewport height: Note/Thoughts 346px with 48px heading gap; Habit/Protocol
666px with 24/48px gaps. Long Habit/Protocol grow to 1056.19/915.58px without
inner scrolling. Synthetic screenshot `outputs/routine-design-390.png`
visually inspected for smooth natural thread placement; path no longer
steers around controls. Build preview restarted on 3011.

**Limits.** Developer visual review remains. Physical devices and non-Chromium
engines were not newly tested; isolated synthetic fixtures do not certify
hosted authentication/sync. No measured optimization was needed.

## Habit completion and flowing corner ribbon (2026-11-08)

**Approved scope.** Existing Routine shell/copy-swap, styles, tests and design
records. Developer approved a smooth intertwined corner bundle from their
reference, completed rows showing only supplied fields, and automatic identity
reveal after the existing pause (300ms fade/4px rise). No model/store change.

**Cause/fix.** Row-wide focus handling treated the completion button as an
editor. This exposed optional placeholders and blocked `showIdentity` until
focus left. Actual input focus now opens editing; control focus/completion
clears editing/new-row state. Existing inline editing and domain completion
actions remain. The copy-swap engine owns the same completion dwell/height
settling; its reveal uses 300ms opacity/4px travel and its nested settle/resize
timers are cleaned up on undo/edit/unmount. Already-completed arrivals remain
immediate. Reduced motion keeps the existing near-zero duration/no-rise rule.

**Verification.** With installed Node and Chromium cache paths recorded below:
`node --test --test-reporter=tap --test-name-pattern="Habit completion hides|Routine redesign|shared App Box geometry|new Habit accepts|Habit dated history|real Habit and Protocol" tests/writing.browser.mjs`
passed **11/11**, `outputs/habit-completion-verified.log`. New cases use 360px
reduced motion and 390px normal motion. Name-only, name/cue, name/identity and
all-field rows show no empty placeholders after completion. Identity reaches
full opacity without another interaction, settles to zero vertical offset,
opens its editor on deliberate tap, and supports undo. Early undo prevents a
later reveal; reload retains completion and shows existing identity immediately.
Existing cue/identity-first drafts, Habit history/Undo, Routine/Protocol flows
and geometry pass. No external calls or uncaught page errors in the fixtures.

Four resting frames remain Note/Thoughts 346px and opened tools 666px at
360/390x844; gaps remain 48/48/24/48px respectively. Eight real row/term stacks
settled at 1056.19px without inner scrolling. Production Next build including
types/static generation passed, `outputs/habit-completion-build.log`. Targeted
lint/whitespace checks passed. Inspected synthetic screenshots at
`outputs/habit-completion-refined-360.png` and `outputs/habit-completion-refined-390.png`.

**Attempts/artwork/limits.** Initial reduced-motion assertion expected literal
zero; the app's existing override reports 0.00001s, so the check now verifies
near-zero duration. Immediate second presses must wait for the shared button
engine's busy state; test guards now respect it. Fixed a fixture entry race
by waiting for the entry click when the tool is not yet open, and checked all
empty cue matches after reload. Final full selection passed. No button timing
or completion rule was changed to accommodate tests.

The thread fragment has twenty-four smoothly joined cubic curves forming a
small ribbon. Refined its path to the border gutters after visual inspection
found it crossing button faces on a long page. The 7px border fades and round
strokes remain. Physical phones, other engines, formal contrast and subjective
reference matching remain review limits; previous broader sync/beta gaps remain.
No further optimization was justified. Local preview port 3011 is refreshed;
no staging, commit or publishing. Next: developer review of completion/reveal
and the corner fragment.

## Stronger glass and border-only fades (2026-11-08)

Developer explicitly approved the reviewed stronger-glass/short-border-fade
adjustment. Changed only existing CSS and design/continuity records. Stronger
frame/button reflections and 16px backdrop blur preserve the Orange shadow and
center readability. Twelve existing deterministic curves now reach the frame
edges and use intersecting 7px bottom/right masks; their bodies no longer fade.
Rounded ends and reduced-transparency fallback remain.

Using the installed Node/cache paths below, command
`node --test --test-reporter=tap --test-name-pattern="Routine redesign|shared App Box geometry" tests/writing.browser.mjs`
passed **4/4**, `outputs/routine-edge-glass-browser.log`. Existing edits,
completion/undo, setup, offline sealing/reload and frame checks pass at phone
widths. Frame heights/gaps remain 346px/48px for Note/Thoughts, 666px/24px for
Routine and 666px/48px for Protocol at 360/390x844. Inspected the fresh synthetic
Routine screenshot for glass and border treatment. Production Next build,
including types/static generation, passed: `outputs/routine-edge-glass-build.log`.
Whitespace checks passed. No function, record, account or global geometry change.

This CSS-only pass justified no additional optimization. Physical-phone blur
performance, other engines, formal contrast and subjective material preference
remain review limits. Prior broader sync/beta/ResizeObserver gaps remain.
Local review is port 3011; no stage, commit, push or deployment. Next: developer
review of the stronger glass and short fades.

## Routine headings and glass finish (2026-11-08)

Approved the original 24px/28px proposal, then explicitly approved the added
material/threads scope through the follow-up question. Changed existing shell,
styles and browser checks; aligned Design, Page standard, decision log and the
shared page record. Domain actions/stores and user data are unchanged.

Using the installed Node/browser-cache paths recorded below, ran:
`node --test --test-reporter=tap --test-name-pattern="Routine full-page touch|Routine redesign|shared App Box geometry|real Habit and Protocol|Protocol wording|Protocol finished" tests/writing.browser.mjs`.
Passed **10/10**; `outputs/routine-glass-browser.log`. Checked 28px/700 semantic
section headings and the Routine-only 24px gap, existing controls/edits,
completion/undo, draft exit, offline sealing/reload, touch/hidden-writing pause,
dated wording and read-only phases. All four frame measurements at 360/390x844
remain 346px for Note/Thoughts and 666px for opened tools; Routine's gap is 24px
while the other three remain 48px. Long row/term stacks measured 1056.19px with
no inner scroller. Browser fixtures are isolated/synthetic with external calls
blocked. No owner data was accessed.

Visual review caught inherited uppercase/muted h2 styling after changing the
semantic elements. Explicitly retained sentence case, Bone and existing tight
tracking, then repeated the affected `Routine redesign|shared App Box geometry`
selection: **4/4**, `outputs/routine-glass-final.log`. Final production Next
build including types/static generation passed; `outputs/routine-glass-build.log`.
Targeted lint and whitespace checks passed. Inspected the updated synthetic
Routine screenshot. Twelve deterministic curves cross irregularly; each uses
its own fade-in/fade-out gradient and rounded ends. Glass reflections and a
10px backdrop blur remain scoped to the tool; reduced transparency removes
blur and artwork. No further performance optimization was justified.

Physical phones, other engines, formal composited-contrast conformance and
subjective material preference remain review limits. Prior standalone tsc,
other-surface ResizeObserver and sync/beta gaps remain. Local review is port
3011; nothing committed, staged or published. Next: review Routine's heading
hierarchy/material before the next approved polish slice.

## Routine and Protocol refinement (2026-11-08)

**Approved scope.** Existing shell/Protocol/styles/tests and design records;
borderless text entry as a standing app-wide rule, smaller controls, equal
padding/aligned headers, denser threads, faint Orange button shadow, removal of
Focus and temporary navigation, and simpler historical metadata. No record,
domain action, persistence, auth configuration or deployment change.

Used the installed Node executable and explicit Chromium cache described in the
implementation entry below. Final command:
`node --test --test-reporter=tap --test-name-pattern="Routine full-page touch|Routine redesign|Day One v3 Routine|Habit dated history|new Habit accepts|empty Habit History|Protocol wording|Protocol finished|Protocol term inputs|Protocol past phases|shared App Box geometry|real Habit and Protocol|Page spacing across Today" tests/writing.browser.mjs`
passed **25/25**. Log: `outputs/routine-refinement-browser.log`.
Production Next build including TypeScript/static generation passed;
`outputs/routine-refinement-build.log`. Targeted ESLint for the shell, Protocol
and browser test, and whitespace checks passed.

At 360x667 and 390x844, checked focused new-task fields have transparent
background, no border, outline or shadow; caret and editing still work. Checked
48px creation buttons with 18px labels, equal 24px Page padding, actual Header
text tops agreeing within 0.5px, 28px visible bubbles and 44px hit targets,
hidden temporary navigation and no Focus editor. History no longer contains
the days-kept paragraph; original period, term words/counts and prospective
records survive. Existing completion/undo, draft, reload/offline, touch and
historical-write protections pass. Inspected refreshed synthetic screenshots
at `outputs/routine-design-*.png` and `outputs/protocol-design-*.png`.

Four-frame measurements at 360/390x844: Note/Deep Thoughts remain 346px and
empty Routine/Protocol 666px; each gap remains 48px. Real row/term stacks settle
at 1077.78px without nested scrolling. Exact-pixel checks initially found a
legacy mobile 22px override despite the new padding tokens; replaced that
override with the shared tokens, then reran all 25 checks and the build.

Existing other-surface ResizeObserver notices remain in the broader spacing
audit, as previously recorded. Physical-phone keyboard, other browser engines,
formal composited contrast, and every auth/admin editor state are not newly
certified. The standing borderless rule applies in shared CSS; those additional
surfaces still need lived/browser review. Existing live-sync/beta gaps remain.
No further optimization was justified. Local review uses port 3011; no publish,
stage or commit. Next: developer review of Routine before action-motion polish
and the separately scoped bottom-navigation task.

## Routine and Protocol glass redesign (2026-11-08)

**Scope/setup.** Approved design slice in the existing shell, Protocol component,
styles and records; no domain model, store, account configuration or deployment
change. Reused ChapterPlayer, SwipeSession, PageLayout, App-back and the button
engine. Removed overall totals while retaining per-phase evidence. See
[the design record](archive/2026-11-11-doc-cleanup/PAGE_DESIGNS.md#first-implementation-slice---2026-11-08).

Used installed Node at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.
Browser runs set `PLAYWRIGHT_BROWSERS_PATH` to
`C:/Users/wickie''/AppData/Local/ms-playwright`. The existing isolated Vite/
Chromium harness uses real components/CSS/stores, synthetic accounts, Bangkok
time and blocked external traffic. No owner records were opened.

**Checks.**

- Baseline: 50/50 tests in the five model files below. Final command:
  `node --test --test-reporter=dot tests/habit-identity.test.mjs tests/habit-spacing.test.mjs tests/protocol-home.test.mjs tests/protocol-wording.test.mjs tests/phases.test.mjs`
  passed 49/49. One obsolete empty-Sub-Body source assertion was removed because
  the new empty Routine exposes creation buttons. Removed totals-strip source
  assertions while retaining the legacy arithmetic test. Both presentation
  rules are now verified in the browser.
- Main browser command:
  `node --test --test-reporter=tap --test-name-pattern="Routine full-page touch|Routine redesign|Day One v3 Routine|Habit dated history|new Habit accepts|empty Habit History|Protocol wording|Protocol finished|Protocol term inputs|Protocol past phases|shared App Box geometry|real Habit and Protocol|Page spacing across Today" tests/writing.browser.mjs`.
  Its 24 established cases passed. The new touch case initially started the
  reverse swipe before the forward swipe committed. Corrected its selector to
  assert the current Page instead of a visible adjacent Page. Final
  `--test-name-pattern="Routine full-page touch"` run passed 1/1. All 25 cases
  therefore pass across the final main run and touch recheck. Logs:
  `outputs/routine-design-verification.log`, `outputs/routine-design-touch.log`.
- Installed Node running `node_modules/next/dist/bin/next build` passed,
  including TypeScript/static generation. Prepended its installed directory to
  PATH for child processes. Log: `outputs/routine-design-build.log`.
- Targeted ESLint on shell, Protocol and the changed tests passed. Standalone
  `tsc --noEmit` still reports the existing `db/index.ts` resolution of
  `cloudflare:workers`; the supported Next type check passes. No broad suite,
  full lint or Vinext build is claimed.

**Behavior.** 360x667 and 390x844 verified Habit/Task creation/edit/undo, cue and
identity-first drafts, Record and dated history, leave/return/reload, discarded
Protocol drafts without past records, all five durations, Begin validation,
term checks and conditional sealing, offline seal persistence, no reseal after
reload, prospective wording and original dated history, read-only finished
phases, and confirmed archival. Long term inputs also passed at 1280px. Twelve
past phases retain their records while growing with the document. Inspected
`outputs/routine-design-*.png`, `outputs/protocol-design-*.png` and
`outputs/phases-design-*.png`; data is synthetic.

The real-touch check at 390x844 verifies both swipe directions, unchanged hidden
writing after a 31-second idle advance, and Record > Focus saving through the
existing store. Browser Back leaves the tool. Selected fixtures made no external
backend/model calls and had no uncaught page errors.

**Measurements.** At 360x844 and 390x844: Note/Deep Thoughts frames remain 346px;
empty Routine/Protocol are 666px. All four have 48px header-to-content gaps.
Measured and removed an extra 25px before Routine's first section. Eight Habit
rows/eight Protocol terms each settled at 1146.56px without inner scrolling.
Twelve past phases measured 2939.19px with no inner/horizontal scroll. Compact
writing tokens are unchanged; full-page tools have their own scoped floor.

**Attempts/limits.** Used the installed executable after the default Node
launcher failed, and an explicit browser cache after redirected lookup failed.
Restricted loopback/compiler attempts failed; approved local runs completed.
Corrected a small completion hit target and inherited Protocol tick/block
styling, then rechecked. Keeping hidden mounted editors measurable resolved
the new hidden-editor resize loop. The cross-app spacing audit still logs the
previously recorded ResizeObserver notifications on other surfaces; global
absence is not certified. No physical-phone keyboard, other browser, formal
composited-contrast conformance, live sync or beta/release certification is
claimed. No further measured optimization was justified. Next: developer review
of the local pages. Nothing staged, committed, pushed or deployed.

## Durable hosted reload recovery (2026-11-06)

**Approval and setup.** Developer approved the proposed recovery scope before
edits: new `app/os/sync-check/durable-checks.ts`, the existing check client, new
`tests/writing-hosted-recovery.browser.mjs`, and the four evidence documents.
Started on `paing-branch`, HEAD `d841643`, with 20 modified tracked paths and
untracked `debug.log`; preserved all prior work. No stage, commit, push or deploy.
The migration files, product writing store and `.env.local` are unchanged;
`NEXT_PUBLIC_CIRCLE_WRITING_SYNC=disabled` remains explicit.

The development-only page adds start/continue/reload controls below the existing
hosted checks. It stores one synthetic run in the separate account-scoped
`circle-os-writing-hosted-recovery-v1` IndexedDB database via `scopedTransaction`.
Three stored device bundles reuse writing/queue/conflict models and the actual
coordinator/transport. No product writing database is opened. The entry namespace
is `recovery_<24 hex characters>`; checkpoint validation restricts stored upload,
choice, writing, draft and pending-change targets to that entry. Each completed
phase stores `performance.timeOrigin`; continuation requires a different page
time origin, so development hot reload does not count as a full reload. Internal
multi-request steps are journaled for retry; checkpoint and bundle writes commit
through account scope guards. Start makes no network request. Completed reload
inspection makes no request either. The normal sync runner remains disabled.

**Final local commands.** `node` means the installed executable at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.
Browser commands set `PLAYWRIGHT_BROWSERS_PATH` to
`C:/Users/wickie''/AppData/Local/ms-playwright`; builds prepend the Node directory
to `PATH`. Tests/build ran outside the sandbox after the recorded network failure.

```text
node --test tests/writing-hosted-recovery.browser.mjs
Final 4/4 passed; exit 0 (62.254 seconds while the final build ran concurrently).

node node_modules/eslint/bin/eslint.js app/os/sync-check/durable-checks.ts app/os/sync-check/sync-check-client.tsx tests/writing-hosted-recovery.browser.mjs
Final targeted lint passed; exit 0.

node node_modules/next/dist/bin/next build
Final production build, TypeScript and all 14 static pages passed; exit 0.
```

The isolated browser page renders the actual `SyncCheckClient` with a synthetic
Auth client and intercepts every Supabase RPC into the actual migrated PGlite SQL;
no request reaches hosted Supabase. Other external requests are blocked. Cases:

- At 360px and 390px, start while genuinely browser-offline; save to IndexedDB
  with zero RPCs. Same-document continuation is rejected. Reconnect, fully reload
  at all five checkpoints, recover exact uploads/choices, preserve newer edits,
  recover histories into a fresh durable device, and finish deletion. Complete
  records survive a further reload. A synthetic sentinel in the product-named
  writing database remains unchanged. Server assertions verify one terminal head
  at version 7, two scrubbed resolution rows and five receipts per run. All three
  test bundles and stored replay snapshots contain no synthetic writing afterward.
- Abort an actual HTTP response after SQL accepts an upload, before a checkpoint
  advances. Reload/retry preserves its request ID and server version. Repeat for
  a resolution and verify exactly one archived resolution before continuing.
- Switch accounts while an accepted upload reply is held. The old account cannot
  checkpoint after the scope changes; the new account sees no old run. Each
  account restores its own entry/request on return. A queued IndexedDB read is
  aborted on scope change. All final cases have no page errors.

**Hosted execution.** Used the existing development server at
`http://localhost:3000/os/sync-check` and the two existing confirmed hosted accounts
in normal/private Opera windows. Windows Computer Use performed the page actions;
credentials stayed in their existing sessions. One app/window listing timed out;
a fresh listing succeeded. No password, token or server secret was transferred.
The private-window entry was `recovery_0cec3a3f24e4484aa9d4fe6e`; the normal-window
entry was `recovery_30ecc1ed34f74c5c8ea12944`. Each account used its own entry.

For **each** account, observed the six stored PASS lines and full page reloads:

1. Synthetic writing and one pending upload committed locally without a request.
2. Reload retained that upload. Hosted acceptance was received, deliberately
   omitted from local acknowledgement, and `upload-reply-lost` was committed.
3. Reload retained the request. A newer local save survived exact receipt recovery
   without a duplicate. Competing device/cloud copies and a choice were persisted.
4. Reload retained the identical choice. The hosted resolution was accepted and
   its reply deliberately omitted locally; `choice-reply-lost` was persisted.
5. Reload retained the choice for exact retry. A newer local edit stayed pending
   as a conflict; original histories remained unchanged. A fresh durable fixture
   recovered histories. The cloud copy was chosen, then permanent deletion queued.
6. Reload retained the deletion. Hosted deletion completed; old upload/choice
   replays could not change the terminal head. All three stored test devices and
   replay request bodies were scrubbed. `complete` survived another full reload;
   Check saved completion returned without an error in both windows.

The hosted loss simulation deliberately drops acknowledgement **after** a real
HTTP result returns; the separate local cases above also abort the HTTP response.
Hosted offline page loading and physical-device restart were not tested.

A final **read-only** SQL audit on the approved project returned four true rows:
two terminal heads across two owners at server version 7, four resolution rows
with null request/result bodies, ten body-free receipts across those owners, and
no non-null conflict candidate for the two recovery IDs. Synthetic text is deleted;
Auth accounts, tombstones/receipts and body-free local completion metadata remain.
No schema/configuration or personal record changes were needed.

**Attempts and correction.** The sandboxed browser suite failed all four cases
at loopback navigation with `ERR_NETWORK_ACCESS_DENIED`; the approved outside-
sandbox run reached the fixture. Its first three deletion assertions then failed
because the new harness incorrectly required an already-accepted upload replay to
return `deleted`. Inspection of the unchanged SQL showed exact accepted uploads
return their immutable body-free receipts before the tombstone branch. Corrected
the harness to accept exact receipt replay only when the terminal head remains
identical; old resolution replay must still return `deleted`. This was a harness
expectation error, not evidence of resurrection or a product/SQL fix. The corrected
four-case run passed, then passed again after adding stored-target validation.
Final lint/build and both hosted runs use that final code. No measured performance
problem justified optimization. Repeat runs overlap; do not add their counts.

**Limits and next gate.** This proves the shared transaction/models/coordinator
with a **separate synthetic IndexedDB adapter** and actual hosted page reloads.
It does not certify the product writing-store adapter, physical phone, cold browser
restart, private-window closure, eviction recovery or offline page load. Account
switching/late response here is local fixture proof; the preceding hosted slice
retains its real reciprocal-account access evidence. Hosted unconfirmed/expired/
revoked valid sessions, true multi-connection lock contention, backup/restore and
maximum deleted-backup retention remain open. No geometry/type/gap or Circle-day
rule changed or needed new measurement; prior date/ResizeObserver and broader
beta gaps remain. Next: separately review the hosted-session test scope. Real sync
stays disabled; activation and deployment remain separate.

## Follow-up migration and hosted resolution checks (2026-11-06)

**Scope and setup.** Developer explicitly approved applying the reviewed follow-up,
extending `app/os/sync-check/` and `tests/writing-hosted-harness.test.mjs`, and
updating the writing contract, current task, handoff and this record. Branch
`paing-branch`, HEAD `d841643`; all 15 pre-existing modified tracked paths and
untracked `debug.log` preserved. No stage, commit, push or public deployment.
The original migration and `.env.local` are unchanged; the latter still has
`NEXT_PUBLIC_CIRCLE_WRITING_SYNC=disabled`.

**Hosted migration.** Used the existing authenticated Opera Supabase SQL Editor
for `gcqmblrkpfvjnewzdycj`. A read-only preflight returned false for the resolution
table, both RPCs and deletion trigger. Applied only
`supabase/migrations/202611060001_writing_resolution.sql`, SHA-256
`60b823dcc45f8ca5ff3623913272501e8dba6886178111600e4c410ec6e929e2`.
Supabase reported `Success. No rows returned`. Seven subsequent catalog checks
all returned true: all three function bodies match the file after CR normalization;
table RLS and select-only authenticated access; owner-select policy; authenticated-
only RPC grants/fixed definer search paths; deletion trigger; inaccessible scrub
helper; initially empty resolution archive. Application used SQL Editor; no CLI
migration-history registration was performed. Neither migration should be reapplied.

**Hosted account execution.** Served the local development harness at
`http://localhost:3000/os/sync-check` using the ignored existing Supabase settings
and two existing confirmed hosted accounts, normal and private Opera windows.
Credentials stayed in their existing sessions; no token/password/secret was
copied into the chat, fixtures, browser fields or repository. The server-only
service-role probe uses its existing environment secret and returns sanitized
status only. Synthetic bundles and simulated devices stay in memory, outside the
person's IndexedDB ledger. Cross-window witnesses contain IDs and versions only.

Both accounts completed their runs, with the second using the first account's
witness and the same synthetic IDs. Observed passes:

- Own writing/inventory and exact receipt retry/recovery; changed operation reuse
  rejected; accepted upload response loss recovers before a newer local save.
- Competing saved copies remain intact and pause that entry. A cloud edit after
  review makes the old choice return `changed` and requires a fresh review.
- Local choice retains both original histories. Its accepted response is deliberately
  lost; a cloned bundle simulates reload, then a newer edit is saved. Recovery
  retains the newer edit and pending conflict. Exact resolution retry returns the
  same result; changed reuse of that request ID is rejected.
- Cloud choice settles the reviewed copy. A fresh in-memory device recovers the
  retained original histories through the real hosted history RPC.
- Trash/restore and permanent deletion work; stale uploads and old resolution
  requests return the deleted result, never restore text. Deleted archives disappear
  from owner history; the competing local fixture is scrubbed.
- Anonymous and invalid-JWT requests are rejected by all five RPCs. Both server
  service-role probes pass with actual HTTP permission denial; unlike the older
  run, the local server probe did not encounter a network failure.
- Account B cannot see A's head, exact receipts or still-live synthetic archive.
  B uses the same entry IDs independently and cannot resolve a foreign-owner choice.
  B's IDs-only witness is copied back to A; reciprocal rechecks reject peer access,
  verify each original tombstone/receipts/live archive remains unchanged, then
  delete each remaining archive and verify old-choice replay stays deleted.

Both final rechecks showed their two PASS lines. A final read-only SQL audit for
`hosted_c228416e8af14e08822dacd5` and its `_archive` entry returned four true rows:
four isolated terminal heads across two owners (main server version 11, archive
version 5); six resolution rows with null request/result bodies; two conflict
candidates with null bodies; 26 body-free receipts. Synthetic bodies are deleted.
Those minimal records and the two Auth accounts remain. No owner writing or
legacy profile-server records were read, edited, imported or cleared by the harness.

**Local verification.** `node` below is the installed executable at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.
Build/dev commands prepend that directory to `PATH` for child CSS workers.

```text
node --test tests/writing-resolution.test.mjs tests/writing-cloud-database.test.mjs tests/writing-transport.test.mjs tests/writing-hosted-harness.test.mjs
36/36 passed; exit 0.

node --test tests/writing-hosted-harness.test.mjs
Final reciprocal-isolation refinement: 3/3 passed; exit 0.

node node_modules/eslint/bin/eslint.js app/os/sync-check/hosted-checks.js app/os/sync-check/sync-check-client.tsx app/os/sync-check/service-role/route.ts tests/writing-hosted-harness.test.mjs
Final targeted lint passed; exit 0.

node node_modules/next/dist/bin/next build
Final production build, TypeScript and all 14 static pages passed; exit 0.
```

These selections overlap; their counts must not be added as unique tests.
The SQL-backed harness regression checks both same-ID accounts while live archives
exist, reciprocal rechecks, repeatable cleanup, six scrubbed resolution rows and
no readable histories afterward. Hosted runs exercised the final recheck logic
after development hot reload, retaining both in-memory witnesses.

**Attempts and limits.** Opera connector was unavailable; Windows Computer Use
was used. Earlier turns stopped when the tool could not establish the browser
URL; no migration occurred then. Browser input interruptions required fresh
observations. The first SQL application failed with `25006`: the editor value
setter inserted the migration into the read-only audit buffer rather than replacing
the whole buffer. No schema change occurred in that failed transaction. Explicit
editor Select All/replacement removed the audit text; standalone migration then
succeeded and installed-function hashes matched. An initial harness-test assertion
expected four conflict rows; only two are persisted (the archive-device conflicts
are detected during inventory before upload). Corrected the test expectation and
reran successfully; no application or SQL fix was needed. Sandboxed dev bind failed
with `EACCES`; sandboxed build CSS-worker connection failed. Approved outside-
sandbox dev/build runs succeeded. The dev server remains running on port 3000.

No product geometry/type/gap, persistence protocol, chapter content or AI behavior
changed. Local-first/newer-edit preservation, account boundaries, immutable
histories, terminal deletion and original Circle attribution use the existing
engines; no new geometry measurement or performance optimization was warranted.
Hosted unconfirmed/expired/revoked valid sessions, actual-device/IndexedDB reload,
true multi-connection lock contention, backups/retention and wider beta readiness
remain unverified. The hosted reload/new-device checks above are memory fixtures,
not durable device-store evidence. Earlier Week-date/ResizeObserver, physical-phone,
other-browser and broader checks remain open. Real sync stays disabled; activation
requires a separate review after outstanding gates. Earlier product/architecture/
roadmap statements that this follow-up was unapplied predate this evidence; the
current writing contract and task record this bounded result without changing
their wider requirements.

## This note label clarification (2026-11-06)

Developer clarified the reported unchanged note involved New Note, a separate
entry. Live synthetic-demo reproduction through the actual editor on the same
note updated Saved copies and ledger text correctly, with no page errors.
Approved label rename: Current note → This note, including its history lookup.

`node --test --test-name-pattern="mobile conflict" tests/writing-cloud.browser.mjs`
passed 2/2 at 360/390px using the installed Node/Playwright setup below. These
cases open This note history after later saves/reload and retain archived words.
`node node_modules/next/dist/bin/next build` passed including TypeScript and
14 static pages. Local review server rebuilt/restarted; no public deployment,
hosted SQL/configuration, activation, data or geometry changes. Prior gaps remain.

## Latest saved Note and shared scrollbar hiding (2026-11-06)

Approved UI scope: current saved Note first in Saved copies, unchanged retained
snapshots, hidden scrollbar chrome in Note/History/Trash, and normal review-server
rebuild/restart. Existing installed Node/Playwright paths and isolated fixtures
remain those recorded below. Exact commands from the repository root:

```text
node --test tests/writing-cloud.browser.mjs
15/15 passed.
node --test --test-name-pattern="Note, History and Trash stay bounded|shared App Box geometry|History bins move only" tests/writing.browser.mjs
5/5 passed; run after the cloud suite to avoid overlapping Vite fixtures.
node node_modules/eslint/bin/eslint.js app/os/writing-sync-page.tsx tests/writing-cloud.browser.mjs tests/writing.browser.mjs
Passed without warnings.
node node_modules/next/dist/bin/next build
Passed including TypeScript and 14 static pages.
```

Cloud cases now resolve a conflict, save newer words, reload, open Saved copies,
verify Current note and its latest historical version show those words, and
verify the original cloud history still contains its original two versions.
Normal Note return shows the latest words. Other account/conflict/deletion/retry
checks remain passing. No schema or upload behavior changed.

Full-component tests at 390x844 and 360x667 inspect `scrollbar-width: none` in
Note/History/Trash, while verifying actual long-content scrolling, touch/wheel,
keyboard caret, single Body scrolling, visible Footer, resize and restore/delete.
History creates two distinct notes, retains the newer entry through reload and
restores only the selected trashed note. Four resting frames remain 346px,
Page heights 344px and header gaps 48px at 360/390px. Long writing/Trash reaches
480px at 390x844 and 400.1875px at 360x667 without adding inner scroll panels.
Inspected `outputs/note-bounded-history-390.png`; writing/Trash captures generated.

The identified previous Next review process (PID 12720) was stopped, and the
verified production build restarted on port 3000. Read-only GET `/os` returned
200 with 12498 response bytes. This is local preview, not public deployment,
hosted login or physical-device verification. Browser/build/server commands used
approved outside-sandbox local networking. No remote SQL/configuration, sync
activation or personal import occurred. Previous beta/backup/device gaps remain.

## Conditional Sync controls (2026-11-06)

Approved UI-only scope: rename Writing sync to Sync, hide it without pending
saved work/conflicts/recoverable error, and show Try again only after an error.
Hide retry while recovering. Retained archives move to Saved copies on the
owning Note History row, independently of Sync visibility; row opening still
edits. Existing uncommitted comparison changes remain intact.

Commands use installed Node v24.22.1 and the installed Playwright cache, with
the same isolated local PostgreSQL/Auth/HTTP/IndexedDB fixtures as below:

```text
node --test tests/writing-cloud.browser.mjs
14/14 passed.
node --test --test-name-pattern="Sync is absent" tests/writing-cloud.browser.mjs
The additional visibility case passed (1/1).
node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx app/os/writing-sync-page.tsx app/os/writing-sync-provider.tsx tests/writing-cloud.browser.mjs
Passed.
node node_modules/next/dist/bin/next build
Passed including TypeScript and all 14 static pages.
```

At 360/390px, conflict review has no idle retry button; both choices still work.
After completion, Sync disappears from Note History. Saved copies still opens
the retained copies and their dated histories, and normal Note return shows the
selected text. A failed choice exposes Try again, clicking it removes the retry
presentation and persisted work recovers across reload. Separate real-store
checks prove empty and unsent-draft-only states do not expose Sync; a saved
change while offline exposes it; reconnect drains the queue and hides it again.
Cloud-off has no Sync/retry action. Existing transport/lifecycle/long-scroll/
deletion checks also passed in the full selection.

No geometry/type/gap tokens changed; no new measurements claimed. No new SQL,
environment configuration, activation, import or deployment. Browser/build
commands ran outside the sandbox for local networking. Hosted/device/backup and
broader beta gaps remain open. No measured issue justified optimization.

## Minimal writing comparison (2026-11-06)

Approved UI-only refinement: Note typography and default CreativeButton design;
Cloud above Device; Use Cloud above Use Device; no large comparison heading,
instruction paragraph, dates, inline Saved history or persistent success message.
Copy-tap opens dated read-only history; confirmed choice returns silently to the
list. Pending/error/retry and stale-review checks remain. Deletion while history
is open hides captured versions. No sync protocol, SQL or activation changes.

Using installed Node v24.22.1 and the installed Playwright cache (paths/fixture
isolation detailed in the preceding writing-sync entry), final checks were:

```text
node --test tests/writing-cloud.browser.mjs
13/13 passed before the final deletion-history guard.
node --test --test-name-pattern="mobile conflict|review detects|long comparison" tests/writing-cloud.browser.mjs
4/4 final affected cases passed; includes the new long-scrolling/deletion case.
node --test --test-name-pattern="shared App Box geometry" tests/writing.browser.mjs
2/2 passed on isolated rerun.
node node_modules/eslint/bin/eslint.js app/os/writing-sync-page.tsx tests/writing-cloud.browser.mjs
Passed without warnings.
node node_modules/next/dist/bin/next build
Final build including TypeScript and all 14 static pages passed.
```

Actual component tests at 360/390px verify both choices, copy/history/Back, silent
return, reopening retained histories, selected Note text on return, 44px choice
targets, vertical Cloud/Device button order, no horizontal overflow, and hidden
scrollbar style with actual long-content scrollTop movement. Offline choices stay
disabled; failed responses remain recoverable across reload. A deleted history
stops rendering its versions. Default Note remains silent and separate.

All four resting frames remain 346px, Page heights 344px, header gaps 48px;
visible gaps are 52px for Note/Thoughts and 51.09375px for Habit/Protocol. Long
Note retains its existing bounded Body behavior. Inspected
`outputs/writing-conflict-360.png`; 390px capture also generated.

Initial test syntax and ref-lint errors were fixed. The first concurrent geometry
run timed out waiting for fixture initialization at both widths; overlapping
Vite/HMR activity was observed. It measured no geometry and its exact cause was
not isolated. The unchanged run alone passed both widths. Browser and build
commands ran outside the sandbox for local networking as in previous slices.
No performance issue justified optimization. No hosted migration/activation,
physical-device or backup/retention verification is claimed; earlier gates stay.

Live isolated demo smoke at 390px with normal animations also passed: comparison,
Use Cloud and silent return to the synced list, with no page errors. An initial
smoke timed out after Reset sample navigation; a fresh-page run with settled
navigation passed. This demo uses synthetic local data, not hosted Supabase.

## Writing sync status and conflict resolution (2026-11-06)

**Scope and setup.** Approved repository implementation only. Used the installed
Node at `C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`.
The SQL fixture applies the unchanged original migration and the new
`202611060001_writing_resolution.sql` in isolated PGlite PostgreSQL with synthetic
Auth claims. Browser checks use actual writing provider/pages, IndexedDB,
authenticated transport and a local HTTP RPC fixture backed by that database.
No hosted credentials, personal writing, legacy profile-server writes or model
calls are part of these tests. Browser requests outside the fixture origin are
blocked. Test tokens/accounts are synthetic; this is not hosted JWT evidence.

**Final commands and results.** Commands run from the repository root. `node`
below means the installed executable above; PowerShell uses `&` and the quoted
absolute path. Browser runs set `PLAYWRIGHT_BROWSERS_PATH` to
`C:/Users/wickie''/AppData/Local/ms-playwright`. Build runs prepend the installed
Node directory to `PATH` so CSS-worker subprocesses use the same executable.

```text
node --test tests/writing-resolution.test.mjs tests/writing-cloud-database.test.mjs tests/writing-transport.test.mjs tests/writing-model.test.mjs tests/writing-sync.test.mjs tests/writing-compatibility.test.mjs
100/100 passed; exit 0.

node --test tests/writing-cloud.browser.mjs
13/13 passed; exit 0 after editor-return/shared-transition corrections.

node --test --test-name-pattern="writing sync view|mobile conflict|review detects" tests/writing-cloud.browser.mjs
Final 5/5 affected cases passed; exit 0 after conflict-reply validation tightening.

node --test --test-name-pattern="shared App Box geometry" tests/writing.browser.mjs
2/2 passed; exit 0.

node node_modules/next/dist/bin/next build
Final production build, TypeScript, all 14 static pages and route collection passed; exit 0.

node node_modules/eslint/bin/eslint.js app/os/writing-conflict-model.js app/os/writing-cloud-model.js app/os/writing-cloud-runner.tsx app/os/writing-cloud-sync.js app/os/writing-pages.tsx app/os/writing-provider.tsx app/os/writing-sync-provider.tsx app/os/writing-sync-page.tsx app/os/writing-store.ts app/os/writing-transport.ts tests/writing-resolution.test.mjs tests/writing-cloud.browser.mjs tests/writing-transport.test.mjs tests/helpers/writing-cloud.mjs
Passed without warnings; exit 0.
```

Documentation audit of added links passed: 14 local links, including 13 heading
fragments. `git diff --check` passed with the existing LF/CRLF notices.

**Observed behavior.** At 360x844 and 390x844 (Bangkok timezone, reduced motion),
History → Writing sync shows cloud-off/device-only states without putting status
back into the Note editor. Separate synthetic devices produce competing saved
copies; the screen shows both labels/text/dates, and both choice directions work.
Choice targets measure at least 44px; no horizontal page overflow. Histories can
be reopened after resolution, and the clean Note editor shows the chosen text.
Changes during review require updated review. Offline choices are disabled.
An accepted resolution with its HTTP response deliberately aborted stays locally
queued, survives reload, retries exactly once and leaves one server resolution.
The original browser transport cases also pass: normal/offline save/reload,
clearing/Trash/restore/deletion, failed acknowledgement storage, late old-account
responses, newer in-flight edits, conflicts and the enabled runner.

Focused SQL/model evidence checks immutable cloud-prefix versions and untouched
branch histories, exact retry/changed-request denial, owner-only archives and
denied anonymous/missing-identity/service-role resolution/history access. A new
device recovers both histories. Newer local work after lost replies remains a
conflict; stale server choices do not overwrite newer heads. Terminal deletion
scrubs server request/result bodies and local archived copies; replay cannot
restore writing. All four writing kinds preserve Unicode, original source and
the original Circle attribution across a choice made on a later day.

**Measurements and artifacts.** At both phone widths, Note/Thoughts/Habit/
Protocol outer frames are **346px**, Page heights **344px**, header gaps **48px**.
Visible text gaps are 52px for Note/Thoughts and 51.09375px for Habit/Protocol.
No resting inner scroll; short Note rests at the shared size, and long Note
grows within the existing 480px cap with only Body scrolling. Conflict screenshots:
`outputs/writing-conflict-360.png` and `outputs/writing-conflict-390.png`; inspected
the 360px image. It shows the first copy and fixed choice Footer; Body scrolling
reveals the second copy/history within the approved writing ceiling.

**Attempts, limits and next step.** An initial deletion assertion found an archive
left in the local-tombstone receive path; fixed and rerun. Code review found a
clean Note buffer retaining old text after a choice; fixed and browser-verified.
Initial `node` resolved to an unavailable version launcher; used installed Node.
The sandbox's altered browser path was corrected to the installed browser cache;
Chromium then hit `ERR_NETWORK_ACCESS_DENIED` on loopback. Production builds first
failed through the Node launcher and then a sandboxed CSS-worker connection.
Approved outside-sandbox browser/build runs passed. These attempts do not certify
or disprove hosted behavior. Final affected counts overlap the full selections;
do not add them as unique coverage. No performance issue justified optimization.

The new SQL file is **not applied remotely**. No environment change, activation,
personal import, deployment, physical-phone/Opera acceptance, real hosted device
recovery, true multi-connection lock contention or backup/retention proof.
Existing Week model date expectation, ResizeObserver and wider beta gaps remain.
Next is developer UI review and separately reviewed follow-up migration/hosted
checks under [the current contract](ACCOUNT_WRITING_SYNC.md#writing-status-and-conflict-resolution---2026-11-06).

## Account header and alias greeting (2026-11-06)

Font correction: Chromium's `CSS.getPlatformFontsForNode` confirmed the prior
menu already used custom Geist. Actions used regular weight; they now use the
existing **650** control weight, with an explicit brand-family binding. The
test checks the actual platform font (Geist, custom) and computed 650 weight.
All **3 affected browser cases**, **2 geometry cases** and targeted test lint
passed after this change. Menu now measures **100.89px** at both phone widths,
still with **24px left/right** and **44px** actions. Inspected the updated 360px
capture. No new full production build for this CSS correction; previous build
results remain dated to the earlier implementation. The measurements below
describe prior refinements where they differ.

Latest spacing correction: fit the action menu to its labels rather than a
fixed 192px. At 360px and 390px it measures **97.25px**, with **24px left and
24px right** around the longest label and **44px** action heights. Only the
alias editing form retains 192px. The three affected alias/browser cases passed
again using the `account header|edited alias` selection; targeted lint passed.
Inspected the new 360px capture. The first geometry run passed both resting-frame
measurements but failed the immediate long-Note growth assertion at 390px;
timing is an inference. An unchanged rerun passed **2/2**, including growth,
with the same 346px frames/48px gaps. No product or test fix was made for that
intermittent assertion. No new full Next build was run for this spacing-only
correction; previous build evidence remains dated to the prior refinement.

Follow-up requested by the developer: the account trigger now shows three dots
instead of the alias, and the menu is **192px** wide rather than 288px. The full
alias remains in the greeting. Reverified with
`node --test --test-reporter=spec --test-name-pattern="account header|edited alias|invite link is scrubbed" tests/supabase-auth.browser.mjs`:
**4/4 passed**, including the measured menu width at both phone widths and the
44px target. Geometry cases passed **2/2** again with the same measurements
below. Targeted lint and a new Next production build including types passed.
Inspected the updated 360px menu capture. This supersedes the initial alias-on-
button description below; other behavior and limitations remain.

Developer approved the reviewed header/account-menu and missing-alias fix and
explicitly removed the header Saved status. Started with a clean tree on
`paing-branch`, HEAD `df2b397`. No staging, commit, push, deployment, hosted
configuration or personal-data change by this slice.

### Behavior and verification setup

The existing header now contains the alias button, opening Edit alias and Sign
out. The separate signed-in account bar and header Saved/Waiting to sync/Synced
status are removed. A context supplies verified, account-scoped display identity
and reuses the current auth controller/adapter for alias changes. The greeting
reads this alias instead of the account's empty legacy profile-name field. No
alias is copied into personal records; legacy mode retains its old name source.
Changing accounts unmounts the old menu. Full-screen chapter dialogs expose an
account control while the covered header control is hidden, preserving logout
during first onboarding. Long aliases fit the button and wrap in the greeting.

The existing auth browser harness now includes the actual OSFrame and an
optional actual Today shell. Tests run the real Supabase JS client, auth
controller, offline proof, account storage and UI against synthetic Auth
responses/signed tokens. Accounts A and B use different aliases. Chromium uses
Bangkok time and 360x844/390x844 mobile viewports. No real hosted identities,
credentials or personal evidence are used.

### Checks

- `node --test --test-reporter=spec tests/supabase-auth.test.mjs tests/account-scope.test.mjs`:
  **18/18 passed**.
- `node --test --test-reporter=spec tests/supabase-auth.browser.mjs`:
  **13 passed, 2 optional production-origin cases skipped**. Covers account
  alias in header/greeting, 44px targets within the header, keyboard open/Escape
  and restored focus, outside dismissal, cancelled/Unicode/40-character alias
  edits, unchanged profile name, reload, A/B/A isolation, closed menus on account
  change, onboarding logout access, offline alias return and rejected offline
  edit. Existing login/recovery/revocation/offline record checks also passed.
- After the long-alias wrapping fix,
  `node --test --test-reporter=spec --test-name-pattern="account header|edited alias" tests/supabase-auth.browser.mjs`:
  **3/3 passed**. Includes a direct scroll-width assertion against clipped
  greeting text. Inspected `work/account-menu-360.png` before and after the fix.
- `node --test --test-reporter=spec --test-name-pattern="shared App Box geometry" tests/writing.browser.mjs`:
  **2/2 passed**, repeated after the wrap fix. Note, Thoughts, Habit and Protocol
  each rest at **346px**, rendered page **344px**, shared header gap **48px** at
  both widths, no inner scroller. Visible glyph gaps remain **52px** for writing
  and **51.09px** for Habit/Protocol. Short Note stays at rest; long Note grows
  within its existing bound and scrolls only its body.
- Targeted ESLint passed for both new account modules, auth boundary, shell
  and auth browser test. Final
  `node node_modules/next/dist/bin/next build` passed including TypeScript after
  the wrap fix. Final `git diff --check` passed with existing LF/CRLF notices;
  29 current-section local links/fragments passed.

### Attempts and limits

The first test-harness build found a missing parenthesis in new test wiring;
the harness root was rewritten as JSX. Initial inspection then exposed a
40-character alias clipped by the heading's existing sizing. Added local
greeting wrapping/min-width rules and reran affected browser/geometry checks
plus lint/build. No App Box type scale, spacing token or default size changed.
No measured performance issue justified further optimization.

The static harness emits unresolved-at-build asset-path and large-chunk notices;
these are test-build notices, not a new product build failure. Optional tests
requiring `CIRCLE_AUTH_PRODUCTION_ORIGIN` were skipped; the Next build is separate
evidence. Actual hosted alias edits, physical phones, Opera and desktop layouts
remain unverified. Existing Week date-test/ResizeObserver and broader beta
gaps are not closed. Saving/queue/error behavior, account boundaries, 06:00 day,
sync activation and hosted data are unchanged by this UI slice.

## Direct entry after Day One (2026-11-06)

Developer approved removing automatic entry prompts after Day One, retaining
explicit setup/review controls, focused tests and related records. Branch
`paing-branch`, HEAD `ccdbe77`; existing tracked and untracked work is preserved.
No staging, commit, migration, personal-data change or deployment by this slice.

### Behavior and setup

The automatic door offers only unfinished Day One. Any completed version is
enough for direct entry; a newer version remains selectable manually. Week/Log
setup, weekly review and daily greeting no longer interrupt entry. Explicit
setup/review Quest pins use existing domain players/handlers so manual Week
completion still creates its goal, step and phase. Other Quest chapters keep
their existing player. Saved chapters, answers and access gates are retained.

Mobile checks use the actual shell, providers, players, CSS and IndexedDB in
the existing Vite harness, isolated synthetic account scopes, Chromium at
360x844 and 390x844, Bangkok time and blocked external requests. This is not a
hosted Supabase login, Opera or physical-phone certification. Fixed browser
times cover Friday 2026-11-06 at noon, Sunday 2026-11-08 at 21:00 and Monday
2026-11-09 at noon. Reload and simulated scope logout/re-entry preserve the
saved chapter snapshot and show no splash. Both widths cover older Day One
completion, chosen Week setup, unfinished Day One and the manual Sunday review
button. At 360px, Week setup is fully answered through Quest entry; its goal,
task and Protocol phase survive reload without another entry sheet. Opening a
review alone creates no completed weekly review. Inspected the 360px quiet
entry capture under `outputs/quiet-entry-360.png`.

### Checks and limits

`node --test --test-reporter=spec tests/day-door.test.mjs tests/week-review.test.mjs tests/day-one-simplification.test.mjs tests/phases.test.mjs tests/chapter-splash.test.mjs tests/account-scope.test.mjs`
passed **46/46**. Targeted ESLint passed for `circle-os-shell.tsx`, `day-door.js`,
`day-door.test.mjs`, `week-setup.test.mjs`, `writing.browser.mjs` and
`day-one.browser.mjs`. Final `node node_modules/next/dist/bin/next build` passed
including TypeScript after the manual-route change.
Final `git diff --check` passed with existing LF/CRLF notices; the current-section
document audit checked 29 local links/fragments successfully.

Browser command:
`node --test --test-reporter=spec --test-name-pattern="^Entry" tests/writing.browser.mjs`.
Final result: **8/8 passed**, including clean teardown and process exit 0.
An initial startup attempt exceeded the first test's deadline and was
interrupted; the next run passed seven cases and failed the old generic-player
selector after the chosen setup route was changed. The selector was corrected
and the final run also added full Week completion and account-scope return.

Baseline selection passed 25/29 before edits. Three stale source assertions
were updated for affected entry behavior. The unrelated Week setup model test
still fails with actual `2027-05` versus expected `2027-03`;
`node --test --test-reporter=spec tests/week-setup.test.mjs` passes 2/3. The
existing ResizeObserver notification loop was observed during manual Sunday
review and remains unresolved; the harness counts these separately from page
errors. No new runtime page errors or external backend requests were observed.
The adapted production-server `day-one.browser.mjs` suite was not run in this
slice; the actual-component tests above provide this slice's browser evidence.

The original midweek prompt's exact trigger was not reproduced. Removal is an
approved product change, not proof of a repaired calendar bug. No geometry,
type or gap code changed; no geometry measurement or performance optimization
is claimed. Hosted/device checks, Habit/setup sync, writing activation,
conflict/status UI, backup/retention and wider beta gates remain separate work.

## Hosted account writing checks (2026-11-06)

### Authorization and setup

Developer approved the previously reviewed migration, followed by the concrete
development-only harness, hosted synthetic records/deletion checks and records
updates. Project `gcqmblrkpfvjnewzdycj` / CircleOS Server / production / Singapore,
PostgreSQL 17.11.0.011. Branch `paing-branch`, HEAD `ccdbe77`; all prior work
preserved. SQL Editor execution reported Success. No rows returned. The saved
migration matched the repo after CRLF normalization/trim, SHA-256
`28f44e9c4ee054d3ac097748ebfbb3a39bf9e0f1650413626b0dea23d428cec4`.
The dashboard migration history was empty before application; SQL Editor does
not register the file as a CLI migration. Do not rerun CREATE statements blindly.

Before application: no `circle_private`, only public `circle_quotes` with four
columns and its anon/authenticated reading policy, and `rls_auto_enable` in
public functions. Data API enabled, exposed schemas `public`/`graphql_public`,
automatic new-table exposure off. No exposure settings changed.

After application, eight catalog checks returned true: three private tables
with RLS; three authenticated owner SELECT policies; authenticated SELECT-only
table grants; no anon/service-role table privileges; three authenticated-only
definer RPCs with empty search paths; seven helpers without client EXECUTE;
three cascading Auth references; initially empty writing tables.

### Hosted execution and results

`http://localhost:3000/os/sync-check` uses the existing Supabase context,
captured-token transport and sync coordinator. It requires local development,
the exact target and sync off. It keeps synthetic bundles in memory and never
opens the person's writing ledger. Two confirmed disposable sessions: normal
Opera and private Opera. The normal run and final recheck were observed by
Codex; private-window controls did not target reliably, so the developer copied
the witness, ran account B and reported the PASS/STOP lines. No passwords or
tokens were read into chat, logs, fixtures or evidence.

Both accounts passed:

- Anonymous and invalid-JWT calls denied for inventory, receipts and apply.
- Own save/inventory, identical retry receipts and exact receipt recovery.
- Changed request content rejected under an already accepted operation ID.
- Simulated accepted-response loss followed by a newer local edit: receipt
  recovery precedes the newer upload; three saved versions and no pending work.
- Two in-memory devices' saved edits: server conflict response, both copies
  retained by the coordinator, one conflict and one paused pending operation.
- Trash, restore, Trash and terminal deletion; stale upload returns deleted;
  the other simulated device removes its saved text and pending stale edit.

Account B additionally verified that A's exact operation IDs returned no receipts
and its head was absent, then independently used the same entry ID. A's final
recheck verified its original server version, tombstone and all receipts remained
unchanged. Synthetic entry ID: `hosted_ac60da4b88b247cd9f339d87`.

Both pages stopped at the separate local-server service-role probe. A localhost
diagnostic returned 502 with `networkError: true`; it did not reach a valid
permission result. The route's catch covers fetch and response parsing, so the
exact connection/response failure cause is not independently established.
The developer approved a direct server-side probe using
the existing `.env.local` key only in memory. Node `process.loadEnvFile`, exact
project assertion and POST requests with `{after_id:"",page_size:1}`,
`{operation_ids:[]}` and `{request:{}}` returned, respectively:

```text
inventory: HTTP 403, code 42501
receipts:  HTTP 403, code 42501
apply:     HTTP 403, code 42501
```

The probe asserts HTTP 401/403 plus exact `42501`, so a network failure or invalid
key response cannot count as success. Secrets/error prose were not printed.
This direct result is separate from the page's STOP, which remains a local
server probe limitation. A read-only SQL query restricted to the exact
synthetic entry returned three true checks: two owner-isolated terminal heads
at server version 8, two conflict candidates set to SQL NULL and 16 exact
receipts across both owners. No active synthetic writing remains. Minimal
tombstones, receipts, scrubbed conflict metadata and test accounts remain.

### Local verification, attempts and limits

Using installed Node `C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`:

```powershell
node --test tests/writing-hosted-harness.test.mjs tests/writing-transport.test.mjs
node node_modules/eslint/bin/eslint.js app/os/sync-check tests/writing-hosted-harness.test.mjs
```

Final 11/11 tests passed: three harness/probe checks plus eight transport checks.
Harness tests execute actual PGlite SQL and the real coordinator, verify both
owners, scrubbed conflicts, retained receipts and reject malformed witnesses.
Probe checks reject production/cross-origin requests and distinguish real
permission denial from invalid credentials and network failure. Targeted lint
passed after the diagnostic change. The first harness run had an incorrect
expected result-line count (13 versus 11); fixed and rerun successfully.

Ordinary `tsc --noEmit --incremental false` failed in existing generated
`.next/dev/types/routes.d.ts` and `validator.ts` syntax. Source checking with
the broad config also hit existing `db/index.ts` / `cloudflare:workers` typing.
Final source type check passed using TypeScript's `readConfigFile` and
`parseJsonConfigFileContent` for `tsconfig.vercel.json`, filtering `.next/`
generated paths, then `createProgram(..., {incremental:false})` and
`getPreEmitDiagnostics`. This covers app source, not generated route validation
or a new production build. No full build was run against the active dev server.

No environment flag was set, no deployment/import/staging/commit occurred, and
no product Page/geometry tokens changed. Local-first evidence, account scopes,
immutable saved versions and terminal deletion remain. No measured problem
justified optimization. Expired/revoked *valid* JWTs, unconfirmed hosted users,
true multi-connection lock contention, physical-device/IndexedDB recovery with
the hosted service, private schema direct SQL access under real user sessions,
admin/logs, backup restore/30-day deletion and broader beta readiness remain
unverified. Invalid JWT denial is not revocation proof. Conflict/status UI is
still absent. Writing sync remains off and activation requires separate review.

## Account writing storage and transport (2026-11-05)

Developer approved the concrete repository SQL/access/transport, initial
inventory, conflict/deletion safety, tests and owning records. Branch
`paing-branch`, HEAD `ccdbe77`; all existing changes preserved. No staging,
commit, hosted SQL/configuration change, personal migration or deployment.
[The contract and activation guide](ACCOUNT_WRITING_SYNC.md) describes tables,
RPCs, lifecycle rules, bounds and remaining release gates.

### Setup and verification

PGlite `0.5.15` is a pinned development-only dependency. The actual migration
runs in embedded PostgreSQL with synthetic `auth.users`, `anon`, `authenticated`
and `service_role` roles and request-claim settings. No hosted credentials or
real evidence are used. PostgreSQL's grants, RLS, functions and transactions
execute; this is not a source-string or mocked SQL check. Concurrent client
requests are serialized by PGlite's connection, so this does not certify
multi-connection advisory-lock contention or hosted JWT validation.

Focused command:

```powershell
node --test tests/writing-cloud-database.test.mjs tests/writing-transport.test.mjs tests/writing-model.test.mjs tests/writing-sync.test.mjs tests/writing-compatibility.test.mjs
```

**89/89 passed:** 14 database/coordinator cases, eight transport cases and 67
existing local-model/queue/compatibility cases. Covers own reads/writes;
cross-account isolation for heads/receipts/conflicts; denied anonymous,
missing-identity, unconfirmed-account and service-role RPC calls; denied direct
mutations; exact retry and changed-ID rejection; atomic failed requests;
immutable source/version checks; null/extra-field rejection; inventory paging;
lost responses; competing edits; clearing/Trash/restore; terminal deletion and
conflict-body scrubbing; all four kinds with Burmese/English/emoji and retained
day/timezone; pre-queue saved/deleted inventory. Transport checks pin the token,
verify its confirmed owner, reject mismatched stored identity, failed verification
and late account callbacks, and avoid displaying backend error bodies.

Browser command:

```powershell
node --test tests/writing-cloud.browser.mjs tests/writing-storage.browser.mjs tests/writing-provider.browser.mjs
```

**43/43 passed:** eight new cloud cases, 19 existing store cases and 16 provider
cases. The new harness uses real IndexedDB and HTTP against the actual SQL with
synthetic Auth/RPC handling, isolated Chromium contexts at 390x844 and blocked
external requests. Existing store/provider checks also use 360x844 and actual
same-account tabs. New coverage includes real offline save/reload; restoration
in a separate browser-storage context; clear/Trash/restore/delete propagation;
failed acknowledgement transaction and receipt recovery; old-account request
abort; newer typing during an upload; preserved conflicts and deletion scrubbing;
absent session denial; and the enabled React runner automatically uploading a
save. Two browser contexts are synthetic device equivalents, not physical phones.
The runner's final affected case was rerun after removing unused internal status
bookkeeping. No new user-facing status/conflict UI was added.

Targeted ESLint covered the new source/test files plus changed auth boundary,
writing provider/store and storage browser test. The Next production command
`node node_modules/next/dist/bin/next build` passed including TypeScript.
Final whitespace and local-document link checks are recorded at handoff.
`git diff --check` passed with existing LF/CRLF notices. A read-only link audit
checked 61 local links/fragments in the new guide and current updated sections;
all passed. The final targeted lint, production build and affected runner case
passed after source cleanup.

### Attempts and limits

An initial database test exposed receipt recovery marking a newer local edit as
a conflict after a lost upload response. The coordinator now recognizes the
server head named by its recovered receipt; the final test passes. Local deletion
also clears an existing remote conflict in its transaction and bypasses the
conflict upload pause so the terminal marker can reach the server.

The account-switch browser test initially expected only a scope error; actual
fetch cancellation correctly raised AbortError. The test now accepts either
and waits for the intercepted callback to settle. The runner test initially
used an asynchronous page predicate that returned before IndexedDB acceptance;
explicit Node-side polling now waits for the durable acknowledgement. The
existing transaction-completion test assumed one put; the queue already writes
more than one record. It now verifies all request successes precede the single
transaction commit and promise resolution, without assuming a write count.

Standalone `tsc` initially found malformed generated `.next/dev/types` files.
No tracked source was changed to hide this; subsequent Next production builds
and their type checks passed. The npm shim was blocked by NVM, so the installed
direct npm CLI was used. Its sandbox download failed with EACCES; the approved
dependency download succeeded through escalation. No trust settings were changed.

The runner stays off by default. Actual Supabase roles/default privileges,
JWT validation, real token refresh/revocation, target-region networking, hosted
RPC and device/Home Screen recovery remain unverified. The migration has not
been applied remotely. Conflict/status UI, protected admin access/logs, complete
account deletion, backup restore/30-day deleted-backup limits, other lifestyle
domains and personal migration remain open. Prior unrelated Week/ResizeObserver
and beta-readiness gaps remain. Full lint/broad suite and Vinext build were not
run; the targeted checks above are the evidence for this slice.

No visual tokens or geometry changed, so no geometry measurements are claimed.
Local-first evidence, draft exclusion, retained assigned days/06:00 attribution,
immutable saved versions and received readings/chapters remain. No measured
performance issue justified optimization; full-inventory polling and per-entry
upload limits remain explicit implementation bounds.

## Durable local writing sync queue (2026-11-05)

Developer approved the durable local writing queue, acknowledgement guards,
focused tests and owning records. Branch `paing-branch`, HEAD `ccdbe77`; 32
tracked changes and 11 untracked paths at startup preserved. No owner writing,
remote database, credentials, migration or deployment used. Baseline writing,
compatibility and account-scope tests passed 66/66 before edits.

### Delivered and verified boundary

The existing writing store now writes its ledger and a separate `sync-v1` key
in one account-scoped IndexedDB transaction. Only new accepted saved/lifecycle
changes queue. Drafts, no-op saves, local conflicts, redundant lifecycle actions
and retries of prior receipts do not. Entries contain IDs/hashes, saved-version
references, generations, lifecycle kind, local sequence and predecessor, never
copied body/draft text. Clearing preserves the saved empty version. Trash,
restore and permanent deletion remain distinct. No automatic prior-record
backfill or legacy upload occurs.

Exact synthetic acknowledgements validate owner/operation/hash/entry/generation,
receipt identity and server version ordering. Only named operations retire, in
the same transaction as their acknowledgement. Replays must match. Invalid
batches do not partially retire records. A newer saved change/draft remains
untouched by an older receipt. Corrupt queues fail closed. Scope changes abort
in-flight work; callbacks check their original scope before continuing.

### Final checks

- `node --test --test-reporter=dot tests/writing-sync.test.mjs tests/writing-model.test.mjs tests/writing-compatibility.test.mjs tests/account-scope.test.mjs`:
  **75/75 passed**, `outputs/writing-sync-model.log`. Nine new cases cover
  queue selection/no-ops, stable retries, all writing kinds, clearing/lifecycle
  markers, deletion without retained bodies, preserved newer saves/drafts,
  partial/out-of-order/replayed acknowledgements, rejected mismatches/reused
  receipt IDs, corrupt data and unsupported owners.
- `node --test --test-reporter=tap --test-name-pattern="durable writing sync|new typing during delayed autosave|normal-motion Deep Thoughts waits|History bins move only|New Note flushes" tests/writing.browser.mjs`:
  **9/9 passed**, `outputs/writing-sync-final-browser.log`. Five new queue cases
  plus four affected existing journeys. Isolated Chromium at 360x667/390x844,
  Bangkok timezone, reduced/normal motion, actual IndexedDB and blocked external
  traffic. Offline saves survive restored-connectivity reload; offline history
  opens the latest saved text. Synthetic older acknowledgements leave newer
  operations pending and writing untouched. Injected record/queue/ack write
  failures abort atomically, retain the recoverable draft/pending operation and
  allow stable retry. In-flight account switching/logout and captured old-scope
  receipts are rejected. Concurrent same-account tabs retain all changes.
- `node --test --test-reporter=tap --test-name-pattern="Deep Thought save failures|failed local commit|a recovered History row|another tab.s correction|real Reflect reading reply|account change closes autosave" tests/writing.browser.mjs`:
  **6/6 passed**, `outputs/writing-sync-regression-browser.log`. Additional
  existing failure/retry, stale-editor review, reading-answer source and
  account-switch recovery journeys. This selection is disjoint from the nine
  above, giving **15 browser cases**. Harness assertions found no uncaught page
  errors or backend/AI requests in final runs.
- `node node_modules/next/dist/bin/next build`: passed including types/static
  generation; `outputs/writing-sync-final-build.log`.
- After strengthening the transaction test to abort after both put requests
  succeeded, `node --test --test-reporter=tap --test-name-pattern="durable writing sync transaction failures" tests/writing.browser.mjs`
  passed **1/1**, `outputs/writing-sync-transaction-abort.log`. The saved change
  and queue both roll back; request success never reports a committed save.
  This repeats one of the fifteen cases, rather than adding another case.
- `node node_modules/eslint/bin/eslint.js app/os/writing-sync-model.js app/os/writing-store.ts tests/writing-sync.test.mjs tests/writing.browser.mjs`:
  passed without warnings, `outputs/writing-sync-lint.log`.

### Attempts and remaining work

Initial mobile tests used an incorrect history selector and clicked before the
normal-motion flip settled; corrected to open the actual row after settling.
Initial failure injection also interrupted the draft commit instead of the
saved change. Existing quota tests assumed every value in the writing store
was a ledger; they now target only ledger-shaped values. The account-switch
case exposed an uncaught second abort after the scope had already aborted the
transaction; callbacks now return when the captured scope is no longer current.
Two unused-variable lint warnings were removed. Final checks above ran after
the source fixes. No measured performance issue justified optimization.

No UI/CSS/geometry token changed; no new geometry measurements are claimed.
The browser acknowledges local synthetic receipts only: no remote authentication,
Supabase transport/RLS, actual server version arbitration, two-device conflicts,
initial inventory, prior-writing import or backup/recovery is certified. Drafts
remain local; a future transport must honor deletion tombstones rather than
recovering removed content from an old pending reference. Technical queue
receipts do not expire automatically. Server/deletion/backup retention and stale
device suppression require reviewed implementation. Hosted/physical-device,
other-browser, Vinext and broad-suite gaps remain, along with earlier unrelated
warnings. Next: bounded server ownership/access and transport proposal.

## Protocol prospective wording (2026-11-05)

Developer approved next-Circle-day term changes, dated history, tests and owning
records. Branch `paing-branch`, HEAD `ccdbe77`; pre-existing 31 tracked changes
and ten untracked paths preserved. No owner data or remote services used. The
previously recorded defect was phase summaries reading current item text for
earlier days. Independent immutable snapshots now resolve each day's agreement.
Edits/additions/clearing start next local Circle day at 06:00; the front retains
today's terms and the editor shows pending words. History separates intervals
and counts; each day's outcome uses its required terms or saved seal. An early
ending before 06:00 stays on the finished Circle day. Unticked optional terms
remain visible. Legacy baselines are observed without backdating; available
seal/completion words are used and missing originals are explicitly unavailable.

Checks:

- `node --test --test-reporter=dot tests/protocol-wording.test.mjs tests/protocol-home.test.mjs tests/circle-os-model.test.mjs tests/account-scope.test.mjs`:
  **96/96 passed**, `outputs/protocol-wording-model.log`. Nine new cases cover
  repeated edits, additions/removals, interval counts, immutable existing
  evidence, legacy words/optional terms, closed-phase guards, 06:00/early ending,
  normalization and both stale-merge directions.
- `node --test --test-reporter=tap --test-name-pattern="Protocol wording|Protocol finished|Protocol past phases|shared App Box geometry" tests/writing.browser.mjs`:
  **8/8 passed**, `outputs/protocol-wording-verified-browser.log`. Actual
  components in isolated Chromium, synthetic account/storage, Bangkok timezone,
  360x667/390x844, reduced/normal motion, blocked external traffic. Actual edits
  retain today's tick, save offline, reload pending words and show dated
  read-only history; existing finished/bounded-history cases also pass. Harness
  assertions found no uncaught page errors or backend/AI requests.
- `node node_modules/next/dist/bin/next build`: passed including types/static
  generation; `outputs/protocol-wording-verified-build.log`.
- Targeted ESLint on `circle-os-model.js`, `protocol-page.tsx`,
  `protocol-wording.test.mjs`, `circle-os-model.test.mjs` and
  `writing.browser.mjs`: passed; `outputs/protocol-wording-lint.log`.
- Resting Note/Thoughts/Habit/Protocol frames **346px**, Pages **344px**, header
  gaps **48px**. History ceilings **400.19px**/**480px**, one Body scroller,
  **44x44px** Remove targets, **10.39px** row/removal gaps, no horizontal overflow.
  Inspected `outputs/protocol-wording-360.png` and
  `outputs/protocol-wording-390.png`. No CSS/shared geometry tokens changed.

Initial checks needed the new empty-map migration assertion, a wait for the
animated tick's deferred commit before Edit, and a count selector excluding
date labels. Corrected tests pass. Early-end Circle-day, snapshot-order and
legacy sealed-day baseline refinements were tested again in the final runs.
An intermediate four-case
selection overlaps the final eight; it is not extra coverage. Screenshots also
scroll to the later wording when needed. Product code stayed fixed during the
final selection.

No measured issue justified optimization. Independent snapshot merging retains
history against stale runs; it does not solve concurrent editable-run conflicts
or certify real sync/acknowledgements. Physical-device/hosted use, other browsers,
real sync/recovery, Vinext and broad checks remain unverified. Existing
ResizeObserver/Week/beta gaps remain open. Historical phase names/goals and
past-day corrections remain separate. Next: developer phone use across a real
Circle-day boundary.

## Contextual chapter review cleanup (2026-11-05)

The developer approved removing the standalone Chapter History control and
visible version labels. Finished steps and completed Quests' View history keep
the shared reader. Removed only that header markup, its two scoped CSS rules
and version text in the reader/list. Original run/version references, exact
definition lookup, stored questions/answers and setup/replay guards remain.
Branch `paing-branch`, HEAD `ccdbe77`; all existing work is preserved, with no
new source paths, staging, commit, deployment, import or remote changes.

- `node --test tests/chapter-history.test.mjs tests/quests.test.mjs`:
  **12/12 passed**, exit 0. Existing immutable/version-specific read and setup
  evidence cases are preserved. Log: `outputs/quest-history-cleanup-model.log`.
- `node --test --test-reporter=tap --test-name-pattern="Chapter history|Completed Quests|shared App Box geometry" tests/writing.browser.mjs`:
  final **6/6 passed**, exit 0. Actual components/stores/CSS, isolated synthetic
  accounts, external requests blocked, Bangkok timezone. At 360x667/390x844 with
  reduced/normal motion: standalone control absent; contextual lists/detail
  contain no version labels; saved paragraphs/publication instants, original
  missing-question fallback, false/zero handling, unchanged domain records/
  evidence/outbox/writing ledger, Back to the same non-first Quest, reload,
  offline reading, account isolation, long-record resize, finished Quest review
  and genuine unfinished launch passed. Fixtures keep repeated/internal versions
  while entering only through the now-retained View history action.
  Log: `outputs/quest-history-cleanup-browser-final.log`.
- Resting Note, Deep Thoughts, Habit and Protocol still measure **346px** with
  **48px** header gaps at both widths. The reader keeps the 48px anchor, no
  horizontal overflow and downward growth without inner scrolling. Inspected
  `outputs/chapter-history-390.png` after version-label removal.
- `node node_modules/eslint/bin/eslint.js app/os/mirror/page.tsx app/os/chapter-history-page.tsx tests/writing.browser.mjs`:
  clean, exit 0. Log: `outputs/quest-history-cleanup-lint-final.log`.
- `node node_modules/next/dist/bin/next build`: passed including TypeScript and
  static generation. Log: `outputs/quest-history-cleanup-build.log`.

The first selection passed five of six. The normal-motion case tried to select
a step before the deferred View history button/flip had settled. The fixture
now waits for the list to appear, then for shared settling; the final selection
passed without another runtime change. Existing ResizeObserver notifications
remain visible. No shared tokens, engine, model/write/merge path, publication
content, IDs, budgets or 06:00 attribution changed. No measured performance issue
justified optimization. Physical-phone/hosted use, real sync/recovery, other
browsers, Vinext and broad checks remain unverified; prior independent warnings
remain. Next: developer phone review of the cleaner Quest header and saved-answer
reader. A broader all-chapter archive is deferred.

## Chapter History and Quest setup review (2026-11-05)

The developer approved read-only Chapter History, then separately approved the
reported Quest fixes: reusable View/Hide, existing setup status, finished-step
answer reading, complete-Quest View history and affected setup/pinning guards.
They confirmed the preceding Athena Reading History on their phone. Branch
`paing-branch`, starting HEAD `ccdbe77`; all 27 changed tracked and seven
untracked paths present at implementation start are preserved. Three new
source/test files are added. Nothing staged, committed, deployed, imported or
changed remotely; no personal records were used as fixtures.

Global Chapter History reads completed answer-bearing runs, preserving repeated
runs/versions. Stored question/display snapshots win; only exact original
definitions may fill missing prompts, and conflicting/missing definitions never
borrow newer text. Quest-specific History also represents completed setup with
no saved answers, without manufacturing a chapter record/date/version. Shared
App-back preserves catalogue position and locks outer travel while reading.

Unfinished Quests keep View/Hide through the existing reusable button setting.
Complete Quests offer View history; completed steps open readers. The shared
status check reads named active Habits, both Log routine answers, corresponding
nonempty declarations and audience-allowed completed replacement first-use
publications at their original version. An unlocked App, draft Habit, partial
Log answers or unrelated record does not complete a step. Habit/Log surfaces
share this status and suppress duplicate setup; stale Quest pins are cleared.
Ordinary reflections/Week setup/reviews still need their own completed runs;
existing access gates and named Workshop/weekly doors remain.

Checks:

- `node --test tests/chapter-history.test.mjs tests/quests.test.mjs tests/first-use-setup.test.mjs tests/chapter-engine.test.mjs tests/habit-identity.test.mjs`:
  **51/51 passed**, exit 0. New cases cover exact/missing/conflicting definitions,
  snapshots, repeated runs, clone-isolated reads, false/zero/array/blank values,
  unknown dates, actual setup evidence, insufficient/unrelated evidence,
  first-use App/version/audience proof and actual completed-run links.
  Log: `outputs/chapter-quest-model-verified.log`.
- `node --test --test-reporter=tap --test-name-pattern="Quest setup status|Completed Quests|Chapter history" tests/writing.browser.mjs`:
  final **6/6 passed**, exit 0. Actual product components/stores/CSS in isolated
  synthetic accounts, Bangkok timezone, external requests blocked, at
  360x667/390x844 with reduced/normal motion. Three consecutive View/Hide cycles,
  Habit/Log Already set up without fabricated answers, finished Quest History,
  genuine unfinished launch, stale Habit/Log pin rejection, exact saved answers,
  versioned/repeated runs, missing originals, unchanged domain records/evidence/
  outbox/writing ledger, return to a non-first Quest/reload, account isolation,
  actual offline reading and long 26-answer detail/resize passed.
  Log: `outputs/chapter-quest-browser-delivery.log`.
- Screenshot review then aligned only the new header control with the existing
  topic/counter. After this scoped CSS fix,
  `node --test --test-reporter=tap --test-name-pattern="Quest setup status|shared App Box geometry" tests/writing.browser.mjs`:
  **4/4 passed**, exit 0. Rechecks the new control and all three toggle cycles,
  setup/status readers and stale pins at both widths. Four resting Note, Deep
  Thoughts, Habit and Protocol frames remain **346px** with **48px** header gaps.
  Chapter History detail also retains the 48px anchor. Long detail grows past
  480px without inner scrolling or horizontal overflow. Log:
  `outputs/chapter-quest-header-final.log`. The selections overlap; do not add
  their counts as unique coverage.
- `node node_modules/eslint/bin/eslint.js app/os/quests.js app/os/quests.d.ts app/os/chapter-history.js app/os/chapter-history-page.tsx app/os/mirror/page.tsx app/os/circle-os-shell.tsx tests/chapter-history.test.mjs tests/quests.test.mjs tests/writing.browser.mjs`:
  final direct invocation clean, exit 0. The earlier state-in-effect error was
  fixed by removing an unnecessary state update; the effect now synchronizes
  only the stale pin in storage.
- `node node_modules/next/dist/bin/next build`: final production rebuild after
  header alignment passed, exit 0, including TypeScript and static generation.
  Log: `outputs/chapter-quest-build-delivery.log`. The preceding JS/types build
  also passed in `outputs/chapter-quest-build-verified.log`.
  Builds use the installed Next CLI because the previous npm-launcher trust
  problem remains; no trust settings changed.
- Inspected `outputs/chapter-history-390.png`, `outputs/chapter-history-360.png`,
  `outputs/quest-setup-390.png` and `outputs/completed-quest-history-390.png`.

Attempts: old source-string assertions needed matching updates for dynamic
classes and the new action branch; behavioral assertions were retained/added.
The first new Quest browser selection used Log in a selector although that
chapter's displayed title does not contain Log; corrected to its manifest step.
An earlier ten-case regression selection passed before the final pin/publication
cleanup. A later affected run passed five of six, timing out on full-load reload
under concurrent build load; DOMContentLoaded plus the existing ready signal
passed the complete final six-case run. No application change was made for that
timeout. Existing ResizeObserver notifications remain visible. A redirected lint
attempt returned failure without diagnostics; the direct final command passed.
No measured performance issue justified further optimization.

No published chapter/reading words, IDs/versions, budgets, 06:00 attribution,
App access gates, personal evidence, sync/merge protocol or shared geometry/
type/gap tokens changed. Navigation positions may persist through their existing
engine; clearing a stale Quest pin is intentional navigation cleanup, not a
personal-record write. Physical-phone/hosted use, real sync/recovery, offline
network reload, Vinext and broad tests/lint remain unverified. Previous Week
source-test failures and other independent gaps remain. Next: developer phone
review of Chapter History, repeated View/Hide and completed/setup Quest steps.

## Read-only Athena Reading History (2026-11-05)

Approved source/UI/tests and owning-record slice after read-only audit. The
developer confirmed the preceding Week History on their phone; that is lived
acceptance, not new hosted/cloud certification. Branch `paing-branch`, starting
HEAD `ccdbe77`; all 24 changed tracked and six untracked paths at implementation
start are preserved. One new component is added; existing Mirror/CSS, model and
browser tests and the approved design/architecture/decision/continuity records
are updated. Nothing staged, committed, deployed, imported or changed remotely.

The Athena cover label opens dated saved editions, then their saved cover and
three prose parts. Missing parts say No saved words for this part; unknown dates
say Date not recorded. Shared App-back returns through History to current cover,
and outer travel stays locked to that slot while open. The current four Pages,
reply flow, authored-edition semantics and 60-edition bound remain unchanged.

Verification:

- `node --test tests/athena-memory.test.mjs tests/athena-alignment.test.mjs`:
  **39/39 passed**, exit 0. Added a pure-read case proving old sections/unknown
  dates stay separate from live derived content, and read-model mutation cannot
  alter input memory. Existing immutable/union/bounded-edition checks passed.
  Log: `outputs/athena-history-model.log`.
- `node --test --test-reporter=tap --test-name-pattern="Athena history|real Reflect reading reply|shared App Box geometry" tests/writing.browser.mjs`:
  final **7/7 passed**, exit 0. Isolated actual components/stores/CSS, synthetic
  accounts, external requests blocked, Bangkok timezone. At 360x667/390x844 with
  reduced/normal motion: dated and undated editions, exact old paragraphs,
  absent sections without current prose/derived fallback, keyboard/touch, 44px
  targets, unchanged memory/profile/chapters/evidence/outbox/writing ledger,
  return to current cover, reload, actual offline reading after load, account
  switching, empty archive, all 60 retained rows and long 28-paragraph detail
  through resize. The existing reading-answer Send/source case also passed.
  Log: `outputs/athena-history-browser-final.log`.
- Four resting frames (Note, Deep Thoughts, Habit, Protocol) remain **346px**
  with **48px** header gaps at both widths. History retains the 48px anchor,
  no horizontal overflow and natural downward growth without inner scrolling.
  Long detail measured 2509.67px at both widths. Inspected
  `outputs/athena-history-360.png` and `outputs/athena-history-390.png`.
- `node node_modules/eslint/bin/eslint.js app/os/athena-history-page.tsx app/os/mirror/page.tsx tests/athena-memory.test.mjs tests/writing.browser.mjs`:
  clean, exit 0. Log: `outputs/athena-history-lint-final.log`.
- `node node_modules/next/dist/bin/next build`: passed including types and static
  generation. Log: `outputs/athena-history-build.log`. Used the installed Next
  CLI because the prior slice established an NVM trust block on the npm launcher;
  no trust settings were changed.

Attempts: initial seven-case browser selection passed five; two new cases
sampled a 44px cover target during entrance motion. Waiting for shared frame
settling and tolerating subpixel rounding fixed the test; no runtime fix was
needed. Both affected cases then passed and the final seven-case selection
passed after adding 60-row coverage. Existing ResizeObserver notifications
remain visible. No measured performance issue justified optimization.

No shared geometry/type/gap tokens, publication budgets, chapter/reading words,
06:00 rule, persistence/merge protocol or account scope changed. This is access
to existing local editions, not live generation, full server archive paging,
safe sync or backup. Physical-phone/hosted use, offline network reload, real
sync/recovery, Vinext and broad tests/lint remain unverified. The prior two Week
source-test failures and other independent gaps remain. Next: developer phone
review of Athena Reading History.

## Read-only Week History (2026-11-05)

The developer approved the concrete read-only Week History slice after a source
audit, and confirmed the preceding past Log editor/caret behavior on their
phone. That confirmation is developer-reported acceptance, not a new automated
device check. Branch `paing-branch`, starting HEAD `ccdbe77`; 24 changed tracked
paths and three untracked paths present at implementation start are preserved.
Nothing staged, committed, deployed, imported or changed remotely.

New `week-history.js` and `week-history-page.tsx` read existing weekly goals,
linked tasks and saved reviews. Week's label opens the list, then a detail;
shared App-back returns to History then current Week. Blank/current/future or
invalid weeks stay out; goals-only/review-only weeks remain. Archived and
missing task links are retained honestly. Goal/task words are current saved
values, not reconstructed historical snapshots. Actual review recording time
is formatted locally while its exact instant remains in the time element.

Final checks:

- `node --test tests/week-history.test.mjs tests/week-review.test.mjs tests/goal-model.test.mjs`:
  **22/22 passed**, exit 0. Covers selection, invalid/future/current weeks,
  incomplete/missing/archived links, pure reads, normalized JSON reload and
  existing goal/review behavior. Log: `outputs/week-history-model-final.log`.
- `node --test --test-name-pattern="Week history|shared App Box geometry|Log history grows" tests/writing.browser.mjs`:
  **7/7 passed**, exit 0. Actual product components/stores/CSS in the isolated
  Vite harness, synthetic accounts, blocked external effects, Bangkok timezone.
  At 360x667 and 390x844 (reduced/normal motion), checked saved goals/reviews,
  linked archived steps, keyboard/touch, 44px list targets, unchanged saved
  goals/tasks/weeks/chapters/Protocol/outbox/evidence, reload, return to current
  Week, account switch, actual offline reading after load, 26-week list,
  25 missing links, resize and long downward growth without an inner scroller.
  Includes existing Log-history-to-Week regression. Log:
  `outputs/week-history-browser-final.log`.
- Four resting frames (Note, Deep Thoughts, Habit, Protocol) remain **346px**
  with **48px** header gaps at both widths. History detail retains the 48px
  anchor and no horizontal overflow. Long detail grows beyond 480px with no
  inner scroll panel. Inspected `outputs/week-history-390.png` and
  `outputs/week-history-360.png`.
- `node node_modules/eslint/bin/eslint.js app/os/week-history.js app/os/week-history-page.tsx tests/week-history.test.mjs tests/writing.browser.mjs app/os/circle-os-shell.tsx`:
  clean, exit 0. Log: `outputs/week-history-lint-final.log`.
- `node node_modules/next/dist/bin/next build`: passed including TypeScript,
  static generation and route output. Log: `outputs/week-history-build-final.log`.

Attempts and limits: first 5/5 browser selection passed before recording-time
formatting and longer-history coverage; final seven cases verify the final code.
The first production build found a TypeScript narrowing problem in the missing
task fallback; explicit fallback selection fixed it before the final passing
build. `npm run build:vercel` could not start because NVM distrusts its delegated
npm entrypoint; the build used the installed Next CLI directly without changing
trust settings. Initial wider Week selection passed 39/41, including all new
selector cases; the two recorded `week-app.test.mjs` source assertions still
fail (CRLF-sensitive font-ready regex and editable-line CSS expectation).
No unrelated test/engine fixes were made. Existing ResizeObserver notifications
remain visible. No measured performance issue justified optimization.

No shared geometry/type/gap tokens, chapter/reading versions, attribution/06:00
rules, review write/merge semantics or persistence protocol changed. Physical
phone/hosted Week History, real sync/recovery, offline network reload, Vinext
and broad suite/lint remain unverified. Weekly correction/versioning, historical
goal/task wording, chapter answer review and shared day review remain separate.
Next: developer phone review of Week History.

## Past Log caret-only focus (2026-11-05)

The developer requested removal of the orange writing-field box while keeping
the cursor, then approved the scoped CSS, existing browser checks and records.
Added `outline: 0` only to past-Log correction textareas. Other focus indicators,
caret behavior, borders, sizing and saving retain their behavior. All existing
working-tree changes are preserved; nothing staged, committed or deployed.

- `node --test --test-name-pattern="Log corrections save" tests/writing.browser.mjs`:
  final **2/2 passed**, exit 0, at 360x667/390x844 with reduced/normal motion.
  Both writing fields stay focused, have no outline and keep a visible caret
  color. Actual Tab/Shift+Tab navigation retains Cancel's keyboard focus ring.
  The same journeys verify typing, Save/Cancel, reload, offline saving and
  unchanged/legacy no-ops. Log: `outputs/log-caret-browser-final.log`.
- `node node_modules/eslint/bin/eslint.js tests/writing.browser.mjs`: **clean**,
  exit 0. Log: `outputs/log-caret-lint-final.log`.
- Inspected the updated `outputs/log-correction-editor-390.png`.

The initial two cases failed only on the button focus assertion: programmatic
focus after pointer use did not activate `:focus-visible`. The check now uses
real keyboard navigation; no further runtime change was needed. No geometry,
font or gap changed, so no new geometry measurements are claimed. Model/build
checks were not repeated for this outline-only CSS follow-up. Existing
ResizeObserver and hosted/physical-device/sync gaps remain. Next: developer
confirmation of caret-only focus on the affected device.

## Past Log text corrections (2026-11-05)

The developer confirmed the preceding History on their device, then approved
the bounded text-correction proposal: domain/merge rules, shell types/wiring,
history editor, scoped styling, tests, Page standard, architecture, decisions
and evidence/continuity records. Branch `paing-branch`, HEAD `ccdbe77`; the
22 pre-existing changed tracked paths and three untracked paths remain
preserved/refined within scope. No staging, commit, deployment, import or
remote configuration/personal-record changes.

Tapping a saved past activity/moment opens one text editor. Save changes
accepts activity/moment words; Cancel returns without a write. Original date,
time range, entry ID, first-recorded time and unknown metadata remain fixed.
Legacy notes are converted only by an accepted change; unchanged multiline
legacy words keep their original representation. Actual correction time and
exact before/after snapshots accumulate in `days[dateKey].logCorrections`.
A saved clearing retains its dated empty block in the receipt, while active
timeBlocks excludes it. Normalization/merge suppress older matching blocks;
Week/Reflect readers therefore do not count cleared time. Stale editors cannot
overwrite a newer change. Time/date changes and new past entries are not added.

### Checks and results

- Baseline `node --test tests/log-history.test.mjs tests/circle-os-model.test.mjs`:
  **66/66 passed**. Log: `outputs/log-corrections-baseline.log`.
- Final `node --test tests/log-history.test.mjs tests/log-app-box.test.mjs tests/circle-os-model.test.mjs`:
  **78/78 passed**, exit 0. Log: `outputs/log-corrections-model-final.log`.
  Covers before/after immutability, unchanged dates/ranges/metadata, unknown
  legacy times, revisions/queue, stale/missing/current/future/invalid targets,
  non-increasing timestamps, no-op/replayed saves, accumulating receipts,
  clearing/normalization/stale merge in both directions, zero cleared-time
  totals, a genuinely newer edit, and unchanged multiline legacy content.
- Broader `node --test --test-name-pattern="Log corrections|Log history|shared App Box geometry" tests/writing.browser.mjs`:
  **10/10 passed** before the final legacy comparison fix. These include the
  four preceding History journeys plus four correction/two geometry cases.
  Log after the clearing fix: `outputs/log-corrections-browser-final.log`.
- Final affected `node --test --test-name-pattern="Log corrections|shared App Box geometry" tests/writing.browser.mjs`:
  **6/6 passed**, exit 0. Log: `outputs/log-corrections-browser-verified.log`.
  Existing actual-component Vite harness, isolated synthetic accounts, Bangkok
  timezone, Chromium at 360x667/390x844, reduced/normal motion, blocked external
  requests. Save/cancel/reload, unchanged saves and multiline legacy no-ops pass
  at both widths. A 360px save and clearing use actual offline browser mode;
  network reload occurs after reconnecting to the local harness. Stale changes
  show an alert and disable Save without overwriting; account switching closes
  the draft and preserves only the owner's saved entry. Clearing both original
  and legacy entries retains two receipts, zero active blocks, and stays empty
  through stale merge and reload. Counts overlap the broader run.
- Note, Deep Thoughts, Habit and Protocol frames still measure **346px**, Pages
  **344px**, header gaps **48px** at both widths. No shared geometry/type tokens
  changed. Inspected the mobile editor screenshot, saved as
  `outputs/log-correction-editor-360.png` / `outputs/log-correction-editor-390.png`.
- `node node_modules/eslint/bin/eslint.js app/os/log-history.js app/os/log-history-page.tsx app/os/circle-os-shell.tsx app/os/circle-os-model.js tests/log-history.test.mjs tests/writing.browser.mjs`:
  **clean**, exit 0. Log: `outputs/log-corrections-lint-verified.log`.
- `node node_modules/next/dist/bin/next build`: **passed**, exit 0, including
  TypeScript/static generation after all runtime fixes. Log:
  `outputs/log-corrections-next-verified.log`. Vinext/broad suite/lint not repeated.

### Attempts, invariants and limits

The initial 76 model/structure and ten browser cases passed. Review then found
that retaining cleared blocks in active timeBlocks would still count their
duration in existing summaries. The dated empty value now stays in the receipt;
normalization and merge prevent stale restoration into active blocks. Added
summary/newer-edit regression coverage passed with 77 checks and ten browser
cases. A targeted multiline-legacy no-op test then failed against the old
comparison (`outputs/log-corrections-legacy-baseline.log`). Shared visible-word
comparison now prevents an unnecessary correction or a pending editor; the
final 78 checks and affected six-case rerun pass. No source change followed.

No measured performance problem justified optimization. Immutable chapters and
authored readings, the 06:00 boundary, account epochs and original date/time
attribution remain intact. This is the existing local queue/timestamp merge,
not the planned Supabase durable-operation/conflict system. Physical-device
correction use, hosted/real sync acknowledgements, recovery and offline network
reload remain unverified. Previously recorded ResizeObserver notifications
still appear in the harness; existing checks report no external backend calls
or uncaught page errors. Other prior unrelated verification gaps remain.
Next: developer use/review of the past-entry editor.

## Read-only Log history (2026-11-05)

The developer approved the audited read-only slice, exact source/test/record
scope and correction of the stale Log scrolling sentence in the Page standard.
Branch `paing-branch`, starting HEAD `ccdbe77`; all 15 pre-existing changed
tracked paths preserved. No staging, commit, deployment, personal-data edits,
external records, database changes or sync implementation.

The Log label opens History through `useAppBack`, within the existing daily
SwipeSession slot. All past dates with saved titles, activities or moments
appear newest first. Empty/range-only generated days, today and future plans
are excluded. Day reading shows assigned dates and saved block times/content,
including legacy `activity`/`note`, in 06:00 order. Title-only days remain
readable. Today's routine never fills historical gaps. Back returns to History
then today; Week remains available from today. Both history surfaces grow
downward, reading the existing account records without writing another store.

### Checks and results

- Baseline `node --test tests/log-app-box.test.mjs`: **4/4 passed** before edits.
- Final `node --test tests/log-history.test.mjs tests/log-app-box.test.mjs`:
  **7/7 passed**: three behavioral model cases and four existing structure
  checks. Covers filtering, old dates, title-only content, legacy notes,
  moments-only entries, non-hour times, midnight ordering, nonmutation,
  assigned date labels and the local 06:00 boundary.
- Final `node --test --test-name-pattern="Log history|shared App Box geometry" tests/writing.browser.mjs`:
  **6/6 passed**, exit 0. Actual components/CSS/stores in the existing Vite
  harness; isolated synthetic accounts, Bangkok timezone, mobile Chromium,
  360x667/390x844, reduced/normal motion and blocked external traffic.
  Covers 20 dates reaching back to 2020, sorting, empty/title-only days,
  activities/legacy moments, no editing/Now controls or routine suggestions,
  no Week swipe from history, unchanged days/outbox/evidence revisions,
  back navigation, reload, Now return, account switching and offline reading
  after an online harness reload. A 24-block long day grows naturally, reaches
  its last moment, resizes across 360/390px without an inner scroller or
  horizontal overflow, accepts keyboard/touch, and returns to Week.
- History's settled header-to-heading gap is **48px** at both widths; list
  controls retain **44x44px** or larger targets. Note, Deep Thoughts, Habit and
  Protocol rest at **346px** frames, **344px** Pages and **48px** header gaps.
  Long Log content grows beyond 480px without an inner scroller.
- `node node_modules/eslint/bin/eslint.js app/os/log-history.js app/os/log-history-page.tsx app/os/circle-os-shell.tsx tests/log-history.test.mjs tests/log-app-box.test.mjs tests/writing.browser.mjs`:
  **clean**, exit 0. Final log: `outputs/log-history-lint-final.log`.
- `node node_modules/next/dist/bin/next build`: **passed**, exit 0, including
  TypeScript/static generation after the final runtime edits. Log:
  `outputs/log-history-next.log`. No Vinext build or broad suite/lint repeated.
- Inspected `outputs/log-history-day-390.png` after the header correction.
  Final browser log: `outputs/log-history-browser-final.log`.

### Attempts and limits

The initial five-case selection passed before final refinements. Screenshot
review found extra space from an in-flow 44px label; the scoped control now
uses the existing out-of-flow header pattern. The next selection passed 5/6:
the 360px measurement sampled a 29px gap during shared frame growth. The check
now waits across queued resize animations and polls the settled 48px gap.
The affected two-case rerun and final full six-case run passed without further
runtime changes. Counts overlap.

The harness still emits the previously recorded ResizeObserver notifications;
their cause is not diagnosed or fixed here. Its existing checks report no
external backend traffic or uncaught page errors. Physical-device/hosted use,
real sync/recovery, offline network reload and DST/travel attribution migration
remain unverified. Existing date keys are read directly; unknown historical
timezone/occurrence metadata is not invented. Past-day editing needs separate
correction-time review. No measured issue justified further optimization.
Shared tokens, immutable chapters/readings and persistence behavior are unchanged.

The developer separately reports Past phases presentation, placeholder,
Continue/Routine-idle and Reflect-swipe concerns resolved in use. These are not
fresh regression checks in this selection. Grey-input-box confirmation and
other independent gaps remain. Next: developer device review of Log History.

## Tighter past-phase spacing (2026-11-03)

The developer approved matching past-term and Remove spacing to the page's
existing roughly 10px rhythm. Branch `paing-branch`, HEAD `a4cd328`; all 16
already-modified paths preserved. Runtime edits are scoped CSS: record-local
0.65rem spacing, no read-only row touch minimum/padding, and a top-aligned Remove
label with a retained 44x44px target. Existing browser checks and owning records
updated; no model/personal-data/remote/staging/commit/deployment changes.

Final checks:

- `node --test --test-name-pattern="Protocol finished|Protocol past phases|shared App Box geometry" tests/writing.browser.mjs`:
  **6/6 passed**. Actual components/CSS, isolated synthetic accounts, Bangkok
  time, blocked external requests, 360x667/390x844 and reduced/normal motion.
  Existing history tests now measure all 12 records' term/Remove gaps, read-only
  row heights, label alignment and touch targets. Also verify two-tap Remove
  confirmation/archive without deleting completion evidence, touch/wheel scroll,
  resize, reload, unchanged counts, fixed Header/Footer and return to a running
  phase. No new standalone test suite or unrelated model checks were added.
- Both widths measure **10.390625px** between terms and before Remove. Read-only
  rows are **20.625px** tall; Remove is **44x44px** and its visible label begins
  **2px** below its top. Long-history frames remain **400.1875px** at 360x667 and
  **480px** at 390x844 with one Body scroller. Body overflow is 2340px/2260px for
  the 12-record fixtures; Header/Footer remain fixed when scrolling.
- Note, Deep Thoughts, Habit and Protocol resting frames remain **346px**, Pages
  **344px**, header gaps **48px** at both widths. Shared geometry/type/gap tokens
  are unchanged.
- `node node_modules/eslint/bin/eslint.js tests/writing.browser.mjs`: **clean**.
- `node node_modules/next/dist/bin/next build`: **passed**, including TypeScript
  and static generation. The model suite, broad lint and Vinext build were not
  repeated for this scoped CSS refinement; affected runtime/geometry journeys
  and the Next production target were selected. Whitespace and added local
  links/fragments passed.
- Inspected `outputs/protocol-history-bounded-top-390.png`: compact term and
  Remove spacing is visible, with existing summary/count/divider rules retained.

Attempts: the initial run passed 5/6 but the normal-motion test tapped Phases
while its App-back transition was still active. It now waits for that transition
to finish. A rerun also sampled the frame before ResizeObserver began its growth
animation and compared it with the settled scrolled frame. The test now waits
two animation frames and for the frame's current animations to finish before
recording fixed positions. The final 6/6 run passed with no additional runtime
fix. These are timing corrections to the verification setup, not new motion
behavior. No measured issue justified further optimization.

Physical-device/hosted/sync verification, historical term versions, prior
unrelated bug/test gaps and the original grey-input-box confirmation remain
separate. Next is developer use/review of the tighter past-phase list.

## Bounded Protocol past phases (2026-11-03)

### Approved scope and baseline

The developer approved the proposal to bound expanded Past phases like Note,
keep full phase summaries, shorten term counts and remove white term-row lines.
Branch `paing-branch`, HEAD `a4cd328`; 15 already-modified tracked paths preserved.
The preceding verified history grew to 819.56px on a short phone without scrolling.
No personal data, remote configuration, staging, commits or deployment.

### Delivered behavior

The shared existing bounded-page CSS now also matches Protocol home while Past
phases is open. Its frame uses the same 480px/60dvh ceiling and shared minimum;
only Body scrolls, with Header and Footer outside the scroll area. Direct Body
children retain their intrinsic height rather than shrinking to fit. Closing
Past phases removes that bound. Draft/running term Pages retain natural growth.

Full `1 of 7 days kept` summaries stay under titles. Individual terms display
`1/7` and `0/7`, with white row borders removed and between-phase separation kept.
No model, stored record, count formula or correction permission changes. DESIGN,
Page standard and the decision log record the approved history-only exception.

### Checks and measurements

- `node --test --test-reporter=dot tests/protocol-home.test.mjs tests/circle-os-model.test.mjs tests/habit-spacing.test.mjs`:
  **82/82 passed**, covering phase read models, finished-record protection and
  existing model/spacing behavior.
- `node --test --test-name-pattern="Protocol finished|Protocol past phases|Protocol term inputs|shared App Box geometry|real Habit and Protocol rows" tests/writing.browser.mjs`:
  **10/10 passed**. Actual components/CSS with synthetic isolated accounts,
  Bangkok time and blocked external traffic. Retains input-scrollbar and
  running-row regression checks alongside the new bounded history journeys.
- `node --test --test-name-pattern="Protocol past phases" tests/writing.browser.mjs`:
  **2/2 passed** after removing an unused test alias and adding the active-phase
  history/return check. These overlap the 10 cases. Checks include empty/collapsed
  rest, 12 finished/early-ended phases, exact 1/1/0/1/1/7/0/7 text, no white row
  borders, wheel and CDP touch scrolling, last-record reachability, fixed Header/
  Footer, close/reopen, resize to 560px height, reload and unchanged saved records.
  The 390px case also opens history behind an active eight-term phase and returns
  to its naturally growing running Page. Both reduced and normal motion used.
- `node node_modules/eslint/bin/eslint.js app/os/protocol-page.tsx tests/writing.browser.mjs`:
  **clean** after removing the unused test alias.
- `node node_modules/next/dist/bin/next build` and
  `node node_modules/vinext/dist/cli.js build`: **both passed** on the final
  application changes. Next includes TypeScript/static generation. Vinext's
  route-classification notice and a plugin-timing advisory remain build output,
  not runtime failures. Whitespace and added local links/fragments were checked.
- At 360x667: expanded frame **400.1875px**, Body **210px**, Header offset **23px**,
  Footer offset **300.1875px**. At 390x844: frame **480px**, Body **290px**, Header
  offset **23px**, Footer offset **380px**. Exactly one inner scroller, no
  horizontal overflow. A wheel scroll moves Body by 260px without moving either
  fixed area. Empty/collapsed frames remain **346px**. At 560px viewport height,
  the shared minimum wins and the frame remains 346px.
- Resting Note, Deep Thoughts, Habit and Protocol frames remain **346px**, Pages
  **344px**, header-box gaps **48px** at 360/390px. Real Habit/running Protocol
  rows still grow naturally with no inner scroller. Shared geometry/type/gap
  tokens unchanged.
- Inspected `outputs/protocol-history-bounded-top-390.png` and
  `outputs/protocol-history-bounded-390.png`: title/summary/count hierarchy stays
  readable, white row dividers are absent and the footer remains visible at the
  bottom of the list. A short-phone screenshot is also retained at
  `outputs/protocol-history-bounded-360.png`.

### Limits and next action

The first lint run identified an unused test-only alias; it was removed and lint
and both affected browser cases passed again. No application failure required a
follow-up fix, and no measured issue justified additional optimization. This
reuses existing bounded Page rules instead of introducing a separate scroller.

Physical devices/native keyboards, hosted sessions, real cloud sync and beta
readiness remain unverified. Historical term versions and other prior bug/test
gaps remain separate. The earlier grey-box cause still needs developer
confirmation. Next is developer use/review of Past phases. Earlier entries retain
their unique evidence, with unbounded finished-history rules superseded here.

## Protocol simplification and input scrollbars (2026-11-03)

### Approved scope and behavior

The developer approved hiding the small grey box on the term input and requested
removal of Correct last day as unnecessary. Branch `paing-branch`, HEAD `a4cd328`,
with 15 modified tracked paths at startup. Existing Habit/history work is
preserved. No personal data, remote configuration, staging or deployment.

Removed the correction action/editor, its transient navigation/state, shell
props/callback and dedicated model draft/write functions. Finished-phase terms
remain read only; running-day ticks and phase creation still work. Existing
correction receipts remain accepted by normalization and merge for compatibility.
Both Protocol term kinds share scoped native-scrollbar suppression; content
sizing and multiline input remain.

### Checks and measurements

- `node --test --test-reporter=dot tests/habit-identity.test.mjs tests/habit-spacing.test.mjs tests/circle-os-model.test.mjs tests/protocol-home.test.mjs tests/account-scope.test.mjs tests/first-use-setup.test.mjs tests/phases.test.mjs`:
  **120/120 passed** after the final cleanup. Includes completed/archived/date
  guards, immutable finished results through reload/merge, retained older receipts,
  ordinary running-day edits and the pre-existing Habit/account/setup checks.
- `node --test --test-name-pattern="Protocol finished|Protocol term inputs|shared App Box geometry|real Habit and Protocol rows" tests/writing.browser.mjs`:
  **9/9 passed** after final cleanup. Actual components/CSS with synthetic
  account/storage, blocked external requests and Bangkok time. Mobile history
  checks use 360/390px with reduced/normal motion. Input checks use 360/390/1280px,
  verify empty/short/wrapped text, phase creation, reload and a running-day tick.
  The 1280px case uses the harness's touch/mobile context at a wide viewport;
  it is not physical desktop-browser certification.
- Targeted ESLint on model, shell, Protocol page and the three changed test files:
  **no errors**, existing `renderChapterTemplate` unused-import warning only.
- `node node_modules/next/dist/bin/next build` and
  `node node_modules/vinext/dist/cli.js build`: **both passed** after final cleanup.
  Next includes TypeScript/static generation. Vinext retains its existing
  route-classification notice. No deployment/runtime certification is inferred.
- `git diff --check`: passed with existing LF/CRLF warnings. Local links/fragments
  in the updated sections were checked; historical evidence remains below.
- Four resting frames remain **346px**, Pages **344px**, header-box gaps **48px**
  at 360/390px. Wrapped input grows from **20px to 60px** on mobile with equal
  client/scroll heights and no horizontal overflow. Wide inputs grow to 45px
  (required) and 35px (optional). Expanded finished history measures **819.56px**
  at 360x667 with no inner/horizontal scroll and a 48px first-content gap. Real
  Habit/Protocol rows still grow downward. Shared sizing/type/gap tokens unchanged.
- Inspected `outputs/protocol-inputs-390.png`: wrapped terms are fully visible
  and there is no grey box or scrollbar chrome. The baseline isolated browser
  also did not show the reported box; this is not a reproduction of its cause.

### Attempts and remaining limits

The first model run was 119/120: the new compatibility test compared independently
created fixtures whose timestamps differed by one millisecond. Reusing the same
baseline with only its receipt removed fixes the test setup. The first browser
selection was 8/9: its history measurement targeted the nested term list instead
of the first visible standing section. Correcting the measurement yielded 9/9;
the final run after removing leftover correction navigation also passed 9/9.
An initial patch attempt failed verification because PowerShell decoded UTF-8
as a legacy encoding. Re-reading explicitly as UTF-8 allowed the intended patch;
no encoding rewrite is part of this change.

Native scrollbar chrome is the inferred cause of the original grey box, pending
developer confirmation in the affected browser. Physical phones, native
keyboards, hosted sessions and real cloud sync remain unverified. Earlier
ResizeObserver, placeholder, bug 13, past-phase grouping/labels, full prospective
term history and historical Week-assertion gaps remain. No wider correction UI,
stylesheet split, personal migration or deployment is included. No measured
problem justified further optimization.

## Protocol correction protections (2026-11-03)

### Scope and baseline

The developer approved the bounded correction proposal after read-only History
review. Branch `paing-branch`, HEAD `a4cd328`, with 11 pre-existing modified paths
preserved. No personal data, remote configuration, staging or deployment.
The History baseline passed 114 focused tests and 11 actual-component cases.
An in-memory reuse of this browser harness reproduced bug 16 at 360/390px:
one last-day term tap changed 1/1 to 0/1, unsealed the day and survived reload.
Synthetic model probes also accepted malformed/out-of-run dates and archived
targets, and showed later wording replacing earlier wording in phase summaries.
Full prospective term history remains a separate gap.

### Delivered behavior

Past term rows are read only. The latest completed phase opens Correct last day
on its scheduled final date, with selected booleans, Save correction, Cancel
and Phases back. Returning preserves expanded Past phases. Selection/cancellation
does not write evidence. Each accepted correction keeps an immutable receipt
with available wording, actual time and before/after completions/seal. Required
changes explicitly unseal; optional changes preserve the seal. Reticking never
silently reseals. No-op/repeated saves, stale edits, invalid/out-of-run/future
dates and archived targets are rejected. Existing running-day controls remain.

### Final checks

- `node --test tests/habit-identity.test.mjs tests/habit-spacing.test.mjs tests/circle-os-model.test.mjs tests/protocol-home.test.mjs tests/account-scope.test.mjs tests/first-use-setup.test.mjs tests/phases.test.mjs`:
  **123/123 passed**, log `outputs/protocol-correction-model.log`. Covers explicit
  values/no-ops/repeated IDs, stale run/completion changes, target guards, original
  seal/completion retention, optional/required semantics, missing seals, actual
  time versus merge ordering under clock skew, reload and both stale-merge
  directions. Earlier receipts survive later corrections and merges.
- `node --test --test-name-pattern="Habit dated history|new Habit accepts|empty Habit History|Day One v3 Routine task controls|shared App Box geometry|real Habit and Protocol rows|Protocol correction|Protocol deliberate|Protocol stale" tests/writing.browser.mjs`:
  **17/17 passed**, log `outputs/protocol-correction-browser.log`. Isolated
  Chromium, synthetic account/storage, blocked external traffic, 360/390px,
  reduced motion and normal motion. Six new cases cover read-only taps, keyboard
  selection, disabled unchanged saves, Cancel/back, three consecutive accepted
  corrections with retained evidence, reload and a competing accepted edit.
  No uncaught page errors or external backend/model requests.
- `node --test --test-name-pattern="Protocol deliberate" tests/writing.browser.mjs`:
  **2/2 passed** after extending the 360px case to save all three corrections
  with `context.setOffline(true)`, verify local persistence, restore the harness
  connection and reload. Log `outputs/protocol-correction-offline.log`. These
  reruns overlap the 17 cases; they are not two extra distinct cases.
- `node node_modules/next/dist/bin/next build`: passed, including TypeScript and
  static generation; log `outputs/protocol-correction-next.log`.
- `node node_modules/vinext/dist/cli.js build`: passed; log
  `outputs/protocol-correction-vinext.log`. Its route-classification notice
  remains build output, not runtime certification.
- Targeted ESLint for model, shell, Protocol page and the three changed test files:
  no errors, one existing `renderChapterTemplate` unused-import warning in shell.
  `git diff --check` passed with existing LF/CRLF warnings.
  A read-only document audit passed 14 added local links/fragments (including
  the preserved Habit additions) and confirmed four earlier HEAD record bodies
  remain intact in the decision log, task, handoff and journey record.

### Geometry, attempts and limits

Note, Deep Thoughts, Habit and Protocol rest at **346px frames / 344px Pages**
with **48px header-box gaps** at both widths. Visible text gaps are 52px for
writing and 51.09px for Habit/Protocol. History ceilings remain 400.19px at
360x667 and 480px at 390x844. Real Habit/Protocol rows grow naturally. Eight
required correction terms plus one optional term measure **1103.92px** at
360x667, with a 48px top gap, 44px controls, no horizontal overflow and no inner
scroll panel. Inspected `outputs/protocol-correction-360.png`. No shared sizing,
type or gap token changed; no measured issue justified further optimization.

The first six-case browser attempt failed: two assertions retained the old
accessible term name; returning collapsed Past phases; and the new back control
needed a 44px target outside header flow. A five-case follow-up passed cancellation
and stale protection but exposed a shared footer button retaining its committed
state between editor visits. Each correction now keys its own save button.
The final six-case run, combined 17-case run and offline reruns passed after
these fixes. Some exploratory runs overlapped local edits and builds; only the
stable final runs above establish verification. The initial Next build failed
on nullable-date inference; the explicit string guard passes the fresh build.

Bug 16 is partially resolved: its accidental count-change behavior is fixed
locally; past-phase labels/separation and full prospective wording remain open.
Other-day/early-ended corrections, physical phones/native touch, hosted sessions,
real acknowledgements/cross-device conflicts/recovery and beta readiness are
unverified. Existing ResizeObserver, legacy placeholder, remaining bug 13 reports
and two recorded Week source assertions remain separate. No real data migration,
cloud schema, paid AI request, chapter/reading version or delivery budget changed.

## Habit History page and flexible entry (2026-11-03)

### Approved scope and implementation

The developer approved a separate History Page, opened from Record's top right,
with scrollable past-day groups, Yesterday without its date, older-day dates,
no dropdown/wording notices/dark divider, and unchanged today Undo. They also
explicitly requested any-field-first Habit entry with action/name required to
save and remain visible. Runtime remains limited to model, shell and scoped CSS;
the existing Habit model/browser checks and owning records are updated.
Branch `paing-branch`, HEAD `a4cd328`; all 11 already-modified paths are preserved.
No personal data, import, remote service or deployment was involved.

History reuses the shared App-back controller and the bounded writing-body CSS.
It reads the same completion snapshots and keeps provenance internal. Record
stays today-only. The existing inline Habit editor now keeps a new unnamed
definition in draft status. All three fields are visible while adding it.
Moving between fields does not archive it; committing a nonblank action makes
it active. Unnamed work is hidden when leaving and reopens through New habit,
including after reload. Drafts cannot be completed or counted as active habits.
Saved-Habit clearing retains the existing archive behavior.

### Verification

- `node --test tests/habit-identity.test.mjs tests/habit-spacing.test.mjs tests/circle-os-model.test.mjs tests/protocol-home.test.mjs tests/account-scope.test.mjs tests/first-use-setup.test.mjs`:
  **114/114 passed**. Log: `outputs/habit-history-refinement-model-verified.log`.
  The new draft case first failed on the old archive behavior, then passed for
  optional-field-first draft persistence, whitespace name rejection, no queued
  active save/completion, and promotion with preserved cue/identity. A further
  regression confirms that resuming an older unnamed active placeholder keeps
  its existing optional fields instead of recreating it. Prior
  snapshot/merge/archive, spacing, account and setup cases remain passing.
- `node --test --test-name-pattern="Habit dated history|new Habit accepts|empty Habit History|Day One v3 Routine task controls|shared App Box geometry|real Habit and Protocol rows" tests/writing.browser.mjs`:
  **11/11 passed** after the last runtime change. Log:
  `outputs/habit-history-refinement-browser-final.log`. Isolated Chromium,
  synthetic account/storage and blocked external requests. New-history journeys
  use 360x667 reduced motion and 390x844 normal motion; other cases use
  360x844/390x844 reduced motion. No uncaught page errors or external traffic.
  Covered Record/History/back, untouched domain records while browsing, fixed
  headers during actual wheel scrolling, Yesterday/older labels, no dropdown or
  notices, read-only snapshots and legacy rows, today Undo across reload, and
  empty History. Cue-first and identity-first both retain all fields through
  saving/reload; unfinished and whitespace-name drafts hide and recover without
  becoming active. Existing task controls and completion snapshots still pass.
- Long History frames: **400.19px at 360x667**, **480px at 390x844**, with one
  Body scroller and no horizontal overflow. Empty History rests at **346px**.
  Note, Deep Thoughts, Habit and Protocol resting frames remain **346px** with
  **48px** header-box gaps at 360/390px. Visible text gaps remain 52px for writing
  and 51.09px for Habit/Protocol. Real Habit/Protocol rows still grow naturally
  without inner scrolling. Visually inspected `outputs/habit-history-list-360.png`;
  the 390px image is also saved. No shared geometry/type/gap value changed.
- `node node_modules/next/dist/bin/next build`: passed after the last runtime
  change, including TypeScript. Log: `outputs/habit-history-refinement-next.log`.
- `node node_modules/vinext/dist/cli.js build`: passed again after the final
  compatibility fix. Log: `outputs/habit-history-refinement-vinext.log`.
- `node node_modules/eslint/bin/eslint.js app/os/circle-os-model.js app/os/circle-os-shell.tsx tests/habit-identity.test.mjs tests/writing.browser.mjs`:
  passed with the existing `renderChapterTemplate` unused-import warning only.
  `git diff --check` passed with line-ending warnings. The read-only document
  audit passed nine added local links/fragments and preserved all four earlier
  continuity/evidence/decision record bodies from HEAD.

### Attempts and limits

The first focused model run was 101/102: an existing source-wiring assertion
still expected the old yesterday-only conditional; updated it for both back
Pages and reran. The first browser run was 8/9: a reduced-motion History test
asserted the frame ceiling before the shared frame had settled. Waiting for
the measured frame required no runtime sizing fix. The next two History cases
passed; the final expanded 11-case run also passed with actual wheel scrolling,
short-phone ceilings and empty History checks.

The older-placeholder compatibility case initially failed because recreating
its ID cleared the optional fields. The model now resumes that existing empty
record as a draft and the shell uses that action. After this fix the final
114-case model selection, 11-case browser selection and Next build all passed
again. Reopening an existing draft leaves it unchanged; named/archived records
are not overwritten by the draft-resume path.

The previous dated-history evidence remains below, including its two pre-existing
Week source-assertion failures; they were not fixed or recertified here. Protocol's
direct historical toggle/seal issue, bug 13 color/title reports, legacy placeholder
and ResizeObserver warnings remain open. Physical phones/native touch scrolling,
hosted auth/session, real sync/receipts, recovery and beta readiness remain
unverified. Normal-motion History now has synthetic browser coverage; this is
not physical-device certification. Old wording reconstruction, uncompleted-day
definition versions, explicit past corrections and task date/timezone migration
remain outside scope. No chapter/reading version, delivery budget, paid AI,
cloud schema or local-first clearing/acknowledgement rule changed. No measured
performance issue justified an optimization.

## Habit dated history (2026-11-03)

### Scope and baseline

The developer approved recorded-day browsing, new completion wording snapshots,
legacy wording notices, unchanged today Undo, focused checks and owning records.
Starting HEAD `a4cd328`, branch `paing-branch`, clean tree. The preceding Habit
controls were confirmed by the developer in use; this is separate from the new
history checks. No personal records or external services were used.

The existing `dayRecord` reads today's definition and hides archived habits.
The focused regression demonstrates rename then archive on that unchanged
reader. History now uses `habitHistoryRecord` over the same completions, retaining
snapshot wording and archived/orphan records, without changing Week's current
habit-count semantics. Five initial new model cases failed before implementation
(missing snapshots/readers); all pass after implementation, with a sixth edge
case for known-empty snapshots and missing definitions.

### Final checks

- `node --test tests/habit-identity.test.mjs tests/circle-os-model.test.mjs tests/protocol-home.test.mjs tests/account-scope.test.mjs`: **101/101 passed**.
  Covers rename/archive/reload, stale merge and explicit false values, snapshot
  retention, legacy current/unknown wording, empty snapshots, missing definitions,
  recorded-day selection, independent new-day wording and existing domain/account
  behavior. Log: `outputs/habit-history-focused.log`.
- `node --test --test-name-pattern="Habit dated history|Day One v3 Routine task controls|shared App Box geometry|real Habit and Protocol rows" tests/writing.browser.mjs`:
  **7/7 passed** after the last model change. Isolated Chromium, 360x844 and
  390x844, Bangkok timezone, reduced motion, synthetic account/storage, blocked
  external requests. New journeys open an older day, show original archived-habit
  wording, label legacy current/missing wording, retain tasks, expose no past-day
  writing/toggle controls and leave domain records byte-for-byte unchanged while
  browsing. Today's Undo persists across reload and leaves past ticks intact.
  A 44px day picker, no horizontal overflow, existing task controls and natural
  row growth pass. Log: `outputs/habit-history-browser-verified.log`.
- Resting Note, Deep Thoughts, Habit and Protocol: **346px frames / 344px Pages**
  and **48px header-box gaps** at both widths. Visible text gaps: 52px for writing,
  51.09px for Habit/Protocol. Final real-row frames: 600.09px Habit and 926.11px
  Protocol, with no inner scrolling. Scoped history CSS changes no shared tokens.
  Visually inspected `outputs/habit-history-360.png`; the 390px image is also saved.
- `node node_modules/next/dist/bin/next build`: passed after final runtime code,
  including TypeScript. Log: `outputs/habit-history-next-final.log`.
- `node node_modules/vinext/dist/cli.js build`: passed. Log:
  `outputs/habit-history-vinext-final.log`. Initial attempt used the wrong CLI
  path (`dist/cli/index.js`); corrected using the installed package's bin entry.
- Targeted ESLint for model, shell and both changed tests: no errors; the existing
  shell `renderChapterTemplate` unused-import warning remains. `git diff --check`
  passed with line-ending warnings. A read-only Node audit passed all five added
  local links/fragments and confirmed preservation of four earlier record bodies.

### Attempts and retained gaps

The first seven-case browser run was 6/7: the existing 360px control test sent
its second tick while the button's success lifecycle was busy. It now waits
for aria-busy=false. Both subsequent seven-case runs passed; the last followed
the empty-snapshot model fix. No button-engine runtime change was made.

An expanded model/Week run passed 121/123. Both failures are existing source
assertions in `week-app.test.mjs`: the newline-sensitive font-ready assertion
reads unchanged `app-session.tsx`, and the 16px-floor assertion rejects the
already-approved Week `!important` typography rule also present in HEAD's CSS.
Those failures are retained, not fixed in this scope. Protocol's latest-finished
term still directly toggles its last day and may unseal it; that remains the next
separate correction review. Bug 13 color/title reports, legacy placeholder and
ResizeObserver warnings remain open.

Physical phones/native select behavior, normal-motion history transitions,
hosted auth/session history, real server acknowledgement/backup/recovery and
cross-device sync are unverified. This slice does not reconstruct old wording,
version uncompleted-day definitions, add past-day corrections or migrate task
date/timezone semantics. No model call, chapter/reading mutation, account schema,
cloud setting or deployment changed. Local Circle-day rules and dated empty/false
values are preserved. No measured performance problem justified optimization;
Phase 1 and beta readiness remain uncertified.

## Habit task controls (2026-11-03)

Approved scope: restore Add task on normal Routine, match Habit checkbox sizes
to Tasks, focused checks and bug/continuity records. Runtime edits are limited
to `circle-os-shell.tsx` and `os-app.css`; existing changes remain preserved.
No personal records were edited.

The fresh-v3 fixture removes synthetic Habit setup runs/recovery markers while
retaining completed Day One v3. Before the fix the 360px case failed because
Add task was absent. The Footer required the real Habit Building completion,
while the displayed idle Page uses a separate usable view after v3. The fix
shows Add task whenever normal Routine is open; Record omits it and no false
setup completion is stored.

Final command:
`node --test --test-name-pattern="Day One v3 Routine task controls|shared App Box geometry|real Habit and Protocol rows" tests/writing.browser.mjs`:
**5/5 passed** in isolated Chromium at 360x844 and 390x844, Bangkok timezone,
synthetic account/storage and blocked external requests. No uncaught page
errors or external traffic. Covered task/habit entry, habit toggling, task
completion, local persisted reload, Record undo and unchanged setup completion.
Discs measure 30px with 5x11px checks and 44px label hit regions. An off-disc
Habit tap in the extended hit region works.

Four resting App Boxes measure 346px (344px Pages) with 48px header-box gaps
at both widths. Visible gaps are 52px for Note/Deep Thoughts and 51.09px for
Habit/Protocol. Eight Habit rows and Protocol terms grow without inner scrolling.
No shared geometry token changed.

Intermediate failures were test locators retaining old accessible names after
editing/completion, and an initial 40px hit area because absolute insets start
inside the 2px border. Corrected locators and extended insets to 9px; the final
run verifies 44px and actual off-disc input. No optimization was justified.

`node node_modules/next/dist/bin/next build` passed after final CSS changes.
`node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx tests/writing.browser.mjs`
passed with one existing `renderChapterTemplate` unused-import warning.
`git diff --check` passed with existing line-ending warnings. Physical devices,
hosted sessions, real sync and a fresh Vinext build remain unverified; earlier
ResizeObserver gaps remain. Only bug 13's checkbox-size portion is closed.

## Editable titles and shared spacing (2026-11-03)

The developer approved 29px editable titles/questions with 18px content/answers,
a 48px shared label gap, equal 25px Main-to-Sub/Body-to-Footer gaps, and the
Note/Deep Thoughts Trash cleanup. Removed the status line and divider; the
Restore-to-Delete layout gap is 4px. Existing raised-button geometry means the
visible button face and its layout box have different bounds. Touch targets
remain at least 44px and deletion still requires confirmation.

Verification used actual components, synthetic account records and isolated
mobile Chromium with external requests blocked:

- `node --test tests/writing.browser.mjs`: 41/43 passed initially. Both new
  typography cases failed because the Trash measurement used the lifted button
  face instead of its shell. Corrected the assertion; no runtime fix was needed.
  Log: `outputs/type-spacing-browser.log`.
- Final `node --test --test-name-pattern="Page spacing across|read and write typography" tests/writing.browser.mjs`:
  4/4 passed. This covers both corrected cases and two added Page audits, bringing
  the distinct passing cases across the runs to 45. Log:
  `outputs/type-spacing-final.log`.
- The Page audit measures 17 states at each of 360px and 390px: Note, Deep
  Thoughts, Routine, Protocol, Log, Week, three Vision declarations, four Athena
  Pages, three Quest categories and Suggestion. All measured top gaps are 48px.
  Initial audit attempts selected Protocol's supporting paragraph and hidden
  Week content; corrected the measurement to the first visible layout anchor.
  Route auditing waits for the outgoing Today session to unmount.
- Note/Deep Thoughts/Habit/Protocol resting frames remain 346px, with 344px
  Pages, 48px header gaps and no internal resting scroll at both widths. Real
  Habit/Protocol rows still grow continuously. Long Note/History/Trash retain
  one Body scroller and the 480px/400.19px tested ceilings. Footer padding is
  25px. Restore and confirmed deletion journeys pass for both writing kinds.
- Computed sizes pass for Note, Deep Thoughts, opened Trash entries, Athena's
  reply, Vision read/edit, Week goals/steps, Chapter short/long questions and
  Workshop previews. Reading-only Chapter cover/info retain 32px type.
- `node node_modules/next/dist/bin/next build`: passed, including TypeScript
  and route generation. Log: `outputs/type-spacing-build.log`.
- `node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx tests/writing.browser.mjs`:
  passed. Whitespace verification passed.

Visually inspected `outputs/writing-type-note-390.png` and
`outputs/note-bounded-trash-360.png`. Existing ResizeObserver notifications
remain on navigation/Workshop paths, as recorded by the earlier baseline.
Physical phones, native keyboards, hosted sessions, hidden Week Review flows
and a fresh Vinext build are not certified here. No persistence, cloud,
chapter content, edition or budget changed. No measured performance problem
justified an optimization. The test servers shut down after verification.


## Editable reading typography (2026-11-03)

The developer approved 24px main / 18px body sizes only where people both read
and write. Scoped CSS covers account Note/Deep Thoughts and opened history/trash,
Athena's embedded reply editor, Vision declarations, Week goals/steps and Chapter
short/long text questions with the same Workshop preview. Only sizes change;
list rows, reading-only pages, weights, line heights and spacing retain their
rules. New tests use actual components and synthetic account data, not personal
records or external services.

Commands and results:

- `node --test tests/writing.browser.mjs`: 40/41 passed. The Note header test at
  390px encountered `.os-splash-host` intercepting History during the run across
  06:00. Other cases, including bounded Note/History/Trash at both phone sizes,
  passed. Log: `outputs/type-writing-final.log`.
- `node --test --test-name-pattern="Note header alignment.*390px|reading-only Chapter|read and write typography" tests/writing.browser.mjs`:
  final 5/5 passed. Includes the previously blocked header case and two new
  cover/info exclusions. In total 43 distinct cases have passed across these
  runs. Log: `outputs/type-final-recheck.log`.
- `node --test --test-name-pattern="Vision and Week|real Reflect reading reply" tests/writing.browser.mjs`:
  3/3 passed. Vision read/edit sizes match, corrections save, Week goals/steps
  remain editable, and the actual Athena reply keeps its ledger/source behavior.
- `node node_modules/next/dist/bin/next build`: passed including TypeScript and
  static generation. Log: `outputs/type-next-build.log`.
- `node node_modules/eslint/bin/eslint.js tests/writing.browser.mjs` and
  `git -c core.safecrlf=false diff --check`: passed.

At 360px and 390px, empty Note, Deep Thoughts, Habit and Protocol frames remain
346px (344px Pages), with 80px header gaps and no internal resting scroll.
Short Note remains at its minimum; real Habit/Protocol rows still grow naturally.
Writing/History/Trash remain bounded with one Body scroller. Actual Note image:
`outputs/writing-type-note-390.png`.

Earlier new-test attempts used Add step instead of the actual Add a step toward
a goal label; corrected the selector and reran successfully. ResizeObserver
notifications appear on Workshop/route transitions. A diagnostic with only the
new type block removed also emitted them (`outputs/type-baseline.log`); those
separate layout warnings are not claimed fixed here. Physical phones, hosted
sessions and a fresh Vinext production build remain unverified. No persistence,
day-boundary logic, immutable content, cloud configuration or performance
optimization changed. No further optimization was justified by these checks.

## Quiet Deep Thoughts writing (2026-11-03)

The developer requested removing routine saving/sent and recovered/discarded
messages and the Discard draft control. The shared writing Page now suppresses
these on Deep Thoughts while preserving actual errors, local recovery, Send,
Save changes and Next question. Embedded reading-answer controls remain separate.

Actual-component isolated Chromium checks passed at 360x844 and 390x844 using
synthetic account data; no personal data or external service was used:

- `node --test --test-name-pattern="Deep Thoughts quietly|Deep Thoughts opens directly|failed.*commit" tests/writing.browser.mjs`: 3/3 passed. Held answer,
  correction, reload, silent recovery, cleared draft remaining empty after reload,
  absence of Discard draft, and failed local save/retry verified.
- `node --test --test-name-pattern="normal-motion Deep Thoughts" tests/writing.browser.mjs`: 1/1 passed. Deliberately delayed durable acceptance;
  Footer stays free of routine saving/sent messages both during and after Send.
- `node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx tests/writing.browser.mjs`
  and `git -c core.safecrlf=false diff --check`: passed.

The first new assertion matched sent inside the synthetic answer itself. Scoped
it to the Footer and reran successfully; no product fix was required for that
test failure. No geometry/type tokens or persistence commands changed. No new
build, physical-device, cloud-sync or deployed-session certification is claimed.
Existing Admin resize and legacy placeholder gaps remain as recorded below.

## Deep Thoughts and managed quotes (2026-11-03)

### Approval, setup and behavior

The developer approved replacing ordinary Thoughts in Today with Deep Thoughts,
matching Note's History/Trash, keeping an answered question visible with Next
question, and Admin-managed shared quotes. Work began on `paing-branch` at
`2bd8502` with a clean tracked tree. No staging, commit or deployment is included.

The existing Vite harness imports actual Today/Reflect, shared writing/Page/CSS,
Admin and account stores. Synthetic accounts and isolated Chromium use
360x667/360x844/390x844, Bangkok and both motion settings. Quote API responses
are synthetic; other external traffic is blocked. No personal records are read.
The legacy fixture uses only its intercepted transport and is not a migration.

New browser journeys cover direct Deep Thoughts, held answers and reload,
Next question, source-preserving correction, old untitled Thoughts without an
invented question, failed Send/recovered drafts, typing during a delayed save,
question/answer Trash/Restore/Delete forever and retained answered metadata.
History matches Note's controls and bounded Body scrolling. Unsent recovery rows
are marked Unsent. Quotes rotate through a full pool, preserve the live draft and
question, retain reading position across reload, use cached content offline,
honor an empty catalog, and preserve normal-motion travel and Line exits.
Admin checks add/remove confirmation, 44px controls and retained failed input.
The existing Note/Line, Note autosave/failure/conflict, Reflect reply, account
switching and geometry checks remain in the consolidated browser command.

### Verification

The focused model/route selection passed **105/105**. It includes actual
transpiled Admin route handlers with missing/forged/expired cookie and cross-origin
denial before backend access; public versus server key separation; input/failure
handling; pagination when the server returns smaller pages; full 300-quote
rotation; writing compatibility, immutable revisions and account ownership.

The developer reported applying the SQL and saving the ignored server key.
`node scripts/check-quotes-live.mjs --write` then passed against the configured
project: public SELECT, server INSERT, denied anonymous INSERT/DELETE, server
DELETE and a final zero temporary-row check. The catalog was empty before the
test and afterward; no authored quotes were added. The model never received the
secret value. Initial checks saw a missing saved key/table; the developer
completed setup. Sandboxed networking returned EACCES; approved network checks
then succeeded. Shell quoting was corrected before any live request.

The final consolidated actual-component browser run passed **32/32**. Focused
strict types and both Next/Vinext production builds passed. Selected ESLint has
zero errors and the starting shell's one unused `renderChapterTemplate` warning.
The generated Next and Vinext browser outputs were checked: **59 files**, zero
occurrences of the configured Supabase secret or Admin code. `.env.local` remains
ignored and untracked. The 13-record link audit passed 243 local links and 102
heading fragments after final result edits; whitespace checks passed.

`node scripts/check-quotes-live.mjs --app` also passed against the final built
Next app and live catalog: public reading, missing/forged Admin cookie denial,
cross-origin denial, accepted signed Admin add/read/remove and zero remaining
fixture rows. Its temporary loopback server closed afterward. No app was deployed.
The subsequent server-only fixes were rechecked by the 105-case route/model
selection, strict types, production builds and this live HTTP journey; the 32-case
browser run verifies the final writing/CSS and mocked quote/Admin UI behavior.

Commands (direct installed CLIs):

```text
node --test tests/writing.browser.mjs
node --test tests/quotes.test.mjs tests/deep-thought-model.test.mjs tests/writing-model.test.mjs tests/writing-compatibility.test.mjs tests/account-scope.test.mjs tests/admin-access.test.mjs tests/line-pool.test.mjs tests/line-feedback.test.mjs
node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx app/os/circle-os-shell.tsx app/os/admin/quote-editor.tsx app/os/quotes app/os/admin/quotes/route.ts app/os/admin/chapter-editor.tsx tests/quotes.test.mjs tests/writing.browser.mjs tests/deep-thought-model.test.mjs tests/line-feedback.test.mjs scripts/check-quotes-live.mjs
node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --allowJs --checkJs false --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --jsx react-jsx app/os/writing-pages.tsx app/os/quotes/quote-server.ts app/os/admin/quote-editor.tsx
node node_modules/next/dist/bin/next build
node node_modules/vinext/dist/cli.js build
node scripts/check-quotes-live.mjs --write
node scripts/check-quotes-live.mjs --app
git -c core.safecrlf=false diff --check
```

### Attempts, measurements and limits

Early assertions sampled Note after reload instead of opening Deep Thoughts,
sampled frame growth before settling, and used an exact textarea label that
included its controlled text; the harness now follows the actual Page/role.
One intermediate broad run overlapped source HMR/build load and was not final
verification. A clearing-edit assertion now permits extra accepted revisions
while checking original and empty current text. An immediate native caret offset
is sampled after layout has committed. An obsolete source-regex mode test was
replaced by actual-component behavior, and boundary routing is browser-checked.

A repeated small-phone check exposed a real transient Footer gap: the global
reduced-motion duration transitioned every property, showing 0px before 26px.
Adding a render-presence class did not solve it and was removed. Scoped writing
Footers now set `transition-property: none`, retaining the shared Page motion
and gap token; the focused 360x667 run then kept 26px before/after body scrolling.

Live HTTP testing also caught two server integration issues that mocks did not:
Next normalizes loopback IPs in Request.url, so origin checking now uses the
actual Host with the request protocol, keeping host/port and cross-site rejection.
A real NextRequest regression covers this. PostgREST rejected ordering an INSERT
by a column absent from its returned projection; INSERT now selects its returned
fields without a reading-order clause. Actual module and built HTTP add/remove
checks passed afterward. Failed attempts and final runs left zero temporary rows.

The measured resting frames are 346px (344px Page) for Note, Deep Thoughts,
Habit and Protocol at both widths, with an 80px header-box gap. Deep History
ceilings are 480px at 390x844 and 400.19px at 360x667, with one Body scroller.
Existing Habit/Protocol rows still grow naturally. Screenshots inspected include
`outputs/deep-thoughts-history-390.png` and `outputs/quote-admin-390.png`;
motion/return and small-phone captures are retained under ignored `outputs/`.

Admin navigation emits ResizeObserver loop notifications before opening Quotes.
A separate isolated baseline loaded the unchanged HEAD shell, writer, CSS and
Admin using Vite read overrides (no checkout or source replacement): `2bd8502`
also emitted **10** notifications. The current Quotes control journey checks it
adds no notifications after that navigation settles. This existing shared-route
issue remains unresolved; no shared geometry/route engine was modified for it.

Physical phones/keyboards, deployed app/session routes and live authenticated A/B
quote-table sessions were not exercised. The hosted data checks certify the
public/server quote path, not personal sync or beta readiness. The older legacy
Note placeholder concern remains reproducible and unresolved. No personal data
or immutable chapter/reading content changed. No further measured performance
problem justified optimization; pagination fixes completeness rather than
expanding a content budget. See [quote setup](QUOTES.md) and the
[current contract](archive/2026-11-11-doc-cleanup/PERSONAL_RECORDS_AND_ATHENA_PLAN.md#1412-note-deep-thoughts-and-quotes---2026-11-03).

## Bounded Note pages (2026-11-03)

### Approval and setup

The developer explicitly approved moving New Note from History to the Note
editor Footer, a shared 480px App Box ceiling reduced to 60% of a short dynamic
viewport (never below the shared minimum), Body scrolling and silent Note Trash.
Runtime scope is `writing-pages.tsx`, scoped `os-app.css` and the existing UI
browser tests; owning/continuity records are included. The 254-file baseline and
before-copies are ignored outputs. Branch `paing-branch`, HEAD `8890fb1`;
earlier uncommitted/untracked work is preserved. No staging, commit, deployment,
personal import, schema/store/provider, account/authentication or cloud change.

The actual-component loopback Vite harness uses synthetic account data, real
IndexedDB, Bangkok time and blocked external traffic. Existing 360x844/390x844
cases remain; the new bounded journeys also run at 360x667 and resize to 560px
height. Both normal and reduced motion are covered. Account cases assert no
legacy transport/model requests. The separate legacy placeholder baseline remains
a qualified known defect; these changes do not migrate that editor.

### Checks and measurements

- `node --test --test-reporter=tap tests/writing.browser.mjs`: **23/23 passed**
  in the final run, separately from builds, with no source changes during it.
- New Note appears only in the Note editor Footer. It waits for local saving,
  including typing during an in-flight save, before showing a blank Note. A
  simulated quota failure and unfinished composition keep the current writing.
  Retry/repeated New Note use succeeds without losing accepted entries.
- Long Note content, many History rows, many Trash rows and an opened long
  trashed Note each have exactly one scrolling Body. Last rows remain reachable.
  Native wheel and touch input leave History on the chosen page. Header/Footer
  positions within the frame remain stable while content scrolls. Typing at the
  end of a long Note keeps the caret line visible, with no textarea scroll area.
- Trash retains Restore and confirmed Delete forever/Cancel. Its actions remain
  visible at the ceiling and after a short viewport resize. Navigation and new
  writing reset content to the top. Moving a Note to Trash shows no success text
  or Undo. Error alerts remain, and other writing keeps Send.
- `node --test tests/writing-model.test.mjs tests/account-scope.test.mjs`:
  **35/35 passed**. No model/store changes; regression covers immutable revisions,
  conflicts, empty dated corrections, lifecycle, account epochs and day attribution.
- `node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx tests/writing.browser.mjs`:
  final rerun passed with no errors or warnings.
- Strict targeted types passed after the final component sizing change:
  `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --allowJs --checkJs false --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --jsx react-jsx app/os/writing-pages.tsx`.
- `node node_modules/vinext/dist/cli.js build` and
  `node node_modules/next/dist/bin/next build`: both passed with exit 0 after
  the final scoped CSS correction. They ran sequentially after the final UI run.

| Measured frame | 390x844 | 360x667 |
| --- | --- | --- |
| Long Note / History / Trash ceiling | 480px | 400.19px |
| Long Note Body | 257px | 177px |
| Opened long Trash Note Body | 152px | 72px |
| Overflowing scroll areas per Note view | 1 | 1 |

At both 360x844 and 390x844, empty/short Note, Thoughts, Habit and Protocol retain
344px Pages/346px frames and an 80px Header box-to-content gap. Visible label
gaps remain Note/Thoughts 84px and Habit/Protocol 83.09px; NOTE/HISTORY tops and
bottoms match exactly. Habit/Protocol rows retain natural growth without nested
scrolling. No shared geometry/type/gap token changed. At a 560px-high viewport,
Note keeps the shared 346px minimum frame instead of shrinking below it.

Inspected screenshots: `outputs/note-bounded-write-390.png`,
`outputs/note-bounded-history-390.png`, `outputs/note-bounded-trash-360.png`.
The corresponding 360px write/history and 390px Trash captures are also saved.
The write and Trash captures intentionally show scrolled content with stationary
navigation/actions. No further runtime optimization was justified by measurements.

### Attempts, preservation and limits

Targeted checks caught the shared CreativeButton's default one-use lifecycle
when moved onto a persistent editor. New Note now uses its existing repeatable
mode, keeps clicks available during short provider refreshes, and guards duplicate
pending starts. Save completion flushes newer typing before replacing the buffer.
Tests now wait for the shared button's registration/focus and normal page-flip
settling; synthetic seeding reads the store result's actual receipt. The targeted
header/New Note checks then passed 3/3 and the bounded journeys passed 2/2.

The first full regression run passed 21/23. A second-tab harness startup timed
out waiting for `window.api` while builds also ran. The row-isolation test began
typing before New Note's shared button registration; it now waits for the blank
editor. The final full run was repeated separately from builds. Vinext
emitted Build complete, but PowerShell redirection converted its plugin-timing
warning into a NativeCommandError; direct CLI execution then passed with exit 0.
These earlier attempts are not counted as final passes.

The next full run passed 22/23: the short-screen caret check caught a transient
22px textarea scroll offset after the shared zero-height sizing pass. Note now
resets that internal field offset after sizing, leaving scrolling to Body. The
affected bounded journeys passed 2/2 after the correction; targeted types passed.

A subsequent full run passed 22/23 and exposed a 26px Trash footer shift on the
short viewport. The Note grid now gives Footer its full intrinsic content row
instead of an automatic row. That alone did not fix the repeated 22/23 result:
diagnostics showed Footer padding briefly at 0px while detail actions were
already present, then 26px after scrolling. The Note rule now attaches that gap
to actual footer content. The final full run passed **23/23**, with stable 26px
padding. Exact Header/Footer and field-offset assertions were not relaxed.

Final `node outputs/note-bounds-audit.mjs`: passed 224 local links, including
89 fragments across 12 records, and whitespace-format checks. The baseline
comparison found exactly 15 approved changed files, 239 byte-identical files and
no Git-visible additions/removals. `git diff --check` passed with existing
LF/CRLF warnings. Baseline, before-copies, screenshots and helper are ignored
outputs; prior working-tree work remains preserved.

Internal recovery/revisions, original day/timezone and account separation remain.
Shared Page/App-back/swipe/button engines are reused; Habit/Protocol, immutable
chapters/readings and no-AI-on-save remain intact. Physical phones/native
keyboards, hosted authentication, cloud/two-device sync, personal migration and
week-long lived acceptance remain unverified. Next: developer use/review of the
bounded Note flow, with migration/sync/publication separately reviewed.

## Note History controls (2026-11-03)

### Approval and setup

The developer approved the Note controls proposal with a final correction:
remove Undo and use the retained Trash page for restoration. Runtime scope:
`writing-pages.tsx`, scoped `os-app.css` and `tests/writing.browser.mjs`.
Owning/continuity records were approved too. The existing 254-file working tree,
including earlier untracked writing files, is preserved. Branch `paing-branch`,
HEAD `8890fb1`; nothing staged, committed or deployed. No personal/legacy import,
schema, store/provider, account/authentication or cloud-service change occurred.

The existing loopback Vite harness imports actual Today/Reflect, provider, Page,
stores and CSS. Checks use synthetic accounts, real IndexedDB, Bangkok time,
360x844/390x844 touch/mobile viewports and reduced/normal motion. External traffic
is blocked, and account cases assert no legacy transport/model calls. The legacy
placeholder baseline remains a qualified known defect outside this refinement.

### Final checks

- `node --test --test-reporter=tap tests/writing.browser.mjs`: **20/20**.
  Note exposes direct HISTORY, with no ellipsis/menu, Versions or Undo controls.
  Routine Saving/Saved on this device text is absent during a delayed save and
  after acceptance. Autosave, offline reload, empty corrections, composition,
  source/question retention, newer typing and account closure still pass.
- The same run verifies that the orange row bin moves only its own Note and
  leaves History open; another Note remains active. Trashed state survives
  reload, and restoration occurs through the Trash page. Restore retains IDs
  and internal revisions; Delete forever still asks for confirmation.
- A recovery row saves its exact stored snapshot before Trash. Simulated quota
  failure keeps both recovery buffers and leaves the row available; retrying
  its bin succeeds. A stale recovery cannot trash a newer accepted Note; current
  saved text stays active and the older text remains recoverable. Legacy sources
  remain read only. Thought/Deep Thought/Reflect answer Send behavior still passes.
- `node --test tests/writing-model.test.mjs tests/account-scope.test.mjs`:
  **35/35**. Models/stores are unchanged in this slice; this focused regression
  selection covers empty dated corrections, conflict preservation, revisions,
  lifecycle rules, account epochs and 06:00/DST attribution.
- `node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx tests/writing.browser.mjs`:
  passed with no errors or warnings. No broader lint claim.
- Strict targeted types passed:
  `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --allowJs --checkJs false --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --jsx react-jsx app/os/writing-pages.tsx`.
- `node node_modules/vinext/dist/cli.js build` and
  `node node_modules/next/dist/bin/next build`: both passed.

### Alignment, focus and geometry

NOTE/HISTORY have identical measured text tops and bottoms at both widths
(0px difference), with matching Geist, 10px size, 700 weight, 17.2px line-height
and 1.3px letter spacing. Both header targets and row bins are at least 44x44px.
Navigation/bin color resolves to `rgb(227, 107, 55)`. Focused title/body fields
have no outline, border or shadow, remain the active text input and retain a
nontransparent caret. Real Tab/Shift+Tab keeps the bin's keyboard focus visible;
removing the writing box did not remove button focus.

| At 360px and 390px | Note | Thoughts | Habit | Protocol |
| --- | --- | --- | --- | --- |
| Resting Page | 344px | 344px | 344px | 344px |
| Frame with border | 346px | 346px | 346px | 346px |
| Header box to first content | 80px | 80px | 80px | 80px |
| Visible label text to first content | 84px | 84px | 83.09px | 83.09px |

Short writing retains the shared minimum; long writing and actual Habit/Protocol
rows grow without nested scrolling. No shared geometry/type/gap token changed.
Inspected ignored screenshots: `outputs/note-controls-write-390.png`,
`outputs/note-controls-history-390.png`, `outputs/note-controls-trash-390.png`
and `outputs/note-controls-history-360.png` (the latter intentionally shows
keyboard focus on one bin).

### Attempts and limits

The first 17-case run passed 15/17: wrapping header labels in spans moved Note's
visible gap to 81.81px while the header-box gap stayed 80px. Plain text in the
matching header buttons restored the original 84px visible gap; the targeted
geometry/header selection then passed 4/4. The first expanded run passed 19/20:
programmatic focus after touch did not trigger `:focus-visible`. The test now
uses actual Tab/Shift+Tab; its focused rerun passed 1/1, then the final full
20-case run passed. No product focus rule was weakened to pass that check.
No additional runtime performance change was justified.

Final record audit: `node outputs/note-controls-audit.mjs` passed 214 local
links, including 79 fragments across 12 records, and whitespace-format checks.
`git diff --check` passed with existing LF/CRLF warnings. The approval-baseline
audit found exactly 15 approved changed files, 239 byte-identical files and no
Git-visible additions/removals. Earlier uncommitted/untracked work is preserved;
the baseline, before-copies, screenshots and audit helper are ignored outputs.

Internal revisions remain for autosave/conflict safety, with no Note version
browser. The shared schema/provider/store, saved evidence, original dates and
chapter/reading content remain intact. No AI runs on save. Physical phones/native
keyboards, hosted auth, cross-device/cloud sync, personal migration and week-long
lived acceptance remain unverified. The earlier 46/184 selections below are
historical results, not reruns for this UI-only slice. Next: developer use/review
of the simpler Note flow, followed by separately reviewed migration/safe sync.

## Note autosave refinement (2026-11-03)

### Approved scope and setup

The developer approved Note-only autosave and the reference-based UI refinement,
tests and owning records after confirming pause/departure saving and retaining
Send elsewhere. Changes use `writing-pages.tsx`, scoped CSS, the account Note
connection and the existing writing model's empty-correction guard; no provider,
store/schema, personal migration, cloud service or authentication flow changed.
The pre-existing 254-file working tree and untracked writing work are preserved.
Branch `paing-branch`, HEAD `8890fb1`; nothing staged, committed or deployed.

The actual-component loopback Vite/Chromium harness uses synthetic accounts,
real IndexedDB, touch/mobile viewports 360x844 and 390x844, Bangkok time and both
reduced/normal motion. External traffic is blocked; account cases assert no
legacy transport/model calls. The separate legacy baseline retains its known
placeholder defect; this Note refinement does not claim to migrate/fix that path.

### Final checks

- `node --test --test-reporter=tap tests/writing.browser.mjs`: **17/17**.
  Autosave works after a pause, after offline reload/recovery, on leaving the
  editor, pagehide and Today-route departure. Composition defers publication;
  mixed Burmese/English is retained. Focus does not create writing. The writer
  has no manual Save/draft/Clear/Discard controls or draft messages. Orange
  controls resolve to `rgb(227, 107, 55)` with at least 44x44px header targets.
- The same run checks direct History editing, Today/day groups and entry times,
  New Note separation, immutable Versions, Trash/Undo/Restore and confirmed
  deletion. Selecting/deleting all title/body text saves an empty current version
  that survives reload while the original stays in Versions. Erasing a new
  composer before autosave creates no empty History entry. Two older recovery
  copies remain reachable and save once without a Drafts screen. Failed local
  commits keep text and retry once; delayed saves retain newer typing and save
  it subsequently. Another tab's saved correction requires explicit review.
  Account switching cannot move autosave/recovery to the next account.
- Existing Thought, Deep Thought, normal-motion send and actual Reflect-answer
  cases pass in the same UI run, preserving Send, source/question/edition links,
  local acceptance before departure and no automatic Athena reply.
- `node --test --test-reporter=tap tests/writing-provider.browser.mjs tests/writing-storage.browser.mjs tests/account-storage.browser.mjs`:
  **46/46** (16 provider, 19 storage, 11 account storage). These are a separate
  selection, not extra UI scenarios. It checks actual transactions, rollback,
  retry, cross-tab refresh, account epochs, no stale resurrection and attribution.
- `node --test tests/writing-compatibility.test.mjs tests/writing-model.test.mjs tests/account-scope.test.mjs tests/circle-os-model.test.mjs tests/athena-memory.test.mjs tests/vision-declaration.test.mjs tests/deep-thought-model.test.mjs tests/first-use.test.mjs`:
  **184/184**. A new model case checks empty existing-Note versions and unchanged
  retries while keeping empty new Notes/Thoughts/answers invalid. Earlier model
  checks retain the 06:00/DST/timezone and immutable reading/chapter boundaries.
- Focused strict types passed:
  `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --allowJs --checkJs false --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --jsx react-jsx app/os/writing-pages.tsx`.
- Selected lint:
  `node node_modules/eslint/bin/eslint.js app/os/writing-pages.tsx app/os/writing-model.js app/os/circle-os-shell.tsx tests/writing-model.test.mjs tests/writing.browser.mjs`.
  No errors; the shell's existing unused-import warning is tracked separately
  from the clean component/model/test selection. No full-repository lint claim.
- `node node_modules/vinext/dist/cli.js build` and
  `node node_modules/next/dist/bin/next build`: both passed.

### Geometry and visual verification

| At both 360px and 390px | Note | Thoughts | Habit | Protocol |
| --- | --- | --- | --- | --- |
| Resting Page | 344px | 344px | 344px | 344px |
| Frame with border | 346px | 346px | 346px | 346px |
| Header box to first content | 80px | 80px | 80px | 80px |
| Visible label text to first content | 84px | 84px | 83.09px | 83.09px |

Short Notes retain the shared minimum. Long writing and real Habit/Protocol
rows grow downward without nested scrolling. The final real-row sample measured
Habit at 615.06px and Protocol at 978.27px; transition timing gives different
intermediate growth samples across runs, so these are observed bounds rather
than a new sizing rule. No shared geometry/type/gap token was changed. Note body
text is 18px; headings retain the shared type. Inspected ignored artifacts:
`outputs/note-autosave-write-390.png`, `outputs/note-autosave-history-390.png`,
`outputs/note-autosave-trash-390.png` and the existing geometry screenshot.

### Attempts, boundaries and next action

Baseline model selection passed 26/26 before editing. The first UI run passed
14/15: initial navigation to the unchanged legacy fixture exceeded 30 seconds
during dependency optimization. The fixture now waits for DOM content with a
60-second startup allowance. The next full run passed 15/15. After status/spacing
refinements and two recovery/empty-composer cases, the final full run passed
17/17. Initial unused purity suppressions were removed before final clean lint.
No additional runtime performance change was justified.

Final record audit: `node outputs/note-refinement-audit.mjs` passed all 206
local links, including 71 heading fragments across 12 records, plus whitespace
format checks. `git diff --check` passed with the existing LF/CRLF warnings.
The 254-file approval baseline comparison found exactly 18 approved changed
paths, 236 byte-identical paths and no additions/removals among Git-visible
files. The Chromium GPU `debug.log` created during the browser run was moved
to ignored `outputs/note-refinement-chromium-debug.log`; no pre-existing file
was removed. The audit helper and baseline are also ignored outputs.

The Note UI removes draft management, while internal legacy-named recovery IDs
and the schema remain. Recovery rows are not accepted evidence until saved;
no recovery text was silently discarded. Browser/account closure may stop a
final flush, so only accepted local writes are claimed and durable recovery is
used on return. The ledger remains outside CircleState, its outbox and legacy
payloads. Saving makes no model call and changes no received edition/chapter.

Physical phones/native keyboards, hosted auth, cross-device/cloud sync, personal
legacy import, complete remote/backup deletion and week-long lived acceptance
remain unverified. Local synthetic success does not certify beta readiness.
Next: developer use/review, then separately review personal migration/safe sync.

## Account writing UI (2026-11-02)

### Scope and setup

The developer explicitly approved C: `writing-pages.tsx`, `writing.browser.mjs`,
shell/Reflect/CSS, Page standard, bug record and nine owning/evidence records.
Older writing remains read only pending separately reviewed migration. Branch
`paing-branch`, HEAD `8890fb1`; pre-existing A/B1/B2 work was preserved. No real
owner data, mapping/import, remote account/service or deployment was changed.

The isolated loopback Vite harness imports actual Today/Reflect, provider,
stores, Page and CSS modules. It uses synthetic accounts, real IndexedDB,
Bangkok timezone, touch viewports 360x844 and 390x844 with a proper mobile
viewport, and reduced/normal motion. External traffic is blocked. A legacy-only
fixture intercepts its loopback profile transport; account tests assert no
legacy transport calls. No production test route or authentication bypass was
added. This does not certify hosted Supabase sign-in or a physical keyboard.

### Results

- `node --test tests/writing.browser.mjs`: 13/13. Focus alone creates no writing;
  Note recovers after reload, saves offline, stays saved and offers New Note.
  Corrections preserve immutable versions. History, version reading, Trash,
  Undo, Restore and confirmed Delete forever use the actual controls.
- The same run checks normal Thoughts, Deep Thought source retention, the real
  Reflect reading reply and edition link; failed commits retain the buffer;
  cross-tab corrections require review; A/B/A returns only that account's draft;
  newer typing survives delayed Save; normal-motion text waits for durable
  acceptance before departure. Draft discard preserves the saved entry. Clear
  keeps an empty draft unsaved; a body-only correction records an empty title
  as a new version, rather than removing the field or restoring older text.
- `node --test tests/writing-provider.browser.mjs tests/writing-storage.browser.mjs tests/account-storage.browser.mjs`:
  46/46 (16 provider, 19 writing storage, 11 account storage).
- `node --test tests/writing-compatibility.test.mjs tests/writing-model.test.mjs tests/account-scope.test.mjs tests/circle-os-model.test.mjs tests/athena-memory.test.mjs tests/vision-declaration.test.mjs tests/deep-thought-model.test.mjs tests/first-use.test.mjs`:
  183/183. These are a separate model selection, not extra UI scenarios.
- ESLint API selection: `app/os/writing-pages.tsx`, `app/os/circle-os-shell.tsx`,
  `app/os/mirror/page.tsx`, `tests/writing.browser.mjs`. No errors; one existing
  shell unused-import warning (`renderChapterTemplate`). No full-repository
  lint claim. Two local purity suppressions document event-only active-writing
  clock reads followed through button callbacks by the React compiler.
- Focused types: `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --allowJs --checkJs false --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --jsx react-jsx app/os/writing-pages.tsx` passed.
- `node node_modules/vinext/dist/cli.js build` and
  `node node_modules/next/dist/bin/next build` passed. NVM rejected the npm
  entrypoint as untrusted; no trust setting was changed. The repository-local
  framework CLIs were used for these builds.

### Geometry and visual check

| At both 360px and 390px | Note | Thoughts | Habit | Protocol |
| --- | --- | --- | --- | --- |
| Empty Page height | 344px | 344px | 344px | 344px |
| Frame including border | 346px | 346px | 346px | 346px |
| Header box to first content | 80px | 80px | 80px | 80px |
| Visible label text to first content | 84px | 84px | 83.09px | 83.09px |

Short Note equality, long writing growth, and real Habit/Protocol row growth
were measured without nested scrolling. An inspected generated screenshot is
`outputs/writing-ui-390.png` (ignored artifact, not a committed design asset).
Header actions keep 44px targets outside label flow. No token or shared layout
engine was changed. The earlier 420px measurements came from a fixture missing
the viewport meta tag and were superseded by the mobile measurements above.

### Attempts and remaining boundaries

Final review: the 252-file pre-C SHA-256 baseline found exactly 14 approved
existing paths changed, two new UI/test files, 238 unchanged files and no
removals. Prior engine/provider/adapter source and tests are unchanged by C.
The two new files are untracked alongside five pre-existing untracked files;
nothing was staged. All 187 local links, including 62 heading fragments, passed
across the 11 approved Markdown records. `git diff --check` passed with the
existing LF/CRLF warnings. This audit includes the final evidence text.

Fixture fixes: the registry is an array, session selectors use the actual
container, artificial Habit completion has archived setup markers for an empty
measurement, and legacy requests are intercepted at loopback. A slow concurrent
run hit a navigation timeout; final checks run against the corrected fixture.
An empty-save test exposed an overly permissive UI guard; Save now matches the
approved rule that completely empty writing cannot be saved. Legacy's original
placeholder bug remains reproducible and is not called fixed by the account UI.

No private writing was imported; no cloud acknowledgement, server merge,
cross-device/native-phone behavior, complete old-writing migration, broader
deletion coverage or week-long lived acceptance is claimed. Other-tool histories
and sign-in polish remain separately reviewed work.

## Account-bound writing provider (2026-11-02)

### Approved scope and setup

The developer explicitly approved the reviewed B2 scope and later said to
continue. New `app/os/writing-provider.tsx` and `tests/writing-provider.browser.mjs`;
updates to writing store/model/types, compatibility model/types, shell, Deep
Thought/first-use models/types, Reflect and five affected tests; nine approved
plan/product/architecture/continuity/evidence records. Branch `paing-branch`,
HEAD `8890fb1`. Ten tracked modifications and three untracked B1 files were
present initially and are preserved. No personal data, owner mapping/import,
environment, external profile server, remote account/service or deployment changed.

Baseline before edits: the existing 177-case focused selection and 29 storage-
browser cases passed. Other overlapping read-only selections passed 93/93 and
83/83; these are not additional unique coverage. New browser tests use ephemeral
loopback Vite pages importing the actual provider/store, real isolated IndexedDB,
synthetic accounts, mobile touch at 390x844/360x844, Bangkok timezone and blocked
external requests. They add no production test route/auth bypass and use no
owner browser, private writing, hosted account or AI provider.

### Behavior checked

- Account epochs, delayed IndexedDB opens, hashing and captured callbacks:
  closed A/B/A or logout work cannot populate another session. Older hashes
  cannot replace new inputs or a newer committed entry in the same account.
- Actual commits/reloads, draft recovery, saved corrections and earlier Versions:
  views come from current storage. Retrying an old successful Save after deletion
  returns its receipt without restoring an entry/history/evidence.
- Two tabs with BroadcastChannel and with storage-event fallback: notifications
  refresh saved views; competing corrections retain accepted and candidate text.
  An older in-flight action cannot replace the latest action status/newer typing.
  Cross-tab old-answer snapshots stay fresh across later writing notifications.
- Failed local reads/writes, recovery and stable-operation retry: failed saves
  preserve drafts; committed saves with failed refresh remain saved alongside a
  separate read error. Notification failures cannot undo accepted writes.
- Permanent local deletion: only question/use metadata survives; answer/version/
  draft text is removed. Metadata survives actual store reload, keeps questions
  answered and skips first-use greetings. Missing older metadata stays unknown.
- Exact current writing dependencies gate derived context. Mixed/unknown/stale/
  forgotten sources are withheld; duplicate observation IDs cannot borrow another
  item's valid dependencies. Independent unscoped day/tool context retains its
  existing path. Received prose/editions are copied separately and unchanged.
- The actual CircleStateProvider mounts the writing provider for accounts and
  opens no writing ledger for legacy mode. Ledger writing/drafts do not enter
  CircleState/profile answers, its outbox or `buildServerPayload`; saves do not
  mutate stored Athena memory or make an external model/backend request.

### Commands, results and attempts

| Check | Result |
| --- | --- |
| `node --test tests/writing-compatibility.test.mjs tests/writing-model.test.mjs tests/account-scope.test.mjs tests/circle-os-model.test.mjs tests/athena-memory.test.mjs tests/vision-declaration.test.mjs tests/deep-thought-model.test.mjs tests/first-use.test.mjs` | 183/183 passed on the final model/type input changes; six added behavioral cases over the 177-case baseline. |
| `node --test --test-reporter=tap tests/writing-provider.browser.mjs tests/writing-storage.browser.mjs tests/account-storage.browser.mjs` | 46/46 passed on the final source: 16 provider, 19 writing-storage and 11 account-storage cases; final reported duration about 50.8 seconds. |
| `node node_modules/eslint/bin/eslint.js app/os/writing-provider.tsx app/os/writing-store.ts app/os/writing-model.js app/os/writing-model.d.ts app/os/writing-compatibility-model.js app/os/writing-compatibility-model.d.ts app/os/deep-thought-model.js app/os/deep-thought-model.d.ts app/os/first-use.js app/os/first-use.d.ts tests/writing-provider.browser.mjs tests/writing-storage.browser.mjs tests/writing-model.test.mjs tests/writing-compatibility.test.mjs tests/deep-thought-model.test.mjs tests/first-use.test.mjs` | Passed on the final source. |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --allowJs --checkJs false --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler --jsx react-jsx app/os/writing-provider.tsx` | Passed targeted strict provider/contracts typing. Imported JavaScript is included for inference, not strict `checkJs` certification. |
| `node node_modules/eslint/bin/eslint.js app/os/circle-os-shell.tsx app/os/mirror/page.tsx --format json` | Shell retains nine errors/one warning, with the same rule/severity sequence as `git show HEAD:app/os/circle-os-shell.tsx` through ESLint stdin; Reflect has zero diagnostics. This is not a full-lint pass. |
| `node node_modules/next/dist/bin/next build` | Passed after the raw-memory input-type correction, including TypeScript and static generation. |
| `node node_modules/vinext/dist/cli.js build` | Passed after the Next pass. Existing unknown-route classification notice and plugin timing warnings remain. |

Initial focused run had one failure in an existing source-call assertion after
adding the explicit read-view argument; its expectation was updated. The next
78-case selection passed. Initial new-provider browser run passed 11/13: both
Versions reads occurred before React published the refreshed view and received
the intended refreshing error. The harness now waits for the observable ready
state. Expanded runs passed 45/45, then 46/46 after a competing-action check.

Initial targeted TypeScript without JavaScript inference could not find a
declaration for the existing `circle-os-model.js`; including JS for inference
resolved that targeted setup. Initial new-provider lint found a render-time ref
read and two dependency warnings; these were removed. The first Next build then
found that existing raw-memory arrays can contain incomplete records while the
input type required an ID. The input now honestly permits raw records; runtime
selection still rejects missing IDs/dependencies. The next Next build passed.
Patch context failures applied no files before corrected patches. Verbose lint
JSON exceeded output limits; reduced summaries confirmed
the same baseline shell counts/rules. No runtime fix was hidden by test retries.

The nine-record read-only link/format audit passed 175 local links including
51 heading fragments. `git diff --check` passed with existing LF/CRLF warnings.
The 250-file startup SHA-256 comparison found exactly 25 approved existing-file
changes and two approved additions, 225 unchanged and no removals. Normalized
suffix hashes preserve the complete earlier task/handoff/journey histories;
pre-existing memory-model/test files retain their startup bytes. No staging,
commit, push or deployment occurred.

### Limits and next action

This proves the local provider/read-view slice, not the future product editors,
history/Trash controls, week-long writing journey or sign-in polish. Existing
Note placeholder/blur and premature Sent paths remain unchanged. Actual Reflect
route/swipe fixtures remain a separate unresolved gap; this provider harness
checks its shared memory input, not the whole Reflect gesture journey.

No geometry/type/gap tokens, budget, immutable chapter or received edition changed;
no new geometry measurement or justified performance optimization is claimed.
Existing account/clearing, local atomicity and 06:00/DST regressions passed.
If both cross-tab notification channels fail, refresh waits for foreground;
old whole-state concurrency is unchanged. Full lint/broad suite/repository-wide
TypeScript, real phones/other browsers, hosted auth/session/device, real import,
Supabase evidence sync, backup/complete deletion and AI quality remain unverified.
Phase 1/beta readiness is not certified. Next: C's exact UI/routing/file/check
review and manual approval; personal migration/cloud/deployment remain separate.

---

## Writing compatibility and evidence adapter (2026-11-02)

### Approved scope and setup

Developer-approved scope: new `app/os/writing-compatibility-model.js`, its type
declaration and `tests/writing-compatibility.test.mjs`; existing memory model and
memory tests; eight plan/product/continuity/evidence records. Branch
`paing-branch`, starting HEAD `8890fb1`; initial working tree clean. No real
profiles/day records, environment files, external vault, remote service,
account mapping/import, provider/UI activation or deployment changed.

Read-only baseline before edits: 127 selected model/account/memory/declaration
checks, 19 Deep Thought/first-use checks and 29 isolated storage-browser checks
passed. Extra synthetic probes reproduced stale fact capture after a legacy
answer correction, forgotten-fact resurrection on merge, incomplete composite
invalidation and discarded source-version metadata. Those legacy live paths
are not declared fixed merely because the new unmounted gate handles them.

### Behavior verified

The adapter takes explicitly same-owner snapshots; a legacy snapshot is not
assigned to a login. It reads without changing inputs, writing storage or
calling a model. Existing Note title/body form one source with preserved IDs,
exact text and per-field provenance. Start/day/timezone remain null when
unknown. Canonical field edit time is labelled separately; ambiguous timestamp
text remains original metadata. Repeated reads are stable; a correction changes
a comparison fingerprint without inventing lost authored versions. Distinct
entries with the same words stay distinct. Competing same-ID answers fail.

Explicit supplied links rehearse deduplication only. Unknown/cross-owner,
many-to-one, split-Note and cross-kind mappings fail. An old snapshot cannot
become fallback evidence after a mapped source is trashed/deleted. No mapping
is generated or persisted and no actual import/backup/rollback is verified.

Current saved active versions supply writing evidence; drafts and older saved
versions do not. Exact Burmese, English and mixed text survives without an
English-regex eligibility gate. Question sources remain intact; missing old
edition links are not invented. Trash keeps Deep Thought question metadata but
not answer text in the read view. Restore retains the same source/version.
Permanent-deletion question/first-use metadata still needs review before live use.

Every writing-derived ledger/taste/rhythm/portrait/curiosity item needs current
owner/namespace/type/ID/version dependencies. A missing, malformed, unversioned,
stale, trashed, deleted, forgotten or suppressed dependency withholds the whole
item. Scoped references survive merges, including distinct versions and invalid
markers; subtracting a citation does not revalidate a composite's wording.
Existing suppression/forget corrections still block a stale merged item.
Received prose/editions are copied separately without mutation or publication.
An old successful Save receipt cannot reconstruct an entry deleted in current state.

### Commands, attempts and actual results

| Check | Final result |
| --- | --- |
| `node --test tests/writing-compatibility.test.mjs tests/writing-model.test.mjs tests/account-scope.test.mjs tests/circle-os-model.test.mjs tests/athena-memory.test.mjs tests/vision-declaration.test.mjs tests/deep-thought-model.test.mjs tests/first-use.test.mjs` | 177/177 passed, including 29 new adapter cases and two added memory cases. |
| `node --test --test-reporter=tap tests/writing-storage.browser.mjs tests/account-storage.browser.mjs` | 29/29 passed using the existing isolated harnesses at 390x844/360x844. |
| `node node_modules/eslint/bin/eslint.js app/os/writing-compatibility-model.js app/os/writing-compatibility-model.d.ts app/os/athena-memory-model.js tests/writing-compatibility.test.mjs tests/athena-memory.test.mjs` | Passed after the fixes. |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler app/os/writing-compatibility-model.d.ts app/os/writing-store.ts` | Passed. This checks the declarations/store, not strict static typing of all JavaScript implementation. |
| Strict in-memory TypeScript consumer via `node --input-type=module` | Passed. Compiler-host virtual source exercises adapter inputs/outputs, required source version and readonly views; no file is written. |
| `node node_modules/next/dist/bin/next build` | Passed, including Next's TypeScript/static generation. |
| `node node_modules/vinext/dist/cli.js build` | Passed; existing unknown-route classification notice remains. |

The initial adapter/memory run passed 50/50. Review then added three checks:
`node --test --test-name-pattern='forgetting one versioned|malformed dependency|different writing kind' tests/writing-compatibility.test.mjs`
failed 3/3. One forgotten dependency left a composite active; malformed metadata
disappeared on merge; a link could hide a Note behind a Thought. Fixed by
withholding affected versioned items, retaining an invalid scoped dependency
marker and checking target kind. The full final selection passed 177/177 after
those changes; lint and both builds also ran after them. Counts from overlapping
runs are not added as unique coverage.

An additional ad-hoc `node --input-type=module` Vite/Playwright smoke passed at
both phone widths. It imports the actual account-scope, model/store and adapter
into an ephemeral loopback-only page; contexts have Bangkok time, mobile touch,
isolated synthetic accounts and all external requests blocked. Steps: save a
Burmese/English Deep Thought through real IndexedDB; read an unknown-date existing
answer; supply a link and verify one current source; select version-linked
memory; Trash and check no evidence/one answered question; Restore; Trash/delete;
retry the old Save and reload. Text, source counts, exclusions, reading bytes and
deleted state were asserted with no page errors. This is two direct module/store
browser checks, not a persistent new browser fixture or a product UI journey.

An initial baseline capture included too much history text and exceeded output
limits; a hash/length-only retry captured 247 Git-visible files without edits.
Two documentation patches failed context validation and applied no changes;
corrected patches succeeded. No code optimization was justified by a measurement.

The final eight-document audit passed 155 local links, including 38 heading
fragments, plus conflict-marker/fence/format checks. `git diff --check` passed
with existing LF/CRLF warnings. The 247-file startup hash comparison found
exactly ten approved existing paths changed and the three approved new files;
237 existing files stayed unchanged, with no removals. Normalized history hashes
preserved all earlier task/handoff/journey text and reconstructed the earlier
Decision Log exactly after removing only this pass's new entry. No staging or
commit occurred.

### Limits and next action

The adapter is unmounted. It requires fresh owned snapshots and is not an auth
boundary, account-epoch guard, live subscription, importer, cloud outbox or
complete Athena evidence selector for other domains. The later provider must
rebuild it after writes/cross-tab changes, reject old-session results and render
current state rather than old receipts. Existing editors/transport still use
their original paths. The stored ledger/schema and personal data were untouched.

No geometry, type/gap token, budget, chapter or authored-edition content changed;
no geometry measurements are claimed. Existing local-first/account/06:00/DST
regressions passed. Provider/editor/history journeys, physical phones/other
browsers, hosted refresh/revocation/devices, real import/sync/backup/deletion and
AI language quality remain unverified. Existing placeholder/Sent and Reflect
fixture/swipe gaps remain; Phase 1 is not certified. No full lint/broad suite or
standalone repository TypeScript result is claimed beyond the checks above.
Next is an exact account-bound provider proposal, followed by separate UI review.

---

## Local writing engine (2026-11-02)

Approved scope: five new local-engine/type/store/test files, plus personal-records
plan, current task, handoff and this evidence record. Branch `paing-branch`,
HEAD `f08c117`; the four existing modified documentation paths are preserved.
No live UI/provider/legacy transport, personal records, environment, database
service or remote setting was edited. Nothing staged, committed or deployed.

### Setup and actual coverage

`tests/writing-storage.browser.mjs` starts a test-only Vite harness on an
ephemeral loopback port, importing the actual model/store/account-scope modules.
Chromium contexts use Bangkok time, mobile touch and 390x844 or 360x844 viewports.
Each context has isolated synthetic browser storage; external requests are
blocked. There is no production test route, account bypass or new app control.
The browser cases exercise IndexedDB directly through the actual public store
API. These are local-storage integration checks, not the future writing UI.

At both widths, the browser checks recover a draft after reload, exclude it from
saved history/evidence, save it as Untitled, retry the same request after a
simulated lost response/reload, correct it with the earlier version retained,
and keep two Notes/day. Offline operations run while the harness is already
loaded; reconnection followed by reload retains both a saved Note and a draft.
There is no claim of offline app-shell loading/reloading from this test harness.
Trash hides entries and their edit drafts; Restore preserves identity/versions/
drafts; confirmed deletion and stale-retry rejection survive reload.

Further browser cases establish request-success before transaction completion
before promise resolution; abort after put success rolls back content and its
receipt together. Injected `QuotaExceededError` on an actual transaction's put
leaves the prior draft/version intact, rejects the operation and allows the
same Save to retry once. Unavailable IndexedDB rejects reads/writes; unknown
schema bytes remain unchanged rather than being reset. Separate draft-update
failure rejects instead of claiming the newer editor text is recoverable.
These are synthetic injected failures, not a device filled to its physical limit.

Account cases preserve a legacy localStorage sentinel, keep A/B records separate,
reject owner-mismatched requests, and reject delayed reads or writes across
hashing/session change and live transaction abort. Two actual tabs preserve
unrelated entries and competing corrections: one accepted version and one
recoverable candidate, with no duplicate recovery copy. A real Save/draft-update
race retains newer typing. A 05:50 start/06:10 save retains the starting Circle day,
timezone, actual save time and unknown occurrence time after browser reload.
Final browser contexts recorded no uncaught page errors.

Model cases additionally check unchanged-save suppression, tag normalization,
immutable original source/question/edition links, clone-isolated read views,
discard/stale-discard handling, both Save/draft-update commit orders, explicit
conflict resolution, immutable earlier versions, deliberate backdating and
travel, both New York DST transitions, canonical timestamp/named-timezone
validation and content-free deletion metadata. A's evidence selector excludes
drafts/Trash/deletion; existing Athena/legacy-source integration remains B work.

### Commands and results

| Command | Final result |
| --- | --- |
| `node --test tests/writing-model.test.mjs tests/account-scope.test.mjs` | 33/33 passed: 25 new model cases and eight existing account-scope cases. |
| `node --test --test-reporter=tap tests/writing-storage.browser.mjs` | 18/18 passed; final reported suite duration about 8.4 seconds, including setup. |
| `node node_modules/eslint/bin/eslint.js app/os/writing-model.js app/os/writing-model.d.ts app/os/writing-store.ts tests/writing-model.test.mjs tests/writing-storage.browser.mjs` | Passed on the final five files. |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false --strict --skipLibCheck --target ES2022 --lib ES2022,DOM --module ESNext --moduleResolution bundler app/os/writing-store.ts` | Passed; checks the new store and imported type contracts without repository build/cache output. |

Baseline before edits: `node --test tests/account-scope.test.mjs` passed 8/8.
Initial implementation passed 31/31 model/account cases and 15/15 storage cases.
Review then added three focused edge assertions. The command
`node --test --test-name-pattern='conflicting saved correction|timestamps require|Trash hides' tests/writing-model.test.mjs`
failed 3/3: conflict recovery duplicated an already durable candidate, timestamp
validation accepted ambiguous dates, and ordinary draft recovery included
trashed entries. The fixes reused an existing identical candidate, required
canonical UTC/named timezone input, and hid associated drafts until Restore.
After these fixes the full model/account run passed 33/33 and storage passed
15/15. The three final additional storage cases cover the actual Save/update
race, failed draft update and browser timestamp round-trip; the final complete
storage run passed 18/18 and focused lint passed again. Earlier attempts are
not added together as separate unique coverage.

Documentation review passed 88 local links including 29 heading fragments across
the plan, current task, handoff, this record and the preserved decision log.
Whitespace/tables/fences/conflict-marker checks and `git diff --check` passed
with existing LF/CRLF warnings. A 242-file startup hash baseline found only the
four approved record changes, 238 unchanged files and five approved new files,
with no removals. Hash checks preserved each startup historical tail after
newline normalization and the decision log byte-for-byte. New-file formatting
checks also passed. These are document/scope checks, not further runtime tests.

### Limits, invariants and next action

This is the new local engine, not a connected multi-entry editor or general
history UI. Actual New Note/Save/Send/Versions/Undo/confirmation placement,
failure/recovery wording, focus, accessibility and idle/swipe integration still
need B/C implementation and app/browser verification. The existing Note
placeholder fallback and premature Sent source concerns are unchanged.
No full app build, broad suite/lint, repository TypeScript, chapter check,
physical phone/other browser, hosted auth/revocation, Supabase evidence sync,
backup/restore or personal import ran for A. Earlier Reflect fixture/swipe and
tooling gaps remain. Local deletion does not certify remote/derived/log/backup
deletion. Phase 1 is not certified.

The engine reused scoped transactions and verified local atomicity, retry,
account separation, no stale resurrection and local 06:00/DST behavior. No App
Box geometry/type/gap, published chapter/reading, cadence/budget or personal state
changed. No new geometry measurement is claimed. No performance optimization
was justified; the whole-ledger layout is not a measured large-history/startup
budget. Future capacity/retention work must preserve saved versions, drafts,
receipts and deletion protection until a reviewed replacement exists.

Next: review the compatibility/evidence contract and precise B file/check scope
before code, including legacy ownership/unknown dates and invalid derived
context. UI, real import, SQL/cloud work and deployment remain separately reviewed.

---

## Hosted Supabase connection - 2026-10-31

Developer follow-up: after guided Gmail SMTP/template setup, the developer
reported successful sign-in to Circle OS. This is user-reported evidence only;
the agent did not observe the complete journey or inspect final SMTP/templates.
The developer subsequently reported that password reset and logout also work;
these are user-reported results, not agent-observed journeys. Sign-in UI/UX
changes are deferred.

Basic offline return passed in developer testing at the local app address:
Wi-Fi was turned off and the page reloaded; an existing note remained. The
developer edited while offline, reconnected, and confirmed the notes remained.
A further online reload retained those edits. This is user-reported evidence of
local persistence across reload and reconnection. Device/browser details and
network traces were not supplied, and the agent did not observe the journey.
It does not verify Supabase evidence sync (not implemented), cloud backup,
cross-device access or remote session revocation. Refresh/revocation and
cross-device cases remain unverified.

Approved setup scope: project/login configuration, synthetic verification and
evidence. Developer created the project and supplied public connection details.
Ignored `.env.local` selects Supabase mode with its URL and publishable key.
No personal data migration or remote setting change occurred.

Read-only PowerShell `Invoke-RestMethod` requests checked `/auth/v1/settings`
with the public key and `/auth/v1/.well-known/jwks.json`. The initial sandboxed
network attempt failed; an approved retry succeeded. Observed email auth enabled,
`mailer_autoconfirm=false`, `disable_signup=false`, and an EC/ES256 signing key.
Thus confirmation was required, but public signup initially needed disabling.
After the developer changed settings, a read-only settings recheck returned
`external.email=true`, `disable_signup=true`, and `mailer_autoconfirm=false`.
Public signup is now disabled and confirmation remains required. The sandboxed
attempt failed; the approved network retry succeeded. This checks public settings,
not email delivery or a complete hosted account journey.

`node --test tests/supabase-auth.test.mjs`: 10/10 passed. These are focused
synthetic auth tests, not hosted user journeys. No new build/browser verification.
Browser automation stopped because it could not verify Opera's URL. SMTP,
origin/redirects, templates, invitation/password setup, actual login/refresh,
recovery, logout/revocation and offline return remain unverified. Restart the
development server and fully reload after the environment change.

---

## Development onboarding test mode - 2026-10-31

Approved scope: development-only `test` auth mode, isolated synthetic state,
fresh-session action, persistence on reload, production rejection, tests, and
implementation records. This extends the uncommitted login implementation;
HEAD remains `e3dcb3e`. `.env.local`, the existing owner and remote services
were not changed. All browser records below are synthetic, isolated and local.

`tests/development-test-mode.browser.mjs` seeds distinct legacy/account/auth
sentinels and a real-account selection marker before opening the actual app.
At 390x844 and 360x844 it checks Day One without login/name/age, saves priority,
reloads into direction on the same test owner, starts a new empty test, and
checks that the first run and all real/legacy/auth sentinels remain. The control
works above the onboarding splash. External requests are blocked and counted;
final cases made none. No final page errors occurred. Production case checks
the locked configuration screen, absent test controls/reader, and absent test
marker. Browser timezone is Bangkok.

Final commands and results:

- With `NEXT_PUBLIC_CIRCLE_AUTH_MODE=test` and `TZ=Asia/Bangkok`, start
  `node node_modules/vinext/dist/cli.js dev --hostname 127.0.0.1 --port 3222`.
  Build Next with `NEXT_PUBLIC_CIRCLE_AUTH_MODE=test` using
  `node node_modules/next/dist/bin/next build`, then start it on `127.0.0.1:3218`.
  Set `CIRCLE_PRODUCTION_TEST_MODE_ORIGIN=http://127.0.0.1:3218` and run
  `node --test --test-reporter=tap tests/development-test-mode.browser.mjs`:
  **3/3 passed**, including actual production rejection.
- Start Next development on `127.0.0.1:3223` with the same test flag. With
  `CIRCLE_TEST_ORIGIN=http://127.0.0.1:3223`, run the same file: **2/2 development
  cases passed**; the optional production case was skipped in that run.
- The preceding focused command with the same twelve test files now passes
  **103/103**, adding two namespace/production-guard cases to account-scope tests.
- `node --test --test-reporter=tap tests/account-storage.browser.mjs`:
  **11/11 passed**. `node --test --test-reporter=tap tests/supabase-auth.browser.mjs`:
  **10/10 harness cases passed**, with two optional Supabase production cases
  skipped because the production server in this slice used `test` configuration.
- `node node_modules/eslint/bin/eslint.js app/os/account-scope.js app/os/account-scope.d.ts app/os/auth tests/account-scope.test.mjs tests/development-test-mode.browser.mjs`:
  passed. Vercel TypeScript passed. Next and Vinext production builds passed
  with the test flag; default legacy build artifacts were restored afterward.
- Read-only document audit: **36 local links/fragments passed**.
  `git diff --check` passed with existing LF/CRLF notices.

Initial attempts: Vinext with its default localhost binding was not reachable
at the test's IPv4 address; startup also emitted declaration-file scan warnings.
Using the explicit IPv4 host opened the server. Initial optimizer reloads then
reported invalid-hook/multiple-renderer messages; a clean restart after dependency
optimization passed both cases with no source/framework configuration change.
The test initially read state before the provider's first save and seeded the
Next dev tools' sandboxed frames. It now waits for persisted state and seeds
only its own origin. Those failed attempts are not counted as verification.

No shared App Box geometry, chapter versions, budget, Athena, merge/clearing or
06:00-day rule changed. No new geometry measurements or broad optimization are
claimed. Hosted auth/SMTP, physical phones, prior Reflect failures, broad
lint/suite and dependency-audit gaps remain as recorded above/below. Test mode
never authorizes a server request or claims legacy data for a new account.

---

## Supabase account entry - 2026-10-31

### Scope and isolation

Approved browser login slice: invitations only, confirmed email, password entry
and recovery, alias, persistent sessions, offline local use, and logout. No real
account, owner profile/day records, provider, or hosted Supabase project was
accessed. The existing `.vscode/settings.json` was preserved. Branch
`paing-branch`, starting HEAD `e3dcb3e`; application changes remain uncommitted.

`tests/supabase-auth.browser.mjs` bundles a static harness importing the real
auth boundary, official SDK, provider, and local stores. Its isolated Auth fixture
signs ES256 JWTs and intercepts token, user, verification, recovery, logout, and
JWKS requests at a synthetic origin. All other external traffic is blocked.
The two production cases use the actual Next app at `127.0.0.1:3218`. Chromium
viewports are 390x844 and 360x844 with Bangkok timezone. The actual service worker
and `context.setOffline(true)` verify cached navigation/code, rather than merely
mocking an online flag. Generated harnesses/screenshots stay under ignored `work/`.

### Final checks

- `node --test tests/account-scope.test.mjs tests/day-one.test.mjs tests/day-one-simplification.test.mjs tests/phases.test.mjs tests/chapter-engine.test.mjs tests/day-door.test.mjs tests/protocol-home.test.mjs tests/first-use-setup.test.mjs tests/habit-identity.test.mjs tests/chapter-capabilities.test.mjs tests/chapter-splash.test.mjs tests/supabase-auth.test.mjs`: **101/101 passed**.
- Build Next with `NEXT_PUBLIC_CIRCLE_AUTH_MODE=supabase`,
  `NEXT_PUBLIC_SUPABASE_URL=https://circle-auth.test`, and
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=synthetic-publishable-key`, using
  `node node_modules/next/dist/bin/next build`. Start with
  `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3218`.
  With `CIRCLE_AUTH_PRODUCTION_ORIGIN=http://127.0.0.1:3218`, run
  `node --test --test-reporter=tap tests/supabase-auth.browser.mjs`:
  **12/12 passed, none skipped** on final application code.
- `node --test --test-reporter=tap tests/account-storage.browser.mjs`:
  **11/11 passed**. Earlier storage invariants remain covered.
- Rebuilt Next in default legacy mode, started the same production server,
  then ran `node --test --test-reporter=tap tests/day-one.browser.mjs` with
  `TZ=Asia/Bangkok`: **9/9 passed**. Existing Day One, old-version resume,
  publication/Quest paths, and Protocol/Week setup remain covered.
- `node node_modules/next/dist/bin/next build` passed in Supabase and default
  legacy modes, including the Vercel TypeScript configuration.
- `node node_modules/vinext/dist/cli.js build`: passed; existing route
  classification limitations remain. No server configuration was published.
- `node node_modules/eslint/bin/eslint.js app/os/auth app/os/pwa-register.tsx public/os-sw.js tests/supabase-auth.test.mjs tests/supabase-auth.browser.mjs app/os/layout.tsx app/os/mirror/page.tsx`: passed.
- Shell ESLint JSON diagnostics were compared against `git show HEAD:app/os/circle-os-shell.tsx`
  using `--stdin --stdin-filename app/os/circle-os-shell.tsx`. Both retain
  six memoization, two purity, and one immutability errors, plus one unused-import
  warning. The changed condition adds no diagnostic; full lint is not clean.
- A read-only Node audit checked 34 local document links/fragments: passed.
  `git diff --check` passed with existing LF/CRLF notices.

Coverage includes A/B login and return, reload, retained legacy bytes, empty
other-account state, wrong credentials, unconfirmed email, reset request,
invalid/expired links, invitation password/alias steps, password-step reload,
successful recovery retaining evidence, offline reload with an expired signed
proof, offline edits and logout, reconnect rejection, cross-tab logout, delayed
session checks, forged markers/proofs, and invalid configuration. Production
accounts enter Day One without real name/age and can log out above its splash.
No final browser page errors occurred. Synthetic login/logout screenshots at
both widths were inspected; login had no horizontal overflow and its account
touch target measured at least 44px. Shared App Box tokens were not changed.

### Attempts, fixes, and remaining limits

The npm shim was blocked by NVM, so installation used the installed npm CLI
directly; network installation required escalation. Initial interrupted network
installation and two incorrect CLI paths are not successful checks. Installation
reported 43 audit findings across the dependency tree; they were not triaged
here. The new dependency versions are pinned in the manifest/lockfile.

Early development-harness offline runs failed due to environment/caching and
readiness issues; the harness now builds static production-style resources.
Subsequent checks exposed the root `/os` scope, first-load asset priming, and
client-claim timing. The worker now awaits claims and acknowledges completed
cache priming before the test disconnects. A production run exposed the splash
blocking the account control; its menu now stays above the splash without
unmounting the underlying form. All affected cases were rerun after these fixes.

Synthetic Auth responses do not certify actual email delivery, invitation-only
project settings, real token rotation/revocation, redirect configuration, hosted
policies, or phone/browser behavior. No Supabase evidence schema or sync exists
yet. Cached keys/records are not device encryption; expired-token acceptance is
only for the approved local offline path. The default legacy runtime and owner
data remain separate until migration is reviewed. Manual lost-email recovery,
existing Reflect failures, broad-suite/lint, and wider release gates remain open.

---

## Account-separated storage - 2026-10-31

### Scope and setup

The developer approved the storage boundary, pending-work guards, direct admin
callers, synthetic tests, and continuity records. Supabase auth, provisioning,
real-data migration, membership, and deployment are excluded. The legacy app
continues using its existing records. Account mode is a foundation for a later
verified-auth adapter; the local marker alone is not proof of identity.

New tests: [account-scope.test.mjs](../tests/account-scope.test.mjs) and
[account-storage.browser.mjs](../tests/account-storage.browser.mjs). The latter
starts a test-only Vite page at `http://127.0.0.1:3220` that imports the real
React provider, store, publication hook, pin helper, and sync client. No test
route or account-switch control was added to production. Chromium uses isolated
contexts, Bangkok time, synthetic accounts A/B and legacy data, and real
IndexedDB. External requests are blocked. Basic switching/reload/publication
cases run at 390x844 and 360x844; the remaining race/failure cases run at 390x844.
No owner browser, private writing, profile server, or AI provider was used.

### Final storage checks

- `node --test tests/account-scope.test.mjs tests/day-one.test.mjs tests/day-one-simplification.test.mjs tests/phases.test.mjs tests/chapter-engine.test.mjs tests/day-door.test.mjs tests/protocol-home.test.mjs tests/first-use-setup.test.mjs tests/habit-identity.test.mjs tests/chapter-capabilities.test.mjs tests/chapter-splash.test.mjs`: **91/91 passed** (six new scope cases and 85 existing cases).
- `node --test --test-reporter=tap tests/account-storage.browser.mjs`: **11/11 passed** on final application code, without page errors.
- `node node_modules/next/dist/bin/next build`: passed on final code, including TypeScript and static generation.
- `node node_modules/vinext/dist/cli.js build`: passed on final code; existing static route-classification limitations remain.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false -p tsconfig.vercel.json`: passed. This is the Vercel configuration, not a fresh result for the previously failing standalone configuration.
- `node node_modules/eslint/bin/eslint.js app/os/account-scope.js app/os/account-scope.d.ts app/os/circle-os-store.ts app/os/circle-os-ai.ts app/os/chapters/chapter-publication-store.ts app/os/chapters/use-chapter-publications.ts app/os/day-door.js app/os/day-door.d.ts app/os/admin/chapter-editor.tsx tests/account-scope.test.mjs tests/account-storage.browser.mjs`: passed. Shell ESLint JSON diagnostics retain the pre-edit six memoization errors, two purity errors, one immutability error, and one unused-import warning.
- A read-only Node check verified all 25 local links/fragments in the three updated continuity records. `git diff --check` passed with the existing LF/CRLF warnings.

Account A starts without legacy records, private chapters, or pins. After saving
A, switching to B shows neither A's saved evidence nor unsaved form text. B saves
and reloads separately. Logout removes the evidence subtree in both open tabs;
signed-out store reads fail. Signing back into A restores only A. Legacy
localStorage bytes captured immediately before switching remain identical.
Account entry does not claim an old profile.

Queued reads, saves, and chapter writes reject after their captured scope
closes. A live IndexedDB transaction aborts without overwriting its previous
durable value; another-tab logout also aborts a live transaction. Old provider
callbacks are inert. An intentionally delayed legacy fetch is aborted/rejected,
including when a mock ignores cancellation; a delayed startup cannot repopulate
the newly mounted account. Account-mode sync makes no legacy server request.
Writes accepted into localStorage before switching stay in that account's copy.

Newer localStorage wins within an account; corrupt/missing local JSON falls
back to that account's IndexedDB. It does not read legacy v1 or another account.
Offline edits and an empty save survive a reload after connectivity returns.
Conflicting edits to an existing private chapter version reject and retain the
original content. No server-merge, real acknowledgement, or migration result is
implied by these local checks.

### Broader production regression checks and unresolved failures

The final Next build ran at `http://127.0.0.1:3218` with `TZ=Asia/Bangkok`.
With the same timezone, the command
`node --test --test-reporter=tap tests/day-one.browser.mjs tests/core-recovery.browser.mjs`
passed **20/21**. All nine Day One cases passed, including offline completion,
reload, Protocol, old versions, Quest/publication delivery, and Week Setup.
Core recovery passed 11/12. The 360px authored Reflect case retained the
placeholder `synthetic-walk-block` instead of the test's newly installed block
reference after its direct fixture replacement. No real evidence was involved.

An isolated rerun using
`node --test --test-reporter=tap --test-name-pattern='Reflect evidence and authored reading at 360px' tests/core-recovery.browser.mjs`
failed at the first swipe: saved `vision-between.index` stayed undefined rather
than becoming 1. A subsequent core-only run with
`node --test --test-reporter=tap tests/core-recovery.browser.mjs`
passed **9/12**: derived/authored at 390px and authored at 360px timed out at that
swipe. These are failed checks, not a passing regression certification.

For comparison, a disposable source copy preserved the working tree's existing
Day One and chapter bundle. The seven previously unchanged storage/client/
publication/pin/admin files were restored from HEAD `5bc8ccb`; the shell's
original provider block was restored from HEAD and its scope import removed.
The comparison had no remaining imports of the scope helper. A Next Webpack
production build passed, and the same isolated 360px authored-reading command
failed with the same first-swipe timeout. This establishes that swipe failure
also occurs before the storage change; it does not establish the cause of the
initial fixture-reference mismatch. Fixture/autosave timing and cover readiness
are possible explanations, not confirmed fixes. Reflect's broader verification
remains open. No production gesture, reading model, or existing test was changed
to make this check pass.

The temporary in-repository comparison was removed after verification, its
dependency junction removed without touching the real dependencies, and both
local Next servers stopped. Preliminary cross-drive Turbopack and Webpack
comparison builds failed on dependency-junction resolution; the successful
comparison used a same-drive copy and `next build --webpack`. Early Vite harness
attempts also needed a JSX-free virtual entry and a test-only `process.env`
definition for Next imports. Final harness and production checks use their
reported configurations. Verification ran on Node 24.22.1; older Node versions,
physical phones, other browsers, and production Supabase auth/sync remain untested.

### Invariants and next action

No geometry, typography, gap, budget, chapter content, edition content, merge,
acknowledgement, or 06:00 day rule changed. Focused tests retain the existing
clearing/stale-merge and day-boundary coverage; no new geometry measurements or
live-sync proof is claimed. The new runtime helper uses JavaScript and a matching
declaration so existing JavaScript callers need no TypeScript runtime loader.
The storage routing is not encryption or server authorization. Future auth must
verify ownership before mounting personal content and must handle recovery and
revocation. Next: review that auth implementation scope; separately resolve the
Reflect fixture/swipe verification gap before release. No extra performance
optimization was justified. Existing Phase 1 and broader verification gaps stay open.

Updated: 2026-10-30

## Goal

Verify that a new tester can complete first-use setup, record a daily activity
or moment, reload without losing it, and see Reflect observations grounded in
that test data. This remains the active task in `docs/CURRENT_TASK.md`.

## Test setup

- Browser automation: Playwright 1.64.1 with Chromium 156.0.8078.4.
- Device mode: isolated headless Chromium context with mobile emulation,
  viewport 390×844, touch enabled. No physical phone was used.
- Test identity: synthetic name `Journey Tester`, age 34.
- Data safety: each run used a fresh Playwright context. No existing browser
  profile or owner data was read, cleared, or changed. The test context was
  closed after the run, so its synthetic state is not available to continue.
- Local server: `node node_modules/vinext/dist/cli.js dev`, at
  `http://localhost:3000`.

## Completed and verified

- The initial name-and-age form accepted the synthetic test values and opened
  Today.
- The 11-page Day One chapter was completed. Text pages advanced with one
  Continue tap each; the two info pages advanced with a left swipe; the choice
  page advanced after choosing `Mind — how you think`.
- In a prior isolated run, the profile remained after a full reload. The saved
  Today content appeared after a brief empty shell; the name-and-age screen did
  not flash. The developer's reported onboarding flash was not reproduced.
- Reflect opened at `/os/mirror` and displayed Vision and Athena's Reading. It
  showed `Still learning` and `Waiting to sync` without a daily test entry.
  This verifies that the route rendered, not that an observation matched
  recorded activity.
- The Day One Continue pages advanced on their first click. This does not rule
  out the reported two-click issue in other flows.
- No Playwright `pageerror` events or ResizeObserver overlay were observed in
  the automated journey.

## Reproduced blocker: bug 17

Steps in the full journey run:

1. Open Today in the fresh context and complete name-and-age setup.
2. Complete the Day One chapter.
3. Scroll to `Set your usual day` and open Log setup.
4. Accept wake time `07:00`, advance to sleep, and set sleep time to `22:30`.
5. Tap Continue once on the sleep page.

Observed result: the Log setup cover, `Set your usual day. Swipe to begin`,
returned within 100–1,400 ms. The Log timeline and its `Now` action did not
become available. A right swipe on the returned cover did not dismiss it in
this run. This reproduces bug 17 as described in `bugs.md` and blocked recording
a daily activity.

The run did not show the `Your daily log is ready` page reported by the
developer; it returned to the setup cover after the sleep step. Keep that
difference in the reproduction notes rather than assuming the same intermediate
page was seen.

## Not completed

- No daily activity or moment was recorded because the Log timeline could not
  be reached.
- Persistence of a daily entry after reload is unverified. The earlier reload
  check verified only the synthetic profile.
- Reflect could not be checked against test activity. Its displayed reading
  without activity is not evidence that it reflects the test data.
- The user-reported bugs other than bug 17 remain unverified unless their
  status is explicitly updated in `bugs.md`.

## Follow-up journey run — 2026-10-30

### Completed and verified

- Repeated first-use setup in a fresh headless Playwright Chromium context at
  390×844 with mobile emulation and touch enabled. Used only the synthetic
  profile `Journey Tester`, age 34. The name-and-age form opened Today.
- Completed all 11 Day One pages with synthetic answers. Text answers advanced
  with one Continue tap each, the choice page advanced after choosing
  `Mind — how you think`, and the two information pages advanced by swiping
  left. The final protected completion swipe closed the chapter.
- Opened the Log setup card. The run showed two steps: wake time and sleep
  time. It accepted `07:00` and `22:30`.
- After Continue on the sleep step, the Log card returned to
  `Set your usual day. Swipe to begin`. The timeline and `Now` action were not
  available. Reopening the setup up to three times did not expose the timeline.
  This reproduces bug 17 again; this run did not show the `Your daily log is
  ready` page described in the user report.
- Reloaded the same isolated context after the Log attempts. Today still
  greeted `Journey Tester`; the first-use screen did not reappear. The app used
  the `circle-os-state-v2` local-storage key.
- Opened Reflect at `/os/mirror`. Vision and Athena's Reading rendered, showing
  `Still learning` and `Waiting to sync` without a daily entry.
- No Playwright `pageerror` was recorded. The app server on port 3000 returned
  HTTP 200.

### Still not verified

- No daily activity or moment could be recorded because Log never exposed its
  timeline. Entry visibility and persistence after reload remain unverified.
- Reflect could not be compared with recorded activity, so grounded
  observations remain unverified. Its empty-state text is not evidence of a
  successful reflection check.
- The run used headless mobile emulation, not a physical phone or the
  developer's browser. Other reported bugs remain unverified except bug 17.
- No application code was changed and no bug was fixed. Per the developer's
  preference, this pass recorded findings only.

## Environment note

On server restart, Vinext reported a dependency-scan failure with parse errors
on TypeScript declaration files and skipped pre-bundling. The app still served
`/os` with HTTP 200, and the browser journey continued. No app code was changed
to address this warning.

## Bug 17 fix verification — 2026-10-30

### Change

- The ordinary-publication selector now collapses each chapter to its newest
  published version before choosing what to deliver. This prevents old
  `log-setup` versions from being offered one after another.
- A completed published Log setup now writes its wake and sleep answers to the
  profile's routine evidence.

### Verified journey

- Used fresh isolated headless Playwright Chromium at 390×844 with mobile
  emulation and touch enabled. Synthetic profile: `Journey Tester Log Fix
  1030`, age 34. No existing browser profile was opened or cleared.
- Completed name-and-age setup and all 11 Day One pages with synthetic answers.
- Completed the newest published Log setup (`log-setup@3`) with wake `07:00`
  and sleep `22:30`. After `Your daily log is ready`, a left swipe opened the
  Log timeline instead of returning to its setup cover.
- The timeline showed `Now`, `Wake up` at 07:00, and `Sleep` at 22:00. Saved
  `circle-os-state-v2` contained the completed setup run and routine answers
  `07:00` and `22:30`.
- Added the synthetic moment `Log setup smoke test` at 08:00, then reloaded
  within the same isolated context. The moment remained visible. No Playwright
  `pageerror` events occurred.
- Focused chapter tests: 26 passed, 0 failed. Build:
  `node node_modules/vinext/dist/cli.js build` completed successfully.

### Remaining journey work

- Reflect was not compared against this newly recorded moment, so evidence
  grounding remains unverified.
- Other user-reported bugs remain unverified or open. The run used headless
  mobile emulation, not a physical phone.

## Continue bug check — 2026-10-30

### Completed and verified

- Used the existing app at `http://localhost:3000/os/mirror` and isolated
  headless Playwright Chromium contexts at 390×844 with mobile emulation and
  touch enabled. Both profiles used synthetic names and age 34; no existing
  browser profile was opened or cleared.
- On the first Habit question (`4/6`, “What small habit will you do?”), filled
  a synthetic answer and tapped Continue once. Within 450 ms the page advanced
  to `5/6`, “When and where will you do it?” The reported first-tap failure
  did not reproduce on this path.
- In a separate context, filled the first Day One answer on `1/11` and tapped
  Continue once. Within 450 ms it advanced to `2/11`.
- Neither browser context recorded a Playwright `pageerror`.

### Limits and next step

- These checks cover the first Habit question and the first Day One question
  only. They do not verify all Continue controls or disprove the broader report
  in bug 19. No code was changed because the failure did not reproduce.
- Bug 10 remains a user-reported issue, marked “not reproduced in this check,”
  not fixed. To continue, collect the exact page and timing from the original
  report or test the next specific Continue path in an isolated context.

## Habit swipe check — 2026-10-30

### Completed and verified

- Used a fresh isolated headless Playwright Chromium context at 390×844 with
  mobile emulation and touch enabled. Completed Day One using a synthetic
  profile, then opened the first Habit chapter.
- On Habit page `1/6`, one left swipe advanced to `2/6`. One right swipe
  returned to `1/6`. A left swipe then advanced to `2/6`, and a second left
  swipe advanced to `3/6`. No Playwright `pageerror` occurred.
- The report that left swipe only advances after first swiping right did not
  reproduce. Right-swipe-back itself did reproduce.

### Product rule conflict and next action

- `app/os/APP_SESSION_STANDARD.md` says a person may move backward in an open
  Journey to edit an answer before confirmation. Habit uses the shared
  `SwipeSession` engine; disabling backward swipes there would affect every
  chapter Journey. The developer chose to keep the current behavior for now.
  No code was changed.

## Next session: resume here

1. Read `AGENTS.md`, `docs/CURRENT_TASK.md`, this file, the latest
   `docs/SESSION_HANDOFF.md` entry, and `bugs.md`. Do not read or print
   `.env.local`.
2. Start the local server with `node node_modules/vinext/dist/cli.js dev` if it
   is not already running.
3. Bug 17 is fixed and verified: `log-setup@3` completed into the Log timeline,
   and the synthetic 08:00 moment survived reload. Do not repeat that setup
   unless checking another change.
4. Bug 10 did not reproduce on the first Habit question or first Day One
   question after one Continue tap. Keep it open as a user report; bug 19's
   broader claim remains unverified.
5. Bug 11's left-swipe failure did not reproduce; right-swipe-back worked as
   designed by the current Journey standard. The developer chose to keep this
   behavior for now; no gesture code change is planned.
6. Continue the journey by opening Reflect in the same isolated context and
   comparing its observations with `Log setup smoke test`. Record whether it
   states direct evidence or inference, then update `bugs.md` and this record.
7. Keep the other user-reported findings separate; reproduce them before
   changing their statuses.
8. Update `docs/CURRENT_TASK.md` and append a dated entry to
   `docs/SESSION_HANDOFF.md` after further work.

Playwright is installed as a development dependency, and Chromium is installed
in the machine's Playwright browser cache. No reusable journey test file or npm
script has been added yet.

## Bug 12 — Habit answers not reflected in the result — 2026-10-30

### Reproduced before the fix

- In a fresh isolated headless Playwright Chromium context at 390×844, completed
  Day One with the synthetic answer `ONBOARDING ANSWER`, then completed the
  first-use Habit setup using three distinct answers.
- The completed `habit-building@1` run retained all three Habit answers, but
  `habits.definitions` still contained only the Day One Habit with
  `ONBOARDING ANSWER`. The Habit answers had no effect on the saved Habit.
- No Playwright `pageerror` occurred during the reproduction.

### Fix and verification

- The first fix covered the first-use publication path, but browser testing
  still reproduced the bug. The built-in `habit-building@1` chapter is delivered
  through the regular publication branch, which still had no Habit projection
  callback. The saved run therefore contained the three answers while the Day
  One Habit still showed its onboarding answers.
- Added `applyHabitBuildingCompletion` to the regular published
  `habit-building` completion path as well as the first-use and compiled paths.
  The hydration repair also recognizes completed `habit-building`
  publications that are not marked first-use. It updates the existing starter
  Habit, keyed by run ID, and avoids overwriting a later manual edit.
- Playwright Chromium, isolated context, mobile emulation at 390x1400: completed
  Day One and `habit-building@1` using distinct action, cue, and identity
  answers. After the final forward swipe, the run was `completed`; the existing
  Habit row showed all three answers and matching rendered text. After reload,
  the run and Habit values were still present. No page errors occurred.
- `node --test tests/habit-identity.test.mjs tests/first-use-setup.test.mjs`:
  17 passed, 0 failed.
- `node node_modules/vinext/dist/cli.js build` completed successfully.
- `node node_modules/vinext/dist/cli.js build`: completed successfully.

### Remaining check

- The browser test covered a newly completed run and reload persistence. It did
  not inject an already-completed broken run to exercise the hydration repair
  branch directly. The regression tests cover projection and repair wiring;
  stored-state recovery remains a useful follow-up check.

## Phase 1 — saved Habit recovery and Reflect grounding — 2026-10-30

The developer approved browser regression coverage, focused checks, and
updates to the journey, bugs, task, and handoff records. No application fix
was authorized or made. Branch `paing-branch`, HEAD `7ffd3b2`.

### Setup and commands

- Added [tests/core-recovery.browser.mjs](../tests/core-recovery.browser.mjs).
  Start the isolated server with PowerShell:
  `$env:TZ = 'Asia/Bangkok'; node node_modules/next/dist/bin/next dev --port 3218`.
  The browser uses the same timezone and current clock. The test computes
  the Circle date using the 06:00 boundary; it does not test the boundary itself.
- Fresh Chromium context per case, mobile/touch emulation at 390x844 and
  360x844, default motion. Only requests to `http://localhost:3218` are
  allowed. No owner browser, profile server, personal records, or AI service
  was used. Synthetic completed setup runs bypass unrelated onboarding.
- `node --test --test-reporter=tap tests/core-recovery.browser.mjs`:
  **12 passed, 0 failed** on final code (about 696 seconds).
- `node --test tests/habit-identity.test.mjs tests/first-use-setup.test.mjs tests/athena-memory.test.mjs tests/athena-alignment.test.mjs tests/athena-pricing.test.mjs`:
  **64 passed, 0 failed**.
- `node node_modules/eslint/bin/eslint.js tests/core-recovery.browser.mjs`:
  passed. Documentation audit passed (14 links, four heading fragments);
  whitespace and `git diff --check` passed with existing LF/CRLF warnings.
  This session ran no full build or broad test/lint suite.

### Observed behavior

At both widths, loading a completed `habit-building@1` run repaired the old
starter's action, cue, and identity. With no starter it created one Habit.
Two further reloads kept one row, the same answers, and the run marker.
A later manual edit remained intact across the same reloads. This directly
covers the startup recovery path left unverified in the earlier Bug 12 entry.

For each Reflect mode, the test saved `Walk in the park` at 08:00 through
Log's actual controls and verified it after reload. Applying `priceDays`
to that saved browser day returned one recorded hour and one walking hour.
This is an arithmetic assertion on saved evidence, not proof that Reflect
recalculates prepared prose when a Log entry changes.

An empty reading stayed in `Athena is still learning.` A synthetic derived
observation displayed the recorded walk, with a separately labelled working
guess; it minted no edition. Synthetic authored prose displayed its cover
and reading text and retained exactly one unchanged edition. Fixture source
references were linked to the UI-created Log record. Navigation preserved
the activity and edition archive. Final cases had no browser page errors.

### Attempts and remaining limits

Initial fixed browser time disagreed with server-rendered time and caused a
hydration mismatch. Both now use Bangkok and the actual clock. Early attempts
were stopped during diagnosis; a startup wait also timed out. Corrected the
Habit selector to a text field, compared manual edits with normalized state,
and waited for saved page indices and transition completion between reading
swipes. The corrected full run passed; no runtime fix was needed.
Next dev also warned about smooth scrolling during route transitions; no
application change was made for that warning.

Prepared memory was deliberately installed as a synthetic fixture, not
produced by Athena from the activity. Generation quality, scheduler freshness,
real source selection, server acknowledgements/merges, offline retry, other
browsers, physical phones, and geometry remain outside this verification.
Existing TypeScript/build and broader-suite limitations were not rerun.
No bug beyond this bounded coverage is newly declared fixed.

## Shorter Day One - 2026-10-31

### Scope and setup

The developer approved Day One v3 implementation, its tests, continuity records,
and the finish summary in the shared player. Their correction allows the sole
user to see v3 after completing an older version. Existing access and records
remain preserved. Tests used synthetic isolated profiles, never owner data.

Final browser setup: `TZ=Asia/Bangkok`, Next production server at
`http://127.0.0.1:3218`, Chromium at 390x844 and 360x844, mobile emulation and touch
capability. The test intercepts and blocks every request outside that origin.
Fresh isolated browser contexts include isolated IndexedDB publication storage.
Four main-flow cases also enter and finish while the browser is offline, then
restore local-server connectivity before reloading.

### Commands and results

- Baseline: `node --test tests/phases.test.mjs tests/chapter-engine.test.mjs tests/day-door.test.mjs tests/protocol-home.test.mjs` passed 42/42 before implementation.
- Final: `node --test tests/day-one.test.mjs tests/day-one-simplification.test.mjs tests/phases.test.mjs tests/chapter-engine.test.mjs tests/day-door.test.mjs tests/protocol-home.test.mjs tests/first-use-setup.test.mjs tests/habit-identity.test.mjs tests/chapter-capabilities.test.mjs tests/chapter-splash.test.mjs` passed 85/85.
- With Bangkok time set, `node --test --test-reporter=tap tests/day-one.browser.mjs` passed 9/9 against the final production build.
- `node scripts/chapter-compiler.mjs --check` passed: 33 sources, zero external Quest sources; baseline was 32 sources. The bundled Quest registry was left unchanged.
- `node node_modules/next/dist/bin/next build` and `node node_modules/vinext/dist/cli.js build` passed on the final application code.
- `node node_modules/eslint/bin/eslint.js app/os/day-one-model.js app/os/chapters/chapter-player.tsx tests/day-one.test.mjs tests/day-one-simplification.test.mjs tests/day-one.browser.mjs` passed. Shell ESLint was compared with HEAD using JSON reports: both have six memoization errors, two purity errors, one immutability error, and one unused-import warning. No new lint finding remains.
- `node node_modules/typescript/bin/tsc --noEmit` still fails with TS2307 for `cloudflare:workers` in `db/index.ts`. This matches the recorded baseline gap; the Next production build's own TypeScript phase passed.
- A comparison against HEAD confirmed every one of the 35 pre-existing bundled chapter versions retained identical content. Only `day-one@3` was added. Source `Day One.md` was preserved; the new external file is `D:/CircleOS/Chapters/Published Soruces/Day One v3.md`.

### Observed outcomes

At both widths, two uncertain answers and either a skipped or supplied optional
action reached the finish Page. The Page displayed only the supplied words.
Reload during the journey resumed the next question with earlier answers intact.
Offline progress remained in the local outbox. Completion returned to the app
without another automatic exercise and created no declarations, identities,
Habits, goals, tasks, or Protocols. Habit Building was not stored as completed.

Routine's idle view made Protocol reachable. Its existing Start a phase action
created one draft only when chosen; the draft and Day One answers survived reload.
An older completed profile could see the new automatic cover. Quest entry saved
the same new answers while retaining the older run. A partially answered v2
resumed its original info Page and answers across reloads. A synthetic Day One
publication delivered through Thoughts completed without a duplicate setup sheet
or automatic greeting, using the shared outcome handler.

Week Setup was offered after a synthetic v3 completion on the prior Circle day.
Without any old Day One Character, habit, or commitment records, the full Week
Setup journey completed and saved one goal, linked task, and Protocol, with no
Habit invented. Reload retained completion. Focused tests separately checked
legacy outcome idempotence, new completion preserving existing records, dated
answer clearing through a stale merge, and the 05:59/06:00 Week-offer boundary
for old and new Day One versions. No final browser page errors occurred.

### Attempts, limits, and next action

Early browser selectors assumed the cover's authored Begin label and a Routine
region role. They were corrected to the actual accessible Begin name and named
session element. The first publication fixture marked an empty Habit run complete
and triggered normal recovery; it now defers that unrelated setup instead.
Publication integration exposed a second route through the Thoughts scheduler;
both it and direct delivery now use the same Day One handler and completion return.
Finishing no longer opens a second automatic greeting in that case.

A reload aborted during a development-server refresh while source edits/builds
were ongoing. That run was stopped; the final full run used the stable production
server and passed. A synthetic mobile summary screenshot was visually inspected.
No geometry tokens, typography, gaps, or chapter budgets changed, so no new
Note/Thoughts/Habit/Protocol geometry measurement is claimed. No additional
performance optimization was justified beyond sharing the inconsistent outcomes.

These results do not certify real server acknowledgements, offline recovery to
that server, personal Athena preparation, physical phones, other browsers, the
broad suite, or full lint. Earlier Phase 1 gaps remain open. Next is developer
use and wording review; no other chapter revision or deployment is included.
## Bottom navigation (2026-11-10)

Approved dark-glass navigation and intentionally empty Home/Explore routes.
Final production-CSS run: 8/8 passed at 360/390/416px. Commands use installed
Node v24.22.1 at C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/
v24.22.1/node.exe and PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/
ms-playwright. With CIRCLE_PRODUCTION_CSS=1:

`node --test --test-name-pattern="bottom navigation|full-page Note is button-only|shared App Box geometry" tests/writing.browser.mjs`

The tests use actual components, stores and final Next-built CSS with synthetic
accounts and blocked external requests. They verify four destinations/current-page
semantics, empty Home/Explore bodies, 28px SVGs, 44px minimum targets, in-tool
visibility, Today-root return, accepted Note preservation across route switches,
simulated keyboard viewport hiding/reappearance and scrollable Footer clearance.
Full-page Note paths cover reload/browser hash Back, long writing, History,
Trash and Restore. Root routing in the harness is a test router, not a full Next
browser-history certification. Keyboard geometry is simulated, not a real phone
keyboard. Inspected outputs/bottom-navigation-390.png; companion 360/416 images
are available. Existing ResizeObserver loop notifications remain.

At 360x844 and 390x844, opened Note, Thoughts, Habit and Protocol frames each
measure 666px; foreheads are 48/48/24/48px, with no inner scroll panel. The
360x740 Note journey retains a 562px floor and 48px forehead; long writing grows
downward. All Footer actions can be scrolled above navigation.

Final Next build (node node_modules/next/dist/bin/next build), including TypeScript,
passed and includes /os/home and /os/explore. Focused ESLint for bottom-navigation,
the two new route files and writing.browser.mjs passed; design-system tests pass
2/2. A shared-token correction was followed by rebuild and the final 8/8 run.
Initial sandbox browser requests failed with ERR_NETWORK_ACCESS_DENIED and the
CSS worker could not connect; both passed on authorized outside-sandbox runs.
An initial Note 416px acceptance timeout passed in final reruns. Historical
geometry tests expected compact/hidden writing; updated their fixture to open
Note and check the already approved full-page contract. Fixed the test router
to clear tool hashes like actual cross-route navigation. No application data
or save engine was changed to satisfy tests. No broad optimization justified.
Physical keyboards/devices, other engines, hosted sync, broad suite and Vinext
build remain unverified in this slice. Local Next preview refreshed outside the
sandbox on 3012; HTTP checks for /os/home and /os/explore each return 200.
Prior work preserved; no staging, commit or deployment.

## Reflect glass and panel removals — 2026-12-01

The Next development route on port 3226 passed in Chromium at 360, 390 and
416px. Both panels reported the shared 12px blur and 1.2 saturation. The
suggestion box, Chapter History and Resume Day One were absent. The three
detail paths, their return focus, and the empty and populated Athena archives
continued to work.

Six focused writing-harness cases passed. The overview cases at all three
widths saved and reloaded a synthetic completed answer and unfinished Day
One run without exposing a history or resume control. The 390px glass case
matched Today’s computed background, border, radius, shadow, filter and edge
highlights. In Chromium, a test stripe behind Reflect had a channel range of
28 with the filter active and 237 with it disabled. Forced colors removed the
filter. The 390px root and local swipe case and reading-reply case also passed.
TypeScript and focused ESLint passed. Verification used desktop Chromium at
phone widths.

## Reflect app overview — 2026-12-01

Playwright Chromium opened the actual Next development route `/os/mirror`
at 360, 390 and 416px with isolated test accounts. An unsure onboarding
choice stayed visible as entered. Two synthetic accounts with a chosen
direction showed its entered detail and a dated authored reading. The empty
account showed No readings yet with no date. Each of the three buttons opened
its detail, and Back returned focus. The reading archive showed the saved
edition or the empty archive as appropriate. No page errors were recorded.

The focused writing harness passed the overview and saved Chapter History at
all three widths, including opening a saved answer. Root gestures passed at
all three widths, including declaration swipes inside Reflect. Immutable
Athena History and declaration editing passed at 360 and 390px. Offline
Athena History, account changes, and a reading reply through the writing
ledger passed at 390px. The focused TypeScript and ESLint checks passed.

The older Chapter History cases timed out on the retired Quest carousel
selector. The broad Page-spacing audit stopped at two matching Today check-in
sessions before it reached Reflect. Existing ResizeObserver notices recurred
in reading History. No hosted deployment or physical-phone check ran.

## Reflect glass panel draft — 2026-12-01

Playwright Chromium checked the standalone export at 360, 390 and 416px.
It found two glass panels and no visible overview heading. Athena’s readings
occupied the top panel. Two separate buttons and an Orange divider occupied
the lower panel. The panel gap measured 16px, with 24px screen gutters and
insets. Computed type measured 28px for Athena’s heading, 18px for the
personal row headings and 18px for the excerpts. Populated tap targets were
at least 81px tall. Forced colors removed the glass blur.

Keyboard and touch checks covered details, History, return focus and all
three empty previews. The first-visit setting survived reload. The fragment
script compiled and matched the standalone export. The live Reflect route
and physical phones were outside the check.

## Reflect draft review — 2026-12-01

An inline Playwright Chromium check opened the standalone concept at 360,
390 and 416px. It verified Athena’s readings first, then What matters to me
and What I’m learning. Enter opened all three populated details. History Back
and sample entries returned to the matching detail, and detail Back focused
its opening row. Touch opened and returned from all three first-visit details.
Empty details had no History button. Reload retained the first-visit setting
after its storage write completed, and clearing the setting restored the
examples. The three row targets measured 114, 88 and 114px. The navigation
was 60px tall with an 8px gap before Explore. No page errors were reported.

The editable script compiled with Node and matched the standalone export.
The prototype used fictional data. Physical phones and the live `/os/mirror`
journey were outside this check.

## Artwork and root swipes — 2026-11-30

The saved [Reflect concept](design/reflect-page-concept.html) opened its three
detail views and their History pages in Chromium at 360, 390 and 416px.
Overview targets measured 124–151px high. Returning to the overview always
focused the first preview, and the mockup placed Home before Today. A Reflect
build needs the actual bottom navigation, return focus to the opening preview,
and a reviewed source for discoveries. The mockup uses fictional content.

With the actual shell, Pages and carousel components in the synthetic writing
fixture, six Chromium cases passed at 360, 390 and 416px. CDP touch events
covered one-stop travel in both directions, both root boundaries, all six
carousel rows and their stopping edges, a Reflect declaration Page swipe,
vertical scrolling, and a diagonal that started vertically. Enter on a bottom
link still moved to its destination. The dial cases covered the empty dash,
the left endpoint, a drag to 5, cancellation, and keyboard steps through 10.
The first test runs exposed a dropped rapid swipe during the route transition
and a missed tap on the dial path endpoint. Using the shell route crossfade
and rounding the study hit path resolved those cases.

The Next webpack production build and its TypeScript check passed. The
development-only route has status 404 in the production route metadata.
The compiled-CSS suite includes three bottom-navigation regression cases.
The 390px root swipe ran with normal motion and the other widths used reduced
motion. The 360px bottom-bar run reproduced the existing ResizeObserver notices.
Use the installed Node and Playwright browser paths with
`CIRCLE_PRODUCTION_CSS=1` and run
`node --test --test-name-pattern="root swipes respect|feeling strand study|bottom navigation routes" tests/writing.browser.mjs`.
Focused ESLint and the diff check passed. The standalone root TypeScript
configuration still reports the existing unresolved `cloudflare:workers`
import.

The actual development route returned HTTP 200. At 390px its dial measured
248px and accepted touch at 0, 5 and 10. Reload restored the blank value. No
uncaught errors or external requests occurred. Physical phone behavior
remains open.
## Athena and Vision detail redesign - 2026-12-08

Chromium with compiled Next CSS opened both Reflect details at 360, 390 and
416px from synthetic accounts. Athena showed the cover heading and one date
for a current reading. The empty cover showed Still learning with no date
or swipe cue. Saved editions retained their exact words and dates. History
worked offline and closed on account change. A long saved edition grew to
2456px at 360 and 390px with no inner scroller or horizontal overflow.

Vision, Mission Statement and Typical Tuesday were reachable with keyboard
navigation. Touch swipes stayed inside Reflect. At the three phone widths,
short Vision Pages held the 344px frame height and a 24px inset. Set up
used the App Box rim and 52px action height. The editor focused on entry,
kept Save disabled for empty or unchanged text, and grew for a longer
draft. Reload recovered the previously saved Mission Statement. Forced
colors disabled the frame's backdrop blur at 416px.

The six-tool consistency matrix passed at 360, 390 and 416px. Note, Deep
Thoughts, Habit and Protocol home retained the 670px floor and 24px content
anchor at the fixture's 844px height. The Next Webpack build with TypeScript,
34 focused Node tests and scoped ESLint passed. All 19 selected Chromium
cases passed. The separate broad Page-spacing audit stopped on Today before
Reflect because its Check-in selector matched two elements at 360px and
a hidden element at 390px. Existing ResizeObserver notices recurred during
some transitions. A physical phone was outside the check.
## UI/UX consistency audit and Today outside headings — 2026-12-19

**Scope and approval.** On main at fff023d, the developer requested an audit,
then selected only Today's Tasks & habits, Note and Log headings for outside
placement. They approved the reviewed code/check/document scope and also
requested the same three circular dots as the top account menu for Today's
shortcut. The four audit fixes below remain unimplemented. Existing cleanup,
Reflect/Athena planning and all other modified/deleted/untracked work are
preserved. No stage, commit, deployment, schema, account or personal-record
change is included. Synthetic isolated browser data and blocked external
requests protect the owner's records.

**Read-only audit.** The existing compiled-CSS six-tool matrix passes 3/3 at
360/390/416px. Opened short frames remain 660px at an 844px viewport, with
24px logo/header/content anchors, 600ms growth, normal Log/Week downward growth
and no horizontal overflow. Additional root/editor/history checks at
320/390/1024px found gaps not caught by its allowed-size/weight checks:

| Surface | Measured finding | Required rule |
| --- | --- | --- |
| Today inline editing | Close is 9.73px wide; Save is 43.75px. Both are about 47px tall, with no expanded pseudo-element target. | At least 44px in both dimensions. |
| Today task wording | Read is 18px/700; mobile Action edit settles at 16px/400, desktop at 18px/400. Settled input height is 48px at 390px; an earlier immediate 16px-height sample was transient and is not the finding. | Reading/editing share the same role metrics. |
| Notes collection/Trash headings | 28px/700 with 27.44px line height (0.98), normal tracking. | Heading: 28px/700, 1.2 leading and -0.015em tracking. |
| Week History heading | 28px/700 with 32.2px line height (1.15), -0.56px tracking. | Same shared heading role: 33.6px leading, -0.42px tracking. |
| Home Quick Add | A 241-character Task displays “Use 240 characters or fewer.” at 14px. | Shared type roles exclude 14px. |

Today's previous inside headings followed its former approved rule. Explore's
outside headings, Reflect's approved 28px/18px overview hierarchy and Home's
compact stack labels are different contexts, not blanket violations. A first
Explore probe omitted its route stylesheet and account fixture; that result was
discarded. The corrected compiled-route/connected fixture confirms 28px/700,
33.6px leading and -0.42px tracking. No new physical-phone, full onboarding,
Admin, all-browser or live-account acceptance is claimed.

**Implementation.** Named section groups now hold the heading and a separate
shared-glass content box. The heading row and box share the same outside edge,
with 24px between them; groups keep 24px gaps and the centered 592px maximum.
Existing box padding/material, content titles, pin/capture actions, selected-day
rules and full-tool sessions are preserved. Future days hide the complete Log
group. The shortcut reuses the account menu's ⋯ glyph in an aria-hidden span
and its type metrics while preserving Orange, the 60px control and six routes.

**Final verification.** Installed Node v24.22.1 at
`C:/Users/wickie''/AppData/Local/Author Software/nvm/installs/v24.22.1/node.exe`
runs `node_modules/next/dist/bin/next build --webpack` successfully after the
CSS correction, including TypeScript. Scoped ESLint for the dashboard,
shortcut and browser-test files passes. With
`PLAYWRIGHT_BROWSERS_PATH=C:/Users/wickie''/AppData/Local/ms-playwright` and
`CIRCLE_PRODUCTION_CSS=1`, the selection
`Today outside section headings|Today quiet header|tool consistency|Today glass matches`
passes **13/13** using freshly compiled CSS. After tightening the screenshot's
composer-unmount wait and adding explicit return-scroll checks, the affected
`Today outside section headings` selection passes **6/6** again; its log is
`outputs/today-outside-titles-final.log`.

Five widths (320/360/390/416/1024px), plus normal motion at 390px, verify exact
24px heading-row/box gaps, coincident outside edges, 28px/700 type with 33.6px
leading/-0.42px tracking, 44px heading targets, no overflow, empty/short/populated
states, content titles inside, all three heading destinations, Back focus and
exact vertical scroll restoration, future-day Log removal, and 42px enlarged
headings retaining the gap without overflow. The actual account control is
mounted with synthetic identity: both icons render the same ⋯ glyph, Geist,
18px size, weight and line height; the shortcut retains its 60px target and
six destinations. Escape restores its focus. Existing normal-motion Strict
Mode direct Note entry passes at 320/390/1024px, and the rendered glass blur
comparison passes. Final 320px and settled 390px screenshots were inspected.

All three final tool matrices retain 660px short Note/Deep Thoughts/Routine/
Protocol frames at an 844px viewport, 24px foreheads/outer logo gaps, 600ms
growth and no horizontal overflow; Log and Week still grow naturally. This
deliberately replaces Today's overview title placement only. Compact/chapter
and Reflect rules are unchanged. Existing ResizeObserver notices recur in
the Vite fixture. The first focused checks caught the generic action rule
overriding moved heading buttons to 18px; the scoped inherited-heading rule
fixes it. An intermediate normal-motion screenshot captured the composer
departing; final screenshots wait for unmount. No product changes followed
the passing 13-case run. No measured optimization justified additional changes.

**Limits and next action.** The four audit issues remain open in Bugs. This is
local Chromium fixture evidence, not physical-phone, owner-account, new live-sync,
all-browser or full-suite acceptance. No deployment was requested. Developer
reviews Today on a phone and chooses a separate audit fix when ready. The
previous Reflect-planning continuity is preserved in the
[dated archive](archive/README.md#2026-12-19-today-title-change).
Final documentation verification passes 276 local file/anchor links across
13 touched Markdown files; git diff --check passes. Browser-generated additions
to debug.log were removed, preserving its pre-task contents. No staging or
commit was performed.

## Reflect personal panel removal — 2026-12-20

Approved scope removes the personal panel and declaration/discovery views, with
no readable archive and no data deletion. Only mirror/page.tsx changes runtime
behavior. Existing unrelated work is preserved.

Checks used the bundled Node 24.24.0 executable because the default Node shim
could not run. Set PLAYWRIGHT_BROWSERS_PATH to the existing user-local
ms-playwright installation and CIRCLE_PRODUCTION_CSS=1, then ran:
node --test --test-name-pattern='^Reflect retires personal panels|^Reflect glass matches|^real Reflect reading reply' tests/writing.browser.mjs.
All three selected cases passed (15.28s, 1.08s, 3.23s; 21.47s total).

At 390px: only Athena remains, retired entries/views are absent, three stored
declarations and Chapter runs match after reload, keyboard opening/Back restores
focus, and there is no horizontal overflow. Existing reading reply retains its
edition source and shared ledger. Glass contrast measured 28 blurred versus
236 without blur; forced colors removes blur. Visually inspected
outputs/reflect-retired-panels-390.png. No shared geometry/type/CSS change;
existing compiled CSS was reused and no six-tool matrix was required.

Initial browser launch failed because the sandbox default browser path was
missing; the installed user-local browser resolved it. The next run exposed an
incomplete synthetic Tuesday fixture (two accepted declarations instead of three)
and an obsolete Today-preview locator in the glass test. Completed all required
Tuesday fields and retained the meaningful Reflect blur checks without the
retired Today comparison; the affected cases then passed. Replaced retired
Vision/discovery UI tests with removal/preservation coverage and retained Week
coverage from the combined typography case.

Scoped ESLint for mirror/page.tsx passes. git diff --check passes (existing
line-ending conversion notices only). Standalone node node_modules/typescript/bin/tsc
--noEmit stops at db/index.ts:1 with missing cloudflare:workers declarations;
no claim of full TypeScript/build success. Physical-phone, Safari
and live-account acceptance are not covered by this focused run. Other older
broad cases still target retired Today/History interfaces and need separate
review. No optimization, commit or deployment.

Added an owner-switch assertion to the removal case and reran that case only:
passed in 13.76s (14.74s total). Switching to synthetic account B closes the
open Athena detail and exposes none of account A's declarations. The unchanged
glass/reply cases retain their passing evidence above.

## Reflect Feelings weekly preview — 2026-12-21

Approved read-only slice uses the completed onboarding feeling without copying
storage. No new saving, migration, sync or AI request.

Commands used bundled Node 24.24.0 (default shim unavailable):
- node --test tests/feeling-history-model.test.mjs: 3/3 pass, 123ms total.
  Zero, draft exclusion, source immutability, invalid/unknown dates, original
  attribution, Monday/year shifts and 05:59/06:00 UTC boundary.
- node node_modules/next/dist/bin/next build --webpack: production build,
  TypeScript and all 32 pages pass. Final compile 7.0s, TypeScript 9.9s.
- CIRCLE_PRODUCTION_CSS=1, PLAYWRIGHT_BROWSERS_PATH pointing at installed
  user-local ms-playwright; node --test --test-name-pattern='^Reflect Feelings|^Reflect retires personal panels|^Reflect glass matches' tests/writing.browser.mjs:
  final 3/3 pass in 16.93s (13.34s Feelings, 1.75s removal, .83s glass).
- Scoped ESLint for mirror, setup store/frame and new component/model passes.
  git diff --check passes with pre-existing line-ending notices.

Feelings coverage: actual component at 390px and 320px, loading and read error
versus empty, saved zero selected with keyboard and original time, previous-week
empty and This week return, undated evidence outside plot, no CircleState writes
while browsing, and owner switch removes the previous point. Measures 24px inset
and >=44px point targets; no horizontal overflow. Screenshots inspected:
outputs/reflect-feelings-390.png and outputs/reflect-feelings-320.png.
Glass retains 28 blurred versus 236 sharp contrast and forced-colors behavior.
No shared geometry/token change, so no fresh cross-tool matrix.

Attempts: initial build found a non-exported date helper; replaced that import
with a local pure calendar-day shift. Initial boundary fixture lacked canonical
UTC milliseconds; corrected test data, all model cases passed. First browser
selection passed Feelings/removal but type audit rejected a 14px period label.
Changed to the existing 16px role, rebuilt compiled CSS and reran all three
affected cases successfully. Harness now includes mirror-route compiled CSS.

Browser fixtures inject the real context boundary; they do not certify hosted
account/setup transport. Production frame wiring passed the Next build and
source review. Physical phones, Safari, live accounts, restored hosted setup
and broad-suite journeys remain unverified. Stored setup/schema/sync unchanged.
No named performance problem warranted optimization. No commit or deployment.


## Reflect outside titles — 2026-12-21

Approved local change: headings outside the two current Reflect boxes.
Changed mirror/page.tsx, reflect-feelings.tsx and local CSS, with scoped tests.
No shared frame/type token or data behavior change.

Bundled Node 24.24.0 commands:
- node node_modules/eslint/bin/eslint.js app/os/mirror/page.tsx app/os/reflect-feelings.tsx: passes.
- node node_modules/next/dist/bin/next build --webpack: passes including TypeScript
  and 32 pages (compile 7.7s, TypeScript 8.3s).
- With CIRCLE_PRODUCTION_CSS=1 and the installed user-local Playwright browser,
  node --test --test-name-pattern='^Reflect Feelings|^Reflect retires personal panels|^Reflect glass matches' tests/writing.browser.mjs:
  3/3 pass in 18.43s (14.70s, 1.84s, .82s).
- git diff --check passes; pre-existing line-ending notices remain.

Measured both overview headings at 390/320px: 28px/700, left aligned with box,
24px gap from heading bottom to glass top, no duplicate inside titles. Existing
Feelings selection, period controls, 44px points, 24px inner padding, overflow,
empty/loading/error/undated states, no writes and owner isolation still pass.
Athena accessible button name, keyboard open and Back focus remain valid.
Glass contrast 28 blurred vs 238 sharp; forced colors retains its behavior.
Visually inspected outputs/reflect-feelings-390.png and
outputs/reflect-feelings-320.png. No shared-token matrix was needed.

Local review: elevated read-only process/port inventory identified old Next
servers at 3000/3013. Stopped both as requested and started one hidden server.
Restarted it after the final build; PID 22508 listens at 127.0.0.1:3013 and
/os/mirror returns HTTP 200. Port 3000 has no listener. This is local runtime
evidence, not deployment or physical-phone acceptance.

No optimization was justified. Existing source changes and debug.log preserved.
Physical phones, Safari, hosted account and broad suite were not checked.


## Quiet orbit dial trial — 2026-12-21

Approved visual study only: complete circle, Orange bead, calm 5.5-second ring
breath and 600ms quartic ease-out settle. Shared dial defaults to the existing
braid; study selects the optional appearance. No check-in store/save or
onboarding rollout.

Bundled Node 24.24.0 with CIRCLE_PRODUCTION_CSS=1 and installed user-local
PLAYWRIGHT_BROWSERS_PATH:
- Selected '^feeling strand study' in tests/writing.browser.mjs: all 3 existing
  cases pass at 360/390/416px (38.18s, 5.44s, 4.10s).
- Selected '^quiet orbit study' in the same suite: final 1/1 passes,
  33.12s case / 44.67s total. Touch selection, no unanswered bead, bounded
  endpoint drag, keyboard End/Home, ring opacity animation, pause while
  settling and restart afterward, monotonic sampled bead travel and falling
  speed (initial speed >5x final), reduced-motion immediate selection,
  forced-color visibility, and 320px overflow.
- Scoped ESLint for feeling-dial.tsx and feeling-study.tsx passes.
- Final-source production Next Webpack/TypeScript rebuild passes (compile
  13.7s, TypeScript 16.9s, all 32 pages), after the RAF time-source correction.

Screenshots outputs/quiet-orbit-390.png and outputs/quiet-orbit-320.png were
inspected. The number retains the inherited 48px dial exception; the test
asserts it directly and returns to Today before the general app type audit,
matching the existing braid-study fixture.

Attempts: lint rejected performance.now in the settling closure; the final
version takes its start time from the first RAF callback. The first orbit
journey passed its functional assertions but failed the fixture's final
general app type audit because it remained on the 48px study number. Corrected
the fixture boundary and reran that case successfully; no type-system
exception or product typography change was added.

The study is development-only: replaced the previous local Next start server
with hidden Next dev --webpack at 127.0.0.1:3013. Study returned HTTP 200.
Physical-phone feel, Safari and live account behavior remain unverified.
Existing CSS/frame geometry unchanged outside the opt-in variant. No named
performance defect warranted optimization. Nothing committed or deployed.


## Quiet orbit value strength — 2026-12-21

Developer approved a bead and breathing ring that become more visible with
higher values, keeping the rhythm calm and constant. Changes are confined to
the opt-in dial renderer/styles. Size and opacity use continuous visual
position, including during settling; the shared default braid is unaffected.

Bundled Node 24.24.0:
- Scoped ESLint of feeling-dial.tsx passes.
- node node_modules/next/dist/bin/next build --webpack passes with TypeScript
  and all 32 pages (compile 49s, TypeScript 26s).
- CIRCLE_PRODUCTION_CSS=1 with installed user-local PLAYWRIGHT_BROWSERS_PATH:
  node --test --test-name-pattern='^quiet orbit study' tests/writing.browser.mjs:
  1/1 passes in 41.33s (44.80s total).
- git diff --check passes with existing line-ending notices only.

Browser measures bead radii 5/6.5/8 at values 0/5/10 (diameters 10/13/16 SVG
units). At matching animation phases, ring opacity is .50/.60 at zero and
.65/.90 at ten. The 5.5-second duration is unchanged. Existing touch, keyboard,
bounded endpoints, idle/pause/resume and sampled deceleration assertions pass.
Reduced motion keeps a still .55-opacity ring at zero; forced colors retain
visible ring/bead. Unanswered has no bead and a neutral breath. Screenshots
outputs/quiet-orbit-390.png (10) and outputs/quiet-orbit-320.png (0) were visually
inspected; 320px has no horizontal overflow. Fixed ring geometry and 44px hit
area remain. No shared geometry or frame-engine change.

The development review route at 127.0.0.1:3013/onboarding-preview/feeling-study
returns HTTP 200 after the update. No restart was needed for this hot-reloaded
trial. Existing braid evidence remains applicable because its renderer/styles
are untouched. Physical-phone feel and Safari remain unverified. No optimization,
staging, commit or deployment.


## Brighter Quiet orbit ring — 2026-12-21

Developer reported poor ring visibility even at ten and approved a brighter
ring across resting/zero/ten, soft Bone glow and 3px core. Implementation changes
only Quiet orbit's renderer variables/styles; bead sizing, 5.5s breath and
600ms settling retain their previous rules. Forced colors removes the glow.

Bundled Node 24.24.0:
- Scoped ESLint of feeling-dial.tsx passes.
- node node_modules/next/dist/bin/next build --webpack passes, including
  TypeScript and 32 pages (compile 15.4s, TypeScript 18.5s).
- CIRCLE_PRODUCTION_CSS=1 with installed user-local Playwright browser:
  node --test --test-name-pattern='^quiet orbit study' tests/writing.browser.mjs
  passes 1/1 in 38.52s (41.87s total).
- git diff --check passes with existing line-ending notices.

The compiled browser case measures a 3px stroke; actual breath opacity is
.78/.90 at zero and .90/1.00 at ten. A Bone drop-shadow is present at rest and
changes with higher value. Renderer blur/alpha ranges are 4px/.35 to 8px/.70.
Reduced motion keeps static .84 opacity at zero; forced colors has no filter
and full opacity. Existing endpoint, touch, keyboard, sampled deceleration,
idle/pause/resume and 320px overflow assertions pass. Bead diameter remains
10–16 units.

Visually inspected outputs/quiet-orbit-rest-390.png (unanswered),
outputs/quiet-orbit-390.png (ten), and outputs/quiet-orbit-320.png (zero):
brighter continuous core and neutral halo remain visible, with no clipped ring
or horizontal overflow. Ring radius/hit area unchanged; no shared-frame matrix
was needed. The development study returned HTTP 200 after hot reload at
127.0.0.1:3013/onboarding-preview/feeling-study. No server restart was needed.

No retries or new test failures occurred in this slice. Physical-phone feel,
Safari and personal acceptance remain unverified. Onboarding retains the
braided default. No data/save changes, optimization, commit or deployment.


## Feeling check-in integration — 2026-12-21

Approved scope: accepted Quiet orbit, second Page, device-only saved moments and
recoverable drafts, optional notes, exact retry, week return and chart detail.
No new cloud integration, hosted schema, onboarding behavior or data migration.

Bundled Node 24.24.0 commands:
- node --test tests/feeling-model.test.mjs tests/feeling-history-model.test.mjs:
  6/6 pass in 533ms. Draft/value/note clearing, immutable source, stale revision,
  pending snapshot/time preservation across 06:00, duplicate no-op and changed-ID
  rejection, obsolete prepared copy rejection and accumulating moments.
- node node_modules/next/dist/bin/next build --webpack: final production build
  and TypeScript pass, 32 pages (compile 13.0s, TypeScript 15.7s).
- With CIRCLE_PRODUCTION_CSS=1 and installed user-local Playwright browser:
  node --test --test-name-pattern='^Feelings check-in|^Feeling dial drag|^Feeling stale tab|^Reflect Feelings|^Reflect retires personal panels|^Reflect glass matches' tests/writing.browser.mjs:
  6/6 pass in 49.05s. Cases: 32.01s, 2.77s, 1.93s, 3.66s, 4.14s, 1.41s.
- Scoped ESLint of reflect-feelings.tsx, feeling-model.js, feeling-store.ts
  and git diff --check pass; existing line-ending notices remain.

Browser uses actual owner-scoped IndexedDB transactions. It verifies disabled
unanswered Save, zero, optional note, Back without a moment, reload recovery,
offline save, injected acceptance failure with retained note/pending snapshot,
successful exact retry with one ID/time, a fresh empty composer after save,
two moments with the same value, day-list detail, persistence after reload,
and account B sees neither A's moments nor its chart points. A separate stale
store update represents another tab: current proposal stays on screen,
newer durable words stay unchanged, Save is disabled, and explicit Use saved
draft adopts the latest words. Normal-motion touch drag stays on the dial Page
and Back creates no moment. Setup projection/empty/loading/error/undated cases,
outside titles, old declaration preservation and Athena open/Back focus pass.

Geometry at 390px: short check-in 642.70px; at 320px: 616.70px. Both have
24px body anchor/padding. A 24-line draft grows to 1300.22px at
320px with no inner scroller. Frame and current Page heights match within 1px.
No horizontal overflow. Screenshots inspected:
outputs/feeling-checkin-dial-390.png, outputs/feeling-checkin-dial-320.png,
outputs/feeling-checkin-saved-390.png. No shared geometry tokens/engine changed;
no six-tool matrix needed.

Initial checks: lint rejected rendering a ref; added matching render state.
A forced click on the hidden native radio was an invalid fixture action;
changed it to the dial's supported Home key. First focused flow then passed.
The Page context initially emitted recurring ResizeObserver notices under
reduced motion; adopting the existing 600ms shared growth tokens made that
path direct and stable. Final run still emitted two notices in normal-motion/
navigation cases, also seen in earlier shared-frame work. Their cause remains
unisolated; do not claim the warning class fixed. No new shared-engine edit.

Live localhost route availability is recorded in the current handoff. No
physical-phone, Safari, actual cross-device or hosted-account acceptance is
claimed. No global History projection for new moments. Cloud sync/recovery
and operating account-deletion coverage for the new local domain remain
separate reviewed work. No optimization, commit or deployment.


Final acceptance-case extension: reloaded after injected acceptance failure,
reopened the persisted draft, verified the exact pending snapshot, then retried
offline. The expanded '^Feelings check-in' case passes in 31.73s (33.98s total);
geometry matches the measurements above. Other five unchanged cases retain
their passing compiled-CSS evidence. The integrated localhost Reflect route
returned HTTP 200. No new runtime edits followed the passing production build.


## Gratitude wave visual trial — 2026-12-21

Approved visual-only study; no Gratitude persistence or live Reflect integration.
New reusable GratitudeSurface and local CSS use shared SwipeSession/PageLayout.
Development-only route /onboarding-preview/gratitude-study returns HTTP 200.

Bundled Node 24.24.0:
- Scoped ESLint for reflect-gratitude.tsx and gratitude-study/page.tsx passes.
- node node_modules/next/dist/bin/next build --webpack: final production build
  and TypeScript pass with 33 pages (compile 8.3s, TypeScript 9.8s).
- CIRCLE_PRODUCTION_CSS=1 and installed user-local PLAYWRIGHT_BROWSERS_PATH:
  node --test --test-name-pattern='^Gratitude wave study' tests/writing.browser.mjs:
  final 2/2 pass, 20.56s normal motion and 7.78s reduced, 31.59s total.
- git diff --check passes; existing line-ending notices remain.

At 390/320px: frame height 346px, 24px outer gutter and title-to-box gap,
matching title/frame left edges. Main target and actual text range are centred.
Reminder uses 18px/400; title 28px/700. One wave begins at actual mouse/touch
coordinates, remains clipped, and never moves wording or target geometry.
Repeated taps preserve the original wave ID; target remains unavailable until
the same three-second pause ends. Keyboard starts from frame centre. Dragging
over the surface produces no wave. Reduced motion has no travelling animation
and uses a 44px still acknowledgement. Evidence snapshots stay unchanged;
there is no component storage/record action or remote traffic. No overflow.

Normal wave was frozen at 450ms for visual inspection and compared with the
same frame while hidden. Rendered pixel differences confirm a visible wave.
Screenshots inspected: outputs/gratitude-wave-390.png and
outputs/gratitude-wave-320.png. Shared engine and geometry tokens unchanged;
no cross-tool matrix needed. Production-CSS fixture includes the study route's
generated CSS. No permanent tests were deleted or broad harness refactor made.

Attempts and fixes: escaped the reminder apostrophe for lint. Initial screenshots
revealed intrinsic grid shrinkage despite passing relative alignment checks;
set a full-width single-column study track and added absolute gutter checks.
The radial gradient's default farthest-corner radius placed its visible edge
outside the circular element; closest-side fixed the invisible wave. Added
rendered-pixel checks instead of relying only on changing transforms. Empty
Page regions and inherited tracks left the reminder off-centre; scoped single
body/label tracks fixed it. Text-range checks failed until actual wording
centred. Rebuilt and reran affected cases after CSS changes. Earlier passing
visual checks did not establish these properties and are superseded.

The trial saves no gratitude moments and implements no history or failure/retry
contract. Physical phones, Safari, and developer acceptance remain unverified.
No account records, schema, sync activation, commit or deployment changed.


## Slower Gratitude wave — 2026-12-21

Developer approved 4.5s total animation/pause after clarifying they wanted
additional time, plus earlier deceleration, soft crest and a broad warm trail.
Travel now runs continuously with cubic-bezier(.22,.6,.36,1); an independent
opacity animation fades over the final second. The old mid-cycle hold is removed.

Bundled Node 24.24.0:
- Scoped ESLint for reflect-gratitude.tsx passes.
- node node_modules/next/dist/bin/next build --webpack passes, including
  TypeScript and 33 pages (compile 29.7s, TypeScript 25.5s).
- CIRCLE_PRODUCTION_CSS=1 with installed user-local Playwright browser:
  node --test --test-name-pattern='^Gratitude wave study' tests/writing.browser.mjs:
  2/2 pass, 40.95s normal and 15.16s reduced, 62.74s total.
- git diff --check passes, with existing line-ending notices only.

The browser verifies both animation durations are 4.5s. Samples at 500, 1500,
2500 and 3500ms show slower initial travel (under .4 scale at 500ms), then
progressively smaller positive distances. The wave keeps moving rather than
holding. Keyboard activation remains locked at 3.1s and releases after the new
pause. Extra taps still preserve wave ID, dragging triggers none, and reduced
motion uses a stationary acknowledgement for the same longer pause. Existing
touch origin, actual text centring, rendered-pixel visibility, clipping, no
evidence writes and overflow checks pass. Geometry remains 346px at 390/320,
with 24px gutter/gap. Shared tokens/frame engine unchanged.

The broader trail places warm Orange behind the Bone crest. Final screenshots
outputs/gratitude-wave-390.png and outputs/gratitude-wave-320.png inspected.
The normal screenshot samples both animations at 900ms to show the visible
trail; this test-only sampling does not change the three-second-to-4.5-second
gate measurement made on a fresh keyboard activation.

Local development study returned HTTP 200 after the update. No new failures
occurred in this refinement. Phone/Safari feel and developer acceptance remain
open. The trial still saves no records; persistence/history are separate work.
No optimization, commit or deployment.


## Visual-only Gratitude in Reflect — 2026-12-21

Approved scope is option 1 only: mount the accepted visual component below
Feelings. Added its import/render to mirror/page.tsx and shared section/panel
classes. Wave styles and timing remain unchanged. Recording/recovery are
explicitly deferred to a new chat.

Bundled Node 24.24.0:
- Scoped ESLint: mirror/page.tsx and reflect-gratitude.tsx pass.
- node node_modules/next/dist/bin/next build --webpack passes including
  TypeScript and 33 pages (compile 8.8s, TypeScript 9.5s).
- With CIRCLE_PRODUCTION_CSS=1 and installed user-local Playwright browser:
  node --test --test-name-pattern='^Reflect Gratitude visual-only|^Reflect Feelings|^Reflect retires personal panels|^Reflect glass matches' tests/writing.browser.mjs:
  5/5 pass in 44.86s: in-app normal 28.21s, reduced 10.89s, Feelings 1.76s,
  declaration/reading navigation 2.00s, glass .82s.
- git diff --check passes with existing line-ending notices only.

At 390/320px, headings are Athena's readings, Feelings, Gratitude in that order.
Gratitude has 24px outer gutter/title gap, 346px height and 342/272px width.
The same 4.5s wave responds at actual touch position, ignores repeat taps,
retains its pause past 3.1s and supports centre keyboard activation. Reduced
motion has no travelling animation. CircleState and the full writing ledger
match before/after activation; no Gratitude storage action exists. No horizontal
overflow. Outside-heading checks now include all three sections.

Screenshots inspected: outputs/reflect-gratitude-390.png and
outputs/reflect-gratitude-320.png. Existing Feelings preview/data and Athena
glass/open/Back focus pass. The detailed study motion/pixel evidence remains
applicable because the animation code/styles were not changed. No shared frame
or geometry/type token edit; no fresh six-tool matrix.

Three ResizeObserver notices appeared in normal-motion/navigation paths; the
known shared warning class remains unisolated, not fixed. There were no failed
verification cases in this integration. Physical phones, Safari and manual
acceptance are not claimed. Existing development /os/mirror returned HTTP 200.
No new store, history controls, save claims, schema, sync, optimization, commit
or deployment.
