# Circle Design Guide

Reviewed 2026-12-20. Approved visual contract; Product owns meaning and the Page
standard owns interaction. Today's three outside section headings are approved;
broader title changes and new focus behavior remain proposals in UX Ideas.
Historical wording is preserved in the
[design snapshot](docs/archive/2026-12-18-doc-cleanup/DESIGN.md).

## Efficiency and removal

**Efficiency and removal are top priorities.** Keep only what matters in the
UI. Reduce the steps, words and controls needed to do something. Remove as
much as possible without losing what the person needs to understand or act.

Routine work should happen quietly. Avoid “Saving…”, unnecessary confirmations,
extra feedback and repeated information when the result is already clear.
Show feedback only when it helps the person understand a meaningful result,
wait through a blocked action or fix a problem.

Before adding anything, ask: can this be removed while keeping the experience
clear and useful?

## Today and Week

Approved centered capture actions, 2026-12-19: each Today section's existing
Add task, New note or Add activity action displays only +, centered horizontally
at the bottom of its App Box. Preserve its accessible name, existing color,
44px minimum target and availability. Tapping + opens inline entry in that box.

Today sections use shared glass, 24px padding and natural content growth. Tasks
& habits, Note and Log have 28px/700 headings outside their boxes, aligned to
the box's outer left edge at the 24px shell gutter on phones. Keep 24px from
each heading row to its box and between section groups. The headings still
open their tools with at least 44px targets. Content titles and questions stay
inside; opened tools and Reflect retain their current anatomy. Today's shortcut
uses the account menu's circular-dot ellipsis glyph and type metrics, keeping
its Orange color, 60px target and existing six destinations.
Note preview titles use 28px/700
with 18px/400 body, in Bone. Visible checkbox/pin edges meet 24px anchors while
preserving 44px targets. The circular ellipsis has six 16px/700 Bone destinations
in contiguous 44px rows with 8px outer vertical padding. The date range is
16px/700 with inline Return to today outside the current week.

Week has shared Back/ellipsis and date-navigation rows, 24px visible anchors,
44px task rows, three-row previews and a full-width bottom Add task action.
Its top-layer glass menu is 180px wide, with 16px side/8px vertical padding and
16px/700 labels. This week, History and all visibility filters are Bone.
Shown filters use an open eye; hidden filters use a slashed eye. Password
visibility uses the same neutral eye drawing and existing slash timing.
Keep the navigation/filter divider and existing Orange content dividers.

The shared Note pin on Today, collection cards and opened saved Notes presses
for 150ms and settles for 400ms. An accepted pin pushes the artwork down;
an accepted unpin lifts it. Only the inner artwork moves; frame, target and
painted rest anchors stay fixed. Save immediately, animate only accepted writes,
and never replay on mount/reload. Reduced motion shows the final state directly.
Existing per-context pin colors remain. On 2026-12-20 the developer declined
changing Note pins to Orange as part of consistency work. The opened-header
Bone override is retained as an accepted context exception; it is no longer
an unresolved recoloring task. Existing Today/collection state colors remain.

## Quick capture

Today capture is inline, replacing the reviewed slide-up panels. Task, Note
Body and Activity focus immediately. The + is hidden while its entry is open.
Task/activity have Add and Enter submission, stay ready for another item, and
retain unfinished words on Close/Escape. Note replaces its preview while open,
has optional 28px/700 Title and 18px/400 Body, saves quietly after a pause and
uses Done to finish. Real text grows downward without an inner scroller.
Inline Add and Done are centered text actions with transparent backgrounds;
retain their existing touch targets and wording styles.
Outside taps use that same Close/Done path. Internal controls, including the
hour popup, remain interactive; scrolling and dragging do not dismiss entry.
Transparent writing areas have only the caret as their focus cue: no
Orange/Bone field border, outline, ring or animated underline.
Log retains its 184px right-anchored Ink hour popover and chosen slot.

Routine creation still focuses What will you do? and uses caret-only writing
fields. Week/Routine retain the shared creation-panel motion, keyboard fitting,
measured 600ms growth and 220ms departure. Freeze visible height during closing;
reduced motion uses direct endpoints. Those panels retain their existing fields.

## Feedback

Keep the resting app free of feedback UI. Quick loads, automatic retries,
autosaves and pending cloud sync work in the background. When a person is
blocked by an active operation, show its progress after 500 ms. Briefly
confirm an explicit action when its result is otherwise unclear. Show a safe
manual retry when the operation needs the person to act.

