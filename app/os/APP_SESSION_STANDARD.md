# Circle OS App Box and Page Standard

## Home Protocol stack — 2026-12-28

The approved Home category reuses HomeStack between Tasks & Week steps and
Goals. Its saved phase-name heading falls back to Monk Mode. Required and
optional dated terms share one stack; required terms come first with faded
N/N. Check/Undo stays on the chosen card and uses existing Protocol saves,
revalidating latest state/day. Pending/sealed checks are disabled; missing
terms hide the category. Top Feedback owns failures/retry. Editing/sealing
remain in the full tool. Shared browsing, targets and motion are unchanged.

## Timetable day agenda and Routine restoration — 2026-12-27

Routine time-window correction (2026-12-28): preview and opened Routine consume
one read-only timed-task filter. The shared minute/focus/visibility clock updates
rows at start/end without navigation or reload. Start is inclusive, end exclusive;
optional-end and overnight rules reuse timetableWindow. Overnight completion
targets the original scheduled day, including after 06:00. Past terms stay
read-only. Timetable/History use their unfiltered projections. Existing layout,
typography, editor lifecycle and untimed/habit behavior remain the owners.

Approved follow-up (2026-12-28): Timetable's Today plus is centred. The shared
editor omits scope/move controls for timed tasks, groups start/end/repeat with
8px internal gaps, shows end time only in its own summary, and collapses/focuses
that summary when end time is removed. Existing 24px major spacing, sheet
inset, focus/dismissal and compact wheel rules remain. Home Now reuses HomeStack
inside the existing stack container, including item browsing and completion,
and omits the extra Now/time line. Repeating Timetable edits apply from today
through future dates even when opened on a future date; earlier terms remain.

Approved replacement of the earlier mixed Routine/Timetable layout: Today restores its original inline Add task flow, first-five/Show all list and checked-only Done disclosure. A separate compact Timetable card follows Routine. Timetable contains timed tasks only, in a full-width selected-day agenda; no habits, untimed tasks or empty hour grid. One entry wraps naturally; multiple entries starting in one hour expand together. Start is required, end optional, and actions read Add/Save. The complete Today seven-day selector is shared with Timetable, including selected styling and horizontal scrolling with a hidden scrollbar. Its week range opens a month calendar; selecting a date highlights it in that full week, including month/year boundaries. Timetable/Week titles remain outside the shared glass frame. Task rows sit directly on glass. The Timetable editor uses 24px anchors/major gaps, a centred 216px wheel group and an approved 32px number-row exception; other time wheels retain 44px rows. Neighbouring numbers are 16px/400, selected numbers 18px/700. Repeat adds All as the eighth cell below Wed and beside Sat; last-date editing is removed while saved cutoffs are preserved. The close cross and week arrows use brand Orange. The centred plus and shared CreationPanel/TimePicker/completion lifecycle apply. This supersedes the earlier split Add task/Add habit and combined Earlier & done design. The developer authorized hosted production activation on 2026-12-28, retaining the exact-host account-sync guard. Other hosts keep their existing gates. Verification and limits are in docs/USER_JOURNEY_TESTING.md.

