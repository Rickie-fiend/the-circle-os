# Today and Week

Approved 2026-12-20 outside-tap follow-up: tapping outside the active inline
entry uses Task/Activity Close (retain draft) or Note Done (wait for latest
acceptance). Internal controls/hour selection remain interactive. Scrolling or
dragging does not dismiss. Runtime behavior is unverified: the developer
explicitly requested no tests for this follow-up.

Approved 2026-12-19 follow-up: Today's three capture actions display only +,
centered horizontally at the bottom of their respective App Boxes. Their
accessible labels, 44px targets and date/readiness guards remain. The subsequently
approved inline approach replaces Today panels: + opens entry inside the box;
task/activity Add or Enter saves one item and leaves entry ready; Close keeps
unfinished drafts. Note grows and autosaves quietly, with Done waiting for the
latest text before closing. Empty input creates no record; failure keeps words.

Approved 2026-12-20 label-only follow-up: Today capture keeps Add, inline editing
keeps Save, and Week task creation/editing keeps Add or Save changes while a save
is pending. Do not replace these labels with Saving…. Existing busy disabling,
duplicate-submit guards, local acknowledgement and error/retry behavior remain.
This is scoped to these three components, not all progress feedback in the app.

## Outside Today headings and circular shortcut dots — 2026-12-19

