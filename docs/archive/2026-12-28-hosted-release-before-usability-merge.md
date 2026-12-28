# Hosted release continuity before usability merge

## Timetable hosted activation — 2026-12-28

The developer accepted the UI, pushed 57f2ce9, then explicitly requested enabling
Timetable on the Ashen production site, verifying hosted sync and pushing the
release. Newer uncommitted usability work exists in the main checkout; this task
uses the isolated codex/timetable-hosted-activation checkout so those edits stay
untouched. The approved glass/editor/day agenda is unchanged.

CircleOS Server migration 20261228010235 installs the repository's additive
Timetable migration. RLS/private-table grants and authenticated-only RPC access
were independently checked. Eighteen real Auth/RPC/browser-ledger checks pass,
including source rollback/atomic creation, retries, conflicts, offline recovery,
second-browser restore, account isolation and session revocation. Both temporary
users and their owned source/plan/receipt/version rows were independently
confirmed removed. No personal evidence was changed.

CIRCLE_TIMETABLE_PRODUCTION=1 is configured only for Vercel Production. The
build requires the existing exact-main/production Imprint/Supabase/account-sync
configuration before embedding the Ashen hostname. Client/provider and route
reuse that host guard. The proxy now removes the timetableInventory selector
before the RPC call. Production build/TypeScript, compiled endpoint privacy and
argument checks, scoped lint and both existing browser-ledger journeys pass.
[Detailed evidence](USER_JOURNEY_TESTING.md#timetable-hosted-activation--2026-12-28)
owns commands, results and setup qualifications.

Application b36e5d1 is READY as dpl_5EzJ7EePNa2vc2NhcddfdZmUreWe and owns the
Ashen alias. All 25 hosted Auth/proxy/browser/UI checks pass with zero client
errors: real editor save/cloud acknowledgement, fresh-browser task recovery,
completion upload/recovery and full seven-day Timetable. The writer and tolerant
reader correction for incomplete first-use timing passes 12 related Imprint
regressions and production build/TypeScript. Independent SQL confirms zero test
users and owned setup/source/plan/receipt/version rows; failed-run users were
also removed. Final evidence-only commits do not alter the application. Next is
developer use and physical-phone review. Physical phones remain a
separate acceptance step. Rollback unsets the production switch and rebuilds;
retain schema and records. No force push or unrelated UI edits are included.
