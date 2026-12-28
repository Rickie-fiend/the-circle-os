# Personal Imprint: Circle OS Home

Current summary reviewed 2026-12-18: Home has generated onboarding artwork,
the date/greeting, stacks and Quick Add. The current shell is solid Ink;
earlier dated background studies below describe their original pilot context.
Prototype construction history is archived; the retained activity contract
keeps original approval and verification boundaries. New Home changes in UX
Ideas remain proposals. Phone timing and acceptance are not newly verified.

## Home greeting - 2026-12-12

The developer approved moving the date and time-of-day greeting from Today to
Home, replacing `{alias}’s imprint`. Keep date and greeting together with a 4px
gap, using the current account alias. The displayed date follows the 06:00
Circle-day boundary; a pre-06:00 greeting remains Good evening. An absent name
leaves a plain greeting. The artwork keeps its existing Home handoff and spacing.
This does not define a new Today redesign or change personal evidence.

## Home Protocol stack — 2026-12-28

Approved and implemented locally: one Protocol stack follows Tasks & Week steps
and precedes Goals. Its passive heading uses the saved phase name, falling back
to Monk Mode. Today's dated non-negotiables precede negotiables in the same stack;
16px/400 N/N beside required wording uses 55% Bone, matching setup placeholders.
HomeStack owns glass, spacing, type, targets, focus, browsing and motion. Existing
Protocol saves own dated Check/Undo. Checking stays on the card; words stay Bone.
No applicable terms means no stack. Sealed terms remain visible and disabled.
Pending saves disable checks; failure/retry uses the provider's top Feedback.
Editing and sealing remain in the tool. No naming or storage migration occurs.

## Home stacks and Quick Add — 2026-12-08