Use one top notice bar with App Box glass, Geist, Bone text and one Orange
text action when needed. The header, notice and bottom navigation share a 60px
height. While visible, the notice uses the wordmark's place beside the account
button. Before sign-in, in a dialog or after the header scrolls away, it floats
at the top. Its entrance leaves the page in place. The action has a 44px
minimum target, and the bar can grow for enlarged text. A network action is
available while online. The bar follows the active dialog when its message
comes from that dialog. Respect reduced motion, reduced transparency and
forced colors. Field corrections belong beside the relevant inputs. Empty
collections and histories keep their existing presentation. Notices without an
action expire after four seconds. An actionable notice stays until resolved;
active progress stays while its operation is active. Input corrections stay
beside their fields until corrected.

## Template answer controls — 2026-11-14

Approved follow-up replaces the single full-time wheel with three immediately visible, separately scrollable Hour, Minute and AM/PM columns. Initial centres are 6, 00 and AM; the minute wheel shows 59/00/01. AM/PM has exactly one AM and one PM and stops at its ends; only Hour/Minute wrap. Options retain 44px targets and keyboard access. Untouched hints are not answers. Template written/numeric answers use a transparent writing area with a thin Bone line fading to transparent at both 24px content anchors. Multiline answers grow naturally; other text-entry contexts retain their existing rules. Result previews omit the generated daily schedule sentence and retain the ongoing checkbox.

Template opening Pages use shared PageLayout with 28px/700 heading, 18px/400 body, 24px inner anchors/gaps and unrestricted heading width. Their Begin › uses RoutineSwipeCue with a 44px target instead of the former large Swipe to begin button. This is scoped to template covers; existing Chapter covers are unchanged.

## Template review corrections — 2026-11-13

Glass numeric answers explicitly use the 18px/400 answer role, including under the legacy mobile 16px input floor. The Circle time control follows the approved 2026-11-14 three-column replacement above, with a 6:00 AM hint, 44px options and keyboard focus/arrow selection. Untouched hints are not answers. Template Routine result Pages use the shared PageLayout header and Routine body/copy presentation; per-item type badges and generated preview disclaimers are removed. Target means amount; optional Effort means difficulty and remains absent from a result when unused. Authored action wording may place target/unit/effort slots; existing plain wording stays readable.


## Template preview scope — 2026-11-13

Explore's approved 2026-11-14 design uses three independent glass carousels:
Chapters, Habit/Protocol, Articles. Headings sit outside the panels at the 24px
left anchor. Keep the logo/account header and bottom navigation, remove the
visible outer frame, and use Today's Ink background. Cards use the shared glass,
28px/700 headings, 18px/400 prose, 24px inner padding and compact-context minimum,
growing naturally. The page scrolls vertically. First/last cards show the inward
neighbour. Interior selections show both neighbours. The selected card is subtly
larger. Every card uses the shared panel shadow. Native scrolling snaps and stops
at both ends. Keyboard arrows/Home/End provide the equivalent path. Missing
cover, title and description fields stay absent. An empty row has two blank
panels, and a single item has a blank neighbour. Tapping authored content opens
its exact version.

Explicit Add to Routine uses the shared glass action rules, including disabled,
press and accessibility states. Circle source marks open flat saved-detail
disclosures with 44px targets. Source text retains the normal readable main and
supporting roles; disclosure does not add an App Box or save evidence.

Protocol Start follow-up (2026-11-14): setup says Preview; running preview's primary action is Start (disabled in Admin). Existing phase/draft uses Open Protocol. Measure the visible action rim at 24px from the inside bottom/side borders; remove the legacy 8px button top margin that overflowed its wrapper. Start remains mounted and returns to ready after a failed save so retry works.

Protocol correction approved 2026-11-14: result previews reuse ProtocolPage for fixed-term setup and a read-only running phase. The template name is the phase name; duration uses the live choices. Preview phase opens Day 1 of the selected duration. Back retains duration. Completion is disabled; Phases/Edit/End/seal actions are absent. Protocol's own labels, agreement rows and separators replace the Routine representation.

New Habit/task and Protocol templates reuse the glass Chapter player, shared Page anatomy and current brand/type tokens. Preview content is temporary; completion faces are visual only. Action wording uses the Routine main role; quantities/cues use its supporting role. Routine's ongoing choice has a 44px label target with a 28px checkbox. Optional numeric questions and before/after-text images apply only when explicitly declared. Unmarked historical Pages keep their rendering. Result preview Pages grow naturally and do not introduce nested rounded frames or scrollers.


