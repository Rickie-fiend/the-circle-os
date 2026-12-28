# AGENTS.md - The Circle and Circle OS

This file governs the whole repository. Circle OS is the live product at
`/os`; the public Circle site and `/brand` share the same identity system.

## Source of truth

- Git is the source of truth for code and repository-owned project documents.
- `docs/PRODUCT.md` owns the product direction; `docs/ROADMAP.md` owns the
  delivery sequence; `docs/DECISION_LOG.md` distinguishes decisions from open
  questions. `docs/PRODUCTION_ARCHITECTURE.md` owns the current/target system map.
- `docs/ONBOARDING_SPEC.md` owns the implemented Imprint flow and remaining rollout gates. The old
  implemented flow and optional-action plan do not define that target.
- `docs/PERSONAL_RECORDS_AND_ATHENA_PLAN.md` owns evidence/time/deletion/migration
  contracts; `docs/ACCOUNT_WRITING_SYNC.md` owns the bounded writing protocol.
- `DESIGN.md`, `app/os/APP_SESSION_STANDARD.md`, and `app/brand-system.ts` own
  the accessible design references. Record conflicts rather than guessing.
- Never store secrets in product documents, test fixtures, or frontend code.

## Manual review, approval, and understanding

- Before changing files, explain the proposed changes in simple terms: what
  will change, why, which files are involved, the intended result, and how it
  will be checked. Ask for the developer's manual review and explicit approval,
  then wait before editing. This includes code, tests, documentation, and handoffs.
- For a behavior change, explain what the developer will see and resolve any
  uncertainty with the developer before requesting approval. Give concrete
  expected outcomes for normal, empty, or failure cases where relevant.
- Approval covers the reviewed scope. A general roadmap, bug priority, or request
  to discuss an idea is not approval to edit. Obtain approval for changes outside
  the agreed scope. Read-only investigation may prepare the concrete proposal.
  Once approved, continue through implementation, focused tests, fixes, and
  verification without repeatedly requesting approval for work within that scope.
  Ask again if the intended outcome or scope needs to change.
- Whenever any part of the request is unclear, ask focused questions and wait
  for answers before proceeding with the affected work.
- Do not assume or infer what the developer wants beyond what they explicitly
  state or describe. Ask for confirmation before acting on an interpretation.
- Verify every code change against its intended behavior. Write or update
  meaningful tests when necessary. Name what could break and choose the smallest
  checks that demonstrate the affected behavior and relevant states. A focused
  browser check can also serve as verification; do not repeat the same journey
  without a reason. Recheck affected behavior after fixes or optimizations and
  expand only when shared impact or a failure warrants it. Follow the workflow's
  check selection and stopping rule. Report results and gaps; an unverified
  change remains explicitly unverified and is not declared done.
- After every task the developer approves, update the relevant repository
  documents before marking the task complete. Include those updates in the scope
  submitted for approval.

## Required preflight

At session start, read this file, `docs/DEVELOPMENT_WORKFLOW.md`,
`docs/CURRENT_TASK.md`, and the current `docs/SESSION_HANDOFF.md` snapshot.
Then read the owning references for the task before proposing changes:

| Task touches | Required references |
| --- | --- |
| Product behavior, Athena's role, or product scope/direction | Relevant sections of `docs/PRODUCT.md` |
| Delivery order, release gates, dependencies, or new features | Current delivery state and relevant sections of `docs/ROADMAP.md` |
| Onboarding or Home setup | `docs/ONBOARDING_SPEC.md`; for Home visual/data mapping, `docs/PERSONAL_IMPRINT_HOME.md` |
| Evidence, time, corrections, deletion or migration | Relevant sections of `docs/PERSONAL_RECORDS_AND_ATHENA_PLAN.md`; writing sync also uses `docs/ACCOUNT_WRITING_SYNC.md` |
| Any area being changed | Search `docs/DECISION_LOG.md` and read applicable decisions, reasons, and open conflicts |
| Profiles, persistence, auth, sync, or AI | Relevant sections of `docs/PRODUCTION_ARCHITECTURE.md` |
| Layout, visual design, or interaction | Relevant sections of `DESIGN.md` and `app/brand-system.ts` |
| App Box, Page, swipe, chapter, or transition behavior | Relevant sections of `app/os/APP_SESSION_STANDARD.md` |
| Bug fixes or existing behavior and its verification | Relevant reports in `bugs.md` and evidence in `docs/USER_JOURNEY_TESTING.md` |

