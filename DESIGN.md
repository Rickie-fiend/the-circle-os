# Circle Design Guide

## Home Protocol stack — 2026-12-28

The approved Protocol category reuses HomeStack's existing geometry, glass,
18px/700 wording, passive 16px/700 heading and 44px controls. Required terms
carry inline N/N at 16px/400 in 55% Bone, matching Protocol placeholders.
The marker appears on incoming/outgoing cards. Wording remains Bone after
completion. Sealed terms stay visible with disabled controls. See the
[Home contract](docs/PERSONAL_IMPRINT_HOME.md#home-protocol-stack--2026-12-28).

## Timetable day agenda and Routine restoration — 2026-12-27

Approved replacement of the earlier mixed Routine/Timetable layout: Today restores its original inline Add task flow, first-five/Show all list and checked-only Done disclosure. A separate compact Timetable card follows Routine. Timetable contains timed tasks only, in a full-width selected-day agenda; no habits, untimed tasks or empty hour grid. One entry wraps naturally; multiple entries starting in one hour expand together. Start is required, end optional, and actions read Add/Save. The complete Today seven-day selector is shared with Timetable, including selected styling and horizontal scrolling with a hidden scrollbar. Its week range opens a month calendar; selecting a date highlights it in that full week, including month/year boundaries. Timetable/Week titles remain outside the shared glass frame. Task rows sit directly on glass. The Timetable editor uses 24px anchors/major gaps, a centred 216px wheel group and an approved 32px number-row exception; other time wheels retain 44px rows. Neighbouring numbers are 16px/400, selected numbers 18px/700. Repeat adds All as the eighth cell below Wed and beside Sat; last-date editing is removed while saved cutoffs are preserved. The close cross and week arrows use brand Orange. The centred plus and shared CreationPanel/TimePicker/completion lifecycle apply. This supersedes the earlier split Add task/Add habit and combined Earlier & done design. The developer authorized hosted production activation on 2026-12-28, retaining the exact-host account-sync guard. Other hosts keep their existing gates. Verification and limits are in docs/USER_JOURNEY_TESTING.md.

Reviewed 2026-12-20. Approved visual contract; Product owns meaning and the Page
standard owns interaction. Today's four outside section headings are approved;
History/Trash, Reflect overview and opened daily tools use outside titles under
their reviewed scopes. Opened-tool title placement is owned by the shared tool
contract below.
Historical wording is preserved in the
[design snapshot](docs/archive/2026-12-18-doc-cleanup/DESIGN.md).

## Letters through time — 2026-12-21

Letters through time (2026-12-21) follows the shared frame, type, controls and
motion below. Its overview heading sits outside a compact invitation after
Gratitude. Opened writing, confirmation, collection and reading use compact
Reflect Pages with a 344px content floor (346px including frame borders), 24px
anchors and natural downward growth. The composer title is 18px/700 (an approved
local exception to the heading role); received titles stay 28px/700, body 18px/400,
date control 16px/700 and written date 12px/400. Blank optional body content
costs no reader space. The composer has no repeated fixed heading. Date choices
use 44px controls and native custom date entry; primary actions reuse the
52px Ink button. The composer uses the full inner width, with a three-line empty
body and a 44px title target. The footer groups the labelled Open on date,
its disclosed shortcuts/custom entry and Seal letter. The overview invitation
is one plain tappable row. No nested writing scroller or new global geometry is added.
Letter-ready feedback occupies the shared header slot, below errors/progress
in priority. Only this notice allows upward swipe or its labelled 44px dismiss
control; normal feedback behavior is retained.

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

## Global History and Trash — 2026-12-20

History and Trash use compact, naturally growing day App Boxes, not the opened
tools' full-page floor. Use 24px outer gutters, inner padding and major gaps;
shared glass, Bone/Ink/Orange/Charcoal and the functional type roles apply.
The outside title aligns with the day boxes' left edge; the glass icon pill
aligns with their right edge. Back sits above this row. The pill is 52px high
with 4px padding, 44px targets and 20px Find/Trash/History icons.

Type and Sort by sit side by side in a filter box. Find reveals search; Date
reveals an inclusive range with one collapsed date when both ends match.
Controls and top-layer menus use glass; Type uses two columns where labels fit
(one below 368px), Sort uses one. Selected options use Orange text without a
checkmark, retaining accessible selected-state semantics. Date fields may stack
on narrow phones. Day rows have Orange dividers, separate Routine/Log entries
and short excerpts. Do not add repeated dates or routine save feedback.

All these boxes use the shared height animation helper for structural growth,
600ms with cubic-bezier(0.42,0,0.28,1); reduced motion follows the endpoint
directly. Local rules do not change shared tool geometry or Note pin colors.

## Today and Week

Timetable editor/Home cleanup (2026-12-28): the Today preview plus has a centred
44px target and centred artwork. The editor groups start, optional end and
repeat with 8px internal gaps, retaining 24px major sections and the shared
sheet's sole inset. The start summary shows only start time; the end summary
owns end time. Removing end time collapses its disclosure and focuses its
summary. Timetable omits scope and move controls. Home's Now uses the same
HomeStack as Habits and Tasks, inside the same stack container: glass, gutters,
word wrapping, checkbox, position control and browsing are shared. It shows
task words without an extra Now/time line.

Timetable consistency correction (2026-12-27): CreationPanel alone owns the 24px
editor inset. Action fields use 18px/700 and 1.3 leading while reading, editing
and showing placeholders, including under mobile input rules; their existing
Ink field retains its 12px interior padding. Primary actions retain 52px/18px.
Date entry and return-to-today controls have 44px effective targets. Timetable's
week navigation occupies its own stable row, including off-today views. Its
month calendar has seven 44px date targets; on narrow sheets those targets may
enter the side gutters while heading/month arrows keep their 24px anchors.
Editing omits locked type choices. One-time items omit irrelevant scope choices;
Routine repeat scope sits with the editable settings; Timetable uses the
whole-series rule above without that selector. Required time is exposed on entry;
optional end/last dates stay collapsed and summarize chosen values. Move this
occurrence stays a deliberate disclosure in Routine editors, and is omitted
from Timetable editors. Conflict review shows relevant current/
future differences, including cues, identity and moves; earlier plans remain
disclosed. Routine retains its clear/source-detail controls. Shared frame, type,
colour, gesture and motion tokens are unchanged.

Timetable local review, revised 2026-12-27: Today Routine and Timetable have
separate shared-glass cards. Routine retains its original quick task capture.
The Timetable preview shows three chronological timed tasks with inline More;
completed entries retain their scheduled position. Full Timetable uses a day
agenda with content-sized entries directly on glass and same-hour expansion. Times are
16px/400 above 18px/700 wrapping actions. Start time is visible on entry;
optional end/repeat/last-date settings disclose on demand. Home Now remains
below Imprint. Existing default/hosted composition stays unchanged while gated off.

Approved centered capture actions, 2026-12-19: each Today section's existing
Add task, New note or Add activity action displays only +, centered horizontally
at the bottom of its App Box. Preserve its accessible name, existing color,
44px minimum target and availability. Tapping + opens inline entry in that box.

Today sections use shared glass, 24px padding and natural content growth. Tasks
& habits, Protocol, Note and Log have 28px/700 headings outside their boxes, aligned to
the box's outer left edge at the 24px shell gutter on phones. Keep 24px from
each heading row to its box and between section groups. The headings still
open their tools with at least 44px targets. Content titles and questions stay
inside; opened tools use the shared outside-title contract. Reflect overview uses the approved outside titles below. Today's shortcut
uses the account menu's circular-dot ellipsis glyph and type metrics, keeping
its Orange color, 60px target and six tool destinations plus global History.
Note preview titles use 28px/700
with 18px/400 body, in Bone. Visible checkbox/pin edges meet 24px anchors while
preserving 44px targets. The circular ellipsis has seven 16px/700 Bone destinations
in contiguous 44px rows with 8px outer vertical padding. The date range is
16px/700 with inline Return to today outside the current week.

Week has shared Back/ellipsis and date-navigation rows, 24px visible anchors,
44px task rows, three-row previews and a full-width bottom Add task action.
Its top-layer glass menu is 180px wide, with 16px side/8px vertical padding and
16px/700 labels. This week and all visibility filters are Bone; History is now
reached through Today's shortcut menu.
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

### Today Protocol and title cues — 2026-12-20

Each tappable Today section title has a still 16px Bone chevron 8px after the
label within the existing target. The glyph is hidden from accessible names.
Home stack headings stay passive; their position control stays at full opacity
during guarded travel, avoiding a disabled-state flash.

Protocol sits after Tasks & habits and before Note. Its compact glass box has
24px padding and natural height. After review, phase name stays 28px/700;
group titles use 18px/700, and Today preview terms use the 18px/400 prose role
with 1.5 leading as an explicit local hierarchy exception to bold task wording.
Use 40px from phase name to first group, 24px from group title to first row,
no extra gap between the separate 44px rows, 40px between groups and 24px before
the footer. Full-tool term typography is unchanged. Terms keep
44px targets and 24px visible right anchors; omit empty groups. The footer
shows Day N of M and Day sealed when applicable, at 12px/400.

Only the current, unsealed active day allows check/Undo. Reuse Protocol's
passive words, existing save action and full-tool editing/sealing. Checked
wording stays Bone everywhere in Protocol; completion changes the checkbox only.
The selected date projects applicable saved phases and term versions. A missing
phase shows “No Protocol for this day.” with a centered + (accessible name Start
a phase), Continue setup or Open Protocol as appropriate. The + reuses the other
Today boxes' 44px centered bottom target and opens today's draft setup without
beginning a run or backdating it. Failed saves retain the prior check state and
offer retry through the checkbox. Unknown earlier wording remains labelled.
Manually ended phases leave today's preview empty with +; earlier dates and
History retain them as read-only records. A completed sealed final day keeps
its existing read-only presentation.

## Home stack refinement — 2026-12-20

Home retains its existing categories and Imprint placement. Stack text/checkbox
edges use 24px inner anchors, a 64px short-card floor and naturally wrapping
18px/700 action wording. Retain 26px bar corners, 7px lower-rim spacing and
shared glass; the third rim is quiet at 18% opacity. Heading/position share a
44px row with an 8px gap before the bar. The Bone 16px/700 position control
has at least a 44px target and disappears with only one item.

Use 320ms overlapping fades and 8px vertical travel, reversing for backwards
browsing. No scale collapse, blank midpoint or animated rim clipping. Hold the
frame during travel, then reuse animateFrameHeight for a 320ms content-height
settle. One transition at a time, direct endpoints under reduced motion. The
outgoing card retains its inert checkbox image; active completion targets stay
disabled during travel. This is scoped to Home stacks, not shared tool frames.

## Quick capture

Approved Slice 1 adds shared visual-viewport handling to Notes and Today
Habit/Task preview writing. Deliberate entry positions the active field in the
visible space above the keyboard. Long text follows its caret only when it
leaves that space. Document scrolling and natural App Box growth remain the
layout owners. CreationPanel retains its modal viewport fitting.
Feelings, Today and Timetable share day-cell styling in day-cells.css. Cell
width follows Today's outer content width, with a 44px floor. Feelings scrolls
inside its narrower panel with a hidden scrollbar.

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
forced colors. All errors, including field validation, use this top bar; focus
the relevant input when useful, without a second inline error. Empty
collections and histories keep their existing presentation. Notices without an
action expire after four seconds. An actionable notice stays until resolved;
active progress stays while its operation is active. Actionable errors stay
until resolved. The app-wide error-placement audit is deferred; Protocol applies
this rule in its approved scope now.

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
| Subheading | 22px / 700 | 1.2 leading, -0.015em tracking; adopted for Protocol setup/editing term groups |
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

Manual Protocol setup and active editing use a content-sized glass frame that
grows downward, with no focused full-page floor or reserved space before the
action. Running Protocol retains its focused minimum. This is a scoped exception.
The sole
24px inset remains owned by PageLayout. The first content line is the optional
editable phase title, using only “Monk Mode” as its placeholder, with no visible
field label. Both title and placeholder use the heading role. Non-negotiable
writing follows the duration row, which sits immediately below the phase name.
Both term groups stay visible, without disclosures. Their subheadings are 22px/700,
terms 18px/700, with 24px heading-to-first-term gaps and 8px between rows.
Major sections and the content-to-action gap are 24px. Duration
uses one non-wrapping horizontal row, hidden scrollbar, 12px rounded selection
cells and at least 44px targets. The selection matches Today's Ink/Orange-rim
date treatment. Scrolling that row must not turn the paired Page. One Start
accepts the entire agreement; Back retains setup. Fixed-template previews and
running phases retain their existing presentation and behavior.

Approved Slice 4 exception for the full Routine overview: Habits and Tasks each
have a content-sized shared-glass App Box, with 28px/700 outside headings and
24px title gaps. Each group owns its sole 24px inset. Their common Page/session
is transparent and carries no full-page minimum or enclosing glass face.
One Back precedes the groups, one creation plus follows them, and the existing
footer opens Protocol. Running Protocol and the other opened-tool contexts retain
their focused geometry. Resting rows have 18px/700 actions, 16px/400 cues and
the shared 44px completion target. Tapping wording opens the existing modal
CreationPanel lifecycle. Optional details stay collapsed. Clear and Schedule
controls move into that editor. Source links remain accessible.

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

Opened Notes, Deep Thoughts, Routine, Protocol, Log/Timetable and Week use the
shared ToolHeading outside the frame. Bone Geist 28px/700 with 1.2 leading and
-.015em tracking aligns with the frame's outer left edge, 24px above it. The
outer wrapper owns this gap. PageLayout owns its 24px inner anchor. Existing
named writing-support pages and Previous goals use the same outside slot.
Authored note/day/phase titles and questions stay inside. Navigation actions
keep their shared controls. The shell measures the frame's actual document
position for the focused height budget, including outside title space.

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
  The approved two-box Routine overview above is content-sized instead.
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
their existing layout and shared 44px interaction rows. Timetable's approved
2026-12-27 compact wheel is the scoped exception: 32px number rows in a 96px
scroll viewport, centred within 216px. Every other control keeps its 44px target.

| Control | Current visual rule |
| --- | --- |
| Primary Ink action | Shared 52px minimum height, 12px radius and 18px/700 label. Full-width Page actions sit between 24px anchors. |
| Completion face | Home, Today, Routine, Week and Protocol share a 24px square with 7px corners, Ink face, 55% Bone rim and faint neutral inner reflection. No Orange background fill. Supporting previews inherit the shared face. Native Admin inputs retain their existing appearance. |
| Checkmark | Orange 16px SVG check draws over 300ms and reverses for Undo. Log's separate save mark is unchanged. |
| Clear | 8px cross, 1.5px strokes, at least 44px target |
| Every interactive control | At least 44px effective target and meaningful accessible name |

Plain Back uses an Orange left arrow in daily-tool headers. Swipe cues keep
their chevrons and destination labels. Week disclosures use the side chevron
turned downward. Standalone Notes and Log plus marks use 16px/700, including
the Today Log shortcut. Keep words on actions such as Add goal and Add step
where the thing being added needs a name.

The check draws over the shared 300ms completion response. Preserve the .86
press scale and 150ms press/400ms release feel. Press shading belongs to the
24px face, never the larger invisible touch target; keep their layers aligned.
Reduced motion shows the endpoint directly. Protocol word taps do
nothing: only its checkbox toggles. Checked and unchecked wording remain Bone,
visible and without strikethrough. The developer's December 20 clarification
supersedes the older Orange word-fill rule; do not animate term text on completion.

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
- **Notes:** use one full-width column of glass previews within one App Box,
  newest first, with a 4px gap between cards. Panels use 12px padding with
  44px trailing clearance for the pin target, owned by the card rule, and the
  shared 12px action radius. Show the title at 18px/700, the
  body excerpt at 16px/400 with 1.5 leading, and the time or date at 12px/400.
  Preview up to two lines for bodies of 120 characters or fewer, four for
  121–400, and six above 400. Clip longer previews with an ellipsis. Today's
  items show the time. Earlier items show a short date such as `Nov 25`.
  The centered Orange plus sits in the collection footer. Trash is reached
  through global History. The full-page note has an Orange bin at the top right.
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
Reflect shows Athena readings, the Feelings journal/check-in App Box, then
device-only Gratitude recording, using existing glass and type roles. All three use 28px/700
headings outside the glass, aligned with the boxes' outer left edges at the
24px shell gutter. Keep 24px from each title to its box and between groups.
The Athena preview remains tappable and labelled by its outside heading; no
duplicate section heading remains inside the boxes. Opened readers keep their own
existing Page headings. The old personal panel and declaration/discovery views
are removed. No readable declaration archive is required; stored records remain
untouched. Athena retains its compact App Box, 24px inset, downward growth,
blur ownership and existing reading/empty states. Further work remains in the
[Reflect plan](docs/UX_IDEAS.md#agreed-reflect-direction--2026-12-19).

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


## Feelings day journal — 2026-12-26

The approved compact journal replaces the weekly chart. Keep the outside
28px/700 heading, 24px frame padding/anchor, 344px compact floor and shared
600ms frame growth. Reuse Today's 16px/700 date row, arrows and current-week
icon. Seven weekday/date controls select a day; each is at least 44px wide.
On narrow phones the strip scrolls horizontally and keeps selection visible,
without turning the Page. Date cells match Today: 12px corners, Bone text,
Ink selected fill with an Orange inset outline, short weekday names and 18px
bold dates. The Orange dot marks today rather than recorded-day presence;
record presence remains available to assistive technology. There is no repeated
selected-date heading.

Each moment has an 18px score, 12px original-time metadata and optional 18px/400
note at 1.5 leading. Preserve distinct equal scores and original text. Separate
entries with a quiet line and 16px gaps, without nested cards. Empty days show
No check-ins; unknown attribution stays explicitly unknown. Check in follows
content with the usual 24px gap. Long notes grow naturally, without a vertical
inner scroller. Future weeks/days are disabled. Month/Day views stay deferred.

The check-in keeps Quiet orbit and its optional note, with the shared 28px/700
heading and 24px Header-to-Heading, Heading-to-Body, Main-to-Sub and Body-to-Footer
gaps. The local compact-heading/major-gap exceptions were withdrawn after review.
The 224px maximum dial control remains. Header Back retains
its 24px anchor. Add a note remains near Save. Opening it shows an unlabelled
writing surface, with an accessible Note — optional name. Reveal and focus
happen synchronously within the initiating tap so mobile keyboard opening is
eligible; reloading a recovered draft does not automatically focus it.
Shared tokens and onboarding's
dial dimensions are unchanged. Final measured evidence belongs in Journey Testing.


## Quiet orbit dial trial — 2026-12-21

Developer chose a continuous Bone circle with an Orange position bead and
approved a gently faster breathing ring. Reflect check-in and the development
study use this appearance. Onboarding keeps its existing braid.
The 3px ring breathes over 5.5 seconds, ease-in-out. Strength increases smoothly
with position: opacity .78–.90 at 0 and .90–1.00 at 10. A soft Bone glow grows
from 4px blur/.35 alpha to 8px/.70, with a crisp continuous core. This approved
glow is scoped to the trial ring. The Orange bead grows
from 10 to 16 SVG units in diameter across that range. Unanswered uses a neutral
.78–.90 breath and low-end glow with no bead. Size and strength follow the floating drag/settle
position, not abrupt whole-number steps. Reduced motion retains the static
midpoint brightness for the selected value. Neither ring
geometry nor selected bead position moves at rest. Breathing pauses during
dragging, settling, inactive state and hidden documents. A centred 48px number
retains the existing dial size; unanswered shows a dash with no bead.
The bead follows touch directly and settles to the nearest whole value over
600ms with quartic ease-out: speed decreases continuously to zero without
overshoot. The full visible ring preserves the existing bounded 0–10 scale;
dragging across the bottom does not wrap 10 to 0. Reduced motion uses a still
ring and direct selection; forced colors keeps a visible ring and bead.
The developer accepted this dial and approved integrating the device-only
check-in flow. Onboarding keeps its existing appearance.


## Gratitude wave study — 2026-12-21

The approved tap-and-wave surface sits in Reflect below Feelings and in the
development study. A reusable GratitudeSurface uses the actual compact
SwipeSession/PageLayout glass with an outside 28px/700 title and 24px gap/gutter.
The reminder is **Tap when you're grateful.**, in still 18px/400 Bone.
The main touch target fills the Page body. One soft Bone crest with a broad
diffuse trail and restrained Orange warmth begins at the actual tap point,
clipped by the App Box radius. The accepted slower trial travels continuously
over 4.5 seconds with cubic-bezier(.22,.6,.36,1), reducing speed from early in
the motion and never holding at a mid-animation kink. Fade overlaps the final
second. The full 4.5 seconds are also the pause; extra taps do not restart it. Keyboard activation
uses the box centre. Reduced motion uses a stationary 44px acknowledgement for
the same pause. Focus remains visible; dragging/cancelling must not trigger
a wave. There is no idle animation. The wave now follows
local acceptance. Retry preserves the original moment and acknowledges success
with a centred wave. Reload recovery never replays animation.

Reflect audit correction, 2026-12-21: Feelings check-in Back sits in the Page
header with the Orange arrow, 24px content anchor and 44px target. Check in uses
16px/700 navigation; Athena preview dates use 12px metadata. Main/Sub spacing is
24px. Optional note writing is borderless, 18px/400 with 1.5 leading.
Athena detail uses the same 24px outer gutter as the overview. Reflect header
spacing uses one 24px gap, without the shared header's additional bottom padding.

## Gratitude time views — 2026-12-21

Optional notes (2026-12-26): accepted taps replace the central reminder with
Add a note for five seconds, using the same touch area and typography without
adding height. Your moments stays separate. Writing opens only on deliberate activation, focuses within
that tap and uses the shared compact glass frame, 24px anchors/gaps, 18px/400
borderless naturally growing prose, header Back and footer Save. Saved notes
appear between the scale controls and artwork in every time view, with 24px
before the drawing. Month selection shows saved notes for that day; Week/Day
show the selected minute's records. Notes carry no repeated timestamp and
same-minute records remain separate entries. Without a selection, no note area is reserved.
Existing drawings and their unselected floors remain unchanged.
During tap-and-slide the drawing's highlight stays live; note-region changes
settle only on pointer release so content does not shift beneath the gesture.

Your moments turns the same App Box to read-only history, initially Week. Month,
Week and Day have the same 308px drawing floor, 48px period-row minimum and
reserved selection line, with natural growth for larger text. The date row reuses
Today's typography/icons; arrow edges have 24px inner anchors. One footer returns
to Gratitude. All three share one height; the entry retains its compact context
and grows to accommodate its new history cue.

Month uses the final approved flowing river from the interactive study: one
continuous smooth route, two fine companion lines each side, stable subtle
differences and 65/25/10% Bone opacity. No broad fanning, sharp tips, flat joins
or rerandomization on selection. Equal Orange marks indicate recorded days.
The selected date is Bone with only its chevron Orange and opens Day. Week uses
seven 44px lanes and single-letter day controls; selecting a dot shows only its
time above it. A day control opens that circle. Day has one Bone circle and
selected time in its centre, with no hour labels or hands.

Tap near a dot to select it; slide horizontally through dates or times, one
step per 12px. Month and Day use the whole drawing as a selection control;
Week gives each day a 44px lane. Arrow keys and Home/End also select. Vertical
scrolling and cancelled gestures restore the prior selection. No chooser opens.
Week/Day moments with the same displayed minute share one visual dot; every
stored record remains intact. The Month date below the drawing opens Day.
Empty periods show quiet No moments; no counts or streaks are added. The drawing
and shared frame geometry are unchanged. This supersedes the compact chooser.
