"use client";

import { Feedback } from "../os/feedback-bar";
import { CreativeButton } from "../os/button-engine";
import { HomeGreeting } from "../os/home/home-greeting";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { accountStorageKey, getAccountScope, getServerAccountScope, subscribeAccountScope, type AccountScope } from "../os/account-scope";
import { PageLayout, SwipeSession } from "../os/app-session";
import { isDevelopmentTestAccount } from "../os/auth/development-test-session";
import { CheckboxFace } from "../os/checkbox-face";
import { RoutineHeaderButton } from "../os/routine-controls";
import { RoutineBody, RoutineItemCopy } from "../os/routine-presentation";
import { TimePicker } from "../os/time-picker";
import { BirthdayPicker, birthdayParts, getBirthdayDate } from "./birthday-picker";
import { FeelingDial } from "./feeling-dial";
import { ImprintCreation, type ImprintView } from "./imprint-creation";
import { createReliefImprintRecipe, validateReliefImprintRecipe, type ReliefImprintRecipe } from "../os/home/imprint-relief-recipe.js";
import type { OnboardingImprintInput } from "../os/home/imprint-personal-recipe.js";
import { writingAttribution } from "../os/writing-model.js";
import type { SetupArtwork, SetupDraft } from "../os/imprint-setup-store";

const questions = ["What should we call you?", "When were you born?", "What do you do these days?"];
const situations = [
  "Studying", "Working for someone", "Working for myself", "Looking for work",
  "Taking care of home or family", "Not working or studying right now", "Something else",
];
const experiences = [
  "School or study", "Learning a skill", "Work or a business", "Making something",
  "Health or exercise", "Helping or caring for someone", "Something else", "Nothing comes to mind yet",
];
const uncertainExperience = "Nothing comes to mind yet";
const statuses = ["Still doing it", "Finished", "Stopped"];
const experienceQuestions = ["What have you tried or done?", "What did you do?", "Are you still doing it?"];
const wantedChangeQuestion = "What would you like to change?";
const unsureChange = "I’m not sure yet";
const wantedChanges = [
  "Find work or change jobs", "Find a direction", "Learn or get better at something",
  "Take better care of myself", "Improve my relationships", "Work toward something", "Something else", unsureChange,
];
const changeDetails = [
  { choice: "Learn or get better at something", question: "What would you like to learn or get better at?" },
  { choice: "Work toward something", question: "What would you like to work toward?" },
  { choice: "Something else", question: "What else would you like to change?" },
];
const firstExperienceStep = questions.length;
const habitPaths = ["Start a new habit", "Keep a habit I already do"];
const ownHabit = "Write My Own";
const habitSuggestions = ["Read one page", "Take a short walk", "Do a few push-ups", "Practise a skill", ownHabit];
const ownCue = "Another time";
const habitCues = ["After I wake up", "After lunch", "Before bed", ownCue];

type ConfirmedHabit = NonNullable<SetupDraft["habit"]["confirmed"]>;
const blankHabit = {
  path: "", suggestion: "", customAction: "", existingAction: "", cue: "", customCue: "",
  confirmed: null as ConfirmedHabit | null,
};

const draftKey = "circle-os-onboarding-preview-v1";
export const pilotDraftKey = "circle-os-imprint-onboarding-pilot-v1";
const blankExperience = { category: "", description: "", status: "" };
const blankDirection = {
  selected: [] as string[], details: {} as Record<string, string>, focus: "", wake: "", bed: "",
};
const emptyDraft = {
  step: 0, name: "", birthday: "", situations: [] as string[],
  experienceAnswers: [blankExperience], beforeWantedChange: firstExperienceStep, direction: blankDirection, habit: blankHabit,
  feeling: null as number | null, feelingSaved: false, imprintRecipe: null as ReliefImprintRecipe | null,
  imprintFinished: false,
  feelingAttribution: null as (ReturnType<typeof writingAttribution> & { at: string }) | null,
};

