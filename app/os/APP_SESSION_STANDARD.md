# Circle OS App Box and Page Standard

Reviewed 2026-12-19. This owns structure, gestures, navigation and motion.
Design owns visual values; Product owns meaning. Historical updates are
[preserved](../../docs/archive/2026-12-18-doc-cleanup/APP_SESSION_STANDARD.md).
Functional app text uses Design's approved
[app-wide role defaults and context exceptions](../../DESIGN.md#functional-app-typography).
This does not merge opened-tool and compact/Chapter geometry or move titles.

## Today and Week interaction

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
questions and opened-tool headings stay inside. Future days hide the whole Log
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
Routine, its onboarding preview, Week, and Protocol use the shared App Box
glass on their completion faces, with neutral shadows. Interactive faces
retain the press and release motion, Orange liquid, and immediate white Log ✓.
The onboarding face stays unchecked and read-only.
Protocol uses a separate checkbox; passive kept words fill Orange in the same
300ms liquid response without striking through. Word taps perform no action.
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

Note autosaves silently with recoverable buffers; Deep Thoughts uses
Send/Save changes and deliberate Next question. History/Trash/Restore/Delete
and conflict-copy review keep the same frame and shared navigation. Deep
Thoughts History shows the saved Circle-day date beside each entry's time.
[Product](../../docs/PRODUCT.md#current-daily-tools) owns their action semantics;
the [record contract](../../docs/PERSONAL_RECORDS_AND_ATHENA_PLAN.md) owns data.

The signed-in Notes tool starts on the collection. A panel opens the full-page
editor inside the same App Box. Back accepts one tap when the editor is visible,
saves locally before returning to the collection, and restores focus to the
panel when it is available. A short save stays silent. A longer wait or failed
save can use the shared top bar. A failed save keeps the text in the editor,
and a successful retry completes the requested return. The footer
plus opens a blank editor. The collection header opens Trash, and the open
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

Routine Record shows today with Undo and read-only older completions in one
view. Saved name, cue and result remain distinct. Missing original wording is
not reconstructed. New habit accepts fields in any order; an action is required
to become an active visible habit. Unnamed work remains a recoverable draft;
leaving hides it and New habit reopens it. Deliberate clear archives saved work.

Protocol shows the running phase, or home when none runs; Phases is its back.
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

Log/Week share a persisted manual pair. Log grows with the natural page scroll;
History and opened day/correction remain inside the daily slot, with outer Week
travel locked while reading a supporting view. History includes saved titles,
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

Reflect’s overview has two glass panels with the Today inset and type roles.
Athena’s readings opens the existing reading. What matters to me opens the
declarations, and What I’m learning opens its empty detail until a discovery
source is approved. Detail Back restores overview focus and scroll. The two
panels use Today’s backdrop and edge highlights. Reflect’s suggestion, Chapter
History and Resume Day One controls are removed. Saved chapter runs retain
their existing storage and exact-version records.

Vision, Character, Mission, Typical Tuesday and Six months are distinct records.
Character is authoritative; Routine identity then Mission are labelled fallbacks.
Current visible Vision fronts remain Vision/Mission/Typical Tuesday.
Only Save declaration creates a version; blur/reload/typing do not. History
uses the shared App-back and never borrows newer wording.

Opened declarations and Athena use the shared App Box with the compact
reading minimum, 24px inset, and content that grows downward. Each declaration
has its own Page heading. Set up and Save declaration use the App Box
surface and rim with the neutral button shadow.

Current Athena keeps its four-Page reading. Athena's Reading is the cover
heading. Still learning appears when there is nothing to read. A dated
current cover shows its publication date once. The History action opens
the read-only archive in the cover slot. History locks outer travel,
lists retained editions newest first and opens only that edition's prose.
Missing parts stay missing. Back returns via History to the cover.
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
