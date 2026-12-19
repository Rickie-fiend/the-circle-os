# Product analytics: content-free usage direction

2026-12-14, Asia/Bangkok. Developer-requested direction saved with explicit approval.

## Purpose and status

Understand how much people use each part of Circle, how often they return, how
they move through the app and where the experience fails. The developer wants
broad usage coverage, not analysis of what individuals write or tell Athena.
Optional Athena quality review is a separate planned purpose, described below;
it does not add conversation contents to analytics.

This is a planning record, not implemented tracking, a selected analytics vendor,
or authorization to collect data immediately. Exact events, retention, identifiers,
aggregation, controls and disclosure require a reviewed implementation proposal.
The separate [Athena foundation](ATHENA_FOUNDATION.md) records personalization,
memory and companionship decisions.

## Requested measurements

- Feature usage: usage counts, frequency and proportion of users using each area.
- Engagement: active users, sessions, visits, return frequency and retention.
- Time: time in the app and individual features. Distinguish active use from idle
  and background time; the exact active-time rule remains to be chosen.
- Journeys: first action after opening, navigation sequences, common entry/exit
  points and where people abandon a flow.
- Actions: counts of creation, editing, completion and abandonment, without the
  authored contents of those actions.
- Writing volume: for example, average words per saved Note. Derive counts
  without sending note text to analytics. Token/word counting across English,
  Burmese and mixed input needs an explicit definition before implementation.
- Reliability: performance, failed operations and retries affecting app use,
  without leaking user content through error messages or diagnostic payloads.

The scope should support questions such as which function is most used, how many
people use each function, how often they use it, how long they actively spend,
and what they do first after opening Circle.

## Content boundary

Do not collect authored contents for product analytics: Note bodies/titles,
Deep Thought answers, Log text, task/habit wording, onboarding free text,
Athena messages, or memory contents. Counts and bounded feature/action labels
are distinct from those contents.

Implementation guardrails proposed for this content-free boundary: no captured
keystrokes, content screenshots or session recordings that expose personal
writing; no arbitrary text copied into event names, URLs, errors or properties.
The exact event allowlist must be reviewed before activation.

Content-free does not automatically mean anonymous. Identifiers, timestamps,
navigation paths and usage patterns can still relate to an individual. Do not
claim anonymity until the chosen design supports it. “As much data as possible”
means broad useful usage measurement, not permission to capture arbitrary content.

## Separate purposes and access

- Personalized Athena: relevant permitted content helps the individual user.
- Product analytics: content-free usage measurements help improve Circle's flows
  and reliability. Conversation contents remain excluded.
- Athena quality review: the developer approved a separate opt-in direction on
  2026-12-14. Use synthetic/developer tests and exchanges people explicitly choose
  to share, with a visible explanation of what is shared and why. This replaces
  the earlier blanket exclusion of conversation review only for that separate
  purpose. Sharing one exchange does not authorize fetching other conversations.
  It does not authorize collection now or vendor training. See the
  [reviewed improvement process](athena/IMPROVEMENT.md).
- Admin access: the developer retains planned read access to personal writing.
  This separate decision does not make writing an analytics input; its allowed
  purposes and operational controls still need definition.

Do not silently opt user content into a vendor's training or research program.
Actual provider contracts/configuration and privacy explanations need review
before activation; this record is not a completed legal notice.

## Next decisions and verification

Choose the initial questions/events, aggregation and identity approach, retention,
vendor or first-party storage, user controls and rollout scope. Decide how retries,
offline queues, duplicate events, cross-device use and active time are counted.
No particular solution to those questions was selected in the discussion.
The separate review-sharing interface, consent record, access/audit, retention,
withdrawal, deletion and provider handling also need a reviewed implementation.
Admin access or ordinary personal memory does not imply review opt-in. Removing
names alone does not establish anonymity. Do not put private transcripts or
personal memories in shared skills or repository fixtures.

Before activation, verify representative journeys produce correct counts, idle
time is handled as agreed, and payloads/errors exclude personal text. Use synthetic
accounts and inspect actual emitted data. No analytics implementation or runtime
verification occurred when this document was saved.
