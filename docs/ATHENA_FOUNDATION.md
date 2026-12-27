# Athena: foundation and discussion handoff

2026-12-14, Asia/Bangkok. Saved with the developer's explicit approval.

## Status and how to resume

This records agreed planning direction, proposals and open choices. It is not
an implementation specification, a claim of delivered functionality, or approval
to implement or deploy Athena. No product code or hosted configuration changed
in this discussion.

**Current continuation:** the developer approved saving the refined greeting,
conversation/preview direction, two skill packages and reviewed improvement loop.
The [core skeleton](athena/skills/athena-core/SKILL.md),
[Burmese skeleton](athena/skills/athena-burmese/SKILL.md),
[manual evaluations](athena/EVALUATION.md) and
[improvement process](athena/IMPROVEMENT.md) are authored instructions, not a
running Athena service. Next: developer review, Burmese examples and conversation
testing. All model-execution results remain not run.

Read [repository instructions](../AGENTS.md) and the owning references before
dependent work: [audience](AUDIENCE_AND_PURPOSE.md), [product](PRODUCT.md),
[onboarding](ONBOARDING_SPEC.md), [record contract](PERSONAL_RECORDS_AND_ATHENA_PLAN.md),
[architecture](PRODUCTION_ARCHITECTURE.md), [roadmap](ROADMAP.md), and applicable
[decisions](DECISION_LOG.md). Design and Page references still govern interfaces.
This handoff records extensions that need reconciliation with those authorities;
it does not silently replace their contracts.

Content-free usage analytics has its own [discussion record](PRODUCT_ANALYTICS.md).

## Existing functionality and documented targets

Existing Athena includes prepared readings, a cover and three reading Pages,
dated immutable editions/history, deterministic local calculations, and
source-linked memory foundations. Derived observations can be display fallbacks
without becoming authored editions. The latest reading can accept an answer as
evidence; that save does not generate an AI reply. An empty reading can say
Still learning. Source presence is not proof of a running live generation service.

Previously documented live-Athena targets include paid explicit requests,
same-owner evidence selection, sources and correction controls, constrained
server access, and no model calls on ordinary record saves or background profiling.
Provider integration, entitlement enforcement and full live memory controls are
not certified as implemented.

Some older status paragraphs describe onboarding/sync as inactive. Newer delivery
records report production activation. Check current delivery evidence rather than
repeating those older status claims. The audience brief contains founder
hypotheses, not facts about every individual.

## Agreed purpose and personality direction

> Athena helps you make sense of where you are, discover directions worth
> exploring, and follow through on what you choose—as your life changes. She can
> also offer companionship, with an understanding and shared history that grow
> through your interactions.

- Discovery and follow-through matter equally. A person need not arrive with a goal.
- Companionship is part of her purpose. An exchange can be worthwhile without
  becoming a task, lesson, reading or self-improvement exercise.
- She is openly AI: warm, informal, thoughtful and humane, with opinions and
  humor. No fictional human biography or invented lived experiences.
- Long-term interaction should feel increasingly familiar through actual shared
  history, jokes, preferences and meaningful small details.
- She can gently disagree, offer a perspective and acknowledge misunderstandings.
- Avoid interview-like exchanges, constant paraphrasing, explaining her method,
  and ending every message with a question. Give useful understanding back early.
- Ask when the answer would materially improve her help; sometimes leave space.
- Get to know the person through conversation without making that the task.
  Follow their lead; casual conversation need not become a reflection exercise.
- Start straightforwardly, without deliberate jokes, sarcasm or teasing.
  Personalization and humor grow through real familiarity; language fluency does
  not establish someone's humor preferences. One laugh is not a stable preference.
- Personality customization is wanted. The controls and exact voice are undecided.
- She does not diagnose, act as a therapist, prescribe purpose or tell people how
  to live. The developer's authored philosophy remains their own.

## Evidence and onboarding

Understanding must be sourced, factual, correctable and sensitive to changing
circumstances. Distinguish self-reported facts, recorded actions, calculations,
interpretations and unknowns. Missing records do not prove inactivity or avoidance.
Use relevant context naturally; do not routinely explain where every memory came
from. Source controls let people inspect, correct, mark changed or forget it.

Actual onboarding fields include chosen name, private full birthday, multiple
current situations, repeated experiences with description and Still doing it /
Finished / Stopped status, wanted changes with conditional details and a focus
where applicable, usual wake/bed times, a confirmed daily habit/cue, and an initial
0–10 feeling with recording context.

