# Current task

## Routine creation panel proposal — 2026-11-30

The next design review is the glass panel for creating a standalone Habit or
Task. Settle the type choice, start and repeat options, time or cue, and how
Save and dismissal handle a draft. Panel implementation awaits review.

The two locally approved UI passes are complete on `paing-branch` at
`44cb9f1` with uncommitted changes.
[Local checks](USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30) ·
[Current handoff](SESSION_HANDOFF.md#birthday-and-shared-app-ui--2026-11-30).

## Earlier task snapshots

The entries below record the state at each dated checkpoint. Use the current
handoff for outstanding release work.

## Protected Imprint preview - approved 2026-11-29

The protected Vercel preview for `c715a95` on `paing-branch` uses a
separate Free Plan Supabase project. Hosted Chromium verified password
sign-in, one-tap habit creation, real artwork, exact retry after a dropped
response, and Home return with setup and artwork requests blocked. Hosted
owner denial also passed. Physical-phone, invitation-link and old Day One
fixture checks remain open. [Hosted evidence](USER_JOURNEY_TESTING.md#protected-vercel-imprint-preview--2026-11-29).
Production rollout is intended for all invited accounts. Day One is retired
and outside rollout preservation or recovery checks. Production migration and
activation remain a separate review after hosted verification.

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

Saved Day One runs now survive account loading. Reflect shows completed runs
in Chapter History and can resume an unfinished run on its original version.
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

## Daily-tool icons — local review, 2026-11-27

Plain Back in daily-tool headers uses an Orange left arrow. Notes and
Log standalone plus marks share 16px/700. Week’s goal, record and History
disclosures use the side chevron rotated down.
[Verification](USER_JOURNEY_TESTING.md#daily-tool-icons--2026-11-27).

**Next action.** Review the daily-tool icons on a phone. Any further icon
changes need their own review. Phone coverage for the Today previews also
remains open.
[Work plan](WORK_PLAN.md#home-today-and-daily-tool-review-order) ·
[Session handoff](SESSION_HANDOFF.md).