Developer approved moving only Tasks & habits, Note and Log above their glass
boxes, preserving direct destinations and return focus/scroll. Each heading is
28px/700 Geist, aligned with its box's outer left edge, with a 24px heading-row
to box gap. Groups retain 24px separation and the existing centered 592px
maximum. Boxes retain 24px inner padding, shared glass and natural growth.
Note titles/questions and opened-tool headings remain inside. Future days hide
the entire Log group. The shortcut now uses the top account menu's circular-dot
ellipsis glyph and type metrics; its Orange color, 60px target, menu and six
destinations retain their existing behavior. Other audit findings are separate
unimplemented work; see [the audit](USER_JOURNEY_TESTING.md#uiux-consistency-audit-and-today-outside-headings--2026-12-19).

## Smaller Week menu and rendered blur — 2026-12-14

Developer-approved refinement: Week menu labels are 16px/700, the popup is 180px wide with 16px side/8px vertical padding, and the white return action reads This week (accessible name Return to this week). All rows retain 44px targets. Existing filter-state colors and grouping remain. The shared glass popup uses the native auto-popover top layer, positioned from the Week frame at the existing right/top anchors with scroll/resize updates and viewport limits. This lets the material blur Week content behind it rather than sampling only the enclosing swipe frame's backdrop. Escape returns focus to the menu trigger; outside dismissal updates the controlled menu state. Reduced-transparency/forced-color fallbacks remain. No record or sync changes.

## Compact Week menu and inline Today return — 2026-12-14

Developer-approved refinement: Week's menu is 200px wide with 16px horizontal/8px vertical padding and the shared App Box glass window wash, border, radius, shadow and blur. Existing History/return/filter grouping and 44px targets remain. Today and Week date ranges use 16px/700. Today's calendar-dot Return to today is in the same navigation row beside the range, shown only outside the current week. The middle group can wrap its date range on narrow screens; the icon retains a 44px target and outer arrow tips retain 24px app-shell anchors. No separate return row remains. Return selects the actual Circle day, and the range still opens Week. No evidence, persistence or tool-geometry change.

## Today preview typography and visible edges — 2026-12-14

Developer-approved visual correction: Today Note preview titles use Geist 28px/700 with 18px/400 body. Log activity words and six shortcut labels use Bone. Shortcut labels are 16px/700 in contiguous 44px rows with zero vertical row padding and 8px outer vertical padding. Today checkbox rims and the pin's painted stroke end 24px inside the App Box border; the full 44px hit targets remain. Checkbox artwork aligns to the right of its hit area. The pin accounts for its SVG's unused viewBox space including half the stroke. These overrides are scoped to Today; other tools, pin states and data behavior remain.

## Approved efficient Today refinement — 2026-12-14

This supersedes the earlier Today overview navigation, row captions and Log preview window. A Home-position circular ellipsis lists all six tools; section headings offer direct access. Action plus an optional cue below replaces repeated Habit/Task labels. Tapping unchecked current/future words opens inline editing with focused action or cue, Save and Close. Close retains edits; Save waits for local acceptance and preserves identity, schedule, links and completion snapshots. Done is one counted disclosure with quieter actions, no cues and current-day Undo. Completed and past wording is read only. Log shows current hour and up to three preceding recorded hours, or the latest four records on past days; future Log stays hidden. Note/pin, capture and five-open-item budget remain.

Approved for implementation on 2026-12-12. This owns the redesigned day composition and weekly overview. Existing record, writing, sync and Page contracts continue to own persistence and full tools.

## Today

Approved Protocol addition, 2026-12-20: order is Tasks & habits, Protocol, Note,
Log. All four outside titles use a still Bone chevron within their existing
navigation target. Protocol's compact glass box shows the selected date's
applicable phase, non-negotiable/negotiable groups, and day/seal footer. Preserve
dated terms and existing records; only the current, unsealed active day allows
checks. Editing and sealing remain in the full tool. Missing phases show “No
Protocol for this day.” plus Start a phase, Continue setup or Open Protocol.
Starting opens today's existing draft setup, not a past/future run. The exact
reviewed 40/24/0/40/24px spacing is owned by Design. Group titles are 18px bold
and terms 18px regular; each term retains its separate 44px touch row. Checked
wording stays Bone in Today and the full tool. No-phase creation uses a centered
**+** with an accessible Start a phase name. A manually ended phase leaves today's
preview empty, while past dates and History retain it. Home headings stay passive.

Approved consistency correction, 2026-12-19: inline Save/Close have at least
44px targets in both dimensions. Action read/edit uses 18px/700 with 1.3
leading, including phones; cues retain matching 16px/400 metrics. Existing
blank, draft, stale-edit and failed-save behavior is preserved.

Today opens on the actual current Circle day, with a Monday–Sunday selector and deliberate previous/next-week navigation. The date range opens Week with no added press animation; there is no Today title, Week link or full selected-date heading above the boxes. Arrow tips sit 24px inside the viewport edges, with 44px targets. Within the current week, tap today’s marked date to return. Other weeks show a calendar-with-dot icon below the rail, accessible as Return to today; it disappears after returning. Selected date and actual current date are distinct. Selection reads records, never writes them. Returning from full tools restores the selected date and scroll position.

Compact, naturally growing sections replace the three preview carousels:

- Tasks & habits: shared dated records, direct current-day checkoff/Undo, five open rows initially, Show all, Done disclosure and Add task. Past/future checkoffs are disabled; existing full-tool correction paths remain. Overdue open one-time tasks on the actual current day retain their original date label. Wording opens Routine for detailed editing. Repeat rules remain in Routine.
- Note: one note, New note and All notes. Selection is valid device pin, latest saved note for the selected day, newest saved note overall, then empty writing invitation. Newest uses creation time with a stable ID tie-breaker; the developer has no ordering preference because pinning gives deliberate control.
- Log: preceding two hours, current hour and next hour, clipped to the selected Circle day. Empty current-hour entry saves inline. Existing activities open Log for editing/moments. Past days show up to four recorded hours; future days omit Log. Task checkoff never creates a Log entry.
- Today’s bottom labeled tool links are removed by the approved localhost-review follow-up. A replacement entry method remains the developer’s decision. Existing section actions and paired-tool navigation retain their destinations; full tools retain their geometry and histories.

## Notes, pins and quick capture

Log grouping refinement: Close × and right-side hour share one header row; Activity follows after the same 16px gap as Task. Current preview hour remains Orange; preview hours are 16px bold and Now is removed. Close holds the visible frame through departure, stopping growth/resize work until unmount while preserving automatic draft retention.

Latest approved refinement: fields are Ink rather than Charcoal; Log picker is a 184px solid Ink native popover anchored to the right-side time control, with right-aligned Done and both selected wheel values Orange. It does not grow the sheet. Wheels mount after the popup is shown to preserve selected-row alignment. Today box headings/actions align by their first text baseline. Local Log save acknowledgement compares the written slot signature, not transient day object identity, so React development updater replay cannot leave an accepted save pending.

Capture refinement: Charcoal field fills identify writing areas, with Bone text and measured padded growth using the shared 600ms App Box engine. Add activity lives below Log rows and remains visible on the current day after saving. Saving into an occupied chosen slot appends a moment using existing Log behavior, preserving its main activity. Hour selection has a separate shared glass panel, two 64px columns/8px gap, selected Hour Orange and AM/PM Bone with selected period bold. The collapsed time button is hidden while the picker is open; Done collapses it.

One pin per account on each device replaces the automatic preview. A new pin replaces the previous one. A direct pin button is white when unpinned and Orange when pinned. Tap again to unpin. The same keyboard-accessible toggle appears on Today, collection previews and full notes. Preview wording opens the note; no options menu or long-press menu remains.

The account-separated `circle-os-note-pin-v1` preference references an existing note ID. It never enters writing text/tags or backend/sync payloads. Pending reads do not erase it when a note is temporarily absent. Confirmed Trash clears it; Restore does not repin. Clearing local app storage may remove it. The note retains existing writing sync.

New note supports explicitly selected past, current and future days. Keep its destination visible, its real creation timestamp, and unknown occurrence time; do not invent an activity on that day. Tapping a preview opens the original note.

Task/Note/Log composers sit inline in their existing Today boxes and keep text
and destination in account-separated device storage across date changes, tool
entry and reload. Note has optional Title (28px/700) and Body (18px/400); old
body-only drafts remain valid. Task/Activity Add or Enter accepts one item and
leaves entry ready; Close/Escape retain unfinished drafts. Note saves after a
1-second pause/departure and Done waits for the newest local acceptance before
clearing its recovery buffer. Empty untouched entry creates no record; clearing
a saved Note creates an empty revision. Fields grow without resize grips or
internal scrolling. Log keeps its Hour/AM-PM control and selected slot across
rollover. Occupied slots append moments; Home retains its current-hour guard.
Circle days remain 06:00–05:59. Week/Routine keep their existing creation panels.

## Week

Week has a shared Back/ellipsis header followed by one date-range navigation row. History and Return to this week (when applicable) live in the ellipsis disclosure. One full-width Add task button sits below Sunday and before the Log cue. Two header rows replace the former separate History, return and creation rows.

Day headings open that selected day in Today; only +N more expands the task preview. Show three matching rows, with +N more below tasks in the same wording column. Task rows retain 44px targets with no extra row gap. Dates use single-line 16px regular Mon 23 wording, Orange for today without a suffix. Empty days have no repeated empty-state sentence. Visible arrows, ellipsis, day labels, divider ends and bottom action rims align 24px inside the App Box. The menu rim aligns to the right anchor; its content has 24px inner padding. History and Show all are white. A divider separates navigation from Show all; the four filters form one tight group, with icons/text indented 12px under Show all and 44px targets.

Bottom Add task opens the shared CreationPanel used by Routine, with Close, a day control, task wording and Add. Add/Enter confirms one task and leaves entry ready; Shift+Enter allows a new line. Date changes select per-day drafts, preserving unfinished words on their original day. Close/Escape retain drafts. Tapping eligible task wording opens the same panel prefilled; Save changes accepts wording and date in one local transform/shared-task queue operation, preserves ID and history, and closes. Rejected/stale saves retain proposed words; Use saved task lets the person explicitly replace a stale proposal with current saved wording/day. A successful save expands its destination day/week.

Standalone one-time tasks can move to today/future days. Repeating task dates stay managed in Routine; completed and past rows stay read only in Week. Old goal-linked steps use Previous goals rather than detaching links. New task dates are explicit Circle days; the day begins at 06:00.

The ellipsis holds four labelled icon options (Tasks, Habits, Unfinished, Completed) and Show all. Match the password eye: shown white, hidden Orange. Defaults show unfinished tasks. Show all resets filters, not expansions. Filters persist per account/device, never enter evidence. Adding makes tasks/unfinished visible. One filtered-empty message offers recovery. The task panel’s full weekday-and-date button (at least 44px tall/wide) calls the native date input’s showPicker; unsupported or rejected picker opening reveals the editable native date field. This uses the browser/OS date UI, with no external calendar integration.

Today entry retains its selected week; independent entry uses the current calendar week and deliberate arrows. Existing goals, links, saved reviews, unfinished Chapters and Protocol outcomes retain their contracts. History → Previous goals preserves old controls and a week selector. No conversion, deletion, schema migration, time grid, scoring or deployment is included.

## Delivery and evidence

### Approved review corrections — 2026-12-12

Today uses 24px section insets, 28px/700 box headings, 16px/700 Manage/All notes/Open Log actions, a 16px/400 date range, bold task wording and right-side neutral glass completion controls. Date targets remain at least 44px wide; narrow screens scroll only the date rail and keep the chosen day visible. Quick saves use the shared Ink button engine. Composer words remain in account-separated memory if recovery storage fails; Keep draft cannot close until retention succeeds. Failed Note reads show an explicit retry instead of an empty invitation. Log previews omit cleared blocks and show moment-only wording.

Week entries from Today retain the chosen week; independent Log entry resets to the normal planning week. Other calendar weeks use a dated heading and offer This week. Goals and the explicitly dated Day’s record use matching 18px disclosures and 44px targets. Existing records and full-tool geometry remain unchanged.

The developer authorized implementation and owning-document updates and deferred the previous phone/release-readiness queue. No commit, deployment, hosted setting change or database migration is included. [Journey evidence](USER_JOURNEY_TESTING.md#today-and-week-redesign---2026-12-12) records local checks and remaining limits; this does not certify deferred two-phone/live recovery acceptance.