Reviewed 2026-12-19. This owns structure, gestures, navigation and motion.
Design owns visual values; Product owns meaning. Historical updates are
[preserved](../../docs/archive/2026-12-18-doc-cleanup/APP_SESSION_STANDARD.md).
Functional app text uses Design's approved
[app-wide role defaults and context exceptions](../../DESIGN.md#functional-app-typography).
This does not merge opened-tool and compact/Chapter geometry or move titles.

## Today and Week interaction

Today Protocol addition, 2026-12-20: the selected date reads its applicable
phase and term versions without writing evidence. Only the current unsealed
active day allows checkbox actions, using the shared Protocol save path and
row renderer. All other date/seal states are read only; words remain passive.
Editing and sealing stay in the full tool. Missing phases have a short empty
state with explicit draft setup/tool access, never an automatic or backdated
start. Today's section titles use a still Bone chevron within the existing
target. Home titles stay passive; the position control no longer fades during
guarded travel.

Approved entry focus, 2026-12-19: Today capture opens with Task, Note Body or
Activity focused immediately inside its existing Today box. Add/Enter accepts
one task/activity locally and leaves entry ready for another. Close/Escape keep
unfinished drafts. Note autosaves after a pause, keeps newer typing during saves,
and Done waits for the latest accepted text before closing. Routine creation
focuses its action field in the shared modal before paint.
An outside tap invokes the same Task/Activity Close or Note Done path. Internal
controls remain inside entry; pointer travel/cancellation and composition do
not trigger outside dismissal. The tapped control acts before closing is requested.
Browsing tools does not request text focus. Empty input, draft retention, exact
local acceptance and failed-save retry retain their existing contracts.

The [current composition](../../docs/TODAY_WEEK_REDESIGN.md) supersedes old Today
overview pairs. Opened tools retain their shared geometry and pairs. Today's
Tasks & habits, Note and Log headings sit outside their boxes and open the same
tools; returning restores their focus and selected-day scroll. Content titles,
questions stay inside. Opened tools use the outside-title rule below. Future days hide the whole Log
group, including its heading. The shortcut uses the account menu's circular-dot
ellipsis glyph and lists the existing six destinations. Eligible current/future wording
edits inline. Save awaits local acknowledgement; Close/Escape retain proposals
and return focus. Past/completed words are read only except current-day Undo.
Log shows current hour plus up to three earlier records, latest four records on
past days and no future Log. Completion responds before rows move to Done.

Week day labels open Today; +N more expands previews. Add task and eligible
wording use CreationPanel. Add/Enter saves and leaves entry ready; Save changes
accepts wording/day together. Close/Escape retain drafts. Native date selection
has an editable fallback. Menu dismissal and return focus use shared engines.

Today capture grows naturally inline without a modal or nested writing scroller.
Empty untouched composers create no record. Clearing a saved Note creates an
empty revision. Drafts remain device-local and failed saves keep words for retry.
Log retains its chosen slot across rollover; occupied slots append moments.
Week/Routine creation retain their existing shared modal fitting and motion.

## Template controls update — 2026-11-14

Latest approved correction: Hour and Minute wrap, but AM/PM contains just one AM and one PM and stops at either end. Template covers reuse PageLayout and RoutineSwipeCue labelled Begin ›; keyboard, tap and swipe enter the same preview engine. The cover follows Design's 28/700 heading, 18/400 body and 24px anchors/gaps. Other chapter covers are unchanged.

The approved follow-up uses three immediately visible, independently scrollable Hour, Minute and AM/PM columns, replacing the single full-time wheel. Its 6:00 AM hint is unsaved until a tap, scroll or keyboard selection; opening the Page does not enable required Continue. Hour and Minute wrap independently; AM/PM stops at either end without changing the other columns. Template written/numeric answers have a fading Bone underline within the 24px anchors and retain natural growth. Legacy unmarked chapters retain native time controls. Template result previews retain the ongoing checkbox but omit the generated daily schedule sentence.

## Routine/Week entry and template controls — 2026-11-13

Routine is an independent tool surface, not the completion state of Habit Building. Week no longer requires Week Setup. Legacy automatic Habit setup delivery and raw Week-setup pins no longer interrupt tool entry. Published definitions, unfinished runs, explicit chapter access and history remain intact. No completion record is synthesized; the transient Routine presentation run is never saved as personal Chapter evidence. Protocol's Day One gate remains unchanged.

New glass time questions use the Circle picker; its displayed 6:00 AM hint is unsaved until explicit selection. Native controls remain for unmarked legacy chapters. Template result previews use the actual PageLayout/Routine anatomy and read-only completion faces. Back navigates within the preview; Record is presentation only. All normal tool gesture/geometry rules still apply.


## Admin template previews — 2026-11-13

Routine adoption follow-up — 2026-11-14: the final signed-in result has one
explicit Add to Routine action; Admin shows it disabled. Keep the ongoing choice
and temporary answers on failure. An already-active group offers Open Routine
from its cover. Otherwise save the confirmed 21-day/ongoing group and source
snapshot through the existing scoped store before opening /os#routine. Source
marks disclose saved details without entering an editor or saving evidence.

Explicit Protocol Start exception approved 2026-11-14: Preview opens the temporary running appearance; Start in the signed-in published reader creates a personal phase and opens Protocol only after local save acknowledgement. Admin Start is disabled. Duplicate retries reuse the pending operation, existing phases/drafts offer Open Protocol, Day One gate stays intact, and failure retains the preview for retry. All other preview interaction remains temporary.

Approved Protocol result correction (2026-11-14): setup and running appearance use ProtocolPage with temporary state. Setup Back returns to questions; Preview N days opens the running appearance; running Back returns to setup and retains duration. Fixed terms are read-only, completion disabled, and live history/edit/end/seal actions unavailable. No phase, day evidence or Chapter run is saved.

Template setup reuses ChapterPlayer/SwipeSession and PageLayout. Cover and terminal preview are generated; authored information/result previews can occur between questions. Information Pages retain swipe/arrow navigation; question inputs keep deliberate Continue. A final preview can resolve fixed values, linked answers and authored rules without saving a Chapter run, personal answers, habits, tasks or a phase. Optional numeric answers remain empty when skipped. Explicit numeric and image-placement fields are optional and preserved by Markdown/compiler/schema; existing Pages remain unchanged.


## Routine scheduling controls — 2026-11-13

Standalone habit/task rows have a collapsed Schedule disclosure. It offers Once, Daily for a period, and Daily until stopped; a finite period accepts a positive whole number of days and shows its inclusive end date. Controls retain 44px targets and the existing completion column. One-time items remain pending; daily task ticks leave tomorrow available. Clear archives the definition and keeps dated history. Week-linked steps retain their current day controls. Shared geometry/motion tokens remain unchanged.


Updated: 2026-11-11, Asia/Bangkok. This owns Page structure, gestures, navigation,
motion and immutable session behavior. [Design](../../DESIGN.md) owns visual
values; [Product](../../docs/PRODUCT.md) owns meaning. The earlier trials and
their measurements are [historical](../../docs/archive/2026-11-11-doc-cleanup/APP_SESSION_STANDARD.md).

## Shared tool interaction contract - 2026-11-11

Applies to the six opened tools and every supporting History, Trash, Record,
phase, detail, correction, confirmation and writing-sync view.

| Interaction | Shared rule |
| --- | --- |
| Header reflection | RoutineHeaderButton; immediate 240ms light inside letters; no action wait |
| Structural growth/shrink | SwipeSession; 600ms, cubic-bezier(0.42, 0, 0.28, 1); typing follows directly |
| Supporting-view side change | useAppBack; 260ms leave, 600ms measured resize, 1000ms complete handoff, shared 500ms arrival |
| Ordinary Page swipe | Existing shared gesture/settle engine; no feature timer or repeated new-content reveal |
| Task/Week goal completion | Save directly; text and checkbox respond together, release row after 300ms |
| Habit result | Existing 300ms entrance/exit, 600ms settling; no overlapping wording |
| Glass press/release | Shared 150ms/400ms |
| Primary actions and onboarding choices | Solid brand Ink; shared button engine and supported-device haptics; 52px minimum, 12px radius and 18px/700 Geist. Single-choice onboarding saves then advances without Continue; custom text and multiple selections retain deliberate Continue. |
| Creation/clear | Existing 500ms reveal after 100ms lead / 300ms clear |
| Preferences | Reduced motion: direct endpoints; reduced transparency: no glass/artwork; forced colors: readable and announced state |

Note pins share one accepted-write animation across Today previews, collection
cards and opened saved Notes: 150ms push/lift followed by 400ms settling.
The shared 150ms press/400ms release response moves only the inner pin artwork.
Pin persistence remains immediate and device/account scoped. Failed writes
retain the prior state and show the existing error without a success animation.
Mount, reload and changes from another pin do not replay motion. Reduced motion
uses direct endpoints; the 44px target and App Box geometry stay fixed.
Pin colors retain their existing contexts. The developer declined an Orange
pin change on 2026-12-20; opened-header Bone is an accepted exception in Design.

All six tools and supporting views use Design's 24px anchors, shared full-page
floor and natural growth. No checkbox-first or three-second goal delay remains.
Home, Today, Routine, Week and Protocol use the shared 24px Ink square with
7px corners, Bone rim and drawn Orange SVG check. Supporting previews inherit
the face. Interactive faces retain the press/release feel and 44px targets;
the check draws/reverses over 300ms with no background fill. Press shading
belongs to the visible face rather than the larger target. Reduced motion
settles directly. Native Admin inputs and Log's save mark retain their appearance.
The onboarding face stays unchecked and read-only.
Protocol uses a separate checkbox; passive words stay Bone before/after checking,
without a color animation or strikethrough. Only the Orange check indicates
completion. This December 20 clarification supersedes the old word-fill rule.
Word taps perform no action.
Do not flatten Protocol editing, next-day agreement or authored day-seal behavior
into ordinary task completion.

Reuse existing Page, header, gesture, button and App-back engines. Retire
unreachable branches/unused selectors when an approved change supersedes them.
Keep meaningful behavioral tests and follow the workflow's
[check selection](../../docs/DEVELOPMENT_WORKFLOW.md#choosing-checks).
Local changes need focused checks of the affected views and states. Shared
geometry/type, Page, frame or gesture changes require cross-tool checks for
their consumers, including the tool-consistency matrix where applicable.
Use compiled CSS for final visual checks; measure intermediate motion when
motion is affected. One focused journey can supply both test and verification
evidence. Do not repeat unrelated geometry, motion or persistence checks.

## Terms and Page anatomy

- **App Box:** stable frame owning background, border, radius, clipping, shadow,
  minimum size and height transition.
- **Page:** a visual sheet within that frame, never a second outer card.
- **Session:** selected Page, position/progress and permitted navigation.
- **Cover:** non-editable opening hook with optional supporting words and cue.
- **Journey:** questions/teaching/setup with saved draft answers and a deliberate end.
- **Library:** existing readable Pages with retained selection.
- **Line:** content that gives and collects no answer; no Chapter/run lifecycle.
- **Edition:** a dated immutable authored Athena reading.

Every Page reuses Header, Heading, Main Body, Sub Body and Footer.
Opened daily tools place their tool name above the stable frame using
ToolHeading, with a 24px gap and shared 28px/700 role. Named writing-support
pages and Previous goals occupy that outside slot. Content titles/questions
stay inside. Paired tools update the title from their committed Page state.
The measured frame position supplies the focused minimum's viewport budget.
The outer logo bar sits 24px before the first page item. Major page sections
use 24px spacing. Opened tool frames keep their internal 24px content anchor
and grow downward from it.
Cover Header is empty; Chapter Header has right-side progress only. Main/Sub
carry roughly two-to-one visual weight, not compulsory empty tracks. An absent
Sub Body costs no space. Content begins at the shared forehead anchor and grows
downward as lines are added; it never recentres according to text length.

An App Label that is a button resets native button additions without restating
role typography. Header wording aligns to the header line, not the centre of
its invisible 44px target. Shared label line-height and gap tokens own alignment.
Do not add a second heading spacer or feature-specific minimum.

## App Box size

There are two existing contexts, not competing global height rules:

- The six **opened full-page tools** share the focused viewport/safe-area-aware
  minimum, natural downward growth and Design's 24px content anchor. Their
  supporting views do not reinstate compact 480px/60dvh inner scrolling.
  The approved two-box Routine overview below is the content-sized exception;
  its transparent travel container has no rounded clipping or glass rim.
- **Other compact/chapter/reading contexts** retain the existing shared default
  minimum and context tokens. Empty and short Pages rest equally within that
  context. Real content may grow downward; optional empty space does not.

The full-page adoption does not globally restyle Reflect, chapter players,
legacy surfaces or previews. Measure deliberate replacements and unchanged
contexts separately. A fixed-height reading/chart session may keep its existing
scroll owner; do not turn a fluid tool into a nested scroll panel.

The outer frame stays in place during swipes and resize. Only its content moves.
A swipe settles before state changes; hold old height through travel, then use
the shared measured resize. Never expose a gap, flash or duplicate rounded face.

## Interaction

- A tap never becomes a swipe; swiping never focuses a text field.
- Every swipe has a button or keyboard path.
- Keep the active Page in the navigation map as access/progress changes; never
  silently fall back by array position.
- Required first-use covers have a hard right boundary. An optional Check-in
  cover may swipe right to its idle app as Later.
- Incoming content is promoted in place; its entrance does not replay at commit.
- Root navigation stays tappable while the route changes. The current page
  and its backdrop enter together. Keep opacity fades off ancestors of live
  glass so the blur works on its first visible frame.
- Side changes use useAppBack; features supply content, not competing timers/classes.
- Existing Page travel remains quick. Only a genuinely new cover stages arrival.
  Its surface precedes words and travel stays locked until that reveal finishes.
- Refresh arrives Body, Header, Footer. Background never blinks/remounts.
  Labels have no separate late arrival. Saving does not empty/replay the box.
- The existing lifted-key recipe remains for contexts that use it; opened-tool
  glass/completion controls use the shared current contract above. Button Studio
  variants never silently replace product defaults.

AppPagePlacement declares balanced, identity-stack or content-flow. Reuse the
shared placement rather than borrowing another feature's selector.

## Journeys and completion

An open Journey keeps answers editable by backward travel until confirmation.
Right-swipe-back remains the developer's chosen behavior. Progress is shown
only when there is more than one Page to count.

Every Result/Confirm has the same protected ending: forward travel is closed
for 1.2 seconds, backward travel stays open, then Swipe when ready appears.
One deliberate forward swipe reaches Idle or returns the App. It never dismisses
itself. Reduced motion removes decorative arrival, not the accidental-swipe guard.

Published dwell/swipe declarations still validate immutable anatomy/destination;
they do not create different terminal gestures. Unknown/conflicting endings fail
the build; session names never select an ending.

Replacement onboarding is the approved exception to the protected ending.
Saving feeling is the final deliberate action. The finished Imprint reveal
then opens signed-in Home automatically. Follow the
[onboarding specification](../../docs/ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot).

Published id@version content is immutable. New wording requires a new version;
unfinished old runs and completed answer readers retain their original definition.
Current Day One is to be replaced through the planned onboarding, not edited in place.

## Navigation and entry

Home stacks retain one item at a time. The position control, vertical swipe,
wheel and up/down keys browse; both ends wrap. Guard overlapping gestures and
disable completion during the 320ms travel; checkbox touches never browse.
The frame holds during travel and uses the shared height helper afterwards.
Checking stays on the item with Undo available. Reduced motion settles directly.
See [Home](../../docs/PERSONAL_IMPRINT_HOME.md#glass-stacks-for-today).

- Four roots are `/os/home`, `/os/today`, `/os/mirror` and `/os/explore`.
  Normal entry through `/os` opens Home. Older tool links such as
  `/os#note` still open their tool. The connected four-destination bottom bar
  persist in tools and hide together for the keyboard. Explore has Chapters,
  Habit/Protocol and Articles discovery carousels.
- A horizontal touch gesture that starts on open root space moves one stop
  through Today, Home, Reflect and Explore in either direction. The sequence
  stops at its ends. A gesture starting inside a carousel or Page belongs to
  that surface, including at its ends. Controls, open tools, dialogs and setup
  keep their local gestures. Vertical scroll and the keyboard path through the
  bottom links remain available.
- Opened pairs are Note/Deep Thoughts, Routine/Protocol and Log/Week.
  Manual swipes and tappable cues use the shared session engine.
- Today previews use Explore's three independent horizontal rows. A panel opens
  its tool directly, including Week. In Deep Thoughts, the first question is
  the default entry and the second has its own button. Each opens the same
  editor with that question's draft or saved answer. In Log, the plus opens
  the editor for the empty current hour. Opening it creates no record.
  Returning to Today restores focus and vertical scroll. If the plus disappears
  after saving, focus returns to the Log panel. The carousel supports Arrow keys,
  Home and End and follows reduced motion.
- With Imprint onboarding enabled, every account completes the Imprint setup
  once, then enters Home directly. This completion also opens Protocol.
  Week/Log setup, weekly review and daily greeting do not interrupt entry.
- The current entry rules apply where the isolated Imprint pilot is disabled.

## Idle rotation

Opened full-page tools stay on the selected Page: the writing session is paused
while opened, and histories, libraries, journeys and pending publications never
rotate. This is the current focused-tool behavior.

The retained legacy Today Note/Thoughts check-in policy permits one
IDLE_PAGE_DWELL_MS dwell (30 seconds) between its pages when that context is
actually available. Two-page fact/joke Lines may turn between setup/reveal.
Do not apply that legacy permission to the manually opened tools.

Any permitted dwell restarts on touch/key, waits for focus or unfinished writing,
and stops in the background. It uses ordinary Page travel, never a new-content
reveal. A Line never dismisses itself on a timer.

## Writing and Lines

### Global history entry — 2026-12-20

Today's existing shortcut menu opens `/os/history`. Global History/Trash use
the scoped compact day-box geometry in Design, not the supporting-tool minimum.
Find, Type, Sort by and inclusive date range combine; History and Trash retain
separate filters. Returning from a record restores list focus/scroll and filters.
Account changes remount the view; its session cache is owner-separated UI state.
Opening saved Notes/Deep Thoughts reuses existing editors. Note Back accepts
current words before returning; Deep Thoughts retains explicit Save changes and
its draft recovery. Past Log corrections reuse the existing correction view.
The global Deep Thought editor retains its bin action for moving saved answers
to Trash after accepting current words. Its ordinary tool has no history controls.
Legacy goals retain their management view. Read-only projections write nothing.

Global details replace per-tool History/Trash/Record/Past phases and Athena
archive entry interfaces. Existing backing readers, immutable evidence and
compatibility/import paths remain; Notes keeps its primary collection. Existing
writing Restore/Delete confirmation and local retry semantics are reused.
Non-writing Trash is not implemented by this consolidation. The following
domain contracts retain their record semantics; old entry locations are
superseded by this section.

Note autosaves silently with recoverable buffers; Deep Thoughts uses
Send/Save changes and deliberate Next question. History/Trash/Restore/Delete
and conflict-copy review keep the same frame and shared navigation. Deep
Thoughts History shows the saved Circle-day date beside each entry's time.
[Product](../../docs/PRODUCT.md#current-daily-tools) owns their action semantics;
the [record contract](../../docs/PERSONAL_RECORDS_AND_ATHENA_PLAN.md) owns data.

The signed-in Notes tool starts on the collection. A panel opens the full-page
editor. Collection previews form one full-width column in newest-first order,
including existing local recovery rows. Existing 2/4/6-line excerpt limits,
pins, footer adding, Back save and scroll/focus recovery remain in force.
The footer plus mounts a blank editor and focuses
Body within the initiating tap. Title remains optional. Shared writing viewport
handling also covers Today task capture and Habit/Task preview Action/Cue edits.
Focus and keyboard resize position writing above the keyboard, and long writing
only scrolls when its caret leaves the visible space. Draft recovery alone
does not request focus. CreationPanel owns dialog fitting.
The existing collection-to-saved-note path opens the full-page
editor inside the same App Box. Back accepts one tap when the editor is visible,
saves locally before returning to the collection, and restores focus to the
panel when it is available. A short save stays silent. A longer wait or failed
save can use the shared top bar. A failed save keeps the text in the editor,
and a successful retry completes the requested return. The footer
plus opens a blank editor. Global History opens Trash, and the open
note's bin saves current text before moving the entry to Trash. Local recovery
copies can open from the collection. Older check-in writing is kept in storage.
[Notes geometry and typography](../../DESIGN.md#shared-page-anatomy).

Line access from Note is currently hidden; content and immutable publications
remain preserved. Deep Thoughts' Quote opens the managed public catalog with
Loved it and Not for me visible on arrival. Either reaction or a swipe in either
direction returns to the same question and draft. Cached valid data supports
offline reading; an authoritative empty catalog has no bundled fallback.

A Line is one-beat content, unrationed, with no run, version, cooldown or
completion. A quote uses one Page; facts/jokes use setup and reveal.
In retained Note/Line contexts, backward beyond the first Page returns.
Forward beyond the last first reveals optional reactions, then returns on
reaction or another forward swipe.
Reactions are feedback, never Chapter answers/completion. Preserve the legacy
Note/Line behavior for retained contexts; do not restore its hidden entry.

Automatic writing Sparks are paused. New authoring does not target Note;
existing immutable Note publications and saved progress remain readable.
Public/private publication, cache and delivery use the existing shared engines.

## Routine and Protocol

Slice 4 gives the opened Routine overview two content-sized glass groups with
outside Habits/Tasks headings. This is the explicit Routine-only exception to
the focused full-page minimum. The transparent shared session continues to own
Routine/Protocol travel. The old daily/source filters still choose its rows.
One plus opens the shared creation flow. Row wording opens a complete editor;
completion remains on the row. Ordinary records save wording, cue/time,
identity and allowed schedule/date fields through one locally acknowledged
revision. Timetable-managed records use RoutinePlanEditor and its retained
opening occurrence through dismissal. Remove archives through the source owner,
with pending shared source removal unavailable until acknowledgement.
Close/Escape retains the account-separated draft. Failed saves retain fields
and allow retry. Stale edits offer deliberate Use saved words. Templates and
onboarding keep their source restrictions. Histories and completion snapshots
retain their original attribution.

Global History shows Routine completions; current-day Undo stays in Routine.
Saved name, cue and result remain distinct. Missing original wording is
not reconstructed. New habit accepts fields in any order; an action is required
to become an active visible habit. Unnamed work remains a recoverable draft;
leaving hides it and New habit reopens it. Deliberate clear archives saved work.

Protocol shows the running phase, or direct manual setup when none runs. Manual
setup places its optional editable title first, with Monk Mode as placeholder
and no visible field label, followed by durations and both always-visible term
groups. Group subheadings use 22px/700; the phase title remains 28px/700 and tasks
use 18px/700, with 24px before the first task.
Setup/editing are content-sized with 24px before the action; running retains
its full-page minimum. One Edit replaces Phases; global History keeps records
and the explicit older-phase account-save action. Opening setup writes no phase.
Writing reveals a trailing empty field without moving focus; cleared rows
collapse on blur to one blank row per group. Back preserves setup. Durations scroll on
one horizontal row without wrapping or a visible scrollbar. Start accepts the
latest complete agreement and waits for local acknowledgement; failure retains
the proposal for retry through the shared top Feedback bar. Blank trailing
fields never become agreed terms. Active editing reuses this form with locked
duration and protected template terms; Done keeps the existing prospective edit
contract and End retains its explicit confirmation.
Start phase reuses one draft, not a navigation-created duplicate. Durations
remain 1/3/7/14/21 days. Separate editing changes wording from the next local
06:00 Circle day; old dates keep their original terms. Closing a kept day seals
dated evidence. Ordinary current-day ticks remain editable until the seal.
Keep the authored day-seal reward.

Past phases/terms are read only; no last-day correction editor returns.
Preserve older correction receipts. Past presentation retains outcome, period,
wording and compact counts; it omits the retired days-kept sentence and repeated
term dates. Remove archives only finished/early-ended runs with a newer timestamp;
draft/running phases cannot be archived. Browsing writes no completion.

## Log, Week and histories

Timetable consistency correction (2026-12-27): managed Routine/Week items open
the same labelled CreationPanel with its existing closing lifecycle and focus
return. Close/Escape retain words, times, repeat settings and the selected move
date. One Save accepts the destination's words/time and its move together while
retaining the original-date expectation. Repeat edits apply onward and cannot
be silently combined with a single-occurrence move. Earlier rows stay read only
except explicit forward moves; checked rows cannot move. Required time is visible
and validation focuses its picker without accepting the untouched hint. Timetable
and Week carry the selected day/week through both footer directions; an accepted
Week move selects its destination after dismissal. Return to today reuses the
existing calendar control. Conflict review shows relevant differences, keeps
explicit saved/device choices and rejects stale comparisons. Existing clear/source
controls, IDs/links, global History and default/hosted gates remain intact.

Timetable local review (2026-12-26): when the explicit localhost review gate is
enabled, Timetable occupies Log's retained internal slot and pairs with Week.
Back preserves Today selection/focus. The shared week range opens a month
calendar; choosing a date selects that day in the shared seven-day strip.
The strip scrolls horizontally without a visible scrollbar when needed; its
pointer drag stays inside the date control rather than turning the App Page.
Previous/next week keep the same weekday. Today has separate Routine and
Timetable previews. Timetable entries stay in chronological position after
completion, with Undo separate from editing. Same-hour groups expand inline;
task title height follows content rather than minute position. Add and Save use
the existing local-first editor. Calendar/editor dismissal returns focus, and
accepted moves select their destination. Old Log records/corrections remain in
global History. This is local review, not hosted replacement activation.

Log/Week share a persisted manual pair. Log grows with the natural page scroll;
Global History opens the existing past-day correction view, with outer Week
travel unavailable while reading it. History includes saved titles,
activities or moments, not automatically empty days/future plans. Past views use
their original blocks, never today's suggestions.

Back in the main Log and Week headers returns to Today and restores the
entry panel's focus and scroll. The footer cues switch between Log and Week.

The current Log timeline begins at 06:00. The centered Orange plus below it
adds one hour and disappears when 05:00 is shown. The row plus still
opens the activity or moment editor for that hour.

Past activity/moment text correction preserves ID, attributed day, time range
and first-recorded time. Save changes creates immutable before/after evidence with
actual correction time; unchanged Save writes nothing. Stale edits are rejected.
Clearing writes a dated empty value and removes active evidence without stale
restoration. Cancel writes nothing; reload/account changes close unsaved editors.
New past entries and time/date changes remain separately reviewed work.

Week goals and Routine steps share records. Day tabs filter steps, not open
goals. Current task creation is today/future only. History groups by event day,
then goal; old calendar weeks/reviews remain available separately.
Completed reviews stay read only. Browsing never replays next-week/Protocol
outcomes or manufactures answers. Missing links/old wording stay unavailable.

## Reflect, declarations and editions

Letters through time is device-only (2026-12-21), after Gratitude. Its invitation
opens a dedicated Reflect detail, with shared PageLayout/SwipeSession and
useAppBack for confirmation/collection travel. The frame stays in the compact
context with 24px anchors and natural growth. No idle rotation or swipe-to-seal
is enabled. Back awaits draft writes; failed writes keep the editor available.
Overview return restores scroll and focus to the current invitation. Waiting
content and composition disappear; opened letters remain available. Title-only
letters are allowed and render without an empty body region. Opening commits
the read state before another composition becomes available. Global letter
notices open Reflect through the shared router and never initiate Athena work.

Reflect shows Athena readings, Feelings with day-journal/check-in Pages, and
device-only Gratitude recording below. All overview section
titles sit outside their App Boxes, at 28px/700 with 24px title-to-box spacing,
aligned to the outer box edge. The reading preview keeps its accessible name
through the external heading. Opened readers retain their Page headings.
Detail Back restores focus
and scroll. The old personal panel and its declaration/discovery views are
removed. The developer confirmed no readable declaration archive is needed.
Existing records, dates, versions and Chapter runs remain stored unchanged.
No History type is added. Athena retains its compact reading minimum, 24px
inset and natural downward growth.

Gratitude notes (2026-12-26) replace the central reminder with Add a note for
five seconds after accepted recording. Opening writing cancels this offer;
returning from writing restores the reminder. Expiry never removes a moment or
draft. The same target opens writing without recording another moment, including
during the existing wave. Notes open a contextual compact writing Page after an
accepted tap or from a selected history moment. Activation focuses writing;
recovery alone never opens a keyboard. Back retains drafts and history position;
Save accepts one read-only annotation without creating another moment. Writing
does not expose a swipe path to an untargeted editor. Long prose grows downward.
History notes appear above the drawing, below the scale controls, in all modes.
When account sync is enabled, competing saved notes reuse Note's tappable copy
review, with main/other labels, stale-review protection and both copies retained.
An existing private draft remains reachable through Continue note if a saved
note arrives from another device; history refresh never replaces active writing.
Month projects the selected day's saved notes; Week/Day retain per-minute
selection and Add a note access. Extra timestamps are omitted from readback.

Gratitude acknowledges only a committed local moment. Its existing 4.5-second
wave/pause blocks repeat taps; saving also blocks repeats. Failed writes offer
exact retry through Feedback. Reload accepts durable pending snapshots without
replaying a wave. Browsing and dragging save nothing. Your moments opens the
second Page on Week; Month/Week/Day are direct modes in that Page. Back retains
browsing state; a new accepted save returns history to the current week.
Feelings check-in Back uses the Page header; Save remains the sole footer action.
The check-in question uses the shared 28px/700 heading role. Header-to-Heading,
Heading-to-Body, Main-to-Sub and Body-to-Footer gaps are 24px; the former local
compact type/major-gap overrides have been removed.
Feelings' weekly day strip opens on today; its horizontally scrollable 44px
targets select read-only score/time/note entries. Equal scores remain distinct.
The cells match Today's corner, fill, label and outline styles; an Orange dot
identifies today. Add a note reveals and focuses its textarea within the tap,
without a visible label or placeholder. Its accessible name remains available.
The strip's drag stays inside history, while the rest of the shared Page retains
normal travel. Back preserves the selected day; an accepted present-time save
returns to the current week. Gratitude history Back now uses the Page header,
retaining its accessible Back to gratitude name and existing browsing state.

Stored Vision, Character, Mission, Typical Tuesday and Six months remain distinct
records. Character is authoritative; Routine identity then Mission remain labelled
fallbacks. Removing these views does not change their evidence meanings.

Current Athena keeps its four-Page reading. Athena's Reading is the cover
heading. Still learning appears when there is nothing to read. A dated
current cover shows its publication date once. Global History lists retained
authored editions and opens only that edition's prose. Missing parts stay
missing. Back returns to the global list and retains its browsing choices.
No reply editor or publication side effect runs in an archive.

An edition is dated/immutable and identified by authored prose, not preparation
date. Same prose publishes nothing; derived observations are display fallback
only. Editions merge by union. Current browser retention is 60 editions; vault
history is a legacy integration, not proof of Supabase archive/paging.

Only the latest prepared Reading can accept its current answer-as-evidence.
That save makes no AI call. Planned paid replies need a separate explicit request;
requested results appear when ready. Preserve existing prepared content until
separately migrated.

## Chapter History, Quests and publications

Finished Quest steps open the shared read-only answer reader. A completed Quest
offers View history; unfinished Quests keep View steps / Hide steps.
No version badge is needed in UI; original version references remain internal.

Use saved question/display snapshots first, otherwise only the exact original
version. Missing/conflicting definitions never borrow newer questions; keep
answers with truthful unavailable markers and unknown dates.

A named active Habit, saved Log wake/sleep pair, matching completed first-use
publication or corresponding declaration can satisfy its own setup step.
Already set up is derived UI status, never fabricated answers or a completed run.
App access alone satisfies nothing; ordinary reflections and Week reviews need
their own runs. Suppress duplicate setup offers/clear stale pins without replay.

A publication names one app, audience, visibility, delivery mode, source and
time. Changing destination/audience creates another immutable publication
version. Private publication stays browser/profile scoped; public publication
uses immutable server sources cached locally and needs explicit approval.
Admin defaults manual, Athena on-view. Pending delivery occupies the whole
App Box and restores normal content on completion/dismissal; it is not another
rotating writing face. Library position uses session/data version; Journey
progress uses chapter/version.

## Admin previews and access

Newly created Chapters and Articles adopt the current glass Page design. Chapter
definitions persist `designVersion: glass-v1`; missing markers retain the existing
renderer. New independent copies use glass; revisions of existing chapters retain
their design. Existing definitions, drafts and saved runs are not converted.
The glass frame uses the shared focused minimum, 24px anchors and natural growth;
Chapter navigation and the protected terminal swipe remain unchanged.

Workshop and Button Studio use production Page anatomy and parent-bounded width.
Choice rows stack full-width. Button Studio keeps its preview action mounted;
Background changes the preview surface, not button lifecycle.

Admin has no public tab/login link. The reserved phrase in Deep Thoughts opens
the account-checked Admin route in account mode. A permission-checked Admin
entry also appears in that account's menu. Legacy mode retains the password
prompt; only a server-checked password unlocks that legacy session.
Phrase/password are intercepted before persistence. Missing/invalid server
configuration stays locked; unauthorized account visits show a locked state
with a return to Today, while unauthorized legacy visits return directly.
Library group order is Foundation, Short, Guided Learning, Reflection, Information;
hide empty groups. Matching preview versions restore position; a new one starts
at page zero. No preview metadata calls an AI provider.


## Quiet orbit visual trial — 2026-12-21

Reflect check-in and the development-only feeling study use Quiet orbit. The shared dial
has an optional appearance; onboarding still defaults to the braid. The trial
retains tap/drag/radio keyboard and cancellation behavior, with the bounded
0–10 scale. Design owns its 5.5-second ring breath, 600ms decelerating settle
and preference fallbacks. The study creates no saved feeling evidence. In Reflect,
Check in and Back turn the same shared App Box; only Save accepts a
moment after local persistence. Drafts recover after leaving/reload. The compact
344px floor and 24px anchor grow downward naturally; no nested tool scroller.
The December 26 day journal replaces dot selection: choose a day and read each
original score/time/note separately. Week travel keeps the chosen weekday where
possible and current-week return selects today. Add a note stays near Save.


## Gratitude study — 2026-12-21

Reflect mounts GratitudeSurface below Feelings; the development-only study
reuses that same surface. It has the shared App Box with touch and history Pages. Main touch
activation saves locally and acknowledges acceptance with the wave.
The compact Page uses its shared anatomy and natural frame
height; the overlay is outside the Page flow and clips to the rounded frame.
One 4.5-second pause guards duplicate activation. Pointer travel over 12px
or cancellation suppresses click; native keyboard activation uses the centre.
History never rotates. It reuses the frame/gesture engine, has a visible return
action and local tap-and-slide selection for crowded marks. Each Week lane is
44px; Month/Day use the drawing as one control. Vertical scrolling cancels the
selection gesture and restores its starting value. Page swipes outside the plot
remain available. No chooser or shared gesture-engine change. Cloud recovery remains
separate. Equal history geometry and local controls are owned by Design.