function imprintInput(draft: typeof emptyDraft): OnboardingImprintInput {
  const { direction } = draft;
  const lastExperience = Math.floor((draft.beforeWantedChange - firstExperienceStep) / experienceQuestions.length);
  const experienceStatuses = { "Still doing it": "still-doing", Finished: "finished", Stopped: "stopped" } as const;
  const items = draft.experienceAnswers.slice(0, lastExperience + 1)
    .filter(({ category }) => category !== uncertainExperience)
    .map(({ category, description, status }) => ({
      category, description, status: experienceStatuses[status as keyof typeof experienceStatuses],
    }));
  return {
    inputVersion: 3,
    name: draft.name,
    birthday: draft.birthday,
    answers: {
      situations: draft.situations,
      pastEffort: items.length ? { kind: "reported", items } : { kind: "nothing-comes-to-mind" },
      wantedChanges: direction.selected.map((choice) => ({ choice, detail: direction.details[choice] })),
      primaryFocus: direction.focus,
    },
  };
}

type PreviewPage = {
  key: string;
  question: string;
  enabled?: boolean;
  form?: string;
  body?: ReactNode;
  canAdd?: boolean;
  autoAdvance?: boolean;
  actionLabel?: string;
};

function wantedChangeStep(draft: typeof emptyDraft) {
  return firstExperienceStep + draft.experienceAnswers.length * experienceQuestions.length;
}

function detailQuestions(selected: string[]) {
  return changeDetails.filter(({ choice }) => selected.includes(choice));
}

function wakeStep(draft: typeof emptyDraft) {
  const { selected } = draft.direction;
  return wantedChangeStep(draft) + 1 + detailQuestions(selected).length + Number(selected.length > 1);
}

function isHabitDraft(value: typeof blankHabit) {
  return value && (value.path === "" || habitPaths.includes(value.path)) &&
    (value.suggestion === "" || habitSuggestions.includes(value.suggestion)) &&
    (value.cue === "" || habitCues.includes(value.cue)) &&
    typeof value.customAction === "string" && typeof value.existingAction === "string" &&
    typeof value.customCue === "string" &&
    (value.confirmed === null || (
      typeof value.confirmed?.action === "string" && Boolean(value.confirmed.action.trim()) &&
      typeof value.confirmed.cue === "string" && Boolean(value.confirmed.cue.trim())
    ));
}

function isDirection(value: typeof blankDirection) {
  const isTime = (time: string) => time === "" || (typeof time === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time));
  return value && Array.isArray(value.selected) &&
    value.selected.every((choice) => wantedChanges.includes(choice)) &&
    new Set(value.selected).size === value.selected.length &&
    (!value.selected.includes(unsureChange) || value.selected.length === 1) &&
    (value.focus === "" || (value.focus !== unsureChange && value.selected.includes(value.focus))) &&
    value.details && typeof value.details === "object" && !Array.isArray(value.details) &&
    Object.entries(value.details).every(([choice, text]) =>
      typeof text === "string" && value.selected.includes(choice) && changeDetails.some((detail) => detail.choice === choice)) &&
    isTime(value.wake) && isTime(value.bed);
}

function isExperienceAnswer(answer: typeof blankExperience) {
  return answer && typeof answer.description === "string" &&
    (answer.category === "" || experiences.includes(answer.category)) &&
    (answer.status === "" || statuses.includes(answer.status));
}