Updated: 2026-11-11, Asia/Bangkok. This owns the visual contract.
[Product](docs/PRODUCT.md) owns meaning; the
[Page standard](app/os/APP_SESSION_STANDARD.md) owns interaction and motion.
Earlier trials are [historical](docs/archive/2026-11-11-doc-cleanup/DESIGN.md).

## Identity

**Whole. Human. Alive.** Circle is a calm place to notice life, choose actions
and reflect. It must not pressure someone through a score of their worth.

Use the exact palette and typefaces in [brand-system.ts](app/brand-system.ts).
Use the [Liquid Marble artwork rules](docs/ARTWORK_STYLE.md) when creating
Circle OS artwork.

| Token | Value | Role |
| --- | --- | --- |
| Bone | #F1EFE8 | Reading and primary wording |
| Ink | #191813 | Foundation and focused depth |
| Orange | #E36B37 | Action, identity and active state |
| Charcoal | #403E35 | Structure and secondary information |

Geist owns every functional app surface. Cormorant Garamond is only for outer
editorial headings. Use simple English. Do not shrink type to force a fit.

Solid Light/Orange/Dark themes remain available in existing compact/chapter
contexts. The six opened tools use the approved dark glass family below.
Glass reflections may derive from brand colors; decoration never implies data,
progress or new evidence. Do not apply generic editorial motion to app controls.

## Account entry

Circle OS sign-in, password reset, password setup and the alias form outside
hosted Imprint onboarding share one Ink and glass frame with the Circle mark and
functional Geist. Preview and production ask for a missing name on the first
onboarding Page.
Account forms use the same 24px phone gutters as the floating feedback bar,
including safe-area insets. Keep the centered 448px account-form maximum on
desktop; other app contexts retain their established shell widths.
Use dark fields with a neutral resting border and Bone text and carets.
Typing and keyboard focus tint the field without adding an outline.
Use brand Ink for the full-width main action. Forgot password
and Back to sign in use plain text without underlines, with visible focus
and 44px tap targets. Error notices sit directly below the form, with an Orange
exclamation mark in a white square beside the text. Email format errors
use this notice on sign-in and reset, with focus on the email field for
correction.

Password setup uses the same unboxed error notice and plain-text Cancel and
sign out action. Between New password and Repeat password, a continuous Ink
glass bar fills Orange in quarters as the new password meets each requirement.
Keep the requirements visible in plain text. The eye is Bone in both states:
open when the text is visible, with an animated slash when it is hidden.
Reduce motion by displaying the fill and slash directly.
Sign-in reuses this animated eye. In password setup either eye shows or hides
both New password and Repeat password together; both start hidden.

## Functional app typography

Approved 2026-12-20 as the default across functional Circle OS app surfaces,
including root pages, opened tools and supporting views. Use Geist and map
text by its purpose. A date-navigation action uses the navigation role; a saved
record's date stamp uses metadata. Icons and artwork retain their control sizes.

| Role | Size / weight | Rule |
| --- | --- | --- |
| Heading | 28px / 700 | 1.2 leading, -0.015em tracking |
| Primary wording and action labels | 18px / 700 | Compact task leading 1.3 |
| Prose | 18px / 400 | 1.5 leading |
| Navigation | 16px / 700 | 1.4 leading, sentence case |
| Supporting wording, time/location, cues | 16px / 400 | Week steps are supporting wording under bold goals |
| Metadata and dates | 12px / 400 | Preserve readability |

Only weights 400/700. Reading, editing and placeholders use matching role
metrics. Matching roles share metrics unless an approved exception applies.
Keep exceptions in the owning surface rule, with their scope, reason and
approval; an existing CSS override alone is not approval for a new exception.

Preserve these established context rules:

- Existing editable Chapter question/declaration contexts keep their approved
  29px Main / 18px Body scale. Preserve historical Chapters and their design
  context; new glass Chapters retain their separately approved rules below.
- Notes collection previews keep 18px/700 titles, 16px/400 excerpts and
  12px/400 dates for their compact cards, as specified in Shared Page anatomy.
- Bottom navigation keeps its approved 12px labels within the shared 60px bar,
  as specified in Navigation and materials.

Adopting the defaults does not restyle those contexts, move additional titles
outside boxes or authorize a broad redesign. Fix demonstrated mismatches in
reviewed slices and verify the affected roles/states under the workflow.

## Shared tool contract - 2026-11-11

