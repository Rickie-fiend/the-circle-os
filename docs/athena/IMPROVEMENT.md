# Improving Athena

Revision 0.1, 2026-12-14. Agreed direction and review workflow, not an implemented
collection system, training pipeline or authorization to retrieve conversations.

## Two different kinds of learning

Personal understanding uses permitted, sourced memories within that person's
account. It never turns a personal preference into a rule about all users.
Shared improvement changes reviewed instructions, language guidance, retrieval,
memory handling or application behavior. Loading a skill does not train a model
or cause autonomous self-modification.

## Permitted review material

Start with synthetic scenarios and developer testing. Future review may also use
exchanges a person explicitly chooses to share for this separate purpose. Show
what they are sharing and explain its use. Sharing one exchange is not permission
to fetch the rest of their history. Admin access, personal memory and ordinary
analytics are not substitutes for this choice.

Keep ordinary analytics content-free under [Product analytics](../PRODUCT_ANALYTICS.md).
Do not bulk-fetch conversations or copy private transcripts, identifiers or
personal memories into shared skill files or repository fixtures. Removing names
alone does not establish anonymity. A generalized synthetic test must preserve
the behavioral problem without retaining identifying narrative details.

The review-sharing UI, consent record, access control/audit, retention, withdrawal,
deletion, provider processing and cross-device effects need a separately approved
implementation. No collection starts from this document. Opting into review is
not consent to vendor training or research.

## Reviewed improvement loop

1. Select a permitted example and state the observable failure and relevant context.
2. Identify the likely cause: instructions, language, missing/incorrect context,
   retrieval, stale memory or application behavior. Do not fix every failure by
   lengthening the prompt or creating a universal rule from one preference.
3. Describe better behavior and why it helps. Example responses illustrate the
   distinction; they are not scripts to copy into unrelated exchanges.
4. Propose a focused change to the owning guide or system. The developer reviews
   and explicitly approves shared behavior changes before edits or release.
5. Run the motivating scenario and relevant existing [evaluations](EVALUATION.md),
   including unrehearsed variations and affected languages. AI may assist review;
   it does not approve itself. Developer review remains part of judging voice,
   Burmese naturalness and cultural nuance.
6. Record actual results, unresolved gaps and the reviewed revision. Release only
   with explicit developer authorization; preserve the previous revision so it
   can be restored. Recheck after fixes. Do not silently change shared behavior
   based on ongoing conversations.

## Version and review evidence

Use Git for instruction history. Each package currently starts at revision 0.1,
an unvalidated skeleton. Record future changes in the existing Decision Log and
owning documents, with evaluation evidence and the instruction revision or commit
used. Runtime integration must later identify the instructions actually served;
no new release tooling is built here.

Judge whether Athena understands accurately, responds naturally, respects choices,
uses language appropriately and preserves boundaries. Session length, agreement
with Athena and number of replies do not by themselves prove improvement.
Fine-tuning, provider choice, automatic graders and an operating budget remain
separate decisions; none is necessary to author and review these instructions.
