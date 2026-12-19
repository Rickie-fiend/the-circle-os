# Circle OS development workflow

The developer requires:

**code -> test -> fix bugs -> verify -> optimize -> test and verify again**

Fix critical data-safety and blocked launch journeys before dependent work.
Optimize only a named measured problem; broad optimization is deferred, not a
blanket prerequisite for every feature. [Roadmap](ROADMAP.md) owns delivery
states/dependencies and [Work plan](WORK_PLAN.md) owns the queue.

## Document responsibilities

| Document | Owns |
| --- | --- |
| [AGENTS.md](../AGENTS.md) | Standing approval, clarification, verification, product, safety, and invariant rules |
| This workflow | Shared session checklists, implementation cycle, and check selection |
| [Product](PRODUCT.md) | Purpose, intended experience, and current/target scope |
| [Onboarding](ONBOARDING_SPEC.md) | Planned replacement flow, distinct from current immutable runs |
| [Record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md) | Evidence, revisions, time, correction, deletion and migration |
| [Writing sync](ACCOUNT_WRITING_SYNC.md) | Implemented writing protocol, bounded evidence and activation gates |
| [UX ideas](UX_IDEAS.md) | Shared unfinished UX discussions and open choices; no implementation authority |
| [Archive index](archive/README.md) | Historical batches and snapshots |
| [Work plan](WORK_PLAN.md) | Ordered next work under Roadmap's dependencies |
| [Roadmap](ROADMAP.md) | Phases, dependencies, and exit criteria |
| [Decision log](DECISION_LOG.md) | Confirmed decisions, open questions, and known conflicts |
| [Current task](CURRENT_TASK.md) | One active job, its status, scope, acceptance criteria, and next action |
| [Session handoff](SESSION_HANDOFF.md) | Short current snapshot: approved scope, state, relevant checks, gaps, and next action |
| [Bugs](../bugs.md) | Bug status and reproduction/fix evidence |
| [Journey record](USER_JOURNEY_TESTING.md) | Browser setup, tested paths, observed outcomes, and coverage gaps |
| [Architecture](PRODUCTION_ARCHITECTURE.md), [design](../DESIGN.md), and [Page standard](../app/os/APP_SESSION_STANDARD.md) | Task-specific system and interaction references; flag disagreements |
| Session prompts | Entry points to these checklists, not separate procedural authorities |
| Archives and older handoffs | Historical evidence; follow current authorities for active instructions |

Keep detailed results in their owning record and link to them from the current
task. A newer handoff does not silently override product decisions or grant
edit approval. Consolidate changes into the owning rule rather than prepending
another competing dated rule. Current Task is one job; Handoff is a short
snapshot. Archive unique completed evidence and repair links when moving it.
Keep implemented behavior, confirmed targets, proposals and open choices distinct.
Keep owner filenames stable. Put unfinished UX tasks in UX Ideas. Update approved
rules in place rather than prepending competing dated overrides. Preserve original
trials/evidence in dated batch archives and repair incoming links. README maps
owners; Architecture owns implementation state and Roadmap delivery/gates. A push
is not proof of deployment or device acceptance.

## Session start