Apply every matching row. Search headings and terms first, then read enough
surrounding context to understand the rules and exceptions. A link alone is
not a reason to load a whole document or archive. Expand the read when scope,
dependencies, or conflicting evidence make more context necessary. If required
context remains missing or unclear, ask before dependent edits. Do not reread
unchanged material already available in the session.

Inspect relevant source when the task touches profiles, persistence, Athena,
schedules, or chapter generation. Supabase account entry and account-separated
local storage exist. Production Imprint onboarding, writing and combined sync have recorded activation
evidence. HEAD, recorded push, inspected deployment and device acceptance are
separate facts; consult Architecture and Roadmap. Two-phone recovery, compatibility
and operating gates remain qualified.
The file-based profile server serves legacy mode, not signed-in account evidence.

Then inspect the relevant source and run `git status --short`. Existing changes
belong to the user unless proven otherwise. Never discard or overwrite
unrelated work.

## Legacy external notes and integrations

On 2026-10-30 the developer authorized replacing missing external documents
with repository-owned sources. Unavailable Obsidian notes are no longer
required preflight or pending update targets for new decisions. Historical
handoffs remain historical; never claim those notes were read or updated.

The current profile server and chapter compiler still use external files.
Changing document authority does not remove those runtime integrations or
migrate personal records. Plan and verify any migration separately. Never
invent the contents of an unavailable file or discard data to remove a path.

## Session continuity

