# Session handoff

## Stable glass, quiet Notes and shared header slot - 2026-12-08

The local candidate is based on the deployed `c619057` Preview. Notes keeps
routine sync invisible, offers conflict review in the notice bar, and keeps
the original histories in the existing record store. Add Note can be tapped
as soon as the collection arrives. Root pages render their glass without a
fading wrapper. The wordmark and notice share a slot beside the account
button, with a floating notice when the header scrolls away.

The developer requested publishing this candidate to the protected
`paing-branch` Preview. Next, confirm first-frame blur and the header slot on
a physical phone.
[Journey record](USER_JOURNEY_TESTING.md#stable-glass-quiet-notes-and-shared-header-slot---2026-12-08)

## Quiet feedback, one-tap Back and route transitions - 2026-12-08, Asia/Bangkok

The developer approved the bar, Note Back, and transition scope. The local
changes in `work/combined-preview-2026-12-05` add one glass feedback bar and
move app-wide errors and progress into it. Field feedback and data-review
choices stay beside their controls. Note Back accepts an early tap, waits for
local acceptance, and resumes after retry when needed. Tabs use page
crossfades and the active route supplies the background styling.

The developer approved pushing the tested candidate, including the earlier
swipe-gap fix, to the protected `paing-branch` Preview. Check Note Back
immediately after typing, Explore
to Reflect, rapid tab taps, and the bar with the keyboard open. Keep the
previous Imprint and account recovery deferrals.
[Journey evidence](USER_JOURNEY_TESTING.md#quiet-feedback-one-tap-back-and-route-transitions---2026-12-08)

## Open-space swipes on Today and Explore - 2026-12-08, Asia/Bangkok

The developer approved the shared gesture fix, browser regression and records.
The changes are uncommitted in `work/combined-preview-2026-12-05` at `c6e6429`.
The handler checks the starting point when the browser sends an out-of-bounds
touch to a carousel track. Only a touch that actually lands on open root space
can move tabs. Nine Chromium checks passed against the compiled Preview CSS.
Next, review and recheck the two gaps on a physical phone once this build is
available there. Imprint and account recovery reviews are deferred.
[Journey evidence](USER_JOURNEY_TESTING.md#open-space-swipes-on-today-and-explore---2026-12-08)

## Rickie-fiend main integration — 2026-12-01

The developer approved a fast-forward push to Rickie-fiend `main` with the
published `paing-branch` commits through `c4bbcce` and project changes from
both local worktrees. The integration checkout preserves the signed-in glass
header and includes the Routine creation, birthday, Log, Week and Explore
changes. The original worktrees retain their working copies. Chat attachments,
the runtime log changes and local Supabase scratch files were excluded.

The combined Next.js Webpack build and TypeScript check passed. Five focused
Chromium tests passed for root swipes and Routine creation, including save
retry, account-scoped drafts and recovery of earlier Habit drafts. All 29
focused button, Imprint build gate and Auth assertions passed after updating
the Dreamline assertion to follow the shared Routine version constant.
Physical-phone and hosted onboarding release checks remain open.

## Birthday and shared app UI — 2026-11-30

The developer reviewed both implementation passes and approved this docs-only
update. Work is on `paing-branch` at `44cb9f1` with uncommitted code, tests and
docs. The branch has one prior local commit over `fork/paing-branch`.

**Verified locally.** The Year wheel fits four digits. Log rows use 8px
vertical padding, one activity alignment and 44px controls. Log and Week
Back restore focus and scroll. Week opens new goal steps, handles the Sunday
rollover, fades offscreen dates and shows Bone hours. Today shows saved
Habit actions and **All done for today**. The checked Routine row still
uses the user's **Who this makes you** wording. Explore loads without a
visible loading message and offers retry after failure. The root header
uses an 8px mark-to-text gap and 24px mobile gutters.

Chromium covered 360–416px across the two passes. The Routine frame measured
670px with a 24px content anchor at 360px and 390px in the six-tool fixture.
Focused lint, Vercel TypeScript and model selections passed. Two design
source assertions also fail at the committed baseline. Vite emitted existing
ResizeObserver notices. The [journey entry](USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30)
records the checks and limits.

**Release.** Hosted evidence is from the earlier protected Preview, revision
`c715a95`, beginning at the habit step. The full invitation-to-Home journey,
an existing Day One fixture, and physical-phone review remain open for the
new build. The production gate excludes `main` and the live Supabase project
lacks the Imprint setup table and save function. The invited test still
requires safe sync, recovery and manual deletion. Review production migration
and activation separately. [Roadmap](ROADMAP.md#release-gates).

**Next action.** Review the Routine creation panel proposal. The panel still
needs an approved choice for schedule and cue fields and draft behavior.

## Earlier handoff snapshots

The entries below preserve the original test evidence and scope at each date.

## Protected Imprint preview - 2026-11-29

## Home glass and Ether background - 2026-12-01

The developer approved a shared glass panel below the alias heading on
completed Home, a header matching the bottom pill and Explore circle, and
Ether at 50% opacity with coverage behind the header. The LAN preview runs
in Test mode. The signed-in fixture supplies the account menu and verified
its matching glass and Escape focus return. Review the foreground and
background together on a physical phone. See the
[local checks](USER_JOURNEY_TESTING.md#home-glass-and-ether-background---2026-12-01).

## Required Imprint onboarding rollout - 2026-12-01

The developer approved combining the hosted renderer and save fixes with the
newer onboarding and Home code. Production now has an explicit build opt-in
guarded by `main` and the live Supabase target. The Preview settings still
require the isolated project. The local production-configured Webpack build,
trace check, focused model and database tests, lint and database-backed
Chromium journey passed. [Verification](USER_JOURNEY_TESTING.md#required-imprint-onboarding-release-candidate---2026-12-01)

The isolated `paing-branch` rollout spans `dc96ca7` through `c4bbcce`. The
[protected Preview](https://the-circle-os-git-paing-branch-circle-os.vercel.app/os)
is Ready with the default Supabase invite fix. The Preview Site URL points to
its hosted callback and Supabase accepted a fresh invitation. Finish inbox,
phone, existing-account and installed-app checks before production review.
The live setup migration and Production flag are pending.
[Rollout](ONBOARDING_SPEC.md#invited-account-rollout)

## Reflect glass and panel removals - 2026-12-01

The developer approved removing the suggestion box, completed Chapter History,
and Resume Day One from Reflect. Saved completed and unfinished chapter runs
stay in storage. Reflect and Today share the same glass rules. Reflect releases
the route fade layer when the panels settle, so they can blur the Imprint
behind them. Work is local on `main` at `64407eb` with existing edits. See the
[latest checks](USER_JOURNEY_TESTING.md#reflect-glass-and-panel-removals--2026-12-01).

## Reflect app overview - 2026-12-01

The developer approved the local `/os/mirror` overview and the empty discovery
detail. Work is local on `main` at `64407eb` alongside existing changes.
The overview uses shared glass and type. It reads authored editions and
account-scoped completed Imprint answers. Existing declaration, reading and
Chapter History paths retain their existing record logic. See the
[app checks](USER_JOURNEY_TESTING.md#reflect-app-overview--2026-12-01).
Hosting and the choice of discovery source remain open.

## Reflect draft review - 2026-12-01

The developer approved the two-panel draft. Athena’s readings owns the top
glass panel. What matters to me and What I’m learning share the lower panel,
with an Orange divider. The visible Reflect heading is removed. Chromium
verified the new layout and existing interactions at 360, 390 and 416px.
[Two-panel checks](USER_JOURNEY_TESTING.md#reflect-glass-panel-draft--2026-12-01).

The developer approved the standalone draft revision with Athena’s readings
first. The fragment and its standalone export are local on `main` at `64407eb`,
alongside existing edits. The draft now uses one tappable row per section,
shows first-visit empty states via a checkbox, and returns focus to the row
that opened each detail.

Playwright Chromium passed at 360, 390 and 416px with keyboard and touch
entry, History and Back, and reload of the first-visit setting. The
[journey record](USER_JOURNEY_TESTING.md#reflect-draft-review--2026-12-01)
has layout measurements. The preview uses fictional records. Live Reflect
implementation and the discovery-source decision remain open.

## Imprint on Ink - 2026-12-01

The developer approved archiving the museum gallery and restoring the full
Imprint area on Ink. Work is local on `main` at `64407eb` alongside existing
edits. The gallery draft and three WebP layers retain their original bytes.
The [archive](archive/2026-12-01-museum-gallery/README.md) has the former
styling, setup and prior checks. The Home heading and navigation flank the
same shared artwork used by Today and Reflect.

Focused Chromium checks at 360, 390 and 416px verified a one-screen Home,
a fixed artwork frame through onboarding, and its placement on direct
visits to Home, Today and Reflect. Plain Ink was kept after a temporary
Charcoal light comparison. The existing full pilot journey timed out.
See the [journey checks](USER_JOURNEY_TESTING.md#imprint-on-ink--2026-12-01).
The next visual review is on a physical phone. No commit or deployment.

## Braided onboarding feeling dial - 2026-11-30

The developer approved integrating the shared dial in the onboarding preview
and signed-in Imprint pilot. Work is local on `main` at `64407eb`, alongside
earlier edits. The new artwork has 15 Bone and six grey strands. Short Orange
highlights travel along the unanswered dial. Selected Orange stops where
the person stops, grows brighter toward 10 and keeps the grey strands visible.

The [onboarding spec](ONBOARDING_SPEC.md#preview-and-feeling-behavior) records
the cue, reduced motion, forced colours and save behaviour. The production
build, three phone-width dial fixtures, actual 360px question check and
signed-in synthetic Home handoff passed. See
[journey evidence](USER_JOURNEY_TESTING.md#braided-onboarding-feeling-dial--2026-11-30).

**Next review.** Try the cue and the settled dial on a physical phone.

## Artwork and root swipes - 2026-11-30

The developer approved the development-only feeling dial and root swipes
after reviewing the Reflect concept. Work is local on `main` at `64407eb`,
alongside existing edits. The dial study at
`/onboarding-preview/feeling-study` uses temporary values and the existing
0–10 dial interaction. The strand artwork moves from Bone and grey on the
left to brighter Orange on the right.

The shared shell recognizes touch swipes in open space across Today, Home,
Reflect and Explore. The carousel, Page and vertical scroll checks passed
in Chromium at 360, 390 and 416px. The
[Page standard](../app/os/APP_SESSION_STANDARD.md#navigation-and-entry) and
[journey record](USER_JOURNEY_TESTING.md#artwork-and-root-swipes--2026-11-30)
describe the gesture boundaries and test results.

**Next review.** Check the strand dial and gesture competition on the
physical phone. Gather references for pillars, statues and tiny circles.
Reflect still needs a discovery-source decision and a reviewed scope for
wiring the layout to the existing histories and records.

## Completion checkbox panel glass - 2026-11-30

The developer approved the preview and the local implementation for Routine,
its onboarding preview, Week, and Protocol. The work is uncommitted on
`main` at `64407eb` alongside existing edits.

The 28px completion face now uses the App Box glass wash, Bone border, and
neutral shadow. Interactive checkboxes retain the 44px target, press and
release motion, 300ms Orange fill, and white checkmark. The onboarding face
stays unchecked and read-only. The design guide, Page standard, and decision
log record the approved finish.

The production build and 13 compiled-CSS Chromium cases passed. The focused
onboarding case passed at 390px. The broader onboarding cases stopped at
an earlier saved-draft assertion. The next review is the checkbox finish on
the physical phone. [Journey evidence](USER_JOURNEY_TESTING.md#completion-checkbox-panel-glass---2026-11-30).

## One-tap habit and open Imprint reveal - 2026-11-29

The developer approved one tap to save the habit and open feeling, a reveal
without visible status copy or glass, and a focused artwork quality pass.
Chromium verified the updated confirmation, receipt gate, and stable Home
handoff. The bottom bar uses the same shell gutter on the four root routes.
The navigation tests passed at 360px, 390px and 416px and confirmed alignment
inside Routine and Notes. New artwork uses the shared material pass and a
spacing adjustment that preserves crossing clearance. Existing account
artwork remains saved in its current form. Physical-phone review remains open.
[Journey evidence](USER_JOURNEY_TESTING.md#one-tap-habit-and-open-imprint-reveal--2026-11-29).

## Verified Imprint setup pilot - 2026-11-29

The developer approved this isolated slice. Work is uncommitted on `main`
alongside earlier local changes. In development, the pilot accepts Supabase
auth for a loopback Supabase origin. The setup ledger retains the current
answers, pending revision and artwork. The first reveal waits for the exact
completion receipt. The generated form supplies the Home, Today and Reflect
artwork. Routine uses one setup habit identity, with checkmarks saved on the
current device.

The focused model and database checks passed, including the 06:00 feeling
boundary, changed-payload retries, account denial and archive suppression.
All 36 one-day color samples across six generated forms produced Orange at
390px. Chromium passed the lost-response, competing-draft and cached-return
checks with a disposable PostgreSQL-backed transport. Two verified users
passed the separate local Supabase API check. The full browser journey with
actual Supabase Auth and the physical-phone review remain open. No hosted
migration or rollout was performed.
[Journey evidence](USER_JOURNEY_TESTING.md#verified-imprint-setup-pilot--2026-11-29).

## Imprint-only app pilot - 2026-11-29

The local development account pilot uses Imprint setup for entry to the app
routes. Existing Day One status has no role in entry. Day One launch and
Reflect history and resume links are hidden in the pilot. Setup completion
opens `/os/home` as `{alias}’s imprint`. The shared frame retains the artwork
through the route change. Protocol and the other app routes become available
after setup.

Enable the pilot with `NEXT_PUBLIC_CIRCLE_AUTH_MODE=test` and
`NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT=1` in development. It uses
account-separated browser drafts. Verified-account writes, the real habit
receipt, and the shared Home activity projection remain open.
[Pilot checks](USER_JOURNEY_TESTING.md#imprint-only-app-pilot--2026-11-29).

## Signed-in Imprint pilot approval - 2026-11-28

The developer approved opening signed-in Home automatically after the final
feeling save and completed reveal. Home shows `{alias}’s imprint`. The
[onboarding spec](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot)
records the five approved steps and the
[Page standard](../app/os/APP_SESSION_STANDARD.md#journeys-and-completion)
records the ending decision. The current bundled-run filter and the account
record and sync contracts require review before connecting saved account state.
The account loader now retains saved Day One runs. Reflect reads completed
Day One in Chapter History and resumes unfinished runs on their exact
published versions. The 14 focused model checks passed, including the
current Week access rule. Already missing runs still need a verified
same-account copy. The 360px and 390px synthetic-account browser journeys
verified history, resume after reload and account isolation. The signed-in
pilot remains pending.
[Journey evidence](USER_JOURNEY_TESTING.md#day-one-retention-and-resume--2026-11-28).

## Compact Imprint bases and split artwork - 2026-11-28

The approved development preview now derives the surface from compact
full-precision bases. All families matched the older prepared geometry
at both sampling levels. The real preview API sends the live reveal
without waiting for transparent still encoding. Reduced motion and
unavailable WebGL use a separate still request.

Live desktop fresh cases took 9.15–13.79 seconds from feeling save to
first visible artwork. A prepared reveal took 1.20 seconds and the first
live case held its canvas bounds into Home. The three-second target and
physical-phone timing and frame pacing remain open. Real-account changes
remain a separate reviewed step.
[Journey evidence](USER_JOURNEY_TESTING.md#compact-imprint-bases-and-split-artwork--2026-11-28).

## Faster, transparent Imprint preview - 2026-11-28

The developer approved keeping the current onboarding length, aiming for
under three seconds after feeling and keeping the finished artwork in place.
The work is local in the development preview. It starts the worker early,
loads prepared family bases and uses a compact depth-guided lighting bake.
The same transparent canvas stays across the change to Home. A transparent
still is available when WebGL is unavailable.

The six quick desktop Edge runs averaged 5.54 s after feeling, ranging from
3.49 to 9.17 s. A prepared result appeared in 318 ms. The visual handoff
retained the canvas and its bounds. The three-second goal remains open.
Next, profile personal geometry and validation and repeat the timing and
visual checks on the physical phone. See the
[journey record](USER_JOURNEY_TESTING.md#faster-transparent-imprint-preview--2026-11-28).

## Onboarding Imprint reveal and Home - 2026-11-28

The developer approved the development-only integration and chose Creating
your Imprint… as the Page that plays the reveal. Work is on `main` alongside
earlier local changes. No staging, commit or deployment.

In the localhost preview, saving Wanted Change starts the worker with the
numeric recipe while the person continues onboarding. The worker reuses its
last family base and stores finished artwork by recipe. A browser cache keeps
the prepared artwork for that synthetic account. The creation Page waits when
needed, then plays the 11.9-second reveal or shows the finished artwork in
reduced motion. Preview Home opens with the same form. Retry keeps the saved
recipe. Reload of a completed draft goes to preview Home.

The [journey record](USER_JOURNEY_TESTING.md#onboarding-imprint-reveal-and-home--2026-11-28)
records the browser checks. The next check is the integrated journey on the
physical phone using a secure preview origin. Real-account generation and the
production Home handoff remain open.

## Generated Imprint comparison - 2026-11-28

The developer approved a six-form standalone study, fresh and faded Home
progress samples, and timing the simulated Wanted Change path. Work is local
on `main` at `64407eb` alongside earlier working-tree changes. The script
and gallery are in the Git-ignored
`outputs/onboarding-imprint/phone-quality-study/` folder. The temporary
LAN server may need restarting. No staging, commit or deployment.

The gallery shows two examples each from Sweep, Return and Curl using the
current onboarding input contract. All six passed the existing geometry
checks. Reviewed invariants include continuous closed strands, depth
clearance and small openings. The Home painter produced all progress
samples. At phone size in desktop Edge, all six prepared reveals averaged
30 fps at 990px. The longer frame gaps reached 50.2 ms.

The simulated Wanted Change path runs recipe, geometry, checks and lighting
on the desktop worker. The browser drew the first visible frame at 27.13 s
on a fresh Sweep build and 18.44 s when the worker reused family geometry.
Lighting took 15.18–16.04 s in that pair. The gallery and focused build
checks are recorded in the [journey evidence](USER_JOURNEY_TESTING.md#generated-imprint-comparison--2026-11-28).

**Next action.** Review the six shapes, shadows and progress on the physical
phone and record generated-form playback there. The production onboarding
generation path and Home transition still require a reviewed design.

## Sori reference and phone results - 2026-11-28

Work is local on `main` at `64407eb` alongside earlier working-tree changes.
The developer approved the standalone Sori reference pass and this six-file
documentation update. No staging, commit, or deployment.

The development-only `/onboarding-preview` saves a recipe as soon as Wanted
Change completes. It uses name, birthday, current situation, past experiences,
and Wanted Change. The feeling dial follows habit confirmation and takes a
required 0–10 answer. Local Chromium at 360px and 390px verified the early
recipe, “I’m not sure yet,” Back edits, reload, and save retry. Focused generator
tests and lint passed. The existing TypeScript `cloudflare:workers` error
remains. The production-route check was skipped.

The Sori study keeps the continuous 11.9-second reveal with four groups of
32 strands, Orange tips and Bone behind them. The live material uses light
sampled from the accepted render. The separate Home Bone image is the approved
export. The progress samples use the Home strand painter with synthetic
activity. The light preparation script reproduced the accepted Sori master
hash. The study is under the Git-ignored
`outputs/onboarding-imprint/phone-quality-study/` folder. Its temporary LAN
server expires and may need restarting.

Four Android runs averaged 30 fps at 992px wide. The 95th-percentile frame
interval was 33.4 ms on all four. One longest interval was 49.9 ms and the
other three were 33.5 ms. The runs shared one 553 ms preparation measurement
for the supplied asset. Frame timings measure WebGL submissions. See the
[desktop and phone checks](USER_JOURNEY_TESTING.md#sori-reference-phone-reveal--2026-11-28)
and the [earlier benchmark](USER_JOURNEY_TESTING.md#earlier-imprint-reveal-phone-benchmark--2026-11-28).

The [generated comparison above](#generated-imprint-comparison--2026-11-28)
records the next reviewed slice. Quick-tap feedback, preparing newly generated
artwork on the phone, finalization and the Home transition remain open.

## Habit confirmation on the preview - 2026-11-28, Asia/Bangkok

The developer approved combining the separate confirmation with Your Habit
page. Work is local on `main` at `64407eb` alongside earlier changes. Going
forward from the cue now shows the shared Routine row, a bold Habits heading,
and Create habit. Successful confirmation shows Habit created on the same
page. Back and retry preserve one confirmed habit in the synthetic draft.
Drafts from both former screens resume on Your Habit page.

Chromium passed the journey at 360px and 390px. Checks covered 700-weight
Habits text, both former resume points, save retry, and keeping the box
unchecked. The shared frame and progress behavior were reused. The
production route and physical phone review remain open.
[Journey record](USER_JOURNEY_TESTING.md#habit-confirmation-on-the-preview--2026-11-28).

**Next action.** Review the combined [localhost page](http://127.0.0.1:3224/onboarding-preview),
then propose the feeling check-in.

## Habit setup preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer approved extending the localhost
onboarding preview from Your usual day through the unchecked Habit preview.
Work is local on `main` at `64407eb`, alongside the earlier onboarding and
daily-tool changes. No commit or deployment.

**Completed.** Start a new habit offers suggestions or Write My Own. Keep a
habit I already do takes the person's own wording. Another time opens a
custom cue field. The daily confirmation shows the habit, cue and Every day.
Create habit saves a single confirmation in the synthetic draft. Back and
reconfirmation update that entry. The preview uses the shared Routine row
presentation and displays an unchecked, noninteractive box. The Orange bar
advances into habit setup, holds through confirmation, then advances again on
the preview. The shared glass frame, spacing and motion are reused.

**Verification.** Chromium passed at 360px with standard motion and 390px
with reduced motion. The existing onboarding journey and all three habit
paths ran with synthetic profiles. Blank fields, Back, reload, save retry
and the read-only checkbox passed. Focused ESLint and diff checks passed.
TypeScript reports the existing unresolved `cloudflare:workers` import.
The production route check was skipped. Quick-tap timing and physical phone
review remain open.
[Journey record](USER_JOURNEY_TESTING.md#habit-setup-preview--2026-11-28).

**Next action.** Review the [localhost preview](http://127.0.0.1:3224/onboarding-preview),
then propose the feeling check-in. Real-account habit creation, prior Day One
preservation and the Personal Imprint connection remain open.

## Wanted Change and Log preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer reviewed the experience loop and approved
extending the localhost preview through the read-only Log excerpt. Work is
local on `main` at `64407eb`, alongside the earlier onboarding and daily-tool
changes. The developer also approved removing the exact times beside the two
activity labels.

**Completed.** Wanted Change supports multiple selections, three conditional
text questions, and a focus question for multiple choices. One concrete choice
becomes the focus. I’m not sure yet is exclusive and proceeds to wake-up time
without a focus. The progress bar holds through the conditional questions.
Wake-up and bedtime use the existing wheels, with one interaction required.
Your usual day shows Wake up and Bedtime in their selected hourly rows in
06:00 Circle-day order. Each row has its hour on the left and the activity
label on its own. The excerpt is read-only. Earlier onboarding drafts can
resume in the extended flow.

**Verification.** Chromium passed at 360px and 390px. Changing bedtime from
01:00 to 02:01 moved Bedtime to the 02:00 row, which survived reload. Focused
lint passed. Physical phone review and quick-tap timing remain open.
[Journey record](USER_JOURNEY_TESTING.md#your-usual-day-labels--2026-11-28).

**Next proposal.** Extend the [localhost preview](http://127.0.0.1:3224/onboarding-preview)
from starting or keeping a habit through confirmation and the unchecked Habit preview.
Real-account entry, older Day One run preservation and the Personal Imprint
connection remain open.

## Past-experience onboarding preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer approved extending the localhost preview
on `main` at `64407eb` using the first four screens' design and motion.
The extension is local alongside the earlier onboarding and daily-tool work.

**Completed.** The past-experience picker leads to a short description and
one status. Add another experience saves the entry and opens the next picker.
Continue and Nothing comes to mind yet both lead to the Wanted Change heading
via their own paths. The progress bar stays at the past-experience stage
throughout the loop. Back follows the path taken. Local drafts from the
four-screen preview can resume in the extended flow.

**Verification.** See the [onboarding journey record](USER_JOURNEY_TESTING.md#past-experience-onboarding-preview--2026-11-28).
Physical phone review and quick-tap timing remain open.

**Next action.** Review both paths at
[localhost](http://127.0.0.1:3224/onboarding-preview). The Wanted Change
choices and their branches are the next design review. Real-account mechanics,
older Day One run preservation and the Personal Imprint connection remain open.

## Four-screen onboarding preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer approved the localhost preview, its visual
follow-ups and the shared shadow change across Circle OS. Work is local on
`main` at `64407eb` alongside existing changes. No commit or deployment was made.

**Completed.** The preview covers name, birthday, current situation and
past-experience choices. The thin Orange progress bar sits above the glass
frame. Reload resumes at the saved question. A private browser session starts
fresh. The name underline fills from the center, compact birthday wheels start
on 1 Jan 2026, and choices and answers use Geist Bold. Selected choices stay
pressed with Orange text. The Back arrow shares the heading's 24px inner
inset and has a 44px by 44px touch target. The outer App Box keeps its Orange
shadow, and button faces use neutral depth.

**Verification.** The initial four-screen journey passed at 360px and 390px.
The production build returned 404 for the preview. Later Chromium fixtures
measured the shared 24px inset at 360px and 390px, and checked the frame and
control shadows at 360px, 390px and 416px. Loopback permissions blocked the
revised onboarding journey and the six-tool matrix. Quick-tap timing and
physical phone review remain open. [Journey checks](USER_JOURNEY_TESTING.md#onboarding-preview--2026-11-28).

The past-experience loop was added in the follow-up above.
[Onboarding spec](ONBOARDING_SPEC.md) · [Design](../DESIGN.md).

## Log and Week Back — 2026-11-28, Asia/Bangkok

The developer approved adding Back to Log and replacing the Week header
label with the same arrow. The shared control returns to the Today
entry, including the Log plus or its panel after the plus disappears.
The Log/Week footer and History controls keep their existing routes.
Work is local on `main` at `64407eb`. Phone review remains next.
[Follow-up checks](USER_JOURNEY_TESTING.md#log-and-week-back--2026-11-28).

## Daily-tool icons — 2026-11-27, Asia/Bangkok

**Approval and Git.** The developer approved the first Back and Add pass
and asked to turn the filled Week disclosure triangle into the same
chevron used for side cues. Work is on `main` at `6d3a6f9` alongside
existing uncommitted work. No commit or deployment was made.

**Completed and verified.** Plain Back uses an Orange left arrow in the
shared daily-tool header. Its button retains the Back name and the
existing reflection. Standalone Notes and Log plus marks share 16px/700,
including the Today Log shortcut. All six Week disclosure marks use the
right-chevron glyph turned 90 degrees. The disclosure labels and paired
tool cues still show their words.

**Checks and limits.** The Next webpack production build, TypeScript,
focused ESLint and 18 selected compiled-CSS Chromium cases passed at
360, 390 and 416px. Note, Deep Thoughts, Habit and Protocol shared the
670px floor and 24px anchor without nesting scroll at 360 and 390px in
the 844px-tall matrix. The 740px-tall Notes journey measured its 566px
floor. Week’s 390px goal, record and History screenshots and the Note
Back arrow were visually reviewed. Existing ResizeObserver notices
recurred. Physical phones and other browser engines were outside the
selection. [Journey evidence](USER_JOURNEY_TESTING.md#daily-tool-icons--2026-11-27).

**Durable records.** The design guide and work plan record the first
pass. The [Week typography handoff](archive/SESSION_HANDOFF_2026-11-27_week-typography.md)
links to earlier Deep Thoughts and Today work. The
[sync handoff](archive/SESSION_HANDOFF_2026-11-25_chapter-log-sync.md)
and [release gates](ROADMAP.md#release-gates) retain Chapter and Log gaps.

**Next review.** Check the daily-tool marks on a phone. Review any
additional icon-only actions individually before editing.
[Current task](CURRENT_TASK.md) · [Work plan](WORK_PLAN.md#home-today-and-daily-tool-review-order).
