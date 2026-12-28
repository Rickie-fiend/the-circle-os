# Continuity before Protocol consolidation — 2026-12-28

Historical snapshot; approval statements below do not authorize new work.

## Previous Current Task

# Current task

Routine timed-task visibility is implemented locally for developer review.
Both Today's preview and full Routine show timed tasks only from start until
end, with automatic clock/focus refresh. Optional ends and overnight dates use
the shared scheduling rules. Untimed tasks, habits, Timetable inventory and
saved completion/History evidence remain intact.

Verification: 18 direct model/completion checks, application TypeScript and
scoped lint pass (one existing shell warning). Both focused browser journeys
pass, including start/end updates, reload, overnight completion/Undo and ordinary
overdue editing. See [evidence](../USER_JOURNEY_TESTING.md#routine-timed-task-visibility--2026-12-28).

Next: developer review on the existing normal localhost app. Physical phone,
background scheduling/Safari and new hosted sync acceptance remain separate.
Nothing was staged, committed, pushed or deployed. The prior Protocol design
correction, remaining Slice 5 coverage and other uncommitted work are preserved
in [Handoff](../SESSION_HANDOFF.md) and their owning evidence.

## Previous Handoff

# Session handoff

**Routine timed tasks:** approved active-window filtering is implemented locally
in both Today preview and full Routine. Shared clock/time-window calculations
handle automatic start/end, optional ends and overnight dates. Check/Undo keep
the original scheduled day; hiding writes no evidence. Eighteen direct checks,
application TypeScript, scoped lint and two focused browser journeys pass,
including the final overdue-editing guard. See
[evidence and limits](../USER_JOURNEY_TESTING.md#routine-timed-task-visibility--2026-12-28).
Next: developer review on the normal localhost app. No commit/push/deployment.
The separate Protocol correction and its pending coverage follow unchanged.

The approved Protocol setup design correction is implemented and verified
locally. Phase name is the first editable content line inside the App Box,
with Monk Mode as placeholder and no visible field label. Existing names
are preserved. The title/placeholder uses Geist 28px/700; primary term fields
and labels use 18px/700. Negotiable has a 16px Bone chevron before the label,
with an 8px gap and right/down states. Native disclosure markers are hidden.
PageLayout owns the sole inset. The duration row retains horizontal scrolling,
no wrapping and no visible scrollbar. Start and draft semantics are retained.

The earlier implementation flattened form typography and relied on a native
marker without completing the reference comparison. Fresh browser measurements
found the mobile-wide important input rule forcing the title to 16px. Scoped
semantic-role overrides correct it without changing global tokens. AGENTS now
explicitly forbids flattening different field roles and requires shared-chevron
side/spacing/state verification. Design, Page standard, Product, UX Ideas and
Decision Log record the approved correction.

The Next webpack build passes compilation, application TypeScript and all
35 routes; scoped ProtocolSetup lint passes. Two source-CSS journeys pass.
Final compiled-CSS recheck passes three selected cases: setup at 390/320px and
adopted-template fixed-term protection. The preceding compiled run passed normal
Routine/Protocol travel; it was not repeated after test-only corrections.
Measurements show 28px/700 title/placeholder, 24px left anchor, 24px Back-to-title
and title-to-group gaps, expected chevron metrics/states and horizontal duration
targets of at least 44px. Focus, Back/reload recovery, combined Start, failed
storage retention/retry and blank-term exclusion pass. Screenshots were inspected.
See [owning evidence](../USER_JOURNEY_TESTING.md#protocol-setup-design-correction--2026-12-28).

The earlier Vite fixture loading block was resolved using explicit loopback
access for the test process: sandboxed requests timed out, whereas the allowed
probe returned 200. No account/server configuration changed. A stale template
selector was scoped to the opened tool; spacing now measures the actual Back
control instead of its padded header container.

Next action is developer review, followed by remaining Slice 5 shared-account/
06:00/seal coverage before treating the full slice as accepted. Physical phone,
Safari, real keyboard and hosted transport/release remain separate. No staging,
commit, push or deployment occurred. Earlier Slices 1–4, Timetable/Home and
Imprint work remain preserved with their original qualifications.