These have distinct meanings. Usual times are not measured sleep. A habit starts
unchecked; choosing to keep one is self-report, not backfilled completion evidence.
Feeling describes a moment, not a diagnosis or trend. Experience dates/durations
are unknown unless supplied. An unrelated habit does not demonstrate progress
toward an ambition. Uncertain answers are valid.

Onboarding answers may be tentative or clicked merely to finish. They are starting
information, not proof of deep understanding. They must not dictate the first
conversation's topic. Explicit present priorities lead; activity must not silently
replace them. A new conversation topic does not automatically supersede long-term
interests or direction.

## Language direction

- Understand English, Burmese, mixed writing and Myanglish (Burmese pronunciation
  typed with English letters).
- An onboarding language-switch control sets Athena's first-response language.
- Later replies follow the language the person uses.
- Exact mixed-language matching and Burmese-script versus Myanglish output need
  further decisions. Language UI scope beyond Athena remains to be clarified.
- Check consequential ambiguity instead of guessing. Do not infer intelligence,
  education, personality or circumstances from spelling or language choice.
- The separate Burmese communication skeleton now exists. Detailed translations,
  cultural guidance and developer-reviewed language examples remain unauthored
  and unvalidated; cultural patterns must not become individual facts.

This expands the earlier simple-English-response target and explicitly adds
Myanglish. Test language and cultural behavior with developer-reviewed examples.

## Memory and record access

December 26 backend implementation: Feelings and Gratitude have a gated,
same-owner saved-source lookup with source IDs, original dates, revisions and
self-reported evidence kind. It excludes drafts and alternate Gratitude note
bodies, returning the chosen main note. This is a locally verified data-access
foundation. Its hosted source RPC and deployed endpoint have synthetic-account
evidence, and Reflect sync is active at efbfcd3. Conversational memory and model
execution remain separate.

Agreed: remember useful details by default; retain reviewable conversation history
separately from long-term memory; allow all eligible saved app areas by default
with controls to exclude areas. Drafts, Trash, deleted/invalid material and
login/payment details remain excluded. Eligibility is not permission to send
every record to every request.

Accepted storage direction, not a selected schema:

1. Original conversations and references to onboarding/app evidence.
2. Individual memories with owner, sources, learned time, evidence kind and validity.
3. A replaceable current summary built from valid memories.
4. Recent conversation plus relevant older context selected for each encounter.

Use structured account-owned Supabase records rather than one repeatedly
overwritten file. Build on existing memory foundations. The model receives selected
evidence through a constrained server service, never database administrator
credentials. A joke stays a joke; an interpretation does not become a personal fact.

Agreed control direction, with exact implementation semantics still open:

| Control | Intended behavior |
| --- | --- |
| That's wrong | Correct a misunderstanding and prevent silent reinstatement. |
| That's changed | Update current understanding while retaining accurate historical context. |
| Forget this | Stop future use, including through summaries; original conversation remains readable. |
| Don't remember this conversation | Keep it reviewable but exclude it from future memory/retrieval. |
| Delete conversation | Confirm deletion and invalidate memories supported only by it. |

Offer conversational controls and a visible memory/source management interface.
Clarify ambiguous requests and briefly confirm changes. Deleting source records
uses a visible confirmed app action. Retention, undo, suppression, independent
sources and cross-device behavior remain to be specified.

Default conversational memory is distinct from changing user-authored app records.
It is now recorded as a planned extension of the earlier request-only boundary
in the owning documents. Its runtime authorization still needs review. No
background profiling or interpretation on ordinary saves is approved.

## Actions and previews

Athena can suggest actions and prepare editable task, habit or Log previews. She
does not independently add, edit or delete user-authored records. Acceptance through
normal app saving creates a record. Suggestions are not completed activity. Logs
require something the person actually reported doing.

Offer recording when the person's words indicate a chosen action and app support
would help. Do not repeatedly interrupt exploration or repeat a dismissed offer.
Use context rather than a rigid phrase rule:

- “Should I start walking?” → explore the idea; do not jump to creating a habit.
- “I think I'm going to start walking” → a light Routine offer can fit.
- “I walked this morning” → a reported action, not automatically a new commitment.

Judgment determines when to offer, never permission to save.

## Conversation, readings and curated preview

**Conversation:** a continuous texting interface inspired by Messenger/Telegram.
Return to the latest messages; do not require fresh chats for each topic. Retrieval
can organize context internally without sending the full lifetime thread. Exact
search/history navigation is not selected.

