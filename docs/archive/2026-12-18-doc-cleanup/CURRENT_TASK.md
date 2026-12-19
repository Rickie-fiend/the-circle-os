<!-- Historical snapshot before the approved 2026-12-18 cleanup; not current authority. -->

# Current task

## Consolidate planned UX work — 2026-12-18

**Status:** documentation-only consolidation requested by the developer. The
shared [UX ideas](../../UX_IDEAS.md) file now holds the
[consistency and efficient-entry discussion](../../UX_IDEAS.md#app-wide-consistency-and-efficient-entry--2026-12-18)
and the full
[History and Trash redesign discussion](../../UX_IDEAS.md#history-and-trash-redesign--2026-12-18).
The separate History/Trash planning file was removed after moving its contents.

Consistency/title placement, focus behavior and enforcement recommendations
remain proposals. History/Trash retains its confirmed preferences, suggestions,
bounded review evidence and unresolved recovery choices. Keep future unfinished
UX plans as sections in the shared file. Earlier Athena planning and task evidence
below are preserved. No application, personal-state, schema or hosted changes.

**Next action:** resume the chosen UX discussion and settle its open choices
before requesting a concrete implementation scope. Implementation remains on hold.

## Athena skill skeleton and improvement process — 2026-12-14

**Approved scope:** developer requested implementation of the reviewed plan:
two provider-independent skill packages with focused references, synthetic manual
evaluations, reviewed improvement workflow and owning/continuity document updates.
Documentation only; no runtime integration, provider choice, allowance, collection,
staging, commit or deployment. Existing planning changes were preserved on main
at fff023d.

**Completed:** [core](../../athena/skills/athena-core/SKILL.md),
[Burmese skeleton](../../athena/skills/athena-burmese/SKILL.md),
[evaluations](../../athena/EVALUATION.md) and [improvement process](../../athena/IMPROVEMENT.md).
Foundation, analytics, Product, Architecture, record contract and Decision Log
now distinguish the agreed plans from current runtime and older target contracts.
First greeting, gradual personalization/humor, grounded previews and separate
opt-in quality review are recorded. Free AI access remains undecided.

**Verification:** git diff --check passes. A read-only Node v24.22.1 check using
installed js-yaml validates both skill frontmatters and checks new-file whitespace,
local link targets and supplied heading anchors, including added links in tracked
documents. The packaged Python validator could not launch through the installed
WindowsApps alias; no dependency installation was needed for the Node fallback.
All model-execution cases are explicitly not run. Burmese guidance/examples need
developer authorship and review; structural validity does not establish quality.

**Next action:** developer reviews the core draft and supplies Burmese/Myanglish
examples and mixed-language/output-script decisions. Provider-based tests and
runtime integration need separate reviewed scope. See the current
[handoff](../../SESSION_HANDOFF.md); earlier task evidence below is retained.

## Save Athena foundation and separate analytics direction — 2026-12-14

Developer approved saving the planning discussion after leaving Plan Mode, with
content-free usage analytics in a separate file. Saved
[Athena foundation](../../ATHENA_FOUNDATION.md) and [Product analytics](../../PRODUCT_ANALYTICS.md).
These distinguish working decisions, earlier contracts, proposals and open choices;
they authorize no product implementation or deployment. Existing main history and
prior task evidence below are preserved. Documentation-only verification is recorded
in the final chat; no runtime check is claimed. Next: in a new chat, read the Athena
handoff and refine the first introduction/preview against actual onboarding fields.
Provider, memory, allowance and integration decisions remain open. No staging or
commit is part of this task.

## Commit and push verified Today/Week work — 2026-12-14

Developer explicitly requested committing every outstanding change and pushing main to Rickie-fiend's Circle OS repository. Confirmed destination is the existing fork remote, https://github.com/Rickie-fiend/the-circle-os.git, main. Fetched fork/main matches local base 7e05c50. The release package includes all 37 reviewed tracked/untracked paths, including the already tracked debug.log (browser warning lines), earlier approved Today/Week work and owning records. No credential patterns were found in the reviewed paths; no ignored secrets/runtime state are included.

The final source already passes the production Webpack build/Vercel TypeScript, scoped lint and latest eight-case compiled menu/geometry selection documented below. Additional pre-commit model selection passes 45/45 across Today, Routine schedule/Imprint and Week planning/history/refinement/review. Whitespace passes. No new runtime verification of physical phones, actual owner data or live multi-device sync is claimed; full historical-suite coverage remains open. Existing verification details are retained in USER_JOURNEY_TESTING.md and the snapshots below.

Git commit/push is authorized; the resulting commit and remote-SHA verification are reported in the chat. No separate deployment command or hosted configuration change is part of this request. Next: developer reviews main on the fork and carries forward the recorded phone/live-sync acceptance gaps.

## Smaller Week menu and actual backdrop blur — 2026-12-14

Developer approved 16px menu labels, white This week return action, 180px width and native-popover glass. Implemented locally on main at 7e05c50 with existing uncommitted/untracked work preserved; no staging, commit or deployment. Week's menu now renders in the browser top layer so the shared 12px glass blurs Week content behind it. Escape restores trigger focus, outside click and repeated trigger click dismiss cleanly, filter controls remain usable, and scroll/resize update the popup position. This week retains the accessible Return to this week name. All rows retain 44px targets; existing filter-state colors/grouping remain.

Verification: installed Node runs `node_modules/next/dist/bin/next build --webpack` successfully including Vercel TypeScript; scoped ESLint for week-planner passes. Compiled selection `Compact Week menu and inline Today return|tool consistency` passes 8/8. At 320/360/390/416/1024px: 180px width, 16px labels, 44px rows, white one-line This week, top-layer visibility, no overflow, fixed positioning at the existing 24px right/68px top anchors, navigation and all three dismissal routes pass. Rendered 390px blur-on/blur-off comparison differs in 18,813 color channels; the final screenshot confirms Week content is blurred beneath the menu. Full-tool matrices at 360/390/416px retain 24px anchors, 660px short-tool floors, 600ms growth and natural Log/Week growth without overflow. Known ResizeObserver notices recur; whitespace passes.

The preceding audit found an active 12px filter in the nested menu, yet sharp Week content remained behind it. A temporary top-layer diagnostic demonstrated the visual correction before source editing. No opacity, blur-strength, data, schema or sync-gate change was needed. No additional measured optimization was warranted. Design/Page/Today owner and decision record updated. Gaps: physical phone/browser-engine and actual owner-account acceptance remain; no new live-sync or whole-suite verification is claimed. Next: developer refreshes localhost Week and reviews compact text and visible glass blur.

## Compact Week menu, bold ranges and inline Today return — 2026-12-14

Developer approved the combined visual/navigation scope. Local implementation on main at 7e05c50 preserves all preceding uncommitted/untracked work; no staging, commit or deployment. Week's menu uses shared App Box glass with 200px width, 16px side/8px vertical padding and the existing responsive cap, grouping and 44px controls. Both date ranges are 16px/700. Today's calendar-dot return shares the navigation row, appears only outside the current week, and returns to the actual Circle day. No separate return row remains; ranges wrap inside the middle group on narrow screens. Existing Today/Week destinations, filters, records and tool geometry remain.

Verified: installed Node runs `node_modules/next/dist/bin/next build --webpack`, including Vercel TypeScript, successfully. Scoped ESLint for day-rail/week-planner passes. Compiled selection `Compact Week menu and inline Today return` passes 5/5 at 320/360/390/416/1024px; three full-tool matrices pass at 360/390/416px. Checks cover 16px bold ranges, exact 24px painted arrow insets, 44x44 return target, no overflow, return selection/disappearance, Week navigation, 200px menu sizing/responsive cap, padding, rendered 12px glass blur/window background and absolute menu anchors (24px right/68px top). Matrices retain 24px anchors, 660px short-tool floors, 600ms growth and natural growth/no overflow. Today 320px and final Week 390px screenshots inspected. Whitespace passes.

Intermediate checks caught a narrow-menu width assumption and screenshot review caught the shared window class changing popup positioning; explicit absolute positioning restores the overlay. A measurement assertion also incorrectly subtracted a nonexistent border; corrected to read actual computed border widths. Rebuilt and reran the focused five-width journeys after the fix; no geometry/style changes followed the passing matrices. Known ResizeObserver notices recur. No measured optimization justified unrelated changes.

Design, Page standard, Today/Week owner and decision record updated. Physical-phone/native-browser review, live account/sync and full historical-suite acceptance remain outside this synthetic selection. Next: developer refreshes localhost /os/today and reviews the inline return and Week menu.

## Today title, colors and visible-edge alignment — 2026-12-14

Developer approved 28px bold Note preview title/18px regular body, Bone Log activity and shortcut words, tighter 16px shortcut labels, and 24px visible checkbox/pin insets while retaining 44px targets. Implemented through Today-scoped CSS; no shared-tool styling, data, pin/completion behavior or sync changes. Main at 7e05c50; prior uncommitted/untracked work preserved. No staging, commit or deployment.

Production `node node_modules/next/dist/bin/next build --webpack` passes including Vercel TypeScript using the installed Node executable. Compiled browser command with installed Playwright cache: `CIRCLE_PRODUCTION_CSS=1 node --test --test-name-pattern='Today visible edges|tool consistency' tests/writing.browser.mjs` passes 6/6. At 360/390/416px both visible edges measure exactly 24px from the inner frame border; both targets remain 44x44px. Checks confirm title/body sizes, Bone activity/menu text, 16px labels and contiguous 44px menu rows. Full six-tool/supporting-view matrices retain 24px anchors, 660px short-tool floors, 600ms growth and natural Log/Week growth without overflow. The 390px screenshot was visually inspected. Whitespace passes.

First compiled visual run confirmed correct edges but caught a stronger shared button font rule overriding the menu size; corrected the scoped selector, rebuilt and passed the complete six-case rerun. No further measured optimization was warranted. Owning Design/Page/Today references and decision record updated. Physical-phone appearance and actual-owner review remain; no new live-sync or whole-suite verification is claimed. Next: developer refreshes localhost /os/today to review the visual changes.

## Today save freeze and recovery corrections — 2026-12-14

Developer explicitly approved the four-bug scope after a read-only synthetic audit. Fixed locally on main at 7e05c50 alongside preserved pre-existing uncommitted/untracked work; no staging, commit or deployment. Today now registers acknowledgement before React updater replay, uses one stable prepared revision timestamp, skips unchanged item revisions, separates accepted saves from draft cleanup and restores focus after Save/Close/Escape. A recovered draft already applied to the saved item opens against the current base. IDs, schedules, links, completion snapshots and local-first acknowledgement remain; no visual, schema or hosted change.

Verified: installed Node executable runs `node_modules/next/dist/bin/next build --webpack` successfully including Vercel TypeScript. Scoped ESLint passes with the existing unused-underscore shell warning. Compiled browser selection `Today save acknowledgement regression|Today efficient preview|Today shortcut destinations|tool consistency` passes 9/9. New task/habit cases each repeat five normal-motion Strict Mode saves, verify unchanged timestamps and focus, inject draft-cleanup failure and reload. A further compiled forced-local-write failure/retry/reload case passes 1/1. Three-width matrices retain 24px anchors, 660px short-tool floors, 600ms growth and no overflow. Known ResizeObserver notices recur; injected storage errors are expected. Whitespace passes.

Owning architecture, record/Page contracts, decision log and bug/journey records updated. No measured optimization justified unrelated changes. Gaps: physical phone/native keyboard, actual owner account, Imprint setup and live multi-device sync remain unverified by these synthetic checks; the full historical suite was not run. Next: developer refreshes localhost /os/today and confirms task/habit editing on their account.

## Efficient Today and inline editing — 2026-12-14

Developer approved the revised preview/navigation/editing proposal and repository-document updates. Implemented locally on main at 7e05c50 alongside preserved pre-existing changes; no staging, commit or deployment. Today now has a Home-position ellipsis for six tools, tappable section headings, adaptive action/cue rows without repeated type labels, inline action/cue editors with recoverable proposals, a counted Done disclosure/Undo, and current-hour/recent-record Log preview. Existing schedules, IDs, links, completion snapshots, pins and Circle-day attribution remain.

Production Webpack/Vercel TypeScript build and scoped lint pass (the existing unused-underscore warning remains); day models pass 3/3. Compiled-CSS browser run passes 7/7: three edit/draft/Undo widths, six shortcut destinations/stale proposal recovery, and full shared-tool matrices at 360/390/416px. Short-tool floors remain 660px with 24px anchors, 600ms growth and no overflow. Screenshot reviewed; cue color and shortcut shape corrected before that run. Known ResizeObserver notices recur. Final legacy-save/tab-order corrections pass a rebuilt production/Vercel TypeScript check, scoped lint, 3/3 day models and the focused compiled browser rerun (4/4). See USER_JOURNEY_TESTING.md for evidence and limits.

Gaps: physical-phone/native keyboard, real-account Imprint setup acknowledgement and live multi-device sync are not newly verified. Existing general TypeScript cloudflare:workers resolution issue remains outside the passing Vercel build. No measured performance issue justified further optimization. Next: developer localhost/phone review of /os/today.

## Week date target, menu and day navigation — 2026-12-13

Approved follow-up implemented locally: one full weekday/date picker button with native editable-field fallback; History/Show all white, divider and 12px-indented tight filter group; day labels open their selected date in Today and +N more retains task expansion. Existing records, drafts and earlier uncommitted work preserved on main at 7e05c50. No staging, commit or deployment.

Production build/Vercel TypeScript, focused lint and whitespace pass. Three compiled shared-tool matrices pass at 360/390/416px; the corrected focused Week journey passes 1/1, including both date-text regions, keyboard dispatch/fallback, menu measurements and exact selected-day navigation. Native dispatch is stubbed for the check; real phone picker appearance/selection remains for developer review. Measured 24px edges, 44px task/filter rows, shared 660px short-tool floors and no overflow remain. Menu screenshot inspected. [Evidence and limits](../../USER_JOURNEY_TESTING.md#week-date-target-menu-and-day-navigation--2026-12-13). Next: developer localhost/phone review; known ResizeObserver notices, full historical-suite and live-sync limits remain. No measured optimization justified unrelated changes.

## Week shared panels and alignment — 2026-12-13

Approved bottom Add task/shared add-edit panel slice is implemented and locally verified. Two top rows retain Back/ellipsis and week navigation; History/Return to this week live in the menu. One Save changes accepts wording/day together with stale-base checks; Close retains proposed edits and create drafts. Task rows have 44px pitch and +N more sits beneath task previews. All measured header/navigation/menu edges are 24px. First day begins at 161px rather than about 306px in the other-week audit.

Production build/Vercel TypeScript, scoped lint (existing shell warning only) and whitespace pass. Final compiled browser selection passes 4/4, with a further focused draft-reload rerun passing 1/1. Three-width matrices preserve 24px anchors, 660px short-tool floors, shared motion and no overflow; the bottom Add face is 52px with 24px side rims. Page/edit screenshots inspected. [Detailed evidence and limits](../../USER_JOURNEY_TESTING.md#week-shared-panels-and-alignment--2026-12-13). Pre-existing uncommitted work on main at 7e05c50 preserved. No staging, commit or deployment. Next: developer localhost and physical-phone/native-date-picker/keyboard review. Live multi-device and full historical-suite coverage remain open. No measured optimization justified more changes.

## Compact Week planning and visibility — 2026-12-13

Approved local follow-up implemented and verified: one Add task/Done session, day selection/expansion, three-item previews and account-separated ellipsis visibility options matching the password eye (white shown, Orange hidden). Regular single-line day labels replace Today suffix/repeated captions/empty messages/per-day Add buttons. Drafts, existing task IDs and Previous goals remain intact.

Production build, Vercel TypeScript, focused lint and whitespace pass. Final compiled browser checks pass 4/4, including continued typing focus, label/baseline/menu measurements, drafts/quota/reload, preview gates, filters and the 360/390/416px shared-tool matrix. Shared anchors/floors remain 24px/660px; empty Week grows to about 754.91px. Final screenshot inspected. [Full evidence and limits](../../USER_JOURNEY_TESTING.md#compact-week-planning-and-visibility--2026-12-13). Existing uncommitted work on main at 7e05c50 preserved; nothing staged, committed or deployed. Next: developer localhost/phone-keyboard review. Full historical browser-suite and live-sync acceptance remain outside this selection. No measured optimization justified more work.

## Week planning — 2026-12-13

Developer approved local implementation, focused verification and owning-document updates. Main Week now provides seven inline day sections, per-day draft recovery, task wording edits and one-time date changes using existing IDs and task sync. History → Previous goals retains old goal/step management with a week selector; no record conversion/deletion or deployment. All pre-existing uncommitted work on main at 7e05c50 is preserved.

Verified locally: production build/Vercel TypeScript and whitespace checks pass; focused models pass 25/25; scoped lint has zero errors and the existing underscore warning. Final compiled browser selection passes 4/4: multi-day creation, wording/date changes with stable identity, quota recovery, reload and Previous goals access, plus six-tool matrices at 360/390/416px. Anchors/floors remain 24px/660px; Week grows naturally. Refreshed screenshot inspected. [Evidence and limits](../../USER_JOURNEY_TESTING.md#week-inline-planning--2026-12-13). Physical-phone/native-keyboard and live sync review remain open; the full historical browser suite was not run and still has retired Goal-creation paths. Next: developer localhost review and visual tweaks. No measured optimization justified unrelated changes.

## Log header grouping and filled Close-X departure — 2026-12-13

Final verification complete: production build/Vercel TypeScript, scoped lint, whitespace and 17/17 compiled browser checks pass. Three-width Close-X motion varies below 1px and retains drafts; shared header gap measures 16px. Routine and full-tool matrices preserve geometry (24px/660px). Updated Log screenshot inspected. [Evidence](../../USER_JOURNEY_TESTING.md#log-header-grouping-and-filled-close-x-departure--2026-12-13). Next: developer localhost/phone keyboard review; nothing committed or deployed.

Approved local changes: ×/hour share a header with 16px gap to Activity matching Task; preview hours 16px/700 and Now removed. Reproduced ongoing growth during Close-X departure (~112px); shared CreationPanel freezes current height/cancels growth and guards resize/viewport callbacks, with latest close callback avoiding animation restarts. Source close/draft-retention and picker/save checks pass. Build/compiled results are recorded in the dated journey entry. Existing uncommitted work preserved; no staging, commit or deployment. Next: developer localhost and physical-keyboard review.

## Ink popup, baseline alignment and Log Saving freeze — 2026-12-13

Full compiled selection passes 12/12: five baseline widths, three full-tool matrices, popup/Strict Mode save and error/retry cases. Shared anchors/floors remain 24px/660px. Final Done correction passes its rebuilt production/Vercel TypeScript and focused 2/2 compiled recheck; Done right inset and wheel-row alignment measure within 1px. Rendered screenshot inspected. See [evidence](../../USER_JOURNEY_TESTING.md#ink-popup-alignment-and-log-saving-freeze--2026-12-13). Next: developer original-account/phone review.

Approved scope implemented locally: Ink writing fields; compact 184px Ink popover on the right, Done right, both selected Hour/AM-PM Orange and rows aligned; Today heading/actions share first text baselines. Strict Mode reproduced Log data appearing while Saving/modal stayed pending. The fix matches the written slot signature rather than replayed day object identity; failed writes roll back only that slot. Source regressions pass pending-save recovery, repeated occupied-hour saves, selected-row alignment, narrow baselines and forced local failure/retry/reload. Final build/compiled evidence is in the dated journey entry. Existing uncommitted work is preserved. Next: developer localhost/original-account/phone review. No staging, commit or deployment.

## Charcoal capture, growth and Log picker — 2026-12-13

Verified: final production build/Vercel TypeScript, scoped lint, whitespace and 11/11 compiled browser cases pass. Observed height animation is 600ms; shared matrix retains 24px anchors/660px short-tool floors. Rendered picker screenshot inspected. See [evidence](../../USER_JOURNEY_TESTING.md#charcoal-capture-growth-and-log-picker--2026-12-13). Next: developer localhost/phone review.

Approved scope implemented: Charcoal fields/Bone text, padded automatic growth through shared CreationPanel/animateFrameHeight, 600ms timing supplied to overview capture, persistent Add activity below rows, occupied-hour moments, compact separate glass picker with only selected Hour Orange, Bone AM/PM and no duplicate top time while open. Source browser check passes actual growth/color/spacing and occupied-hour behavior. Final build/compiled checks are recorded in the dated journey evidence. Prior uncommitted work preserved; no commit or deployment. Next: developer localhost/phone review.

## Quick capture and Notes cards — 2026-12-13

Additional compiled quota/read-error and future-task recovery checks passed 2/2; total final selected browser coverage is 13 passing cases across two runs. Developer phone/keyboard review remains the next action.

Approved implementation: Bone preview dates; optional Note Title/required Body; auto-retained drafts and Close/Save without captions/Cancel/Keep draft/resize handles; Log hour picker with shared Hour/AM-PM wheels; content-sized Notes cards with pin-only button styling. Build/Vercel TypeScript, scoped lint (existing shell underscore warning), whitespace and 11 compiled browser cases pass. Old body-only drafts remain readable; occupied Log slots reject rather than overwrite. Prior changes remain uncommitted/unpublished. Next: developer localhost review, especially phone keyboard and time control. Detailed results are in the dated journey entry.

## Today header, type and direct Note entry — 2026-12-13

Approved changes implemented: remove Today/full selected-date headings and Week →; range opens Week without added animation, arrows use 24px app-screen insets and 44px targets; calendar-dot returns from another week; box headings 28px/700, section links 16px/700, range 16px/400. Direct preview Note entry selects editor without a mount-effect fade. Build/Vercel TypeScript, scoped lint, whitespace and all 11 final compiled browser cases pass. Full-tool anchors/floors remain 24px/660px. Earlier work remains preserved on main at 7e05c50. See [journey evidence](../../USER_JOURNEY_TESTING.md#today-header-type-and-direct-note-entry--2026-12-13). Next: developer localhost/original-account review; no staging, commit or deployment.

## Today glass, white Note titles and pushpin — 2026-12-13

Approved correction implemented locally: shared diagonal glass wash and prefixed blur on Today sections; Bone collection/opened-note titles including “Untitled”; clean outline pushpin centered in 44px targets. Build/Vercel TypeScript, scoped lint, whitespace check and five compiled-CSS browser cases pass, including the three-width six-tool matrix. Existing 24px anchors/660px short-tool floors remain. See [journey evidence](../../USER_JOURNEY_TESTING.md#today-glass-white-note-titles-and-pushpin--2026-12-13). Next: developer review at `http://127.0.0.1:3000/os/today`; phone appearance remains open. No staging, commit or deployment; all preceding work preserved.

## Implement seven Today localhost follow-ups — 2026-12-12

The developer explicitly approved the seven-item proposal, including code, focused checks and owning documents. Local changes match Notes glass, retain completion rows for 300ms, use Bone header/note words, share Routine’s rising creation frame, replace Note menus with direct pin toggles and remove Today’s bottom labeled links. Close/Escape retain quick drafts; destination, local acceptance/retry and account isolation remain. Existing uncommitted work is preserved on main at 7e05c50. No staging, commit, deployment or hosted change.

Local implementation is verified with the production build/Vercel TypeScript, scoped lint, 34 model checks and 18 selected compiled browser cases (17 passed together; the offline Note retry case passed on isolated rerun). All three tool matrices retain 24px anchors and 660px short-tool floors. Rendered Notes/Today blur and intermediate completion frames pass. See [journey evidence](../../USER_JOURNEY_TESTING.md#seven-today-localhost-follow-ups--2026-12-12) for failures, fixes, measurements and limits. Next: developer visual review; physical-phone/native-keyboard and live recovery acceptance remain open. No publication.

## Record Today localhost review follow-up — 2026-12-12

The developer requested recording the next tasks, without implementing them in this turn. The exact seven requests are in [UX ideas](../../UX_IDEAS.md#next-tasks-from-localhost-review--2026-12-12), and WORK_PLAN.md makes them the next queue. Current local corrections remain under review: material, immediate checkoff removal, Orange note words, creation-panel consistency, pin menus and navigation need the requested follow-up. Next: inspect the Notes material and Routine animation/creation engines, then present the concrete code/test/document scope for approval. Documentation-only capture; no new runtime verification or app change is claimed.

## Today and Week review corrections — 2026-12-12

Developer explicitly approved the complete review proposal. Local corrections cover task layout, composer recovery/read errors, Log preview filtering, Week entry/date context and shared visual controls. Production build and Vercel TypeScript pass; model checks pass 52/52, compiled browser checks 12/12, and the final typography/geometry rerun passes 8/8. Scoped lint has zero errors and the existing warning. Next: developer visual review; physical-phone/live acceptance remains deferred. No staging, commit or deployment. Preserve all preceding uncommitted work. See the dated review-corrections entry in USER_JOURNEY_TESTING.md.

## Interactive Today and Week — 2026-12-12

**Approved:** Implement the reviewed [Today/Week design](../../TODAY_WEEK_REDESIGN.md), including code, focused checks and owning records. Device-local pins, explicit past/future note attribution and expandable existing Goals are confirmed. The previous phone/release queue is deferred at the developer’s request.

**Local candidate:** Selected-day rail; compact task/Note/Log sections; direct current-day completion/Undo; inline task/Note/current-hour activity saves; account-separated local drafts and pins; note preview selection and exact-note entry; seven-day Week overview, eligible one-time task moves, existing goal editing and history. No backend field/migration, remote settings, commit or deployment.

**Verification:** Complete for this local scope: 52/52 focused model cases, 21/21 selected compiled-CSS browser cases (18 in the main run plus three disclosure-aware history reruns), Next Webpack production build and Vercel TypeScript pass. Scoped ESLint has zero errors and only the existing unused-underscore warning. [Journey testing](../../USER_JOURNEY_TESTING.md#today-and-week-redesign---2026-12-12) records evidence and limits.

**Next:** Developer review of the local candidate and compiled screenshots. Work remains uncommitted and unpublished; physical-phone/live recovery acceptance remains deferred. Earlier entries below retain their original delivery and approval history.

## Deliver reviewed changes to main - 2026-12-12

The developer requested stopping localhost servers, committing/pushing all
pending work to main, and preserving enabled production features and gates.
Both port-3000/3001 preview process trees are stopped. Delivery targets the
existing tracked `fork/main` (Rickie-fiend/the-circle-os), which owns the live
Ashen deployment. Local .env files and ignored review/build outputs are excluded.
Hosted Production settings were inspected: Imprint onboarding=1, writing
sync=enabled, combined sync=1, Supabase auth and expected production project.
No environment setting or host/auth gate is being disabled. The release combines
the existing name/account/UI/Home/Note work, the explicit experience decision,
Reflect glass correction and balanced birthday wheels with their tests/docs.
Production-enabled build/TypeScript/worker trace, 29 model/gate cases, five
production-setting Auth browser cases, 16 compiled UI cases, 15 compiled app
cases, two sync timing cases and all provider cases (one page-load timeout
passed on isolated rerun) are verified. Scoped lint has only the existing
unused-underscore warning.
**Delivered:** Commit `6e2851f` is pushed to fork/main and Ready on the live
Ashen alias. Home/callback GETs return 200; sync routes reject signed-out
requests, and Imprint's origin/account checks return the expected empty
403/401 denials. Production onboarding, writing sync and combined sync remain
enabled; no host/auth gate was removed. Both localhost previews are stopped.
**Next action:** Developer reviews the deployed app and deferred phone journeys
when ready. This is delivery evidence, not whole-journey/device acceptance.
Verification and subsequent push/deployment evidence are recorded in the
[release entry](../../USER_JOURNEY_TESTING.md#reviewed-main-delivery---2026-12-12).

## Birthday wheel spacing and unclipped years - 2026-12-12

**Requested and completed locally:** Balance Day/Month/Year spacing and show
full Orange/Bold years such as 2026. Reproduced 47.28px text inside a 45.33px
column. A birthday-only layout now provides equal 64px columns, 12px gaps and
tabular numerals in a centered responsive group. Date validation/storage and
the other time wheels are unchanged; all earlier pending work is preserved.
**Verified:** Five compiled browser cases passed at 320/360/390/416/1024px,
including four selected years, invalid/valid leap day, save and Back. Isolated
Webpack/Vercel TypeScript and focused lint passed. The refreshed port-3001
Next preview was checked with 2026 selected; each column measured 64px.
**Next action:** Developer reviews birthday on the existing localhost preview
when ready. No commit, deployment or remote-record/settings change.
[Evidence](../../USER_JOURNEY_TESTING.md#balanced-birthday-wheels-and-selected-year-clipping---2026-12-12).

## Onboarding status choice and Reflect learning glass - 2026-12-12

**Requested:** Keep Are you still doing it? open for Add another experience or
Continue, and investigate the inconsistent learning-page glass.
**Completed locally:** Selecting a status stays on that Page; both explicit
actions require a selection and save before moving. Learning now uses the same
compact App Box as the other Reflect details. A reproduced compositor mismatch
prevented visible Vision blur despite its CSS declaration; settled Reflect
sessions now release that layer just as overview panels do. Learning originally
had one blur owner, not two. Existing text and records are preserved.
**Verified:** Isolated Webpack/Vercel TypeScript, focused lint, three compiled
onboarding cases and seven compiled Reflect/tool-matrix cases passed. Actual
port-3001 onboarding passed both next-step paths in an isolated browser. Detail
boxes measured 346px with one blur owner and nearly identical rendered blur at
360/390/416px. No whole older onboarding-journey or physical-phone certification.
**Next action:** Review the refreshed localhost views when ready: port 3000 uses
current account configuration; port 3001 is the updated test-mode snapshot.
No commit, deployment, sync-timer or remote-record change.
[Evidence](../../USER_JOURNEY_TESTING.md#experience-decision-and-reflect-learning-glass---2026-12-12).

## Offline Note readable snapshot - 2026-12-12

**Local review servers:** At the developer's request, Next development review
is running at `http://127.0.0.1:3000/os/home` using existing local Supabase
sign-in configuration (writing sync disabled). A separate test-mode snapshot
is running at `http://127.0.0.1:3001/os/home`, with standalone onboarding at
`http://127.0.0.1:3001/onboarding-preview`. All three returned HTTP 200 and
their sign-in/name-entry screens loaded in isolated Chromium without page
errors. Test-mode app source was copied to ignored outputs/local-review-test;
it is a snapshot, while port 3000 uses the working source. No delay optimization
was made in this server-start task. Processes are local and may need restarting.

**Approved scope:** Reproduce/fix offline Note instability and measure Note
sync, with focused tests and owning documents. Preserve pending UI work.
**Implemented locally:** Fixed a confirmed provider refresh fault that exposed
empty history/view during a pending same-account read. Retain the accepted
display only under exact-input/current-scope guards; status/action guards stay.
Provider suite passed 17/17 and one synthetic sync baseline passed. One local
fixture measured 167ms local acceptance, 2,271ms acknowledgement and 917ms
fresh-session recovery, including test overhead. These are not live timings.
Full physical-phone cold reload/flicker remains unverified. No sync optimization,
commit or deployment was performed. The explicit offline pending-read regression,
Next Webpack build/Vercel TypeScript and scoped ESLint passed.
**Follow-up investigation:** Local checks are complete. Production-route
service-worker cold restart and offline reload passed at 360px/390px (2/2),
with no disappearing saved Note across four five-second frame selections and
exact text recovered in the editor. Provider regressions again passed 17/17;
isolated Webpack/Vercel TypeScript and scoped ESLint passed. One already-open
receiver case passed: local save 32ms, acknowledgement 858ms, receiver inventory
29,848ms and visible recovery 30,279ms. The unchanged 30-second writing poll
dominates this synthetic local case; it is not a live-phone measurement.
No additional product defect was reproduced or product code changed.
**Next action:** Developer review and phone checks are deferred at their request.
Keep this local candidate ready for separately authorized delivery. Live sync
timings remain needed before choosing a production latency change.
[Follow-up evidence](../../USER_JOURNEY_TESTING.md#offline-note-startup-and-already-open-sync-timing---2026-12-12).
[Evidence](../../USER_JOURNEY_TESTING.md#offline-note-readable-snapshot---2026-12-12).

## Manual review UI follow-up - 2026-12-12

**Active job:** Implement the reviewed account/control/navigation/Home changes,
verify them locally, and record the manual report and planning items. Developer
approval covers code, focused tests and owning/handoff documents. Preserve the
pre-existing single-name onboarding fix and earlier documentation changes.

**Scope:** Account-only 24px phone gutters with centered desktop width; animated
sign-in eye and paired password-setup visibility; four-second notices unless
action/progress is needed; brand Ink primary/choice buttons with shared type,
size and supported haptics; single-choice onboarding save/advance; Orange shadow
removal and quieter header/nav edges; connected Explore with Reflect's rounded
divider; date/greeting moved from Today to Home with a 4px gap.

**Manual report:** Developer reports all checklist tests passed on a phone and
laptop at the live Home URL. Exact build/device/browser/installed-app details
are unrecorded. Two physical phones remain untested. Note offline flicker,
sync delay, Imprint's approximately 100-second wait and the live blur report
remain qualified gaps, not fixes certified by that report.

**Status:** Implemented locally. The production build/Vercel TypeScript, scoped
lint, 11 button-model cases, 11 new compiled UI cases and seven selected
production-setting Auth cases passed. Compiled primary comparisons, Reflect
entry/editing passed across the recorded selections. The final rebuilt matrix
and rapid-navigation selection passed 4/4 after making the header timing
measurement atomic. Documentation links/anchors passed 32/32. Three Routine
creation cases and offline saved-Notes visibility passed. The broader older
onboarding journey stopped at its birthday-wheel assertion, and an older Note
journey stopped at its outdated editor-entry step; neither full journey is
certified. Physical-phone appearance/haptics and the actual Home artwork
handoff remain review gaps. No commit, deployment, remote setting or
personal-record change was made.
The broader Week, Today, dial, Imprint, Reflect shortcut and palette ideas
remain planning items in [UX ideas](../../UX_IDEAS.md#developer-review-ideas---2026-12-12).
**Next action:** Developer review of this local candidate, then separately
authorized delivery and phone review. Investigate offline flicker and measure
sync latency before proposing their fixes.
[Evidence](../../USER_JOURNEY_TESTING.md#manual-review-ui-follow-up---2026-12-12).
Earlier entries below retain their original status and approval history.

## One name question in production - 2026-12-12

**Completed locally:** The developer-approved fix makes production Imprint
onboarding ask for the name once, after password setup, using the Preview path.
The shared hosted-name helper and its two consumers are updated. Four
production-setting and three Preview Chromium checks, 18 Auth/build-gate unit
checks, focused ESLint, TypeScript and a production-configured Webpack build
passed. Existing five-file checklist changes are preserved. No commit, push,
deployment or hosted account change was made.
[Evidence](../../USER_JOURNEY_TESTING.md#one-name-question-in-production---2026-12-12).

**Next action:** Developer review of the local candidate. Delivery requires a
separate request; afterward, run a fresh live invitation through the single-name
path. The live checklist below remains pending and must record the build tested.

## Live production manual verification - 2026-12-12

**Active job:** Verify the deployed invitation-to-Home, password recovery,
two-phone record recovery, offline restart, draft/conflict and account-separation
journeys using the [manual checklist](../../MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12).
All six tests are Not tested, awaiting developer results. Production writing
and combined sync were enabled with app `10dd4cc`; this is recorded delivery,
not a new live verification or whole-journey acceptance.

**Approved scope:** Documentation only in Manual Review Queue, Work Plan,
Roadmap, Current Task and Session Handoff. Save the steps and pending result
table, correct current sync status, and identify the next verification. No
product change, remote setting change, invitation, commit or deployment.

**Acceptance:** The checklist states setup, steps and expected outcomes; pending
tests remain pending; current status distinguishes deployed sync from device
acceptance; historical evidence and the separate release gates are preserved.
Documentation preparation is complete: 22 added local links/heading anchors
resolve, all six pending result rows are retained, and `git diff --check` passes.
Manual execution remains pending; no new runtime verification is claimed.

**Next action:** The developer runs test 1 with a fresh disposable inbox on the
live app, records device/build details, and reports Pass, Fail or Not tested.
Then proceed through tests 2-6. Google sign-in remains a separate future scope.

The sections below retain prior task history and do not change this active job.

## Production sync activation candidate - 2026-12-09

Approved production invitation and reset email copies are saved and verified
after dashboard reload. Repository sources are in `supabase/templates/production-*`.
All 36 Preview function bodies and inspected schema structures match production.
The approved local candidate adds an explicit production sync opt-in and exact
Ashen-host gates while preserving Preview/local pilots. Production migration
`20261209073745 week_goal_completion_sync` is installed and verified using
rolled-back synthetic accounts. Preview was left unchanged at the developer's
direction. Gate/database checks passed 17/17; the selected writing/Chapter/Log
checks passed 66/66; shared-sync Chromium, four Auth browser cases, compiled
production routes, scoped lint, Webpack production build and TypeScript passed.
The developer approved delivery. Commit `10dd4cc` is pushed to fork/main and
Ready on the live Ashen alias. Both Production sync settings are enabled.
Live app/callback GETs returned 200; signed-out Chapter, Log and shared sync
POSTs passed their host gates and returned the expected empty 503 denial.
Next: use a developer-selected test inbox for fresh delivered invite/recovery,
then verify two-phone/offline restoration. Existing release and older-record
compatibility gaps remain open; deployment is not whole-journey acceptance.
[Evidence](../../USER_JOURNEY_TESTING.md#production-email-templates-and-server-readiness---2026-12-09).

## Shared page spacing trial - 2026-12-09

The developer approved trying 24px after the logo bar and between major page
items, then requested committing all pending work and pushing `fork/main`.
The change covers Home, Today, Reflect, Explore, the six tools and
onboarding. Nine compiled-CSS Chromium cases and the source onboarding journey
passed. The resting tool floor is now 660px at 844px screen height. Physical
phone review is next. [Evidence](../../USER_JOURNEY_TESTING.md#shared-page-spacing-trial---2026-12-09).

## Remove app outlines - 2026-12-09

The developer requested removing all Orange and Bone outlines, including
keyboard focus indicators. The shared CSS change is local. The onboarding/Home
journey, compiled control checks and production build passed.
[Evidence](../../USER_JOURNEY_TESTING.md#remove-app-outlines---2026-12-09).

## Solid Ink app background - 2026-12-09

The developer approved restoring solid Ink in Circle OS and removing the
glass panel behind the completed Home Imprint. The change is local. Four
focused Chromium cases passed across three phone widths. Physical phone
review is open. [Journey evidence](../../USER_JOURNEY_TESTING.md#solid-ink-app-background---2026-12-09).

## Shared primary button finish - 2026-12-08

The developer approved using Create habit and Create task as the visual
reference for primary actions across Circle OS. The change is local.
The compiled comparisons passed at 360, 390 and 416px. Physical phone review
is open. See the [design rule](../../../DESIGN.md#frame-and-controls) and
[browser checks](../../USER_JOURNEY_TESTING.md#shared-primary-button-finish---2026-12-08).

## Home glass stacks and Quick Add - 2026-12-08

The developer approved the [Home stacks and Quick Add](../../PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08).
Home lists today's habits and tasks, including Week steps. It shows goals
created today and older goals with a step today. The right-side checkbox
completes the visible item in place.
The **+** composer opens a text field. The Orange upward arrow opens the
destination menu, and choosing a destination saves the text. See the
[checks and phone review](SESSION_HANDOFF.md#home-glass-stacks-and-quick-add---2026-12-08).
The [other UX ideas](../../UX_IDEAS.md) remain available for review.

## Merge the Preview branch into main - 2026-12-08

The developer approved merging `paing-branch` at `775ce6f` into `main`.
The merge includes the Preview password setup, onboarding fixes, route
transitions, glass and quiet feedback. It preserves the direct Cloud and
Device copy controls, Routine creation sync, Protocol rollback and Reflect
redesign already on `main`.
[Journey evidence](../../USER_JOURNEY_TESTING.md#merge-the-preview-branch-into-main---2026-12-08).

## Production Supabase schema promotion - 2026-12-08

CircleOS Server now has the Chapter, Log, Routine, Week and Protocol
schema verified on Imprint Preview and the active-session check. Production
migration `20261208095037` is recorded. The Imprint setup RPC already matched
Preview. The live callback is on the redirect allowlist. Invitation and
reset email settings still need production-specific template updates and
verification. [Production record](../../PRODUCTION_ARCHITECTURE.md#production-supabase-schema-promotion).

## Main integration with Routine creation and sync - 2026-12-08

The developer approved keeping the fork's Routine creation panel while
connecting new tasks and habits to the local shared-record sync pilot.
The compiled build, 20 focused Chromium regressions and a separate
offline-ledger retry journey passed. The pull of Preview schema and
settings into CircleOS Server is tracked separately from the Git merge.
[Journey evidence](../../USER_JOURNEY_TESTING.md#main-integration-with-routine-creation-and-sync---2026-12-08).

## Athena and Vision detail styling - 2026-12-08

The developer approved the shared App Box for the two opened Reflect views.
Athena's Reading and the three declaration titles now sit inside their
Pages. Still learning is the empty reading copy. Vision's Set up and Save
declaration buttons use the shared App Box surface and rim. The compiled
Chromium checks passed at 360, 390 and 416px. The broad audit still stops
on Today before Reflect. Next, review the two views on a physical phone.
[Design decision](../../DECISION_LOG.md#2026-12-08---athena-and-vision-detail-styling) ·
[Journey evidence](../../USER_JOURNEY_TESTING.md#athena-and-vision-detail-redesign---2026-12-08).

## Week goal completion sync and writing copy selection - 2026-12-08

The developer reported that a Week goal completed on one phone stayed open on
the other, while step completion synced. They approved syncing goal completion
and Undo and choosing a writing conflict copy by tapping its text. The
changes are local. The next device check is the same two-phone journey on a
protected Preview that includes the app changes and goal migration.
[Journey record](../../USER_JOURNEY_TESTING.md#week-goal-completion-sync-and-writing-copy-selection---2026-12-08)

## Older Protocol history rollback pilot - 2026-12-08

The developer approved the local synthetic implementation. The pilot checks
database approval for the signed-in account and exact phase ID, lets an
operator revoke one batch, and reconciles revoked copies on reconnect while
preserving original local history. The rendered Chromium journey passed on
disposable Supabase Auth and PostgREST. Next, review the real owner mapping
and backup restore before proposing an isolated hosted rehearsal.
[Journey record](../../USER_JOURNEY_TESTING.md#local-protocol-history-rollback---2026-12-08)

## Phone review and local Imprint fixes - 2026-12-06

The developer reported a lost dial selection after reopening, a creation
wait over two minutes, and a missing background on direct Notes entry.
Compiled Chromium verified the restored dial selection and direct Notes
artwork. With developer approval, `c6e6429` was pushed to the fork's
`paing-branch` and is Ready on the protected Preview. The local render
worker took 22.77 s for one synthetic recipe. Next, repeat dial reopen and
direct Notes on a phone and record the elapsed time from Continue to the
first visible artwork and to Home. The remaining phone findings and
untested checks are in the [manual review queue](../../MANUAL_REVIEW_QUEUE.md).
[Verification](../../USER_JOURNEY_TESTING.md#manual-phone-review-and-local-imprint-follow-up---2026-12-06)

## One name question in Imprint Preview - 2026-12-06

The developer approved removing the separate alias form from the protected
Preview. After password setup, a verified account without an alias starts
at What should we call you? The answer sets the alias before advancing.
If saving fails, the typed name stays on screen with Try again. Existing
accounts use their saved alias and resume their saved setup.

The implementation and owning documents were pushed to `paing-branch` as
`5d42e8f`. Seven focused Chromium checks, 15 unit and gate checks, and
focused ESLint passed. Vercel marked the stable Preview Ready at this
commit, and the sign-in and callback routes returned HTTP 200. A fresh
hosted email journey still needs review.

## Preview password setup controls - 2026-12-06

The developer approved the four-rule Ink and Orange meter, animated eye
controls, and shared error treatment. The protected Preview is Ready at
`c3af479`. The sign-in and email callback routes returned HTTP 200.
Open Forgot password on Preview and use a fresh email link to review the
updated form before saving a password.
[Verification](../../USER_JOURNEY_TESTING.md#preview-password-setup-controls---2026-12-06)

## Sign-in redesign for Imprint Preview - 2026-12-06

The approved redesign uses the Circle mark, Ink and App Box glass with
neutral field borders and Bone carets. Focus tints the field background.
The Preview invitation and recovery
email sources are in `supabase/templates/`. Both templates were published
to Imprint Preview and their saved content and callbacks were verified in
the dashboard. The protected Preview is Ready at `e0067b3`. Hosted
typing in email and password kept the resting border and added no outline.
Sign-in and reset buttons matched the App Box glass. The wrong-password
notice uses the same finish, an Orange exclamation mark in a white square,
and a uniform rim in place of the separate left rule. A missing `@` on
sign-in or reset shows the same styled notice and focuses the email field.
The reported hosted recovery failure below remains open. CircleOS Server is
a later rollout. Google is the only new provider in scope. Preview's Google
provider is disabled with no client credentials configured, and new signups
are currently allowed. Google access for existing invited accounts still
needs a verified eligibility check.
[Verification](../../USER_JOURNEY_TESTING.md#local-sign-in-redesign---2026-12-06)

The protected Preview is Ready at `3ca2713`. The warning icon sits beside
plain error text, and Forgot password and Back to sign in are text-only.
Eight focused browser checks passed on the candidate. Hosted Opera verified
the error style and both recovery actions.

## Preview invite and password reset - 2026-12-06

The invited Preview test account has a verified email and no password. The
isolated Imprint Preview Reset password template now uses the one-use recovery
hash on the protected callback. Dashboard reload confirmed the saved template,
13 focused Auth tests passed, and hosted Auth accepted a new reset request.
The developer reported that the new reset link still opened the Circle OS
sign-in form. The reason remains open.

A new recovery email and a separate fresh invitation both reached the test
inbox and opened Set your password on the protected Preview in Opera. The
earlier reset failure was not reproduced. Hosted Auth confirmed the disposable
invited account saved its first password. Next, sign out and sign back in,
then verify a fresh reset email and confirm that only the new password works.
The [manual review queue](../../MANUAL_REVIEW_QUEUE.md) remains deferred.
[Evidence](../../USER_JOURNEY_TESTING.md#preview-password-reset-email---2026-12-06)

## Signed-out session access - 2026-12-05

The protected Preview rehearsal recovered a saved Log entry after sign-in
and denied refresh after global sign-out. The already-issued access token
could still read and save writing directly before the session check was installed.
Week-to-Routine Undo reopened both synthetic steps at the expected revision
after lost-reply retry. One browser polling request hit HTTP 401, but the
database confirmed both outcomes. The previous protected build loaded as
a rollback target. The alias switch and email delivery are still pending.

The migration makes the shared private record check require a live
Auth session owned by the verified account. The disposable Auth/PostgREST
stack reproduced the old behavior, then denied the same revoked token's
reads and writes with the migration. A new sign-in recovered the original
history and another device kept access after a local sign-out. The fix is
installed on the isolated Imprint Preview. Hosted Auth and the writing API
recovered the exact synthetic Note and receipt after normal sign-out and a
fresh sign-in. A hosted database regression denied reads, receipt access and
saves after removing the synthetic session. Both remaining active sessions
recovered the Note and receipt. The protected Preview browser check confirmed
that Circle OS Sign out removed the correct hosted Auth session and left the
second browser working. Fresh sign-in recovered the Note and receipt.
Direct writing API revocation after hosted sign-out remains a release gate.
[Session check](../../ACCOUNT_WRITING_SYNC.md#live-session-check)

## Combined friends-and-family Preview - 2026-12-05

The approved local slice adds an opt-in for Chapter, Log and shared
Routine/Week/Protocol sync on the existing protected `paing-branch` Preview.
It requires the isolated Imprint project, verified-account onboarding and
writing sync. The additional gate opens on the exact Preview hostname.
Older Protocol history import remains local-only.

The isolated candidate starts at `af1bdcf` with the 23 reviewed paths in
`work/combined-preview-2026-12-05`. The build, 17 focused tests, compiled route
checks and Edge shared-sync regression passed again on this candidate. The
reviewed snapshot is `a90ae8e` on the protected `paing-branch` Preview.
Hosted route and RPC recovery passed with disposable accounts. The first
rendered Week-to-Routine Undo timed out. A fresh-account rerun passed Undo,
tasks and habits. Notes and Deep Thoughts saved through the UI recovered in a
fresh session, and an unfinished answer stayed on its original browser.
Cleanup found zero fixture rows. Invite inbox delivery, Preview rollback
and the two-phone acceptance remain open.
[Verification](../../USER_JOURNEY_TESTING.md#combined-protected-preview-rehearsal---2026-12-05)
[Engineering readiness](../../WORK_PLAN.md#engineering-readiness)

## Older Protocol history import pilot - 2026-12-04

Before any real import, review account ownership, the source backup and rollback.
Past phases confirms the account and number of eligible records before
saving. Edge verified exact retry and fresh-session history, retained a
competing copy on its device, and kept archived phases hidden after a stale
retry. Dated evidence survived when earlier terms or dates were unavailable.
The migration ran on a disposable local stack.
[Verification](../../USER_JOURNEY_TESTING.md#older-protocol-history-import-pilot---2026-12-04)

## Hosted Week review Protocol rollover - 2026-12-04

The isolated Imprint Preview retains `20261204092904 week_protocol_sync`.
Edge with hosted Auth restored the saved review and Protocol phase together
after offline reload, a lost reply and a competing save. A review on the
unsealed final day ended the old phase and scheduled the next one. Reviews
with a device-only draft or older active phase added no account phase. Cleanup
found zero records for the two disposable accounts.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-week-review-protocol-rollover---2026-12-04)

## Week review Protocol rollover - 2026-12-04

The finished review and the next seven-day Protocol phase recover together on
fresh sign-in. The outgoing synced phase preserves its dated evidence. A Week
review leaves an existing draft or older device-only phase in place. Local
Chromium verified offline reload, exact retry, competing review retention,
full-length wording and the rollover on an unsealed final day.
[Verification](../../USER_JOURNEY_TESTING.md#week-review-protocol-rollover---2026-12-04)

## Hosted Protocol direct and Explore starts - 2026-12-04

Direct and Explore starts, exact retry, competing starts, dated checks and
Undo, seals and fresh-session history passed against the isolated Imprint
Preview. The Week review regression passed. Both Protocol migrations stay
installed, and disposable data was removed. Protocol passed in the signed-in
pilot after navigation timeouts in the Imprint-enabled build. Combined
candidate verification remains open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-protocol-direct-and-explore-starts---2026-12-04)

## Hosted completed Week review rehearsal - 2026-12-04

The completed Week review journey passed in the isolated Imprint Preview.
An unfinished draft resumed locally. The completed review survived reload,
and exact retry kept one record. Week History restored the original Circle
week and recording time from a fresh session without creating a goal, step
or Protocol phase. The competing copy stayed on its originating browser.
Task, habit and template regressions passed. The migration remains installed
in Preview, and the fixture cleanup checks passed.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-completed-week-review-rehearsal---2026-12-04)

## Hosted Routine template adoption rehearsal - 2026-12-04

The isolated Imprint Preview passed exact-edition adoption from the hosted
catalog, retry, competing offline adoptions, dated checks and Undo, and fresh
adoption after both items stopped. Both task regressions and the new and
Imprint habit paths passed against the updated route. The migration stays
installed in Preview, and cleanup found no fixture rows or catalog records.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-routine-template-adoption-rehearsal---2026-12-04)

## Hosted Routine and Imprint habit rehearsal - 2026-12-04

The isolated Imprint Preview passed the new Routine habit and confirmed
Imprint habit journeys with real hosted Auth. A saved habit recovered after
offline reload and retry. Dated history kept its original wording, and Undo
affected only the selected day. The Imprint habit appeared once and kept its
definition in setup. Both task regressions passed. The habit migration stays
installed in Preview, and cleanup found no fixture rows.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-routine-and-imprint-habit-rehearsal---2026-12-04)

## Hosted standalone Routine task rehearsal - 2026-12-04

The isolated Imprint Preview passed both the Week-to-Routine regression and
the standalone Routine task journey. New one-time and repeating tasks
survived the offline, retry, conflict, history and Undo checks. The standalone
migration remains installed in Preview and cleanup found zero fixture rows.
The habit follow-up is recorded above. Physical phones, template adoption
and completed Week reviews still need hosted or device acceptance.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-standalone-routine-task-rehearsal---2026-12-04)

## Hosted Week-to-Routine sync rehearsal - 2026-12-04

The approved browser rehearsal passed against the isolated Imprint Preview.
A Week step kept its task ID when completed in Routine, both histories kept
the saved wording and Circle day, and Undo reopened the task. Offline
recovery, exact retry, conflict retention and account isolation passed.
The base migration remains installed in Preview and cleanup found no
disposable account or task rows. The standalone Routine follow-up is recorded
above. Physical phones and the wider Week paths still need acceptance.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-week-to-routine-rehearsal---2026-12-04)

## Protocol template start sync pilot - 2026-12-04

The approved localhost slice connects explicit Start from a published
Protocol template to phase sync. Its provenance, answers and fixed terms
stay attached through checks, seals and history. Existing drafts and phases
retain the Open Protocol path. All 44 focused tests and both Chromium checks
passed. Hosted and phone acceptance remain open.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-protocol-template-start-pilot) ·
[Verification](../../USER_JOURNEY_TESTING.md#protocol-template-start-sync-pilot---2026-12-04)

## Protocol phase sync pilot - 2026-12-04

The approved localhost slice covers new phases started directly in Protocol.
It carries the agreed terms, dated checks, seals and finished/early-ended
history across sessions. Drafts remain on the device. Pending operations and
competing copies use the existing owner-scoped ledger. The 45 focused tests
and both Chromium checks passed. Hosted and phone acceptance remain open.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-manually-started-protocol-phase-pilot) ·
[Verification](../../USER_JOURNEY_TESTING.md#protocol-phase-sync-pilot---2026-12-04)

## Completed Week review sync pilot - 2026-12-03

The localhost slice covers newly completed Week reviews. History shows the
first review accepted for the account and original Circle week. Competing
answers and unfinished reviews stay on their originating device. Restoring a
review only adds its read-only Week record. All 32 focused tests and both
Chromium checks passed. The hosted follow-up is recorded above.
Physical-device acceptance remains open.
[Contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-completed-week-review-pilot) ·
[Verification](../../USER_JOURNEY_TESTING.md#completed-week-review-sync-pilot---2026-12-03)

## Routine template sync pilot - 2026-12-03

The localhost slice covers new groups explicitly added from a published
Routine template. It sends their exact edition, answers and initial schedule
with their items and syncs item changes and dated checks. The account keeps
the first active group when two devices add the same source. The 27 focused
tests and both Chromium checks passed. The hosted follow-up is recorded above.
Physical-device acceptance remains open.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-routine-template-sync-pilot) ·
[Verification](../../USER_JOURNEY_TESTING.md#routine-template-sync-pilot---2026-12-03)

## Routine habit sync pilot - 2026-12-03

The approved localhost slice implements new Routine habit definitions and
dated checks and Undo for those habits and the confirmed Imprint habit.
Imprint setup continues to own that habit's definition. The database and
model selection passed 22/22. The rendered localhost journey passed against
disposable Supabase Auth with the existing Week and Routine task paths.
The hosted follow-up is recorded above. Existing device-only history and
physical-device acceptance remain open.
[Journey record](../../USER_JOURNEY_TESTING.md#routine-habit-sync-pilot---2026-12-03) ·
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-routine-habit-pilot)

## Standalone Routine task sync pilot - 2026-12-03

The localhost pilot is verified for new one-time Week steps and new tasks
created with Routine's Add task control. A Week step keeps one shared task
ID. Standalone tasks restore their saved schedule, and repeating checks
and Undo keep a separate revision for each Circle day.

The combined Chromium journey passed against disposable local Supabase.
Twenty focused tests, Vercel TypeScript and scoped lint also passed.
The hosted task and habit follow-ups are recorded above. Physical-device
acceptance remains open.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-standalone-routine-task-pilot) ·
[Verification](../../USER_JOURNEY_TESTING.md#standalone-routine-task-sync-pilot---2026-12-03)

## Circle OS screenshot set - 2026-12-03

The approved mobile screenshot set is in the
[gallery](../../../artifacts/circle-os-screenshots/index.html). It covers account
entry, Imprint onboarding, the four member destinations, and the daily
tools with sample data. Capture conditions and gaps are recorded in the
[journey evidence](../../USER_JOURNEY_TESTING.md#circle-os-screenshot-set---2026-12-03).

## Routine and Week shared-task sync pilot - 2026-12-03

A rendered Chromium journey passed with two sessions on a disposable local
Supabase stack and a separate control account. A Week step saved in one session
was completed from Routine in the other. Both histories showed the saved
wording and day, Undo reopened the same task, and a save recovered after reload
with sync blocked. The focused database and model selection passed 19/19.
The standalone Routine follow-up is recorded above. Physical phones remain
in the [deferred review queue](../../MANUAL_REVIEW_QUEUE.md).
[Pilot contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-one-time-week-step-pilot) ·
[Verification evidence](../../USER_JOURNEY_TESTING.md#rendered-week-to-routine-sync-check---2026-12-03)

## Routine and Week shared-task sync preparation - 2026-12-03

The local contract and verification pass is complete. All 26 focused tests
passed. A model check across two serialized snapshots confirmed that a Week
step keeps one task ID and reflects Routine completion. Repeating tasks
preserve original wording and dated undo through reload. One-time completion
history now reads the original wording and Circle day for new completions.
The follow-up passed 90 focused tests, including the Bangkok-to-UTC reload,
Undo and re-completion, and the legacy fallback.
[Proposed contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#proposed-routine-and-week-shared-task-sync-contract)
· [Deferred device checks](../../MANUAL_REVIEW_QUEUE.md)

## Chapter sync hosted verification - 2026-12-03

The isolated Imprint Preview passed the hosted database follow-up and the
December 4 browser follow-up. Both conflict choices preserved the original
edition and both copies. The offline deletion journey passed through
reconnect and same-email recreation, and all disposable fixtures were removed.
Physical-phone acceptance remains in the [manual review queue](../../MANUAL_REVIEW_QUEUE.md).
[Browser evidence](../../USER_JOURNEY_TESTING.md#hosted-chapter-sync-browser-follow-up---2026-12-04)

## Isolated writing sync check - device test deferred 2026-12-03

The protected `paing-branch` Preview is ready with automatic writing sync
enabled against the isolated Imprint Preview database. The next sync task is
verification on two real phones. The developer deferred the device check and
can start with one phone and the PC when available. The disposable test and
control accounts still need to be created. Resume with a saved Note and a
submitted Deep Thought on one device and compare both on the other. Verify
offline restart, retry, conflicts, deletion and account separation on the
target phones. Production writing sync stays off.
[Preview evidence](../../USER_JOURNEY_TESTING.md#isolated-writing-sync-preview---2026-12-03)
· [Verification plan](../../WORK_PLAN.md#two-phone-writing-verification).

## Imprint phone review - deferred 2026-12-03

The developer will review the Imprint findings later. The offline Home fix
passed local Chromium checks and awaits verification on a deployed phone build.
First-entry centering, hosted time to the first frame, and the glass treatment
across Home, Today and Reflect remain open. These items carry forward to the
production rollout review.
[Journey evidence](../../USER_JOURNEY_TESTING.md#hosted-imprint-phone-report-and-offline-home-refresh---2026-12-02).

## Stable glass, quiet Notes and shared header slot - 2026-12-08

The developer approved removing Saved copies from Notes, keeping normal
offline editing quiet, and fixing the shared route fade that delayed visible
blur. The notice uses the wordmark slot when the header is visible. The
header, notice and bottom navigation use the same 60px height.
[Journey record](../../USER_JOURNEY_TESTING.md#stable-glass-quiet-notes-and-shared-header-slot---2026-12-08)

## Quiet feedback, one-tap Back and route transitions - 2026-12-08

The developer approved a local implementation in the isolated Preview checkout
at `c6e6429`. The shared glass bar handles app-wide feedback. Quick loads and
routine background work stay quiet. Note Back keeps the request through a local
save or retry and returns to the collection. Root tabs remain live during
crossfades, and the active page controls the background.

The six-tool layout matrix and the targeted touch and feedback checks passed
in Chromium. Physical-phone acceptance remains open.
[Verification and limits](../../USER_JOURNEY_TESTING.md#quiet-feedback-one-tap-back-and-route-transitions---2026-12-08)

## Open-space swipes on Today and Explore - 2026-12-08

The developer approved a local fix in the isolated Preview checkout based on
`c6e6429`. A horizontal swipe between carousel rows now moves one tab even
when the browser sends the touch to the nearby carousel track. Swipes within
a carousel or Page still belong to that surface. Nine compiled-CSS Chromium
checks passed at 360, 390 and 416px. The physical-phone recheck remains in
the manual review queue. [Journey evidence](../../USER_JOURNEY_TESTING.md#open-space-swipes-on-today-and-explore---2026-12-08)

## Rickie-fiend main integration — 2026-12-01

The developer approved combining both local worktrees and the published
`paing-branch` commits for `Rickie-fiend/the-circle-os` `main`. The combined
candidate includes the Home glass and Ether work, the shared app refinements,
and the Routine creation panel. The Imprint production migration and activation
retain their separate review under the [onboarding rollout](../../ONBOARDING_SPEC.md#invited-account-rollout).

## Routine creation panel proposal — 2026-11-30

The next design review is the glass panel for creating a standalone Habit or
Task. Settle the type choice, start and repeat options, time or cue, and how
Save and dismissal handle a draft. Panel implementation awaits review.

The two locally approved UI passes are complete on `paing-branch` at
`44cb9f1` with uncommitted changes.
[Local checks](../../USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30) ·
[Current handoff](SESSION_HANDOFF.md#birthday-and-shared-app-ui--2026-11-30).

## Ether background review - approved 2026-12-01

The developer approved the shared glass Home Imprint panel and matching
header pill and account circle. The Ether panorama extends behind the header
at 50% opacity and keeps the wider framing. Review the header, Imprint and
card contrast together on a phone.
See [Ether background review](SESSION_HANDOFF.md#home-glass-and-ether-background---2026-12-01).

## Required Imprint onboarding rollout - approved 2026-12-01

Production activation and the hosted artwork and save paths are integrated
with the newer Imprint and Home flow. Vercel built `ef34781` from `paing-branch`
in the [protected Preview](https://the-circle-gw4u56lix-circle-os.vercel.app/os).
The developer reported completing onboarding for new and existing accounts on
Vercel. Exact-build acceptance, the remaining physical-phone checks, and the
installed-app update check still need evidence under the
[rollout plan](../../ONBOARDING_SPEC.md#invited-account-rollout). Production migration
and activation follow a separate review of that evidence.

## Reflect app overview - approved 2026-12-01

The approved two-panel overview is local at `/os/mirror`. Athena’s readings
and What matters to me open the existing readers. What I’m learning has an
empty detail. The panels share Today’s glass finish and blur. The suggestion
box, Chapter History and Resume Day One controls have been removed from Reflect.
Saved chapter runs remain intact. The source for saved discoveries remains
open. See the [latest checks](../../USER_JOURNEY_TESTING.md#reflect-glass-and-panel-removals--2026-12-01).

## Reflect draft review - approved 2026-12-01

The [interactive draft](../../design/reflect-page-concept.html) now gives Athena’s
readings the top glass panel. What matters to me and What I’m learning share
the lower panel. Use Preview first visit to review the empty sections. The
next product decision is how a person adds a discovery. See the
[proposal](../../UX_IDEAS.md#reviewed-two-panel-draft--2026-12-01)
and [browser checks](../../USER_JOURNEY_TESTING.md#reflect-glass-panel-draft--2026-12-01).

## Imprint on Ink - approved 2026-12-01

Home uses plain Ink and gives the live Imprint the space formerly reserved
for the plinth. Today and Reflect show the corresponding edge of the same
artwork. See the [gallery archive](../2026-12-01-museum-gallery/README.md)
and the [Home rules](../../PERSONAL_IMPRINT_HOME.md#shared-pilot-background-and-starting-color--2026-11-29).
The next visual review is on a physical phone.

## Braided onboarding feeling dial - approved 2026-11-30

The shared onboarding feeling question uses the approved braid and traveling
Orange cue. Read the [onboarding spec](../../ONBOARDING_SPEC.md#preview-and-feeling-behavior)
and [journey checks](../../USER_JOURNEY_TESTING.md#braided-onboarding-feeling-dial--2026-11-30).
The next visual review is the cue and settled dial on a physical phone.

## Artwork and root swipes - approved 2026-11-30

Review the strand dial at `/onboarding-preview/feeling-study` in development.
The root swipe order is Today, Home, Reflect, Explore. Start in open space;
carousels and Pages keep their own gestures.
[Journey evidence](../../USER_JOURNEY_TESTING.md#artwork-and-root-swipes--2026-11-30).

**Next review.** Try the dial and root swipes on a physical phone. Gather
visual references for pillars, statues and tiny circles. Review the source of
Reflect discoveries before connecting the saved layout to personal records.

## Verified Imprint setup pilot - approved 2026-11-29

The isolated pilot connects local answer saves, exact Supabase receipts, one
unchecked Routine habit and the generated six-area activity map. The first
reveal waits on the completed account receipt and the artwork.
See the [handoff](SESSION_HANDOFF.md#verified-imprint-setup-pilot---2026-11-29)
for verification and remaining checks.

## Earlier synthetic app pilot - approved 2026-11-29

The [pilot](../../ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot) now uses the
Imprint flow on the app routes with development test accounts. It requires
the same setup regardless of old Day One status. Completion automatically
opens `/os/home` as `{alias}’s imprint`. The pilot excludes Day One from
entry and Reflect and requires Imprint completion for direct tool links.

The verified-account pilot above builds on this route and reveal work.

## Signed-in Imprint pilot - approved 2026-11-28

The developer approved the automatic handoff into `/os/home` after the
Imprint animation. The visible heading becomes `{alias}’s imprint`, with
the artwork held in place. The
[approved proposal](../../ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot)
records the implementation order and pilot checks.

Saved Day One runs now survive account loading. The December 1 Reflect update
removed its legacy Chapter History and resume controls.
Recovery of runs that are already absent needs a verified same-account copy.

**Next action.** Review the versioned account writes and completion receipt,
including exact acknowledgement, competing drafts, correction and deletion,
against the [records and safe-sync contract](../../ROADMAP.md#dependency-sequence).
Account onboarding and the signed-in Imprint handoff remain pending.

## Replacement onboarding - Imprint wait and seamless Home, 2026-11-28

The [localhost preview](http://127.0.0.1:3224/onboarding-preview) starts
generation after Wanted Change saves the numeric Imprint recipe. The person
continues through usual times, habit and feeling. After the feeling answer,
Creating your Imprint… waits for the artwork if needed and plays the reveal
on that Page. The same form then opens in preview Home. Retry reuses the saved
recipe and a completed draft reloads into preview Home.

The reveal canvas is transparent and stays in place as Home opens. The
fallback image also has transparent space between the strands. The compact
lighting bake keeps the same closed strand paths and uses the App Box
background. The worker starts when the preview opens and can load three
prepared family bases.

In desktop Edge at a phone-sized viewport, the six quick runs with fresh
personal artwork took 3.49–9.17 seconds after feeling, averaging 5.54.
The ready-art run took 318 ms. The three-second target remains open.

The approved visual reference is Home Sori. The standalone preview uses the
same form with lighting sampled from the accepted render. Its finished progress
examples use the Home renderer. Four runs on the physical phone averaged
30 fps at 992 pixels wide. Preparing the supplied asset took 553 ms on that
page load.

The approved standalone comparison now includes six forms from the current
preview inputs, two each from Sweep, Return and Curl. All passed the geometry
checks. Each has a live reveal, Bone artwork, and fresh and faded Orange made
with the Home painter. Its simulated Wanted Change action times fresh and
reused desktop builds through the first drawn frame in the browser.
In desktop Edge, all six prepared reveals averaged 30 fps. For the short
Sweep case, the first frame took 27.13 s from a fresh build and 18.44 s
with reused family geometry. The reference lighting bake remained the
longest stage.

**Next action.** Review the real-API timing after compact family bases and
separate still encoding. The latest desktop fresh cases missed three seconds.
Check lighting, stable Home handoff and frame pacing on a physical phone.
The production onboarding generation path and account persistence remain open.
[Latest benchmark](../../USER_JOURNEY_TESTING.md#compact-imprint-bases-and-split-artwork---2026-11-28) ·
[Session handoff](SESSION_HANDOFF.md#onboarding-imprint-reveal-and-home---2026-11-28) ·
[Benchmark evidence](../../USER_JOURNEY_TESTING.md#generated-imprint-comparison---2026-11-28).

### Pending daily-tool review

Plain Back in daily-tool headers uses an Orange left arrow. Notes and
Log standalone plus marks share 16px/700. Week’s goal, record and History
disclosures use the side chevron rotated down.
[Verification](../../USER_JOURNEY_TESTING.md#daily-tool-icons--2026-11-27).

The 2026-11-28 follow-up adds Back to the main Log and Week headers.
It returns to Today and restores focus and scroll.
[Follow-up checks](../../USER_JOURNEY_TESTING.md#log-and-week-back--2026-11-28).

Review the daily-tool icons on a phone. Any further icon
changes need their own review. Phone coverage for the Today previews also
remains open.
[Work plan](../../WORK_PLAN.md#home-today-and-daily-tool-review-order) ·
[Session handoff](../../SESSION_HANDOFF.md).
