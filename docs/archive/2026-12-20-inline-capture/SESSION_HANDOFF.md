# Session handoff

## Immediate capture focus and centered plus actions — 2026-12-19, Asia/Bangkok

**Approval and Git.** Developer approved the first entry-focus slice, focused
tests, records and categorized sequence, then specified immediate typing for
Today's Add task, New note and Add activity with no Orange/Bone text-field
boxes or rings. Main remains at fff023d. Earlier source changes, document
cleanup, Reflect/Athena planning, deletions and untracked work are preserved.
Nothing is staged, committed or deployed. Previous continuity is preserved in
the [snapshot](../2026-12-19-entry-focus/SESSION_HANDOFF.md).

**Approved follow-up.** Developer subsequently approved + only, horizontally
centered at the bottom of each Today section App Box. Dashboard markup retains
accessible action names and existing guards; one scoped CSS rule centers the
44px targets. Immediate-focus panels and record behavior remain. The requested
local production server was rebuilt/restarted at http://localhost:3000/os/today.
HTTP 200, production build/TypeScript and scoped lint pass. Compiled-CSS checks
verify + only, at least 44px targets, center within 1px, initial typing, draft
reload and Save at 360/390/416px. The 390px case passes an isolated recheck
after fixture startup timed out before product interaction. Save-failure/retry
and all three tool matrices pass; geometry above is retained. Exact logs are
in the journey record. Phone review remains pending.

**Completed and verified.** DayCapture focuses Task, Note Body or Activity;
Title remains optional. Routine creation focuses What will you do? instead of
Close. Shared CreationPanel opens before paint and explicitly focuses its
marked field after showModal, including Strict Mode effect replay. Routine
creation writing fields lose the animated Orange underline and field rings.
Existing Ink fill, drafts, local acceptance and failed-save retry remain.
Installed Node v24.22.1 runs the final Next Webpack build including TypeScript
successfully. Scoped ESLint and whitespace checks pass. Compiled-CSS tests pass
all three Today entry widths (360/390/416), direct keyboard typing, empty Save,
caret-only styling, draft reload and save, plus existing recovery/failure/retry
and growth checks. All three six-tool matrices pass. Routine recheck passes
4/4. [Journey evidence](../../USER_JOURNEY_TESTING.md#immediate-capture-focus-and-caret-only-fields--2026-12-19)
records logs and exact selections.

**Attempts and limits.** Autofocus alone initially left fields inactive; explicit
focus after modal opening fixed that defect. Routine's test helper clicked a
type button before checking initial focus, then an old cue selector matched
Today and Routine; both checks now target the intended interaction. Known
ResizeObserver notices and expected injected save failures recur. Desktop
Chromium at mobile widths does not establish physical-phone native keyboard,
Safari or installed-app acceptance. No measured optimization was justified.

**Invariants and records.** Short Note/Deep Thoughts/Routine/Protocol frames
retain 660px heights, 24px anchors and 600ms growth. Log/Week grow naturally.
Persistence, account separation, sync, 06:00 attribution and immutable
publications remain unchanged. Design, Page standard, UX Ideas, Decision Log,
Work Plan, Current Task and journey evidence record this slice. Work Plan now
categorizes unfinished work; Reflect-related work is excluded. History/Trash
still needs its remaining decisions and a reviewed implementation proposal.

**Next action.** Developer checks the three Today Add actions on a phone:
type immediately, check caret-only fields and confirm keyboard/Save visibility.
Next code slice is not approved: review consistency exceptions and a required
rendered-check command. Prior pin-color conflict, two-phone recovery and release
gates remain open; broader palette/theme changes stay discussion.
