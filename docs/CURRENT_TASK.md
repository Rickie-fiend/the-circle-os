# Current task

Enable Timetable on the Ashen Vercel production site, verify hosted sync and push
only this release. The developer explicitly authorized activation on 2026-12-28.
Newer uncommitted usability slices in the main checkout remain untouched.

Migration `20261228010235 timetable_sync` is installed on CircleOS Server. All
18 real Auth/RPC/browser-ledger checks pass, and independent SQL confirms full
cleanup of both temporary users and their records. The production switch is
saved/read back. Guarded production build/TypeScript, compiled-route argument
and privacy checks, scoped lint and the existing store browser journeys pass.

Initial activation 9412c88 is READY. The real hosted editor saves and restores
tasks in a second browser. A completion/Imprint timestamp defect found by that
journey is corrected with 12 passing regression checks and a passing production
build. Next: push that correction, repeat hosted completion/recovery, verify
cleanup and record the result.
See [hosted evidence](USER_JOURNEY_TESTING.md#timetable-hosted-activation--2026-12-28).
Physical phone/Safari and two-phone acceptance remain separate; prior Imprint
study qualifications remain in Session Handoff and the dated journey records.