function loadDraft(scope: AccountScope, key: string, supplied?: SetupDraft) {
  const saved = supplied ? JSON.stringify(supplied) : localStorage.getItem(accountStorageKey(scope, key));
  if (saved === null) return { draft: emptyDraft, failed: false };

  try {
    const stored = JSON.parse(saved);
    const { experience, ...draft } = stored;
    draft.imprintRecipe = draft.imprintRecipe == null ? null : validateReliefImprintRecipe(draft.imprintRecipe);
    draft.imprintFinished = draft.imprintFinished === true && draft.feelingSaved === true && draft.imprintRecipe !== null;
    if (draft.direction === undefined) draft.direction = blankDirection;
    if (draft.habit === undefined) draft.habit = blankHabit;
    const legacyFeelingStep = draft.feeling === undefined;
    if (legacyFeelingStep) {
      draft.feeling = null;
      draft.feelingSaved = false;
    }
    if (draft.experienceAnswers === undefined && (experience === "" || experiences.includes(experience))) {
      draft.experienceAnswers = [{ ...blankExperience, category: experience }];
      draft.beforeWantedChange = firstExperienceStep;
    }
    if (Array.isArray(draft.experienceAnswers) && draft.experienceAnswers.length > 0 &&
        draft.experienceAnswers.every(isExperienceAnswer) &&
        Number.isInteger(draft.beforeWantedChange) && draft.beforeWantedChange >= firstExperienceStep &&
        draft.beforeWantedChange < wantedChangeStep(draft) &&
        isDirection(draft.direction) &&
        isHabitDraft(draft.habit) &&
        (draft.feeling === null || (Number.isInteger(draft.feeling) && draft.feeling >= 0 && draft.feeling <= 10)) &&
        typeof draft.feelingSaved === "boolean" && (!draft.feelingSaved || draft.feeling !== null) &&
        Number.isInteger(draft.step) && draft.step >= 0 && draft.step <= wakeStep(draft) + 7 &&
        typeof draft.name === "string" &&
        typeof draft.birthday === "string" && (!draft.birthday || /^\d{4}-\d{2}-\d{2}$/.test(draft.birthday)) &&
        Array.isArray(draft.situations) && draft.situations.every((choice: string) => situations.includes(choice))) {
      // The old final preview was one step after the removed confirmation page.
      if (legacyFeelingStep || !draft.habit.confirmed) draft.step = Math.min(draft.step, wakeStep(draft) + 6);
      if (!draft.feelingSaved && draft.step === wakeStep(draft) + 7) {
        try {
          const selection = localStorage.getItem(accountStorageKey(scope, `${key}:feeling`));
          if (selection !== null && /^(?:[0-9]|10)$/.test(selection)) draft.feeling = Number(selection);
        } catch {
          // The saved onboarding draft is still available if this device cannot read the dial selection.
        }
      }
      return { draft: draft as typeof emptyDraft, failed: false };
    }
  } catch {
    // Leave an unreadable saved draft in its own session.
  }
  return { draft: emptyDraft, failed: true };
}

function Choices({ label, options, selected, onChoose, display = (choice) => choice }: {
  label: string;
  options: string[];
  selected: string[];
  onChoose: (choice: string) => void;
  display?: (choice: string) => string;
}) {
  return (
    <div className="os-survey-choices" role="group" aria-label={label}>
      {options.map((choice) => {
        const pressed = selected.includes(choice);
        return <CreativeButton key={choice} styleId="default" sizing="content" keepMountedOnSuccess type="button" aria-pressed={pressed}
          className="onboarding-choice" onClick={() => onChoose(choice)}><span>{display(choice)}</span></CreativeButton>;
      })}
    </div>
  );
}

