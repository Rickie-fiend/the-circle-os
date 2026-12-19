# Session handoff

## Neutral visibility controls and Note pin motion — 2026-12-19, Asia/Bangkok

**Approval and Git.** Developer approved the reviewed combined visibility and
Note pin-animation source/test/document scope. Main remains at fff023d. Earlier
source changes, cleanup, Reflect/Athena planning, deletions and untracked work
are preserved. Nothing is staged, committed or deployed. No hosted settings,
schemas or personal records changed. Previous continuity, including the letter
planning addendum saved during this work, is preserved in the
[snapshot](../2026-12-19-neutral-visibility/SESSION_HANDOFF.md).

**Completed.** Shared VisibilityIcon reuses the password-eye drawing in auth
and Week. Icons and Week filter wording are Bone in both states, with the
existing 420ms animated slash. Week keeps its labels, pressed states, local
preferences, menu geometry and Show all. Existing Orange dividers remain.
Shared NoteActions keeps local acceptance immediate and animates only its
inner SVG after successful pin/unpin: a small 150ms push/lift followed by 400ms
settling. Pointer press/release uses 150/400ms. Reduced motion shows endpoints,
failed writes retain state/error behavior, and mount/reload does not replay.

**Verification.** Production Webpack build including TypeScript and scoped
ESLint pass using installed Node v24.22.1. With fresh production CSS, the
five-width Week menu and pin/anchor recheck passes 8/8. Final pin/Week persistence
selection passes 3/3; auth sign-in/setup selection passes 2/2. All three full
tool matrices pass at 360/390/416px. Tests cover actual push/lift transforms,
550ms duration, keyboard, accepted/failed writes, reload, reduced motion, frame
bounds and 44px targets. Week and opened-Note screenshots were inspected.
[Journey evidence](../../USER_JOURNEY_TESTING.md#neutral-visibility-controls-and-note-pin-motion--2026-12-19)
records commands, logs, initial failed assumptions and limitations.

**Invariants and limits.** Short Note/Deep Thoughts/Routine/Protocol frames
retain 660px heights, 24px content/logo anchors and 600ms growth; Log/Week grow
naturally. Evidence, account/device pin keys, sync, 06:00 attribution and
immutable publications are unchanged. Existing pin colors are retained: the
opened header's stronger Bone rule conflicts with the Today brief's pinned
Orange wording and remains a separate review item. Known ResizeObserver and
bundle-size notices recur. Synthetic isolated Chromium evidence does not replace
physical-phone, live-account, cross-browser or release acceptance. No measured
optimization was justified; no broad palette cleanup, blue or theme is adopted.

**Records and next action.** Design, Page standard, UX Ideas, Decision Log and
journey evidence reflect this scope. Previous snapshots are archived and indexed.
Developer reviews the motion and neutral eyes on a phone, then settles the
existing pin-color conflict before wider color work. Reflect Looking back stays
deferred. Subsequent [letter agreements](../../UX_IDEAS.md#letters-through-time) remain
documentation only; unresolved interaction, date/time, privacy and durable
recovery contracts precede implementation. Earlier keyboard, two-phone recovery
and release gates remain open.
