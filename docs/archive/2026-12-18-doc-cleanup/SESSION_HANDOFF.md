<!-- Historical snapshot before the approved 2026-12-18 cleanup; not current authority. -->

# Session handoff

## Planned UX discussions consolidated — 2026-12-18

**Approval and Git.** Developer explicitly requested saving the consistency and
efficiency discussion and consolidating the separate History/Trash plan into the
existing shared planning file. Documentation only on main at `fff023d`; earlier
Athena/planning edits and untracked work are preserved. No commit or deployment.

**Saved result.** [UX ideas](../../UX_IDEAS.md) is the shared home for unfinished UX
plans. It contains the proposed visual defaults, outside overview headings,
entry-focus behavior, enforcement approach, source findings and open choices.
The full [History/Trash discussion](../../UX_IDEAS.md#history-and-trash-redesign--2026-12-18)
was moved there, preserving confirmed preferences, suggestions, constraints and
bounded review evidence. Its separate file was removed and current links repaired.
Work Plan points to both discussions without changing delivery priority.

**Verification and limits.** Documentation checks cover moved-content preservation,
local links/anchors, obsolete references and whitespace. No new runtime or phone
verification is claimed. No runtime invariants or approved design rules changed.
The earlier bounded History/Trash UI review and its gaps remain in the shared file.

**Next action.** Continue the selected discussion, resolve its open choices, then
prepare the concrete implementation scope for approval. Saving these plans does
not approve the proposed title, keyboard, navigation or recovery changes.

## Global History and Trash discussion saved — 2026-12-18

**Approval and Git.** Developer requested saving the unfinished design discussion
and explicitly said not to implement yet. Documentation only on main at fff023d;
pre-existing Athena planning changes and all earlier snapshots below are preserved.
No staging, commit, application, database, hosted or personal-state changes.

**Saved direction.** [History and Trash discussion](../../UX_IDEAS.md#history-and-trash-redesign--2026-12-18)
records one full-page area across the app, replacing the earlier separate-screen
proposal. Exact structure and included domains remain open. Home excludes Deep
Thoughts and uses a compact Protocol term stack with one active phase and no date
or day count. Routine recovery covers whole items and individual completions;
Week recovery covers separate tasks, saved reviews and legacy goals, with shared
task identity preserved. Other suggestions remain proposals.

**Evidence and limits.** Source and a 390 by 844 synthetic development-CSS fixture
were reviewed; a saved Deep Thought opens its editor directly. Populated coverage
for the other histories, new recovery paths, production CSS and physical phones
remain unverified. The browser viewport was reset and fixture server stopped.
No runtime invariant changed. Documentation checks are reported in the chat.

**Next action.** Continue the discussion, settle global navigation/contents and
recovery rules, then prepare the implementation scope for manual approval.
Implementation remains explicitly on hold.

## Athena skill skeleton and reviewed improvement — 2026-12-14

**Approval and Git.** Developer explicitly requested implementation of the reviewed
plan after leaving Plan Mode. Work is documentation only on main at fff023d.
Pre-existing changes to Current Task/Session Handoff and untracked Foundation/
Product Analytics were read and preserved. No staging, commit or deployment.
No application source, hosted configuration, database or personal state changed.

**Completed.** Ten new files under docs/athena provide two revision-0.1 skill
packages, six focused reference guides, a synthetic manual evaluation set and a
reviewed improvement process. Start at [Athena core](../../athena/skills/athena-core/SKILL.md)
and [Burmese communication](../../athena/skills/athena-burmese/SKILL.md). The packages
describe future explicit loading; they are not installed coding-agent skills or
connected runtime prompts. Core boundaries remain present across task selection.
Burmese references are clearly marked review scaffolds without invented
translations, cultural conventions or validation claims.

The agreed default greeting, natural conversation, gradual humor/personalization,
modest previews and separate requested immutable readings are recorded in the
Foundation and owning Product/Architecture/record-contract/Decision Log sections.
Planned conversational memory, preview and language extensions are distinguished
from the older paid-request/simple-English targets. The analytics record keeps
analytics content-free while allowing a separate planned process for exchanges
users explicitly choose to share for quality review. No bulk retrieval or
collection starts here. Personal learning stays account-specific; shared behavior
changes require developer review, evaluations, versioning and a rollback path.

**Verification and limitations.** git diff --check passes. A read-only inline
Node v24.22.1 checker with installed js-yaml validates both YAML skill frontmatters,
new-file whitespace, local link targets and supplied heading anchors. The final
check resolved 76 links across new files and additions to tracked owners,
including continuity links. The packaged Python
quick_validate.py could not launch through the WindowsApps alias. The normal Node
alias also failed; the installed v24.22.1 executable works. No dependencies were
installed. Manual review corrected the older Product language paragraph and
clarified that free core features are distinct from undecided free AI access.

**Gaps and next action.** All [model evaluation results](../../athena/EVALUATION.md) are
not run. Detailed Burmese/Myanglish examples and mixed-language/output-script
decisions need developer authorship/review. Developer should review the core draft
and supply those examples next. Actual quality/cost tests, provider choice,
allowances, review-sharing UI/consent/retention/deletion, memory authorization and
preview mechanics require later reviewed work. Runtime invariants were unchanged
and no runtime measurements were needed. Earlier phone, recovery and release
verification gaps remain unaffected; prior snapshots below retain their evidence.

## Athena planning handoff saved — 2026-12-14

Developer explicitly approved saving the discussion, with analytics separate,
after leaving Plan Mode. On main at fff023d, with a clean starting working tree,
saved [Athena foundation](../../ATHENA_FOUNDATION.md),
[Product analytics](../../PRODUCT_ANALYTICS.md), and continuity pointers. Prior release
and verification evidence below is preserved. No code, database, runtime state,
staging, commit or deployment changed.

The foundation records purpose/companionship, informal AI personality, language,
default sourced memory and controls, default eligible-record access, reviewed
action proposals, continuous conversation, separate requested readings, curated
preview updates on return when warranted, and the latest first-encounter direction.
Analytics records broad usage measurement without authored content. Retained admin
read access is separate. Both files mark proposals, unknowns and extensions of
existing authorities; no live Athena or analytics implementation is claimed.

Verification: documentation/link/whitespace review only, with results reported in
the final chat. No runtime checks were needed and no product invariant changed.
Next: refine first-preview introductions and icebreakers from actual onboarding
fields. Read the foundation's open decisions and authority conflicts before any
dependent proposal. Exact copy, free allowance, language edges, provider, memory
contracts, preview mechanics and notifications remain open. Earlier physical-device,
live-recovery and release gaps below remain unaffected by this documentation task.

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

Final result: build/Vercel TypeScript, scoped lint/whitespace and all 17 compiled cases pass. Filled departure varies below 1px at 320/390/416px, compared with ~112px before. Header-to-field gap is 16px; ×/hour align. Three Routine creation checks and three full-tool matrices pass, retaining 24px anchors/660px short-tool floors, 600ms growth and no overflow. Updated 390px screenshot inspected. [Evidence](../../USER_JOURNEY_TESTING.md#log-header-grouping-and-filled-close-x-departure--2026-12-13). Next remains developer localhost/physical-keyboard review. No staging, commit or deployment.

Developer confirmed the glitch occurs on Close × and approved the reviewed shared ×/hour row, 16px gap matching Task, 16px bold preview hours and removal of Now. Shared CreationPanel now freezes the visible height and cancels growth before its existing 220ms departure. Observer/viewport callbacks stop during close; a ref supplies the latest onClose without restarting departure. Automatic draft retention stays intact. Source regression reproduced growth from 345.19px to 456.95px during exit; after correction the frame remains stable and the reopened field retains all text. The existing shared-growth/picker/save source case also passes. Three-width compiled close/spacing and Routine/shared-tool results belong in dated journey evidence.

Log’s hour now shares Close’s header, reducing a full extra row. The field remains 16px below, and the current preview hour stays Orange without Now. Normal growth remains on the existing 600ms engine; reduced motion closes directly. Lint flagged direct assignment through a supplied dialog ref; DOM style.setProperty is used consistently with the existing panel code. No different motion engine or feature timer was introduced. All preceding changes remain uncommitted on main at 7e05c50; no personal record, sync, hosted setting, staging, commit or deployment change. Design/Page/Today owner, decision and bug records are updated. Next: developer localhost review and phone/native-keyboard acceptance after final checks. No measured optimization justified further work.

## Ink popup, baseline alignment and Log Saving freeze — 2026-12-13

Final verification complete: full compiled suite 12/12 plus focused 2/2 after a popup-only Done alignment correction. Latest production/Vercel TypeScript, scoped lint and whitespace pass; lint retains the existing underscore warning. Baseline markers pass at five widths; three full-tool matrices keep 24px anchors/660px short-tool floors and no horizontal overflow. Final popup screenshot inspected; Done’s inner right inset and selected wheel-row alignment measure within 1px. [Detailed evidence](../../USER_JOURNEY_TESTING.md#ink-popup-alignment-and-log-saving-freeze--2026-12-13). Next: developer original-account/phone review. Work remains uncommitted/unpublished.

Developer confirmed that Log remains on Saving and approved the concrete material/popup/alignment/save-fix scope. All previous uncommitted work is preserved on main at 7e05c50. Quick fields now use Ink. Log hour selection is a compact native top-layer Ink popover anchored to the right-side time button with right-aligned Done, both selected values Orange and visibly mounted wheels to preserve alignment. It does not consume sheet layout space. Overview heading/action rows share first text baselines, with narrow headings wrapping within their own column. Full tools keep existing geometry/type contracts.

The Log freeze was reproduced in a synthetic normal-motion Strict Mode account: written data appeared but disabled modal blocked Add activity. saveHomeChange registered its acknowledgement inside an updater and compared day object identity, which development replay can replace. Log now supplies existing slot-signature matching; other helper callers retain their default identity comparison. Save still waits for local acceptance. On rejection only the affected hour rolls back, preserving unrelated day edits. Source regression confirms completion, occupied-hour moment save, aligned popup values, narrow title/action baselines and forced local failure becoming Try again with retained words; retry/reload has one saved activity. Original personal account was not exercised.

Intermediate final run was interrupted for the slot-only rollback correction. Build/compiled final results belong in the dated journey record. Scoped lint retains the existing underscore warning. No timeout-based success, remote change, migration, staging, commit or deployment. Design/Page/Today owner, decision, architecture and bug records are updated. Phone/native keyboard and original-account visual acceptance remain open. No measured optimization justified more changes. Next: developer reviews localhost after final verification.

## Charcoal capture, growth and Log picker — 2026-12-13

Final result: production Webpack/Vercel TypeScript, scoped lint, whitespace and all 11 compiled browser cases pass. The observed normal-motion sheet growth is 600ms; three tool matrices preserve 24px anchors/660px short-tool floors and no overflow. Final rendered picker screenshot inspected. [Journey evidence](../../USER_JOURNEY_TESTING.md#charcoal-capture-growth-and-log-picker--2026-12-13) records intermediate failures and final measurements. Next remains developer localhost/phone review; nothing committed or published.

Developer approved the concrete visual/behavior proposal and requested shared App Box growth. Quick fields now use Charcoal fills, Bone text and measured 12px padding. CreationPanel already used animateFrameHeight, but overview capture lacked the opened-tool timing tokens; scoped 600ms/easing tokens now activate that shared engine. Global important transparent textarea styling required a capture-only fill exception. Source browser check confirms actual 600ms animation plus all field fills.

Log Add activity is outside time rows and remains available after saving on the current day. Occupied chosen hours append moments using the existing guarded Log action without replacing activity. The picker has separate shared glass, two 64px columns with 8px gap, selected Hour Orange, other options/period Bone and selected period bold. Open wheels hide the duplicate time button; Done collapses them. Source check verifies styling, compact spacing, persistent action and activity/moment preservation. Final build/compiled results and limits belong in the dated journey evidence. Typography, draft behavior, 06:00 attribution and Home current-hour guards remain. All earlier uncommitted/untracked changes are preserved on main at 7e05c50. No hosted settings/records, staging, commit or deployment. Next: developer reviews localhost and phone keyboard; no measured optimization justified further changes.

## Quick capture and Notes cards — 2026-12-13

Developer approved all capture refinements plus restored content-sized collection cards and trying the Log time control. Main remains at 7e05c50 with all earlier changes preserved; nothing staged, committed or deployed. Quick Note adds optional authored Title (28px/700) and required Body (18px/400). Textareas grow without resize grips/internal scrolling. Date/action captions, Cancel, Keep draft and Use current hour are removed; Close/Escape retain device-scoped drafts automatically, Save clears after local acceptance, failures retain text. Old body-only recovery remains readable.

Log exposes a small hour button opening existing Hour/AM-PM wheels. Since records are whole-hour slots, minutes are omitted. The stored Circle day/hour stays selected across rollover; occupied slots reject rather than overwrite. The explicit-slot option is limited to Today capture; Home’s current-hour guard remains. Pin styles now target pin buttons rather than every button within the wrapper, restoring Notes card material/type/content sizing. Preview dates are Bone.

Production Webpack build/Vercel TypeScript, scoped lint and whitespace pass (one existing unused-underscore shell warning). Eleven compiled browser cases pass across five quick-action widths, title/body recovery and content-sized cards, offline retry/account separation, chosen Log hour, 06:00 attribution and the three-width full-tool matrix. Anchors/floors stay 24px/660px; natural Log/Week growth and no horizontal overflow remain. Source-CSS focused capture check passed too; known ResizeObserver notice recurs. Extra recovery checks are recorded in journey evidence. Phone/native keyboard and developer visual acceptance remain open. No measured optimization was warranted. Design/Page, Today/Week, record contract and decision owners are updated. Next: review localhost `/os/today`, including Log’s new hour control. No hosted records/settings changed.

## Today header, type and direct Note entry — 2026-12-13

Developer approved the revised proposal: no Today/selected-date headings or Week →, range entry without added animation, 24px arrow insets, calendar-dot return from another week, shared 28/18/16/12 type roles and the Note preview blank-page fix. The implementation preserves prior uncommitted work on main at 7e05c50. Direct Note entry now resets to the editor instead of starting a mount-effect collection flip whose timers can be cleared by development effect replay. Ordinary collection Back navigation still uses useAppBack. No personal evidence, sync protocol, geometry tokens or hosted settings changed.

Desktop retains the existing framed app shell: arrows sit 24px from its inner edges; mobile aligns to screen edges. Box maximum width remains 592px. Type specificity and desktop overflow failures were corrected; an initial browser run was interrupted after source editing triggered fixture HMR. Production build and Vercel TypeScript pass; final compiled-CSS and lint results belong in the dated journey record. Source-CSS Strict Mode opening/edit/save/Back/reopen passed at 320/390px before the desktop measurement assertion was corrected to respect the existing shell. Phone/native keyboard and the developer’s original account remain review limits. Design, Page standard, Today/Week owner and decision record are updated. No measured optimization was warranted.

Final results: build/Vercel TypeScript, scoped lint, whitespace and all 11 compiled browser cases pass. Three full-tool matrices retain 24px anchors, 660px short-tool floors, 600ms growth and no horizontal overflow. The 390px Today screenshot was inspected. [Journey evidence](../../USER_JOURNEY_TESTING.md#today-header-type-and-direct-note-entry--2026-12-13) records failures/fixes, measurements and limits. Next: developer refreshes localhost `/os/today` and confirms the original-account Note entry. No staging, commit or deployment.

## Today glass, white Note titles and pushpin — 2026-12-13

Developer approved the concrete correction scope. On main at 7e05c50, all preceding tracked/untracked work remains. Today sections now include the shared diagonal window wash and prefixed blur; Note collection/opened-review titles including “Untitled” use Bone. Pin artwork is a clean outline centered in a 44px target, retaining existing Bone/Orange states and device-local storage. No personal records, geometry tokens, sync, navigation or title-generation behavior changed.

Production Webpack build/Vercel TypeScript, scoped ESLint and whitespace check pass. Five compiled-CSS browser cases pass: rendered blur, quick untitled Note/title and pin alignment/state, plus six-tool matrices at 360/390/416px. Anchors remain 24px, short-tool floors 660px, growth 600ms and no measured horizontal overflow. The opened-note screenshot was inspected. Initial sandbox source-CSS checks stalled and were interrupted; successful verification used the outside-sandbox isolated fixture. No measured optimization justified further changes. See [journey evidence](../../USER_JOURNEY_TESTING.md#today-glass-white-note-titles-and-pushpin--2026-12-13).

Design and decision records document the correction. Localhost is running on port 3000 with current source. Next: developer refreshes `/os/today` and reviews the material, Note titles and pin. Physical-phone appearance remains open. No staging, commit or deployment.

## Seven Today localhost follow-ups implemented — 2026-12-12

The developer explicitly approved the seven-item code/test/document proposal, including Close/Escape keeping quick drafts. Work remains uncommitted on main at 7e05c50 alongside all preceding changes, including debug.log. No staging, commit, deployment, hosted setting change or personal-record edits.

Today now uses Notes’ material/radius/shadow and releases the settled route layer for actual backdrop sampling. Checked rows remain through the shared 300ms text/checkbox response before Done. Manage/All notes/Open Log and Note titles/bodies use Bone. Routine and task/Note/activity capture share CreationPanel’s modal frame, keyboard fitting, measured growth and 220ms rise/departure. Close/Escape keep quick text and destination; Cancel clears it; failures keep the panel available. Direct white/Orange pin toggles replace Note ellipsis/long-press menus across Today, collection and full-note views. The bottom labeled tool links are removed with no invented replacement.

The final production Webpack build/Vercel TypeScript, scoped lint, whitespace check and 34 focused model cases pass. The final 18-case compiled browser selection passed 17 together; the offline Note retry case passed on isolated rerun, including rejected pin-write recovery and account separation. Rendered stripe comparison verifies live Today/Notes blur; intermediate normal-motion frames verify retained rows and fading wording. All three tool matrices preserve 24px anchors, 660px short-tool floors, type/target rules and natural growth. Routine creation focus return passes at three mobile widths. The refreshed 390px Today screenshot was inspected.

Intermediate failures exposed header/unpinned color specificity, extracted dialog labeling and focus-close order; fixes were reverified. Matrix entry steps now use remaining section actions and paired navigation. Its reduced-motion check waits for a previously running header animation before testing another press. Known ResizeObserver notices recur. This is isolated local verification, with external browser traffic blocked and synthetic profiles; phone/native keyboard and live recovery remain open. No measured performance problem justified optimization.

Owning Today/Week, design/Page, Product, decision, UX/work queue and continuity records are updated. Detailed commands and bounded results are in [journey evidence](../../USER_JOURNEY_TESTING.md#seven-today-localhost-follow-ups--2026-12-12). Next: developer reviews the local candidate and phone appearance when ready. Publication and replacement navigation remain separate decisions. Earlier snapshots below are historical evidence.

## Next tasks recorded from localhost review — 2026-12-12

The developer reviewed the localhost candidate and asked to record seven follow-ups for the next tasks. [UX ideas](../../UX_IDEAS.md#next-tasks-from-localhost-review--2026-12-12) holds the exact requests; WORK_PLAN and CURRENT_TASK point to them. Match Notes' rendered liquid glass; allow existing checkbox and checked-word animations to finish before hiding rows; make Manage/All notes/Open Log and all note titles/bodies white; reuse Routine's small rising creation Page for task/Note/activity; replace preview/full-note ellipsis menus with direct white/Orange pin toggles; remove the bottom labeled tool links, leaving replacement navigation for the developer to decide. This turn changes only those four queue/continuity documents. Reports remain unverified and implementation is pending a concrete scope review. No app code, server, records, commit or deployment changed. Earlier local implementation checks below remain evidence for their bounded scope, not acceptance of the new reports.

## Today and Week review corrections — 2026-12-12

The developer approved the concrete review proposal. Changes remain local on main over the preceding uncommitted Today/Week candidate. Task rows, draft recovery, failed Note reads, Log preview words, Week entry context/headings and shared control styling have been corrected. Next Webpack production build passes; generic TypeScript still reports the existing cloudflare:workers import, while the build's Vercel TypeScript passes. Model checks pass 52/52. Compiled review checks pass 12/12; after the final Day’s record specificity correction, all eight affected layout/matrix cases pass again, including the explicit 18px assertion. The 320px rail overflow found in an intermediate run is corrected. The isolated Log/Week audit passes. Reference tool anchors/floors remain 24px/660px; Week grows with content. Scoped lint has zero errors and the existing warning. An earlier source-CSS run was interrupted after edits triggered fixture HMR. Known ResizeObserver notices recur. No commit/deployment or hosted verification. Relevant test artifacts are outputs/today-corrections-*.log; detailed evidence is in the journey record. Next: developer visual review; phone/live recovery remains deferred. Existing working-tree changes, including debug.log, are preserved.

## Interactive Today and Week — 2026-12-12

The developer approved implementation of the discussed [Today/Week proposal](../../TODAY_WEEK_REDESIGN.md), then confirmed device-only account-separated pins, notes for any selected day and expandable existing Goals. The earlier phone/release-readiness queue is deferred. Work began from clean main at `7e05c50`; all current changes are uncommitted.

The local candidate replaces Today’s oversized carousel pairs with selected-day task/Note/Log sections and quick capture. It reuses existing completion, writing and Log stores; explicit note day attribution retains actual creation time. Pins/composer drafts stay in scoped local storage. Week now leads with seven daily summaries, planning and eligible standalone one-time task rescheduling; existing Goals, linked steps, Log day records and history remain reachable. The Goals disclosure was corrected to stay open after editing. No backend schema/API, hosted settings, deployment or personal records were changed.

Final verification: 52/52 model cases and 21/21 selected compiled-CSS browser cases pass (18 in the main run; three Week history cases passed after adapting their return steps to expand Goals). Webpack production build and Vercel TypeScript pass; scoped ESLint has no errors and one existing unused-underscore warning. The six-tool matrix retains 24px anchors, 660px minimums and no measured overflow. [Journey evidence](../../USER_JOURNEY_TESTING.md#today-and-week-redesign---2026-12-12) records exact commands, intermediate fixture/disclosure corrections and known ResizeObserver notices. Device/live acceptance stays deferred; no new hosted-sync verification is claimed. Owning product/design/record/sync/architecture/decision/work-plan references link to the reviewed design. Next: developer review of the local candidate and screenshots; publishing remains separate.

Earlier snapshots below retain their historical evidence and do not change this priority.

## Reviewed main delivery - 2026-12-12

The developer explicitly requested stopping localhost and pushing all pending
work to main while keeping production features/gates enabled. Both review
server trees on 3000/3001 are stopped. The target is the existing tracked
fork/main (Rickie-fiend/the-circle-os), verified against the live Vercel commit
metadata. Supabase production auth/project/public-key configuration matches
the required target, and hosted Imprint onboarding=1, writing sync=enabled and
combined sync=1. Those values and the source host/auth gates are preserved.
No .env file, ignored output or temporary review copy enters the commit.
All pending application, test and owning-record changes are in the release.
Commit `6e2851f` is pushed to fork/main and Ready in Vercel Production on the
Ashen alias. Home and callback return 200. Chapter/Log/shared-sync signed-out
POSTs return empty 503 denials after their host gates; development-only
onboarding returns 404. Imprint denies a missing origin with empty 403 and a
same-origin signed-out request with empty 401. Hosted feature flags were
rechecked after deployment and remain 1/enabled/1. No live account writes,
remote configuration changes or gate removal were performed. Final build,
TypeScript/trace and focused compiled tests passed; one provider page-load
timeout passed on isolated retry. Phone and broader journey gaps remain open.
The follow-up documentation commit records this completed app delivery; it
does not change runtime behavior. Next: later developer review of deployed
changes, with localhost stopped.
[Release verification and delivery evidence](../../USER_JOURNEY_TESTING.md#reviewed-main-delivery---2026-12-12).

## Birthday wheel spacing and unclipped years - 2026-12-12

Developer reported uneven birthday spacing and clipped Orange/Bold 2026.
The current 144px group produced a 45.328px year column with 47.281px text.
The local fix adds a birthday-only wrapper and scoped layout: three equal
64px columns, 12px gaps, centered responsive 216px group and tabular numerals.
The selected 18px/700 role, wheel mechanics, date validation/private storage
and time-picker layout remain unchanged. Prior pending work is preserved on
main at `abf275d`; no commit, deployment or hosted-record/settings change.

Five production-CSS cases passed at 320/360/390/416/1024px, measuring equal
columns and 76px center spacing, and checking 2026/1900/1999/2000 with at least
4px clearance on each side. Invalid leap day, valid date save and Back passed.
The isolated Webpack build/Vercel TypeScript and focused lint passed. The
390px screenshot was visually inspected. The old broad journey has its gap
expectation updated, but was not rerun as a whole.

BirthdayPicker, the onboarding CSS, focused tests and design/onboarding,
decision, bug, journey and continuity records are updated. Port 3000 follows
source. Port 3001's test-mode snapshot is refreshed; a fresh browser selected
2026 there and measured all three columns at 64px. Next: developer reviews
the localhost birthday appearance when ready; physical phones remain open.
[Evidence](../../USER_JOURNEY_TESTING.md#balanced-birthday-wheels-and-selected-year-clipping---2026-12-12).

## Onboarding status choice and Reflect learning glass - 2026-12-12

Developer requested an explicit decision after Are you still doing it? and
reported inconsistent/double-blur appearance on What I’m learning. Work remains
uncommitted on main at `abf275d`, preserving all earlier UI/Note/account work.

Status selection now stays on its Page. Add another experience and Continue
require a status and use the existing save/retry paths. Other single-choice
questions still advance automatically. Learning now uses the shared compact
Reflect session instead of its 670px standalone container. Inspection found
only one learning blur filter, but pixel checks reproduced Vision retaining an
arrival compositor that prevented its declared blur from sampling the backdrop.
The settled-route release now covers both overview panels and opened sessions.
No new glass tokens or discovery records were added.

An isolated credential-free Webpack build and Vercel TypeScript passed. Focused
lint passed. Compiled-CSS onboarding cases passed 3/3; Reflect detail/overview
and the three-width six-tool matrices passed 7/7. Detail boxes measured 346px;
Learning stripe contrast 29/28/29 matched Vision 30/30/29, against sharp controls
238/239/240 at 360/390/416px. Normal and reduced motion are represented. The
final 390px learning screenshot was visually inspected. A fresh browser also
verified staying after selection and both explicit actions on port 3001.
Earlier whole-journey fixture gaps and physical-phone appearance remain open.

Current Task, onboarding/design rules, decision, bug and journey records are
updated. Port 3000 serves current source; port 3001's test-mode snapshot has
the changed onboarding/Reflect/CSS files. Both remain local. Review can happen
when the developer is ready; no deployment, commit, remote setting/account or
sync-timer change occurred.
[Evidence](../../USER_JOURNEY_TESTING.md#experience-decision-and-reflect-learning-glass---2026-12-12).

## Offline Note readable snapshot - 2026-12-12

Local review requested afterward: port 3000 serves current source with the
existing Supabase sign-in and writing sync disabled. Port 3001 serves an isolated
test-mode snapshot under ignored outputs/local-review-test, including
`/os/home` and `/onboarding-preview`. All three review URLs returned 200;
isolated Chromium verified sign-in/name entry without page errors. The servers
bind 127.0.0.1. No polling change, commit or deployment in this startup task.

Developer approved the Note stability/sync-measurement slice. Work is on main
at `abf275d`, preserving all earlier pending work. A deterministic delayed-read
test reproduced saved history/view becoming empty during refresh. The provider
now retains only the matching-input/current-scope snapshot for display while
status remains refreshing and version access remains guarded. No persistence,
Auth, transport, timer, geometry or publication rules changed.

Provider tests passed 17/17. A real runner/store/transport with local PostgreSQL
and synthetic identities measured one baseline: 167ms local acceptance, 2,271ms
acknowledgement and 917ms fresh-session recovery. These include test overhead
and do not represent live latency or already-open second-device polling.
Full physical-phone offline reload/flicker remains open. The explicit offline
pending-read regression passed, as did Next Webpack/Vercel TypeScript and scoped
ESLint. The compiled saved-offline-Notes visibility check passed (1/1).
The developer then approved further Note startup investigation and sync timing,
deferring their review. The follow-up adds two production-route synthetic Auth
cases using the current Notes collection. A disposable browser process restarts
fully offline; both navigation and the next reload come from the actual service
worker. Both widths passed (2/2). Saved Notes never disappeared across four
five-second frame selections (1,205 frames), and reopening recovered exact text.
Final first-visible times were 473/563ms for cold/reload at 360px and
1,788/2,199ms at 390px. This does not certify physical phones or forced crashes.
Provider regressions passed again (17/17); the isolated credential-free Next
Webpack build/Vercel TypeScript and scoped ESLint passed.

The already-open receiver case passed (1/1), measuring 32ms local acceptance,
858ms acknowledgement, 29,848ms receiver inventory response and 30,279ms visible
recovery. The existing 30-second writing poll dominates this local synthetic
sample, rather than upload acknowledgement. Chapter/Log/shared records use
four-second retry polls in source; their end-to-end latency is not measured here.
No optimization or further product fix was made. Initial fixture failures were
corrected to wait for current account entry and assert the Notes collection;
earlier whole-journey fixture gaps remain open. The isolated check script now
accepts CIRCLE_OFFLINE_TEST_PATTERN while preserving its default selection.

No commit, deployment or hosted record/settings change. Existing pending work
is preserved. Bug, writing-contract, journey and continuity records are updated.
Review and phone checks stay deferred at the developer's request. The candidate
is ready for later review and separately authorized delivery. Live sync timing
still precedes selecting a production latency change.
[Follow-up evidence](../../USER_JOURNEY_TESTING.md#offline-note-startup-and-already-open-sync-timing---2026-12-12).
[Evidence](../../USER_JOURNEY_TESTING.md#offline-note-readable-snapshot---2026-12-12).

## Manual review UI follow-up - 2026-12-12

**Approval and Git.** Developer approved the concrete UI/test/document scope
after clarifying Ink buttons, account-only phone gutters, the joined Explore
shape and phone/laptop test coverage. Work is on `main` at `abf275d`, preserving
the existing single-name production onboarding fix and earlier checklist docs.
All work is uncommitted. No remote settings, accounts or personal records were
changed, and no deployment was made.

**Implemented.** Account forms align to 24px phone gutters and keep desktop
centering. Sign-in gains the animated eye; password setup shares visibility.
Ordinary non-action notices expire after four seconds; actions/progress and
inline corrections remain. Shared actions/choices use Ink with existing type,
size, press response and supported haptics. Single-choice onboarding saves and
advances without Continue; custom/multiple answers keep it. Back preserves the
Add another experience path. Orange shadows are removed, the named header/nav
surfaces lose white edge reflections, and Explore joins the outer bar while
Reflect keeps its curved divider. Home receives the grouped date/greeting in
place of the Imprint title, preserving the 06:00 date boundary.

**Verification.** Final Webpack build/Vercel TypeScript passed; scoped lint has
only the pre-existing shell `_` warning. Button-model tests passed 11/11, new
compiled UI cases 11/11 and selected synthetic production-setting Auth cases
7/7. Compiled primary-action comparisons, Reflect entry/editing and all three
tool matrices passed across the recorded selections. The 390px header test was
made atomic after separate round trips outlasted its animation. The final rebuilt
matrix/rapid-navigation selection passed 4/4; added doc links/anchors passed
32/32 and the whitespace check passed. Resting tool
floors remain 660px at 844px viewport height, with 24px anchors and natural
growth. Routine creation passed at three widths and saved-offline-Notes
visibility passed. Local Reflect stripes measured contrast 28 blurred/236 sharp.

**Limits.** The broader onboarding fixture stopped at its birthday-digit-fit
assertion; an older Note journey stopped at its outdated editor-entry step.
Default TypeScript retains the existing Cloudflare import error; the Vercel
configuration passes. ResizeObserver notices remain. Device haptic sensation,
new phone visuals and full artwork handoff remain unverified. Developer-reported
live passes cover one phone and a laptop, not two physical phones. Build/device
details remain unknown. Offline Note flicker, sync delay and live blur differences
remain open; source polling intervals are possible contributors, not measured
causes. No optimization or transport change was made.

**Records and next action.** Design, Page standard, onboarding/Home, decisions,
manual queue, work plan, roadmap, bugs and UX ideas record this slice. Review
the local candidate; delivery requires a separate request. After phone review,
measure offline Note startup and per-domain sync timings before proposing fixes.
The 100-second Imprint wait, Week/Today/dial redesigns, Reflect check-ins and
palette ideas remain planning work.
[Detailed evidence](../../USER_JOURNEY_TESTING.md#manual-review-ui-follow-up---2026-12-12).

## One name question in production - 2026-12-12

**Approval and Git.** The developer approved the reviewed local implementation,
tests and document scope. Work is on `main` at `abf275d`, preserving existing
uncommitted changes in Current Task, Manual Review Queue, Roadmap, Session
Handoff and Work Plan. No staging, commit, push, deployment or hosted account
change was performed.

**Implemented and verified.** Hosted onboarding now owns the single-name gate
in Preview and production. After password setup, a verified account without an
alias enters onboarding; the first name answer uses the existing Auth save
before advancing. Preview-only default invite handling is unchanged. Existing
aliases and saved draft positions retain their behavior. Four production-setting
and three Preview Chromium cases, 18 Auth/build-gate unit checks, focused ESLint,
TypeScript and a production-configured Webpack build passed.

**Attempts and limits.** The default Node shim could not find Node; bundled
v24.22.3 ran the checks. The first browser launch could not find the sandbox
cache; pointing Playwright at the installed cache resolved it without installing
a browser. Tests used isolated synthetic accounts. No layout, gestures, 06:00
attribution, publication or record-storage rules changed. React review found no
added hooks, fetching, state or accessibility changes. No measured problem
justified optimization. The tests do not verify delivered email or physical
phones. All six live manual tests remain pending; the live app is unchanged.

**Records and next action.** Design, onboarding spec, architecture, decision log,
Current Task, manual queue and journey evidence record this slice. Review the
local candidate. Delivery requires a separate developer request; after delivery,
test a fresh production invitation through the single-name path.
[Evidence](../../USER_JOURNEY_TESTING.md#one-name-question-in-production---2026-12-12).

## Live production manual verification - 2026-12-12

**Approval and Git.** The developer asked what work remained, requested manual
test steps and documentation updates, then explicitly approved the reviewed
five-file documentation scope. Work starts on `main` at `abf275d` with a clean
working tree. The scope covers Manual Review Queue, Work Plan, Roadmap, Current
Task and this handoff. No product code, tests, remote settings, account records,
invitations, commits or deployments are part of this task.

**Prepared.** The manual queue now holds six ordered tests for the live Ashen
app: fresh invitation and Imprint onboarding, password recovery and used-link
rejection, saved-record recovery on two phones, offline save and cold restart,
device-only drafts and competing Note edits, and account separation with phone
follow-ups. Each test includes expected outcomes. The setup calls for disposable
accounts, deployment/device/browser details, timing and separate installed-app
results. A computer may support an initial pass but does not satisfy two-phone
acceptance. All six result rows remain Not tested; no manual result was supplied.

**Status correction.** Work Plan and Roadmap now distinguish the delivered,
enabled production writing and combined sync from unverified live journeys.
The last recorded app delivery is `10dd4cc` on 2026-12-09. Existing bounded SQL,
browser, build and signed-out route evidence remains historical evidence, not
proof of fresh delivered email or two physical phones. Current Task identifies
manual verification as the active job. Prior entries below are retained as
history; older statements that sync was off describe those earlier states.

**Verification and limits.** Documentation preparation is complete. Final diff
review, 22 added local Markdown links/heading anchors, all six Not tested result
rows, and `git diff --check` passed. No runtime check is claimed. Product geometry, evidence, persistence,
06:00 attribution and immutable publications are unchanged. Separate deletion,
revocation, older-record/import compatibility, admin, install/update, regional
and operating/rollback gates remain open. No optimization is justified by this
documentation task. Google sign-in remains a separate future scope.

**Next action.** The developer starts test 1 with a fresh disposable inbox on
the live app, records the actual deployment and phone setup, and reports Pass,
Fail or Not tested with the observed behavior. Continue tests 2-6 in order;
keep failures, partial coverage and unperformed tests explicit. Detailed steps
and pending result rows are in the
[manual checklist](../../MANUAL_REVIEW_QUEUE.md#live-production-manual-checklist---2026-12-12).
[Recorded delivery](../../USER_JOURNEY_TESTING.md#production-sync-deployment---2026-12-09).

The following entries preserve prior session evidence and approval history.

## Production sync activation candidate - 2026-12-09

**Approval and Git.** The developer approved the concrete gate/test/doc scope,
then directed the Week goal migration onto CircleOS Server. A prior attempt
to apply it to Preview was blocked by automatic approval review; Preview was
left unchanged. Local work is on main at `a7482a4`, alongside the earlier email
templates and audit documents. The developer later approved final delivery;
app commit `10dd4cc` was pushed to fork/main and deployed successfully.

**Implemented.** Production combined sync has a dedicated build opt-in and
exact Ashen-host gate. It requires enabled writing sync and the existing main,
Vercel Production, production Supabase/auth and Imprint checks. Chapter, Log
and shared Routine/Week/Protocol use the derived host. Existing Preview/local
pilots are preserved; older Protocol history import remains local-only.

**Verified.** Gate/shared database tests passed 17/17; selected writing,
Chapter and Log database/transport/model suites passed 66/66. The isolated
shared-sync Chromium journey and four synthetic invitation/recovery cases
passed. A production-configured local Webpack build, TypeScript and Imprint
trace passed. Compiled-route tests verified host rejection, signed-out denial,
RPC forwarding/owner-denial handling, Week goal dispatch and closed legacy
import. Scoped lint/diff checks passed. Node v24.22.3 was invoked directly.

Production installed `20261209073745 week_goal_completion_sync`. The function
matches repository SQL. Hosted authenticated-role checks passed completion,
Undo, exact retry, stale conflict, wrong-owner/changed-retry/sessionless denial
and inventory recovery. Synthetic Auth/data changes were rolled back; zero
synthetic goal rows remained. RLS/grants were verified. No existing person’s
records were changed. Post-migration advisory checks completed; existing notices
remain recorded in the architecture. No geometry or persistence rules changed.

**Attempts and gaps.** Sandbox Chromium initially could not reach localhost;
the permitted run passed. Turbopack was interrupted after no further output.
Webpack initially hit sandbox output-directory EPERM, then completed with
permission. Synthetic browser and compiled-handler checks are not evidence
of delivered email or physical phones. Optimization was not justified by a
measured problem. Older-history/import and operating release gates remain open.

**Delivery result.** The developer approved committing/pushing the candidate
and enabling both Production settings. `10dd4cc` is Ready on the live Ashen
alias in deployment `dpl_AMhXLLNC5fHC5Z7VrD7SCGPZV7od`. Both Production flags
were read back with their intended values; Preview was unchanged. Live app
and callback GETs returned 200. Signed-out Chapter, Log and shared POSTs passed
the production host gates and returned the existing empty 503 denial.

**Next action.** The production settings are now
`CIRCLE_COMBINED_SYNC_PRODUCTION=1` and `NEXT_PUBLIC_CIRCLE_WRITING_SYNC=enabled`.
Verify the exact live deployment
using a fresh invite, password recovery, and two-phone/offline restoration
before wider invitations. Rollback retains the additive schema and receipts.
Architecture, writing-sync, record contract, decisions and current task are
updated. [Detailed evidence](../../USER_JOURNEY_TESTING.md#production-sync-activation-candidate---2026-12-09).

## Production emails and sync readiness - 2026-12-09

The developer approved production copies of Preview's invitation/recovery
emails and their repository/document records, then asked whether Preview sync
was fully copied and main was ready. Work started on main at `a7482a4` with
a clean tree. No commit or app deployment was made.

Both production bodies were saved in CircleOS Server's dashboard and verified
by reload/full-source equality. Production copies use the Ashen live callback,
retain the one-use hash/type and omit Preview from account wording. The old
recovery body could repeat `/os`; the replacement uses the exact callback.
The installed Codex Node v24.22.3 passed all 13 Auth unit checks after the
default node shim failed. Fresh live delivery/password and two-phone journeys
remain unverified.

The read-only hosted audit found matching code for all 36 Preview functions,
matching inspected schema/policies/indexes/triggers, no missing Preview relation
and no Edge Functions. Content service-role grants differ. Production's extra
RLS event-trigger function has an anonymous-execute advisory; its event-trigger
type was inspected and no data disclosure was established. Leaked-password
protection is disabled in both projects. No access policy was changed.

Ready production deploy `dpl_Eiz3VSyRLFrRMePfaH2YebEuUNLA` serves `a7482a4`.
Production Imprint is enabled in project configuration, but writing sync has
only a Preview enable setting. Chapter/Log/shared sync still reject production
hosts by design. Neither hosted database has later Week goal completion or
Protocol history import/rollback migrations. Database parity does not establish
an active production sync experience. No personal data was copied or changed.

Architecture, current task and journey records retain the findings. Next is
a reviewed production sync activation proposal and exact-candidate invited
journeys, including fresh email recovery and second-device/offline restoration.
The audit did not authorize that activation or additional migrations. Existing
phone, installation, owner-isolation and operating release gates remain open.
No geometry or persistence invariant changed.
[Evidence](../../USER_JOURNEY_TESTING.md#production-email-templates-and-server-readiness---2026-12-09).

## Shared page spacing trial - 2026-12-09

The developer requested committing all pending work from this session and
pushing `main` to `Rickie-fiend/the-circle-os` through the `fork` remote.
The reviewed delivery includes the solid Ink background, removal of app
outlines, shared spacing, tests and documentation. Remote `main` matched the
local base `937cbd8` before the commit.

The developer approved trying shared 24px outer and major-section gaps. The
logo bar now ends 24px above the first page item. Home's title and artwork
are 24px apart, with Home stacks 24px below the artwork. Today, Reflect,
Explore and onboarding follow the same major-section rhythm. Reflect detail
uses Back as the first item, with 24px before the App Box.

Nine compiled-CSS Chromium cases passed, including the six-tool/supporting-view
matrix at 360, 390 and 416px. The separate source onboarding journey passed
the progress/frame, heading/body and Home assertions. The production build,
TypeScript, scoped lint and diff check passed. The larger outer gap changes
the shared resting floor from 670px to 660px at 844px screen height. The
internal 24px content anchor and natural growth passed. Physical phone review
is next.
[Evidence](../../USER_JOURNEY_TESTING.md#shared-page-spacing-trial---2026-12-09).

## Remove app outlines - 2026-12-09

The developer explicitly requested removing Orange and Bone outlines across
the app, including interactive controls and keyboard focus. The shared rule
in `app/os/os-app.css` suppresses outlines on app elements and pseudo-elements.
The synthetic onboarding journey checked the next heading and completed Home
title. Compiled CSS checked the heading, Auth, navigation, Routine, onboarding,
feeling control and fields. The Next Webpack build and TypeScript passed.
Changes are local and uncommitted. Physical phone review is open.
[Evidence](../../USER_JOURNEY_TESTING.md#remove-app-outlines---2026-12-09).

## Solid Ink app background - 2026-12-09

The developer approved removing the Ether panorama and the glass panel
behind the completed Home Imprint. Work is local on `main`. Today, Home,
Reflect, Explore and opened tools use solid Ink. The Imprint keeps its
size and placement, including the handoff from onboarding and the edge
views on Today and Reflect.

The Next Webpack production build and four focused Chromium cases passed.
The checks covered the four tabs, opened Routine, glass in Routine and Notes,
the Imprint handoff and offline reopening. Physical phone review is open.
[Journey evidence](../../USER_JOURNEY_TESTING.md#solid-ink-app-background---2026-12-09).

## Quick Add goal save and Home visibility - 2026-12-09

The developer approved fixing the Quick Add goal save and showing goals
created today on Home. Before the fix, a localhost session saved one goal
but left the composer busy. The save was recognized by a temporary goal
object from a React updater. React could replay that updater and commit a
different object for the same goal. The save is now registered once and
matched against the saved goal's fields.

The localhost journey created a Task and then a Goal. The Goal closed the
composer, appeared on Home and survived reload as one record. A goal from
an earlier Circle day appears when it has a named step today. The focused
browser fixture passed the failed save, retry, reload, and 06:00 rollover in
React Strict Mode with source and compiled CSS. The other focused journeys
passed at 390 and 416px. The 360px case timed out in the combined source run
and passed on its own with compiled CSS. The production build and TypeScript
passed. Scoped ESLint reported the existing unused `_` warning.
[Home design](../../PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08).

## Shared primary button finish - 2026-12-08

The developer approved the update on `main` at `208a0e7` in Asia/Bangkok.
The live fork ref pointed to the same commit at the start of the task.
The button changes are local and uncommitted alongside the Home work below.

Routine's Create habit and Create task buttons provide the App Box wash,
soft Bone rim and neutral shadow for primary actions. The CSS applies the
finish to the daily-tool, Vision, sign-in and current glass Chapter and
onboarding actions. The design guide records 52px minimum height, 12px
radius, 18px bold text and 55% disabled opacity.

The Next Webpack build with TypeScript, lint, the button engine checks and
the compiled six-tool matrix passed. The final visual comparison matched
Routine creation, Vision and Deep Thoughts at 360, 390 and 416px. The
tests measured the 670px floor and 24px anchor in Note, Deep Thoughts, Habit
and Protocol. Auth and the
focused Habit onboarding checks passed. Broader checks found the birthday
wheel text-fit and Protocol title-selector failures described in the
[journey record](../../USER_JOURNEY_TESTING.md#shared-primary-button-finish---2026-12-08).

**Next action.** Review the primary action finish on a physical phone
alongside the pending Home review.

## Home glass stacks and Quick Add - 2026-12-08

The developer approved the local Home implementation on `main` at `208a0e7`
on 2026-12-08, Asia/Bangkok. The working tree already held the approved docs.
The [Home spec](../../PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08)
records the three stacks, direct checkoff and Undo, and signed-in Quick Add
with an Orange upward arrow. A goal is shown when a named Week step is due
today. Log uses the current hour and adds a moment when it is occupied.

The Next Webpack build with its TypeScript config passed. Five focused
Chromium cases passed with source CSS and with `CIRCLE_PRODUCTION_CSS=1`
at 360, 390 and 416px. They covered stack depth, touch and keyboard browsing,
completion, all five destinations, reload, local goal save retry, and the
06:00 Log rollover. The compiled selection passed 13 of 14 cases, including
the six-tool geometry matrix with the established 670px floor and 24px
anchor. The Week Monday-selection assertion also failed against the unchanged
`208a0e7` code. The separate live Today Log rollover passed. All 54 selected
model checks and `git diff --check` passed. Scoped ESLint reported the existing
unused `_` warning. Standalone TypeScript still reports `cloudflare:workers`.

Next, review the Imprint, touch motion and onscreen keyboard on a physical
phone. No commit or deployment. [Other UX ideas](../../UX_IDEAS.md).

The developer approved a Quick Add visual follow-up. The control now shows
only the selected destination name. The open menu uses the App Box blur on
its own surface. Its right edge aligns with the sheet and the menu overlaps
the upper rim. The text field and selector share one continuous surface.
The focused Chromium tests covered these changes at 360, 390 and 416px, and
the running localhost page was checked at 390px. Scoped ESLint passed.

The developer then moved the save choices to the Orange arrow. The sheet
contains the text field. The arrow opens the same blurred menu upward, and
choosing a destination saves immediately. A failed save keeps the text and
the choices can be reopened. The running localhost page opened the arrow
menu and saved a Note in an isolated test session. All five focused Chromium
checks passed, including closing and reopening the menu with the keyboard,
saving each destination, Log rollover and retry. Scoped ESLint passed.

The developer approved a further Home polish pass. The stack moves in 500 ms.
The outgoing bar shrinks and fades, the faint third bar grows and brightens
into the rounded second rim, and advancing past the last item returns to the
first. Home uses Routine's glass checkbox on the right. The Orange plus is
drawn with centered 20px strokes, and Quick Add uses a Bone keyboard outline.
The production build, scoped lint, and eight compiled Chromium cases passed.
Checks measured the 500 ms animation, growth and fade, right-side checkbox
alignment, wraparound, and keyboard focus at phone widths. Localhost also
showed the rounded rim and supported wraparound with saved test habits.

The developer approved clipping the lower rims to the area below the front
bar, removing the Quick Add outlines, and having the first bar shrink into
the top and fade before the next bar rises. Verification was skipped at the
developer's request.

The developer then reported that the Home artwork still appeared sharp through
the glass. Toggling the filter on the previous Home bar produced identical
pixels. Home now uses the opened App Box approach to route capture when
stacks are visible. A localhost comparison of the actual artwork shows the
background softening when blur is on. A Chromium regression compares stripe
contrast through the glass with the filter on and off. The pixel check passed
with source and compiled CSS. The Next Webpack build, scoped lint, and all nine
selected browser cases passed, including root swipes at 360, 390 and 416px.

## Merge the Preview branch into main - 2026-12-08

The developer approved merging all twelve remaining `paing-branch` commits
through `775ce6f` into `main` at `a76e0d3`. During conflict resolution, the
merge used the shared sync snapshot to preserve the later main ledger work.
It brings in the Preview password controls, saved feeling and direct Notes
artwork fixes, responsive navigation and shared feedback. The one-name
onboarding path retains its Preview gate.

Notes keeps ordinary pending work in the background. Choosing a conflict
copy still uses the visible Cloud and Device text. Protocol history rollback
keeps its distinct notice in the shared feedback bar. This Git merge changes
no Supabase settings or production migrations.
[Verification](../../USER_JOURNEY_TESTING.md#merge-the-preview-branch-into-main---2026-12-08).

## Published main and production schema promotion - 2026-12-08

The local snapshot `191fde8` merged with the fork's `af1bdcf` as
`9d8e960`. The fast-forward push went to `Rickie-fiend/the-circle-os`
`main`. GitHub confirmed the ref, and Vercel marked the merge Ready.
The combined Next build, 21 Chromium cases and 38 focused Node tests
passed. Routine creation retains its panel and saves to the durable
ledger when the shared-record pilot is active.

CircleOS Server recorded `20261208095037` for the verified Preview sync
schema. The comparison retained the existing Imprint setup and
production catalog behavior. The RPCs reject sessionless calls, and the
session check accepted an existing verified session. The live Auth
callback is already allowlisted. Invitation and reset templates still
need the production settings update and a complete email journey.
[Production record](../../PRODUCTION_ARCHITECTURE.md#production-supabase-schema-promotion).

## Main integration with Routine creation and sync - 2026-12-08

The merge combines the developer's local snapshot at `191fde8` with
`af1bdcf` from `fork/main`. It retains the Routine creation panel, the
standalone schedule controls, and the local Week and Protocol sync work.
The pilot closes the creation panel after the local sync ledger accepts
the record. An IndexedDB failure keeps the typed draft available for retry.

Next Webpack and TypeScript passed. Twenty compiled Chromium checks passed
for Routine creation, draft recovery, root swipes and Reflect. The
separate pilot fixture rejected a failed ledger save, retried and queued
one task and one habit while offline, then recovered both after reload.
Production Supabase catalog comparison found the existing Imprint setup
RPCs match Preview and identified missing sync tables and functions.
This comparison made no hosted database or Auth settings changes.
[Journey evidence](../../USER_JOURNEY_TESTING.md#main-integration-with-routine-creation-and-sync---2026-12-08).

## Athena and Vision detail styling - 2026-12-08, Asia/Bangkok

The developer approved the layout, copy and button update. The change is
local and uncommitted on `main` at `64407eb` alongside other work. The
opened Reflect views now use the shared App Box material. Athena's Reading
is the cover heading, Still learning is its empty body, and the archive opens
through History. Each of the three current declarations uses its own heading.
Set up and Save declaration use the shared panel surface and button rim.

The Next Webpack build with TypeScript, 34 focused Node tests, scoped ESLint,
and 19 compiled Chromium cases passed. Vision's short Pages held a 344px
minimum and 24px inset at 360, 390 and 416px. Editing grew the frame and
reload recovered the saved Mission Statement. Athena History kept its 24px
inset and let a long edition grow to 2456px without an inner scroller.
The six-tool matrix retained its 670px floor and 24px anchor at 844px tall.
The broad spacing audit stopped on Today before Reflect, and existing
ResizeObserver notices recurred. Next, review layout and touch behavior
on a physical phone.
[Journey evidence](../../USER_JOURNEY_TESTING.md#athena-and-vision-detail-redesign---2026-12-08).

## Week goal completion sync and writing copy selection - 2026-12-08

The developer reported that step completion synced and that the Week goal
check did not. Other checks in the developer's pass worked. The local code
uses an independent account revision for goal completion and Undo. Existing
step copies still supply missing goals and carry their own completion data.
In an unresolved writing comparison, the Cloud and Device text choose their
respective copy. Stale comparisons still require a fresh review, and the
existing local choice queue and histories remain in use.

The migration is in the main working tree. The candidate app changes also appear in the combined Preview checkout.
Continue on the two phones once a protected build and migration are approved.
[Journey record](../../USER_JOURNEY_TESTING.md#week-goal-completion-sync-and-writing-copy-selection---2026-12-08)

## Older Protocol history rollback pilot - 2026-12-08

The developer approved a local disposable pilot. The migration adds per-phase
approval, an operator-only batch rollback and an account-scoped approval plan.
The local queue keeps the original before projection. Reconnect removes only
revoked account copies that were created by the import. Work is in the main
working tree alongside existing changes. The separate Notes and Explore
Preview changes are in their existing checkout. No deployment or real import.

The rendered Chromium rehearsal passed using a production Webpack build and
disposable Supabase Auth and PostgREST. Both original copies survived. Cached
and fresh sessions showed only the unaffected history after rollback, and
the stale operation was refused. Next, review real owner mapping and the backup
restore before requesting an isolated hosted rehearsal.
[Journey record](../../USER_JOURNEY_TESTING.md#local-protocol-history-rollback---2026-12-08)

## Phone review and local Imprint fixes - 2026-12-06, Asia/Bangkok

The developer approved the dial reopen fix, direct Notes artwork, timing
investigation, and the review record. The selected feeling stays on the
device until Continue. Direct Notes entry draws the saved artwork while
writing activity loads. The Chromium fixture passed both paths, exact retry,
blocked-network reload, and fresh same-account recovery. Scoped lint passed.
Standalone TypeScript retains the known `cloudflare:workers` import error.
The Preview-configured Webpack build and Imprint trace passed.

The developer approved committing the four scoped files and pushing them to
the fork's `paing-branch`. Vercel marked `c6e6429` Ready and assigned the stable
Preview alias to deployment `dpl_8R5Xf59Lu7bMjPc7C15AmHHV5sou`. Authenticated
requests to `/os`, `/os/auth/confirm`, and `/os/today` returned HTTP 200.

The developer reported a creation wait over two minutes on Preview. The local
synthetic renderer measured 22.77 s. Repeat the two fixes on a phone and
record times from Continue to the first visible artwork and to Home. The
developer's remaining follow-ups are in the
[manual review queue](../../MANUAL_REVIEW_QUEUE.md).
[Verification](../../USER_JOURNEY_TESTING.md#manual-phone-review-and-local-imprint-follow-up---2026-12-06)

## One name question in Imprint Preview - 2026-12-06, Asia/Bangkok

The developer approved replacing the separate alias form on Imprint Preview
with the first onboarding question and pushing the change with its docs.
`5d42e8f` is on `paing-branch` and Ready on the stable Vercel Preview.
The sign-in and callback routes returned HTTP 200. With the Preview build gate enabled, the first
name saves through Supabase Auth before advancing. An existing alias seeds
fresh setup at birthday. Earlier setup keeps its saved place and alias.

Compiled Chromium exercised a fresh invitation, a failed alias save, retry
and reload, and an existing account with a saved alias and draft. Seven
focused browser checks, 15 unit and gate checks, and focused ESLint passed.
TypeScript still reports the unresolved `cloudflare:workers` import. Hosted
inbox-to-app review remains open.

## Preview password setup controls - 2026-12-06, Asia/Bangkok

The developer approved the demo behavior with Circle OS styles and specified
white for the visible eye and Orange for the animated crossed-out eye. The
local candidate at `work/combined-preview-2026-12-05` implements the same
password form for invitations and recovery. The Ink bar fills in quarters as
the password meets the length, uppercase letter, number and symbol rules.
Validation uses the existing unboxed notice and focuses the field that needs
attention. Cancel and sign out uses the shared plain-text action. At the
developer's request, `c3af479` was pushed to `paing-branch` and is Ready on the
stable protected Preview. The sign-in and callback routes returned HTTP 200.
Hosted review of the form with a fresh email link remains open.
[Verification](../../USER_JOURNEY_TESTING.md#preview-password-setup-controls---2026-12-06)

## Sign-in redesign for Imprint Preview - 2026-12-06, Asia/Bangkok

The developer approved the local redesign and Preview email drafts on
`main` at `64407eb`, alongside existing uncommitted Auth work. The shared
entry surface uses the Circle mark, dark glass and neutral fields. A stale
account error now asks the person to sign in again. The two email drafts
target the protected Preview callback. Auth controller, password gating,
account storage and opened-tool geometry were outside the change.

Node 24 passed all 13 Auth unit tests. Six compiled synthetic Chromium cases
passed after allowing access to the local fixture. They cover neutral focus
and caret colors at 360, 390 and 1280 pixels, invite and password setup,
reset, expired links, invalid configuration and account recovery. Hosted
inbox-to-app verification is still open. The current live reset template
produces a duplicate `/os` path that returned 404 during the read-only audit.
Live rollout follows Preview review.

The developer approved publishing the Preview redesign and email templates
and narrowed social sign-in to Google. The invitation and recovery templates
were saved in the isolated Imprint Preview dashboard. Both saved bodies and
callback types were verified after reopening. With explicit approval, the
six reviewed files were committed as `d6061e5` from the isolated worktree and
pushed to `paing-branch`. The hosted smoke check found a broad text-entry reset
removing the field borders and a public footer rule adding padding. The
scoped fix `551bab6` isolates the outlined auth fields and the help area.
All six focused synthetic Chromium cases passed again before that push.
Vercel marked `dpl_3saLt5vu3FuxUxFe1v9h43ahjT2L` Ready and assigned the
stable Preview alias to `551bab6`. Opera verified the hosted sign-in and
reset screens and the return to sign-in. The email field had a visible
Bone border, an Ink fill and a Bone caret in both views. The Preview push
contains only `a90ae8e..551bab6`. CircleOS Server was outside this rollout.

The approved control styling follow-up `4b8514f` is Ready on the stable
protected Preview at deployment `dpl_CbvhvVUtLRtRathMLXHqAAxovtNk`. Both
button sizes use the App Box glass. Email and password focus tints the
background and keeps the same resting border, with no outline in the
default color mode. All six focused browser cases passed. Hosted Opera
verified typing into both fields and the button finish on sign-in and reset.

The developer approved the sign-in error styling and Preview push.
`aa2bec4` is Ready on the protected Preview at deployment
`dpl_Gn724QBosqvEMWMSouMjtQTSWq5n`. Error notices use App Box glass, a white
square with an Orange exclamation mark, and no separate left rule. Seven
local Chromium checks passed. A synthetic failed sign-in in hosted Opera
confirmed the exact wording, even rim, icon colors and one live region.

The developer clarified that the intended error was the browser popup
for an email without an `@` and approved replacing it. The correction
`e0067b3` is Ready at `dpl_8dQp878Ynbb6TEqYguBFYQs39A5H` on the protected
Preview. Both forms now validate the email before sending any request,
show the glass notice and focus the field. Eight focused Chromium cases
passed. Hosted Opera confirmed the warning on both forms and verified
that correcting the email clears it. No hosted email was sent for this check.

The approved local styling follow-up removes the glass panel from auth
errors and retains the white square with an Orange exclamation mark.
Forgot password and Back to sign in are plain text buttons with keyboard
focus and at least 44px tap targets. All eight focused synthetic Chromium
checks passed again on the isolated deployment candidate. On the
developer's deployment request, `3ca2713` was pushed to `paing-branch`
and became Ready at `dpl_7AB3a4SoavYjutkqTATrqk16VkcJ`. Hosted Opera
verified the unboxed email error with its icon, and both 44px text actions
with no underline or border.

Google is disabled with blank OAuth credentials, and Preview currently
allows new signups. Keeping Google limited to existing invited accounts
requires verifying the account eligibility rule at the provider boundary.
[Verification](../../USER_JOURNEY_TESTING.md#local-sign-in-redesign---2026-12-06)

## Preview invite and password reset - 2026-12-06, Asia/Bangkok

The developer approved updating the isolated Preview Reset password template,
testing the account recovery and fresh invite, and recording the results.
Supabase Auth showed a confirmed test account with no password. The Preview
template now sends the supported one-use recovery hash to the protected
callback. Dashboard reload verified the saved link, all 13 focused Auth tests
passed, and the reset request returned HTTP 200. The developer opened the new
reset link and reported that it still landed on the Circle OS sign-in form.
On the next approved check, a fresh reset email reached the test inbox and
opened Set your password in Opera. A separate fresh invitation also arrived
and opened the password form. The earlier reset failure was not reproduced.
All 13 Auth unit tests and four focused synthetic browser cases passed. The
developer entered the first password, and hosted Auth confirmed it was saved.
Normal sign-in and password replacement on that account remain open. The
[manual review queue](../../MANUAL_REVIEW_QUEUE.md) remains deferred.
[Evidence](../../USER_JOURNEY_TESTING.md#preview-password-reset-email---2026-12-06)

## Signed-out session access - 2026-12-05, Asia/Bangkok

The developer approved a local migration, regression tests and documentation.
The protected Preview had denied a revoked refresh token while still allowing
the old access token to use direct writing RPCs. The new migration checks the
token's Auth session at the shared database boundary. All 40 focused tests
passed. Real local Supabase Auth and PostgREST reproduced and then blocked
reads, retries and writes with the revoked token. Fresh sign-in recovered
records and receipts, and local sign-out preserved a second device's access.
Test data, containers and volumes were removed. The migration and test changes
are uncommitted. The developer approved the migration and a normal sign-in
and recovery check on the isolated Imprint Preview. Hosted migration
`20261205003732 require_active_sync_session` matches the reviewed SQL. A fresh
sign-in recovered the exact synthetic Note and save receipt after normal
sign-out. Cleanup verified zero remaining test account, identity, session,
writing head and receipt rows. The hosted database regression then denied
reads, receipt access and saves after removal of a synthetic Auth session.
An independent active session and a new session recovered the same Note and
receipt. The transaction rolled back and cleanup checks found zero fixture
rows. Two Edge contexts verified that Circle OS Sign out removed the correct
hosted Auth session. The second browser kept writing access and fresh sign-in
recovered the exact Note and original receipt. Disposable account cleanup
passed. Direct writing API revocation after hosted sign-out remains open.
[Current task](CURRENT_TASK.md#signed-out-session-access---2026-12-05) ·
[Session check](../../ACCOUNT_WRITING_SYNC.md#live-session-check)

## Combined friends-and-family Preview - 2026-12-05, Asia/Bangkok

The developer approved the local implementation and verification. Chapter,
Log and shared Routine/Week/Protocol use their existing client and route
checks with an additional exact-host opt-in for the isolated Imprint Preview.
Writing must be enabled for the combined build. Older Protocol imports
still require the local pilot. Work is uncommitted alongside the existing
working tree on `main` at `64407eb`. No hosted changes were made.

The synthetic Preview Webpack build, 17 focused tests, compiled route smoke
checks, scoped lint and the Edge shared-sync browser fixture passed. The
compiled route checks used synthetic Auth and RPC responses. The next step
is review of the exact diff and explicit authorization for the protected
Preview deployment and hosted rehearsal. Phone acceptance is deferred.
[Verification](../../USER_JOURNEY_TESTING.md#combined-preview-local-verification---2026-12-05)

The developer then approved preparing the isolated snapshot. A detached
worktree at `work/combined-preview-2026-12-05` uses `af1bdcf` plus exactly
23 paths. Webpack, TypeScript, the Imprint trace script, 17 tests, three
compiled route checks and the Edge fixture passed on that snapshot. The
reverse-checked review patch is at `work/review/combined-preview.patch`
inside the worktree. Its SHA-256 is
`26f39bb57d714b44aa85685e9f9eff28b19707eab6ae93aa2af499b6e4bdd473`.
The isolated database migration list includes the required sync paths and
omits older Protocol import.

The developer approved committing the exact snapshot, deploying the
protected Preview and using disposable accounts. `a90ae8e` was pushed only
to the fork's `paing-branch` and the branch-only combined flag was set. Vercel
deployment `dpl_B1RNeU6zH7th4WRa37kFs7cauBqY` is Ready at the existing Preview
URL. Hosted route/RPC recovery, record isolation and stale-account denial
passed. The fresh-account Edge repeat passed the shared task and habit
journeys after an initial Undo timeout. Notes and Deep Thoughts UI saves
restored in a fresh account session. An unfinished answer stayed local.
Cleanup removed the four disposable users and the withdrawn Chapter and
found zero remaining fixture rows. Email delivery, Preview rollback and the
physical-phone checks remain open. No migration was applied.
[Hosted verification](../../USER_JOURNEY_TESTING.md#combined-protected-preview-rehearsal---2026-12-05)

## Older Protocol history import pilot - 2026-12-04, Asia/Bangkok

The developer approved a local pilot with synthetic records. It uses the
existing Past phases view and a confirmation showing the signed-in account
and eligible count. It retains the saved evidence and archive marker. The
source stays local while its copy waits for sync. A competing copy stays on
its original device. The accepted account record is shown in history.

Edge on the Webpack build used disposable local Supabase Auth and PostgREST.
The browser checks covered cancel, offline reload and exact retry, duplicate
and competing copies, fresh-session history, unknown wording and dates,
archive and account isolation. The shared-sync regression passed in Edge.
The focused tests and scoped lint passed. The application and migration remain
local alongside prior work at `64407eb`. The disposable database was empty
after cleanup.

Real-history import requires a reviewed account mapping, backup and rollback.
The integrated candidate and physical-phone acceptance remain open.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-protocol-history-import-pilot) ·
[Verification](../../USER_JOURNEY_TESTING.md#older-protocol-history-import-pilot---2026-12-04)

## Hosted Week review Protocol rollover - 2026-12-04, Asia/Bangkok

The developer approved the hosted rehearsal in the isolated Imprint Preview.
The `week_protocol_sync` migration was applied there as `20261204092904` and
remains installed. A localhost Imprint-enabled Webpack build used the hosted
Preview Auth and PostgREST. The repository remains local at `64407eb` with
working-tree changes. No commit or app deployment was made.

Edge at 390 × 844 passed offline finish and reload, exact receipt after a lost
reply, competing reviews, fresh-session History and the unsealed final-day
rollover. It restored the full submitted wording. A control account saved
reviews over a local draft and an older local phase without changing either
phase or publishing one. The database held two owner reviews, two owner
phases and no control phase. Build and 35 focused tests passed. Cleanup removed
both disposable accounts and confirmed zero fixture records or receipts.

Older device-only phase recovery, integrated candidate recovery and physical
phone acceptance remain open. The next step is a proposal for older-phase
handling.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-week-review-protocol-rollover---2026-12-04)

## Week review Protocol rollover - 2026-12-04, Asia/Bangkok

The developer approved the localhost sync slice and the two rollover rules.
Work is local on `main` at `64407eb`, alongside earlier changes. No commit or
deployment was made.

An explicit Week finish stages the review and its Protocol changes in one
device transaction. The database accepts them together. An unsealed active
phase ends with its dated evidence intact. A final seal already completed its
phase, so Week leaves that revision alone. An existing draft or active older
phase stays on its original device while the review saves. The next phase
starts on the next Circle week with the full captured words. History restores
the saved records and opening it triggers no new writes. The next-week goal
and step created here still use the existing local save path.

The production Webpack build, focused database and model tests, and Edge
checks used disposable accounts and a local Supabase stack. See the journey
record for exact coverage of retry, conflict, and recovery. The migration is
local. Hosted Preview verification, older-phase recovery and the combined
candidate remain open. The next step is to review the isolated hosted rehearsal.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-week-review-protocol-rollover) ·
[Verification](../../USER_JOURNEY_TESTING.md#week-review-protocol-rollover---2026-12-04)

## Hosted Protocol direct and Explore starts - 2026-12-04

Both Protocol migrations remain installed in the isolated Imprint Preview
with developer approval. Browser runs with real hosted Auth passed direct and
Explore starts in the signed-in pilot and the Week review regression in the
Imprint-enabled build. Initial Protocol navigation timed out in the latter
build. Both builds, 53 focused tests and scoped lint passed. Cleanup found
zero disposable accounts, records, receipts or catalog editions. Week-created
phases, older-phase compatibility and the combined candidate remain open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-protocol-direct-and-explore-starts---2026-12-04)

## Friends-and-family readiness - 2026-12-04

The Roadmap and Work Plan now record bounded hosted evidence for Chapter and
Log and the Routine and Week rehearsals. The next proposed slice is Protocol
sync, followed by one invited release candidate and combined account
recovery. The engineering queue includes account and deletion safeguards,
invite delivery, install/update, regional connectivity and test operations.
Automatic production writing sync is off.
[Engineering readiness](../../WORK_PLAN.md#engineering-readiness) ·
[Release gates](../../ROADMAP.md#release-gates)

## Hosted completed Week review rehearsal - 2026-12-04

The developer approved applying and retaining the existing Week review
migration in the isolated Imprint Preview. The rendered browser check used
real hosted Auth and the explicit Workshop review on Today. Draft resume,
offline completion, exact retry, competing review retention and fresh-session
History passed. Restoring the review created no next-week records. The
control History was empty. Hosted task, habit and template regressions,
the Webpack build, 38 focused tests and scoped lint passed. All disposable
accounts, personal records, receipts and catalog fixtures were removed.
Physical-device acceptance remains open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-completed-week-review-rehearsal---2026-12-04)

## Hosted Routine template adoption rehearsal - 2026-12-04

The developer approved applying and retaining the Routine template migration
in the isolated Imprint Preview. A localhost build used real hosted Auth,
the unlisted catalog fixture and the shared sync route. Preview saved no
account record. Explicit adoption, exact retry, competing offline copies,
dated checks and Undo, and fresh adoption after both items stopped all passed.
Week-to-Routine, standalone tasks and both habit paths passed on the updated
route. The Webpack build, 31 focused tests and scoped lint passed. Cleanup
found no fixture accounts, personal records, receipts or catalog entries.
The completed Week review follow-up is recorded above. Physical-device
acceptance remains open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-routine-template-adoption-rehearsal---2026-12-04)

## Hosted Routine and Imprint habit rehearsal - 2026-12-04

The developer approved applying and retaining the Routine habit migration in
the isolated Imprint Preview. The localhost browser run passed new Routine
habit sync, check and Undo for the confirmed Imprint habit, and both existing
task regressions. History preserved the earlier Circle day and action after
rename and schedule change, exact retry reused one revision, and the control
account stayed isolated. Cleanup found no fixture accounts, sessions, task
or habit records, Imprint setups or receipts. The Webpack build, 26 focused
tests and scoped lint passed. Template adoption, completed Week reviews and
physical-device acceptance remain open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-routine-and-imprint-habit-rehearsal---2026-12-04)

## Hosted standalone Routine task rehearsal - 2026-12-04

The developer approved applying the standalone Routine migration to the
isolated Imprint Preview and retaining it there. The localhost build with real
hosted Auth passed the Week-to-Routine regression and the standalone task
journey. One-time completion and Undo kept one task ID. Repeating history
preserved wording, separate Circle days, dated Undo and archive. Pending
creation survived reload, an exact retry kept one revision, and a competing
edit stayed on its device. The control account stayed empty. Cleanup found
zero fixture users, identities, sessions, heads and receipts. The Webpack
build, 25 focused tests and scoped lint passed. Physical-device acceptance
and the remaining Routine and Week paths stay open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-standalone-routine-task-rehearsal---2026-12-04)

## Hosted Week-to-Routine sync rehearsal - 2026-12-04

The developer approved the isolated Imprint Preview after both Free project
slots were found occupied. The existing base Week-step migration was applied
there and remains installed. A localhost build and real hosted Auth passed
the shared task, history, Undo, offline reload, lost reply, competing edit
and control-account checks. Cleanup found zero fixture users, identities,
sessions, heads and receipts. The hosted test flag requires the server's
explicit test origin to match its Supabase URL. Seven focused database tests,
the isolated Edge regression, gate checks, TypeScript and scoped lint passed.
Physical phones and hosted acceptance of the wider Routine and Week paths
remain open.
[Verification](../../USER_JOURNEY_TESTING.md#hosted-week-to-routine-rehearsal---2026-12-04)

## Protocol template start sync pilot - 2026-12-04

The developer approved syncing explicit Protocol template Start on localhost.
Work is local on `main` at `64407eb` alongside earlier changes. The catalog
reader queues the phase before opening Protocol. Phase revisions preserve
template provenance and fixed agreements, and competing copies stay local.
All 44 focused tests, the isolated Chromium fixture and the rendered local
Supabase journey passed. TypeScript, scoped lint and diff checks passed.
[Journey record](../../USER_JOURNEY_TESTING.md#protocol-template-start-sync-pilot---2026-12-04).
Hosted and phone acceptance remain open. No commit or deployment.

## Protocol phase sync pilot - 2026-12-04

The developer approved the localhost slice for phases started directly in
Protocol. Work is local on `main` at `64407eb` alongside earlier changes.
The pilot gives each phase a revision containing its terms, checks and seals.
The final seal and completed run share one write. Competing starts and edits
stay in the originating device ledger. All 45 focused tests, the isolated
Chromium fixture and the rendered localhost Supabase journey passed.
[Journey record](../../USER_JOURNEY_TESTING.md#protocol-phase-sync-pilot---2026-12-04).
Hosted and phone acceptance remain open, with writing sync first in the
deferred device queue. No commit or deployment.

## Completed Week review sync pilot - 2026-12-03

The developer approved syncing newly completed reviews on localhost. Work is
on `main` at `64407eb` alongside earlier changes. One immutable review per
account and Circle week appears in Week History. The existing queue keeps
pending records and competing copies. Restore writes only the Week record.
Pilot drafts preserve local resume through reload. All 32 focused tests,
the isolated Chromium fixture and the rendered local Supabase journey passed.
TypeScript, scoped lint and diff checks passed.
[Journey record](../../USER_JOURNEY_TESTING.md#completed-week-review-sync-pilot---2026-12-03).
Hosted and phone acceptance remain open, with writing sync first in the
deferred device queue. No commit or deployment.

## Routine template sync pilot - 2026-12-03

The developer approved the localhost Routine template pilot. Work is local
on `main` at `64407eb` alongside earlier changes. Explicit Add to Routine
queues one source snapshot and all initial items before entering Routine.
The account exchanges it atomically with an exact receipt. Item revisions
retain history, and a competing offline group stays in its originating
device's ledger. All 27 focused tests, the two-session rendered journey,
and the isolated Week/task/habit regression passed. TypeScript, scoped lint
and diff checks passed. [Journey record](../../USER_JOURNEY_TESTING.md#routine-template-sync-pilot---2026-12-03).
Hosted and phone acceptance remain open, with writing sync still first in the
deferred device queue. No commit or deployment.

## Routine habit sync pilot - 2026-12-03

The developer approved the localhost habit pilot. Work is local on `main`
at `64407eb` alongside earlier changes. New Routine definitions and
dated checkmarks use the existing local queue and exact receipts. The
Imprint setup record retains ownership of its habit definition and shares
its stable ID with the dated checkmark path. History keeps its original
wording and Circle day. The focused database and model selection passed
22/22. The isolated Chromium ledger fixture and the rendered local Supabase
journey passed. TypeScript, scoped lint and diff checks passed. See the
[journey record](../../USER_JOURNEY_TESTING.md#routine-habit-sync-pilot---2026-12-03)
for the retry, schedule and dated-history checks. Hosted and phone acceptance
remain open, with writing sync first in the deferred device queue. No commit
or deployment.

## Standalone Routine task sync pilot - 2026-12-03

The developer approved extending the localhost pilot to new tasks created
with Routine's Add task control. Work is on `main` at `64407eb` alongside
existing local changes. The pilot uses the same owner-scoped account queue
and exact receipts as the Week task path. A one-time completion stays on
its task. For repeating tasks, each Circle day's completion or Undo has
a separate revision and keeps its saved wording. A schedule change preserves
past dates. The follow-up migration uses the existing localhost flag. The
combined Week and Routine browser test passed against local Supabase, with
20 focused database and model tests, the Vercel TypeScript check, and scoped
lint also passing. The browser needed real time zones to test two Circle
days while preserving Auth's clock. The run confirmed recovery after reload
with sync blocked. One-time Week steps still restored and completed through
Routine. Existing GoTrue notices recurred. The disposable stack was removed.
Hosted and physical-phone acceptance remain open. The edits are uncommitted.
The habit follow-up is recorded above.
[Contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-standalone-routine-task-pilot) ·
[Checks](../../USER_JOURNEY_TESTING.md#standalone-routine-task-sync-pilot---2026-12-03)

## Circle OS screenshot set - 2026-12-03

The approved review gallery has individual PNGs from a 390 × 844 Chromium
viewport. It includes Imprint setup, Home, Today, Reflect, Explore, and the
six daily tools. The capture used sample data and the existing browser test
fixtures. The automatic handoff timed out in the capture run. Home was
captured with a completed sample profile and the generated artwork.
[Gallery](../../../artifacts/circle-os-screenshots/index.html) ·
[Journey evidence](../../USER_JOURNEY_TESTING.md#circle-os-screenshot-set---2026-12-03).

## Routine and Week shared-task sync pilot - 2026-12-03

The approved pilot is implemented locally behind the localhost flag. It sends
new one-time Week steps with their task and goal, stores exact receipts and
retains competing device copies. The approved December 3 follow-up on `main`
at `64407eb` added a rendered browser test. The 390 × 844 Chromium journey
passed against local Supabase Auth and PostgREST. It verified one task across
Week and Routine, completion history, Undo, reload while sync was blocked,
and account separation. The focused database and model checks passed 19/19
and the test file passed lint. The existing GoTrue client notice recurred.
The later standalone task follow-up above reran the browser journey and
passed TypeScript with the Vercel configuration. Phone work remains in the
[deferred review queue](../../MANUAL_REVIEW_QUEUE.md).
[Pilot contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#local-one-time-week-step-pilot) ·
[Verification evidence](../../USER_JOURNEY_TESTING.md#rendered-week-to-routine-sync-check---2026-12-03)

## Routine and Week shared-task sync preparation - 2026-12-03

The developer approved the local contract and verification pass. Focused
Routine and Week tests passed 26/26. An additional model check used two
serialized snapshots and verified empty state, one shared task ID, completion
in both views, original repeating-task wording and dated undo after reload.
The follow-up saved the original wording and Circle day for new one-time
completions. The Bangkok-to-UTC reload regression verified Routine Record,
Week History, Undo, re-completion and legacy fallbacks. The focused selection
passed 90/90 before the shared-task transport was added.
[Record contract](../../PERSONAL_RECORDS_AND_ATHENA_PLAN.md#proposed-routine-and-week-shared-task-sync-contract)

## Chapter sync hosted verification - 2026-12-03

The developer approved automated hosted Chapter verification and a file for
deferred developer checks. Seven focused database and history tests passed.
The isolated Imprint Preview database passed the transactional check for the
original edition, conflict head, finish retry, owner isolation, deletion
cascade and stale replay denial. The synthetic fixture rolled back.

On December 4, a temporary localhost build connected to the isolated Preview
and passed both browser conflict choices and the offline account-deletion
journey. The original edition, both saved copies, exact retry and read-only
completion were verified. The deleted account's stale browser returned to
sign-in and its queued answer could not restore data. The recreated account
started fresh and the control run stayed intact. Cleanup found no fixture rows.
Physical-phone checks remain deferred, with writing sync first in the
[manual review queue](../../MANUAL_REVIEW_QUEUE.md).
[Browser evidence](../../USER_JOURNEY_TESTING.md#hosted-chapter-sync-browser-follow-up---2026-12-04)

## Isolated writing sync Preview - 2026-12-03

The developer approved preparing a protected Preview on `paing-branch` for
one phone and the PC, with disposable accounts. Vercel rebuilt `c4bbcce` as
Preview after the branch-only writing sync flag was set. The Preview uses the
isolated Imprint Preview database. Both writing migrations and the expected
authenticated-only RPC grants were present. CircleOS sign-in loaded on the PC.
Production writing sync stays off.

The developer deferred the device check until they are available. Create two
confirmed disposable users in the isolated project. Sign in with the test
account on the phone, finish Imprint setup if prompted, then sign in with
the same account on the PC. Use the control account to verify isolation.
The phone-and-PC pass can start when the developer is available. Physical
offline restart and verification on two real phones remain open.
[Preview and test record](../../USER_JOURNEY_TESTING.md#isolated-writing-sync-preview---2026-12-03).

## Friends-and-family sync scope - 2026-12-03

The developer confirmed that the 10–20 person test requires automatic sync of
saved personal records. A one- or two-person rehearsal can happen sooner for
feedback on onboarding and daily use. Drafts stay on the device where they
were written. Offline saves stay there until the account confirms them.

The isolated two-phone writing check is first in the deferred device queue.
The agreed order continues through Chapter and Log, Routine and Week together,
Protocol, and whole-account recovery of saved records, history and Imprint
progress on a second phone. Production writing sync stays off.
[Agreed order and checks](../../WORK_PLAN.md#friends-and-family-sync-scope).

## Hosted Imprint phone report and offline Home refresh - 2026-12-02

The developer approved investigating the reported offline artwork, first-entry
centering and reveal wait. They completed onboarding for new and existing accounts
on Vercel. Offline reload or reopen showed Testing Sori. The service-worker fix
is local and refreshes offline shell documents and their versioned entry assets
after online entry. The Chromium regression reproduced the stale document and
verified the refreshed document and personal image in separate fixtures.

The tested Home bounds matched before and after a scroll to the bottom of Today
at both emulated sizes. A local fresh render took 12.63 s, of which 11.03 s was
lighting and artwork preparation. On December 3 the developer deferred their
review. Carry forward offline recovery and first-entry centering on a physical
phone, hosted save-to-first-frame timing, and the glass treatment across Home,
Today and Reflect for that review. The fix remains local.
[Journey evidence](../../USER_JOURNEY_TESTING.md#hosted-imprint-phone-report-and-offline-home-refresh---2026-12-02).

## Stable glass, quiet Notes and shared header slot - 2026-12-08

The local candidate is based on the deployed `c619057` Preview. Notes keeps
routine sync invisible, offers conflict review in the notice bar, and keeps
the original histories in the existing record store. Add Note can be tapped
as soon as the collection arrives. Root pages render their glass without a
fading wrapper. The wordmark and notice share a slot beside the account
button, with a floating notice when the header scrolls away.

The developer requested publishing this candidate to the protected
`paing-branch` Preview. Next, confirm first-frame blur and the header slot on
a physical phone.
[Journey record](../../USER_JOURNEY_TESTING.md#stable-glass-quiet-notes-and-shared-header-slot---2026-12-08)

## Quiet feedback, one-tap Back and route transitions - 2026-12-08, Asia/Bangkok

The developer approved the bar, Note Back, and transition scope. The local
changes in `work/combined-preview-2026-12-05` add one glass feedback bar and
move app-wide errors and progress into it. Field feedback and data-review
choices stay beside their controls. Note Back accepts an early tap, waits for
local acceptance, and resumes after retry when needed. Tabs use page
crossfades and the active route supplies the background styling.

The developer approved pushing the tested candidate, including the earlier
swipe-gap fix, to the protected `paing-branch` Preview. Check Note Back
immediately after typing, Explore
to Reflect, rapid tab taps, and the bar with the keyboard open. Keep the
previous Imprint and account recovery deferrals.
[Journey evidence](../../USER_JOURNEY_TESTING.md#quiet-feedback-one-tap-back-and-route-transitions---2026-12-08)

## Open-space swipes on Today and Explore - 2026-12-08, Asia/Bangkok

The developer approved the shared gesture fix, browser regression and records.
The changes are uncommitted in `work/combined-preview-2026-12-05` at `c6e6429`.
The handler checks the starting point when the browser sends an out-of-bounds
touch to a carousel track. Only a touch that actually lands on open root space
can move tabs. Nine Chromium checks passed against the compiled Preview CSS.
Next, review and recheck the two gaps on a physical phone once this build is
available there. Imprint and account recovery reviews are deferred.
[Journey evidence](../../USER_JOURNEY_TESTING.md#open-space-swipes-on-today-and-explore---2026-12-08)

## Rickie-fiend main integration — 2026-12-01

The developer approved a fast-forward push to Rickie-fiend `main` with the
published `paing-branch` commits through `c4bbcce` and project changes from
both local worktrees. The integration checkout preserves the signed-in glass
header and includes the Routine creation, birthday, Log, Week and Explore
changes. The original worktrees retain their working copies. Chat attachments,
the runtime log changes and local Supabase scratch files were excluded.

The combined Next.js Webpack build and TypeScript check passed. Five focused
Chromium tests passed for root swipes and Routine creation, including save
retry, account-scoped drafts and recovery of earlier Habit drafts. All 29
focused button, Imprint build gate and Auth assertions passed after updating
the Dreamline assertion to follow the shared Routine version constant.
Physical-phone and hosted onboarding release checks remain open.

## Birthday and shared app UI — 2026-11-30

The developer reviewed both implementation passes and approved this docs-only
update. Work is on `paing-branch` at `44cb9f1` with uncommitted code, tests and
docs. The branch has one prior local commit over `fork/paing-branch`.

**Verified locally.** The Year wheel fits four digits. Log rows use 8px
vertical padding, one activity alignment and 44px controls. Log and Week
Back restore focus and scroll. Week opens new goal steps, handles the Sunday
rollover, fades offscreen dates and shows Bone hours. Today shows saved
Habit actions and **All done for today**. The checked Routine row still
uses the user's **Who this makes you** wording. Explore loads without a
visible loading message and offers retry after failure. The root header
uses an 8px mark-to-text gap and 24px mobile gutters.

Chromium covered 360–416px across the two passes. The Routine frame measured
670px with a 24px content anchor at 360px and 390px in the six-tool fixture.
Focused lint, Vercel TypeScript and model selections passed. Two design
source assertions also fail at the committed baseline. Vite emitted existing
ResizeObserver notices. The [journey entry](../../USER_JOURNEY_TESTING.md#birthday-and-shared-app-ui--2026-11-30)
records the checks and limits.

**Release.** Hosted evidence is from the earlier protected Preview, revision
`c715a95`, beginning at the habit step. The full invitation-to-Home journey,
an existing Day One fixture, and physical-phone review remain open for the
new build. The production gate excludes `main` and the live Supabase project
lacks the Imprint setup table and save function. The invited test still
requires safe sync, recovery and manual deletion. Review production migration
and activation separately. [Roadmap](../../ROADMAP.md#release-gates).

**Next action.** Review the Routine creation panel proposal. The panel still
needs an approved choice for schedule and cue fields and draft behavior.

## Earlier handoff snapshots

The entries below preserve the original test evidence and scope at each date.


## Home glass and Ether background - 2026-12-01

The developer approved a shared glass panel below the alias heading on
completed Home, a header matching the bottom pill and Explore circle, and
Ether at 50% opacity with coverage behind the header. The LAN preview runs
in Test mode. The signed-in fixture supplies the account menu and verified
its matching glass and Escape focus return. Review the foreground and
background together on a physical phone. See the
[local checks](../../USER_JOURNEY_TESTING.md#home-glass-and-ether-background---2026-12-01).

## Required Imprint onboarding rollout - 2026-12-01

The developer approved combining the hosted renderer and save fixes with the
newer onboarding and Home code. Production now has an explicit build opt-in
guarded by `main` and the live Supabase target. The Preview settings still
require the isolated project. The local production-configured Webpack build,
trace check, focused model and database tests, lint and database-backed
Chromium journey passed. [Verification](../../USER_JOURNEY_TESTING.md#required-imprint-onboarding-release-candidate---2026-12-01)

The isolated `paing-branch` rollout spans `dc96ca7` through `c4bbcce`. The
[protected Preview](https://the-circle-os-git-paing-branch-circle-os.vercel.app/os)
is Ready with the default Supabase invite fix. The Preview Site URL points to
its hosted callback and Supabase accepted a fresh invitation. Finish inbox,
phone, existing-account and installed-app checks before production review.
The live setup migration and Production flag are pending.
[Rollout](../../ONBOARDING_SPEC.md#invited-account-rollout)

## Reflect glass and panel removals - 2026-12-01

The developer approved removing the suggestion box, completed Chapter History,
and Resume Day One from Reflect. Saved completed and unfinished chapter runs
stay in storage. Reflect and Today share the same glass rules. Reflect releases
the route fade layer when the panels settle, so they can blur the Imprint
behind them. Work is local on `main` at `64407eb` with existing edits. See the
[latest checks](../../USER_JOURNEY_TESTING.md#reflect-glass-and-panel-removals--2026-12-01).

## Reflect app overview - 2026-12-01

The developer approved the local `/os/mirror` overview and the empty discovery
detail. Work is local on `main` at `64407eb` alongside existing changes.
The overview uses shared glass and type. It reads authored editions and
account-scoped completed Imprint answers. Existing declaration, reading and
Chapter History paths retain their existing record logic. See the
[app checks](../../USER_JOURNEY_TESTING.md#reflect-app-overview--2026-12-01).
Hosting and the choice of discovery source remain open.

## Reflect draft review - 2026-12-01

The developer approved the two-panel draft. Athena’s readings owns the top
glass panel. What matters to me and What I’m learning share the lower panel,
with an Orange divider. The visible Reflect heading is removed. Chromium
verified the new layout and existing interactions at 360, 390 and 416px.
[Two-panel checks](../../USER_JOURNEY_TESTING.md#reflect-glass-panel-draft--2026-12-01).

The developer approved the standalone draft revision with Athena’s readings
first. The fragment and its standalone export are local on `main` at `64407eb`,
alongside existing edits. The draft now uses one tappable row per section,
shows first-visit empty states via a checkbox, and returns focus to the row
that opened each detail.

Playwright Chromium passed at 360, 390 and 416px with keyboard and touch
entry, History and Back, and reload of the first-visit setting. The
[journey record](../../USER_JOURNEY_TESTING.md#reflect-draft-review--2026-12-01)
has layout measurements. The preview uses fictional records. Live Reflect
implementation and the discovery-source decision remain open.

## Imprint on Ink - 2026-12-01

The developer approved archiving the museum gallery and restoring the full
Imprint area on Ink. Work is local on `main` at `64407eb` alongside existing
edits. The gallery draft and three WebP layers retain their original bytes.
The [archive](../2026-12-01-museum-gallery/README.md) has the former
styling, setup and prior checks. The Home heading and navigation flank the
same shared artwork used by Today and Reflect.

Focused Chromium checks at 360, 390 and 416px verified a one-screen Home,
a fixed artwork frame through onboarding, and its placement on direct
visits to Home, Today and Reflect. Plain Ink was kept after a temporary
Charcoal light comparison. The existing full pilot journey timed out.
See the [journey checks](../../USER_JOURNEY_TESTING.md#imprint-on-ink---2026-12-01).
The next visual review is on a physical phone. No commit or deployment.

## Braided onboarding feeling dial - 2026-11-30

The developer approved integrating the shared dial in the onboarding preview
and signed-in Imprint pilot. Work is local on `main` at `64407eb`, alongside
earlier edits. The new artwork has 15 Bone and six grey strands. Short Orange
highlights travel along the unanswered dial. Selected Orange stops where
the person stops, grows brighter toward 10 and keeps the grey strands visible.

The [onboarding spec](../../ONBOARDING_SPEC.md#preview-and-feeling-behavior) records
the cue, reduced motion, forced colours and save behaviour. The production
build, three phone-width dial fixtures, actual 360px question check and
signed-in synthetic Home handoff passed. See
[journey evidence](../../USER_JOURNEY_TESTING.md#braided-onboarding-feeling-dial--2026-11-30).

**Next review.** Try the cue and the settled dial on a physical phone.

## Artwork and root swipes - 2026-11-30

The developer approved the development-only feeling dial and root swipes
after reviewing the Reflect concept. Work is local on `main` at `64407eb`,
alongside existing edits. The dial study at
`/onboarding-preview/feeling-study` uses temporary values and the existing
0–10 dial interaction. The strand artwork moves from Bone and grey on the
left to brighter Orange on the right.

The shared shell recognizes touch swipes in open space across Today, Home,
Reflect and Explore. The carousel, Page and vertical scroll checks passed
in Chromium at 360, 390 and 416px. The
[Page standard](../../../app/os/APP_SESSION_STANDARD.md#navigation-and-entry) and
[journey record](../../USER_JOURNEY_TESTING.md#artwork-and-root-swipes--2026-11-30)
describe the gesture boundaries and test results.

**Next review.** Check the strand dial and gesture competition on the
physical phone. Gather references for pillars, statues and tiny circles.
Reflect still needs a discovery-source decision and a reviewed scope for
wiring the layout to the existing histories and records.

## Completion checkbox panel glass - 2026-11-30

The developer approved the preview and the local implementation for Routine,
its onboarding preview, Week, and Protocol. The work is uncommitted on
`main` at `64407eb` alongside existing edits.

The 28px completion face now uses the App Box glass wash, Bone border, and
neutral shadow. Interactive checkboxes retain the 44px target, press and
release motion, 300ms Orange fill, and white checkmark. The onboarding face
stays unchecked and read-only. The design guide, Page standard, and decision
log record the approved finish.

The production build and 13 compiled-CSS Chromium cases passed. The focused
onboarding case passed at 390px. The broader onboarding cases stopped at
an earlier saved-draft assertion. The next review is the checkbox finish on
the physical phone. [Journey evidence](../../USER_JOURNEY_TESTING.md#completion-checkbox-panel-glass---2026-11-30).

## One-tap habit and open Imprint reveal - 2026-11-29

The developer approved one tap to save the habit and open feeling, a reveal
without visible status copy or glass, and a focused artwork quality pass.
Chromium verified the updated confirmation, receipt gate, and stable Home
handoff. The bottom bar uses the same shell gutter on the four root routes.
The navigation tests passed at 360px, 390px and 416px and confirmed alignment
inside Routine and Notes. New artwork uses the shared material pass and a
spacing adjustment that preserves crossing clearance. Existing account
artwork remains saved in its current form. Physical-phone review remains open.
[Journey evidence](../../USER_JOURNEY_TESTING.md#one-tap-habit-and-open-imprint-reveal---2026-11-29).

## Verified Imprint setup pilot - 2026-11-29

The developer approved this isolated slice. Work is uncommitted on `main`
alongside earlier local changes. In development, the pilot accepts Supabase
auth for a loopback Supabase origin. The setup ledger retains the current
answers, pending revision and artwork. The first reveal waits for the exact
completion receipt. The generated form supplies the Home, Today and Reflect
artwork. Routine uses one setup habit identity, with checkmarks saved on the
current device.

The focused model and database checks passed, including the 06:00 feeling
boundary, changed-payload retries, account denial and archive suppression.
All 36 one-day color samples across six generated forms produced Orange at
390px. Chromium passed the lost-response, competing-draft and cached-return
checks with a disposable PostgreSQL-backed transport. Two verified users
passed the separate local Supabase API check. The full browser journey with
actual Supabase Auth and the physical-phone review remain open. No hosted
migration or rollout was performed.
[Journey evidence](../../USER_JOURNEY_TESTING.md#verified-imprint-setup-pilot---2026-11-29).

## Imprint-only app pilot - 2026-11-29

The local development account pilot uses Imprint setup for entry to the app
routes. Existing Day One status has no role in entry. Day One launch and
Reflect history and resume links are hidden in the pilot. Setup completion
opens `/os/home` as `{alias}’s imprint`. The shared frame retains the artwork
through the route change. Protocol and the other app routes become available
after setup.

Enable the pilot with `NEXT_PUBLIC_CIRCLE_AUTH_MODE=test` and
`NEXT_PUBLIC_CIRCLE_IMPRINT_ONBOARDING_PILOT=1` in development. It uses
account-separated browser drafts. Verified-account writes, the real habit
receipt, and the shared Home activity projection remain open.
[Pilot checks](../../USER_JOURNEY_TESTING.md#imprint-only-app-pilot---2026-11-29).

## Signed-in Imprint pilot approval - 2026-11-28

The developer approved opening signed-in Home automatically after the final
feeling save and completed reveal. Home shows `{alias}’s imprint`. The
[onboarding spec](../../ONBOARDING_SPEC.md#approved-signed-in-imprint-pilot)
records the five approved steps and the
[Page standard](../../../app/os/APP_SESSION_STANDARD.md#journeys-and-completion)
records the ending decision. The current bundled-run filter and the account
record and sync contracts require review before connecting saved account state.
The account loader now retains saved Day One runs. Reflect reads completed
Day One in Chapter History and resumes unfinished runs on their exact
published versions. The 14 focused model checks passed, including the
current Week access rule. Already missing runs still need a verified
same-account copy. The 360px and 390px synthetic-account browser journeys
verified history, resume after reload and account isolation. The signed-in
pilot remains pending.
[Journey evidence](../../USER_JOURNEY_TESTING.md#day-one-retention-and-resume---2026-11-28).

## Compact Imprint bases and split artwork - 2026-11-28

The approved development preview now derives the surface from compact
full-precision bases. All families matched the older prepared geometry
at both sampling levels. The real preview API sends the live reveal
without waiting for transparent still encoding. Reduced motion and
unavailable WebGL use a separate still request.

Live desktop fresh cases took 9.15–13.79 seconds from feeling save to
first visible artwork. A prepared reveal took 1.20 seconds and the first
live case held its canvas bounds into Home. The three-second target and
physical-phone timing and frame pacing remain open. Real-account changes
remain a separate reviewed step.
[Journey evidence](../../USER_JOURNEY_TESTING.md#compact-imprint-bases-and-split-artwork---2026-11-28).

## Faster, transparent Imprint preview - 2026-11-28

The developer approved keeping the current onboarding length, aiming for
under three seconds after feeling and keeping the finished artwork in place.
The work is local in the development preview. It starts the worker early,
loads prepared family bases and uses a compact depth-guided lighting bake.
The same transparent canvas stays across the change to Home. A transparent
still is available when WebGL is unavailable.

The six quick desktop Edge runs averaged 5.54 s after feeling, ranging from
3.49 to 9.17 s. A prepared result appeared in 318 ms. The visual handoff
retained the canvas and its bounds. The three-second goal remains open.
Next, profile personal geometry and validation and repeat the timing and
visual checks on the physical phone. See the
[journey record](../../USER_JOURNEY_TESTING.md#faster-transparent-imprint-preview---2026-11-28).

## Onboarding Imprint reveal and Home - 2026-11-28

The developer approved the development-only integration and chose Creating
your Imprint… as the Page that plays the reveal. Work is on `main` alongside
earlier local changes. No staging, commit or deployment.

In the localhost preview, saving Wanted Change starts the worker with the
numeric recipe while the person continues onboarding. The worker reuses its
last family base and stores finished artwork by recipe. A browser cache keeps
the prepared artwork for that synthetic account. The creation Page waits when
needed, then plays the 11.9-second reveal or shows the finished artwork in
reduced motion. Preview Home opens with the same form. Retry keeps the saved
recipe. Reload of a completed draft goes to preview Home.

The [journey record](../../USER_JOURNEY_TESTING.md#onboarding-imprint-reveal-and-home---2026-11-28)
records the browser checks. The next check is the integrated journey on the
physical phone using a secure preview origin. Real-account generation and the
production Home handoff remain open.

## Generated Imprint comparison - 2026-11-28

The developer approved a six-form standalone study, fresh and faded Home
progress samples, and timing the simulated Wanted Change path. Work is local
on `main` at `64407eb` alongside earlier working-tree changes. The script
and gallery are in the Git-ignored
`outputs/onboarding-imprint/phone-quality-study/` folder. The temporary
LAN server may need restarting. No staging, commit or deployment.

The gallery shows two examples each from Sweep, Return and Curl using the
current onboarding input contract. All six passed the existing geometry
checks. Reviewed invariants include continuous closed strands, depth
clearance and small openings. The Home painter produced all progress
samples. At phone size in desktop Edge, all six prepared reveals averaged
30 fps at 990px. The longer frame gaps reached 50.2 ms.

The simulated Wanted Change path runs recipe, geometry, checks and lighting
on the desktop worker. The browser drew the first visible frame at 27.13 s
on a fresh Sweep build and 18.44 s when the worker reused family geometry.
Lighting took 15.18–16.04 s in that pair. The gallery and focused build
checks are recorded in the [journey evidence](../../USER_JOURNEY_TESTING.md#generated-imprint-comparison---2026-11-28).

**Next action.** Review the six shapes, shadows and progress on the physical
phone and record generated-form playback there. The production onboarding
generation path and Home transition still require a reviewed design.

## Sori reference and phone results - 2026-11-28

Work is local on `main` at `64407eb` alongside earlier working-tree changes.
The developer approved the standalone Sori reference pass and this six-file
documentation update. No staging, commit, or deployment.

The development-only `/onboarding-preview` saves a recipe as soon as Wanted
Change completes. It uses name, birthday, current situation, past experiences,
and Wanted Change. The feeling dial follows habit confirmation and takes a
required 0–10 answer. Local Chromium at 360px and 390px verified the early
recipe, “I’m not sure yet,” Back edits, reload, and save retry. Focused generator
tests and lint passed. The existing TypeScript `cloudflare:workers` error
remains. The production-route check was skipped.

The Sori study keeps the continuous 11.9-second reveal with four groups of
32 strands, Orange tips and Bone behind them. The live material uses light
sampled from the accepted render. The separate Home Bone image is the approved
export. The progress samples use the Home strand painter with synthetic
activity. The light preparation script reproduced the accepted Sori master
hash. The study is under the Git-ignored
`outputs/onboarding-imprint/phone-quality-study/` folder. Its temporary LAN
server expires and may need restarting.

Four Android runs averaged 30 fps at 992px wide. The 95th-percentile frame
interval was 33.4 ms on all four. One longest interval was 49.9 ms and the
other three were 33.5 ms. The runs shared one 553 ms preparation measurement
for the supplied asset. Frame timings measure WebGL submissions. See the
[desktop and phone checks](../../USER_JOURNEY_TESTING.md#sori-reference-phone-reveal---2026-11-28)
and the [earlier benchmark](../../USER_JOURNEY_TESTING.md#earlier-imprint-reveal-phone-benchmark---2026-11-28).

The [generated comparison above](#generated-imprint-comparison---2026-11-28)
records the next reviewed slice. Quick-tap feedback, preparing newly generated
artwork on the phone, finalization and the Home transition remain open.

## Habit confirmation on the preview - 2026-11-28, Asia/Bangkok

The developer approved combining the separate confirmation with Your Habit
page. Work is local on `main` at `64407eb` alongside earlier changes. Going
forward from the cue now shows the shared Routine row, a bold Habits heading,
and Create habit. Successful confirmation shows Habit created on the same
page. Back and retry preserve one confirmed habit in the synthetic draft.
Drafts from both former screens resume on Your Habit page.

Chromium passed the journey at 360px and 390px. Checks covered 700-weight
Habits text, both former resume points, save retry, and keeping the box
unchecked. The shared frame and progress behavior were reused. The
production route and physical phone review remain open.
[Journey record](../../USER_JOURNEY_TESTING.md#habit-confirmation-on-the-preview---2026-11-28).

**Next action.** Review the combined [localhost page](http://127.0.0.1:3224/onboarding-preview),
then propose the feeling check-in.

## Habit setup preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer approved extending the localhost
onboarding preview from Your usual day through the unchecked Habit preview.
Work is local on `main` at `64407eb`, alongside the earlier onboarding and
daily-tool changes. No commit or deployment.

**Completed.** Start a new habit offers suggestions or Write My Own. Keep a
habit I already do takes the person's own wording. Another time opens a
custom cue field. The daily confirmation shows the habit, cue and Every day.
Create habit saves a single confirmation in the synthetic draft. Back and
reconfirmation update that entry. The preview uses the shared Routine row
presentation and displays an unchecked, noninteractive box. The Orange bar
advances into habit setup, holds through confirmation, then advances again on
the preview. The shared glass frame, spacing and motion are reused.

**Verification.** Chromium passed at 360px with standard motion and 390px
with reduced motion. The existing onboarding journey and all three habit
paths ran with synthetic profiles. Blank fields, Back, reload, save retry
and the read-only checkbox passed. Focused ESLint and diff checks passed.
TypeScript reports the existing unresolved `cloudflare:workers` import.
The production route check was skipped. Quick-tap timing and physical phone
review remain open.
[Journey record](../../USER_JOURNEY_TESTING.md#habit-setup-preview---2026-11-28).

**Next action.** Review the [localhost preview](http://127.0.0.1:3224/onboarding-preview),
then propose the feeling check-in. Real-account habit creation, prior Day One
preservation and the Personal Imprint connection remain open.

## Wanted Change and Log preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer reviewed the experience loop and approved
extending the localhost preview through the read-only Log excerpt. Work is
local on `main` at `64407eb`, alongside the earlier onboarding and daily-tool
changes. The developer also approved removing the exact times beside the two
activity labels.

**Completed.** Wanted Change supports multiple selections, three conditional
text questions, and a focus question for multiple choices. One concrete choice
becomes the focus. I’m not sure yet is exclusive and proceeds to wake-up time
without a focus. The progress bar holds through the conditional questions.
Wake-up and bedtime use the existing wheels, with one interaction required.
Your usual day shows Wake up and Bedtime in their selected hourly rows in
06:00 Circle-day order. Each row has its hour on the left and the activity
label on its own. The excerpt is read-only. Earlier onboarding drafts can
resume in the extended flow.

**Verification.** Chromium passed at 360px and 390px. Changing bedtime from
01:00 to 02:01 moved Bedtime to the 02:00 row, which survived reload. Focused
lint passed. Physical phone review and quick-tap timing remain open.
[Journey record](../../USER_JOURNEY_TESTING.md#your-usual-day-labels---2026-11-28).

**Next proposal.** Extend the [localhost preview](http://127.0.0.1:3224/onboarding-preview)
from starting or keeping a habit through confirmation and the unchecked Habit preview.
Real-account entry, older Day One run preservation and the Personal Imprint
connection remain open.

## Past-experience onboarding preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer approved extending the localhost preview
on `main` at `64407eb` using the first four screens' design and motion.
The extension is local alongside the earlier onboarding and daily-tool work.

**Completed.** The past-experience picker leads to a short description and
one status. Add another experience saves the entry and opens the next picker.
Continue and Nothing comes to mind yet both lead to the Wanted Change heading
via their own paths. The progress bar stays at the past-experience stage
throughout the loop. Back follows the path taken. Local drafts from the
four-screen preview can resume in the extended flow.

**Verification.** See the [onboarding journey record](../../USER_JOURNEY_TESTING.md#past-experience-onboarding-preview---2026-11-28).
Physical phone review and quick-tap timing remain open.

**Next action.** Review both paths at
[localhost](http://127.0.0.1:3224/onboarding-preview). The Wanted Change
choices and their branches are the next design review. Real-account mechanics,
older Day One run preservation and the Personal Imprint connection remain open.

## Four-screen onboarding preview - 2026-11-28, Asia/Bangkok

**Approval and Git.** The developer approved the localhost preview, its visual
follow-ups and the shared shadow change across Circle OS. Work is local on
`main` at `64407eb` alongside existing changes. No commit or deployment was made.

**Completed.** The preview covers name, birthday, current situation and
past-experience choices. The thin Orange progress bar sits above the glass
frame. Reload resumes at the saved question. A private browser session starts
fresh. The name underline fills from the center, compact birthday wheels start
on 1 Jan 2026, and choices and answers use Geist Bold. Selected choices stay
pressed with Orange text. The Back arrow shares the heading's 24px inner
inset and has a 44px by 44px touch target. The outer App Box keeps its Orange
shadow, and button faces use neutral depth.

**Verification.** The initial four-screen journey passed at 360px and 390px.
The production build returned 404 for the preview. Later Chromium fixtures
measured the shared 24px inset at 360px and 390px, and checked the frame and
control shadows at 360px, 390px and 416px. Loopback permissions blocked the
revised onboarding journey and the six-tool matrix. Quick-tap timing and
physical phone review remain open. [Journey checks](../../USER_JOURNEY_TESTING.md#onboarding-preview---2026-11-28).

The past-experience loop was added in the follow-up above.
[Onboarding spec](../../ONBOARDING_SPEC.md) · [Design](../../../DESIGN.md).

## Log and Week Back — 2026-11-28, Asia/Bangkok

The developer approved adding Back to Log and replacing the Week header
label with the same arrow. The shared control returns to the Today
entry, including the Log plus or its panel after the plus disappears.
The Log/Week footer and History controls keep their existing routes.
Work is local on `main` at `64407eb`. Phone review remains next.
[Follow-up checks](../../USER_JOURNEY_TESTING.md#log-and-week-back--2026-11-28).

## Daily-tool icons — 2026-11-27, Asia/Bangkok

**Approval and Git.** The developer approved the first Back and Add pass
and asked to turn the filled Week disclosure triangle into the same
chevron used for side cues. Work is on `main` at `6d3a6f9` alongside
existing uncommitted work. No commit or deployment was made.

**Completed and verified.** Plain Back uses an Orange left arrow in the
shared daily-tool header. Its button retains the Back name and the
existing reflection. Standalone Notes and Log plus marks share 16px/700,
including the Today Log shortcut. All six Week disclosure marks use the
right-chevron glyph turned 90 degrees. The disclosure labels and paired
tool cues still show their words.

**Checks and limits.** The Next webpack production build, TypeScript,
focused ESLint and 18 selected compiled-CSS Chromium cases passed at
360, 390 and 416px. Note, Deep Thoughts, Habit and Protocol shared the
670px floor and 24px anchor without nesting scroll at 360 and 390px in
the 844px-tall matrix. The 740px-tall Notes journey measured its 566px
floor. Week’s 390px goal, record and History screenshots and the Note
Back arrow were visually reviewed. Existing ResizeObserver notices
recurred. Physical phones and other browser engines were outside the
selection. [Journey evidence](../../USER_JOURNEY_TESTING.md#daily-tool-icons--2026-11-27).

**Durable records.** The design guide and work plan record the first
pass. The [Week typography handoff](../SESSION_HANDOFF_2026-11-27_week-typography.md)
links to earlier Deep Thoughts and Today work. The
[sync handoff](../SESSION_HANDOFF_2026-11-25_chapter-log-sync.md)
and [release gates](../../ROADMAP.md#release-gates) retain Chapter and Log gaps.

**Next review.** Check the daily-tool marks on a phone. Review any
additional icon-only actions individually before editing.
[Current task](../../CURRENT_TASK.md) · [Work plan](../../WORK_PLAN.md#home-today-and-daily-tool-review-order).
