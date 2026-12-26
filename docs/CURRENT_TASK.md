# Current task

## Reflect activation candidate — 2026-12-26

**Approved:** prepare the guarded activation candidate, package reviewed
Feelings/Gratitude refinements and backend with tests/documents, prepare phone
checks and create one local commit. No push, production setting or deployment
until final approval. debug.log remains outside the commit.

**Candidate:** build validation requires main/Vercel Production, production
Imprint/auth and CircleOS Server when Reflect is enabled. Source endpoint is
verified in the compiled enabled build. Final build/TypeScript/34 pages pass;
16/16 direct checks, 3/3 compiled/config cases without skips and 5/5 compiled-CSS
browser journeys pass. Scoped lint/diff checks pass.
[Candidate evidence](USER_JOURNEY_TESTING.md#reflect-activation-release-candidate--2026-12-26).

**Release proposal:** set NEXT_PUBLIC_CIRCLE_REFLECT_SYNC=enabled in Vercel
Production, preserve existing settings and publish the exact local candidate
through fork/main only after final approval. Existing signed-in saved records
will upload automatically; drafts remain local. Hosted migration is already
installed as 20261226063924; do not reapply repository 20261226055340.

**Rollback:** restore dpl_3qQrJ96PzYmNvLru5HKyYanZFb2W (336091e) or unset the switch
and rebuild; retain installed schema and saved records. No live changes made.

**Next:** developer reviews the candidate commit and production setting for
release. Then run the [two-phone checklist](MANUAL_REVIEW_QUEUE.md#reflect-activation-candidate-two-physical-phones--2026-12-26)
on the approved deployed build. Physical Safari/keyboard and two-phone acceptance
remain open. Current local commit hash is reported in the final handoff message.
