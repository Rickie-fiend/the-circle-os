# Current task

Enable Timetable on the Ashen Vercel production site, verify hosted sync and push
only this release. The developer explicitly authorized activation on 2026-12-28.
Newer uncommitted usability slices in the main checkout remain untouched.

Migration `20261228010235 timetable_sync` is installed on CircleOS Server. All
18 real Auth/RPC/browser-ledger checks pass, and independent SQL confirms full
cleanup of both temporary users and their records. The production switch is
saved/read back. Guarded production build/TypeScript, compiled-route argument
and privacy checks, scoped lint and the existing store browser journeys pass.

Hosted Timetable is active. Corrected application b36e5d1 is READY on the Ashen
alias. All 25 hosted checks pass, including the real editor, fresh-browser task
recovery, completion upload/recovery and seven-day Timetable. The accepted run
has no client errors; independent SQL confirms zero remaining test users and
owned records. The completion/Imprint timestamp correction has 12 passing
regressions and a passing production build. Next: publish this final evidence
and verify the resulting deployment, then developer use/physical-phone review.
See [hosted evidence](USER_JOURNEY_TESTING.md#timetable-hosted-activation--2026-12-28).
Physical phone/Safari and two-phone acceptance remain separate; prior Imprint
study qualifications remain in Session Handoff and the dated journey records.