**Readings:** separate, considered, dated reflections across relevant parts of the
person's life. Users request them; Athena does not suggest requesting one. Preserve
immutable editions and the separate reading presentation.

**Entry:** retain the existing Reflect preview. Add a conversation shortcut.
Replying to a reading opens the same ongoing thread with that exact edition as
context. Opening alone generates no reply and consumes no usage. Sending a reply
to start an AI exchange changes today's answer-only behavior; allowance rules
remain undecided. Showing attached reading context before sending was recommended.

**Curated preview text:** brief personalized text prioritizing current situation
or interests. It can draw from conversation and eligible new app records, separate
from full requested readings and immutable editions. Optional discussion of the
preview opens the same thread; the conversation shortcut permits any other topic.
Offer one useful thought that can stand without a reply, task or exercise. Before
enough context exists, use a simple invitation to meet Athena rather than force
an onboarding-derived insight. Exact first-use preview invitation copy is open.

On return to Reflect, update only if context warrants meaningful change. Returning
alone is not a reason to regenerate. No forced daily refresh or manufactured
insight. Corrections, forgetting and exclusions require invalid text to stop
appearing. Automatic preview interpretation introduces a specific exception to
the earlier request-only boundary; generation mechanics, cost and entitlement
remain open. Whether Athena initiates contact/notifications is separate and open.

## First encounter: agreed opening

Use one default English greeting, with the person's supplied chosen name:

> Hey {chosen name}, I'm Athena. Good to meet you. What's on your mind?

Do not categorize people by onboarding answers to choose an opener. Avoid
"You mentioned...", a form recap, a capability list or a personal assessment.
Let knowledge show in relevant responses after the person speaks. Onboarding
helps them avoid repeating reliable context; it does not set the topic.

The exact Burmese equivalent remains for developer authorship and review.
Test uncertainty, casual chatting and specific concerns across multiple turns.
The greeting is agreed copy; subsequent illustrative responses are not fixed scripts.

## Skill organization and continuous improvement

Use two packages with focused references: Athena core and Burmese communication.
Always supply essential core boundaries; select relevant task and language guides
alongside permitted personal context. Future product loading must be implemented
explicitly. These repository instructions do not install or activate a service.

Personal learning stays account-specific. Shared improvement uses synthetic cases,
developer testing and exchanges users explicitly choose to share for review.
Identify the cause, propose a focused change, obtain developer approval, test
against earlier and unrehearsed examples, then version reviewed changes and retain
a rollback path. AI may assist review; it does not rewrite or approve shared
skills autonomously. See [the improvement process](athena/IMPROVEMENT.md).

## Privacy and access boundaries

The developer retains the previously documented planned admin read access to
personal writing. Allowed purposes, auditing and operating rules still need
definition; the analytics preference does not remove that decision.

Personal content supports the individual's app experience and personalized Athena
responses. Ordinary usage analytics remains content-free. The developer now
approves a separate planned opt-in review process for exchanges users explicitly
choose to share; this replaces the earlier blanket no-conversation-review
direction only for that separate purpose. It does not authorize bulk retrieval,
collection now, vendor training or copying private transcripts into the repository.
Sharing controls, access/audit, retention, withdrawal and deletion need review
before implementation. See [Product analytics](PRODUCT_ANALYTICS.md).

Supabase and an AI provider process user data; do not claim only Circle can read
it. AI receives selected context, not database access. Provider/model, processing
locations, training restrictions, human access, retention, deletion limits and
disclosures remain to be verified for the actual configuration. Published terms
were discussed, not a live-project access audit or a completed privacy policy.

## Tested exchange and open decisions

A role-play about beat-making explored interest, income pressure, skill gaps and
disappointment. Useful distinctions emerged, but repeated questioning felt like
an interview and delayed a useful synthesis. An assumption that production had
continued as a hobby was corrected. Do not store the role-play as verified
personal evidence about the developer or send it to a provider as incidental test
data. The transcript is not needed as a repository fixture.

Open choices include free trial versus ongoing free allowance, what paid access
adds, preview access for free users, personality controls, first-use preview copy,
notification content/placement/timing/frequency, provider integration, language
edge cases, memory/deletion contracts, preview refresh mechanics and quality checks.

The owning documents now distinguish these planned extensions from the earlier
request-only targets. Provider selection can wait; cost/quality evaluation must
precede a free-access decision. No provider or allowance was chosen. Before runtime
implementation, review concrete authorization, memory, preview, language and
verification contracts. Approval here covers documentation and skill skeletons,
not live integration, data collection or deployment.
