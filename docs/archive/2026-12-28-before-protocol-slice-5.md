# Continuity before Protocol Slice 5 — 2026-12-28

Historical evidence only; no new authorization.

## Previous Current Task

# Current task

Local review correction: localhost now uses normal Supabase sign-in rather than
test authentication, with no browser data cleared. Today's unintended Orange
date override is restored to the existing Bone styling; focused verification
is recorded in [evidence](../USER_JOURNEY_TESTING.md#local-review-mode-and-restored-date-labels--2026-12-28).
Separate in-progress Protocol changes and the usability work below are preserved.

Usability Slice 4: two-box Routine and complete editors, approved and implemented
locally. Separate content-sized Habits/Tasks glass boxes, outside headings, one
shared plus, direct completion and shared editors replace the full Routine list.
Ordinary combined saves include wording/cue/identity/schedule/date; managed
occurrences retain the Timetable editor and original occurrence. Failed/stale
saves retain proposals; Remove archives while preserving pending-source rules.

Verification: production build/application TypeScript pass; scoped lint has no
errors and one existing warning. Ten focused compiled-CSS cases pass, plus two
with Timetable disabled. After the clipping correction, three affected cases
pass; final target assertions pass at both widths. Measurements, the single
ResizeObserver notification and device/source coverage gaps are in
[Slice 4 evidence](../USER_JOURNEY_TESTING.md#usability-slice-4-two-box-routine).

Next: developer review of this local result. Slice 5 Protocol setup still needs
its own proposal and approval. Physical-phone/Safari and hosted transport/release
acceptance remain separate. Nothing was staged, committed, pushed or deployed.

Pre-existing Slices 1–3, Timetable/Home cleanup and Imprint study work remain
uncommitted and preserved. Their prior continuity snapshot and qualifications
are in the [archive](../archive/2026-12-28-before-routine-slice-4.md).

## Previous Handoff

# Session handoff

**Local review/date correction:** localhost:3000 now uses normal account sign-in;
the real-app probe finds no test-session banner. Date cells regain the existing
Bone colour through corrected shared CSS specificity, without changing layout.
See [verification and limits](../USER_JOURNEY_TESTING.md#local-review-mode-and-restored-date-labels--2026-12-28).
No browser data was cleared; unrelated Protocol/usability work remains.

The approved active job is usability Slice 4, implemented locally: the full
Routine overview now has separate content-sized Habits and Tasks glass boxes,
outside headings and one shared plus. Resting rows retain direct completion
and open a complete editor when their wording is selected. Original inventory
filters, source restrictions, Week links and archival history remain owners.
This is the approved Routine-only exception to the shared full-page floor;
Protocol and the other tools keep their existing geometry.

CreationPanel owns editor inset, focus, closing and viewport behavior. Ordinary
records use the existing local-first edit action with a complete source snapshot
and combined fields. Setup habits retain their setup save owner. Managed records
reuse RoutinePlanEditor and retain the opening occurrence through dismissal.
Failed writes keep proposed words for retry; stale ordinary drafts deliberately
reload saved words. Pending revision-zero sources still omit Remove until
acknowledged. No schema, provider, activation or hosted transport changed.

The production build passes compile/application TypeScript and all 35 routes.
Standalone application TypeScript passes; scoped ESLint has no errors and one
existing unused-variable warning. Ten focused compiled-CSS browser cases pass,
including both narrow widths, combined edits, storage failure/retry, stale
recovery, managed completion/removal, task date/time and paired navigation.
Two regular-record cases also pass with Timetable disabled. Screenshot review
caught residual rounded clipping/reflection from the transparent outer frame;
the correction passes the two widths and normal-motion travel. Final target
assertions pass at both widths. The last run emitted one untriaged ResizeObserver
notification without assertion failures. Detailed measurements and coverage are
recorded once in [Slice 4 evidence](../USER_JOURNEY_TESTING.md#usability-slice-4-two-box-routine).

Physical Android keyboard, phone/Safari appearance/touch, actual two-device
transport and release acceptance remain open. Synthetic mocked acknowledgement
is local evidence only. Every protected-source permutation was not retested.
No performance optimization was justified by a named measurement.

Next action is developer review; Slice 5 Protocol setup requires its own concrete
proposal and approval. All edits remain unstaged, uncommitted and undeployed.
Existing Slices 1–3, concurrent Timetable/Home consistency changes and Imprint
study work are preserved. Their prior summaries, historical push authorization
and unresolved device qualifications are retained in the
[continuity archive](../archive/2026-12-28-before-routine-slice-4.md); historical
authorization does not authorize a new push. Use [UX Ideas](../UX_IDEAS.md) for the
remaining slices and the owning evidence for earlier checks.