function UsualDay({ wake, bed }: { wake: string; bed: string }) {
  if (!wake || !bed) return null;
  const events = [{ label: "Wake up", time: wake }, { label: "Bedtime", time: bed }];
  const hours = [...new Set(events.map(({ time }) => time.slice(0, 2)))];
  hours.sort((a, b) => (Number(a) + 18) % 24 - (Number(b) + 18) % 24);

  return (
    <div className="os-log-open onboarding-usual-day">
      <div className="os-log-page">
        <div className="os-timeline" role="group" aria-label="Usual times">
          {hours.map((hour) => (
            <article className="suggested" key={hour}>
              <div className="os-time-range"><strong>{hour}:00</strong></div>
              <div className="os-log-copy">
                {events.filter(({ time }) => time.startsWith(hour)).sort((a, b) => a.time.localeCompare(b.time))
                  .map(({ label }) => <div key={label}>{label}</div>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OnboardingPreview() {
  const scope = useSyncExternalStore(subscribeAccountScope, getAccountScope, getServerAccountScope);
  if (!isDevelopmentTestAccount(scope)) return null;
  return <PreviewSession key={scope.epoch} scope={scope} />;
}

export function readFinishedImprintPilotDraft(scope: AccountScope) {
  try {
    const { draft, failed } = loadDraft(scope, pilotDraftKey);
    if (!failed && draft.imprintFinished && draft.step === wakeStep(draft) + 7 &&
        draft.name.trim() && draft.habit.confirmed) return draft;
  } catch {
    return undefined;
  }
}

export function hasFinishedImprintPilot(scope: AccountScope) {
  return Boolean(readFinishedImprintPilotDraft(scope));
}

export function PreviewSession({ scope, pilot = false, homeReady = false, onFinished, visible = true, account, sharedView, artwork, paintHome }: {
  scope: AccountScope;
  pilot?: boolean;
  homeReady?: boolean;
  onFinished?: () => void;
  visible?: boolean;
  sharedView?: ImprintView;
  artwork?: SetupArtwork;
  paintHome?: (artwork: SetupArtwork, experiences: number) => ReactNode;
  account?: {
    alias: string;
    saveName?(name: string): Promise<boolean>;
    initial?: SetupDraft;
    durable: boolean;
    error: boolean;
    save(draft: typeof emptyDraft): Promise<void>;
    retry(): void;
    load: NonNullable<Parameters<typeof ImprintCreation>[0]["load"]>;
  };
}) {
  const key = pilot ? pilotDraftKey : draftKey;
  const feelingKey = `${key}:feeling`;
  const [loaded] = useState(() => {
    try {
      if (account && !account.initial) {
        const step = account.saveName && account.alias ? 1 : 0;
        return { draft: { ...emptyDraft, name: account.alias, step }, failed: false };
      }
      return loadDraft(scope, key, account?.initial);
    }
    catch { return { draft: emptyDraft, failed: true }; }
  });
  const [draft, setDraft] = useState(loaded.draft);
  const pastEffort = draft.imprintFinished ? imprintInput(draft).answers.pastEffort : null;
  const experienceCount = pastEffort?.kind === "reported"
    ? pastEffort.items?.filter(item => item.category && item.description.trim() && item.status).length ?? 0 : 0;
  const paint = useCallback((prepared: SetupArtwork) => paintHome?.(prepared, experienceCount), [paintHome, experienceCount]);
  const [birth, setBirth] = useState(() => birthdayParts(loaded.draft.birthday));
  const [birthdayConfirmed, setBirthdayConfirmed] = useState(Boolean(loaded.draft.birthday));
  const [failedAction, setFailedAction] = useState<"back" | "continue" | "add" | "imprint" | "complete" | null>(null);
  const [savingName, setSavingName] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const finishPending = useRef(false);
  const localSavePending = useRef(false);
  const [feelingSavedAt, setFeelingSavedAt] = useState<number | null>(null);
  const [today] = useState(() => new Date());
  const previousStep = useRef(draft.step);
  const headings = useRef<Array<HTMLHeadingElement | null>>([]);
  const nameForm = useId();
  const experienceForm = useId();
  const directionForm = useId();
  const habitForm = useId();
  const cueForm = useId();
  const birthday = getBirthdayDate(birth, today);
  const wantedStep = wantedChangeStep(draft);
  const wakeIndex = wakeStep(draft);
  const habitIndex = wakeIndex + 3;
  const habitPreviewIndex = habitIndex + 3;
  const feelingIndex = habitPreviewIndex + 1;
  const { direction, habit } = draft;
  const setupSaved = draft.step === feelingIndex && draft.feelingSaved && draft.imprintRecipe !== null;
  const activeRecipe = draft.step >= wakeIndex && draft.imprintRecipe ? JSON.stringify(draft.imprintRecipe) : null;
  const keepingHabit = habit.path === habitPaths[1];
  const habitQuestion = keepingHabit ? "What do you want to keep doing?" : "What would you like to start?";
  const habitAction = keepingHabit ? habit.existingAction.trim()
    : habit.suggestion === ownHabit ? habit.customAction.trim() : habit.suggestion;
  const selectedCue = habit.cue === ownCue ? habit.customCue.trim() : habit.cue;
  const habitConfirmed = habit.confirmed?.action === habitAction && habit.confirmed.cue === selectedCue;
  const backStep = draft.step === wantedStep ? draft.beforeWantedChange : draft.step - 1;

  useEffect(() => {
    if (!account) void fetch("/onboarding-preview/imprint?warm=1", { method: "POST" }).catch(() => {});
  }, [account]);

  useLayoutEffect(() => {
    if (previousStep.current === draft.step) return;
    previousStep.current = draft.step;
    headings.current[draft.step]?.focus({ preventScroll: true });
  }, [draft.step]);

  async function save(next: typeof draft, action: NonNullable<typeof failedAction>) {
    if (getAccountScope().epoch !== scope.epoch || localSavePending.current) return;
    localSavePending.current = true;
    const saveName = draft.step === 0 && next.step === 1 && !account?.alias ? account?.saveName : undefined;
    try {
      if (saveName) {
        setSavingName(true);
        if (!await saveName(next.name)) throw Error("Couldn't save your name.");
        if (getAccountScope().epoch !== scope.epoch) return;
      }
      if (account) await account.save(next);
      else localStorage.setItem(accountStorageKey(scope, key), JSON.stringify(next));
      if (getAccountScope().epoch !== scope.epoch) return;
      if (next.feelingSaved && !draft.feelingSaved) {
        try { localStorage.removeItem(accountStorageKey(scope, feelingKey)); }
        catch { /* A confirmed draft takes precedence over the device selection. */ }
        // This async save runs from action/completion callbacks, never during render.
        // eslint-disable-next-line react-hooks/purity
        setFeelingSavedAt(performance.now());
      }
      setDraft(next);
      setFailedAction(null);
      if (action === "complete") onFinished?.();
    } catch {
      if (getAccountScope().epoch === scope.epoch) setFailedAction(action);
    } finally {
      if (saveName) setSavingName(false);
      localSavePending.current = false;
    }
  }

  function goBack() {
    if (!finishPending.current && backStep >= 0) save({ ...draft, step: backStep }, "back");
  }

  async function saveWithImprint(next: typeof draft, prepareNew = false) {
    if (finishPending.current) return;
    finishPending.current = true;
    setFinishing(true);
    try {
      const imprintRecipe = prepareNew || !next.imprintRecipe
        ? await createReliefImprintRecipe(imprintInput(next)) : next.imprintRecipe;
      if (getAccountScope().epoch === scope.epoch) await save({ ...next, imprintRecipe,
        imprintFinished: prepareNew ? false : next.imprintFinished }, "continue");
    } catch {
      setFailedAction("imprint");
    } finally {
      finishPending.current = false;
      setFinishing(false);
    }
  }

  function updateExperience(index: number, change: Partial<typeof blankExperience>) {
    setDraft((current) => ({
      ...current,
      experienceAnswers: current.experienceAnswers.map((answer, i) => i === index ? { ...answer, ...change } : answer),
    }));
  }

  function updateDirection(change: Partial<typeof blankDirection>) {
    if (finishing) return;
    setDraft((current) => ({ ...current, direction: { ...current.direction, ...change } }));
  }

  function updateHabit(change: Partial<typeof blankHabit>) {
    setDraft((current) => ({ ...current, habit: { ...current.habit, ...change } }));
  }

  function toggleChange(choice: string) {
    const selected = direction.selected.includes(choice)
      ? direction.selected.filter((item) => item !== choice)
      : choice === unsureChange ? [choice] : [...direction.selected.filter((item) => item !== unsureChange), choice];
    const details = Object.fromEntries(Object.entries(direction.details).filter(([item]) => selected.includes(item)));
    const focus = selected.length === 1 && selected[0] !== unsureChange ? selected[0] : "";
    updateDirection({ selected, details, focus });
  }

  function canContinue(step: number) {
    if (step === wantedStep) return direction.selected.length > 0;
    if (step < wakeIndex) {
      const detail = detailQuestions(direction.selected)[step - wantedStep - 1];
      return detail ? Boolean(direction.details[detail.choice]?.trim()) : Boolean(direction.focus);
    }
    return [Boolean(direction.wake), Boolean(direction.bed), Boolean(direction.wake && direction.bed),
      Boolean(habit.path), Boolean(habitAction), Boolean(selectedCue), Boolean(habitAction && selectedCue),
      draft.feeling !== null && !finishing][step - wakeIndex] ?? false;
  }

  function advance(action: "continue" | "add" = "continue", selected?: typeof draft) {
    if (finishPending.current) return;
    const current = selected ?? draft;
    const step = current.step;
    const next = { ...current, step: step + 1 };

    if (step === 0) {
      next.name = draft.name.trim();
      if (!next.name) return;
    } else if (step === 1) {
      if (!birthdayConfirmed || !birthday.date) return;
      next.birthday = birthday.date;
    } else if (step === 2) {
      if (!draft.situations.length) return;
    } else if (step < wantedStep) {
      const index = Math.floor((step - firstExperienceStep) / experienceQuestions.length);
      const part = (step - firstExperienceStep) % experienceQuestions.length;
      const answer = current.experienceAnswers[index];
      if (!answer.category || (part > 0 && !answer.description.trim()) || (part === 2 && !answer.status)) return;

      if (action === "add" && part === 2) {
        if (index + 1 === current.experienceAnswers.length) {
          next.experienceAnswers = [...current.experienceAnswers, blankExperience];
        }
      } else if (part === 2 || answer.category === uncertainExperience) {
        next.step = wantedStep;
        next.beforeWantedChange = step;
      }
    } else if (!selected && !canContinue(step)) {
      return;
    }

    if (step === habitPreviewIndex && !habitConfirmed) {
      const createdAt = habit.confirmed?.createdAt ?? new Date().toISOString();
      const { day } = writingAttribution(createdAt, Intl.DateTimeFormat().resolvedOptions().timeZone);
      next.habit = { ...habit, confirmed: { action: habitAction, cue: selectedCue,
        ...(account ? { createdAt, schedule: habit.confirmed?.schedule ?? { mode: "ongoing", start: day, end: null, days: null } } : {}),
      } };
    }
    if (step === feelingIndex) {
      const at = new Date().toISOString();
      void saveWithImprint({ ...next, step, feelingSaved: true,
        feelingAttribution: { ...writingAttribution(at, Intl.DateTimeFormat().resolvedOptions().timeZone), at } });
      return;
    }
    if (next.step === wakeIndex && step < wakeIndex) {
      void saveWithImprint(next, true);
      return;
    }
    save(next, action);
  }

  function choose(next: typeof draft, ready = true) {
    if (localSavePending.current || finishPending.current) return;
    setDraft(next);
    if (ready) advance("continue", next);
  }

  function toggleSituation(choice: string) {
    setDraft((current) => ({
      ...current,
      situations: current.situations.includes(choice)
        ? current.situations.filter((item) => item !== choice)
        : [...current.situations, choice],
    }));
  }

  if (loaded.failed) {
    return <main className="circle-os onboarding-preview"><p role="alert">Couldn&apos;t open this draft. Open the preview in a private window to start fresh.</p></main>;
  }

  const pages: PreviewPage[] = [
    { key: "name", question: questions[0], enabled: Boolean(draft.name.trim()), form: nameForm,
      body: textField(0, nameForm, questions[0], draft.name, (name) => setDraft({ ...draft, name }), "nickname") },
    { key: "birthday", question: questions[1], enabled: birthdayConfirmed && Boolean(birthday.date),
      body: <div className="onboarding-question">
        <BirthdayPicker value={birth} answered={birthdayConfirmed} lastYear={Math.max(2026, today.getFullYear())}
          onChange={(value) => { setBirth(value); setBirthdayConfirmed(true); }} />
        <p className="onboarding-helper" id="onboarding-birthday-privacy">Your birthday stays private.</p>
        {birthday.error && <p className="onboarding-helper" role="alert">{birthday.error}</p>}
      </div> },
    { key: "situation", question: questions[2], enabled: draft.situations.length > 0,
      body: <div className="onboarding-question">
        <p className="onboarding-helper">Choose all that fit.</p>
        <Choices label="Current situation" options={situations} selected={draft.situations} onChoose={toggleSituation} />
      </div> },
    ...draft.experienceAnswers.flatMap((answer, index) => {
      const form = `${experienceForm}-${index}`;
      const descriptionStep = firstExperienceStep + index * experienceQuestions.length + 1;
      return [
        { key: `category-${index}`, question: experienceQuestions[0], enabled: Boolean(answer.category), autoAdvance: true,
          body: <Choices label="Past experience" options={experiences} selected={[answer.category]}
            onChoose={(category) => choose({ ...draft, experienceAnswers: draft.experienceAnswers.map((entry, i) => i === index ? { ...entry, category } : entry) })} /> },
        { key: `description-${index}`, question: experienceQuestions[1], enabled: Boolean(answer.description.trim()), form,
          body: textField(descriptionStep, form, experienceQuestions[1], answer.description,
            (description) => updateExperience(index, { description })) },
        { key: `status-${index}`, question: experienceQuestions[2], enabled: Boolean(answer.status), canAdd: true,
          body: <Choices label="Experience status" options={statuses} selected={[answer.status]}
            onChoose={(status) => updateExperience(index, { status })} /> },
      ];
    }),
    { key: "wanted-change", question: wantedChangeQuestion, enabled: direction.selected.length > 0,
      body: <div className="onboarding-question">
        <p className="onboarding-helper">Choose all that fit.</p>
        <Choices label="Wanted changes" options={wantedChanges} selected={direction.selected} onChoose={toggleChange} />
      </div> },
    ...detailQuestions(direction.selected).map(({ choice, question }, index) => {
      const form = `${directionForm}-${index}`;
      const value = direction.details[choice] ?? "";
      return { key: choice, question, form, enabled: Boolean(value.trim()),
        body: textField(wantedStep + index + 1, form, question, value,
          (text) => updateDirection({ details: { ...direction.details, [choice]: text } })) };
    }),
    ...(direction.selected.length > 1 ? [{
      key: "focus", question: "Which matters most right now?", enabled: Boolean(direction.focus), autoAdvance: true,
      body: <Choices label="Current focus" options={wantedChanges.filter((choice) => direction.selected.includes(choice))}
        selected={[direction.focus]} onChoose={(focus) => choose({ ...draft, direction: { ...direction, focus } })}
        display={(choice) => direction.details[choice]?.trim() || choice} />,
    }] : []),
    { key: "wake", question: "When do you usually wake up?", enabled: Boolean(direction.wake),
      body: <div className="onboarding-question">
        <TimePicker value={direction.wake} label="Wake-up time" onChange={(wake) => updateDirection({ wake })} />
        <p className="onboarding-helper">Your best estimate is fine.</p>
      </div> },
    { key: "bed", question: "When do you usually go to bed?", enabled: Boolean(direction.bed),
      body: <TimePicker value={direction.bed} label="Bedtime" onChange={(bed) => updateDirection({ bed })} /> },
    { key: "usual-day", question: "Your usual day.", enabled: Boolean(direction.wake && direction.bed),
      body: <UsualDay wake={direction.wake} bed={direction.bed} /> },
    { key: "habit-path", question: "Start a habit or keep one?", enabled: Boolean(habit.path), autoAdvance: true,
      body: <Choices label="Habit setup" options={habitPaths} selected={[habit.path]}
        onChoose={(path) => choose({ ...draft, habit: { ...habit, path } })} /> },
    { key: "habit-action", question: habitQuestion, enabled: Boolean(habitAction),
      autoAdvance: !keepingHabit && habit.suggestion !== ownHabit,
      form: keepingHabit || habit.suggestion === ownHabit ? habitForm : undefined,
      body: keepingHabit ? textField(habitIndex + 1, habitForm, habitQuestion, habit.existingAction,
        (existingAction) => updateHabit({ existingAction })) :
        <div className="onboarding-question">
          <Choices label="New habit" options={habitSuggestions} selected={[habit.suggestion]}
            onChoose={(suggestion) => choose({ ...draft, habit: { ...habit, suggestion } }, suggestion !== ownHabit)} />
          {habit.suggestion === ownHabit && textField(habitIndex + 1, habitForm, "Your habit", habit.customAction,
            (customAction) => updateHabit({ customAction }))}
        </div> },
    { key: "habit-cue", question: "When will you do it?", enabled: Boolean(selectedCue),
      autoAdvance: habit.cue !== ownCue,
      form: habit.cue === ownCue ? cueForm : undefined,
      body: <div className="onboarding-question">
        <Choices label="Habit cue" options={habitCues} selected={[habit.cue]} onChoose={(cue) => choose({ ...draft, habit: { ...habit, cue } }, cue !== ownCue)} />
        {habit.cue === ownCue && textField(habitIndex + 2, cueForm, "When?", habit.customCue,
          (customCue) => updateHabit({ customCue }), undefined, "After I get home")}
      </div> },
    { key: "habit-preview", question: "Your Habit page",
      enabled: Boolean(habitAction && selectedCue), actionLabel: habitConfirmed ? "Continue" : "Create habit",
      body: <div className="os-routine-open onboarding-habit-preview">
        <RoutineBody>
          <section className="os-habit-body-session" aria-label="Habits">
            <h3 className="os-record-label">Habits</h3>
            <div className="os-template-result-row">
              <RoutineItemCopy action={habitAction} cue={selectedCue} />
              <span role="img" aria-label="Unchecked"><CheckboxFace /></span>
            </div>
          </section>
        </RoutineBody>
      </div> },
    { key: "feeling", question: "How do you feel right now?", enabled: draft.feeling !== null && !finishing,
      body: <FeelingDial value={draft.feeling} active={visible && draft.step === feelingIndex} onChange={(feeling) => {
        if (finishPending.current || getAccountScope().epoch !== scope.epoch) return;
        try { localStorage.setItem(accountStorageKey(scope, feelingKey), String(feeling)); }
        catch { /* Continue can still save the selected value to the setup ledger. */ }
        setDraft(current => current.feeling === feeling ? current : { ...current, feeling, feelingSaved: false });
      }} /> },
  ];

  function textField(step: number, id: string, label: string, value: string, onChange: (text: string) => void, autoComplete?: string, placeholder?: string) {
    return <form id={id} className="onboarding-name-field" onSubmit={(event) => {
      event.preventDefault();
      if (draft.step === step) advance();
    }}>
      <input type="text" aria-label={label} autoComplete={autoComplete} placeholder={placeholder}
        maxLength={step === 0 && account?.saveName && !account.alias ? 40 : undefined}
        readOnly={step === 0 && savingName}
        value={value} onChange={(event) => onChange(event.target.value)} />
    </form>;
  }

  return (
    <main className="circle-os onboarding-preview" hidden={!visible}>
      <div className="onboarding-preview-frame">
        <progress className="onboarding-progress" aria-label="Onboarding progress" max={12}
          style={setupSaved ? { display: "none" } : undefined}
          value={draft.step === feelingIndex ? (setupSaved ? 12 : 11)
            : draft.step >= habitIndex ? (draft.step === habitPreviewIndex ? 10 : 9)
            : draft.step >= wakeIndex ? 6 + draft.step - wakeIndex : draft.step >= wantedStep ? 5 : Math.min(draft.step + 1, 4)} />
        {activeRecipe && <ImprintCreation key={activeRecipe} recipe={activeRecipe}
          owner={accountStorageKey(scope, key)} visible={setupSaved}
          savedAt={setupSaved ? feelingSavedAt : null}
          complete={draft.imprintFinished || !!artwork} saveFailed={failedAction === "complete" || !!account?.error && !account.durable}
          completedTitle={pilot ? <HomeGreeting name={account?.alias || draft.name.trim()} /> : undefined}
          showCompletedTitle={draft.imprintFinished && (!pilot || homeReady)}
          load={account?.load} mayReveal={!account || account.durable}
          sharedView={sharedView} paintHome={paintHome ? paint : undefined} finishedArt={artwork && paint(artwork)}
          waiting={account && setupSaved && !account.durable ? "Your answers are saved on this device. Waiting for your account…" : undefined}
          retrySave={failedAction === "complete" ? undefined : account?.retry}
          onDone={() => void save({ ...draft, imprintFinished: true }, "complete")} />}
        {!setupSaved && <SwipeSession index={draft.step} maxIndex={draft.step} availableIndices={finishing ? [draft.step] : [backStep, draft.step]}
          onIndexChange={(step) => { if (step === backStep) goBack(); }}
          className="os-content-glass onboarding-glass" label="Circle onboarding">
          {pages.map(({ key, question, enabled, form, body, canAdd, autoAdvance, actionLabel = "Continue" }, step) => (
            <PageLayout key={key} className="onboarding-preview-page" theme="dark" placement="content-flow"
              headerLeft={<div className="onboarding-back-slot">
                {step > 0 && <RoutineHeaderButton onClick={goBack}>Back</RoutineHeaderButton>}
              </div>}
              heading={<h2 tabIndex={-1} ref={step === draft.step ? (node) => { headings.current[step] = node; } : undefined}>{question}</h2>}
              footer={(
                <>
                  {canAdd && <CreativeButton styleId="default" sizing="content" keepMountedOnSuccess className="os-chapter-continue os-page-primary-action onboarding-action onboarding-add-experience"
                    disabled={!enabled} type="button" onClick={() => advance("add")}>
                    <span>Add another experience</span>
                  </CreativeButton>}
                  {!autoAdvance && <CreativeButton styleId="default" sizing="content" keepMountedOnSuccess className="os-chapter-continue os-page-primary-action onboarding-action" disabled={!enabled || finishing || savingName}
                    type={form ? "submit" : "button"} form={form} onClick={form ? undefined : () => advance()}>
                    <span>{actionLabel}</span>
                  </CreativeButton>}
                </>
              )}>
              {body}
              {step === draft.step && failedAction !== null && <Feedback
                message={failedAction === "imprint" ? "Couldn’t prepare your Imprint." : "Couldn’t save your answers."}
                action={finishing || savingName ? undefined : { label: "Try again", run: () => {
                  if (failedAction === "back") goBack();
                  else advance(failedAction === "add" ? "add" : "continue");
                }, requiresNetwork: step === 0 && !!account?.saveName && !account.alias }} />}
              {step === draft.step && (finishing || savingName) && <Feedback
                message={finishing ? "Preparing your Imprint…" : "Saving your name…"} tone="progress" />}
            </PageLayout>
          ))}
        </SwipeSession>}
      </div>
    </main>
  );
}