1. Read `AGENTS.md`, this workflow, and `docs/CURRENT_TASK.md`.
2. Read the current snapshot in `docs/SESSION_HANDOFF.md`. Open archived
   handoffs only when relevant or linked; do not load the history by default.
   The [document map](../README.md#project-documents) identifies active owners;
   retired plans belong in the archive, not a parallel current specification.
3. Apply the task-specific reference table in `AGENTS.md`. Search first and
   read relevant sections, including applicable decisions and bug/verification
   evidence. Carry forward unresolved warnings from the current task and handoff.
   Broaden investigation when the task, dependencies, or uncertainty require it.
4. Run `git status --short`, `git branch --show-current`, and
   `git log --oneline -10`. Inspect changes relevant to the task and preserve them.
5. Give a short startup update: the task and intended outcome, relevant existing
   work or unresolved warnings, and the next action. Use the current task and
   handoff for the recorded delivery state; consult the roadmap when its
   reference trigger applies or those records conflict. Check agreement with
   applicable decisions.
6. Resolve missing context with focused questions. Explain the proposed file
   changes, purpose, intended result, and verification in simple terms; obtain
   manual review and explicit approval before editing. Existing approval covers
   its reviewed scope; ask again only for added scope.

## Before implementation

- State the user-visible outcome and acceptance criteria for the approved task.
- For a bug, reproduce it when possible. Record initial data, steps, viewport,
  actual result, and expected result. A non-reproduction remains unresolved.
- Establish the relevant baseline before changing or optimizing behavior.
- Name what could break, the affected states and the smallest checks that
  demonstrate the acceptance criteria. Each selected check needs a reason.

## One implementation cycle

1. **Code:** make the smallest coherent change using shared engines and domain
   actions. Preserve existing records and immutable content.
2. **Test:** use the cheapest suitable level for the affected rules and states.
   Test calculations/models directly; use a browser for appearance, focus,
   gestures and component wiring. Use both when they demonstrate different
   guarantees. Source-text assertions do not prove a user journey works.
3. **Fix:** distinguish product defects, outdated expectations and fixture
   failures. Preserve useful diagnostics, investigate, then rerun the affected
   case. Repeatedly rerunning until green does not establish reliability.
4. **Verify:** establish the intended behavior with the selected checks. A
   focused browser test can also be verification; a separate repeat of the same
   journey is unnecessary. Include reload/persistence and relevant failure
   states when the change can affect them. Record the result once.
5. **Optimize:** measure the verified implementation and address a named problem
   such as startup delay, repeated requests, rendering cost, or unsafe coupling.
   If there is no justified change, record that conclusion rather than churning
   code to complete a checklist.
6. **Test and verify again:** after a fix or optimization, repeat checks whose
   guarantees could be affected. Earlier passing results remain usable for
   unaffected behavior; they do not verify changed behavior.

Build or lint success complements user-level verification. It does not replace
it. Mark a bug fixed only after its expected behavior is verified; otherwise
record the limitation and next check.

Verify every code change, including small fixes and optimizations, against its
intended behavior. Write or update tests when needed to establish that behavior
or prevent a regression. If verification cannot be completed, report the gap
and leave the result explicitly unverified rather than declaring it complete.

## Choosing checks

Choose from the actual change and its possible failures. A large passing matrix
does not substitute for checking the changed control or state.

| Change | Default check and expansion trigger |
| --- | --- |
| Documentation | Review the diff, affected links and whitespace. No product build or runtime suite. |
| Local visual change | Inspect the affected screen and changed states at one representative phone width. Add widths for affected wrapping, overflow or layout boundaries. |
| Interaction | One focused journey covering the changed action and relevant empty, pending or failure states. Add keyboard, touch or preference cases when those paths can be affected. |
| Model or calculation | Direct behavioral tests of affected rules and boundary cases, including correction/migration when changed. |
| Saving, sync, deletion or accounts | Focused automated checks of relevant data-loss, acknowledgement, isolation and recovery risks, plus the affected journey when component wiring matters. Include reload, offline/retry, merge, clearing or stale copies as affected. |
| Shared geometry/type, Page, frame or gesture engine | Cross-tool checks for its consumers. Use the `tool consistency` matrix in `tests/writing.browser.mjs` where applicable; measure relevant Note/Deep Thoughts/Habit/Protocol heights and foreheads. Add affected states the matrix does not cover. |
| Chapter content/compiler/publication | Run `npm run chapters:check` when those inputs change; preserve immutable published versions. |
| Database or auth access | Affected owner, other-owner and unauthenticated cases, including privileged server paths. |
| Release candidate | Broader regression, target production build and required device/operating acceptance under Roadmap. Passing local checks do not close untested release gates. |

For visual work, DESIGN.md owns the measurements and Page contexts. Use compiled
production CSS for final visual verification. Check intermediate motion when
motion is affected. A local change does not automatically require the six-tool
matrix or every viewport. Shared changes must cover affected consumers; retain
focused full-page versus compact/chapter distinctions.

### Focused commands and build reuse

Run explicit files or named cases instead of the whole suite for ordinary work:

```powershell
# Direct model checks; no production build required for these files.
node --test tests/today-day-model.test.mjs
node --test tests/writing-model.test.mjs tests/writing-resolution.test.mjs

# One existing browser case using the current Next build's compiled CSS.
# Build first if the required output is missing or relevant inputs changed.
$env:CIRCLE_PRODUCTION_CSS = '1'
node --test --test-name-pattern='^Today corrections preserve' tests/writing.browser.mjs
```

These are selection examples, not a mandatory list. Choose a case that covers
the task and confirm it actually ran; zero matches or skips are not evidence.
The browser example needs the installed Playwright browser and its fixture.

Run scoped lint for changed code when useful. Build when compiled CSS,
build-dependent tests, integration or delivery requires it. Build once for
the relevant target and reuse the output while its relevant inputs and build
configuration remain unchanged. A changed CSS input invalidates its compiled
CSS evidence. Do not rebuild merely because another check is starting.

`npm test` is a broad command: it builds Vinext, then runs `tests/*.test.mjs`;
it does not include the `.browser.mjs` suites. `tests/rendered-html.test.mjs`
needs the Vinext output. `npm run build:vercel` checks the separate Next target.
`tests/production-sync-routes.test.mjs` is opt-in through
`CIRCLE_TEST_PRODUCTION_SYNC_BUILD=1` and needs a Next build with its required
production-sync flags. Choose the needed target; do not run both builds by
default.

Use the installed direct CLI when the shell cannot run npm, and record the
exact command. Separate baseline failures from new failures.

### Stopping rule and test maintenance

Stop once selected checks demonstrate the intended behavior and cover its
relevant risks. Expand only for shared impact, a failure suggesting wider
impact or an explicit release requirement. Rerun affected checks after relevant
changes; do not repeat unaffected successful checks without a reason. A build
or lint result alone does not establish an interaction or visual result.

Add permanent tests for meaningful risks or recurring defects. A small cosmetic
change does not automatically need a new test. Prefer observable behavior;
source assertions may enforce a structural/security boundary but do not prove
rendered behavior. Within an approved change, update superseded expectations
instead of stacking another conflicting test. Remove an existing check only
after establishing its guarantee is duplicated or obsolete and the removal is
within scope. This policy does not authorize test deletion or harness refactoring.

Keep commands, outcomes, gaps and useful diagnostics once in the owning journey
or domain record; continuity documents link to that evidence. Record elapsed
time for automated runs, fixture/setup failures and defects missed by prior
coverage when observed. Use those facts to improve selection; passing-test
counts alone do not measure effectiveness. Do not build a new reporting system
or perform a broad historical audit for each task.

## Test data and privacy

- Use synthetic isolated profiles. Do not clear or repurpose the owner's data.
- Isolate backend effects as well as browser storage: configure a test server
  or intercept remote sync instead of creating test records on the shared
  profile server incidentally.
- Never print credentials, copy private writing into fixtures, or call an
  external AI provider with personal evidence as an incidental test.
- Record reproducible steps without passwords or sensitive screenshots.

## Session handoff

1. Check that continuity-document edits are within the approved scope; obtain
   approval before writing any that were outside it.
2. Inspect the final status/diff and run the checks relevant to the change.
   Preserve pre-existing work. Stage, commit, and deploy only when explicitly asked.
3. Update the current task's status and next action. Keep it focused on one job;
   retain a short result summary and links when moving to the next task.
4. Update bug/journey records when their outcomes changed. Record durable
   product, architecture, design, or memory decisions in the decision log and
   owning document, within approved scope. Do not change the roadmap silently.
5. Update the short dated snapshot in `docs/SESSION_HANDOFF.md` using the
   template below; aim for 300–600 words, with links to detailed evidence.
   Before replacing it, preserve unique completed-work evidence in an archive
   under `docs/archive/` or its owning record. Keep unresolved issues, verification
   gaps, and the next action in the active snapshot. Preserve existing archive
   entries and update links when moving evidence. Correct historical conclusions
   in current records rather than silently rewriting archived evidence.
6. Give a self-contained report. Do not claim completion while acceptance
   criteria remain unmet. Verification gaps stay explicit.

### Handoff entry template

Use this template for the current snapshot. Record detailed completed-work
history once in an owning record or archive, then link to it.

- **Date and task:** use the developer's timezone; name the job plainly.
- **Approval and Git context:** reviewed scope, branch, HEAD, and existing changes.
  Include a commit range only if commits were made; otherwise say no commit.
- **Completed and verified:** changed files/behavior, exact commands, results,
  and evidence. Identify baseline failures separately from later regressions.
- **Attempts, assumptions, and gaps:** failed attempts, inference, unrun checks
  with reasons, unresolved issues, and any needed developer verification.
- **Invariants:** which were touched and what was measured; say when none changed.
- **Durable records:** which owning documents were updated or remain pending.
  Never claim an external-note update that did not happen.
- **Next action:** one concrete starting point, its approval status, and blockers.