The developer chose these two designs for Home. The [work plan](WORK_PLAN.md#home-today-and-daily-tool-review-order) links this design, and [UX ideas](UX_IDEAS.md) holds the other proposals.

### Glass stacks for today

Local Timetable review (approved 2026-12-26) adds Now below the Imprint and above
these stacks. It shows every active timed occurrence, including an active
overnight slot attributed to its original day. Timed items leave the ordinary
stacks; untimed habits/tasks and Goals retain their existing stack behavior.
The shared checkbox keeps the same dated item across Home and Today. The
localhost opt-in remains required; the default/hosted Home is unchanged.

- Home has separate stacks for **Habits**, **Tasks & Week steps**, and **Goals**.
  The scope is today. A later scheduled task or Week step, or a habit that is
  not due today, is outside the stack. A Week step uses its existing shared
  task record and appears once in **Tasks & Week steps**.
- The **Goals** stack includes Week goals created today and older Week goals
  with a named step dated today. A new goal can appear with no steps. Today's
  checked items stay in their stacks for Undo. Empty stacks are hidden.
  Stacks sit below the Imprint where it is available.
- With one item, show one glass bar with the item's text. With two, show the
  second bar underneath as just its bottom border. With three or more, show a
  faint peek of the third bar. The rounded lower rims are visible below the
  front bar. The bars use the App Box blur and a neutral shadow.
- With stacks visible, Home keeps the route stage outside the named route
  capture so the glass can sample the artwork behind it.
- Updated with developer approval 2026-12-20: retain one-item stacks with
  24px text/checkbox-edge insets, a 64px short-card floor and naturally wrapping
  18px/700 actions. Heading and position control share a 44px row with an 8px
  gap before the bar. The Bone 16px/700 **2 of 5** control advances one item;
  a single item has no counter.
  Updated after local review, 2026-12-20: keep the position text fully opaque
  during the input guard to prevent flicker. Stack headings remain passive;
  the approved title chevrons belong to Today only.
- Vertical swipes, wheel and up/down keys browse. Both directions wrap.
  Travel is a 320ms overlapping fade with 8px vertical movement, without
  shrinking or a blank midpoint. Lower rims stay steady. The frame holds
  its height during travel, then reuses the shared height helper to settle
  over 320ms for longer/shorter wording. One transition finishes before the
  next starts; completion is disabled during travel. Checking never advances.
  Touches beginning on a checkbox do not browse. Cancelled/sideways gestures
  do not browse. Reduced motion changes the item/height directly.
- The visible bar uses the same shared checkbox as Routine, on the right.
  Updated 2026-12-20: the approved face is a 24px rounded square with
  a drawn Orange check, Ink background and Bone rim; no liquid background fill.
  Checking it completes the item through its existing completion action
  and keeps the person on Home. The item's text is passive.

### Quick Add from Home

Approved consistency correction, 2026-12-19: local field errors use 16px/400
with 1.5 leading and wrap within the composer. Validation limits, retained
text, retry and successful-save behavior retain their existing contracts.

- Place an Orange **+** directly above Explore. Give it the same circular
  glass style and 60px size as Explore. Center two thin 20px strokes in
  the circle. The round Quick Add buttons have no focus outline.
- Tapping **+** opens a glass text sheet and focuses its text field for the
  keyboard. The sheet is 60px tall, matching the bottom navigation bar.
  Long text scrolls in the field with the scrollbar hidden.
  An Orange upward arrow opens the save choices. It sits in its own glass circle to
  the right, like Explore beside the navigation pill.
- The sheet contains the text field. The arrow opens **Note**, **Task**,
  **Habit**, **Goal**, and **Log** in a panel that expands upward with the
  slower App Box motion. The panel aligns with the arrow's right edge and
  uses the App Box blur. Choosing a destination saves the text immediately.
- A Note saves the typed text as its body. A Task is one-time for today. A
  Habit repeats every day. A Goal goes to the same planning week used by Week.
  The accessible description gives the selected Task, Habit, or Log context.
  Log uses the current hour and saves an
  activity for an empty hour or adds a moment to an occupied hour. These use
  the existing records and 06:00 Circle-day rules.
- Blank text keeps the arrow disabled. A successful local save closes the
  sheet and returns focus to **+**. A failed save keeps the text so the
  person can open the menu and try again.
  Quick Add uses the signed-in Notes store.

For the phone review, check stacks with zero, one, two, three, and more than
three items. Check that scrolling reaches the last item, the checkbox completes
the visible record while Home stays open, and reduced motion still gives a
clear change of item. Check the composer with the keyboard
open, with the destination list expanded, and with long text. Review the
selected destination, the saved record, and draft recovery after a failed save.

## Shared pilot background and starting color — 2026-11-29

On completed Home the generated Imprint sits directly on solid Ink below the
alias heading. The full artwork fits between the visible alias heading and
bottom navigation. The reveal uses the same artwork bounds as Home.
The logo bar ends 24px above the title, and the artwork starts 24px below
the title. Its position follows the measured title height as text wraps.
Completed Home removes the onboarding progress bar's reserved space. Home
stacks start 24px below the artwork.
Completed Home fits one viewport at normal text size. The alias heading uses
the same left gutter as Today's greeting. The artwork fits the available
height on short screens, and a vertical swipe leaves the scene in place.
The same artwork moves toward the right edge on Today and the left edge on
Reflect. Reduced motion shows the destination position immediately.

The development museum gallery was retired on December 1. Home uses the full
artwork space described above, including the area previously reserved for the
plinth. See the [gallery archive](archive/2026-12-01-museum-gallery/README.md).

Each completed, substantive past-experience answer adds to the settled Orange
patch in Starting/Chapters. One experience starts with several neighboring
strands, and additional experiences enlarge the patch. Blank and uncertain
answers add no color. Past experience is self-reported evidence with no implied
date or Chapter completion. A saved Chapter finish adds to the same patch
using the existing Circle-day growth and freshness rules.

At 360 × 740 in Chromium, the title ended at 170px, the artwork occupied
185–652px, and the navigation began at 656px. Home, Today and Reflect used
the same artwork element. The one-screen follow-up measured zero vertical
scroll and matching 24px title and greeting insets at 360 × 740 and 390 × 844.
On one generated form, one experience colored
615 pixels and a second experience extended it to 816. Adding a Chapter
finish to the one-experience case extended it to 817. Physical-phone
appearance remains for review.

## Generated material and open reveal

New pilot artwork uses the shared rounded strand renderer, with directional and
contact shadows and transparent space between strands. The reveal samples light
from that render. Home and the still fallback use the finished render directly.
The activity map is exported from the same visible strands. The reveal and Home
place the artwork on the app background.

## Generated artwork in the isolated account pilot

The pilot saves the generated form with its six-area strand map. Home uses the
fixed Sori artwork's saved-activity rules along with the starting patch above.
Today and Reflect crop the same form.
Setting up the habit and recording the initial feeling add no Orange. The
first saved check of that habit counts for Routine. The pilot reads qualifying
activity saved on the current device.

## Sori reference for generated Imprints - 2026-11-28

Use [approved Home Sori](design/personal-imprint-home-sori-bone-strands-390.webp)
to judge the material. Upper-left light catches the ridges. Overlapping folds
cast deep shadows, and individual Bone strands remain visible between Orange
strands. Progress follows parts of each strand and tapers into Bone. Fresh
and faded Orange should remain distinguishable in both light and shadow.
[Fresh reference](design/personal-imprint-growth-v1-sori-same-areas-fresh.png) ·
[Faded reference](design/personal-imprint-growth-v1-sori-same-areas-faded.png).

The standalone study animates the same Sori paths with lighting sampled
along the strands from the accepted render. The finished progress samples
use the actual Home painter with synthetic activity. The study compares
these with the approved Home Bone export. Four physical-phone runs averaged
30 fps at 992px wide with a prepared asset.
[Timing and verification](USER_JOURNEY_TESTING.md#sori-reference-phone-reveal---2026-11-28).

## Six forms from current onboarding inputs - 2026-11-28

The standalone comparison uses two forms each from Sweep, Return and Curl.
Six fixed synthetic answer sets cover short answers, multiple experiences and
explicit uncertainty. A synthetic identity is selected for each planned
family before inspecting geometry. The forms use the current version 3
onboarding input contract and rounded-loop recipes. The study uses the same
material settings as Sori. Each form has its own sampled strand lighting,
Bone artwork, and fresh and faded Orange from the Home painter.

The six forms have distinct render hashes and each passed the existing
geometry gates at 3,072 samples. The developer's phone-size visual review
is open. A simulated Wanted Change action measures the desktop build
through the first drawn frame in the browser. Playback timing is separate.
[Benchmark evidence](USER_JOURNEY_TESTING.md#generated-imprint-comparison---2026-11-28).

## Signed-in Home Imprint — 2026-11-23

The developer reviewed the Home Imprint changes and confirmed they look good.
The current signed-in review uses the fixed Sori strand artwork. Bone can
appear while the color layer loads. The renderer uses a 1,170 × 1,755 image at
higher pixel densities, with a 390 × 585 version available as a fallback.
Onboarding personal-form generation is implemented in the verified-account flow; device timing and acceptance retain the onboarding/journey limits.

Saved account activity colors six areas:

| Area | What counts |
| --- | --- |
| Starting/Chapters | A newly saved Chapter finish. |
| Note | A new saved Note with a title or body. |
| Deep Thoughts | A new submitted answer with text. |
| Routine | A tracked habit or Routine task completion. |
| Log/Week | A saved Log block with a known end that has passed, or a tracked Week task completion. |
| Protocol | A newly saved daily seal. |

Each area grows once per qualifying Circle day. Orange grows along nearby
strands, starting them one at a time and slowing after the 14th qualifying day.
Fresh Orange fades once at the first 06:00 in its recorded zone at least 24
hours after the contribution began. Failed saves leave the last saved color
intact. The relevant source rules below describe how Undo and clearing affect
the projection. The artwork reflects activity from this device's account records.
[Imprint test evidence](USER_JOURNEY_TESTING.md#home-imprint-strand-renderer--2026-11-23).

## Shared Imprint background — 2026-11-25

Home shows the whole artwork at its existing size. Today shows the left half
from its right edge. Reflect shows the right half from its left edge. Their
shared renderer uses the same saved colors against Ink. Today and Reflect
show the colors at rest. Home plays the queued pulse when it is visible.
The previous decorative tool threads were removed. If the color layer is
unavailable, the Bone artwork can still display. Where the artwork is
unavailable, the background is Ink.
[Browser evidence](USER_JOURNEY_TESTING.md#home-imprint-and-compact-navigation--2026-11-25).

## When Home plays the pulse

A qualifying action queues a pulse after its local save succeeds. Home plays
one pulse per affected patch when it is visible and the artwork is ready, even
if the person takes longer than ten seconds to open it. A saved Log block can
queue its pulse once its end is observed while the app is open and visible.
Home only pulses for sources that still count. Reduced motion, reloading or
starting a new app session shows saved color at rest. The saved contribution
time sets its age.

## Deferred proposal: swipe-through Imprint tutorial — 2026-11-25

Review and finish the shared glass panel changes first. Then plan the Home
implementation using the shared App Box and Page components. The Imprint and
tutorial use the same glass frame, which stays in place as the content moves.
[Shared Page standard](../app/os/APP_SESSION_STANDARD.md#interaction).

- Home opens on the person's Imprint. Orange shows their saved activity.
- Swiping left on the Imprint opens the tutorial. Each Page starts with one
  illustration of the person's Imprint, with the relevant strands highlighted
  in Bone and the area name beneath it.
- Swiping up advances one Page. Proposed order: Chapters, Note, Deep Thoughts,
  Habits & Tasks, Log & Week, and Protocol.
- Swiping up from Protocol or swiping right from any tutorial Page returns to
  the Imprint.

The tutorial is read-only. The proposed starting Page on each visit is
Chapters. The illustrations also work on day one, before the Imprint has any
Orange. Use equivalent keyboard and assistive controls for opening, advancing,
and returning. Review whether the first left swipe needs a small visual cue
after the glass panel changes.

Verify at 360px and 390px that a swipe advances one Page, a diagonal drag picks
one direction, and both return paths work. Check that the frame stays steady,
the keyboard and assistive paths work, and returning to the Imprint does not
replay a pulse that already ran. This is a saved proposal for later review.

## Local Chapter finishes — 2026-11-22

The Starting/Chapters patch reads new finishes from saved runs in the signed-in
Home review. The existing finish action works on new and resumed runs. The
finish time determines the local 06:00 Circle day. Each successful finish queues
a pulse for Home. The first finish sets the
day's age and later finishes support the same growth. Reload, retries, previews,
History, and older completed runs create no pulse. Older run dates and
definitions are preserved. Home uses run identity and timing only.

## Local Log blocks — 2026-11-22

New blocks with a known end time support the signed-in Log/Week patch after
they are saved and have ended. A newly elapsed block can pulse when the app
is open and visible, and a late first save can pulse at acceptance. The
clock for a day first qualified by Log starts at the qualifying block's
recorded end. A Week check and multiple Log blocks share one day's growth.
The original day clock remains after clearing while a source still supports
the day. Word edits do not create another event. Reload and resume catch up
quietly. Older blocks without recorded timing, and newly recorded blocks
whose exact end is ambiguous because of a clock change, stay in Log history.

The adapter stores the original time zone and exact end alongside the block.
After midnight the saved Circle day remains the day of the start slot, including
05:00–06:00. Tracked clears reuse the dated receipt that suppresses stale
restoration. This is the local signed-in review scope. See
[Log journey evidence](USER_JOURNEY_TESTING.md#log-blocks-on-home-imprint--2026-11-22).

## Local daily Protocol seals — 2026-11-22

The signed-in Imprint review now projects newly saved Protocol seals from
the account's local Circle state. One dated seal supports the Protocol patch;
multiple seals on the same Circle day support one day's growth. Open Home in
the same app session to see the pulse. Checking terms alone
adds no color. Undoing a required term in a running phase removes that seal's
support. Changing an optional term or archiving a finished phase preserves it. A new
seal after Undo can pulse, keeping the original contribution's time and zone.
After the pulse has played, reopening Home shows the saved color at rest.
If neither local store saves the change, Home shows the last saved state.

This slice starts with new seals, following the local Routine and Week rollout.
Older seals remain available in Protocol history. The saved day, reward screen,
wording, and account boundary are the existing Protocol behavior. The source
metadata lives on the seal record alongside its status and is read by the same
Home projection and local save acknowledgement used for Routine and Week.
[Protocol journey evidence](USER_JOURNEY_TESTING.md#protocol-seals-on-home-imprint--2026-11-22).


## Activity model contract

Consolidated from the earlier proposal. Its original bounded approval and limits
remain below; later adapters above qualify that history.

Saved: 2026-11-16, Asia/Bangkok. Developer approved implementation, including
the event map and edit/Trash rules, on 2026-11-17. That approval covered the
isolated synthetic study. The Home brief records the
[original source audit and checks](archive/2026-12-18-doc-cleanup/PERSONAL_IMPRINT_HOME.md#activity-model-study--2026-11-17)
and the [later local Protocol slice](PERSONAL_IMPRINT_HOME.md#local-daily-protocol-seals--2026-11-22).

### Confirmed choices

- Each group grows once per used local Circle day, beginning at 06:00. Five
  Notes in one day count like one used day for Notes.
- Every qualifying action gets a brief brightening, even if the day already
  counts. Only newly added growth remains fresh after that animation.
- Deletion or Undo removes its contribution. If another qualifying source remains
  in that group/day, that day still counts.
- Protocol qualifies through a completed daily seal.
- Log qualifies once a saved block's end time has passed.
- Color affects abstract, asymmetric local bundle areas, feathered at every edge.
- Accumulated spread remains through inactivity. Color waits 24 elapsed hours
  after application, then fades once at the first local 06:00 at or after that
  time. There is no further dimming. Current display trial: fresh 1, faded .60,
  Orange shade exponent .35; final appearance remains visual review.

### Approved qualifying-event map

| Area | Proposed action |
| --- | --- |
| Starting/Chapters | Finish a Chapter |
| Notes | First accepted save of a nonempty Note |
| Deep Thoughts | Send an answer |
| Habits/Tasks | Complete a habit or task from Routine |
| Log/Week | A saved Log block ends, or a task is completed from Week |
| Protocol | Complete a daily seal |

For Chapters, the developer approved tracking new finishes in the signed-in
Home review. The saved run's finish time, attributed day, and original zone
drive color. Older completed runs stay in Chapter History without new color.

For a shared task, the accepted check records the view that supplied it.
Undo from either view removes that check's contribution from its recorded area.
A later check may use the other view and contributes there. One task occurrence
supports one area at a time. Each area's first-use clock for that Circle day
survives Undo. Older completions with unknown checked views stay in task history.

The developer approved the local Log adapter on 2026-11-22. An ended block
qualifies after local save acceptance. A late first save can pulse once, with
color age measured from the recorded end if this is the day's first qualifying
Log/Week source. The first qualifying source sets the shared day's clock.
[Home behavior](PERSONAL_IMPRINT_HOME.md#local-log-blocks--2026-11-22).

Later writing edits are corrections, not another contribution or pulse.
Drafts, unchanged saves, retries, reopening and reload do not qualify. This means
editing an old saved entry is not a new used-day contribution under this proposal.
The developer approved these save/edit details with the event map.

### Approved implementation slice

1. Add a pure activity model under app/os/home. Each owner/group/day contribution
   has its own original application time and supporting source identities, without
   writing bodies. Additional actions that day pulse but do not add spread or
   restart fade clocks. Model new contributions separately instead of using the
   current group's latest application to refresh its whole area.
2. Add a calm 1.5-second pulse on that tool's existing colored area. Its older
   color returns to its prior level while new growth stays fresh. Rapid actions
   restart one smooth pulse. Reduced-motion mode shows the final state directly.
   Trigger only after a successful durable action; failures create no growth or
   pulse. Merely loading/reconciling records must not replay animation.
3. Demonstrate source removal/recovery. Deleting one of five Notes leaves the
   day's contribution; removing its last qualifying source removes it. Approved
   Trash behavior: temporarily remove the contribution; Restore returns its
   original size and age without presenting it as new activity. This is not yet
   a production change to writing lifecycle or retained metadata.
4. Extend the isolated preview with realistic synthetic actions, multiple uses
   per day, mixed contribution ages, Undo, deletion, Trash/Restore, failed saves,
   reload and exact cutoff scenarios. Keep current growth curve illustrative.
5. Audit source coverage read-only: identities, owner, times, attributed days,
   statuses and completion origin. Existing task records have completion times
   but no reliable historical Routine/Week completion-origin field was found.
   Missing history must remain unknown. Do not infer old origin or invent times.

### Verification and boundaries

Test distinct owners; once-per-group/day growth; pulse per accepted action;
duplicates/retries; independent fresh/faded contribution ages; cutoff; removal
with/without another source on that day; restoration; reduced motion; failed saves;
reload without pulse replay. Verify the browser journey and preserve the accepted
geometry, Bone renders, local-first data and immutable chapter/readings.

Expected files: new Home activity model/types, growth model, isolated preview,
focused model/browser checks and owning Home/record/decision/continuity documents.
The record contract must distinguish Trash, deletion, clearing, archive and Undo;
do not silently substitute one generic lifecycle rule. Application times must
remain stable through retries/reloads and reviewed source removals.

No real profile import or personal-record mutation, new persistent contribution
store, production Home wiring, phone renderer rollout, sync activation, migration
or deployment is included. Those remain subsequent reviewed scopes.

## Prototype history

Earlier construction studies and source audits are preserved in the
[Home snapshot](archive/2026-12-18-doc-cleanup/PERSONAL_IMPRINT_HOME.md).
