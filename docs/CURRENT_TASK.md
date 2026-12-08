# Current task

## Stable glass, quiet Notes and shared header slot - 2026-12-08

The developer approved removing Saved copies from Notes, keeping normal
offline editing quiet, and fixing the shared route fade that delayed visible
blur. The notice uses the wordmark slot when the header is visible. The
header, notice and bottom navigation use the same 60px height.
[Journey record](USER_JOURNEY_TESTING.md#stable-glass-quiet-notes-and-shared-header-slot---2026-12-08)

## Quiet feedback, one-tap Back and route transitions - 2026-12-08

The developer approved a local implementation in the isolated Preview checkout
at `c6e6429`. The shared glass bar handles app-wide feedback. Quick loads and
routine background work stay quiet. Note Back keeps the request through a local
save or retry and returns to the collection. Root tabs remain live during
crossfades, and the active page controls the background.

The six-tool layout matrix and the targeted touch and feedback checks passed
in Chromium. Physical-phone acceptance remains open.
[Verification and limits](USER_JOURNEY_TESTING.md#quiet-feedback-one-tap-back-and-route-transitions---2026-12-08)

## Open-space swipes on Today and Explore - 2026-12-08

The developer approved a local fix in the isolated Preview checkout based on
`c6e6429`. A horizontal swipe between carousel rows now moves one tab even
when the browser sends the touch to the nearby carousel track. Swipes within
a carousel or Page still belong to that surface. Nine compiled-CSS Chromium
checks passed at 360, 390 and 416px. The physical-phone recheck remains in
the manual review queue. [Journey evidence](USER_JOURNEY_TESTING.md#open-space-swipes-on-today-and-explore---2026-12-08)

## Rickie-fiend main integration — 2026-12-01

The developer approved combining both local worktrees and the published
`paing-branch` commits for `Rickie-fiend/the-circle-os` `main`. The combined
candidate includes the Home glass and Ether work, the shared app refinements,
and the Routine creation panel. The Imprint production migration and activation
retain their separate review under the [onboarding rollout](ONBOARDING_SPEC.md#invited-account-rollout).

## Routine creation panel proposal — 2026-11-30

The next design review is the glass panel for creating a standalone Habit or
Task. Settle the type choice, start and repeat options, time or cue, and how
Save and dismissal handle a draft. Panel implementation awaits review.

The two locally approved UI passes are complete on `paing-branch` at
`44cb9f1` with uncommitted changes.
[Local checks](USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30) ·
[Current handoff](SESSION_HANDOFF.md#birthday-and-shared-app-ui--2026-11-30).

## Ether background review - approved 2026-12-01

The developer approved the shared glass Home Imprint panel and matching
header pill and account circle. The Ether panorama extends behind the header
at 50% opacity and keeps the wider framing. Review the header, Imprint and
card contrast together on a phone.
See [Ether background review](../DESIGN.md#ether-background-review).

## Required Imprint onboarding rollout - approved 2026-12-01

Production activation and the hosted artwork and save paths are integrated
with the newer Imprint and Home flow. Vercel built `ef34781` from `paing-branch`
in the [protected Preview](https://the-circle-gw4u56lix-circle-os.vercel.app/os).
Finish the real invite, physical-phone and installed-app checks from the
[rollout plan](ONBOARDING_SPEC.md#invited-account-rollout). Production
migration and activation follow the separate review of that evidence.

## Reflect app overview - approved 2026-12-01

The approved two-panel overview is local at `/os/mirror`. Athena’s readings
and What matters to me open the existing readers. What I’m learning has an
empty detail. The panels share Today’s glass finish and blur. The suggestion
box, Chapter History and Resume Day One controls have been removed from Reflect.
Saved chapter runs remain intact. The source for saved discoveries remains
open. See the [latest checks](USER_JOURNEY_TESTING.md#reflect-glass-and-panel-removals--2026-12-01).

## Reflect draft review - approved 2026-12-01

The [interactive draft](design/reflect-page-concept.html) now gives Athena’s
readings the top glass panel. What matters to me and What I’m learning share
the lower panel. Use Preview first visit to review the empty sections. The
next product decision is how a person adds a discovery. See the
[proposal](REFLECT_PAGE_POTENTIAL_IMPLEMENTATION.md#reviewed-two-panel-draft--2026-12-01)
and [browser checks](USER_JOURNEY_TESTING.md#reflect-glass-panel-draft--2026-12-01).

## Imprint on Ink - approved 2026-12-01

Home uses plain Ink and gives the live Imprint the space formerly reserved
for the plinth. Today and Reflect show the corresponding edge of the same
artwork. See the [gallery archive](archive/2026-12-01-museum-gallery/README.md)
and the [Home rules](PERSONAL_IMPRINT_HOME.md#shared-pilot-background-and-starting-color--2026-11-29).
The next visual review is on a physical phone.

## Braided onboarding feeling dial - approved 2026-11-30

The shared onboarding feeling question uses the approved braid and traveling
Orange cue. Read the [onboarding spec](ONBOARDING_SPEC.md#preview-and-feeling-behavior)
and [journey checks](USER_JOURNEY_TESTING.md#braided-onboarding-feeling-dial--2026-11-30).
The next visual review is the cue and settled dial on a physical phone.

## Artwork and root swipes - approved 2026-11-30

Review the strand dial at `/onboarding-preview/feeling-study` in development.
The root swipe order is Today, Home, Reflect, Explore. Start in open space;
carousels and Pages keep their own gestures.
[Journey evidence](USER_JOURNEY_TESTING.md#artwork-and-root-swipes--2026-11-30).

**Next review.** Try the dial and root swipes on a physical phone. Gather
visual references for pillars, statues and tiny circles. Review the source of
Reflect discoveries before connecting the saved layout to personal records.

## Verified Imprint setup pilot - approved 2026-11-29

The isolated pilot connects local answer saves, exact Supabase receipts, one
unchecked Routine habit and the generated six-area activity map. The first
reveal waits on the completed account receipt and the artwork.
See the [handoff](SESSION_HANDOFF.md#verified-imprint-setup-pilot--2026-11-29)
for verification and remaining checks.

## Earlier synthetic app pilot - approved 2026-11-29

The [pilot](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot) now uses the
Imprint flow on the app routes with development test accounts. It requires
the same setup regardless of old Day One status. Completion automatically
opens `/os/home` as `{alias}’s imprint`. The pilot excludes Day One from
entry and Reflect and requires Imprint completion for direct tool links.

The verified-account pilot above builds on this route and reveal work.

## Signed-in Imprint pilot - approved 2026-11-28

The developer approved the automatic handoff into `/os/home` after the
Imprint animation. The visible heading becomes `{alias}’s imprint`, with
the artwork held in place. The
[approved proposal](ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot)
records the implementation order and pilot checks.

Saved Day One runs now survive account loading. The December 1 Reflect update
removed its legacy Chapter History and resume controls.
Recovery of runs that are already absent needs a verified same-account copy.

**Next action.** Review the versioned account writes and completion receipt,
including exact acknowledgement, competing drafts, correction and deletion,
against the [records and safe-sync contract](ROADMAP.md#dependency-sequence).
Account onboarding and the signed-in Imprint handoff remain pending.

## Replacement onboarding - Imprint wait and seamless Home, 2026-11-28

The [localhost preview](http://127.0.0.1:3224/onboarding-preview) starts
generation after Wanted Change saves the numeric Imprint recipe. The person
continues through usual times, habit and feeling. After the feeling answer,
Creating your Imprint… waits for the artwork if needed and plays the reveal
on that Page. The same form then opens in preview Home. Retry reuses the saved
recipe and a completed draft reloads into preview Home.

The reveal canvas is transparent and stays in place as Home opens. The
fallback image also has transparent space between the strands. The compact
lighting bake keeps the same closed strand paths and uses the App Box
background. The worker starts when the preview opens and can load three
prepared family bases.

In desktop Edge at a phone-sized viewport, the six quick runs with fresh
personal artwork took 3.49–9.17 seconds after feeling, averaging 5.54.
The ready-art run took 318 ms. The three-second target remains open.

The approved visual reference is Home Sori. The standalone preview uses the
same form with lighting sampled from the accepted render. Its finished progress
examples use the Home renderer. Four runs on the physical phone averaged
30 fps at 992 pixels wide. Preparing the supplied asset took 553 ms on that
page load.

The approved standalone comparison now includes six forms from the current
preview inputs, two each from Sweep, Return and Curl. All passed the geometry
checks. Each has a live reveal, Bone artwork, and fresh and faded Orange made
with the Home painter. Its simulated Wanted Change action times fresh and
reused desktop builds through the first drawn frame in the browser.
In desktop Edge, all six prepared reveals averaged 30 fps. For the short
Sweep case, the first frame took 27.13 s from a fresh build and 18.44 s
with reused family geometry. The reference lighting bake remained the
longest stage.

**Next action.** Review the real-API timing after compact family bases and
separate still encoding. The latest desktop fresh cases missed three seconds.
Check lighting, stable Home handoff and frame pacing on a physical phone.
The production onboarding generation path and account persistence remain open.
[Latest benchmark](USER_JOURNEY_TESTING.md#compact-imprint-bases-and-split-artwork--2026-11-28) ·
[Session handoff](SESSION_HANDOFF.md#onboarding-imprint-reveal-and-home--2026-11-28) ·
[Benchmark evidence](USER_JOURNEY_TESTING.md#generated-imprint-comparison--2026-11-28).

### Pending daily-tool review

Plain Back in daily-tool headers uses an Orange left arrow. Notes and
Log standalone plus marks share 16px/700. Week’s goal, record and History
disclosures use the side chevron rotated down.
[Verification](USER_JOURNEY_TESTING.md#daily-tool-icons--2026-11-27).

The 2026-11-28 follow-up adds Back to the main Log and Week headers.
It returns to Today and restores focus and scroll.
[Follow-up checks](USER_JOURNEY_TESTING.md#log-and-week-back--2026-11-28).

Review the daily-tool icons on a phone. Any further icon
changes need their own review. Phone coverage for the Today previews also
remains open.
[Work plan](WORK_PLAN.md#home-today-and-daily-tool-review-order) ·
[Session handoff](SESSION_HANDOFF.md).
