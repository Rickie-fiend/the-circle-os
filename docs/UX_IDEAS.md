# Circle OS UX ideas

## Week add/edit panel follow-up — 2026-12-13

Approved and implemented: bottom primary Add task opens Routine’s shared panel; tapping task wording uses the same panel for renaming/moving with one Save changes. Two top rows retain Back/ellipsis and week navigation; menu contains History/Return to this week. Visible/menu edges follow 24px anchors, task gaps are removed beyond 44px targets, and +N more sits under the task preview.

## Compact Week refinement — 2026-12-13

Approved single Add task/Done session, date-heading selection, compact previews and one ellipsis filter menu. Colour follows existing password eye: white shown, Orange hidden. No new goal system or scheduling model.

## Week simplification — 2026-12-13

Approved for local implementation: seven-day inline task planning; remove main Goal management and duplicate day/record/move interfaces. Existing goals remain through History → Previous goals. A future goal experience around desired life changes is only an idea, not implementation scope.

Collected on 2026-12-08. These are options for future developer review.
The two chosen Home designs are in the [Home spec](PERSONAL_IMPRINT_HOME.md#home-stacks-and-quick-add--2026-12-08).

## Developer review ideas - 2026-12-12

These are recorded requests for planning; no replacement designs or added
features are chosen in this slice.

- **Personal Imprint:** The developer measured about 1 minute 40 seconds from
  Imprint creation to Home on the live app. First-artwork timing, exact start
  boundary, phone and browser are unrecorded. Reconsider how a personalized
  Imprint is prepared and presented; a new presentation is not decided.
- **Week:** Its relationship with Routine feels repetitive. Plan a distinct
  purpose before changing shared Week/ Routine records or completion behavior.
- **Feeling dial:** Redesign the onboarding dial before extending feeling
  check-ins elsewhere.
- **Reflect shortcuts:** Consider a Home-style + with feeling and gratitude
  check-ins. Feeling follows the dial redesign; gratitude wording, fields,
  history and save behavior need planning.
- **Today:** Plan a UI/UX redesign. Moving its date/greeting to Home is the
  separately approved change, not the complete redesign.
- **Brand palette:** Explore blue, off-white or another color that pairs with
  Orange. No additional brand token or color change is approved yet.

## Today

### Next tasks from localhost review — 2026-12-12

The developer subsequently approved the concrete seven-item code, test and document proposal. The local implementation and verification status are recorded in CURRENT_TASK and USER_JOURNEY_TESTING. The original requests below remain the review checklist; physical-phone acceptance and publication are separate.

The developer explicitly requested recording these as the next work. This is a requested follow-up queue, not a claim that the current candidate is accepted or that these changes are implemented. Prepare the concrete implementation scope and verification for review before editing app code.

1. **App Box material:** The developer reports the Today boxes do not look like the other liquid-glass App Boxes. Match the actual Notes page reference, including rendered blur/material; CSS declarations alone do not establish a match.
2. **Completion animation:** Checked items currently disappear immediately. Keep them visible through the shared checkbox animation and reuse the existing checked-word/text animation before moving them into Done. Inspect the existing Routine behavior and timings rather than inventing another animation.
3. **Header actions:** Make Manage, All notes and Open Log white instead of Orange.
4. **Note wording:** A note created through the preview appears Orange. A note's title and content must always be white in preview and full-page reading/editing.
5. **Consistent creation panels:** Add task, New note and Add activity should each open a small Page from below, matching Routine's existing habit/task creation interface and entrance/exit animations. Reuse that interface and motion with different contents for the three destinations, rather than the current inline composers. Preserve drafts, explicit destinations, local acceptance and failure recovery.
6. **Direct pin control:** The Note options menu is obscured by the Log App Box. Remove the ellipsis menu from the Note preview and full-page note. Replace it with a white pin icon. Clicking pins the note and turns the icon Orange; clicking again unpins it and returns it to white. Preserve the device-local, account-separated pin contract.
7. **Remove bottom tool links:** Remove the labeled Notes, Deep Thoughts, Routine, Protocol, Log and Week links at the very bottom of Today. The developer will choose another access method later; do not invent a replacement now.

Verification should include visual comparison with Notes, intermediate checkbox/text animation frames, the three creation panels and their draft/retry paths, white note wording after preview creation, pin/unpin and account separation, and the shared mobile tool matrix. These reports remain open until reproduced and verified after implementation.

The developer chose the [interactive Today and Week design](TODAY_WEEK_REDESIGN.md) on 2026-12-12 and authorized implementation. The remaining bullets below are additional ideas and do not expand that scope.

- Try a small first change to the existing layout. Move Routine to the top
  and make the preview checkboxes work directly.
- Try a vertical **Due today** list with a **See all** link. Show quick
  writing and Log actions and an active Protocol below it.
- Compare grouping by Habits and Tasks with Morning, Later today and
  Anytime, using the person's saved times and cues.
- Show each habit's cue beside its action.
- Fold finished rows into **Done today** and let people revisit a checkoff.
- Let a person pin one item for the day.
- Offer **Move to tomorrow** with Undo on a one-time task.
- Let a person pause a habit until a chosen date and keep its past record.
- Let people reduce a rarely used preview while retaining a tool link.
- Give an empty Today a clear way to write or log something.

## Log

- Put **This hour** first with **Log an activity** or **Add moment**. Show
  recorded hours below in **Earlier today**, with **Show all hours** and
  **History** available.
- Offer a few recent activity labels to fill in and edit before saving.
- Label usual activities separately from saved records.
- Collapse consecutive blank hours into one expandable time range.
- Offer previous and next hour within the current Circle day in the editor.
- Fold moments under their activity and show how many there are.
- Let people name a saved day from History and display the date beside it.
- Offer an optional **Look back at today** with recorded activity and one
  question. The person can save their answer as a note.

## Writing and editing

- For Quick Add, consider defaulting a one-time task to today with an optional
  Week goal link, confirming a habit's repeat schedule in the sheet, and
  showing the destination week before saving a goal. For Log, show the
  selected hour and offer **Add moment** when that hour has a main activity.
- After a quick Note save, return to Home. If a quick save fails, keep the
  text and offer **Try again**. Confirm the save behavior in the Home spec.
- Offer **Add another** after saving when a person wants to add several items.
- Offer **Today**, **Tomorrow**, and **Pick a date** during task creation.
- Describe the selected repeating schedule in one sentence before saving.
- Let people edit one field, such as a due date or cue, from the item.
- Reopen a draft in the Add sheet, including its selected destination, and
  offer a deliberate **Start new** action.
- Let a person create a task from text in a note and keep the original note.
- Offer search inside Notes and Log. Show the matching words and date and open
  the exact result.
- Give empty Notes a visible **Write a note** action.

## Home, navigation and feedback

- Pair the Imprint with one due item and an immediate Undo after checkoff.
  This was an earlier Home layout option before the developer chose stacks.
- Offer **Continue writing** for an unfinished draft or **Check in** for a
  deliberate feeling entry.
- Let people choose a personal Home shortcut such as writing, logging or
  checking in.
- Open the exact note, Week step, or Log hour tapped in a preview.
- Return to the same row and scroll position after closing an editor.
  Leave completed rows visible long enough to use Undo.
- Keep ordinary saves quiet. Provide a clear, checkable status when a record
  has saved on the phone and is still waiting for account sync.
- After time away, show the current day with an optional route to earlier days.
