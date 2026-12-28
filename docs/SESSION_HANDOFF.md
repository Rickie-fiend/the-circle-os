# Session handoff

Release update: developer authorized all local changes to be committed and
pushed to Rickie-fiend/the-circle-os main with a production Vercel deployment.
Commit 1ef50dc captures local work. Merge preserves fork/main hosted Timetable
activation and its Imprint fix. Overlapping documents combine both histories;
the import keeps the hosted gate without restoring the unused plannedDayItems.
No new tests/build/browser verification is requested; developer will review.
Earlier local-only status below is historical. Remote release continuity is
[archived](archive/2026-12-28-hosted-release-before-usability-merge.md).

Home Protocol stack, 2026-12-28: the developer explicitly approved implementation,
focused verification and repository records after clarifying that unnamed phases
keep Monk Mode. Work remains on main at 57f2ce9. The pre-existing working tree
contains substantial Routine, Timetable, Protocol and other edits; all were
preserved. Nothing was staged, committed, pushed or deployed.

HomeActions reuses HomeStack between Tasks & Week steps and Goals. The heading
uses the saved phase name, with Monk Mode as fallback. Today's dated terms are
ordered non-negotiables then negotiables within the same stack. Required terms
carry inline N/N at 16px/400 and 55% Bone. Existing glass, wrapping wording,
counters, gestures, guarded travel and focus remain shared. StackWords renders
the marker on active and outgoing cards. There is no extra navigation or editor.

Checks reuse dayProtocol, toggleProtocolRecordItem and saveProtocolChange. The
latest state and Circle day are revalidated before saving. Pending checks are
disabled; the requested state is guarded so retry cannot invert an accepted
check. Checking stays on the card. Wording remains Bone. Sealed terms remain
visible and disabled; absent terms hide the stack. Editing and sealing stay
inside Protocol. No schema, name migration or generated personal data changed.

The Next webpack production build passed compilation, application TypeScript
and 35 routes. Compiled-CSS browser checks passed at 390/320, measuring 18px
wording, 16px faded metadata, 24px inset, wrapping and shared checkbox targets.
They cover unnamed/custom names, mixed ordering, Check/Undo, reload, optional
terms and sealed disabling. The expanded 390 case passed synthetic write
failure/top Feedback retry and Today-to-Home Undo. The existing 390 Home/Quick
Add regression also passed. Early expanded attempts needed pending-save waits
in the fixture; detailed commands, results and limits live in
[the journey record](USER_JOURNEY_TESTING.md#home-protocol-stack--2026-12-28).

Home, Design, Product, UX Ideas and Decision Log record the approved change.
Prior Protocol consolidation evidence, the waived typography verification,
existing release gates and other continuity remain in the
[archive](archive/2026-12-28-before-home-protocol.md). This task does not certify
physical-phone/Safari, hosted transport, full-tool journeys or 06:00 rollover.
Next action is developer review on normal localhost; publication needs a separate
request. No optimization was justified by a measured problem in this slice.