Applies to Note, Deep Thoughts, Routine, Protocol, Log and Week, including
History, Trash, Record, phases, details, corrections, confirmations and writing
sync. Routine is the reference. Use the functional app typography roles above.
Update this contract when a shared rule changes; do not prepend another
conflicting feature override.

Text entry remains borderless, including focus, with a visible caret.
Focus navigation remains; the approved no-outline rule below governs appearance.
Today's inline action keeps 18px/700 with 1.3 leading while editing on every
viewport; cues retain their 16px/400 reading metrics. Inline Save and Close
each have at least 44px width and height without overlapping targets.
Tool collection/history headings use this heading role rather than legacy
compact-page leading. Home Quick Add field errors use 16px/400, 1.5 leading
and wrap within the composer; they retain their existing local presentation.

### Spacing and geometry

- The logo bar ends 24px above the first page item. Major page sections use
  24px gaps, including Home's title and Imprint, Today greeting and cards,
  Reflect panels, Explore titles/cards and onboarding's progress/frame.
  Reflect detail uses 24px before Back and before its App Box.
- Use shared four-pixel spacing tokens. Standard padding is 24px, measured
  from the inside frame border to visible wording/glyph/rim edges.
- Header-to-first-Heading/Body, Main-to-Sub and Body-to-Footer are 24px.
  There is no 48px forehead exception in these six tools or supporting views.
- Main begins at that anchor and grows downward; changing line count never
  recentres it. Empty optional regions occupy no space.
- Section/action-to-cue gap is 40px; cue wording-to-arrow gap is 4px.
  Compact/chapter contexts retain their existing App-to-App gap where applicable.
- Reference Routine rhythm: 4px within Habit fields, 8px between rows, 12px
  list-to-creation-action and 40px between Habits and Tasks.
- Cross glyphs begin at the 24px left anchor; Routine copy retains its 20px
  indent. Visible completion rims meet the 24px right anchor. Invisible targets
  may enter gutters but must not overlap adjacent targets.
- Week columns: goal cross/Add goal plus at 24px; goal words/Add goal label
  and task cross/Add step plus at 44px; task words/Add step label at 64px.
  Goal-group gap is 24px, task/add gaps 8px and goal-to-task gap 12px.
- One focused minimum is measured against bottom navigation and safe areas.
  Short pages share it; real content grows downward with natural page scrolling.
  The retired 480px/60dvh writing/history cap does not apply to opened tools.
  Preserve frame width, top edge, radius and material during Page changes.

### Frame and controls

The App Box owns border, background, shadow, clipping, radius and height change.
Pages move inside it without another outer card. Reference frame radius is 36px,
with 12px backdrop blur at saturation 1.2, a 3% Charcoal base and a light
diagonal wash. The 1px Bone rim uses 16% opacity, with faint 1px reflections along
the top and left. Outer shadows use 16% Ink with no Orange shadow. Use this finish for
existing tool and content glass, Explore panels and the bottom navigation.
Individual Notes collection panels use the shared Ink shadow and Bone inner
reflections. The enclosing Notes App Box uses the full glass shadow.
Circle OS primary actions and choices use a solid brand Ink face, Bone label
and neutral depth. Keep the shared 52px minimum, 12px radius and 18px/700 Geist
label, with 55% disabled opacity. Reuse the button engine's press/release and
supported-device haptics for primary actions and onboarding choices. Selected
choices retain Orange text. Remove Orange box/drop shadows throughout Circle OS.
Verify vendor prefixes in compiled production CSS.

Onboarding birthday wheels use equal-width Day, Month and Year columns with
equal center spacing. Center the 216px group with 12px gaps where it fits;
leave room around all four year digits at the selected 18px/700 role. Use
tabular numerals. This layout is specific to birthday; time wheels retain
their existing layout and shared 44px interaction rows.

| Control | Current visual rule |
| --- | --- |
| Primary Ink action | Shared 52px minimum height, 12px radius and 18px/700 label. Full-width Page actions sit between 24px anchors. |
| Completion face | Routine, its onboarding preview, Week, and Protocol use a 28px round face with the shared App Box glass wash, Bone border, blur, and neutral shadow. The 22px Orange liquid rises inside the face. |
| Checkmark | Immediate white Geist ✓, 16px/400, matching Log's save mark |
| Clear | 8px cross, 1.5px strokes, at least 44px target |
| Every interactive control | At least 44px effective target and meaningful accessible name |