- [README document map](README.md#project-documents) is the navigation entry point.
- Keep Current Task to one job and Handoff to a 300–600-word snapshot. Move
  completed history to a dated batch archive, preserving evidence and links;
  do not prepend an endless completed-task log.
- [UX Ideas](docs/UX_IDEAS.md) holds unfinished UX plans as sections rather than
  one file per task. Domain contracts and Athena guidance remain separate owners.
  Saving a proposal does not approve implementation or change an existing rule.
- [Archive index](docs/archive/README.md) covers historical batches. Open relevant
  snapshots only. Archived approval is not authority to resume a task.
- Correct current summaries from source and dated evidence. Preserve historical
  configurations/results as dated evidence, not claims of fresh verification.

Use the shared [session-start checklist](docs/DEVELOPMENT_WORKFLOW.md#session-start)
and [handoff checklist and template](docs/DEVELOPMENT_WORKFLOW.md#session-handoff).
The workflow also defines [document responsibilities](docs/DEVELOPMENT_WORKFLOW.md#document-responsibilities).

Historical handoffs and archives are evidence, not current authorization.
Flag conflicts with current authorities and ask about unresolved decisions.
A recorded bug is not permission to edit. Mark it fixed only after verification;
if verification is blocked, record the gap and remind the developer.

## Circle OS product rules

- Circle OS is a lifestyle reflection system, not a productivity dashboard.
- Today receives input. Vision helps the person notice the life they are
  living, the life they want, and the uncertain space between them.
- Athena observes and asks clear questions. Athena does not prescribe a life.
- Athena's intended role includes personal feedback, motivation, and reflection
  on goals and behavior. Ground these in the user's evidence and choices.
- Use simple language a fourth grader can understand.
- Never invent evidence about a person. Mark inference as inference.
- Preserve local-first behavior. Keep phone data safe before server sync.
- Imprint onboarding replaces old Day One entry where enabled. Preserve published old
  versions, unfinished runs, completed access and records until the replacement's
  reviewed implementation/migration. Public signup target does not authorize
  activation or public rollout.
- The current delivery goal is a web MVP for friends and family. iOS/Android
  and Supabase-backed personalized Athena are the long-term direction.
- The invited friends-and-family web test includes accounts, safe sync and
  Imprint onboarding in English under `docs/ROADMAP.md`. Paid membership,
  live Athena, Burmese UI translation and the Supabase upgrade for hosted
  backups are planned for after this test. Audit existing prepared content separately.
- Fix data-safety and blocked launch journeys before dependent expansion.
  Broad optimization remains deferred; each approved slice follows code, test,
  fix, verify, measured optimization when justified, then test and verify again.
  Follow `docs/DEVELOPMENT_WORKFLOW.md` and the ordered `docs/WORK_PLAN.md` queue.
- One user has one profile. Do not edit generated profile state or day data by
  hand unless the task explicitly requires that workflow.

## Design rules

- All errors use the shared top Feedback bar, including validation and failed
  writes. Focus the affected field when useful; do not duplicate an inline error.
  The approved Protocol implementation applies this now; the app-wide audit is
  a separate task. Setup/editing Protocol frames are content-sized by approval;
  its running view retains the focused minimum.

- Preserve the Circle identity: Whole. Human. Alive.
- Use Geist inside functional app surfaces. Use Cormorant Garamond only for
  outer editorial headings.
- Use Bone, Ink, Orange, and Charcoal from `app/brand-system.ts`.
- Mobile is the primary experience. Use comfortable gutters and at least 44px
  touch targets.
- An App Box is the stable frame. Pages move inside it. The frame must not jolt,
  flash, or expose gaps during a swipe or resize.
- Reuse the shared Page anatomy: Header, Heading, Main Body, Sub Body, Footer.
- Main Body receives roughly two parts of body space; Sub Body receives one.
  On Cover, Note and Thoughts that weight is where the eye lands, not reserved
  space: an empty Sub Body costs nothing and the App Box stays at its default.
- The six opened tools and their supporting views share one focused full-page
  minimum and 24px content anchor, with natural downward growth. Other compact/
  chapter contexts retain their existing shared minimum/tokens. Empty and short
  Pages rest equally within their context; do not restore retired writing caps.
- Opened tools stay on the chosen Page. The retained legacy Today Note/Thoughts
  context may turn after its guarded idle dwell; two-page facts/jokes may turn
  within a Line. Journeys, Chapters, histories and pending publications never
  rotate. Follow the Page standard's scoped idle-rotation rules.
- One Page has one main action. Do not add decorative controls or explanatory
  words without a clear purpose.
- Motion is calm and meaningful. Existing page travel remains quick; only a
  genuinely new cover receives the slower staged reveal.
- The installed Taste skills are references, not authority. They may improve
  craft, but they must not override this file, `DESIGN.md`, the Page standard,
  or established Circle OS behavior. Follow the existing design system by default
  and select additional design skills for a specific task need. Their instructions
  must not introduce unrequested styling, animation, or redesign work.

## Implementation rules

### Prevent design and interaction drift

- Blanket form selectors must not flatten titles, primary wording and supporting
  text into one style. Map each field and placeholder to its semantic Design role.
- Replace native disclosure markers when Design specifies a shared chevron.
  Verify its side, spacing and collapsed/expanded states against the reference.

The Timetable audit on 2026-12-27 found that shared-component reuse alone did
not establish consistency: nested padding doubled the inset, broad prose/mobile
CSS overrode action typography, and independent edit/navigation paths lost draft
fields or selected dates. Passing narrow journeys missed these combinations.
See the dated root-cause record in `docs/USER_JOURNEY_TESTING.md`.

- Before implementing a new or changed surface, include a short contract map in
  the reviewed proposal: the applicable Design/Page rules, an existing reference
  surface for each relevant role, the shared components/actions to reuse, and
  who owns padding, typography, targets, focus, dismissal and navigation state.
  Inspect the reference's source and rendered behavior; do not rely on resemblance.
- Give each layout concern one owner. A shared panel's padding must not be added
  again by its child. Use existing role tokens and controls before writing local
  replacements. Reusing a wrapper without its focus, closing, draft and action
  lifecycle is incomplete reuse. Explain any necessary local departure before
  implementation and obtain approval for a changed design rule.
- Trace the winning CSS, including ancestor selectors, mobile media queries,
  import order and `!important` declarations. A correct local declaration is not
  proof of the rendered result. Verify reading, editing and placeholder metrics
  by their semantic role; a task action must not inherit a prose-field rule.
  Existing screens may also contain defects: Design remains the authority, and
  copying a mismatch or rewriting Design to match accidental CSS is not a fix.
- Check efficiency before adding controls: expose required input when needed,
  keep optional settings collapsed, and omit irrelevant/locked choices. A Save
  must account for every editable field, including combined edits; never silently
  ignore proposed words, times or dates. Close/reopen must recover all promised
  draft fields. Carry selected item/day/week and return focus across tool handoffs.
- Before calling the changed surface ready, compare it with its reference in
  the browser and measure the affected computed type, visible inset and effective
  targets using compiled production CSS. Cover its relevant editor, empty/error,
  selected/disabled and dismissal states; add the narrow width when wrapping or
  mobile rules differ. Include a focused combined-field save/recovery check and
  a non-default-date handoff when those paths exist. Name each invariant and the
  observation/assertion that demonstrates it; overflow-only checks, screenshots
  alone, source declarations and build success do not establish design parity.
- Follow the workflow's smallest-useful-check and stopping rules. This gate does
  not mandate a whole-app audit for each feature; shared-engine changes still
  require their affected-consumer matrix. Report functional, design/interaction,
  and device/release evidence separately, with unmeasured states explicit. Do not
  generalize a passing selected journey into whole-feature consistency.

### Existing implementation requirements

- Expand the existing product instead of creating a disconnected replacement.
- Reuse existing App Box, Page, gesture, edit, persistence, and transition
  engines before adding feature-specific behavior.
- Keep legacy identifiers until there is an explicit migration plan.
- Do not put API keys or private vault paths into client bundles.
- Use `apply_patch` for intentional source edits.
- Do not deploy unless the user asks to publish or keep the live site updated.

## Working agreements

Codex handles implementation, review, and verification. The developer decides
the product and approves changes. Codex's review is advice with reasons, not
permission to change the agreed scope.

### Before starting

- Follow the shared session-start checklist, including Git status and history.
- Read nearby uncommitted changes before editing. If they conflict with the
  task, stop and explain the conflict instead of resolving it alone.
- Read the owning document and relevant decision before changing an area.
  If a decision has a written reason, explain any disagreement to the developer.

### While working

- Stay inside the task. An unrelated improvement noticed on the way belongs in
  the report, not in the diff.
- Never `git add -A` or `git commit -a`. Stage the paths you actually changed,
  so half-finished work from the other agent is not swept into your commit.
- Do not rewrite history that has been pushed, and do not force-push.
- Preserve pre-existing working-tree changes and leave your edits reviewable.
  Stage or commit only when the developer explicitly asks. Report uncommitted
  and untracked work; never discard changes to force a clean tree.

### What to prepare for handoff

Use the shared handoff checklist and template. Include actual verification,
unverified work, touched invariants and measurements, remaining uncertainty,
and the next action. Give a commit range only when commits were made.

### Invariants that need measuring, not reasoning

These were each established by finding a real defect. Changing one is allowed;
changing one by accident is the failure mode.

- **App Box geometry.** Shared tokens own the minimum and forehead within each
  current context. The six opened tools/supporting views use the focused
  full-page floor and 24px anchor; compact/chapter contexts retain existing
  shared rules. Main grows downward from its anchor, never centres by line
  count. For local geometry/type/gap changes, measure the affected views and
  states. Changes to shared geometry/type tokens, Page layout or frame engines
  require the cross-tool matrix, including Note, Deep Thoughts, Habit and
  Protocol heights and foreheads. Choose widths under the workflow's check
  selection rules. Empty/short Pages match within their context; real content
  grows without a nested tool scroller. Record deliberately replaced geometry
  and distinguish measured contexts from those outside the change.
- **Give versus ask.** Content that gives is unrationed; content that asks stays
  rationed. A Line never acquires a run, version, cooldown or completion. Before
  raising any chapter budget, check supply rather than raising the number.
- **Chapter versions are immutable.** A published `id@version` never changes its
  content. Change means a new version, because a finished run still renders the
  pages it was answered on.
- **Athena's editions accumulate.** A reading is dated and immutable. A morning
  that says the same thing publishes nothing. Only authored prose becomes an
  edition; derived observations may stand in on screen but never be published.
- **Local-first persistence.** The phone keeps evidence until the server
  acknowledges a revision. A clearing edit writes a dated empty value rather than
  removing a record, or an older server copy restores it on merge.
- **Current versus planned AI.** The current phone consumes prepared Athena
  content and performs local calculations. The target includes server-side AI
  with authorized Supabase evidence access. Do not assume a provider, credentials,
  live inference, or database access exists before implementation and verification.
  The model never receives database administrator credentials.
- **The Circle day starts at 06:00.** Anything recorded before then belongs to
  the finished day.

### What an agent does not decide alone

- Visual language — colour, typography, brand. Changes require the developer's
  explicit approval and must follow the established design references.
- The ratios and budgets that shape how the app feels. They are guesses awaiting
  lived use, and the developer is the only one using the app.
- Athena's philosophy. The wisdom and practice libraries are the developer's
  writing.
  An agent may build the structure and leave the positions empty.
- Deploying. Do not publish unless the developer asks. The developer ships to
  `main` with a fast-forward, because they are the only user until v1.

## Verification and handoff

Use the workflow's [check selection](docs/DEVELOPMENT_WORKFLOW.md#choosing-checks)
and session-handoff checklist. Run the smallest useful checks that verify the
approved change. Preserve the invariants above and report any verification gap.
Stop when the selected checks demonstrate the intended behavior and relevant
risks are covered. Broader runs need a named reason or release requirement.
Keep detailed evidence once in its owning record and link from summaries.

Review the final diff against the agreed behavior for disagreements, regressions,
and missing verification. Report observed results, remaining gaps, and short steps
the developer can use to review the result.