Plain Back uses an Orange left arrow in daily-tool headers. Swipe cues keep
their chevrons and destination labels. Week disclosures use the side chevron
turned downward. Standalone Notes and Log plus marks use 16px/700, including
the Today Log shortcut. Keep words on actions such as Add goal and Add step
where the thing being added needs a name.

Liquid rises over the shared 300ms completion response. Protocol word taps do
nothing: only its checkbox toggles. Kept words remain visible and fill Orange
with the same upward liquid clip, curve and 300ms duration, without strikethrough.

Use the shared glass variables under .circle-os in app/os/os-app.css, including
panel/action dimensions and blur. Keep the button engine and shared control
components; Button Studio experiments are not defaults.

### Motion and verification

Circle OS draws no outlines on headings, fields, buttons, links or other
controls, including focus and keyboard focus. Focus still moves through the
existing navigation and onboarding flows.

The [shared interaction table](app/os/APP_SESSION_STANDARD.md#shared-tool-interaction-contract---2026-11-11)
owns timing. Week no longer waits for a checkbox-first sequence or a three-second
goal dwell. Evidence saves immediately; text responds over 300ms. Structural
resize is 600ms; typing is immediate. Header reflection is 240ms inside letters;
glass press/release is 150/400ms.

Reduced motion uses direct endpoints, reduced transparency removes glass/artwork,
and forced colors preserve readable/announced states. Decoration never delays
an action. Existing Page travel stays quick; staged arrival belongs only to a
genuinely new cover.

Follow the workflow's [check selection](docs/DEVELOPMENT_WORKFLOW.md#choosing-checks).
For a local visual change, inspect the affected screen and changed states at a
representative phone width. Add widths where wrapping, overflow or a layout
boundary could change the result. Measure the affected visible edges, role
typography, targets or geometry; check editing, empty and error states when
relevant. Measure intermediate motion and preference fallbacks when affected.

Changes to shared geometry/type tokens, Page layout, frame or gesture engines
require cross-tool checks for their consumers, including the tool-consistency
matrix and Note/Deep Thoughts/Habit/Protocol reference frames when applicable.
Use compiled production CSS for final visual verification; build once when
needed and reuse it while relevant inputs remain unchanged. Token/source
assertions alone do not establish rendered behavior. Use synthetic isolated
data and record evidence once in the [journey record](docs/USER_JOURNEY_TESTING.md).

## Shared Page anatomy

Header, Heading, Main Body, Sub Body and Footer are the shared regions.
Main/Sub carry roughly two-to-one visual weight, not reserved blank space on
Cover or writing pages. Content-heavy Routine/Protocol tracks size to real rows.
The frame stays still and paints one uninterrupted shape while Pages move.

Existing unmarked chapter contexts retain their shared default minimum and existing
tokens unless explicitly adopted into the opened-tool contract. Do not copy the
six-tool dimensions into Reflect, chapters or Admin as an unreviewed redesign.
The [Page standard](app/os/APP_SESSION_STANDARD.md) distinguishes those contexts.

- **Cover:** one hook, optional subtitle, no Header label, never editable;
  Swipe to begin / Swipe to see cue.
- **Chapter:** progress at right only, one question/lesson and one interaction;
  Continue/Confirm action. Short inputs do not manufacture extra height.
  Existing editable short/long question and declaration contexts retain their
  approved 29px main / 18px body scale until separately changed.
- **Notes:** use two columns of compact glass panels within one App Box. The
  newest two align at the top, newest on the left. Each column stacks with
  a 4px gap between panels, and the columns are 4px apart. Panels use 12px
  padding and the shared 12px action radius. Show the title at 18px/700, the
  body excerpt at 16px/400 with 1.5 leading, and the time or date at 12px/400.
  Preview up to two lines for bodies of 120 characters or fewer, four for
  121–400, and six above 400. Clip longer previews with an ellipsis. Today's
  items show the time. Earlier items show a short date such as `Nov 25`.
  Trash sits at the collection's top right, and the centered Orange plus
  sits in its footer. The full-page note has an Orange bin at the top right.
  An empty collection uses the same frame and action layout.
- **Deep Thoughts:** Quote/History, question/answer and Send or Save changes;
  Next question is deliberate.
- **Reading:** distinct authored prose and source evidence; no invented missing
  words or borrowing current observations into an old edition.

## Navigation and materials

Today/Week review corrections retain 24px section insets, 18px bold task wording, right-side shared neutral checkboxes and matching 18px Goals/dated-record disclosures. Narrow Today date rails scroll with 44px minimum targets. Quick saves reuse the primary button engine.

Today follows the current section above and the
[composition specification](docs/TODAY_WEEK_REDESIGN.md). New outside titles
remain a proposal. Preserve the full-tool geometry and shared engines.

Week leads with seven days of Circle tasks/habits. Existing Goals expand below
the overview, retaining their day rail and previous-Sunday access. History and
Day’s record retain existing evidence. This replaces Today’s older carousel
composition; Explore keeps its independent carousels.

The shared app header has an 8px gap between the mark and **CIRCLE OS**.
The logo bar, account/menu button and connected bottom navigation retain glass
blur and a neutral outer shadow, without the white inset edge reflections.
The visible mark and three-dot account icon align to the 24px mobile shell
gutters. Both controls have at least 44px tap targets.

The opened Log timeline uses 8px vertical row padding. Its fixed hour column
keeps activity text aligned when the current hour is Orange and bold. In
Week, date cards fade at the edges where the rail clips them. Times in
Day's Record use Bone.

The bottom navigation spans the tool frame's width and is 60px tall. Today,
Home, Reflect and Explore share one continuous outer glass bar. Preserve the
rounded right edge after Reflect as an internal divider; Explore extends into
the same outer bar. Preserve the existing destination positions. All links
have 22px icons, 12px labels and a 4px gap between
them, with at least 44px tap targets. The group stays available in opened
tools and hides together for the keyboard. Home shows the signed-in Personal
Imprint where enabled. Explore uses the three approved discovery rows above.

The app header mirrors the navigation grid. The Circle mark and wordmark
are centered in a 60px glass pill. An 8px gap separates it from the 60px
account button. The glass uses the same material and accessibility fallbacks
as the navigation. On completed Imprint Home, the live art sits directly on
Ink below the alias heading.

Reuse PageLayout, SwipeSession, useAppBack, RoutineHeaderButton, RoutineSwipeCue
and the button engine. Their legacy names do not restrict reuse to one tool.
Manual pairs remain Note/Deep Thoughts, Routine/Protocol and Log/Week. Deep
Thoughts' Note cue and Week's Log cue begin at the left anchor.

Today, Home, Reflect, Explore and opened tools share the solid Ink shell
background (`#191813`). The Personal Imprint appears in full on Home, at the
right edge of Today, and at the left edge of Reflect. Honor reduced-transparency
and motion preferences.

## Future design boundaries

The [signed-in Personal Imprint](docs/PERSONAL_IMPRINT_HOME.md#signed-in-home-imprint--2026-11-23)
uses the reviewed strand artwork and saved-activity color. A form generated from
onboarding answers and Home stacks/Quick Add are implemented with bounded
verification. Further changes remain proposals in UX Ideas.
[Onboarding](docs/ONBOARDING_SPEC.md) is implemented for verified accounts; public signup and release acceptance remain separate.
Reflect uses two stacked panels with Today’s glass, gutters and type roles.
Athena’s readings occupies the first panel. What matters to me and What I’m
learning share the second, with an Orange divider. Panel height follows the
content. The settled route lets both panels blur the live Imprint backdrop.
See the [Reflect plan](docs/UX_IDEAS.md#reflect-expansion-and-discussion-history) for the
remaining discovery choices.

Opened Athena and Vision use the shared App Box material with the compact
reading minimum and 24px inset. Athena's Reading is the cover heading. An
opened What I’m learning page uses that same compact App Box and a single
backdrop blur owner. Settled Reflect overview and detail routes release the
arrival compositor so their glass can sample the actual backdrop. An
empty reading says Still learning. Vision, Mission Statement and Typical
Tuesday each use their own title as the heading. Set up and Save declaration
use the App Box surface and rim with the neutral button shadow and shared
pressed state.

The developer decides visual language. Installed Taste skills can improve craft
but cannot override Circle identity, this guide or the Page standard.
Admin previews use the production frame/anatomy and bounded parent width;
choice options remain one full-width row each. Preview metadata does not call AI.

Newly created Chapters and Articles use the current glass frame, role typography,
24px anchors and focused minimum with natural downward growth. Chapters persist
`designVersion: glass-v1`; an absent marker retains the existing design, including
saved drafts, published versions and old runs. New blank/template chapters and
new independent copies receive the marker. A new version of an existing chapter
preserves its design. Previews use the same rendering path. Images retain their
natural proportions, with alternative text and optional captions. This adoption
does not restyle historical chapters or alter completion/answer rules.
