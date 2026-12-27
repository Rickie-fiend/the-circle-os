"use client";

import Link from "next/link";
import { readTimetableSync, syncTimetablePlans, timetablePlans, queueTimetablePlan, chooseTimetableCopy, type TimetableRecord, type TimetableLedger } from './timetable-sync-store';
import { changeRoutinePlan, moveRoutineOccurrence, routineOccurrence, circleClock } from './timetable-model';
import { RoutineDayView } from './routine-day-view';
import { TimetablePage } from './timetable-page';
import { setOccurrenceCompletion as completeOccurrence, plannedDayItems, type OccurrenceTarget } from './timetable-completion';
import { queueOccurrenceCheck } from './shared-task-sync-store';
import type { RoutinePlan } from './timetable-model';
import { BottomNavigation, rootDestinations } from "./bottom-navigation";
import { Feedback, FeedbackSlot } from "./feedback-bar";
import { LettersProvider } from "./letters-provider";
import { ReflectSyncRunner } from "./reflect-sync-runner";
import { ImprintBackground } from "./home/imprint-background";
import type { TodayTool } from "./today/today-previews";
import { TodayDashboard } from "./today/today-dashboard";
import { WeekPlanner } from "./today/week-planner";
import { shiftDay } from "./today/day-model.js";
import { RoutineHeaderButton, RoutineSwipeCue } from "./routine-controls";
import { RoutineBody, RoutineItemCopy, routineFrame } from './routine-presentation';
import { TemplateSource, type TemplateSourceSnapshot } from './template-source';
import { RoutineScheduleControl, type RoutineSchedule } from './routine-schedule-control';
import { RoutineCreatePanel, type RoutineCreation } from "./routine-create-panel";
import { scheduleActive, makeSchedule } from './routine-schedule.js';
import { usePathname, useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  CIRCLE_DAY_START_HOUR,
  setRoutineSchedule,
  routineHabitVisible,
  addHabitDefinition,
  archiveHabitDefinition,
  archiveTask,
  currentCharacter,
  declareLife,
  addTask,
  answerSurveyQuestion,
  connectLocalAi,
  createEmptyState,
  addDreamlineStep,
  commitDreamlineSteps,
  concludeExpiredDreamlines,
  currentDreamline,
  dreamlineIncome,
  dreamlineProgress,
  dreamlineRecords,
  dreamlineStrategy,
  ensureDay,
  activeProtocolRun,
  addProtocolItem,
  appSessionIndex,
  archiveProtocolRun,
  beginProtocolRun,
  beginWeekProtocol,
  CHARACTER_DIMENSIONS,
  discardProtocolDraft,
  setProtocolGoal,
  setProtocolSlipLine,
  canBeginProtocolRun,
  completeTask,
  dayRecord,
  habitHistoryDates,
  habitHistoryRecord,
  discardEmptyProtocolItem,
  endProtocolRun,
  protocolDay,
  protocolPhaseRecords,
  protocolToday,
  renameProtocolRun,
  setProtocolDays,
  startProtocolDraft,
  sealProtocolDay,
  saveDreamlineItem,
  setDreamlineReached,
  setDreamlineStarred,
  setDreamlineStepDone,
  startDreamline,
  toggleProtocolRecordItem,
  protocolSealId,
  updateProtocolItem,
  previousDateKey,
  reopenTask,
  discardEmptyHabit,
  discardEmptyTask,
  getDateKey,
  mergeServerState,
  minutesBetween,
  normalizeState,
  queueProfileUpdate,
  markLineSeen,
  reactToLineSeen,
  setAppSessionIndex,
  setDayLogRange,
  setDayTitle,
  toggleHabitForDay,
  habitCompletionId,
  updateHabitDefinition,
  updateHabitDefinitionParts,
  updateHabitDefinitionDraft,
  updateDreamlineSetup,
  updateDreamlineStep,
  updateTask,
  upsertTimeBlock,
} from "./circle-os-model.js";
import {
  buildServerPayload,
  readCircleState,
  recoverCircleProfile,
  syncCircleState,
} from "./circle-os-ai";
import { loadCircleState, saveCircleState } from "./circle-os-store";
import { useCatalogRequest } from "./catalog/request";
import { isChapterSyncPilot } from "./chapters/chapter-sync-pilot";
import { readChapterSync, syncPublishedChapters, watchChapterSync } from "./chapters/chapter-sync-store";
import { WritingProvider, useWriting, type WritingImprintPulse } from "./writing-provider";
import { canReviewWritingImprint, type ImprintDay } from "./home/imprint-writing-activity";
import {
  chapterImprintSource,
  projectLocalImprint,
  protocolImprintSource,
  routineImprintSource,
  stampChapterFinish,
  taskImprintGroup,
  taskImprintSource,
  type ProtocolImprintSeal,
  type RoutineCompletion,
  type TaskImprintRecord,
  type TaskOrigin,
} from "./home/imprint-local-activity";
import { captureLogImprint, logImprintSources, type LogImprintTiming } from "./home/imprint-log-activity";
import { writingAttribution } from "./writing-model.js";
import { AccountWritingPage } from "./writing-pages";
import { pickQuote } from "./quotes/quote-client";
import { QuotePage, type QuoteNavigation } from "./quotes/quote-page";
import type { Quote } from "./quotes/quote-model.js";
import {
  assertAccountScope,
  getAccountScope,
  getServerAccountScope,
  isAccountScopeCurrent,
  subscribeAccountScope,
  type AccountScope,
} from "./account-scope";
import {
  IDLE_PAGE_DWELL_MS,
  InfoPage,
  PageLayout,
  SwipeSession,
} from "./app-session";
import { sizeTextAreaToContent } from "./text-area-size";
import { useAppBack } from "./app-back";
import { AccountMenu } from "./auth/account-menu";
import { useAccountIdentity } from "./auth/account-context";
import { correctLogEntry, logBlockSignature, logClearingReceipt, logHistoryDays, type LogCorrection } from "./log-history.js";
import { isLogSyncPilot } from "./log-sync-pilot";
import { isProtocolHistoryImportPilot, isSharedTaskSyncPilot } from "./shared-task-sync-pilot";
import { projectSavedHabit, projectSavedProtocol, projectSharedTasks, protocolHistoryImportIds, protocolHistoryImportStatus,
  queueProtocolHistoryArchive, queueProtocolHistoryImport, queueProtocolPhase, queueSharedHabit, queueSharedTask,
  queueWeekGoalCompletion, queueWeekReviewOutcome, readSharedTasksWithWeekCopies, readSharedTaskSync, syncSharedTasks, watchSharedTaskSync } from "./shared-task-sync-store";
import { chooseLogCopy, logSavedCopies, logSyncConflicts, projectLogSync, readLogSync, saveLogDay, syncLog, watchLogSync, type LogConflict, type LogCopyPair } from "./log-sync-store";
import { LogHistoryPage } from "./log-history-page";
import { weekHistory, weekActivityHistory } from "./week-history.js";
import { WeekHistoryPage } from "./week-history-page";
import { WeekPage } from "./week-page";
import { questStepStatus } from "./quests.js";
import {
  DreamlineIdlePage,
  DreamlineSheetPage,
  type DreamlineCategory,
  type DreamlineItem,
  type DreamlineProgressView,
  type DreamlineRecord,
  type DreamlineStrategyLine,
  type DreamlineStep,
} from "./dreamline-pages";
import linePool from "./lines/lines.json";
import { selectLine } from "./lines/line-pool.js";
import {
  LINE_REACTION_WORDS,
  LINE_REACTION_LABELS,
  lineReaction,
  lineReactions,
} from "./lines/line-feedback.js";
import notePlaceholderPool from "./note-placeholders/note-placeholders.json";
import { nextNotePlaceholder } from "./note-placeholders/note-placeholder-pool.js";
import { ButtonRewardBackdrop, CreativeButton } from "./button-engine";
import {
  isDeepThoughtRewardEligible,
  LOCAL_DEEP_THOUGHTS,
  selectDeepThoughtPrompt,
  type DeepThoughtPrompt,
} from "./deep-thought-model.js";
import { selectThoughtPrompt } from "./thought-prompt-model.js";
import { firstUsePlaceholder } from "./first-use.js";
import {
  planningWeekStartKey,
  weekDaySummary,
  recordWeekReview,
  weekStartKey,
  type WeekRecord,
} from "./week-app-model.js";
import {
  addGoalStep,
  addWeekGoal,
  finishWeekGoalEdit,
  goalStepForTask,
  taskIsUnderDoneGoal,
  toggleGoal,
  updateGoal,
  weekGoals,
} from "./goal-model.js";

/** The Monday one week on. */
function shiftWeekKey(weekKey: string) {
  const date = new Date(`${weekKey}T12:00:00`);
  date.setDate(date.getDate() + 7);
  return date.toISOString().slice(0, 10);
}

/**
 * The name the Week's own row for a step answers to.
 *
 * Routine shows a row for the same task, addressed by the task's id and standing
 * earlier in the page, so a step written in the Week has to be reachable by a
 * name only the Week uses.
 */
function weekStepEditorId(taskId: string) {
  return `week-step-${taskId}`;
}
import { ChapterPlayer } from "./chapters/chapter-player";
import { applyHabitBuildingCompletion } from "./habit-building-model.js";
import { selectDayOneChapter, saveDayOneProgress } from "./day-one-model.js";
import { isImprintOnboardingPilot, isVerifiedImprintPilot } from "./imprint-onboarding-pilot";
import { setupHabitId, SetupHabitSave } from "./imprint-setup-store";
import {
  ProtocolKeptPage,
  ProtocolPage,
  type ProtocolSealView,
  type ProtocolView,
} from "./protocol-page";
import {
  dayOpenRunId,
  clearPinnedDoor,
  pinnedChapterId,
  readPinnedDoor,
} from "./day-door.js";
import {
  deferChapterRun,
  chapterRunId,
  chapterAnswerText,
  createChapterRun,
  storeChapterRun,
} from "./chapters/chapter-model.js";
import {
  getPublishedChapter,
  publishedChapters,
} from "./chapters/registry";
import {
  normalizeChapterPublication,
  publicationIsNewerThanRun,
  selectFirstUsePublication,
  selectPendingAppPublication,
  writeSyncedChapterPublications,
} from "./chapters/chapter-publication-store";
import {
  chapterFacts,
  countChaptersStartedOn,
  selectScheduledChapter,
} from "./chapters/chapter-scheduler.js";
import { useChapterPublications } from "./chapters/use-chapter-publications";
import type {
  ChapterPublication,
  ChapterDefinition,
  ChapterRun,
  ChapterSubmission,
} from "./chapters/chapter-types";

/**
 * Whether the Dreamline is dealt into the Routine App Box.
 *
 * Off for v1. Sai: "can you hide the dreamline app for a while. i will come to
 * it later with the better system." The record, the model and the Pages all
 * stay exactly as they are — a Dreamline already in state keeps accumulating
 * and expiring — so turning this back on restores the two Pages where they
 * were. Nothing about the feature is being deleted or migrated here.
 */
const SHOW_DREAMLINE = false;

// Temporarily pause automatic Spark delivery to writing. Keep published
// versions and saved runs intact so this can be enabled again later.
const SHOW_WRITING_SPARKS = false;

/**
 * The Send button's design.
 *
 * It used to be dealt from the rotating bag, so the one action Thoughts has
 * looked like a different button every time it appeared. Sai: "Make the button
 * design standard." The bag and its styles remain for Button Studio; the App
 * uses the standard key.
 */
const THOUGHT_BUTTON_STYLE = "default";

function HabitRecordCopy({ habit }: {
  habit: { text: string; parts?: { action: string; cue: string; identity: string } | null };
}) {
  const parts = habit.parts;
  if (!parts || ![parts.action, parts.cue, parts.identity].some((value) => value.trim())) {
    return <div className="os-record-habit-copy"><p className="os-record-text">{habit.text}</p></div>;
  }
  return <div className="os-record-habit-copy">
    {parts.action.trim() ? <p className="os-record-text">{parts.action}</p> : null}
    {parts.cue.trim() ? <p className="os-record-cue">{parts.cue}</p> : null}
    {parts.identity.trim() ? <p className="os-record-text">{parts.identity}</p> : null}
  </div>;
}

/**
 * The two faces of a habit row, and the height of whichever one is showing.
 *
 * This was a two-row grid collapsing one track to `minmax(0, 0fr)`. It measures
 * correctly in Chromium and did not collapse on Sai's phone across four
 * attempts, so the row kept the height of a four-line action while showing a
 * one-line identity, and the tick centred in the empty space.
 *
 * The height is measured here instead. A `height` transition is the oldest and
 * most boringly supported animation there is, and a measured number cannot be
 * reinterpreted by a layout engine.
 */
function HabitCopySwap({
  children,
  completed,
  showIdentity,
}: {
  children: ReactNode;
  completed: boolean;
  showIdentity: boolean;
}) {
  const frame = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  // Only completion toggles animate. Returning to an already completed habit
  // or closing its editor restores the identity without replay.
  const firstRun = useRef(true);
  const wasCompleted = useRef(completed);
  const wasShowingIdentity = useRef(showIdentity);
  const [immediate, setImmediate] = useState(false);
  const [returning, setReturning] = useState(false);
  // Retain the shared CSS state name; it now selects the destination directly,
  // rather than waiting for a separate height-settling timer.
  const [settled, setSettled] = useState(false);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const faces = () => Array.from(element.children) as HTMLElement[];
    const measure = () => {
      const face = faces()[showIdentity ? 1 : 0];
      if (!face) return;
      // Measure the visible floor too, so a short face does not finish its
      // apparent shrink before the height transition itself finishes.
      const floor = parseFloat(getComputedStyle(element).minHeight) || 0;
      const next = Math.max(floor, Math.ceil(face.getBoundingClientRect().height));
      if (next > 0) setHeight(next);
    };
    const justCompleted = completed && !wasCompleted.current;
    const justUnchecked = !completed && wasCompleted.current && wasShowingIdentity.current;
    wasCompleted.current = completed;
    wasShowingIdentity.current = showIdentity;
    setImmediate(completed && (firstRun.current || !justCompleted));
    setReturning(justUnchecked);
    setSettled(showIdentity);
    // Both directions hold height through the response, then settle. The
    // returning flag is separate from restored/edit arrivals, which are direct.
    const style = getComputedStyle(element);
    const response = style.getPropertyValue("--os-routine-text-ms").trim();
    // Production CSS may serialize 300ms as .3s.
    const responseMs = parseFloat(response) * (response.endsWith("ms") ? 1 : response.endsWith("s") ? 1000 : 1);
    const returnTimer = justUnchecked ? window.setTimeout(() => setReturning(false),
      (Number.isFinite(responseMs) ? responseMs : 300) +
      (Number(style.getPropertyValue("--os-growth-ms")) || 600),
    ) : undefined;
    measure();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    for (const item of faces()) observer?.observe(item);
    firstRun.current = false;
    return () => { observer?.disconnect(); window.clearTimeout(returnTimer); };
  }, [completed, showIdentity]);

  return (
    <div
      className={`os-habit-copy-swap${showIdentity ? " show-identity" : ""}${
        settled ? " has-settled" : ""
      }${immediate && completed ? " is-immediate" : ""}${returning ? " is-returning" : ""}`}
      ref={frame}
      style={height === null ? undefined : { height: `${height}px` }}
    >
      {children}
    </div>
  );
}

/**
 * A chapter with the screen to itself.
 *
 * Setting up is not one App among others, so it is not drawn as one. The
 * chapter inside is the same chapter, authored in the same Workshop, saved to
 * the same run — only the frame around it changes. Sai: "i am thinking the
 * first time user, splash screen for the first day set-up ... can we use the
 * splash screen as a chapter too?"
 *
 * It is fixed over the Page rather than replacing it, so nothing about the feed
 * underneath has to know a setup is happening; when the last question is
 * answered the splash stops rendering and the App is simply there.
 */
/**
 * Hold the Page behind a sheet still, and let go when the last one closes.
 *
 * Each sheet used to remember the overflow it found and put that back on the
 * way out. With two open at once the second remembered "hidden" — the first
 * one's doing — and restored it on close, leaving the Page locked for good.
 * Sai: "i sometimes cannot scroll entirely." Counted, the lock belongs to the
 * sheets together rather than to whichever happens to close last.
 */
let sheetsOpen = 0;
let scrollBeforeSheets = 0;

function holdBodyStill() {
  if (sheetsOpen === 0) {
    // Taken off the flow, not merely told not to scroll.
    //
    // overflow: hidden does not stop iOS: the Page still rubber-bands under a
    // sheet, and once the keyboard is up it scrolls freely behind it. Fixing
    // the body at its current offset is the only thing that actually holds it,
    // and the offset is put back on the way out so nothing moves.
    scrollBeforeSheets = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollBeforeSheets}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  }
  sheetsOpen += 1;
  return () => {
    sheetsOpen = Math.max(0, sheetsOpen - 1);
    if (sheetsOpen > 0) return;
    for (const property of ["position", "top", "left", "right", "width"]) {
      document.body.style.removeProperty(property);
    }
    window.scrollTo(0, scrollBeforeSheets);
  };
}

/**
 * Keep the sheet the size of what can actually be seen.
 *
 * A phone's keyboard shrinks the visible window without shrinking the one CSS
 * measures, so a sheet fixed at 100dvh stays its full height, the keyboard
 * covers its foot, and the Page it is over shows through above. Sai: "after i
 * click to input, it can scroll through the back of the app, and look kinda
 * ugly."
 *
 * The visual viewport is the only thing that knows the real numbers, so the
 * sheet takes its height and follows it when it moves.
 */
function fitToVisibleWindow(sheet: HTMLElement | null) {
  const viewport = window.visualViewport;
  if (!sheet || !viewport) return () => undefined;
  const apply = () => {
    sheet.style.height = `${viewport.height}px`;
    sheet.style.transform = `translateY(${viewport.offsetTop}px)`;
  };
  apply();
  viewport.addEventListener("resize", apply);
  viewport.addEventListener("scroll", apply);
  return () => {
    viewport.removeEventListener("resize", apply);
    viewport.removeEventListener("scroll", apply);
    sheet.style.removeProperty("height");
    sheet.style.removeProperty("transform");
  };
}

/**
 * Where the clock hand sits in the timeline, or null when now is not on it.
 *
 * It used to need the hour after this one as well, so that it could sit between
 * two rows — which meant no hand at all whenever now was the last hour the Log
 * shows, or the first time a Page rendered with a short range. Sai: "sometimes
 * on login, the clock doesnt even show." With only this hour to go on it sits
 * inside that row instead, which is the same answer to within a row's height.
 */
function subscribeToClient() {
  return () => undefined;
}

function onClient() {
  return true;
}

function onServer() {
  return false;
}

export function ChapterSplash({
  children,
  label,
  onDismiss,
}: {
  children: ReactNode;
  label: string;
  /** Put the sheet down from wherever he has got to. */
  onDismiss?: () => void;
}) {
  // The Page behind stops scrolling while this is open.
  //
  // A fixed sheet over a scrollable Page gives two scrolls: the sheet moves,
  // the Page moves under it, and neither feels held. Sai: "Splash screen is
  // having double scroll, and the splash screen did not fixed at the position."
  // With the body locked there is one scrolling surface, which is the frame.
  // Client-only, without setting state inside an effect. On the server the
  // snapshot is false and nothing renders; on the client it is true from the
  // first render, so the sheet does not arrive a beat late.
  const mounted = useSyncExternalStore(subscribeToClient, onClient, onServer);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => holdBodyStill(), []);
  useEffect(() => fitToVisibleWindow(sheetRef.current), [mounted]);

  /**
   * Pull the sheet down to put it down, from any Page.
   *
   * Swiping back off the first Page already left a chapter, which is fine on
   * the cover and useless on Page nine: to leave from there he had to walk all
   * the way back first. Sai: "make all the chapter dismissable to skip to the
   * app. We can always rerun from the quest."
   *
   * Down rather than a key, because a key in the corner sits on the progress
   * the chapter draws there — that was the Later button, and it is why it went.
   * This is the gesture a sheet already means.
   *
   * Only from the top of the frame, so it never fights the scroll: with
   * anything scrolled under the finger, a downward drag is reading, not
   * leaving. And only when the drag is clearly vertical, so it never eats a
   * page turn.
   */
  const pull = useRef<{ x: number; y: number } | null>(null);
  function startPull(event: ReactPointerEvent<HTMLDivElement>) {
    const frame = frameRef.current;
    pull.current =
      onDismiss && frame && frame.scrollTop <= 0
        ? { x: event.clientX, y: event.clientY }
        : null;
  }
  function endPull(event: ReactPointerEvent<HTMLDivElement>) {
    const start = pull.current;
    pull.current = null;
    if (!start || !onDismiss) return;
    const down = event.clientY - start.y;
    const across = Math.abs(event.clientX - start.x);
    if (down > 110 && down > across * 1.6) onDismiss();
  }

  // Rendered onto the body, not into the feed it replaces.
  //
  // Left where it sits in the tree it is inside the route layer's stacking
  // context, and no z-index can lift it over a header that belongs to another
  // one — which is why the App's own header kept showing through a sheet that
  // was meant to be the screen. On the body it has no ancestor to be trapped
  // by, which is also what an aria-modal dialog should be.
  if (!mounted) return null;
  return createPortal(
    // The App's own class travels with it. Every rule in the stylesheet is
    // scoped under .circle-os, so a sheet portalled onto the body would land
    // outside all of them and collapse to nothing. The host is display:
    // contents, so it carries the scope and the tokens without being a box.
    <div className="circle-os os-splash-host">
      <div
        aria-label={label}
        aria-modal="true"
        className="os-splash"
        onPointerCancel={() => { pull.current = null; }}
        onPointerDown={startPull}
        onPointerUp={endPull}
        ref={sheetRef}
        role="dialog"
      >
        <AccountMenu floating />
        <div className="os-splash-frame" ref={frameRef}>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function PublishedChapterDelivery({
  publication,
  className,
  backApp,
  hideIdleHeading = false,
  label,
  onDismissed,
  dismissOnBackSwipe = false,
  onCompletedReturn,
  onCompleted,
  runId,
}: {
  publication: ChapterPublication;
  className: string;
  backApp?: ReactNode;
  hideIdleHeading?: boolean;
  label: string;
  onDismissed?: () => void;
  /** Shown as a sheet: swiping back off the first page stands it down. */
  dismissOnBackSwipe?: boolean;
  onCompletedReturn?: () => void;
  onCompleted?: (state: CircleState, run: ChapterRun) => CircleState;
  runId?: string;
}) {
  const { state, updateState, updateChapterState, dateKey } = useCircleState();
  const chapter = publication.chapter;
  const activeRunId = runId || chapterRunId(chapter);
  const createActiveRun = () => ({
    ...createChapterRun(chapter),
    runId: activeRunId,
  });
  const storedRun = state.chapters.runs[activeRunId];
  const run = publicationIsNewerThanRun(publication, storedRun)
    ? createActiveRun()
    : storedRun || createActiveRun();

  function saveRun(nextRun: ChapterRun) {
    if (nextRun.status === "completed" && run.status !== "completed") {
      onCompletedReturn?.();
    }
    updateChapterState(nextRun, (current) => {
      if (chapter.id === "day-one") {
        return saveDayOneProgress(current, chapter, nextRun, dateKey);
      }
      const previous = current.chapters.runs[nextRun.runId];
      let next = storeChapterRun(current, nextRun, chapter.session);
      if (nextRun.status === "completed" && previous?.status !== "completed") {
        next = onCompleted
          ? onCompleted(next, nextRun)
          : queueProfileUpdate(next, "survey-answer");
      }
      return next;
    });
  }

  function dismiss() {
    onDismissed?.();
    const timestamp = new Date().toISOString();
    updateState((current) =>
      storeChapterRun(
        current,
        {
          ...run,
          deferCount: (run.deferCount || 0) + 1,
          deferredAt: timestamp,
          dismissedAt: timestamp,
          updatedAt: timestamp,
        },
        chapter.session,
      ),
    );
  }

  return (
    <ChapterPlayer
      attentionKey={`publication:${publication.targetApp}:${chapter.id}:${chapter.version}`}
      backApp={backApp}
      className={className}
      definition={chapter}
      hideIdleHeading={hideIdleHeading}
      key={activeRunId}
      label={label}
      onBackAppShown={backApp ? dismiss : undefined}
      onDismiss={dismissOnBackSwipe ? dismiss : undefined}
      onRunChange={saveRun}
      run={run}
    />
  );
}

function freshInlineEditorId(prefix: string) {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

type CheckIn = {
  period: string;
  energy: number | null;
  mood: string | null;
  createdAt: string;
};

const ADMIN_UNLOCK_TRIGGER = "admin";

type Mission = {
  text: string;
  why: string;
  identity: string;
  completed: boolean;
  completedAt: string | null;
  updatedAt: string | null;
};

type ExtraMission = {
  id: string;
  text: string;
  completed: boolean;
  completedAt: string | null;
  createdAt: string;
  kind?: "habit" | "task";
};

function InlineCheckInEditor({
  clearSignal = 0,
  note,
  onCommit,
  onEditingChange,
  placeholder,
  title,
}: {
  /** Increments when the Page's Clear action is pressed. */
  clearSignal?: number;
  note: string;
  onCommit: (title: string, note: string) => void;
  onEditingChange?: (editing: boolean) => void;
  placeholder: string;
  title: string;
}) {
  const titleRef = useRef<HTMLTextAreaElement | null>(null);
  const noteRef = useRef<HTMLTextAreaElement | null>(null);
  const editingRef = useRef(false);
  const lastClearSignal = useRef(clearSignal);
  const clearedAt = useRef(0);
  const [titleDraft, setTitleDraft] = useState(title);
  const [noteDraft, setNoteDraft] = useState(note);

  useLayoutEffect(() => {
    if (editingRef.current) return;
    setTitleDraft(title);
    setNoteDraft(note);
  }, [note, title]);

  // Clear empties both bodies and leaves the caret in the main one, so the next
  // thing that happens is writing. The rotating words stay a placeholder; they
  // are never committed as if the person wrote them.
  //
  // It also stays in editing. On a phone the press blurs the note, and that
  // blur is the tail of the clear rather than a separate edit: left alone it
  // could otherwise race the explicit empty commit.
  useLayoutEffect(() => {
    if (clearSignal === lastClearSignal.current) return;
    lastClearSignal.current = clearSignal;
    clearedAt.current = Date.now();
    editingRef.current = true;
    setTitleDraft("");
    setNoteDraft("");
    onCommit("", "");
    titleRef.current?.focus();
  }, [clearSignal, onCommit]);

  useLayoutEffect(() => {
    for (const editor of [titleRef.current, noteRef.current]) {
      sizeTextAreaToContent(editor);
    }
  }, [noteDraft, titleDraft]);

  function beginEditing() {
    editingRef.current = true;
    onEditingChange?.(true);
  }

  function commit() {
    // The blur that a press on Clear causes belongs to the clear. Writing here
    // would race the blank value it just committed.
    if (Date.now() - clearedAt.current < 600) {
      titleRef.current?.focus();
      return;
    }
    editingRef.current = false;
    onEditingChange?.(false);
    // Nothing written means the caption was the sentence. It is committed as
    // real, editable text rather than staying a hint that disappears the moment
    // anything else is typed.
    const nextTitle = titleDraft.trim() || placeholder.trim();
    const nextNote = noteDraft.trim();
    setTitleDraft(nextTitle);
    setNoteDraft(nextNote);
    onCommit(nextTitle, nextNote);
  }

  return (
    <div className="os-inline-checkin-note">
      <div className="os-info-page-main">
        <textarea
          aria-label="Edit idle title"
          className="os-inline-checkin-title"
          onBlur={commit}
          onChange={(event) => setTitleDraft(event.currentTarget.value)}
          onFocus={beginEditing}
          placeholder={placeholder}
          ref={titleRef}
          rows={1}
          value={titleDraft}
        />
      </div>
      <div className="os-info-page-sub">
        <textarea
          aria-label="Edit idle note"
          className="os-inline-checkin-copy"
          onBlur={commit}
          onChange={(event) => setNoteDraft(event.currentTarget.value)}
          onFocus={beginEditing}
          placeholder=""
          ref={noteRef}
          rows={1}
          value={noteDraft}
        />
      </div>
    </div>
  );
}

export type TimeBlock = {
  id: string;
  start: string;
  end: string;
  activity: string;
  note: string;
  title?: string;
  moments?: string[];
  createdAt: string;
  updatedAt?: string;
  imprintLog?: LogImprintTiming;
};

type CircleDay = {
  date: string;
  title?: string;
  checkIns: CheckIn[];
  mission: Mission;
  missions?: ExtraMission[];
  timeBlocks: TimeBlock[];
  logCorrections?: Record<string, LogCorrection>;
  logRange?: {
    startHour: number;
    endHour: number;
  } | null;
};

function latestPublishedChapters(publications: ChapterPublication[]) {
  return Object.values(
    publications.reduce<Record<string, ChapterPublication>>(
      (latest, publication) => {
        const previous = latest[publication.chapter.id];
        if (
          !previous ||
          previous.publishedAt < publication.publishedAt ||
          (previous.publishedAt === publication.publishedAt &&
            previous.chapter.version < publication.chapter.version)
        ) {
          latest[publication.chapter.id] = publication;
        }
        return latest;
      },
      {},
    ),
  ).map((publication) => publication.chapter);
}

export type CircleState = {
  routinePlans?: import('./timetable-model').RoutinePlan[];
  version: number;
  ai: {
    baseUrl: string;
    token: string;
    profileId: string;
    status: string;
    lastError: string;
    lastRunAt: string | null;
    lastSyncedAt: string | null;
    lastSyncSlot: string;
  };
  profile: {
    identityFocus: string;
    name: string;
    age: number | null;
    vision: {
      description: string;
      preview: string;
      understanding: string;
      gap: string;
      completedAt: string | null;
    };
    profileCase: {
      status: string;
      updatedAt: string | null;
      sessions: Record<
        string,
        {
          text: string;
          confidence: number;
          userEdited: boolean;
          updatedAt: string | null;
        }
      >;
      survey: {
        answers: Array<{
          questionId: string;
          question: string;
          answer: string;
          target: string;
          kind?: string;
          source?: "athena" | "curiosity" | "local" | "local-personalized";
          answeredAt: string;
        }>;
        nextQuestion: {
          id: string;
          text: string;
          target: string;
        } | null;
      };
      deepThoughtPrompt: {
        id: string;
        text: string;
        target: string;
        dateKey: string;
        source: "athena" | "curiosity" | "local" | "local-personalized";
        preparedAt: string;
      } | null;
    };
  };
  days: Record<string, CircleDay>;
  chapters: {
    runs: Record<string, ChapterRun>;
    sessions: Record<
      string,
      {
        activeRunId: string;
        lastSeenChapterVersion: number;
        updatedAt: string;
      }
    >;
  };
  appSessions: Record<
    string,
    {
      version: string;
      index: number;
      updatedAt: string;
    }
  >;
  templateAdoptions: Record<string, TemplateSourceSnapshot>;
  weeks: Record<string, WeekRecord>;
  habits: {
    identity: {
      text: string;
      updatedAt: string | null;
    };
    definitions: Record<
      string,
      {
        id: string;
        text: string;
        action: string;
        cue: string;
        identity: string;
        status: "active" | "archived" | "draft";
        createdAt: string;
        updatedAt: string;
        setupRunId?: string;
        schedule?: RoutineSchedule;
        templateAdoptionId?: string;
        sharedHabitRevision?: number;
        sharedHabitDraft?: boolean;
      }
    >;
    completions: Record<
      string,
      RoutineCompletion & {
        habitId: string;
        completedAt: string | null;
        updatedAt: string;
        sharedHabitRevision?: number;
        snapshot?: {
          text: string;
          action: string;
          cue: string;
          identity: string;
        };
      }
    >;
  };
  tasks: {
    completions?: Record<string, { id: string; taskId: string; dateKey: string; completed: boolean; updatedAt: string; completedAt: string | null; text: string; imprint?: TaskImprintRecord; sharedTaskRevision?: number }>;
    items: Record<
      string,
      {
        id: string;
        text: string;
        status: "open" | "completed" | "archived";
        schedule?: RoutineSchedule;
        templateAdoptionId?: string;
        cue?: string;
        identity?: string;
        createdAt: string;
        updatedAt: string;
        completedAt: string | null;
        imprint?: TaskImprintRecord;
        completionSnapshot?: { dateKey: string; text: string } | null;
        sharedTaskRevision?: number;
        sharedTaskDraft?: boolean;
      }
    >;
  };
  // What a day is for, and the smallest step toward it. A step holds the id of
  // the Routine task that *is* that step rather than a copy of its words.
  goals: {
    items: Record<
      string,
      {
        id: string;
        dateKey: string;
        scope?: "day" | "week";
        removedAt?: string | null;
        text: string;
        status: "open" | "done";
        completedAt: string | null;
        createdAt: string;
        updatedAt: string;
      }
    >;
    steps: Record<
      string,
      { id: string; goalId: string; taskId: string; createdAt: string }
    >;
  };
  declarations: {
    records: Record<
      string,
      {
        id: string;
        kind:
          | "character"
          | "sixMonth"
          | "vision"
          | "missionStatement"
          | "typicalTuesday"
          | "dreamline";
        content: Record<string, string>;
        declaredAt: string;
        supersedesId: string | null;
        targetAt?: string | null;
      }
    >;
  };
  dreamlines: {
    records: Record<
      string,
      {
        id: string;
        status: "active" | "concluded";
        months: number;
        monthlyExpensesCents: number;
        items: Record<
          string,
          {
            id: string;
            category: "having" | "being" | "doing";
            text: string;
            convertedDoing: string;
            costCents: number;
            cadence: "monthly" | "one-time";
            starred: boolean;
            steps: { now: string; tomorrow: string; dayAfter: string };
            createdAt: string;
            updatedAt: string;
          }
        >;
        createdAt: string;
        startedAt: string;
        targetAt: string | null;
        concludedAt: string | null;
        updatedAt: string;
      }
    >;
  };
  protocol: {
    runs: Record<string, Record<string, unknown>>;
    termVersions: Record<string, Record<string, unknown>>;
    completions: Record<string, Record<string, unknown>>;
    seals: Record<string, ProtocolImprintSeal & Record<string, unknown>>;
    corrections: Record<string, Record<string, unknown>>;
  };
  evidence: {
    localRevision: number;
    acknowledgedRevision: number;
    lastChangedAt: string | null;
    lastAcknowledgedAt: string | null;
  };
  athenaMemory: {
    version: number;
    updatedAt: string;
    lastPreparedAt: string;
    lastEvidenceAt?: string | null;
    preparedEvidenceRevision?: number;
    ledger: Array<{
      id: string;
      kind: string;
      label: string;
      state: string;
      confidence: number;
      stability: string;
      sourceRefs: Array<{
        sourceId: string;
        sourceType: string;
        capturedAt: string;
        excerpt?: string;
      }>;
      firstSeenAt: string;
      lastSeenAt: string;
      status: "active" | "suppressed";
    }>;
    tastes: Array<Record<string, unknown>>;
    rhythms: Array<Record<string, unknown>>;
    portrait: Array<Record<string, unknown>>;
    curiosity: Array<Record<string, unknown>>;
    corrections: Array<Record<string, unknown>>;
    lowSignalEvidence: Array<Record<string, unknown>>;
  };
  /** Ids of lines read lately, newest first. */
  seenLines: string[];
  lineFeedback: Record<string, { reaction: string; at: string }>;
  outbox: Array<{
    id: string;
    reason: string;
    message?: string;
    createdAt: string;
    triedAt?: string;
    revision?: number;
  }>;
};

type CircleStateContextValue = {
  timetableEnabled: boolean;
  saveRoutinePlan: (plan: RoutinePlan, creation?: TimetableRecord['creation'], expected?: RoutinePlan) => Promise<void>;
  setOccurrenceCompletion: (target: OccurrenceTarget, completed: boolean, origin?: 'routine' | 'week') => Promise<void>;
  timetableError: string;
  timetableCopies: TimetableLedger;
  resolveTimetableCopy: (key: string, expected: TimetableLedger[string], chosen: TimetableRecord | null) => Promise<void>;
  state: CircleState;
  today: CircleDay;
  ready: boolean;
  dateKey: string;
  connectAi: (baseUrl: string, token: string) => Promise<void>;
  recoverProfile: (profileId: string) => Promise<void>;
  updateProfile: (
    transform: (profile: CircleState["profile"]) => CircleState["profile"],
    reason?: string,
  ) => void;
  updateState: (transform: (state: CircleState) => CircleState) => void;
  saveRoutineItem: (item: RoutineCreation) => Promise<void>;
  rescheduleTask: (id: string, day: string) => Promise<void>;
  editPlannedTask: (id: string, text: string, day?: string, expected?: { text: string; day: string }) => Promise<void>;
  editTodayItem: (kind: 'habit' | 'task', id: string, text: string, cue: string, baseText: string, baseCue: string) => Promise<void>;
  toggleRoutineHabit: (id: string, completed?: boolean) => void;
  changeTaskCompletion: (id: string, completed: boolean, origin?: TaskOrigin) => void;
  sharedTaskPilot: boolean;
  protocolHistorySync: ReturnType<typeof protocolHistoryImportStatus> | null;
  importProtocolHistory: (ids: string[]) => Promise<boolean>;
  saveSharedTaskChange: (id: string, transform: (state: CircleState) => CircleState) => void;
  saveWeekGoalCompletion: (id: string, done: boolean) => void;
  saveSharedHabitChange: (id: string, transform: (state: CircleState) => CircleState) => void;
  stageWeekReview: (week: string, answers: Omit<WeekRecord, "weekKey" | "reviewedAt">, at: string | undefined,
    outcome: (current: CircleState) => Parameters<typeof queueWeekReviewOutcome>[2]) => ReturnType<typeof queueWeekReviewOutcome>;
  saveProtocolChange: (runId: string, transform: (state: CircleState) => CircleState, starting?: boolean) => Promise<boolean>;
  sealProtocolForDay: (runId: string, day: string) => Promise<boolean>;
  updateChapterState: (run: ChapterRun, transform: (state: CircleState) => CircleState) => void;
  saveChapterState: (run: ChapterRun, transform: (state: CircleState) => CircleState) => Promise<void>;
  saveLogChange: (date: string, transform: (day: CircleDay) => CircleDay) => Promise<void>;
  saveHomeGoal: (id: string, text: string) => Promise<void>;
  saveHomeLog: (id: string, text: string, date: string, hour: number, blockId?: string, selectedHour?: boolean) => Promise<void>;
  logConflicts: LogConflict[];
  savedLogCopies: LogCopyPair[];
  resolveLogCopy: (conflict: LogConflict, useDevice: boolean) => Promise<void>;
  trackLogImprint: boolean;
  localImprint: { days: ImprintDay[]; takePulses: (sources: Set<string>) => WritingImprintPulse[] };
  updateDay: (
    key: string,
    transform: (day: CircleDay) => CircleDay,
    reason?: string,
  ) => void;
  updateToday: (
    transform: (day: CircleDay) => CircleDay,
    reason?: string,
  ) => void;
};

const CircleStateContext = createContext<CircleStateContextValue | null>(null);
function hourLabel(hour: number) {
  const normalized = ((hour % 24) + 24) % 24;
  return `${String(normalized).padStart(2, "0")}:00`;
}

function freshTimeRange() {
  const now = new Date();
  const startHour = Math.min(22, now.getHours());
  return {
    start: `${String(startHour).padStart(2, "0")}:00`,
    end: `${String(startHour + 1).padStart(2, "0")}:00`,
  };
}

function serverSignature(state: CircleState) {
  const payload = buildServerPayload(state);
  return JSON.stringify({
    profile: payload.profile,
    days: payload.days,
    chapters: payload.chapters,
    habits: payload.habits,
    tasks: payload.tasks,
    declarations: payload.declarations,
    dreamlines: payload.dreamlines,
    evidence: payload.evidence,
    outbox: payload.outbox,
  });
}

function currentSyncSlot(now = new Date()) {
  return `${getDateKey(now)}-night`;
}

function isAthenaSyncTime(now = new Date()) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  return minutes >= 20 * 60 || minutes < 6 * 60 + 15;
}

function applySyncResult(
  current: CircleState,
  result: {
    state: CircleState;
    profileId: string;
    accessKey: string;
    acknowledgedEvidenceRevision?: number;
    acknowledgedOutboxIds?: string[];
  },
) {
  const merged = ensureDay(
    mergeServerState(current, result.state),
    getDateKey(),
  );
  const acknowledgedIds = new Set(result.acknowledgedOutboxIds || []);
  const acknowledgedRevision = Math.max(
    Number(merged.evidence.acknowledgedRevision || 0),
    Number(result.acknowledgedEvidenceRevision || 0),
  );
  const next = {
    ...merged,
    evidence: {
      ...merged.evidence,
      acknowledgedRevision,
      lastAcknowledgedAt: new Date().toISOString(),
    },
    outbox: merged.outbox.filter((item: CircleState["outbox"][number]) => {
      const hasRevision = Number.isFinite(Number(item.revision));
      const revision = hasRevision ? Number(item.revision) : 0;
      if (
        acknowledgedIds.has(item.id) &&
        (!hasRevision || revision <= acknowledgedRevision)
      ) {
        return false;
      }
      return !hasRevision || revision > acknowledgedRevision;
    }),
  };
  return {
    ...next,
    ai: {
      ...next.ai,
      baseUrl: current.ai.baseUrl,
      profileId: result.profileId,
      token: result.accessKey,
      status: "ready",
      lastError: "",
      lastSyncedAt: new Date().toISOString(),
      lastSyncSlot: isAthenaSyncTime()
        ? currentSyncSlot()
        : current.ai.lastSyncSlot,
    },
  };
}

export function CircleStateProvider({ children }: { children: ReactNode }) {
  const scope = useSyncExternalStore(subscribeAccountScope, getAccountScope, getServerAccountScope);
  // Remount the whole app subtree, including forms and route transitions.
  // Signed-out sessions never mount an evidence reader or legacy provider.
  if (scope.kind === "signed-out") return null;
  return <ScopedCircleStateProvider key={scope.epoch} scope={scope}>{children}</ScopedCircleStateProvider>;
}

function ScopedCircleStateProvider({ children, scope }: { children: ReactNode; scope: AccountScope }) {
  const chapterSyncRequest = useCatalogRequest();
  const [logConflicts, setLogConflicts] = useState<LogConflict[]>([]);
  const [savedLogCopies, setSavedLogCopies] = useState<LogCopyPair[]>([]);
  const dateKey = getDateKey();
  const [state, setState] = useState<CircleState>(() =>
    ensureDay(createEmptyState(), dateKey),
  );
  const [ready, setReady] = useState(false);
  const [syncTick, setSyncTick] = useState(0);
  const stateRef = useRef(state);
  const sharedTaskSaves = useRef(Promise.resolve());
  const sharedTaskPilot = scope.kind === "account" && typeof window !== "undefined" && isSharedTaskSyncPilot(window.location.hostname);
  const timetableReview = sharedTaskPilot && process.env.NEXT_PUBLIC_CIRCLE_TIMETABLE_REVIEW === 'enabled' && ['localhost','127.0.0.1'].includes(window.location.hostname);
  const [routinePlans,setRoutinePlans] = useState<RoutinePlan[]>([]);
  const [timetableError,setTimetableError] = useState('');
  const [timetableCopies,setTimetableCopies] = useState<TimetableLedger>({});
  const historyImportPilot = sharedTaskPilot && isProtocolHistoryImportPilot(window.location.hostname);
  const [historySyncStatus, setHistorySyncStatus] = useState(() => protocolHistoryImportStatus({}));
  const chapterSaves = useRef(new Map<string, { run: ChapterRun; settle: (saved: boolean) => void }>());
  const homeSaves = useRef(new Map<string, {
    included: (state: CircleState) => boolean;
    undo: (state: CircleState) => CircleState;
    settle: (saved: boolean) => void;
  }>());
  const routineSaves = useRef(new Map<string, {
    kind: RoutineCreation["kind"];
    earlierHabit?: CircleState["habits"]["definitions"][string];
    settle: (saved: boolean) => void;
  }>());
  const syncing = useRef(false);
  const syncPending = useRef(false);
  const lastServerSignature = useRef("");
  const reviewImprint = canReviewWritingImprint(scope);
  const [savedActivity, setSavedActivity] = useState<{
    habits: CircleState["habits"]["completions"];
    tasks: CircleState["tasks"];
    seals: CircleState["protocol"]["seals"];
    days: CircleState["days"];
    chapters: CircleState["chapters"]["runs"];
  } | null>(null);
  const activityActions = useRef(new Map<string, { operation: string; group: ImprintDay["group"];
    read: (state: CircleState) => { operation: string | undefined; completed: boolean } | undefined }>());
  const activityPulses = useRef(new Map<string, { group: ImprintDay["group"]; serial: number }>());
  const activityPulseSerial = useRef(0);
  const observedLogs = useRef<Map<string, boolean> | null>(null);
  const [logClock, setLogClock] = useState(() => ({ now: Date.now() }));
  const savedLogDays = savedActivity?.days;
  const logs = useMemo(() => savedLogDays ? logImprintSources(savedLogDays) : [], [savedLogDays]);
  const savedHabits = savedActivity?.habits;
  const savedTasks = savedActivity?.tasks;
  const savedSeals = savedActivity?.seals;
  const savedChapters = savedActivity?.chapters;
  const localDays = useMemo(() => savedHabits
    ? projectLocalImprint(savedHabits, savedTasks, savedSeals, logs, logClock.now, savedChapters) : [],
    [savedHabits, savedTasks, savedSeals, logs, logClock, savedChapters]);
  const takeLocalPulses = useCallback((activeSources: Set<string>): WritingImprintPulse[] => {
    if (!isAccountScopeCurrent(scope)) return [];
    const events = new Map<string, WritingImprintPulse>();
    for (const [source, pulse] of activityPulses.current) {
      activityPulses.current.delete(source);
      if (!activeSources.has(source)) continue;
      const event = events.get(pulse.group);
      events.set(pulse.group, { group: pulse.group, serial: Math.max(event?.serial ?? 0, pulse.serial),
        sources: [...(event?.sources ?? []), source] });
    }
    return [...events.values()];
  }, [scope]);

  useEffect(() => {
    if (!savedLogDays) return;
    let timer: number | undefined;
    const observe = (quiet: boolean) => {
      window.clearTimeout(timer);
      if (!isAccountScopeCurrent(scope)) return;
      const previous = observedLogs.current;
      const next = new Map<string, boolean>();
      const now = Date.now();
      let nearest = Infinity;
      for (const log of logs) {
        if (!log.active) continue;
        const elapsed = log.eligibleAt <= now;
        const alreadyObserved = previous?.get(log.source) === true;
        next.set(log.source, elapsed || alreadyObserved);
        if (!elapsed) nearest = Math.min(nearest, log.eligibleAt);
        if (elapsed && !alreadyObserved && previous && !quiet && document.visibilityState === "visible") {
          // Catch up quietly if a suspended timer missed the end of a known block.
          const observedAtEnd = !previous.has(log.source) || now - log.eligibleAt < 10_000;
          if (observedAtEnd) activityPulses.current.set(log.source, {
            group: "log-week", serial: ++activityPulseSerial.current,
          });
        }
      }
      observedLogs.current = next;
      setLogClock({ now });
      if (Number.isFinite(nearest)) {
        timer = window.setTimeout(() => observe(false), Math.min(2_147_483_647, nearest - now));
      }
    };
    const resume = () => observe(true);
    observe(false);
    document.addEventListener("visibilitychange", resume);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [logs, savedLogDays, scope]);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    if (!ready || scope.kind !== "account" || !isChapterSyncPilot(window.location.hostname)) return;
    let active = true;
    const refresh = async () => {
      const ledger = await readChapterSync(scope);
      if (!active || !isAccountScopeCurrent(scope)) return;
      setState(current => {
        const updated = Object.fromEntries(Object.entries(ledger)
          .filter(([id, entry]) => JSON.stringify(current.chapters.runs[id]) !== JSON.stringify(entry.run))
          .map(([id, entry]) => [id, entry.run]));
        if (!Object.keys(updated).length) return current;
        return { ...current, chapters: { ...current.chapters, runs: { ...current.chapters.runs, ...updated } } };
      });
    };
    const sync = () => {
      if (!navigator.onLine || !isAccountScopeCurrent(scope)) return;
      void syncPublishedChapters(scope, chapterSyncRequest, stateRef.current.chapters.runs).catch(() => {});
    };
    // Read the durable projection after commits. Network retries use their own timer.
    const unsubscribe = watchChapterSync(scope, localFinish => {
      if (reviewImprint && localFinish?.completedAt && localFinish.imprintFinish) {
        const id = localFinish.runId;
        activityActions.current.set(chapterImprintSource(id), {
          operation: localFinish.completedAt, group: "starting",
          read: saved => {
            const run = saved.chapters.runs[id];
            return run?.imprintFinish && { operation: run.completedAt ?? undefined, completed: run.status === "completed" };
          },
        });
      }
      void refresh().catch(() => {});
    });
    window.addEventListener("online", sync);
    window.addEventListener("focus", sync);
    const timer = window.setInterval(sync, 4000);
    sync();
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("online", sync);
      window.removeEventListener("focus", sync);
      window.clearInterval(timer);
    };
  }, [ready, scope, chapterSyncRequest, reviewImprint]);

  useEffect(() => {
    if (!ready || scope.kind !== "account" || !isLogSyncPilot(window.location.hostname)) return;
    let active = true;
    const refresh = async () => {
      const ledger = await readLogSync(scope);
      if (!active || !isAccountScopeCurrent(scope)) return;
      setState(current => projectLogSync(current, ledger));
      setLogConflicts(logSyncConflicts(ledger));
      setSavedLogCopies(logSavedCopies(ledger));
    };
    const sync = () => {
      if (navigator.onLine && isAccountScopeCurrent(scope)) void syncLog(scope, chapterSyncRequest).catch(() => {});
    };
    const unsubscribe = watchLogSync(scope, () => { void refresh().catch(() => {}); });
    window.addEventListener("online", sync);
    window.addEventListener("focus", sync);
    const timer = window.setInterval(sync, 4000);
    void refresh().catch(() => {});
    sync();
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("online", sync);
      window.removeEventListener("focus", sync);
      window.clearInterval(timer);
    };
  }, [ready, scope, chapterSyncRequest]);

  useEffect(() => {
    if (!ready || !sharedTaskPilot) return;
    let active = true;
    const refresh = async () => {
      if(timetableReview) {
        const plans=await readTimetableSync(scope);
        if(active && isAccountScopeCurrent(scope)) { setRoutinePlans(timetablePlans(plans)); setTimetableCopies(plans); }
        if(active && isAccountScopeCurrent(scope)) {
          const sources:Parameters<typeof projectSharedTasks>[1]={};
          for(const entry of Object.values(plans))for(const pending of entry.pending || []) {
            const record=pending.record.creation?.record as {task?:{id:string};habit?:{id:string}} | undefined;
            if(record?.task && !stateRef.current.tasks.items[record.task.id]) sources[record.task.id]={head:{record:record as never,revision:0}};
            if(record?.habit && !stateRef.current.habits.definitions[record.habit.id]) sources[`routine-habit:${record.habit.id}`]={head:{record:record as never,revision:0}};
          }
          if(Object.keys(sources).length) {stateRef.current=projectSharedTasks(stateRef.current,sources);setState(stateRef.current);}
        }
      }
      const { weeks, protocol } = stateRef.current;
      const ledger = await (historyImportPilot || Object.keys(weeks).length
        ? readSharedTasksWithWeekCopies(scope, weeks, historyImportPilot ? protocol : undefined) : readSharedTaskSync(scope));
      if (active && isAccountScopeCurrent(scope)) {
        if (historyImportPilot) setHistorySyncStatus(protocolHistoryImportStatus(ledger));
        setState(current => projectSharedTasks(current, ledger));
      }
    };
    const sync = () => {
      if (!navigator.onLine || !isAccountScopeCurrent(scope)) return;
      void (timetableReview ? syncTimetablePlans(scope,chapterSyncRequest).then(()=>syncSharedTasks(scope,chapterSyncRequest,historyImportPilot)) : syncSharedTasks(scope, chapterSyncRequest, historyImportPilot)).then(refresh, refresh).catch(() => {});
    };
    const unsubscribe = watchSharedTaskSync(scope, () => { void refresh().catch(() => {}); });
    window.addEventListener("online", sync);
    window.addEventListener("focus", sync);
    const timer = window.setInterval(sync, 4000);
    void refresh().catch(() => {});
    sync();
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("online", sync);
      window.removeEventListener("focus", sync);
      window.clearInterval(timer);
    };
  }, [ready, sharedTaskPilot, scope, chapterSyncRequest, historyImportPilot, timetableReview]);

  useEffect(() => {
    let active = true;
    void loadCircleState(scope).then(async (stored) => {
      let next = ensureDay(normalizeState(stored), getDateKey());
      if (scope.kind === "legacy" && next.ai.baseUrl) {
        try {
          const remote = await readCircleState(next, scope);
          if (remote?.state) {
            next = ensureDay(mergeServerState(next, remote.state), getDateKey());
            lastServerSignature.current = serverSignature(
              normalizeState(remote.state),
            );
          }
          await writeSyncedChapterPublications(
            scope,
            remote?.chapterPublications || [],
          );
        } catch {
          if (!isAccountScopeCurrent(scope)) return;
          next = {
            ...next,
            ai: {
              ...next.ai,
              status: "offline",
              lastError: "Your computer is offline.",
            },
          };
        }
      }
      if (!active || !isAccountScopeCurrent(scope)) return;
      stateRef.current = next;
      if (reviewImprint) setSavedActivity({ habits: next.habits.completions, tasks: next.tasks,
        seals: next.protocol.seals, days: next.days, chapters: next.chapters.runs });
      setState(next);
      setReady(true);
    }).catch(() => {
      // A closed scope must never become ready or fall back to legacy data.
      if (active && isAccountScopeCurrent(scope)) console.error("Circle local state could not be opened.");
    });
    return () => {
      active = false;
    };
  }, [scope, reviewImprint]);

  useEffect(() => {
    if (!ready) return;
    if (!isAccountScopeCurrent(scope)) return;
    const routineWrites = [...routineSaves.current].flatMap(([id, entry]) => {
      const record = entry.kind === "habit" ? state.habits.definitions[id] : state.tasks.items[id];
      return record?.text.trim() ? [{ id, entry, record }] : [];
    });
    const homeWrites = [...homeSaves.current].filter(([, entry]) => entry.included(state));
    const finishActivity = (saved: boolean) => {
      for (const [id, entry] of homeWrites) {
        if (homeSaves.current.get(id) !== entry) continue;
        homeSaves.current.delete(id);
        if (!saved && isAccountScopeCurrent(scope)) setState(entry.undo);
        entry.settle(saved && isAccountScopeCurrent(scope));
      }
      for (const { id, entry, record } of routineWrites) {
        if (routineSaves.current.get(id) !== entry) continue;
        routineSaves.current.delete(id);
        if (!saved && isAccountScopeCurrent(scope)) {
          setState(current => {
            if (entry.kind === "habit") {
              if (current.habits.definitions[id] !== record) return current;
              const definitions = { ...current.habits.definitions };
              if (entry.earlierHabit) definitions[id] = entry.earlierHabit;
              else delete definitions[id];
              return { ...current, habits: { ...current.habits, definitions } };
            }
            if (current.tasks.items[id] !== record) return current;
            const items = { ...current.tasks.items };
            delete items[id];
            return { ...current, tasks: { ...current.tasks, items } };
          });
        }
        entry.settle(saved && isAccountScopeCurrent(scope));
      }
      for (const [id, { run, settle }] of chapterSaves.current) {
        if (state.chapters.runs[id] !== run) continue;
        chapterSaves.current.delete(id);
        settle(saved);
      }
      if (!reviewImprint || !isAccountScopeCurrent(scope)) return;
      for (const [source, action] of activityActions.current) {
        const completion = action.read(state);
        if (completion?.operation !== action.operation) continue;
        activityActions.current.delete(source);
        if (!saved) continue;
        activityPulses.current.delete(source);
        if (completion.completed && document.visibilityState === "visible") {
          activityPulses.current.set(source, { group: action.group, serial: ++activityPulseSerial.current });
        }
      }
      if (saved) {
        const { habits: { completions }, tasks, protocol: { seals }, days, chapters: { runs } } = state;
        setSavedActivity(previous => previous?.habits === completions && previous.tasks === tasks &&
          previous.seals === seals && previous.days === days && previous.chapters === runs
          ? previous : { habits: completions, tasks, seals, days, chapters: runs });
      }
    };
    void saveCircleState(scope, state, reviewImprint || routineWrites.length > 0 || homeWrites.length > 0).then(() => finishActivity(true)).catch(() => {
      finishActivity(false);
      if (isAccountScopeCurrent(scope)) console.error("Circle local state could not be saved.");
    });
  }, [ready, state, scope, reviewImprint]);

  useEffect(() => {
    if (!ready || scope.kind !== "legacy" || !state.ai.baseUrl) return;
    if (!state.profile.name || !state.profile.age) return;
    const urgent = state.outbox.length > 0;
    const needsFirstProfile = !state.ai.profileId || !state.ai.token;
    if (!needsFirstProfile && !urgent) return;
    const signature = serverSignature(state);
    if (signature === lastServerSignature.current) return;
    if (syncing.current) {
      syncPending.current = true;
      return;
    }

    const timer = window.setTimeout(() => {
      syncing.current = true;
      const sentState = stateRef.current;
      const sentSignature = serverSignature(sentState);
      void syncCircleState(sentState, scope)
        .then(async (result) => {
          await writeSyncedChapterPublications(scope, result.chapterPublications);
          if (!isAccountScopeCurrent(scope)) return;
          setState((current) => {
            if (!isAccountScopeCurrent(scope)) return current;
            if (serverSignature(current) !== sentSignature) {
              syncPending.current = true;
            }
            const next = applySyncResult(current, result);
            lastServerSignature.current = serverSignature(next);
            stateRef.current = next;
            return next;
          });
        })
        .catch((error) => {
          if (!isAccountScopeCurrent(scope)) return;
          setState((current) => ({
            ...current,
            ai: {
              ...current.ai,
              status: "offline",
              lastError:
                error instanceof Error
                  ? error.message
                  : "Your computer is offline.",
            },
          }));
        })
        .finally(() => {
          if (!isAccountScopeCurrent(scope)) return;
          syncing.current = false;
          if (syncPending.current) {
            syncPending.current = false;
            setSyncTick((value) => value + 1);
          }
        });
    }, urgent || needsFirstProfile ? 350 : 15_000);
    return () => window.clearTimeout(timer);
  }, [ready, state, syncTick, scope]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => {
      setSyncTick((value) => value + 1);
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const retry = () => setSyncTick((value) => value + 1);
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [ready]);

  useEffect(() => {
    if (!ready || scope.kind !== "legacy" || !state.ai.baseUrl) return;
    const timer = window.setInterval(() => {
      const current = stateRef.current;
      if (
        syncing.current ||
        serverSignature(current) !== lastServerSignature.current
      ) {
        return;
      }
      syncing.current = true;
      void readCircleState(current, scope)
        .then(async (remote) => {
          if (!remote?.state) return;
          await writeSyncedChapterPublications(scope, remote.chapterPublications);
          if (!isAccountScopeCurrent(scope)) return;
          setState((latest) => {
            if (!isAccountScopeCurrent(scope)) return latest;
            if (serverSignature(latest) !== lastServerSignature.current) {
              syncPending.current = true;
              return latest;
            }
            const next = ensureDay(
              mergeServerState(latest, remote.state),
              getDateKey(),
            );
            lastServerSignature.current = serverSignature(
              normalizeState(remote.state),
            );
            stateRef.current = next;
            return next;
          });
        })
        .catch(() => {
          if (!isAccountScopeCurrent(scope)) return;
          setState((latest) => ({
            ...latest,
            ai: {
              ...latest.ai,
              status: "offline",
              lastError: "Your computer is offline.",
            },
          }));
        })
        .finally(() => {
          if (!isAccountScopeCurrent(scope)) return;
          syncing.current = false;
          if (syncPending.current) {
            syncPending.current = false;
            setSyncTick((value) => value + 1);
          }
        });
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [ready, state.ai.baseUrl, scope]);

  const today = state.days[dateKey] ?? ensureDay(state, dateKey).days[dateKey];

  function updateToday(
    transform: (day: CircleDay) => CircleDay,
    reason?: string,
  ) {
    if (!isAccountScopeCurrent(scope)) return;
    setState((current) => {
      if (!isAccountScopeCurrent(scope)) return current;
      const currentWithDay = ensureDay(current, dateKey);
      const next = {
        ...currentWithDay,
        days: {
          ...currentWithDay.days,
          [dateKey]: transform(currentWithDay.days[dateKey]),
        },
      };
      return reason ? queueProfileUpdate(next, reason) : next;
    });
  }

  /**
   * The same as `updateToday`, for any day. Naming Thursday from the Week App
   * writes Thursday's own title, which is the field the Log shows, so a day is
   * named once and read everywhere.
   */
  function updateDay(
    key: string,
    transform: (day: CircleDay) => CircleDay,
    reason?: string,
  ) {
    if (!isAccountScopeCurrent(scope)) return;
    setState((current) => {
      if (!isAccountScopeCurrent(scope)) return current;
      const currentWithDay = ensureDay(current, key);
      const next = {
        ...currentWithDay,
        days: {
          ...currentWithDay.days,
          [key]: transform(currentWithDay.days[key]),
        },
      };
      return reason ? queueProfileUpdate(next, reason) : next;
    });
  }

  async function saveLogChange(key: string, transform: (day: CircleDay) => CircleDay) {
    assertAccountScope(scope);
    const pilot = scope.kind === "account" && isLogSyncPilot(window.location.hostname);
    const ledger = pilot ? await readLogSync(scope) : undefined;
    const current = ledger ? projectLogSync(stateRef.current, ledger) : stateRef.current;
    const before = ensureDay(current, key).days[key];
    const after = transform(before);
    if (after === before || (pilot && await saveLogDay(scope, before, after))) return;
    updateDay(key, day => ({ ...day, timeBlocks: after.timeBlocks, logCorrections: after.logCorrections }), "day-log");
  }

  function saveHomeChange<T>(id: string, select: (state: CircleState) => T,
    change: (state: CircleState) => CircleState, undo: (state: CircleState, before: T) => CircleState,
    same: (left: T, right: T) => boolean = Object.is) {
    assertAccountScope(scope);
    return new Promise<void>((resolve, reject) => {
      const settle = (saved: boolean) => saved ? resolve() : reject(new Error("Couldn’t save on this phone."));
      updateState(current => {
        try {
          const next = change(current);
          const written = select(next);
          homeSaves.current.set(id, {
            included: state => same(select(state), written),
            undo: state => same(select(state), written) ? undo(state, select(current)) : state,
            settle,
          });
          return next;
        } catch (error) {
          reject(error);
          return current;
        }
      });
    });
  }

  function saveHomeGoal(id: string, text: string) {
    assertAccountScope(scope);
    const now = new Date();
    const dayHour = now.getHours() < CIRCLE_DAY_START_HOUR ? now.getHours() + 24 : now.getHours();
    const week = planningWeekStartKey(getDateKey(now), dayHour);
    const at = now.toISOString();
    const previous = stateRef.current.goals.items[id];
    const included = (state: CircleState) => {
      const goal = state.goals.items[id];
      return goal?.scope === "week" && goal.text === text && goal.updatedAt === at && !goal.removedAt;
    };
    return new Promise<void>((resolve, reject) => {
      // React may replay the updater. Register once and match the committed
      // goal by its saved fields, which are stable across those replays.
      homeSaves.current.set(id, {
        included,
        undo: state => {
          if (!included(state)) return state;
          const items = { ...state.goals.items };
          if (previous) items[id] = previous;
          else delete items[id];
          return { ...state, goals: { ...state.goals, items } };
        },
        settle: saved => saved ? resolve() : reject(new Error("Couldn’t save on this phone.")),
      });
      updateState(current => {
        const added = addWeekGoal(current, week, id, at);
        return updateGoal(added.state, added.id, text, at);
      });
    });
  }

  async function saveHomeLog(id: string, text: string, date: string, hour: number, blockId?: string, selectedHour = false) {
    assertAccountScope(scope);
    const now = new Date();
    if (!Number.isInteger(hour) || hour < 0 || hour > 23 || date > getDateKey(now) || (!selectedHour && (getDateKey(now) !== date || now.getHours() !== hour))) throw new Error("The hour changed. Check the time and try again.");
    const start = hourLabel(hour);
    const end = hourLabel(hour + 1);
    const dayHour = hour < CIRCLE_DAY_START_HOUR ? hour + 24 : hour;
    const at = now.toISOString();
    const edit = (day: CircleDay) => {
      const block = day.timeBlocks.find(item => item.start === start);
      if (block?.id !== blockId) throw new Error("The hour changed. Check the time and try again.");
      if (text.length > (block ? 100 : 60)) throw new Error(block ? "Use 100 characters or fewer for a moment." : "Use 60 characters or fewer for an activity.");
      if (block) return upsertTimeBlock(day, {
        ...block, note: "", moments: [...(block.moments?.length ? block.moments : block.note ? [block.note] : []), text], updatedAt: at,
      });
      return upsertTimeBlock(day, {
        id, start, end, activity: text, title: text, note: "", createdAt: at, updatedAt: at,
        ...(reviewImprint ? { imprintLog: captureLogImprint(date, start, end) } : {}),
      });
    };
    if (scope.kind === "account" && isLogSyncPilot(window.location.hostname)) {
      const current = projectLogSync(stateRef.current, await readLogSync(scope));
      const before = ensureDay(current, date).days[date];
      if (await saveLogDay(scope, before, edit(before))) return;
    }
    return saveHomeChange(id, state => state.days[date], state => {
      const current = ensureDay(state, date);
      const day = edit(current.days[date]);
      const extended = setDayLogRange(day, CIRCLE_DAY_START_HOUR, Math.max(dayHour, day.logRange?.endHour ?? CIRCLE_DAY_START_HOUR));
      return { ...current, days: { ...current.days, [date]: extended } };
    }, (state, before) => {
      // A rejected slot write must not roll back other edits on the same day.
      const day = state.days[date];
      if (!day) return state;
      const original = before?.timeBlocks.find(block => block.start === start);
      const timeBlocks = day.timeBlocks.filter(block => block.start !== start);
      if (original) timeBlocks.push(original);
      return { ...state, days: { ...state.days, [date]: { ...day, timeBlocks } } };
    }, (left, right) => logBlockSignature(left?.timeBlocks.find(block => block.start === start)) === logBlockSignature(right?.timeBlocks.find(block => block.start === start)));
  }

  function updateProfile(
    transform: (profile: CircleState["profile"]) => CircleState["profile"],
    reason?: string,
  ) {
    if (!isAccountScopeCurrent(scope)) return;
    setState((current) => {
      if (!isAccountScopeCurrent(scope)) return current;
      const next = {
        ...current,
        profile: transform(current.profile),
      };
      return reason ? queueProfileUpdate(next, reason) : next;
    });
  }

  function updateState(transform: (state: CircleState) => CircleState) {
    if (!isAccountScopeCurrent(scope)) return;
    setState((current) => isAccountScopeCurrent(scope) ? transform(current) : current);
  }

  function saveSharedTaskChange(id: string, transform: (state: CircleState) => CircleState, day?: string) {
    if (!sharedTaskPilot || stateRef.current.tasks.items[id]?.sharedTaskRevision === undefined) {
      updateState(transform);
      return;
    }
    sharedTaskSaves.current = sharedTaskSaves.current.then(async () => {
      assertAccountScope(scope);
      const current = stateRef.current;
      const before = current.tasks.items[id];
      const next = transform(current);
      const completionKey = day && `${day}:${id}`;
      const completionDay = completionKey && current.tasks.completions?.[completionKey] !== next.tasks.completions?.[completionKey] ? day : undefined;
      const ledger = await queueSharedTask(scope, next, id, completionDay);
      assertAccountScope(scope);
      if (!ledger) {
        updateState(transform);
        return;
      }
      const apply = (latest: CircleState) => {
        if (completionDay) return projectSharedTasks(latest, ledger);
        const task = latest.tasks.items[id];
        if (!ledger[id] || !task || (task.sharedTaskDraft && task.text !== before?.text)) return latest;
        return projectSharedTasks({ ...latest, tasks: { ...latest.tasks,
          items: { ...latest.tasks.items, [id]: { ...task, sharedTaskDraft: false } },
        } }, { [id]: ledger[id] });
      };
      stateRef.current = apply(stateRef.current);
      updateState(apply);
      if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
    }).catch(error => {
      if (isAccountScopeCurrent(scope)) console.error("Could not save shared task.", error);
    });
  }

  function saveWeekGoalCompletion(id: string, done: boolean) {
    const at = new Date().toISOString();
    const complete = (current: CircleState) => {
      const goal = current.goals.items[id];
      return goal && !goal.removedAt && (goal.status === "done") !== done ? toggleGoal(current, id, at) : current;
    };
    if (!sharedTaskPilot) { updateState(complete); return; }
    sharedTaskSaves.current = sharedTaskSaves.current.then(async () => {
      assertAccountScope(scope);
      const current = stateRef.current;
      const next = complete(current);
      const goal = next.goals.items[id];
      if (next === current) return;
      if (!goal?.text.trim() || goal.scope !== "week") { updateState(complete); return; }
      const ledger = await queueWeekGoalCompletion(scope, goal);
      assertAccountScope(scope);
      const key = `week-goal:${id}`;
      const apply = (latest: CircleState) => projectSharedTasks(latest, ledger[key] ? { [key]: ledger[key] } : {});
      stateRef.current = apply(stateRef.current);
      updateState(apply);
      if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
    }).catch(error => {
      if (isAccountScopeCurrent(scope)) console.error("Could not save Week goal completion.", error);
    });
  }

  function saveSharedHabitChange(id: string, transform: (state: CircleState) => CircleState, day?: string) {
    if (!sharedTaskPilot || (stateRef.current.habits.definitions[id]?.sharedHabitRevision === undefined &&
        !(day && id === setupHabitId && isVerifiedImprintPilot()))) {
      updateState(transform);
      return;
    }
    sharedTaskSaves.current = sharedTaskSaves.current.then(async () => {
      assertAccountScope(scope);
      const current = stateRef.current;
      const before = current.habits.definitions[id];
      const next = transform(current);
      if (next === current) return;
      const ledger = await queueSharedHabit(scope, next, id, day);
      assertAccountScope(scope);
      if (!ledger) {
        updateState(transform);
        return;
      }
      const apply = (latest: CircleState) => projectSavedHabit(latest, ledger, id, day, before);
      stateRef.current = apply(stateRef.current);
      updateState(apply);
      if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
    }).catch(error => {
      if (isAccountScopeCurrent(scope)) console.error("Could not save shared habit.", error);
    });
  }

  async function editTodayItem(kind: 'habit' | 'task', id: string, text: string, cue: string, baseText: string, baseCue: string) {
    assertAccountScope(scope);
    const plan=timetableReview?routinePlans.find(p=>p.kind===kind&&p.itemId===id):undefined;
    if(plan) {
      const day=circleClock().day,occurrence=routineOccurrence(plan,day);
      if(!occurrence||occurrence.action!==baseText||(occurrence.cue||'')!==baseCue)throw Error('This plan changed. Reopen it to continue.');
      return saveRoutinePlan(changeRoutinePlan(plan,{day,today:day,scope:'date',changes:{action:text.trim(),cue:cue.trim()}}),undefined,plan);
    }
    const select = (current: CircleState) => kind === 'habit' ? current.habits.definitions[id] : current.tasks.items[id];
    const edit = (current: CircleState) => {
      const item = select(current);
      const action = kind === 'habit' ? current.habits.definitions[id]?.action || item?.text : item?.text;
      if (!text.trim() || !item || !['active', 'open'].includes(item.status)) throw new Error('This item cannot be edited here.');
      if (action !== baseText || (item.cue || '') !== baseCue) throw new Error('This item changed. Close and reopen it to review the saved words.');
      if (action === text.trim() && (kind === 'task' || (item.cue || '') === cue.trim())) return current;
      return kind === 'habit' ? updateHabitDefinitionParts(current, id, { action: text.trim(), cue: cue.trim() }) as CircleState : updateTask(current, id, text.trim()) as CircleState;
    };
    const existing = select(stateRef.current);
    if (sharedTaskPilot && (kind === 'habit' ? stateRef.current.habits.definitions[id]?.sharedHabitRevision !== undefined : stateRef.current.tasks.items[id]?.sharedTaskRevision !== undefined)) {
      const saved = sharedTaskSaves.current.then(async () => {
        assertAccountScope(scope);
        const next = edit(stateRef.current);
        if (next === stateRef.current) return;
        const ledger = kind === 'habit' ? await queueSharedHabit(scope, next, id) : await queueSharedTask(scope, next, id);
        assertAccountScope(scope);
        if (!ledger) throw new Error('Could not save. Try again.');
        const apply = (latest: CircleState) => projectSharedTasks(latest, ledger);
        stateRef.current = apply(stateRef.current); updateState(apply);
        if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
      });
      sharedTaskSaves.current = saved.catch(() => {});
      return saved;
    }
    if (!existing) throw new Error('This item is no longer available.');
    const prepared = edit(stateRef.current);
    if (prepared === stateRef.current) return;
    const written = select(prepared);
    const included = (current: CircleState) => {
      const item = select(current);
      return !!item && item.text === written.text && item.cue === written.cue && item.updatedAt === written.updatedAt;
    };
    const replace = (current: CircleState, item: typeof written): CircleState => kind === 'habit'
      ? { ...current, habits: { ...current.habits, definitions: { ...current.habits.definitions, [id]: item as CircleState['habits']['definitions'][string] } } }
      : { ...current, tasks: { ...current.tasks, items: { ...current.tasks.items, [id]: item as CircleState['tasks']['items'][string] } } };
    return new Promise<void>((resolve, reject) => {
      const key = `today-edit-${id}`;
      // Register once, outside React's replayable updater. Keep the prepared
      // revision timestamp stable in both updater invocations.
      homeSaves.current.set(key, { included, undo: current => included(current) ? replace(current, existing) : current,
        settle: saved => saved ? resolve() : reject(new Error('Could not save on this phone. Try again.')) });
      updateState(current => {
        try {
          const next = edit(current);
          return replace(next, { ...select(next), updatedAt: written.updatedAt });
        } catch (error) { homeSaves.current.delete(key); reject(error); return current; }
      });
    });
  }

  async function editPlannedTask(id: string, text: string, day?: string, expected?: { text: string; day: string }) {
    assertAccountScope(scope);
    const plan=timetableReview?routinePlans.find(p=>p.kind==='task'&&p.itemId===id):undefined;
    if(plan) {
      const today=circleClock().day,from=expected?.day||today,occurrence=routineOccurrence(plan,from);
      if(!occurrence || (expected&&occurrence.action!==expected.text))throw Error('This plan changed. Reopen it to continue.');
      if(stateRef.current.tasks.completions?.[`${from}:${id}`]?.completed)throw Error('Completed items cannot move or change.');
      let next=changeRoutinePlan(plan,{day:from,today,scope:'date',changes:{action:text.trim()}});
      if(day&&day!==from)next=moveRoutineOccurrence(next,{from,to:day,today});
      return saveRoutinePlan(next,undefined,plan);
    }
    const edit = (current: CircleState) => {
      if (!text.trim() || current.tasks.items[id]?.status !== 'open' || goalStepForTask(current, id)) throw new Error('This task cannot be edited here.');
      const task = current.tasks.items[id];
      if (expected && (task.text !== expected.text || (task.schedule?.start || getDateKey()) !== expected.day)) throw new Error('This task changed while you were editing. Close and reopen it to review the saved version.');
      if (day && (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day < getDateKey() || (task.schedule && task.schedule.mode !== 'once'))) throw new Error('Choose today or a future day for a one-time task.');
      const next = updateTask(current, id, text) as CircleState;
      return day ? { ...next, tasks: { ...next.tasks, items: { ...next.tasks.items, [id]: { ...next.tasks.items[id], schedule: makeSchedule('once', day, 1) } } } } : next;
    };
    if (sharedTaskPilot && stateRef.current.tasks.items[id]?.sharedTaskRevision !== undefined) {
      const saved = sharedTaskSaves.current.then(async () => {
        assertAccountScope(scope);
        const ledger = await queueSharedTask(scope, edit(stateRef.current), id);
        assertAccountScope(scope);
        if (!ledger) throw new Error('Could not save the task. Try again.');
        const apply = (latest: CircleState) => projectSharedTasks(latest, ledger);
        stateRef.current = apply(stateRef.current); updateState(apply);
        if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
      });
      sharedTaskSaves.current = saved.catch(() => {});
      return saved;
    }
    return saveHomeChange(`edit-${id}`, current => current.tasks.items[id], edit, (current, before) => ({ ...current, tasks: { ...current.tasks, items: { ...current.tasks.items, [id]: before } } }));
  }

  async function rescheduleTask(id: string, day: string) {
    assertAccountScope(scope);
    const move = (current: CircleState) => {
      const task = current.tasks.items[id];
      if (!task || task.status !== 'open' || (task.schedule && task.schedule.mode !== 'once') || goalStepForTask(current, id) || day < getDateKey()) throw new Error('Only an open one-time task can be moved to today or a future day.');
      const schedule = makeSchedule('once', day, 1);
      return { ...current, tasks: { ...current.tasks, items: { ...current.tasks.items, [id]: { ...task, schedule, updatedAt: new Date().toISOString() } } } };
    };
    if (sharedTaskPilot && stateRef.current.tasks.items[id]?.sharedTaskRevision !== undefined) {
      const saved = sharedTaskSaves.current.then(async () => {
        assertAccountScope(scope);
        const ledger = await queueSharedTask(scope, move(stateRef.current), id);
        assertAccountScope(scope);
        if (!ledger) throw new Error('Could not save the new day. Try again.');
        const apply = (latest: CircleState) => projectSharedTasks(latest, ledger);
        stateRef.current = apply(stateRef.current); updateState(apply);
        if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
      });
      sharedTaskSaves.current = saved.catch(() => {});
      return saved;
    }
    return saveHomeChange(`move-${id}`, current => current.tasks.items[id], move, (current, before) => ({ ...current, tasks: { ...current.tasks, items: { ...current.tasks.items, [id]: before } } }));
  }

  function saveRoutineItem(item: RoutineCreation) {
    assertAccountScope(scope);
    const { id, kind, action, cue, identity, mode, days } = item;
    const day = item.startDay || getDateKey();
    const habit = stateRef.current.habits.definitions[id];
    const earlierHabit = kind === "habit" && habit &&
      (habit.status === "draft" || (habit.status === "active" && !habit.text.trim())) ? habit : undefined;
    if (stateRef.current.tasks.items[id] || (habit && !earlierHabit)) return Promise.resolve();
    function create(current: CircleState, shared: boolean): CircleState {
      if (current.tasks.items[id] || (current.habits.definitions[id] && current.habits.definitions[id] !== earlierHabit)) return current;
      let next: CircleState;
      if (kind === "habit") {
        next = updateHabitDefinitionParts(addHabitDefinition(current, id, { draft: true }).state, id, { action, cue, identity });
      } else {
        next = updateTask(addTask(current, id).state, id, action);
        next.tasks.items[id] = { ...next.tasks.items[id], cue };
      }
      next = setRoutineSchedule(next, kind, id, mode, days, day);
      if (shared && kind === "habit") {
        const { sharedHabitDraft: _, ...created } = next.habits.definitions[id];
        next.habits.definitions[id] = { ...created, sharedHabitRevision: created.sharedHabitRevision ?? 0 };
      }
      if (shared && kind === "task") next.tasks.items[id] = { ...next.tasks.items[id], sharedTaskRevision: 0 };
      return next;
    }

    if (sharedTaskPilot) {
      const saved = sharedTaskSaves.current.then(async () => {
        assertAccountScope(scope);
        const current = stateRef.current;
        const next = create(current, true);
        if (next === current) return;
        const ledger = kind === "habit" ? await queueSharedHabit(scope, next, id) : await queueSharedTask(scope, next, id);
        assertAccountScope(scope);
        if (!ledger) throw new Error("The item could not be saved.");
        const apply = (latest: CircleState) => {
          if (kind === "habit") {
            const local = latest.habits.definitions[id];
            if (local === earlierHabit && local?.sharedHabitDraft) {
              return projectSavedHabit(latest, ledger, id, undefined, earlierHabit);
            }
          }
          return projectSharedTasks(latest, ledger);
        };
        stateRef.current = apply(stateRef.current);
        updateState(apply);
        if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
      });
      sharedTaskSaves.current = saved.catch(() => {});
      return saved;
    }

    return new Promise<void>((resolve, reject) => {
      routineSaves.current.set(id, {
        kind, earlierHabit, settle: saved => saved ? resolve() : reject(new Error("The item could not be saved.")),
      });
      updateState(current => create(current, false));
    });
  }

  function updateChapterState(run: ChapterRun, transform: (state: CircleState) => CircleState, acknowledge?: (saved: boolean) => void) {
    if (!isAccountScopeCurrent(scope)) return;
    const { runId, completedAt } = run;
    if (!reviewImprint || run.status !== "completed" || !completedAt || !Number.isFinite(Date.parse(completedAt))) {
      updateState(current => {
        const next = transform(current);
        const saved = next.chapters.runs[runId];
        if (acknowledge && saved) chapterSaves.current.set(runId, { run: saved, settle: acknowledge });
        return next;
      });
      return;
    }
    const { day, timeZone } = writingAttribution(completedAt, Intl.DateTimeFormat().resolvedOptions().timeZone);
    const lastRun = acknowledge ? savedActivity?.chapters[runId] : stateRef.current.chapters.runs[runId];
    if (lastRun?.status !== "completed") {
      activityActions.current.set(chapterImprintSource(runId), {
        operation: completedAt, group: "starting",
        read: saved => {
          const record = saved.chapters.runs[runId];
          return record?.imprintFinish && { operation: record.completedAt ?? undefined, completed: record.status === "completed" };
        },
      });
    }
    updateState(current => {
      const next = transform(current);
      const saved = next.chapters.runs[runId];
      const stamped = stampChapterFinish(current.chapters.runs[runId], saved, completedAt, { day, timeZone });
      if (stamped && acknowledge) chapterSaves.current.set(runId, { run: stamped, settle: acknowledge });
      if (!stamped || stamped === saved) return next;
      return { ...next, chapters: { ...next.chapters, runs: { ...next.chapters.runs, [runId]: stamped } } };
    });
  }

  function saveChapterState(run: ChapterRun, transform: (state: CircleState) => CircleState) {
    return new Promise<void>((resolve, reject) => {
      if (!isAccountScopeCurrent(scope)) { reject(scope.signal.reason); return; }
      const abort = () => reject(scope.signal.reason);
      scope.signal.addEventListener("abort", abort, { once: true });
      updateChapterState(run, transform, saved => {
        scope.signal.removeEventListener("abort", abort);
        if (saved) resolve();
        else reject(Error("Could not save Chapter progress. Try again."));
      });
    });
  }

  function stageWeekReview(week: string, answers: Omit<WeekRecord, "weekKey" | "reviewedAt">, at: string | undefined,
    outcome: (current: CircleState) => Parameters<typeof queueWeekReviewOutcome>[2]) {
    const save = sharedTaskSaves.current.then(() => {
      assertAccountScope(scope);
      const current = stateRef.current;
      const review = recordWeekReview<Pick<CircleState, "weeks">>({ weeks: {} }, week, answers, at).weeks[week];
      const existing = current.weeks[week];
      return queueWeekReviewOutcome(scope, review, existing ? undefined : outcome(current), existing);
    });
    sharedTaskSaves.current = save.then(() => {}, () => {});
    return save;
  }

  function toggleRoutineHabit(id: string, completed?: boolean) {
    if(timetableReview && routinePlans.some(p=>p.kind==='habit'&&p.itemId===id)) {
      const day=getDateKey(),checked=Boolean(stateRef.current.habits.completions[`${day}:${id}`]?.completed);
      return void setOccurrenceCompletion({kind:'habit',itemId:id,day},completed??!checked).catch(error=>setTimetableError(error.message));
    }
    if (!isAccountScopeCurrent(scope)) return;
    const alreadySet = (current: CircleState, day: string) => completed !== undefined &&
      completed === Boolean(current.habits.completions[habitCompletionId(id, day)]?.completed);
    if (!reviewImprint) {
      const day = sharedTaskPilot ? getDateKey() : dateKey;
      saveSharedHabitChange(id, current => alreadySet(current, day) ? current : toggleHabitForDay(current, id, day), day);
      return;
    }
    const at = new Date();
    const day = getDateKey(at);
    const habit = stateRef.current.habits.definitions[id];
    if (!habit || habit.status !== "active" || alreadySet(stateRef.current, day) || !routineHabitVisible(stateRef.current, habit, day)) return;
    const action = { id: crypto.randomUUID(), at: at.toISOString(), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone };
    const key = habitCompletionId(id, day);
    activityActions.current.set(routineImprintSource(key), {
      operation: action.id, group: "routine",
      read: saved => {
        const completion = saved.habits.completions[key];
        return completion && { operation: completion.imprintOperation, completed: completion.completed };
      },
    });
    saveSharedHabitChange(id, current => alreadySet(current, day) ? current : toggleHabitForDay(current, id, day, action), day);
  }

  function changeTaskCompletion(id: string, completed: boolean, origin?: TaskOrigin) {
    if(timetableReview && routinePlans.some(p=>p.kind==='task'&&p.itemId===id)) return void setOccurrenceCompletion({kind:'task',itemId:id,day:getDateKey()},completed,origin).catch(error=>setTimetableError(error.message));
    if (!isAccountScopeCurrent(scope)) return;
    const change = completed ? completeTask : reopenTask;
    if (!reviewImprint) {
      saveSharedTaskChange(id, current => change(current, id, dateKey), dateKey);
      return;
    }
    const task = stateRef.current.tasks.items[id];
    if (!task || (completed && task.status === "archived")) return;
    const at = new Date();
    const day = getDateKey(at);
    const repeating = Boolean((task.schedule && task.schedule.mode !== "once") ||
      (!completed && task.status !== "completed" && stateRef.current.tasks.completions?.[`${day}:${id}`]?.completed));
    const key = repeating ? `${day}:${id}` : id;
    const previous = repeating ? stateRef.current.tasks.completions?.[key]?.imprint : task.imprint;
    const checkedView = origin ?? previous?.origin;
    if (!checkedView) {
      saveSharedTaskChange(id, current => change(current, id, day), day);
      return;
    }
    const action = { id: crypto.randomUUID(), at: at.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, origin };
    activityActions.current.set(taskImprintSource(key, repeating), {
      operation: action.id, group: taskImprintGroup(checkedView),
      read: saved => {
        const occurrence = repeating ? saved.tasks.completions?.[key] : null;
        const current = saved.tasks.items[id];
        return repeating
          ? occurrence && { operation: occurrence.imprint?.operation, completed: occurrence.completed } || undefined
          : current && { operation: current.imprint?.operation, completed: current.status === "completed" };
      },
    });
    saveSharedTaskChange(id, current => change(current, id, day, action), day);
  }

  function saveProtocolChange(runId: string, transform: (state: CircleState) => CircleState, starting = false) {
    if (!sharedTaskPilot || (!starting && typeof stateRef.current.protocol.runs[runId]?.sharedProtocolRevision !== "number")) {
      updateState(transform);
      return Promise.resolve(true);
    }
    const save = sharedTaskSaves.current.then(async () => {
      assertAccountScope(scope);
      const current = stateRef.current;
      const before = current.protocol.runs[runId];
      if (!before || (starting && before.status !== "draft")) return false;
      const next = transform(current);
      if (next === current) return false;
      const version = before.sharedProtocolRevision;
      const ledger = before.sharedProtocolHistory && typeof version === "number"
        ? await queueProtocolHistoryArchive(scope, next.protocol, runId, version)
        : await queueProtocolPhase(scope, next.protocol, runId, typeof version === "number" ? version : 0);
      assertAccountScope(scope);
      const apply = (latest: CircleState) => projectSavedProtocol(latest, ledger, runId);
      stateRef.current = apply(next);
      updateState(latest => apply(transform(latest)));
      if (historyImportPilot) setHistorySyncStatus(protocolHistoryImportStatus(ledger));
      if (navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest).catch(() => {});
      return true;
    }).catch(error => {
      if (isAccountScopeCurrent(scope)) console.error("Could not save Protocol phase.", error);
      return false;
    });
    sharedTaskSaves.current = save.then(() => {});
    return save;
  }

  function importProtocolHistory(ids: string[]) {
    if (!historyImportPilot || !ids.length) return Promise.resolve(false);
    const save = sharedTaskSaves.current.then(async () => {
      assertAccountScope(scope);
      const ledger = await queueProtocolHistoryImport(scope, stateRef.current.protocol, ids);
      assertAccountScope(scope);
      const apply = (latest: CircleState) => ids.reduce((state, id) => projectSavedProtocol(state, ledger, id), latest);
      stateRef.current = apply(stateRef.current);
      updateState(apply);
      setHistorySyncStatus(protocolHistoryImportStatus(ledger));
      const queued = ids.some(id => ledger[`protocol-phase:${id}`]?.pending?.some(item => "protocolHistory" in item.record));
      if (queued && navigator.onLine) void syncSharedTasks(scope, chapterSyncRequest, true).catch(() => {});
      return queued;
    }).catch(() => false);
    sharedTaskSaves.current = save.then(() => {});
    return save;
  }

  function sealProtocolForDay(runId: string, day: string) {
    if (!isAccountScopeCurrent(scope)) return Promise.resolve(false);
    if (!reviewImprint) {
      return saveProtocolChange(runId, current => sealProtocolDay(current, day));
    }
    const key = protocolSealId(runId, day);
    if (stateRef.current.protocol.seals[key]?.sealed) return Promise.resolve(false);
    const action = {
      id: crypto.randomUUID(), runId, at: new Date().toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
    activityActions.current.set(protocolImprintSource(key), {
      operation: action.id, group: "protocol",
      read: saved => {
        const seal = saved.protocol.seals[key];
        return seal && { operation: seal.imprintOperation, completed: seal.sealed === true };
      },
    });
    return saveProtocolChange(runId, current => sealProtocolDay(current, day, action));
  }

  async function connectAi(baseUrl: string, token: string) {
    const connected = connectLocalAi(stateRef.current, baseUrl, token);
    const result = await syncCircleState(connected, scope);
    await writeSyncedChapterPublications(scope, result.chapterPublications);
    assertAccountScope(scope);
    const next = applySyncResult(connected, result);
    lastServerSignature.current = serverSignature(next);
    stateRef.current = next;
    setState(next);
    await saveCircleState(scope, next);
  }

  async function recoverProfile(profileId: string) {
    const current = stateRef.current;
    const result = await recoverCircleProfile(current.ai.baseUrl, profileId, scope);
    await writeSyncedChapterPublications(scope, result.chapterPublications);
    assertAccountScope(scope);
    const restored = ensureDay(normalizeState(result.state), getDateKey());
    const next = {
      ...restored,
      ai: {
        ...restored.ai,
        baseUrl: current.ai.baseUrl,
        profileId: result.profileId,
        token: result.accessKey,
        status: "ready",
        lastError: "",
        lastSyncedAt: new Date().toISOString(),
      },
    };
    lastServerSignature.current = serverSignature(next);
    stateRef.current = next;
    setState(next);
    await saveCircleState(scope, next);
  }

  async function setOccurrenceCompletion(target:OccurrenceTarget,completed:boolean,origin:'routine'|'week'='routine') {
    if(!timetableReview) throw Error('Timetable review is not enabled here.');
    const saved = sharedTaskSaves.current.then(async()=>{
      assertAccountScope(scope);
      const fresh=timetablePlans(await readTimetableSync(scope));
      if(JSON.stringify(fresh.find(p=>p.kind===target.kind&&p.itemId===target.itemId))!==JSON.stringify(routinePlans.find(p=>p.kind===target.kind&&p.itemId===target.itemId))) throw Error('This plan changed. Reopen it to continue.');
      const at=new Date().toISOString(),action={id:crypto.randomUUID(),at,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone,origin};
      const next=completeOccurrence(stateRef.current,fresh,target,completed,action);
      if(next===stateRef.current)return;
      const ledger=await queueOccurrenceCheck(scope,next,target.kind,target.itemId,target.day);
      if(!ledger)throw Error('Could not keep this check-off on your phone.');
      assertAccountScope(scope);
      const key=`${target.day}:${target.itemId}`;
      const source=target.kind==='habit'?routineImprintSource(key):taskImprintSource(key,true);
      activityActions.current.set(source,{operation:action.id,group:target.kind==='habit'?'routine':taskImprintGroup(origin),read:latest=>{
        const check=target.kind==='habit'?latest.habits.completions[key]:latest.tasks.completions?.[key];
        return check && {operation:target.kind==='habit'?'imprintOperation' in check?check.imprintOperation:undefined:'imprint' in check?check.imprint?.operation:undefined,completed:check.completed};
      }});
      const apply=(current:CircleState)=>projectSharedTasks(current,ledger);
      stateRef.current=apply(stateRef.current);updateState(apply);setTimetableError('');
      if(navigator.onLine)void syncTimetablePlans(scope,chapterSyncRequest).then(()=>syncSharedTasks(scope,chapterSyncRequest)).catch(()=>{});
    });
    sharedTaskSaves.current=saved.catch(()=>{});
    return saved;
  }
  async function saveRoutinePlan(plan:RoutinePlan,creation?:TimetableRecord['creation'],expected?:RoutinePlan) {
    if(!timetableReview)throw Error('Timetable review is not enabled here.');
    assertAccountScope(scope);
    const saved=await readTimetableSync(scope),key=`${plan.kind}:${plan.itemId}`,entry=saved[key];
    const current=entry?.pending?.at(-1)?.record.routinePlan??entry?.head?.record.routinePlan;
    if(current&&!expected)throw Error('This plan changed. Reopen it to continue.');
    if(expected&&JSON.stringify(current)!==JSON.stringify(expected))throw Error('This plan changed. Reopen it to continue.');
    for(const [day,exception] of Object.entries(plan.exceptions)) {
      if(exception.movedTo&&exception.movedTo!==current?.exceptions[day]?.movedTo) {
        const checks=plan.kind==='habit'?stateRef.current.habits.completions:stateRef.current.tasks.completions;
        if(checks?.[`${day}:${plan.itemId}`]?.completed)throw Error('Completed items cannot move.');
        if(checks?.[`${exception.movedTo}:${plan.itemId}`]?.completed)throw Error('That date already has a completed occurrence.');
      }
    }
    const ledger=await queueTimetablePlan(scope,plan,(entry?.head?.revision??0)+(entry?.pending?.length??0),creation);
    assertAccountScope(scope);
    if(creation) {
      const record=creation.record as {task?:{id:string};habit?:{id:string}};
      const id=record.task?.id??record.habit?.id;
      if(id){const sourceKey=record.habit?`routine-habit:${id}`:id;stateRef.current=projectSharedTasks(stateRef.current,{[sourceKey]:{head:{record:creation.record as never,revision:0}}});setState(stateRef.current);}
    }
    setRoutinePlans(timetablePlans(ledger));
    setTimetableCopies(ledger);
    if(navigator.onLine)void syncTimetablePlans(scope,chapterSyncRequest).then(()=>syncSharedTasks(scope,chapterSyncRequest)).catch(()=>{});
  }
  const value = {
    timetableCopies,
    resolveTimetableCopy: async (key:string,expected:TimetableLedger[string],chosen:TimetableRecord|null) => {
      const ledger=await chooseTimetableCopy(scope,key,expected,chosen);
      assertAccountScope(scope);setTimetableCopies(ledger);setRoutinePlans(timetablePlans(ledger));
      if(navigator.onLine)void syncTimetablePlans(scope,chapterSyncRequest).catch(()=>{});
    },
    timetableEnabled:timetableReview,
    saveRoutinePlan,
    state: timetableReview ? {...state,routinePlans} : state,
    setOccurrenceCompletion,
    timetableError,
    today,
    ready,
    dateKey,
    connectAi,
    recoverProfile,
    updateProfile,
    updateState,
    saveRoutineItem,
    rescheduleTask,
    editPlannedTask,
    editTodayItem,
    toggleRoutineHabit,
    changeTaskCompletion,
    sharedTaskPilot,
    protocolHistorySync: historyImportPilot ? historySyncStatus : null,
    importProtocolHistory,
    saveSharedTaskChange,
    saveWeekGoalCompletion,
    saveSharedHabitChange,
    stageWeekReview,
    saveProtocolChange,
    sealProtocolForDay,
    updateChapterState,
    saveChapterState,
    saveLogChange,
    saveHomeGoal,
    saveHomeLog,
    logConflicts,
    savedLogCopies,
    resolveLogCopy: (conflict: LogConflict, useDevice: boolean) => chooseLogCopy(scope, conflict, useDevice),
    trackLogImprint: reviewImprint,
    localImprint: { days: localDays, takePulses: takeLocalPulses },
    updateDay,
    updateToday,
  };

  return (
    <CircleStateContext.Provider value={value}>
      <WritingProvider scope={scope} enabled={ready} answers={state.profile.profileCase.survey.answers} memory={state.athenaMemory}>
        {children}
      </WritingProvider>
    </CircleStateContext.Provider>
  );
}

export const ROUTINE_APP_VERSION = 'habit-protocol-v5';

export function useCircleState() {
  const value = useContext(CircleStateContext);
  if (!value) {
    throw new Error("CircleStateProvider is missing.");
  }
  return value;
}

function RouteContent({ pathname, children }: { pathname: string; children: ReactNode }) {
  // A fading route ancestor isolates glass from the backdrop it needs to blur.
  return <div className="os-route-content">
    <div className="os-route-layer is-current" key={pathname}>{children}</div>
  </div>;
}

function useShellGeometry() {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const shell = ref.current;
    if (!shell) return;
    let frame = 0;
    const measure = () => {
      const rect = shell.getBoundingClientRect();
      shell.style.setProperty("--os-shell-document-top", `${rect.top + window.scrollY}px`);
      shell.style.setProperty("--os-shell-width", `${shell.clientWidth}px`);
      // Keep the fixed navigation on the same visible edges as the active frame.
      const box = shell.querySelector<HTMLElement>(".os-routine-open .os-habit-session, .os-note-open .os-checkin-session, .os-log-open .os-log-session");
      if (box) {
        const bounds = box.getBoundingClientRect();
        shell.style.setProperty("--os-nav-left", `${bounds.left}px`);
        shell.style.setProperty("--os-nav-inset", `${bounds.left - rect.left - shell.clientLeft}px`);
        shell.style.setProperty("--os-nav-width", `${bounds.width}px`);
        // Layout offsets exclude the route arrival's temporary translateY.
        let top = 0;
        const tool = box.closest<HTMLElement>(".os-routine-open, .os-note-open, .os-log-open") ?? box;
        for (let element: HTMLElement | null = tool; element; element = element.offsetParent as HTMLElement | null) top += element.offsetTop + element.clientTop;
        shell.style.setProperty("--os-tool-document-top", `${top}px`);
      } else {
        shell.style.removeProperty("--os-nav-inset");
        shell.style.setProperty("--os-nav-left", `calc(${rect.left + shell.clientLeft}px + var(--space-6))`);
        shell.style.setProperty("--os-nav-width", `calc(${shell.clientWidth}px - 2 * var(--space-6))`);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; measure(); });
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(shell);
    const mutations = new MutationObserver(schedule);
    const stage = shell.querySelector(".os-route-stage");
    if (stage) mutations.observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return ref;
}

const localSwipeTargets = [
  ".os-explore-carousel", ".os-swipe-session", ".os-bottom-nav",
  "a", "button", "input", "textarea", "select", "label", "summary", "[contenteditable]",
  "[role='slider']", "[role='dialog']", ".os-home-stack", ".os-home-composer",
].join(",");

export function OSFrame({
  children,
  onboardingSurface,
  hideApp = false,
  usePilotArtwork = false,
}: {
  children: ReactNode;
  onboardingSurface?: ReactNode;
  hideApp?: boolean;
  usePilotArtwork?: boolean;
}) {
  const { ready, localImprint } = useCircleState();
  const shellRef = useShellGeometry();
  const writing = useWriting();
  const pathname = usePathname();
  const router = useRouter();
  const rootTouch = useRef<{ id: number; x: number; y: number; path: string } | null>(null);
  const imprintView = pathname === "/os/home" ? "home"
    : pathname === "/os/mirror" ? "reflect"
    : pathname === "/os/today" || pathname === "/os" ? "today" : null;
  const imprintHome = imprintView === "home" && usePilotArtwork && !hideApp;
  const rootView = hideApp ? undefined : rootDestinations.find(({ href }) => href === pathname)?.id ??
    (pathname === "/os" ? "today" : undefined);

  function moveToRoute(
    event: ReactMouseEvent<HTMLAnchorElement>,
    nextPathname: string,
  ) {
    if (pathname === nextPathname && ["#routine", "#protocol", "#note", "#thoughts", "#log"].includes(window.location.hash) &&
      event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      window.location.hash = "";
      return;
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      pathname === nextPathname
    ) {
      return;
    }

    // Keep the shared navigation live while the route changes.
    event.preventDefault();
    router.push(nextPathname);
  }

  function startRootTouch(event: ReactTouchEvent<HTMLDivElement>) {
    rootTouch.current = null;
    const touch = event.touches[0];
    if (!ready || hideApp || !rootDestinations.some(({ href }) => href === pathname) ||
      event.touches.length !== 1 || window.location.hash ||
      touch.clientX < 20 || touch.clientX > window.innerWidth - 20 ||
      event.currentTarget.querySelector(".os-note-open, .os-routine-open, .os-log-open, [aria-modal=true]") ||
      !(event.target instanceof Element)) return;
    let target = event.target;
    const carousel = target.closest(".os-explore-carousel");
    if (carousel && (target === carousel || target.classList.contains("os-explore-track"))) {
      const bounds = carousel.getBoundingClientRect();
      if (touch.clientY < bounds.top || touch.clientY >= bounds.bottom) {
        // The scroll layer can receive touches just beyond its visible bounds.
        const visibleTarget = target.ownerDocument.elementFromPoint(touch.clientX, touch.clientY);
        if (visibleTarget?.closest(".os-today-previews, .os-explore")) target = visibleTarget;
      }
    }
    if (target.closest(localSwipeTargets)) return;
    rootTouch.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY, path: pathname };
  }

  function trackRootTouch(event: ReactTouchEvent<HTMLDivElement>) {
    const start = rootTouch.current;
    const touch = event.touches[0];
    if (!start || !touch) return;
    const distanceY = Math.abs(touch.clientY - start.y);
    if (event.touches.length !== 1 ||
      (distanceY >= 12 && distanceY >= Math.abs(touch.clientX - start.x))) rootTouch.current = null;
  }

  function finishRootTouch(event: ReactTouchEvent<HTMLDivElement>) {
    const start = rootTouch.current;
    rootTouch.current = null;
    if (!start || start.path !== pathname || event.touches.length || window.location.hash) return;
    const touch = Array.from(event.changedTouches).find(item => item.identifier === start.id);
    if (!touch) return;
    const distanceX = touch.clientX - start.x;
    if (Math.abs(distanceX) < 48 || Math.abs(distanceX) < 1.5 * Math.abs(touch.clientY - start.y)) return;
    const index = rootDestinations.findIndex(({ href }) => href === pathname);
    const destination = rootDestinations[index + (distanceX < 0 ? 1 : -1)];
    if (destination) router.push(destination.href);
  }

  return (
    <LettersProvider><div className={`circle-os${imprintHome ? " os-imprint-home" : ""}`} data-os-root={rootView}>
      <ReflectSyncRunner />
      <div className="os-future-room-background" aria-hidden="true" />
      <div ref={shellRef} className="os-app-shell"
        onTouchStart={startRootTouch} onTouchMove={trackRootTouch}
        onTouchEnd={finishRootTouch} onTouchCancel={() => { rootTouch.current = null; }}>
        {ready && imprintView && writing?.imprint && !usePilotArtwork ? <ImprintBackground
          key={writing.owner} view={imprintView} local={localImprint} {...writing.imprint} /> : null}
        <header className={`os-header${!hideApp ? " os-header-glass" : ""}`}>
          <div className="os-header-brand">
            <Link className="os-wordmark" href="/" aria-label="The Circle website">
              <span className="os-brand-mark" aria-hidden="true" />
              <span>CIRCLE OS</span>
            </Link>
            {!hideApp && <FeedbackSlot />}
          </div>
          <AccountMenu />
        </header>
        <div
          aria-busy={!ready}
          className={`os-route-stage ${ready ? "is-ready" : "is-opening"}`}
        >
          <div aria-hidden={!ready}>
            {onboardingSurface}
            {!hideApp && <RouteContent pathname={pathname}>{children}</RouteContent>}
          </div>
          {!ready && <Feedback message="Opening Circle OS…" tone="progress" />}
        </div>
        {!hideApp && <BottomNavigation onNavigate={moveToRoute} />}
      </div>
    </div></LettersProvider>
  );
}

function surveyAnswer(
  answers: CircleState["profile"]["profileCase"]["survey"]["answers"],
  questionId: string,
) {
  return answers.find((answer) => answer.questionId === questionId)?.answer ?? "";
}

function hourFromTime(value: string, fallback: number) {
  const hour = Number(String(value).split(":")[0]);
  return Number.isInteger(hour) && hour >= 0 && hour <= 23 ? hour : fallback;
}

export function TodayExperience({ launch = false }: { launch?: boolean }) {
  const {timetableEnabled}=useCircleState();
  const saveSetupHabit = useContext(SetupHabitSave);
  const { state, today, ready, dateKey, updateState, saveRoutineItem, updateToday, updateChapterState, saveChapterState, stageWeekReview, toggleRoutineHabit, changeTaskCompletion, sharedTaskPilot, protocolHistorySync, importProtocolHistory, saveSharedTaskChange, saveWeekGoalCompletion, saveSharedHabitChange, saveProtocolChange, sealProtocolForDay, trackLogImprint, saveLogChange, logConflicts, savedLogCopies, resolveLogCopy } =
    useCircleState();
  const writing = useWriting();
  const accountIdentity = useAccountIdentity();
  const greetingName = accountIdentity?.alias.trim() ||
    (getAccountScope().kind === "legacy" ? state.profile.name.trim() : "");
  const writingView = writing ? writing.view : undefined;
  const [accountNoteBusy, setAccountNoteBusy] = useState(false);
  const [accountThoughtBusy, setAccountThoughtBusy] = useState(false);
  const router = useRouter();
  const surveyAnswers = state.profile.profileCase.survey.answers;
  const wakeTime = surveyAnswer(surveyAnswers, "routine-wake");
  const sleepTime = surveyAnswer(surveyAnswers, "routine-sleep");
  const wakeHour = hourFromTime(wakeTime, 7);
  const sleepClockHour = hourFromTime(sleepTime, 0);
  const sleepHour =
    sleepClockHour <= wakeHour ? sleepClockHour + 24 : sleepClockHour;
  const checkInIdleTitle =
    surveyAnswer(surveyAnswers, "checkin-idle-title");
  const checkInNote = surveyAnswer(surveyAnswers, "checkin-note");
  // Clear is a Page action, so it lives in the Header and only while writing.
  const [noteEditing, setNoteEditing] = useState(false);
  const [noteClearSignal, setNoteClearSignal] = useState(0);
  const noteClearedAt = useRef(0);
  const firstNotePlaceholder = nextNotePlaceholder(notePlaceholderPool);
  const [notePlaceholderId, setNotePlaceholderId] = useState(
    firstNotePlaceholder?.id || "",
  );
  // The first-use words greet once; Clear hands the Page back to the rotation.
  //
  // They used to win outright until a note was written, so Clear advanced the
  // pool underneath and the words on screen never changed. Sai: "only for the
  // first time user, it will be prefilled. not the placeholder all the time.
  // now clear button doesnt show creative lines."
  const [noteGreeted, setNoteGreeted] = useState(false);
  const notePlaceholder =
    (!noteGreeted ? firstUsePlaceholder(state, "note", writingView) : "") ||
    notePlaceholderPool.placeholders.find(
      (placeholder) => placeholder.id === notePlaceholderId,
    )?.text ||
    firstNotePlaceholder?.text ||
    "";

  // Pointerdown clears and click is the keyboard path, so one press can call
  // this twice. The second call inside the same press is the same press.
  function clearNote() {
    const now = Date.now();
    if (now - noteClearedAt.current < 500) return;
    noteClearedAt.current = now;
    setNoteGreeted(true);
    setNotePlaceholderId((currentId) =>
      nextNotePlaceholder(notePlaceholderPool, currentId)?.id || currentId,
    );
    setNoteClearSignal((signal) => signal + 1);
  }
  const [greeting, setGreeting] = useState("Hello.");
  const [liveNow, setLiveNow] = useState(() => new Date());
  const { publications } = useChapterPublications(ready);
  const writingPublications = useMemo(() => publications.filter(
    publication => SHOW_WRITING_SPARKS || publication.chapter.kind !== "spark",
  ), [publications]);
  const profileSparkChapters = useMemo(() => {
    const profileId = state.ai.profileId || "local";
    const eligiblePublications = writingPublications
      .map(normalizeChapterPublication)
      .filter(
        (publication) =>
          (publication.targetApp === "note" ||
            publication.targetApp === "thoughts") &&
          (publication.visibility === "public" ||
            publication.audienceProfileId === profileId ||
            publication.audienceProfileId === "local"),
      )
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    return latestPublishedChapters(eligiblePublications);
  }, [writingPublications, state.ai.profileId]);
  const schedulerFacts = useMemo(() => chapterFacts(state), [state]);
  // A republished chapter is offered again, so its finished run must not block
  // it. Dropping the run here keeps that behaviour without teaching the
  // scheduler what a publication is.
  const scheduledRuns = useMemo(() => {
    const runs = { ...state.chapters.runs };
    for (const publication of publications.map(normalizeChapterPublication)) {
      const runId = chapterRunId(publication.chapter);
      if (publicationIsNewerThanRun(publication, runs[runId])) delete runs[runId];
    }
    return runs;
  }, [publications, state.chapters.runs]);
  const scheduledSpark = useMemo(
    () =>
      selectScheduledChapter(profileSparkChapters, scheduledRuns, {
        facts: schedulerFacts,
      }),
    [profileSparkChapters, schedulerFacts, scheduledRuns],
  );
  const [checkInIdleEntering, setCheckInIdleEntering] = useState(false);
  // The Line currently shown as Note's back.
  const [revealedLine, setRevealedLine] = useState<
    { id: string; kind: string; text: string; sub: string } | null
  >(null);
  const [revealedLinePage, setRevealedLinePage] = useState(0);
  // A Line's last Page does not leave on the first swipe. The swipe opens the
  // footer, and the second one — or a reaction — closes it. Sai: "more like a
  // confirm swipe, user may click on it and the page fade, or swipe after the
  // footer show to continue."
  const [lineFeedbackOpen, setLineFeedbackOpen] = useState(false);
  const checkInIdleTimer = useRef<number | null>(null);
  const [checkInApp, setCheckInApp] = useState(0);
  const noteBack = useAppBack<"note" | "line">("note");
  const thoughtBack = useAppBack<"deep" | "quote">("deep");
  const thoughtMode = "deep";
  const [quoteNavigation, setQuoteNavigation] = useState<QuoteNavigation | null>(null);
  const [legacyQuote, setLegacyQuote] = useState<Quote | null>(null);
  const [legacyQuoteError, setLegacyQuoteError] = useState("");
  const [deepThoughtDraft, setDeepThoughtDraft] = useState("");
  const [adminUnlockMode, setAdminUnlockMode] = useState(false);
  const [adminCodeDraft, setAdminCodeDraft] = useState("");
  const [adminUnlockError, setAdminUnlockError] = useState("");
  const [adminUnlocking, setAdminUnlocking] = useState(false);
  const adminCodeInputRef = useRef<HTMLInputElement>(null);
  const [deepThoughtPrompt, setDeepThoughtPrompt] = useState<DeepThoughtPrompt | null>(null);
  const [thoughtChoices, setThoughtChoices] = useState<DeepThoughtPrompt[]>([]);
  const legacyThoughtDrafts = useRef(new Map<string, string>());
  // Only Next question advances this counter. Reading a quote keeps the question.
  const deepThoughtVisits = useRef(0);
  const [thoughtRewarded, setThoughtRewarded] = useState(false);
  const thoughtDraft = deepThoughtDraft;
  useEffect(() => {
    if (deepThoughtPrompt || (writing && writing.status !== "ready")) return;
    const drafts = writing?.drafts.filter(item => item.kind === "deep-thought" && item.content.body.trim()) ?? [];
    const saved = writing?.history.find(item => item.kind === "deep-thought" && item.attribution.day === dateKey && item.source?.question);
    const choices: DeepThoughtPrompt[] = [];
    function add(prompt: DeepThoughtPrompt | null) {
      if (prompt && !choices.some(choice => choice.id === prompt.id || choice.text.trim().toLowerCase() === prompt.text.trim().toLowerCase())) choices.push(prompt);
    }
    for (const entry of saved ? [...drafts, saved] : drafts) {
      const source = entry.source;
      if (source?.questionId && source.question) add({
        id: source.questionId, text: source.question, target: "whatMatters", dateKey: entry.attribution.day,
        source: (["athena", "curiosity", "local-personalized"].includes(source.source || "") ? source.source : "local") as DeepThoughtPrompt["source"],
        preparedAt: entry.startedAt,
      });
      if (choices.length === 2) break;
    }
    const context = writing ? { view: writing.view, curiosity: writing.memory.curiosity || [] } : undefined;
    for (let visit = 0; choices.length < 2 && visit < LOCAL_DEEP_THOUGHTS.length + 2; visit++) {
      const prompt = selectDeepThoughtPrompt(state, dateKey, visit, context);
      if (!prompt) break;
      add(prompt);
    }
    let active = true;
    queueMicrotask(() => {
      if (active && choices.length) {
        setDeepThoughtPrompt(choices[0]);
        setThoughtChoices(choices);
      }
    });
    return () => { active = false; };
  }, [deepThoughtPrompt, writing, state, dateKey]);
  useEffect(() => {
    if (adminUnlockMode) adminCodeInputRef.current?.focus();
  }, [adminUnlockMode]);
  // liveNow already ticks every thirty seconds and the prompt is bucketed by the
  // hour, so this changes through the day without moving under the person.
  // Before a single thought has been sent, the placeholder says what this App
  // is rather than asking a question written for someone who already knows.
  const thoughtPlaceholder = useMemo(
    () =>
      firstUsePlaceholder(state, "thoughts", writingView) ||
      selectThoughtPrompt(state, dateKey, liveNow),
    [dateKey, liveNow, state, writingView],
  );
  const [thoughtSent, setThoughtSent] = useState(false);
  // "clicked" is the button's own success beat; "departing" is the written
  // thought leaving the Page. There is no third state, because the App Box no
  // longer empties and refills itself around a send.
  const [thoughtTransition, setThoughtTransition] = useState<
    "idle" | "clicked" | "departing"
  >("idle");
  const [holdThoughtsAfterSend, setHoldThoughtsAfterSend] = useState(false);
  const [thoughtButtonVisible, setThoughtButtonVisible] = useState(false);
  const thoughtSubmissionLocked = useRef(false);
  const deepWritingActiveMs = useRef(0);
  const deepWritingFocusStartedAt = useRef<number | null>(null);
  const thoughtTextareaRef = useRef<HTMLTextAreaElement>(null);
  const routineBack = useAppBack<"habit" | "yesterday" | "history">("habit");
  const habitMode = routineBack.side;
  const [routineOpen, setRoutineOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [logToolOpen, setLogToolOpen] = useState(false);
  const [selectedTodayDay, setSelectedTodayDay] = useState("");
  const [planningWeek, setPlanningWeek] = useState("");
  const [previousGoals, setPreviousGoals] = useState(false);
  const [todayNoteRequest, setTodayNoteRequest] = useState<{ id: string; serial: number } | null>(null);
  const noteReturnScroll = useRef(0);
  const routineEntryRef = useRef<HTMLButtonElement>(null);
  const routineReturnScroll = useRef(0);
  const previewReturn = useRef<{ button: HTMLButtonElement; scroll: number; fallback?: HTMLButtonElement } | null>(null);
  const restoreTodayPreview = useCallback(() => {
    const source = previewReturn.current;
    if (!source) return false;
    previewReturn.current = null;
    window.requestAnimationFrame(() => {
      const target = source.button.isConnected ? source.button : source.fallback;
      target?.focus({ preventScroll: true });
      window.scrollTo(0, source.scroll);
    });
    return true;
  }, []);
  useEffect(() => {
    const readTool = () => {
      const { hash } = window.location;
      setRoutineOpen(["#routine", "#protocol"].includes(hash));
      setNoteOpen(["#note", "#thoughts"].includes(hash));
      setLogToolOpen(hash === "#log");
      if(hash === '#log' && new URLSearchParams(window.location.search).has('historyGoals')) setPreviousGoals(true);
      if (hash === "#note") setCheckInApp(0);
      if (hash === "#thoughts") setCheckInApp(1);
      if (!hash) restoreTodayPreview();
    };
    queueMicrotask(readTool);
    window.addEventListener("hashchange", readTool);
    window.addEventListener("popstate", readTool);
    return () => {
      window.removeEventListener("hashchange", readTool);
      window.removeEventListener("popstate", readTool);
    };
  }, [restoreTodayPreview]);
  const [newProtocolItemId, setNewProtocolItemId] = useState<string | null>(null);
  const [sealedProtocolDay, setSealedProtocolDay] =
    useState<ProtocolSealView | null>(null);
  const [creatingRoutineItem, setCreatingRoutineItem] = useState(false);
  const [createdRoutineId, setCreatedRoutineId] = useState("");
  const routineAddButton = useRef<HTMLButtonElement>(null);
  useEffect(() => creatingRoutineItem ? holdBodyStill() : undefined, [creatingRoutineItem]);
  useEffect(() => {
    if (!createdRoutineId) return;
    const timer = window.setTimeout(() => setCreatedRoutineId(""), 600);
    return () => window.clearTimeout(timer);
  }, [createdRoutineId]);
  // Sai: "identity edit, only show when i tap on text to edit. default should
  // not show identity. only action and cue." The row opens when anything in it
  // takes focus and closes when focus leaves it altogether.
  const [editingHabitId, setEditingHabitId] = useState<string | null>(null);
  const [clearingRoutineRows, setClearingRoutineRows] = useState<string[]>([]);
  const routineClearTimers = useRef<Record<string, number>>({});
  useEffect(() => () => {
    Object.values(routineClearTimers.current).forEach(window.clearTimeout);
  }, []);
  // A new goal or step takes the cursor the same way a new habit or task does.
  const [newGoalEditorId, setNewGoalEditorId] = useState<string | null>(null);
  const [editingDreamline, setEditingDreamline] = useState(false);
  const [leavingMissionIds, setLeavingMissionIds] = useState<string[]>([]);
  const [fadingMissionIds, setFadingMissionIds] = useState<string[]>([]);
  const taskExitTimers = useRef<
    Record<string, { remove: number }>
  >({});
  const [isLogOpen, setLogOpen] = useState(false);
  const [logPreviewHour, setLogPreviewHour] = useState<number | null>(null);
  const logBack = useAppBack<"today" | "history" | "day">("today");
  const [logHistoryDay, setLogHistoryDay] = useState<string | null>(null);
  const [logSaveError, setLogSaveError] = useState("");
  const logSaving = useRef(false);
  const logMainDraft = useRef({ day: "", expected: "" });
  const logNewMomentDraft = useRef({ day: "", expected: "" });
  const logEditMomentDraft = useRef({ day: "", expected: "" });
  const recordedLogDays = logHistoryDays(state, dateKey);
  const weekBack = useAppBack<"current" | "history" | "week">("current");
  const [historyWeek, setHistoryWeek] = useState<string | null>(null);
  const recordedWeeks = weekHistory(state, dateKey);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const initialRange = useMemo(() => freshTimeRange(), []);
  const [start, setStart] = useState(initialRange.start);
  const [end, setEnd] = useState(initialRange.end);
  const [blockTitle, setBlockTitle] = useState("");
  const [momentsText, setMomentsText] = useState("");
  const [momentHour, setMomentHour] = useState<number | null>(null);
  const [newMoment, setNewMoment] = useState("");
  const [editingMomentKey, setEditingMomentKey] = useState<string | null>(null);
  const [momentDraft, setMomentDraft] = useState("");

  useLayoutEffect(() => {
    sizeTextAreaToContent(thoughtTextareaRef.current);
  }, [thoughtDraft, thoughtMode]);

  useEffect(
    () => () => {
      Object.values(taskExitTimers.current).forEach(({ remove }) => {
        window.clearTimeout(remove);
      });
      Object.values(goalExitTimers.current).forEach(({ remove }) => {
        window.clearTimeout(remove);
      });
    },
    [],
  );

  useEffect(
    () => () => {
      if (checkInIdleTimer.current) {
        window.clearTimeout(checkInIdleTimer.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (
      ready &&
      getAccountScope().kind === "legacy" &&
      (!state.profile.name ||
        !state.profile.age)
    ) {
      router.replace("/os/mirror");
    }
  }, [
    ready,
    router,
    state.profile.age,
    state.profile.name,
  ]);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const now = new Date();
      const name = greetingName;
      if (now.getHours() < CIRCLE_DAY_START_HOUR) {
        setGreeting(`Good evening${name ? `, ${name}` : ""}.`);
      } else if (now.getHours() < 12) {
        setGreeting(`Good morning${name ? `, ${name}` : ""}.`);
      } else if (now.getHours() < 18) {
        setGreeting(`Good afternoon${name ? `, ${name}` : ""}.`);
      } else {
        setGreeting(`Good evening${name ? `, ${name}` : ""}.`);
      }
    });
    return () => {
      active = false;
    };
  }, [dateKey, greetingName]);

  useEffect(() => {
    let timer = 0;
    const refresh = () => {
      window.clearTimeout(timer);
      const now = new Date();
      setLiveNow(now);
      timer = window.setTimeout(refresh, 30_000 - now.getTime() % 30_000);
    };
    const onVisible = () => { if (!document.hidden) refresh(); };
    timer = window.setTimeout(refresh, 30_000 - Date.now() % 30_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const checkInIdleApp = 0;
  const checkInThoughtsApp = 1;
  const checkInJourneyVersion = "manual-check-in-v1";
  const visibleCheckInApp = Math.min(checkInThoughtsApp, checkInApp);

  // The Thoughts App Label has no arrival of its own. It used to fade in on a
  // timer after every page change and every send, so the one word that names
  // the App was the last thing on the Page to settle. Sai: "the top label on
  // both of them, still have animation, remove that." It is simply there.
  const scheduledSparkRun = scheduledSpark
    ? state.chapters.runs[chapterRunId(scheduledSpark)]
    : undefined;
  // One chapter greets the first open of the day; the rest are asked for by
  // pressing Note. It stays while it is being answered, and swiping back to the
  // note puts it aside for good. Anything already put aside never returns here.
  const arrivingSpark =
    ready &&
    !holdThoughtsAfterSend &&
    scheduledSpark &&
    !scheduledSparkRun?.deferredAt &&
    (scheduledSparkRun?.status === "in-progress" ||
      !countChaptersStartedOn(profileSparkChapters, state.chapters.runs, dateKey)
        .total)
      ? scheduledSpark
      : null;
  const profileSparkChapter = arrivingSpark || null;
  const profileSparkPublication = useMemo(() => {
    if (!profileSparkChapter) return null;
    return publications
      .map(normalizeChapterPublication)
      .filter(
        (publication) =>
          (publication.targetApp === "note" ||
            publication.targetApp === "thoughts") &&
          chapterRunId(publication.chapter) === chapterRunId(profileSparkChapter),
      )
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))[0] || null;
  }, [profileSparkChapter, publications]);
  const profileSparkRun = useMemo(() => {
    if (!profileSparkChapter) return null;
    const storedRun = state.chapters.runs[chapterRunId(profileSparkChapter)];
    if (
      profileSparkPublication &&
      publicationIsNewerThanRun(profileSparkPublication, storedRun)
    ) {
      return createChapterRun(profileSparkChapter);
    }
    return (
      storedRun ||
      createChapterRun(profileSparkChapter)
    );
  }, [
    profileSparkChapter,
    profileSparkPublication,
    state.chapters.runs,
  ]);
  const publicationProfileId = state.ai.profileId || "local";
  const thoughtsPublication = selectPendingAppPublication(
    writingPublications,
    "thoughts",
    publicationProfileId,
    state.chapters.runs,
  );
  const pendingHabitPublication = selectPendingAppPublication(
    publications,
    "habit",
    publicationProfileId,
    state.chapters.runs,
  );
  // Routine opens independently of setup. Old setup definitions and runs stay
  // available through explicit Chapter/history paths, outside automatic entry.
  const habitPublication = pendingHabitPublication?.chapter.id === 'habit-building' || pendingHabitPublication?.firstUse ? null : pendingHabitPublication;
  const pendingLogPublication = selectPendingAppPublication(
    publications,
    "log",
    publicationProfileId,
    state.chapters.runs,
  );
  const logPublication = pendingLogPublication?.chapter.id === "log-setup" &&
    questStepStatus("log-setup", state.chapters.runs, { state, publications }).done ? null : pendingLogPublication;
  // A first-use chapter published from Admin stands in place of the compiled
  // setup chapter for its App. Sai authors these; the App must open on what he
  // wrote rather than on what shipped in the bundle.
  const logSetupPublication = selectFirstUsePublication(
    questStepStatus("log-setup", state.chapters.runs, { state, publications }).done ? [] : publications,
    "log",
    publicationProfileId,
    state.chapters.runs,
  );
  // Recover saved answers from completed Habit Building publications without
  // making those setup Chapters a prerequisite for opening Routine.
  const completedHabitSetupPublication = useMemo(
    () =>
      publications
        .map(normalizeChapterPublication)
        .filter(
          (publication) =>
            publication.targetApp === "habit" &&
            publication.chapter.id === "habit-building" &&
            state.chapters.runs[chapterRunId(publication.chapter)]?.status ===
              "completed",
        )
        .sort((left, right) =>
          String(
            state.chapters.runs[chapterRunId(right.chapter)]?.completedAt || "",
          ).localeCompare(
            String(
              state.chapters.runs[chapterRunId(left.chapter)]?.completedAt || "",
            ),
          ),
        )[0] || null,
    [publications, state.chapters.runs],
  );
  const defaultLogEndHour = Math.min(
    CIRCLE_DAY_START_HOUR + 23,
    Math.max(CIRCLE_DAY_START_HOUR, Math.min(wakeHour + 23, sleepHour)),
  );
  const logEndHour = Math.min(
    CIRCLE_DAY_START_HOUR + 23,
    today.timeBlocks.reduce((end, block) => {
      const hour = hourFromTime(block.start, CIRCLE_DAY_START_HOUR);
      return Math.max(end, hour < CIRCLE_DAY_START_HOUR ? hour + 24 : hour);
    }, Math.max(defaultLogEndHour, today.logRange?.endHour ?? defaultLogEndHour)),
  );
  const visibleHours = Array.from(
    { length: Math.max(logEndHour, logToolOpen ? logPreviewHour ?? logEndHour : logEndHour) - CIRCLE_DAY_START_HOUR + 1 },
    (_, index) => CIRCLE_DAY_START_HOUR + index,
  );
  const liveClockHour =
    liveNow.getHours() < CIRCLE_DAY_START_HOUR
      ? liveNow.getHours() + 24
      : liveNow.getHours();
  /* The clock hand is drawn, not measured.
   *
   * It used to be an absolutely positioned line whose `top` was measured off
   * the rendered rows in an effect and held in state. That meant the Log
   * painted once without it and again with it — so the hand was missing for
   * the moment he most wants it. Sai: "when i open the app just to log, i
   * normally scroll to the log and seach for what time currently is. the
   * pointer is never there to indicate, it took a while to load and to point
   * at its time. it better be ready when the log app is loaded."
   *
   * It also carried `transition: top 30s linear` and a `liveHourProgress` that
   * ticked with the seconds, so it crept down the hour forever — Sai: "the
   * indicator is always moving and it did not seem quick."
   *
   * The row already knows whether it is the current hour. So the hand is a
   * child of that row, placed by CSS: correct in the first paint, with no
   * measurement, no observer, no state, and nothing to re-render on a tick. It
   * marks the hour, which is the thing the Log is written in.
   */

  /**
   * Put the review down.
   *
   * It can arrive two ways — standing in Sunday's door, or opened by hand from
   * the Week Page — so putting it down has to close both. The deferral is
   * written onto the run so the door does not simply reopen on the next render,
   * and it is dated like every other, so Sunday offers it again tomorrow if he
   * comes back before the week turns.
   */
  function dismissWeekReview() {
    releasePinnedDoor();
    if (weekReviewRun && weekReviewChapter) {
      deferSplash(weekReviewRun, weekReviewChapter.session);
    }
  }

  /**
   * The greeting, answered or waved away.
   *
   * Either one opens the day: a person who waved it off has been greeted and
   * does not need greeting again at lunchtime.
   */
  /** A chapter opened from a Quest step, saved the way any chapter is. */
  function savePinnedChapterRun(nextRun: ChapterRun) {
    if (nextRun.status === "completed") releasePinnedDoor();
    if (!pinnedChapter) return;
    if (pinnedChapter.id === "day-one") {
      saveDayOneRun(nextRun);
      return;
    }
    if (pinnedChapter.id === 'habit-building') { saveHabitBuildingRun(nextRun); return; }
    updateChapterState(nextRun, (current) =>
      storeChapterRun(current, nextRun, pinnedChapter.session),
    );
  }

  function saveDayOpenRun(nextRun: ChapterRun) {
    if (nextRun.status === "completed") releasePinnedDoor();
    if (!dayOpenChapter) return;
    updateChapterState(nextRun, (current) =>
      storeChapterRun(current, nextRun, dayOpenChapter.session),
    );
  }

  /**
   * The published Log setup, put down for the day.
   *
   * A delivered chapter has no run of its own until it is played, so the
   * deferral is written against the run it would create.
   */
  function dismissLogSetupPublication() {
    releasePinnedDoor();
    if (!logSetupPublication) return;
    const chapter = logSetupPublication.chapter;
    const id = chapterRunId(chapter);
    const run = state.chapters.runs[id] || createChapterRun(chapter);
    deferSplash({ ...run, runId: id }, chapter.session);
  }

  /** Put a sheet down for the rest of the day, keeping what he has answered. */
  function deferSplash(run: ChapterRun | null | undefined, session: string) {
    releasePinnedDoor();
    if (!run) return;
    updateState((current) =>
      storeChapterRun(current, deferChapterRun(run), session),
    );
  }

  // Keep older journeys on their own pages. Once any Day One is complete,
  // newer versions remain available by choice rather than interrupting entry.
  const [finishedDayOneVersion, setFinishedDayOneVersion] = useState<number>();
  const dayOneChapter = finishedDayOneVersion
    ? getPublishedChapter("day-one", finishedDayOneVersion)
    : selectDayOneChapter(publishedChapters, state.chapters.runs);
  const dayOneRun = useMemo(() => {
    if (!dayOneChapter) return null;
    return (
      state.chapters.runs[chapterRunId(dayOneChapter)] ||
      createChapterRun(dayOneChapter)
    );
  }, [dayOneChapter, state.chapters.runs]);
  // Week setup remains available through explicit chapter entry.
  const weekSetupChapter = getPublishedChapter("week-setup");

  const weekSetupRun = useMemo(() => {
    if (!weekSetupChapter) return null;
    const stored = state.chapters.runs[chapterRunId(weekSetupChapter)];
    if (stored) return stored;
    // The quality he already named arrives filled in, so day two asks for the
    // parts of him that are still blank rather than for all four again.
    const him = currentCharacter(state);
    const timestamp = new Date().toISOString();
    const seeds = (him?.traits || []).flatMap((entry) => {
      const key = `character-${entry.dimension}`;
      const page = weekSetupChapter.pages.find((item) => item.answerKey === key);
      if (!page) return [];
      return [
        {
          pageId: page.id,
          answerKey: key,
          value: entry.trait,
          displaySnapshot: entry.trait,
          answeredAt: timestamp,
          changedAt: timestamp,
        },
      ];
    });
    return createChapterRun(weekSetupChapter, seeds);
  }, [state, weekSetupChapter]);
  /**
   * The review, opened by hand on a Sunday rather than sprung on him.
   *
   * A week is reviewed on the day it ends, and a review nobody asked for at the
   * end of a long Sunday is a review that gets skipped. So it waits behind a
   * button on that Sunday, and because the strip carries the Sunday just gone,
   * a week missed can still be reviewed the following one. Sai: "if than i
   * forgot to review on that day, next week that sunday would be available and
   * review to pivot the week."
   */
  const weekReviewChapter = getPublishedChapter("week-review");
  const finishingWeekReview = useRef(false);
  const [failedWeekReview, setFailedWeekReview] = useState<ChapterRun | null>(null);
  /* A door the Workshop asked to see.
   *
   * A thing on this device rather than a thing about him, so it is read from
   * the browser rather than the state. Read during render behind the same
   * client check the splash uses — never in an effect, or the App would paint
   * once without it and again with it. */
  const onTheClient = useSyncExternalStore(subscribeToClient, onClient, onServer);
  // Held in state rather than re-read, so letting go of a pin re-renders. The
  // browser is asked once, when the client arrives.
  const [pinLetGo, setPinLetGo] = useState(false);
  const pinned = onTheClient && !pinLetGo ? readPinnedDoor() : null;
  // A ticked goal on its way off the Page, and the timers that carry it there.
  const [leavingGoalIds, setLeavingGoalIds] = useState<string[]>([]);
  const [fadingGoalIds, setFadingGoalIds] = useState<string[]>([]);
  const goalExitTimers = useRef<Record<string, { remove: number }>>({});
  /**
   * The review of one week, resumed rather than restarted.
   *
   * This built a fresh run on every render and depended on `state`, so the
   * moment a page was answered the run was stored, the state changed, the memo
   * ran again and handed back a brand-new run sitting on the cover. Every
   * forward swipe was undone by the save that followed it. Sai: "i cannot
   * start the review session in sunday week. i cannot swipe pass the cover
   * screen."
   *
   * The run is keyed by the week it reads, not just by the chapter's version,
   * because a review happens again every Sunday and each week's answers are
   * their own sheet. A stored sheet for this week is picked up where he left
   * it; a week with none starts fresh.
   */
  // A review opens only by choice from the Week Page or Workshop.
  const weekJustEnded = weekStartKey(dateKey);
  /* Pinned from the Workshop counts as a third way in, or the sheet would have
     nothing to read on any day that is not a Sunday evening. */
  const weekBeingReviewed =
    (pinned === "week-review" || pinnedChapterId(pinned) === "week-review" ? weekJustEnded : "");
  const weekReviewRunId = weekReviewChapter && weekBeingReviewed
    ? `${chapterRunId(weekReviewChapter)}:${weekBeingReviewed}`
    : "";
  const weekReviewRun = useMemo(() => {
    if (!weekReviewChapter || !weekBeingReviewed) return null;
    const stored = state.chapters.runs[weekReviewRunId];
    if (stored) return stored;
    // The goal of the week being read is seeded in, so the Page can say what
    // the week was for instead of asking him to remember.
    const goal = weekGoals(state, weekBeingReviewed)[0];
    const page = weekReviewChapter.pages.find((item) => item.id === "what-it-was-for");
    const timestamp = new Date().toISOString();
    const seeds = goal?.text && page
      ? [
          {
            pageId: page.id,
            answerKey: "week-just-gone",
            value: goal.text,
            displaySnapshot: goal.text,
            answeredAt: timestamp,
            changedAt: timestamp,
          },
        ]
      : [];
    return { ...createChapterRun(weekReviewChapter, seeds), runId: weekReviewRunId };
  }, [state, weekBeingReviewed, weekReviewChapter, weekReviewRunId]);
  /**
   * The day's greeting: the door on an ordinary morning.
   *
   * Keyed by the day it greets, the way the review is keyed by the week it
   * reads. Yesterday's answers were yesterday's; today starts blank rather
   * than resuming a week-old sheet. What the day is already for is seeded in,
   * so the Page can say it instead of asking him to remember.
   */
  const dayOpenChapter = getPublishedChapter("day-open");
  const dayOpenRunKey = dayOpenRunId(dayOpenChapter, dateKey);
  const dayOpenRun = useMemo(() => {
    if (!dayOpenChapter) return null;
    const stored = state.chapters.runs[dayOpenRunKey];
    if (stored) return stored;
    const timestamp = new Date().toISOString();
    const goal = weekGoals(state, weekStartKey(dateKey))[0];
    // A blank is filled by name, so it does not need a Page of its own — it is
    // the chapter's words asking for something the App already knows.
    const seed = (answerKey: string, value: string) => {
      if (!value) return [];
      return [
        {
          pageId: dayOpenChapter.pages[0]?.id || "",
          answerKey,
          value,
          displaySnapshot: value,
          answeredAt: timestamp,
          changedAt: timestamp,
        },
      ];
    };
    return {
      ...createChapterRun(dayOpenChapter, [
        ...seed("day-greeting", greeting),
        ...seed("week-goal", goal?.text || ""),
      ]),
      runId: dayOpenRunKey,
    };
  }, [dateKey, dayOpenChapter, dayOpenRunKey, greeting, state]);

  const logSetupChapter = getPublishedChapter("log-setup");
  const habitBuildingChapter = getPublishedChapter("habit-building");
  // One transient completed frame reuses the shared player without claiming
  // that Habit Building was answered. Saved setup runs remain separate.
  const { definition: activeHabitChapter, run: activeHabitRun } = useMemo(routineFrame, []);
  const managedRows=plannedDayItems(state,dateKey,dateKey);
  const managedPlans=state.routinePlans || [];
  const habits = Object.values(state.habits.definitions)
    .flatMap(habit=>{
      if(!managedPlans.some(p=>p.kind==='habit'&&p.itemId===habit.id))return [habit];
      const row=managedRows.find(r=>r.kind==='habit'&&r.id===habit.id);
      return row?[{...habit,action:row.text,text:row.text,cue:row.cue,schedule:{mode:'ongoing',start:dateKey,end:null,days:null}}]:[];
    })
    .filter((habit) =>
      clearingRoutineRows.includes(`habit:${habit.id}`) ||
      (habit.status === "active" && Boolean(habit.text.trim()) && routineHabitVisible(state, habit, dateKey)),
    )
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt));
  useEffect(() => {
    const publication = completedHabitSetupPublication;
    if (!ready || !publication) return;
    const runId = chapterRunId(publication.chapter);
    const completedRun = state.chapters.runs[runId];
    if (!completedRun || completedRun.status !== "completed") return;
    if (
      Object.values(state.habits.definitions).some(
        (habit) => habit.setupRunId === completedRun.runId,
      )
    ) {
      return;
    }

    const starter = Object.values(state.habits.definitions)
      .filter((habit) => habit.status === "active")
      .sort((left, right) => left.createdAt.localeCompare(right.createdAt))[0];
    // A later edit is the person's own work. Only repair a starter that still
    // predates setup, or create the row if setup has no starter to finish.
    if (
      starter &&
      completedRun.completedAt &&
      starter.updatedAt > completedRun.completedAt
    ) {
      return;
    }

    updateState((current) => {
      const latestRun = current.chapters.runs[runId];
      if (!latestRun || latestRun.status !== "completed") return current;
      return applyHabitBuildingCompletion(
        current,
        publication.chapter,
        latestRun,
      );
    });
  }, [
    completedHabitSetupPublication,
    ready,
    state.chapters.runs,
    state.habits.definitions,
    updateState,
  ]);
  const habitCompletion = (habitId: string, key = dateKey) =>
    state.habits.completions[`${key}:${habitId}`];
  const oneTimeTasks = Object.values(state.tasks.items)
    .flatMap(task=>{
      if(!managedPlans.some(p=>p.kind==='task'&&p.itemId===task.id))return [task];
      const row=managedRows.find(r=>r.kind==='task'&&r.id===task.id);
      return row?[{...task,text:row.text,cue:row.cue,schedule:{mode:'ongoing',start:dateKey,end:null,days:null}}]:[];
    })
    .map(task => task.schedule && task.schedule.mode !== 'once' && state.tasks.completions?.[`${dateKey}:${task.id}`]?.completed
      ? { ...task, status: 'completed' as const } : task)
    .filter(task => scheduleActive(task.schedule, dateKey))
    .filter(
      (task) => task.status === "open" || leavingMissionIds.includes(task.id) || clearingRoutineRows.includes(`task:${task.id}`),
    )
    // A step under a goal he has called done is carried by the goal, so Routine
    // stops asking for it. It is not deleted: reopening the goal brings it back.
    .filter((task) => !taskIsUnderDoneGoal(state, task.id))
    // Today's tasks are today's steps, plus whatever was written straight into
    // Routine. A step planned for Thursday is not something to do today, and
    // showing it would put the whole week in front of him every morning. Sai:
    // "So the task in routine app will be act as a daily task for that day."
    .filter((task) => {
      const step = goalStepForTask(state, task.id);
      if (!step) return true;
      return !step.dateKey || step.dateKey === dateKey;
    })
    .sort((left, right) => left.createdAt.localeCompare(right.createdAt));
  // Today keeps its Undo controls. Past days read the same completion records
  // without exposing correction actions or rewriting their original wording.
  const yesterdayKey = previousDateKey(dateKey);
  const historyRecords = habitHistoryDates(state, dateKey)
    .map((day) => habitHistoryRecord(state, day))
    .filter((record) => record.total > 0);
  const todaySoFar = dayRecord(state, dateKey);
  const todayHabitWording = new Map(habitHistoryRecord(state, dateKey).habits.map((habit) => [habit.id, habit]));

  // Habit leads this App Box and Protocol is one swipe across. Habits and Tasks
  // are what Sai touches most; a protocol is a stretch of days he does not need
  // in front of him every time he opens the app.
  // The version changes with the order: a saved index from the old arrangement
  // would land on the wrong Page, and a new version returns to page zero.
  const habitAppVersion = ROUTINE_APP_VERSION;
  const habitAppIndex = appSessionIndex(
    state,
    "today-habit",
    habitAppVersion,
  );
  const protocol: ProtocolView = protocolToday(state, dateKey);
  const protocolRun = activeProtocolRun(state);
  const phaseRecords = protocolPhaseRecords(state);
  const olderProtocolIds = protocolHistorySync
    ? protocolHistoryImportIds(state.protocol).filter(id => protocolHistorySync.approved.includes(id)) : [];

  useEffect(() => {
    const editorId = newProtocolItemId || newGoalEditorId;
    if (!editorId) return;
    const editor = document.querySelector<HTMLTextAreaElement>(
      `[data-inline-editor-id="${editorId}"]`,
    );
    editor?.focus();
  }, [
    habits.length,
    newGoalEditorId,
    newProtocolItemId,
    oneTimeTasks.length,
  ]);
  const logSetupRun = useMemo(() => {
    if (!logSetupChapter) return null;
    const stored = state.chapters.runs[chapterRunId(logSetupChapter)];
    if (stored) return stored;
    const timestamp = new Date().toISOString();
    const seedAnswers = logSetupChapter.pages.flatMap((page) => {
      if (!page.answerKey) return [];
      const value = surveyAnswer(surveyAnswers, page.answerKey);
      if (!value) return [];
      return [
        {
          pageId: page.id,
          answerKey: page.answerKey,
          value,
          displaySnapshot: value,
          answeredAt: timestamp,
          changedAt: timestamp,
        },
      ];
    });
    return createChapterRun(logSetupChapter, seedAnswers);
  }, [logSetupChapter, state.chapters.runs, surveyAnswers]);
  const activeDreamline = currentDreamline(state, liveNow) as DreamlineRecord | null;
  const pastDreamlines = dreamlineRecords(state, liveNow).filter(
    (record) => record.status === "concluded",
  ) as DreamlineRecord[];
  // Three Pages, not six, and the third only once the steps are saved.
  // Sai: "setup, having, being, doing, and income all should be in the same
  // page. Next page, Steps now, tomorrow, and next day, all should be in the
  // same page. after saving that, only then we may proceed to doing the actual
  // living."
  const dreamlineProgressView = dreamlineProgress(activeDreamline) as DreamlineProgressView | null;
  const dreamlineStrategyView = dreamlineStrategy(activeDreamline) as DreamlineStrategyLine[];
  // Sai: "after continue, leads to idle app ... and we will have edit button
  // somewhere, and it will reveal The Dream and Steps if needed." So the sheets
  // are not Pages he swipes past every day; they are what Edit opens.
  const dreamlineEditing = editingDreamline || !dreamlineProgressView;
  // Log is one Page again. The Dreamline moved into the Routine box, where it
  // sits after Protocol: the small daily, the weekly reset, the big goal.
  // Two Pages: the day, then the week. Sai: "week app should be the second page
  // of the log."
  //
  // The week belongs to the Log rather than to Reflect because planning a week
  // is the same act as logging a day, one size up — Reflect is for reading, and
  // he never read it there.
  const logAppVersion = "log-week-v3";
  const logAppMaxIndex = 1;
  // Eight for the strip — last Sunday at its head, so the week that ended is
  // still reachable on the Monday after it.
  const logWeekDays = Array.from({ length: 8 }, (_, index) => weekDaySummary(state, shiftDay(planningWeek || weekStartKey(dateKey), index - 1), dateKey));
  // The week the Log is showing, and the goal every day of it is under. The
  // week key is worked out here rather than inside the goal model: the Circle
  // week is defined in `week-app-model.js`, which reads the state the goal
  // model writes, so that dependency has to run one way.
  // An unnamed day is still a day of the week. Sai: "Log day should be the day
  // of from the week, monday tuesday, market day, exam day etc." So the
  // placeholder is the weekday itself rather than a compliment about it, and
  // writing over it is how a Tuesday becomes market day.
  const logTodayName =
    logWeekDays.find((day) => day.isToday)?.name || "Today";
  // The week being planned, which is the week he is in until Sunday evening.
  const logWeekKey = planningWeek || weekStartKey(dateKey);
  const logWeekGoals = weekGoals(state, logWeekKey);
  const logWeekGoal = logWeekGoals[0] || null;
  // A future day can be chosen here, unlike on the reading surface: this Page
  // is for planning the week, so Thursday has to be reachable before Thursday.
  const [logChosenDayKey, setLogChosenDayKey] = useState(dateKey);
  const logChosenDay =
    logWeekDays.find((day) => day.dateKey === logChosenDayKey) ||
    logWeekDays.find((day) => day.dateKey === dateKey) ||
    logWeekDays[0];

  /**
   * A chapter opened by name, from a Quest step.
   *
   * Sai: "all those chapters will be process on splash screen." A Quest step
   * is the same chapter it always was, in the same sheet every other chapter
   * arrives in — so this is the door holding one by name rather than a second
   * way of reading a chapter.
   *
   * Its run is the chapter's own, so a step answered here counts everywhere:
   * in the Quest's progress, in the setup gates, in the record.
   */
  const pinnedId = pinnedChapterId(pinned);
  const retiredDayOne = isImprintOnboardingPilot() && (pinned === "day-one" || pinnedId === "day-one");
  const pinnedCandidate = retiredDayOne ? undefined : getPublishedChapter(pinnedId || "");
  const pinnedStepDone = Boolean(pinnedCandidate && questStepStatus(pinnedCandidate.id, state.chapters.runs, { state, publications }).done);
  const pinnedChapter = pinnedStepDone ? null : pinnedCandidate;
  // Chosen setup/review chapters use their existing seeded runs and domain
  // handlers, just as explicit Workshop doors do.
  const pinnedSetupDoor = pinnedChapter &&
    ["day-one", "week-setup", "log-setup", "week-review", "day-open"].includes(pinnedChapter.id)
      ? pinnedChapter.id : null;
  useEffect(() => {
    if (!ready || !pinnedStepDone) return;
    clearPinnedDoor();
  }, [ready, pinnedStepDone]);
  const pinnedChapterRun = useMemo(() => {
    if (!pinnedChapter) return null;
    return (
      state.chapters.runs[chapterRunId(pinnedChapter)] ||
      createChapterRun(pinnedChapter)
    );
  }, [pinnedChapter, state.chapters.runs]);

  const doorKind = pinnedChapter ? pinnedSetupDoor || "chapter" : retiredDayOne || pinnedId ? null : pinned;

  useEffect(() => {
    if (!launch || !ready || !onTheClient || window.location.pathname !== "/os") return;
    const { hash, search } = window.location;
    if (["#routine", "#protocol", "#note", "#thoughts", "#log"].includes(hash)) {
      router.replace(`/os/today${search}${hash}`);
    } else if (!doorKind) {
      router.replace("/os/home");
    }
  }, [doorKind, launch, onTheClient, ready, router]);

  /** A pinned door is let go the moment its sheet is answered or put down. */
  function releasePinnedDoor() {
    if (!pinned) return;
    clearPinnedDoor();
    setPinLetGo(true);
  }

  /**
   * The week's goals, and the one just ticked on its way out.
   *
   * A finished goal leaves the Page the way a finished task leaves Routine:
   * it stays put long enough to undo an accidental press, then goes. Sai:
   * "completing the goal would make it disappear after a delay, just like the
   * routine task." What it achieved is kept — `toggleGoal` stamps
   * `completedAt` — and `weekGoalsDone` is what the flip side will read.
   */

  // A goal and a step both arrive empty and take the cursor, the same way a new
  // habit or task does — writing is the point, so nothing asks twice.
  function addGoalToWeek(weekKey: string) {
    const id = `goal-${sharedTaskPilot ? crypto.randomUUID() : Date.now()}`;
    updateState((current) => addWeekGoal(current, weekKey, id).state);
    setNewGoalEditorId(id);
    return id;
  }

  function addStepToGoal(goalId: string, dateKey: string) {
    if (dateKey < getDateKey()) return;
    const stepId = sharedTaskPilot ? `step-${crypto.randomUUID()}` : "";
    let editorId = "";
    updateState((current) => {
      const added = addGoalStep(current, goalId, addTask, stepId, undefined, dateKey);
      editorId = added.taskId;
      const next = added.state as CircleState;
      const task = next.tasks.items[editorId];
      if (!sharedTaskPilot || !task) return next;
      return { ...next, tasks: { ...next.tasks, items: { ...next.tasks.items,
        [editorId]: { ...task, sharedTaskRevision: 0, sharedTaskDraft: true },
      } } };
    });
    // The step is a Routine task, and Routine has a row for that same task, so
    // the Week's row answers to a name of its own. Sai: "make it directly
    // editable in the week app rather than directing to routine app."
    if (editorId) setNewGoalEditorId(weekStepEditorId(editorId));
  }

  // A row opened and left blank goes when you look away, the same way an
  // unwritten habit or task does.
  function finishGoalEdit(goalId: string) {
    updateState((current) => finishWeekGoalEdit(current, goalId, archiveTask));
    setNewGoalEditorId((current) => (current === goalId ? null : current));
  }

  function finishStepEdit(stepId: string) {
    const taskId = state.goals.steps[stepId]?.taskId;
    if (!taskId) return;
    const editorId = weekStepEditorId(taskId);
    saveSharedTaskChange(taskId, current => discardEmptyTask(current, taskId));
    setNewGoalEditorId((current) => (current === editorId ? null : current));
  }

  const logAppIndex = previousGoals ? 1 : Math.min(
    appSessionIndex(state, "today-log", logAppVersion),
    logAppMaxIndex,
  );
  const dreamlineIncomeView = dreamlineIncome(activeDreamline);

  useEffect(() => {
    updateState((current) => concludeExpiredDreamlines(current, liveNow));
  }, [liveNow, state.dreamlines.records, updateState]);

  function saveLogAppIndex(index: number) {
    updateState((current) =>
      setAppSessionIndex(current, "today-log", logAppVersion, index),
    );
  }

  function beginDreamline(months: number, monthlyExpensesCents: number, currency: string) {
    const result = startDreamline(state, { months, monthlyExpensesCents, currency });
    if (result.error || !result.record) return result.error || "The Dreamline could not begin.";
    // Land on the dream sheet, which is where the newly begun Dreamline is
    // actually filled in.
    const next = setAppSessionIndex(
      result.state,
      "today-log",
      `log-dreamline-v2:${result.record.id}:planning`,
      1,
    );
    updateState(() => next);
    return "";
  }

  function saveDreamlineSetup(months: number, monthlyExpensesCents: number, currency: string) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = updateDreamlineSetup(state, activeDreamline.id, {
      months,
      monthlyExpensesCents,
      currency,
    });
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  function saveDreamlineLine(
    value: {
      category: DreamlineCategory;
      text: string;
      convertedDoing: string;
      costCents: number;
      cadence: "monthly" | "one-time";
    },
    itemId?: string,
  ) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = saveDreamlineItem(state, activeDreamline.id, value, {
      ...(itemId ? { id: itemId } : {}),
    });
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  function starDreamlineLine(item: DreamlineItem, starred: boolean) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = setDreamlineStarred(
      state,
      activeDreamline.id,
      item.id,
      starred,
    );
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  // Leaving the editor. The sheet is where the dream and its money are set;
  // the steps are written on the Page that shows them. Committing the steps
  // still happens here, quietly, because it is what turns a plan into
  // something the day can ask for — it just no longer needs its own Page.
  function closeDreamlineEditor() {
    if (activeDreamline) {
      const result = commitDreamlineSteps(state, activeDreamline.id);
      if (!result.error) updateState(() => result.state);
    }
    setEditingDreamline(false);
  }

  // Both ways. A step taken by accident has to be givable back, or the Page
  // punishes a mis-tap with a plan that is permanently wrong.
  function tickDreamlineStep(itemId: string, step: DreamlineStep, done = true) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = setDreamlineStepDone(state, activeDreamline.id, itemId, step, done);
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  function saveDreamlineStep(itemId: string, step: DreamlineStep, value: string) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = updateDreamlineStep(
      state,
      activeDreamline.id,
      itemId,
      step,
      value,
    );
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  // The ladder goes on. Sai: "after the last step, there has to be a quiet
  // option to add on next step, and continuously."
  function addDreamlineStepToItem(itemId: string, value: string) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = addDreamlineStep(state, activeDreamline.id, itemId, value);
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  // Arriving is its own fact, not the last tick. Sai: "we need a way to
  // indicate we have reached it."
  function markDreamlineReached(itemId: string, reached: boolean) {
    if (!activeDreamline) return "Begin the Dreamline first.";
    const result = setDreamlineReached(state, activeDreamline.id, itemId, reached);
    if (!result.error) updateState(() => result.state);
    return result.error;
  }

  function closeRoutineCreatePanel() {
    setCreatingRoutineItem(false);
    window.requestAnimationFrame(() => routineAddButton.current?.focus({ preventScroll: true }));
  }

  const earlierRoutineDraft = creatingRoutineItem ? Object.values(state.habits.definitions).find(habit =>
    (habit.status === "draft" || (habit.status === "active" && !habit.text.trim())) &&
    Boolean(habit.action || habit.cue || habit.identity)) : undefined;

  function changeHabitDraft(id: string, parts: { action?: string; cue?: string; identity?: string }) {
    updateState(current => {
      const next = updateHabitDefinitionDraft(current, id, parts) as CircleState;
      const habit = next.habits.definitions[id];
      if (!sharedTaskPilot || habit?.sharedHabitRevision === undefined) return next;
      return { ...next, habits: { ...next.habits, definitions: { ...next.habits.definitions,
        [id]: { ...habit, sharedHabitDraft: true },
      } } };
    });
  }

  function changeHabit(id: string, text: string) {
    changeHabitDraft(id, { action: text });
  }

  // The anchor is the third of the three, and the one people skip. It is written
  // in the row like the other two rather than only set once in the setup. Sai:
  // "all 3 of them, including identity, editable on tap."
  function changeHabitCue(id: string, text: string) {
    changeHabitDraft(id, { cue: text });
  }

  // The identity is why the habit is worth keeping: "read 1 page after dinner"
  // is what he does, "I am a reader" is what it makes him. It is written while
  // the habit is being made and then gets out of the way, until the habit is
  // done for the day and it is the only thing the row says.
  function changeHabitIdentity(id: string, text: string) {
    changeHabitDraft(id, { identity: text });
  }

  function finishHabitEdit(id: string, leavingRow = false) {
    if (id === setupHabitId && saveSetupHabit) {
      const habit = state.habits.definitions[id];
      if (!habit || (!leavingRow && !habit.action.trim())) return;
      const committed = discardEmptyHabit(updateHabitDefinition(state, id, habit.action), id).habits.definitions[id];
      if (!committed.action.trim()) {
        saveSetupHabit({ ...habit, status: "archived" });
      } else saveSetupHabit({ ...committed, status: committed.status === "archived" ? "archived" : "active" });
      return;
    }
    saveSharedHabitChange(id, (current) => {
      const habit = current.habits.definitions[id];
      if (!habit) return current;
      if (sharedTaskPilot && habit.sharedHabitRevision !== undefined && !habit.sharedHabitDraft) return current;
      // Moving among the three fields must not discard an unnamed draft.
      // Only leaving the whole row may archive a cleared, previously saved habit.
      if (!leavingRow && !habit.action.trim()) return current;
      if (sharedTaskPilot && habit.sharedHabitRevision && !habit.action.trim() && leavingRow) {
        return archiveHabitDefinition(current, id);
      }
      return discardEmptyHabit(
        updateHabitDefinition(current, id, habit.action || ""),
        id,
      );
    });
  }

  function changeTask(id: string, text: string) {
    updateState(current => {
      const next = updateTask(current, id, text) as CircleState;
      const task = next.tasks.items[id];
      if (!sharedTaskPilot || task?.sharedTaskRevision === undefined) return next;
      return { ...next, tasks: { ...next.tasks, items: { ...next.tasks.items,
        [id]: { ...task, sharedTaskDraft: true },
      } } };
    });
  }

  function retainClearingRoutineRow(key: string) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (routineClearTimers.current[key]) return;
    setClearingRoutineRows((rows) => [...rows, key]);
    routineClearTimers.current[key] = window.setTimeout(() => {
      setClearingRoutineRows((rows) => rows.filter((row) => row !== key));
      delete routineClearTimers.current[key];
    }, 300);
  }

  function clearHabit(id: string) {
    retainClearingRoutineRow(`habit:${id}`);
    const habit = state.habits.definitions[id];
    if (id === setupHabitId && saveSetupHabit && habit) saveSetupHabit({ ...habit, status: "archived" });
    else saveSharedHabitChange(id, current => archiveHabitDefinition(current, id));
    setEditingHabitId((current) => current === id ? null : current);
  }

  function clearTask(id: string) {
    retainClearingRoutineRow(`task:${id}`);
    clearTaskExit(id);
    setLeavingMissionIds((ids) => ids.filter((item) => item !== id));
    setFadingMissionIds((ids) => ids.filter((item) => item !== id));
    saveSharedTaskChange(id, current => archiveTask(current, id));
  }

  function finishTaskEdit(id: string) {
    saveSharedTaskChange(id, current => discardEmptyTask(current, id));
  }

  function toggleHabit(id: string) {
    toggleRoutineHabit(id);
  }

  function clearTaskExit(id: string) {
    const existingTimers = taskExitTimers.current[id];
    if (existingTimers) {
      window.clearTimeout(existingTimers.remove);
      delete taskExitTimers.current[id];
    }
  }

  // Undo while the row is still on the Page. A task finished by accident should
  // not be a one-way door just because it has started leaving.
  function reopenFinishedTask(id: string) {
    clearTaskExit(id);
    setLeavingMissionIds((ids) => ids.filter((missionId) => missionId !== id));
    setFadingMissionIds((ids) => ids.filter((missionId) => missionId !== id));
    changeTaskCompletion(id, false);
  }

  // Goals and tasks save directly, fade immediately, then release their row.
  function finishWeekGoal(id: string) {
    const goal = state.goals?.items?.[id];
    const wasDone = goal?.status === "done";
    saveWeekGoalCompletion(id, !wasDone);
    const timers = goalExitTimers.current[id];
    if (timers) {
      window.clearTimeout(timers.remove);
      delete goalExitTimers.current[id];
    }
    if (wasDone) {
      // Unticked: it stays, and nothing is leaving.
      setLeavingGoalIds((ids) => ids.filter((goalId) => goalId !== id));
      setFadingGoalIds((ids) => ids.filter((goalId) => goalId !== id));
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLeavingGoalIds((ids) => [...new Set([...ids, id])]);
    setFadingGoalIds((ids) => [...new Set([...ids, id])]);
    const remove = window.setTimeout(() => {
      setLeavingGoalIds((ids) => ids.filter((goalId) => goalId !== id));
      setFadingGoalIds((ids) => ids.filter((goalId) => goalId !== id));
      delete goalExitTimers.current[id];
    }, 300);
    goalExitTimers.current[id] = { remove };
  }

  function finishTask(id: string, origin: TaskOrigin) {
    const task = state.tasks.items[id];
    if (!task || !task.text.trim()) return;
    if (task.status === "completed" || state.tasks.completions?.[`${dateKey}:${id}`]?.completed) {
      reopenFinishedTask(id);
      return;
    }
    clearTaskExit(id);
    changeTaskCompletion(id, true, origin);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLeavingMissionIds((ids) => [...new Set([...ids, id])]);
    // Match the Habit handoff: respond/fade for 300ms, then release the row
    // so the shared frame can settle. Completion evidence is already saved.
    setFadingMissionIds((ids) => [...new Set([...ids, id])]);
    const remove = window.setTimeout(() => {
      setLeavingMissionIds((ids) => ids.filter((missionId) => missionId !== id));
      setFadingMissionIds((ids) => ids.filter((missionId) => missionId !== id));
      delete taskExitTimers.current[id];
    }, 300);
    taskExitTimers.current[id] = { remove };
  }

  // Retain the shared swipe session and its saved page index.
  function saveHabitAppIndex(index: number) {
    if (index !== 0) setCreatedRoutineId("");
    updateState((current) =>
      setAppSessionIndex(current, "today-habit", habitAppVersion, index),
    );
  }

  function startProtocol() {
    updateState((current) => {
      const started = startProtocolDraft(current);
      return started.state;
    });
  }

  function addProtocolTerm(kind: "non-negotiable" | "negotiable") {
    if (!protocolRun) return;
    const id = freshInlineEditorId("pitem");
    void saveProtocolChange(protocolRun.id, (current) =>
      addProtocolItem(current, protocolRun.id, kind, id).state,
    );
    setNewProtocolItemId(id);
  }

  function changeProtocolTerm(itemId: string, text: string) {
    if (!protocolRun) return;
    updateState((current) => updateProtocolItem(current, protocolRun.id, itemId, text));
  }

  function finishProtocolTermEdit(itemId: string, text?: string) {
    if (!protocolRun) return;
    const editedDay = getDateKey();
    void saveProtocolChange(protocolRun.id, current => {
      const next = text === undefined ? current : updateProtocolItem(current, protocolRun.id, itemId, text, editedDay);
      return discardEmptyProtocolItem(next, protocolRun.id, itemId);
    });
    setNewProtocolItemId((current) => (current === itemId ? null : current));
  }

  function completeProtocolToday() {
    if (!protocol || !protocol.keptAll || protocol.sealed) return;
    const seal: ProtocolSealView = {
      runId: protocol.run.id,
      dateKey,
      day: protocol.day,
      totalDays: protocol.run.days,
      phaseName: protocol.run.name,
      terms: [...protocol.nonNegotiable, ...protocol.negotiable]
        .filter((item) => item.completed)
        .map((item) => ({
          id: item.id,
          text: item.text,
          kind: item.kind,
        })),
    };
    void sealProtocolForDay(seal.runId, dateKey).then(saved => { if (saved) setSealedProtocolDay(seal); });
  }

  function changeHabitAppPage(index: number) {
    if (!sealedProtocolDay) {
      saveHabitAppIndex(index);
      return;
    }
    if (index === 1) return;
    setSealedProtocolDay(null);
    // The transient Page occupies the Protocol slot. Forward closes onto the
    // Protocol home/front at index one; backward returns to Routine at zero.
    saveHabitAppIndex(index > 1 ? 1 : 0);
  }

  function openRoutineTool(index: number) {
    routineReturnScroll.current = window.scrollY;
    saveHabitAppIndex(index);
    window.location.hash = index ? "protocol" : "routine";
    setRoutineOpen(true);
    window.scrollTo(0, 0);
  }

  function openNoteTool() {
    openWritingTool(0);
  }

  function openWritingTool(index: number) {
    noteReturnScroll.current = window.scrollY;
    noteBack.reset("note");
    setCheckInApp(index);
    window.location.hash = index ? "thoughts" : "note";
    setNoteOpen(true);
    window.scrollTo(0, 0);
  }

  function openLogTool(index: number) {
    setPreviousGoals(false);
    if (index === 0) setPlanningWeek('');
    setLogPreviewHour(null);
    if (isLogOpen) {
      resetLogForm();
      setLogOpen(false);
    }
    saveLogAppIndex(index);
    logBack.reset("today");
    weekBack.reset("current");
    if (index === 1) setLogChosenDayKey(dateKey);
    window.location.hash = "log";
    setLogToolOpen(true);
    window.scrollTo(0, 0);
  }

  function openTodayPreview(tool: TodayTool, button: HTMLButtonElement) {
    previewReturn.current = { button, scroll: window.scrollY };
    switch (tool) {
      case "note": setTodayNoteRequest(null); openNoteTool(); break;
      case "thoughts":
        if (thoughtChoices[0]) selectTodayThought(thoughtChoices[0]);
        openWritingTool(checkInThoughtsApp);
        break;
      case "routine": openRoutineTool(0); break;
      case "protocol": openRoutineTool(1); break;
      case "log": openLogTool(0); break;
      case "week": {
        const day = selectedTodayDay || dateKey;
        setPlanningWeek(weekStartKey(day)); openLogTool(1); setLogChosenDayKey(day); break;
      }
    }
  }

  function changeWritingAppPage(nextIndex: number) {
    if (noteLineActive) {
      setRevealedLinePage(nextIndex);
      return;
    }
    if (nextIndex !== checkInThoughtsApp) {
      concealThoughtButton();
      setHoldThoughtsAfterSend(false);
    }
    setCheckInApp(nextIndex);
    updateState(current => setAppSessionIndex(current, "today-checkin", checkInJourneyVersion, nextIndex));
    if (noteOpen) window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${nextIndex ? "#thoughts" : "#note"}`);
  }

  function closeNoteTool() {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    setNoteOpen(false);
    if (!restoreTodayPreview()) window.requestAnimationFrame(() => window.scrollTo(0, noteReturnScroll.current));
  }

  function closeRoutineTool() {
    setCreatedRoutineId("");
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    setRoutineOpen(false);
    if (!restoreTodayPreview()) window.requestAnimationFrame(() => {
      routineEntryRef.current?.focus({ preventScroll: true });
      window.scrollTo(0, routineReturnScroll.current);
    });
  }

  function closeLogTool() {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    setLogToolOpen(false);
    if (!restoreTodayPreview()) window.requestAnimationFrame(() => window.scrollTo(0, 0));
  }

  function resetLogForm() {
    const range = freshTimeRange();
    setStart(range.start);
    setEnd(range.end);
    setBlockTitle("");
    setMomentsText("");
    setEditingId(null);
    setFormError("");
    setMomentHour(null);
    setNewMoment("");
    setEditingMomentKey(null);
    setMomentDraft("");
  }

  function openEdit(block: TimeBlock) {
    logMainDraft.current = { day: dateKey, expected: logBlockSignature(block) };
    setEditingId(block.id);
    setStart(block.start);
    setEnd(block.end);
    setBlockTitle(block.title ?? block.activity);
    setMomentsText(
      block.moments?.join("\n") ?? (block.note ? block.note : ""),
    );
    setFormError("");
    setLogOpen(true);
  }

  function openHour(hour: number, defaultTitle = "") {
    const hourStart = hourLabel(hour);
    const existing = today.timeBlocks.find((block) => block.start === hourStart);
    if (existing) {
      openEdit(existing);
      return;
    }

    resetLogForm();
    logMainDraft.current = { day: dateKey, expected: "" };
    setStart(hourStart);
    setEnd(hourLabel(hour + 1));
    setBlockTitle(defaultTitle);
    setLogOpen(true);
  }

  async function saveLogForm(day: string, transform: (day: CircleDay) => CircleDay, complete: () => void) {
    if (logSaving.current) return;
    logSaving.current = true;
    setLogSaveError("");
    try { await saveLogChange(day, transform); complete(); }
    catch (error) { setLogSaveError(error instanceof Error ? error.message.replace(/\s*Try again\.$/, "") : "Couldn’t save Log."); }
    finally { logSaving.current = false; }
  }

  function saveTimeBlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (minutesBetween(start, end) <= 0) {
      setFormError("The end time needs to be after the start.");
      return;
    }
    const cleanTitle = String(
      new FormData(event.currentTarget).get("mainActivity") || "",
    ).trim();
    const cleanMoments = momentsText
      .split("\n")
      .map((moment) => moment.trim())
      .filter(Boolean);
    if (!cleanTitle && !cleanMoments.length && !editingId) {
      resetLogForm();
      setLogOpen(false);
      setLogPreviewHour(null);
      return;
    }
    const id =
      editingId ??
      (typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `block-${Date.now()}`);
    const updatedAt = new Date().toISOString();
    const { day: assignedDay, expected } = logMainDraft.current;
    const dayKey = assignedDay || dateKey;
    const imprintLog = trackLogImprint && !editingId ? captureLogImprint(dayKey, start, end) : undefined;
    void saveLogForm(dayKey, (day) => {
      const existing = day.timeBlocks.find((block) => block.id === id);
      if (editingId && logBlockSignature(existing) !== expected) {
        throw new Error("This Log entry changed. Open it again to continue.");
      }
      if (logPreviewHour !== null && !editingId && day.timeBlocks.some(block => block.start === start)) {
        throw new Error("This hour changed. Open it again to continue.");
      }
      if (!cleanTitle && !cleanMoments.length) {
        return {
          ...day,
          timeBlocks: day.timeBlocks.filter((block) => block.id !== id),
          ...(existing?.imprintLog ? { logCorrections: logClearingReceipt(day, existing, updatedAt) } : {}),
        };
      }
      const updatedDay = upsertTimeBlock(day, {
        ...existing,
        id,
        start,
        end,
        activity: cleanTitle,
        note: "",
        title: cleanTitle,
        moments: cleanMoments,
        createdAt: existing?.createdAt ?? updatedAt,
        updatedAt,
        ...(imprintLog ? { imprintLog } : {}),
      });
      return logPreviewHour !== null && logPreviewHour > Math.max(defaultLogEndHour, day.logRange?.endHour ?? defaultLogEndHour)
        ? setDayLogRange(updatedDay, CIRCLE_DAY_START_HOUR, logPreviewHour)
        : updatedDay;
    }, () => { resetLogForm(); setLogOpen(false); setLogPreviewHour(null); });
  }

  function addMoment(event: FormEvent<HTMLFormElement>, hour: number) {
    event.preventDefault();
    const moment = newMoment.trim();
    if (!moment) {
      setMomentHour(null);
      return;
    }
    const startTime = hourLabel(hour);
    const endTime = hourLabel(hour + 1);
    const updatedAt = new Date().toISOString();
    const { day: assignedDay, expected } = logNewMomentDraft.current;
    const dayKey = assignedDay || dateKey;
    const imprintLog = trackLogImprint ? captureLogImprint(dayKey, startTime, endTime) : undefined;
    void saveLogForm(dayKey, (day) => {
      const existing = day.timeBlocks.find(
        (block) => block.start === startTime,
      );
      if (logBlockSignature(existing) !== expected) throw new Error("This hour changed. Open it again to continue.");
      if (!existing) {
        return upsertTimeBlock(day, {
          id:
            typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `block-${Date.now()}`,
          start: startTime,
          end: endTime,
          activity: "",
          note: "",
          title: "",
          moments: [moment],
          createdAt: updatedAt,
          updatedAt,
          ...(imprintLog ? { imprintLog } : {}),
        });
      }
      return {
        ...day,
        timeBlocks: day.timeBlocks.map((block) =>
          block.id === existing.id
            ? {
                ...block,
                note: "",
                moments: [
                  ...(block.moments?.length
                    ? block.moments
                    : block.note
                      ? [block.note]
                      : []),
                  moment,
                ],
                updatedAt,
              }
            : block,
        ),
      };
    }, () => { setNewMoment(""); setMomentHour(null); });
  }

  function editMoment(block: TimeBlock, index: number, moment: string) {
    logEditMomentDraft.current = { day: dateKey, expected: logBlockSignature(block) };
    setEditingMomentKey(`${block.id}-${index}`);
    setMomentDraft(moment);
  }

  function saveMoment(
    event: FormEvent<HTMLFormElement>,
    block: TimeBlock,
    index: number,
  ) {
    event.preventDefault();
    const cleanMoment = String(
      new FormData(event.currentTarget).get("moment") || "",
    ).trim();
    const updatedAt = new Date().toISOString();
    const { day: assignedDay, expected } = logEditMomentDraft.current;
    void saveLogForm(assignedDay || dateKey, (day) => {
      const existing = day.timeBlocks.find(item => item.id === block.id);
      if (logBlockSignature(existing) !== expected) throw new Error("This Log entry changed. Open it again to continue.");
      const nextBlocks = day.timeBlocks
        .map((item) => {
          if (item.id !== block.id) return item;
          const moments = [...(item.moments || [])];
          if (cleanMoment) {
            moments[index] = cleanMoment;
          } else {
            moments.splice(index, 1);
          }
          return { ...item, note: "", moments, updatedAt };
        })
        .filter(
          (item) =>
            Boolean((item.title || item.activity || "").trim()) ||
            Boolean(item.moments?.length),
        );
      const cleared = existing?.imprintLog && !nextBlocks.some(item => item.id === existing.id);
      return { ...day, timeBlocks: nextBlocks,
        ...(cleared ? { logCorrections: logClearingReceipt(day, existing, updatedAt) } : {}),
      };
    }, () => { setEditingMomentKey(null); setMomentDraft(""); });
  }

  function saveProfileSparkRun(nextRun: ChapterRun) {
    if (!profileSparkChapter) return;
    const completedNow =
      nextRun.status === "completed" && profileSparkRun?.status !== "completed";
    if (completedNow) {
      if (profileSparkChapter.id === "day-one") {
        setFinishedDayOneVersion(profileSparkChapter.version);
      }
      setCheckInApp(checkInThoughtsApp);
      setCheckInIdleEntering(true);
      if (checkInIdleTimer.current) window.clearTimeout(checkInIdleTimer.current);
      checkInIdleTimer.current = window.setTimeout(() => {
        setCheckInIdleEntering(false);
        checkInIdleTimer.current = null;
      }, 420);
    }
    updateChapterState(nextRun, (current) => {
      if (profileSparkChapter.id === "day-one") {
        return saveDayOneProgress(current, profileSparkChapter, nextRun, dateKey);
      }
      const previousRun = current.chapters.runs[nextRun.runId];
      let next = storeChapterRun(
        current,
        nextRun,
        profileSparkChapter.session,
      );
      if (
        nextRun.status === "completed" &&
        previousRun?.status !== "completed"
      ) {
        next = queueProfileUpdate(next, "survey-answer");
        next = setAppSessionIndex(
          next,
          "today-checkin",
          checkInJourneyVersion,
          checkInThoughtsApp,
        );
      }
      return next;
    });
  }

  function deferProfileSparkRun() {
    if (!profileSparkRun) return;
    setCheckInApp(checkInThoughtsApp);
    updateState((current) =>
      setAppSessionIndex(
        storeChapterRun(
          current,
          {
            ...profileSparkRun,
            deferCount: (profileSparkRun.deferCount || 0) + 1,
            deferredAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          "check-in",
        ),
        "today-checkin",
        checkInJourneyVersion,
        checkInThoughtsApp,
      ),
    );
  }

  function returnToThoughtsAfterChapter() {
    setCheckInApp(checkInThoughtsApp);
    updateState((current) =>
      setAppSessionIndex(
        current,
        "today-checkin",
        checkInJourneyVersion,
        checkInThoughtsApp,
      ),
    );
  }

  function openNoteLine(event: ReactMouseEvent<HTMLButtonElement>) {
    openNoteLineFrom(event.currentTarget);
  }

  function openNoteLineFrom(source: HTMLElement) {
    if (noteBack.flipping) return;
    const line = selectLine(linePool, state.seenLines);
    if (!line) return;
    noteBack.flip("line", () => {
      setRevealedLine(line);
      setRevealedLinePage(0);
      setLineFeedbackOpen(false);
      updateState((current) => markLineSeen(current, line.id));
    }, source);
  }

  function closeNoteLine(source?: HTMLElement | null) {
    if (noteBack.flipping) return;
    noteBack.flip("note", () => {
      setRevealedLine(null);
      setRevealedLinePage(0);
      setLineFeedbackOpen(false);
    }, source);
  }

  // A Line waits. It used to leave by itself after a dwell, which took the
  // words away mid-sentence and, on a joke, sometimes before the punchline had
  // been read at all. Sai: "they should never fade away until i dismiss, react,
  // or complete." Three ways out, all of them his: swipe forward for the
  // reactions, answer one, or swipe back.

  /** Swiping back off the front of a Line puts it away. */
  function dismissLineBackward() {
    if (!revealedLine) return;
    closeNoteLine();
  }

  /**
   * A swipe off the end of a Line. The first one asks; the second one leaves.
   */
  function passLineForward() {
    if (!revealedLine) return;
    if (!lineFeedbackOpen) {
      setLineFeedbackOpen(true);
      return;
    }
    closeNoteLine();
  }

  /** A reaction is an answer and a goodbye: it records, then the Page goes. */
  function reactToRevealedLine(reaction: string) {
    if (!revealedLine) return;
    const line = revealedLine;
    updateState((current) => reactToLineSeen(current, line.id, reaction));
    closeNoteLine();
  }

  /**
   * Keep Day One answers on their original run and version. The shared model
   * applies the older versions' outcomes; v3 saves reflection without creating
   * commitments or identity. Finishing returns to the app for this visit.
   */
  function saveDayOneRun(nextRun: ChapterRun) {
    const chapter = getPublishedChapter(nextRun.chapterId, nextRun.chapterVersion);
    if (!chapter || chapter.id !== "day-one") return;
    if (nextRun.status === "completed") {
      setFinishedDayOneVersion(chapter.version);
      releasePinnedDoor();
    }
    updateChapterState(nextRun, (current) => saveDayOneProgress(current, chapter, nextRun, dateKey));
  }

  /**
   * The week, out of what he wrote on day two.
   *
   * The same rule as day one: every answer becomes a record he can see and
   * edit, and none of it is a copy. The character grows the parts he left
   * unnamed, the six-month horizon is a declaration like any other, the week's
   * goal gets its first step on today, and the phase that serves it holds both
   * the goal and the line he wrote for the day he misses.
   */
  function saveWeekSetupRun(nextRun: ChapterRun) {
    if (nextRun.status === "completed") releasePinnedDoor();
    if (!weekSetupChapter) return;
    updateChapterState(nextRun, (current) => {
      const previousRun = current.chapters.runs[nextRun.runId];
      let next = storeChapterRun(current, nextRun, weekSetupChapter.session);
      if (nextRun.status !== "completed" || previousRun?.status === "completed") {
        return next;
      }

      // Six months out: what is true then that is not true now.
      const picture = chapterAnswerText(nextRun, "six-month-picture");
      if (picture) {
        next = declareLife(next, "sixMonth", {
          picture,
          why: chapterAnswerText(nextRun, "six-month-why"),
        });
      }

      // The rest of him. What he named on day one comes back through the seed,
      // so this declares the whole character rather than replacing it with the
      // parts day two happened to ask about.
      const him = currentCharacter(next);
      const traits = Object.fromEntries(
        CHARACTER_DIMENSIONS.map((dimension) => [
          dimension,
          chapterAnswerText(nextRun, `character-${dimension}`),
        ]),
      );
      if (CHARACTER_DIMENSIONS.some((dimension) => traits[dimension])) {
        next = declareLife(next, "character", {
          ...traits,
          past: him?.past || "",
          starting: him?.starting || "",
        });
      }

      // The week: a goal, its first step on today, and the phase that serves it.
      const weekKey = planningWeekStartKey(dateKey, liveClockHour);
      const goalText = chapterAnswerText(nextRun, "week-goal");
      let weekGoalId = "";
      if (goalText) {
        const opened = addWeekGoal(next, weekKey, `goal-week-${weekKey}`);
        weekGoalId = opened.id;
        next = updateGoal(opened.state, opened.id, goalText);
        const stepText = chapterAnswerText(nextRun, "week-step");
        if (stepText) {
          const step = addGoalStep(
            next,
            opened.id,
            addTask,
            `step-week-${dateKey}`,
            undefined,
            dateKey,
          );
          next = updateTask(step.state, step.taskId, stepText);
        }
      }

      const term = chapterAnswerText(nextRun, "week-term");
      if (term) {
        const draft = startProtocolDraft(next);
        next = setProtocolDays(draft.state, draft.id, 7);
        const item = addProtocolItem(next, draft.id, "non-negotiable");
        next = updateProtocolItem(item.state, draft.id, item.id, term);
        next = beginProtocolRun(next, draft.id, dateKey);
        next = setProtocolGoal(next, draft.id, weekGoalId);
        next = setProtocolSlipLine(
          next,
          draft.id,
          chapterAnswerText(nextRun, "week-slip"),
        );
      }
      return next;
    });
  }

  /**
   * The week just read, and the one it points at.
   *
   * The pivot is the next week's setup: the same four answers day two asked
   * for, given again with a week of evidence behind them. The phase that ran
   * ends before a new one begins against the new goal.
   */
  async function saveWeekReviewRun(nextRun: ChapterRun) {
    if (!weekReviewChapter) return;
    if (sharedTaskPilot) nextRun = { ...nextRun, weekReviewPilot: true };
    const session = weekReviewChapter.session;
    const reviewedWeek = weekBeingReviewed;
    const answers = {
      kept: chapterAnswerText(nextRun, "review-kept").toLowerCase() === "yes",
      fed: chapterAnswerText(nextRun, "review-fed") as WeekRecord["fed"],
      moved: chapterAnswerText(nextRun, "review-moved"),
      blocked: chapterAnswerText(nextRun, "review-blocked"),
      keep: chapterAnswerText(nextRun, "review-keep"),
    };
    const weekKey = planningWeekStartKey(dateKey, liveClockHour);
    const nextWeek = weekKey === reviewedWeek ? shiftWeekKey(weekKey) : weekKey;
    const goalText = chapterAnswerText(nextRun, "next-week-goal");
    const goalId = goalText ? `goal-week-${nextWeek}` : "";
    const term = chapterAnswerText(nextRun, "next-week-term");
    const slipLine = chapterAnswerText(nextRun, "next-week-slip");
    const storeRun = (current: CircleState) => storeChapterRun(current, nextRun, session);
    const planWeek = (next: CircleState) => {
      if (goalText) {
        const opened = addWeekGoal(next, nextWeek, goalId);
        next = updateGoal(opened.state, opened.id, goalText);
        const stepText = chapterAnswerText(nextRun, "next-week-step");
        if (stepText) {
          const step = addGoalStep(
            next,
            opened.id,
            addTask,
            `step-week-${nextWeek}`,
            undefined,
            nextWeek,
          );
          next = updateTask(step.state, step.taskId, stepText);
        }
      }
      return next;
    };
    const rollProtocol = (next: CircleState, sync: boolean) => {
      if (sync && Object.values(next.protocol.runs).some(run => run.status === "draft" ||
          (run.status === "active" && typeof run.sharedProtocolRevision !== "number"))) {
        return { state: next };
      }
      const running = activeProtocolRun(next);
      if (running) {
        // A final-day seal already completes a synced phase. An active one ends unsealed.
        const lasted = !sync && protocolDay(running, dateKey) >= running.days;
        next = endProtocolRun(next, running.id, lasted ? "completed" : "ended");
      }
      if (!term) return { state: next, closing: running?.id };
      if (sync) {
        const started = beginWeekProtocol(next, { dateKey: nextWeek, term, slipLine, goalId });
        return { state: started.state, closing: running?.id, starting: started.id ?? undefined };
      }
      const draft = startProtocolDraft(next);
      next = setProtocolDays(draft.state, draft.id, 7);
      const item = addProtocolItem(next, draft.id, "non-negotiable");
      next = updateProtocolItem(item.state, draft.id, item.id, term);
      next = beginProtocolRun(next, draft.id, nextWeek);
      next = setProtocolGoal(next, draft.id, goalId);
      next = setProtocolSlipLine(next, draft.id, slipLine);
      return { state: next, closing: running?.id, starting: draft.id };
    };
    if (!sharedTaskPilot || !reviewedWeek || nextRun.status !== "completed") {
      if (nextRun.status === "completed") releasePinnedDoor();
      updateChapterState(nextRun, current => {
        let next = storeRun(current);
        if (nextRun.status !== "completed" || current.chapters.runs[nextRun.runId]?.status === "completed") return next;
        if (reviewedWeek) next = recordWeekReview(next, reviewedWeek, answers);
        return rollProtocol(planWeek(next), false).state;
      });
      return;
    }
    if (finishingWeekReview.current) return;
    finishingWeekReview.current = true;
    setFailedWeekReview(null);
    try {
      const staged = await stageWeekReview(reviewedWeek, answers, nextRun.completedAt ?? undefined, current => {
        const { state, closing, starting } = rollProtocol(current, true);
        return { protocol: state.protocol, closing, starting };
      });
      await saveChapterState(nextRun, current => {
        let next = storeRun(current);
        if (staged.applyPlan && current.chapters.runs[nextRun.runId]?.status !== "completed") next = planWeek(next);
        return staged.project(next);
      });
      releasePinnedDoor();
    } catch {
      setFailedWeekReview(nextRun);
    } finally {
      finishingWeekReview.current = false;
    }
  }

  function saveHabitBuildingRun(nextRun: ChapterRun) {
    if (!habitBuildingChapter) return;
    updateChapterState(nextRun, (current) => {
      const previousRun = current.chapters.runs[nextRun.runId];
      const next = storeChapterRun(
        current,
        nextRun,
        habitBuildingChapter.session,
      );
      return nextRun.status === "completed" && previousRun?.status !== "completed"
        ? applyHabitBuildingCompletion(next, habitBuildingChapter, nextRun)
        : next;
    });
  }

  function saveLogSetupRun(
    nextRun: ChapterRun,
    submission?: ChapterSubmission,
  ) {
    if (!logSetupChapter) return;
    updateChapterState(nextRun, (current) => {
      let next = storeChapterRun(current, nextRun, logSetupChapter.session);
      const page = submission?.page;
      if (page?.answerKey && submission?.value !== undefined) {
        next = answerSurveyQuestion(
          next,
          {
            id: page.answerKey,
            text: page.question || page.title || logSetupChapter.title,
            type: page.type,
            target: "currentLife",
          },
          String(submission.value),
          "routine",
        );
      }
      return next;
    });
  }

  function savePublishedLogSetup(
    current: CircleState,
    chapter: ChapterDefinition,
    run: ChapterRun,
  ) {
    if (chapter.id !== "log-setup") {
      return queueProfileUpdate(current, "survey-answer");
    }

    let next = current;
    for (const answerKey of ["routine-wake", "routine-sleep"]) {
      const page = chapter.pages.find((item) => item.answerKey === answerKey);
      const value = chapterAnswerText(run, answerKey);
      if (!page || !value) continue;
      next = answerSurveyQuestion(
        next,
        {
          id: answerKey,
          text: page.question || page.title || chapter.title,
          type: page.type,
          target: "currentLife",
        },
        value,
        "routine",
      );
    }
    return next;
  }

  function commitCheckInNote(title: string, note: string) {
    updateState((current) => {
      const withTitle = answerSurveyQuestion(
        current,
        {
          id: "checkin-idle-title",
          text: "Check-in idle title",
          type: "text",
          target: "currentLife",
        },
        title,
        "note",
      );
      return answerSurveyQuestion(
        withTitle,
        {
          id: "checkin-note",
          text: "Today note",
          type: "text",
          target: "currentLife",
        },
        note,
        "note",
      );
    });
  }

  function setThoughtDraft(value: string) {
    setDeepThoughtDraft(value);
  }

  function pauseDeepWriting() {
    if (deepWritingFocusStartedAt.current !== null) {
      // This clock is read only after direct user interaction, never during render.
      deepWritingActiveMs.current += Date.now() - deepWritingFocusStartedAt.current;
      deepWritingFocusStartedAt.current = null;
    }
  }

  function resetDeepWritingClock() {
    deepWritingActiveMs.current = 0;
    deepWritingFocusStartedAt.current = null;
  }

  function openDeepThoughts(event: ReactMouseEvent<HTMLButtonElement>) {
    openDeepThoughtsFrom(event.currentTarget);
  }

  function openDeepThoughtsFrom(source: HTMLElement) {
    if (thoughtBack.flipping) return;
    void pickQuote(getAccountScope()).then(quote => {
      if (!quote) { setLegacyQuoteError("No quotes are available yet."); return; }
      setLegacyQuoteError("");
      thoughtBack.flip("quote", () => {
        setLegacyQuote(quote);
        setQuoteNavigation({ back: closeLegacyQuote, forward: closeLegacyQuote });
      }, source);
    }).catch(() => setLegacyQuoteError("Could not open quotes. Try again."));
  }

  function closeLegacyQuote() {
    thoughtBack.flip("deep", () => { setLegacyQuote(null); setQuoteNavigation(null); });
  }

  function selectTodayThought(prompt: DeepThoughtPrompt) {
    if (deepThoughtPrompt?.id === prompt.id) return;
    if (!writing && deepThoughtPrompt) legacyThoughtDrafts.current.set(deepThoughtPrompt.id, thoughtDraft);
    const legacyAnswered = !writing && Boolean(state.profile.profileCase?.survey?.answers.some(answer => answer.questionId === prompt.id));
    setDeepThoughtPrompt(prompt);
    setDeepThoughtDraft(writing ? "" : legacyThoughtDrafts.current.get(prompt.id) ?? "");
    setThoughtSent(legacyAnswered); setThoughtRewarded(false);
    setThoughtTransition("idle"); thoughtSubmissionLocked.current = legacyAnswered;
    resetDeepWritingClock();
  }

  function nextDeepThought() {
    const context = writing ? { view: writing.view, curiosity: writing.memory.curiosity || [] } : undefined;
    for (let attempt = 0; attempt < LOCAL_DEEP_THOUGHTS.length + 2; attempt++) {
      const visit = ++deepThoughtVisits.current;
      const next = selectDeepThoughtPrompt(state, dateKey, visit, context);
      if (!next) return;
      if (thoughtChoices.some(choice => choice.text.trim().toLowerCase() === next.text.trim().toLowerCase())) continue;
      const usedId = thoughtChoices.some(choice => choice.id === next.id)
        || writing?.history.some(item => item.source?.questionId === next.id)
        || writing?.drafts.some(item => item.source?.questionId === next.id);
      const prompt = usedId ? { ...next, id: `${next.id}-${visit}` } : next;
      setThoughtChoices(choices => choices.map(choice => choice.id === deepThoughtPrompt?.id ? prompt : choice));
      selectTodayThought(prompt);
      return;
    }
  }

  async function sendThought(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (thoughtSubmissionLocked.current) return;

    if (adminUnlockMode) {
      const code = adminCodeDraft.trim();
      if (!code || adminUnlocking) return;

      thoughtSubmissionLocked.current = true;
      setAdminUnlocking(true);
      setAdminUnlockError("");
      try {
        const response = await fetch("/os/admin/unlock", {
          method: "POST",
          body: new URLSearchParams({ code }),
        });
        setAdminCodeDraft("");
        if (response.status === 503) {
          setAdminUnlockError("Admin access is not set up on this server.");
          return;
        }
        if (!response.ok) {
          setAdminUnlockError("That password did not match.");
          return;
        }

        setAdminUnlockMode(false);
        router.push("/os/admin");
      } catch {
        setAdminCodeDraft("");
        setAdminUnlockError("Could not reach the server. Try again.");
      } finally {
        setAdminUnlocking(false);
        thoughtSubmissionLocked.current = false;
      }
      return;
    }

    const thought = thoughtDraft.trim();
    if (!thought) return;
    if (thought.toLowerCase() === ADMIN_UNLOCK_TRIGGER) {
      setThoughtDraft("");
      setAdminCodeDraft("");
      setAdminUnlockError("");
      setAdminUnlockMode(true);
      revealThoughtButton();
      return;
    }
    pauseDeepWriting();
    const deep = thoughtMode === "deep" && Boolean(deepThoughtPrompt);
    const rewarded = deep && isDeepThoughtRewardEligible({
      text: thought,
      activeMs: deepWritingActiveMs.current,
    });
    thoughtSubmissionLocked.current = true;
    const createdAt = new Date();
    const prompt = deep ? deepThoughtPrompt! : null;
    updateState((current) =>
      answerSurveyQuestion(
        current,
        {
          id: prompt?.id || `thought-${createdAt.getTime()}`,
          text: prompt?.text || "A thought I wanted to keep",
          type: "text",
          target: prompt?.target || "currentLife",
          source: prompt?.source,
        },
        thought,
        deep ? "deep-thought" : "thought",
      ),
    );
    setThoughtRewarded(rewarded);
    setThoughtSent(true);
    setThoughtTransition("clicked");
  }

  function revealThoughtButton() {
    if (thoughtButtonVisible || thoughtSent) return;
    setThoughtButtonVisible(true);
  }

  function concealThoughtButton() {
    if (thoughtSent) return;
    pauseDeepWriting();
    setThoughtButtonVisible(false);
    thoughtTextareaRef.current?.blur();
  }

  function cancelAdminUnlock() {
    setAdminUnlockMode(false);
    setAdminCodeDraft("");
    setAdminUnlockError("");
    setThoughtButtonVisible(false);
    adminCodeInputRef.current?.blur();
  }


  function defaultTitleForHour(hour: number) {
    if (hour === wakeHour) return "Wake up";
    if (hour === sleepHour) return "Sleep";
    return "";
  }

  function checkInIdleCard() {
    if (writing) return noteOpen ? <AccountWritingPage key={todayNoteRequest?.serial || 'notes'} initialEntryId={todayNoteRequest?.id} kind="note" placeholder={notePlaceholder} onLabel={openNoteLineFrom} onBusyChange={setAccountNoteBusy} onExit={closeNoteTool} navigation={<RoutineSwipeCue label="Deep Thoughts" onClick={() => changeWritingAppPage(checkInThoughtsApp)} />} /> : null;
    return (
      <InfoPage
        className="os-note-page os-survey-card os-survey-complete"
        header={
          <button
            aria-label="Show a Line"
            className="os-card-label os-checkin-refresh-label"
            type="button"
            onClick={openNoteLine}
          >
            Note
          </button>
        }
        headerAction={
          noteEditing ? (
            <button
              className="os-note-clear"
              type="button"
              // The clear happens on press, not on click.
              //
              // The editor commits on blur and the action only exists while
              // writing, so a handler that waits for click is racing its own
              // unmount: the press blurs the note, the note commits, the
              // action disappears, and on touch the click never arrives at all
              // once default is prevented. Pointerdown lands before any of it.
              onPointerDown={(event) => {
                event.preventDefault();
                clearNote();
              }}
              // Keyboard and assistive presses never send pointerdown.
              onClick={clearNote}
            >
              Clear
            </button>
          ) : undefined
        }
      >
        <InlineCheckInEditor
          clearSignal={noteClearSignal}
          note={checkInNote}
          onCommit={commitCheckInNote}
          onEditingChange={setNoteEditing}
          placeholder={notePlaceholder}
          title={checkInIdleTitle}
        />
      </InfoPage>
    );
  }

  function noteLineCards() {
    if (!revealedLine) return [];
    const kindLabel = revealedLine.kind.toUpperCase();
    // The kind sits where an App Label sits, because on this side it is the
    // label. There is no button back: a Line leaves on its own.
    const kind = (
      <span aria-label={`Line kind: ${kindLabel}`} className="os-line-kind">
        {kindLabel}
      </span>
    );
    // The reactions sit in the Footer of the Line's last Page, on the right.
    // They are keys like every other control, and they latch, because choosing
    // one is the last thing that happens on this Page.
    const reactions = (
      <div className="os-line-reactions" role="group" aria-label="How was this?">
        {lineReactions(revealedLine.kind).map((reaction) => (
          <CreativeButton
            aria-label={LINE_REACTION_LABELS[reaction] || reaction}
            aria-pressed={lineReaction(state.lineFeedback, revealedLine.id) === reaction}
            className="os-line-reaction"
            key={reaction}
            onClick={() => reactToRevealedLine(reaction)}
            release="latch"
            sizing="content"
            styleId="default"
            type="button"
          >
            {LINE_REACTION_WORDS[reaction] || reaction}
          </CreativeButton>
        ))}
      </div>
    );
    // Nothing in the Footer until there is something to answer. Sai: "in joke
    // quotes and those flip side of notes, remove all the swipe to begins etc
    // labels in footer. only the first set-up page covers will have those."
    const lastPageFooter = lineFeedbackOpen ? reactions : undefined;
    const setup = (
      <PageLayout
        className="os-line-page"
        footer={revealedLine.kind === "quote" ? lastPageFooter : undefined}
        headerLeft={kind}
        key={`${revealedLine.id}:setup`}
        theme="light"
      >
        <div className="os-page-main">
          <h2>{revealedLine.text}</h2>
        </div>
        {revealedLine.kind === "quote" && revealedLine.sub ? (
          <div className="os-page-sub">
            <p className="os-line-sub">{revealedLine.sub}</p>
          </div>
        ) : null}
      </PageLayout>
    );
    if (revealedLine.kind === "quote") return [setup];
    return [
      setup,
      <PageLayout
        className="os-line-page os-line-reveal-page"
        footer={lastPageFooter}
        headerLeft={kind}
        key={`${revealedLine.id}:reveal`}
        theme="light"
      >
        <div className="os-page-main">
          <h2>{revealedLine.sub}</h2>
        </div>
      </PageLayout>,
    ];
  }

  function checkInThoughtsCard() {
    if (writing && !adminUnlockMode) return <AccountWritingPage
      key={deepThoughtPrompt?.id}
      kind="deep-thought"
      source={thoughtMode === "deep" && deepThoughtPrompt ? { questionId: deepThoughtPrompt.id, question: deepThoughtPrompt.text, source: deepThoughtPrompt.source } : null}
      placeholder={thoughtMode === "deep" ? "Write what comes up..." : thoughtPlaceholder}
      nextQuote={() => pickQuote(getAccountScope())}
      onQuoteNavigation={setQuoteNavigation}
      onQuoteReaction={(quote, reaction) => updateState(current => reactToLineSeen(current, `quote-${quote.id}`, reaction))}
      onNextQuestion={nextDeepThought}
      onBusyChange={setAccountThoughtBusy}
      navigation={noteOpen ? <RoutineSwipeCue back label="Notes" onClick={() => changeWritingAppPage(checkInIdleApp)} /> : undefined}
      onAdmin={() => { if (getAccountScope().kind === 'account') { router.push('/os/admin'); return; } setAdminUnlockMode(true); setAdminCodeDraft(""); revealThoughtButton(); }}
      onSent={() => { setHoldThoughtsAfterSend(true); }}
    />;
    if (thoughtBack.side === "quote" && legacyQuote) return <QuotePage quote={legacyQuote} onReact={reaction => { updateState(current => reactToLineSeen(current, `quote-${legacyQuote.id}`, reaction)); closeLegacyQuote(); }} />;
    const deepThoughtsActive = thoughtMode === "deep" && Boolean(deepThoughtPrompt);
    const thoughtInput = adminUnlockMode ? (
      <div className="os-admin-unlock-field">
        <input
          aria-label="Admin password"
          autoCapitalize="none"
          autoComplete="current-password"
          className="os-admin-unlock-input"
          maxLength={256}
          name="circle-os-admin-password"
          onChange={(event) => {
            setAdminCodeDraft(event.currentTarget.value);
            setAdminUnlockError("");
          }}
          placeholder="Enter the admin password"
          ref={adminCodeInputRef}
          spellCheck={false}
          type="password"
          value={adminCodeDraft}
        />
        {adminUnlockError ? (
          <p aria-live="polite" className="os-admin-unlock-error" role="status">
            {adminUnlockError}
          </p>
        ) : null}
      </div>
    ) : (
      <textarea
        aria-label={deepThoughtsActive ? "Answer the deep thought" : "Write a thought"}
        className={deepThoughtsActive ? "os-deep-thought-answer" : "os-regular-thought-input"}
        maxLength={800}
        onBlur={pauseDeepWriting}
        readOnly={thoughtSent}
        onChange={(event) => {
          const input = event.currentTarget;
          const value = input.value;
          setThoughtDraft(value);
          sizeTextAreaToContent(input);
          if (deepThoughtsActive && value.trim() && deepWritingFocusStartedAt.current === null) {
            deepWritingFocusStartedAt.current = Date.now();
          }
        }}
        onFocus={(event) => {
          revealThoughtButton();
          sizeTextAreaToContent(event.currentTarget);
          if (deepThoughtsActive && thoughtDraft.trim() && deepWritingFocusStartedAt.current === null) {
            deepWritingFocusStartedAt.current = Date.now();
          }
        }}
        placeholder={deepThoughtsActive ? "Write what comes up..." : thoughtPlaceholder}
        ref={thoughtTextareaRef}
        rows={1}
        value={thoughtDraft}
      />
    );

    return (
      <InfoPage
        className={`os-thoughts-page os-survey-card${thoughtMode === "deep" ? " deep-mode" : ""}`}
        header={<button aria-label={adminUnlockMode ? "Cancel admin access" : "Show a Quote"} className="os-card-label os-thoughts-mode-toggle" type="button" onClick={adminUnlockMode ? cancelAdminUnlock : openDeepThoughts}>{adminUnlockMode ? "Cancel" : "Deep Thoughts"}</button>}
        footer={
          <div className="os-creative-button-slot">
            {legacyQuoteError && <Feedback message={legacyQuoteError.replace(/\s*Try again\.$/, "")} />}
            {thoughtSent ? <CreativeButton type="button" styleId="default" keepMountedOnSuccess onClick={nextDeepThought}>Next question</CreativeButton> : thoughtButtonVisible ? (
              <CreativeButton
                disabled={adminUnlockMode
                  ? !adminCodeDraft.trim() || adminUnlocking
                  : !thoughtDraft.trim() || thoughtSent}
                form="check-in-thought-form"
                keepMountedOnSuccess
                onSuccessComplete={() => { setThoughtTransition("idle"); setThoughtRewarded(false); }}
                // What replaces Send is the flat disabled Send, so coming back
                // up on the release and going down again would be a flinch.
                release="latch"
                styleId={THOUGHT_BUTTON_STYLE}
                type="submit"
              >
                {adminUnlockMode
                  ? adminUnlocking ? "Checking..." : "Unlock"
                  : thoughtSent ? "Sent" : "Send"}
              </CreativeButton>
            ) : null}
            <span aria-live="polite" className="os-visually-hidden" role="status">
              {thoughtSent ? "Thought sent" : ""}
            </span>
          </div>
        }
      >
        <ButtonRewardBackdrop active={thoughtSent && thoughtRewarded} styleId={THOUGHT_BUTTON_STYLE} />
        <form
          className={`os-thoughts-form${deepThoughtsActive ? " deep-compose" : ""}${
            thoughtTransition === "departing" ? " is-departing" : ""
          }`}
          id="check-in-thought-form"
          onSubmit={sendThought}
        >
          {deepThoughtsActive ? (
            <>
              <div className="os-info-page-main os-deep-thought-question-wrap">
                <h2 className="os-deep-thought-question">{deepThoughtPrompt?.text}</h2>
              </div>
              <div className="os-info-page-sub os-deep-thought-response">
                {thoughtInput}
              </div>
            </>
          ) : (
            <div className="os-info-page-main">{thoughtInput}</div>
          )}
        </form>
      </InfoPage>
    );
  }

  const noteLineActive = noteBack.side === "line" && Boolean(revealedLine);
  const checkInCards = noteLineActive
    ? noteLineCards()
    : [checkInIdleCard(), checkInThoughtsCard()];
  const checkInIndex = noteLineActive
    ? revealedLinePage
    : visibleCheckInApp;
  const checkInAvailableIndices = quoteNavigation ? [checkInThoughtsApp] : noteLineActive
    ? revealedLine?.kind === "quote" ? [0] : [0, 1]
    : thoughtSent
      ? [checkInThoughtsApp]
      : [checkInIdleApp, checkInThoughtsApp];

  if (launch && !doorKind) return null;

  const showTodayPreviews = !launch && !habitPublication && !logPublication;
  const toolOpen = noteOpen || routineOpen || logToolOpen;
  const noteLabel = writing ? "Notes" : "Note";

  return (
      <main className={`os-today${showTodayPreviews && !toolOpen ? " os-today-overview" : ""}`}>
        <section className={`os-checkin${noteOpen ? " os-note-open" : ""}`} aria-label="Check-in questions">
          {noteOpen ? <div className="os-note-tool-back"><RoutineHeaderButton onClick={closeNoteTool}>Back</RoutineHeaderButton></div> : null}
          {!holdThoughtsAfterSend &&
          profileSparkChapter &&
          profileSparkRun &&
          profileSparkRun.status !== "completed" &&
          !profileSparkRun.deferredAt ? (
            <ChapterPlayer
              attentionKey={`check-in:${profileSparkChapter.id}:${profileSparkChapter.version}`}
              className="os-checkin-session"
              definition={profileSparkChapter}
              key={profileSparkRun.runId}
              label="Check-in chapter"
              run={profileSparkRun}
              backApp={checkInThoughtsCard()}
              onBackAppShown={deferProfileSparkRun}
              onRunChange={saveProfileSparkRun}
            />
          ) : thoughtsPublication ? (
            <PublishedChapterDelivery
              backApp={checkInThoughtsCard()}
              className="os-checkin-session"
              label="Thoughts chapter"
              onCompletedReturn={() => {
                if (thoughtsPublication.chapter.id === "day-one") {
                  setFinishedDayOneVersion(thoughtsPublication.chapter.version);
                }
                returnToThoughtsAfterChapter();
              }}
              onDismissed={returnToThoughtsAfterChapter}
              publication={thoughtsPublication}
            />
          ) : (
          <div className="os-note-tool-content" inert={!noteOpen} aria-hidden={!noteOpen}>
          <SwipeSession
            availableIndices={checkInAvailableIndices}
            attentionIndex={checkInThoughtsApp}
            className={`os-checkin-session${writing ? " os-note-glass-session" : ""}${
              checkInIdleEntering ? " idle-arrival" : ""
            }${
              thoughtBack.className ? ` ${thoughtBack.className}` : ""
            }${
              noteBack.className ? ` ${noteBack.className}` : ""
            }`}
            index={checkInIndex}
            label={quoteNavigation ? "A Quote" : noteLineActive ? "A Line" : "Check-in session"}
            maxIndex={Math.max(...checkInAvailableIndices)}
            onBackwardBoundary={quoteNavigation?.back || (noteLineActive ? dismissLineBackward : undefined)}
            onForwardBoundary={quoteNavigation?.forward || (noteLineActive ? passLineForward : undefined)}
            rotateMs={IDLE_PAGE_DWELL_MS}
            rotatePaused={noteOpen || routineOpen || Boolean(quoteNavigation) || (!noteLineActive && (writing ? accountNoteBusy || accountThoughtBusy : Boolean(thoughtDraft.trim())))}
            onIndexChange={changeWritingAppPage}
          >
            {checkInCards}
          </SwipeSession>
          </div>
          )}
        </section>

        {showTodayPreviews ? <TodayDashboard
          onStartProtocol={button => { startProtocol(); openTodayPreview('protocol',button); }}
          selected={selectedTodayDay || dateKey}
          onSelect={setSelectedTodayDay}
          hidden={toolOpen}
          onOpen={openTodayPreview}
          onNote={(id, button) => {
            previewReturn.current = { button, scroll: window.scrollY };
            setTodayNoteRequest({ id, serial: Date.now() }); openNoteTool();
          }}
          onLog={(day, button) => {
            previewReturn.current = { button, scroll: window.scrollY }; openLogTool(0);
            if (day !== dateKey) { setLogHistoryDay(day); logBack.reset('day'); }
          }}
        /> : null}

        {habitPublication ? (
          <section className="os-habit" aria-label="Routine session">
            <PublishedChapterDelivery
              className="os-habit-session"
              hideIdleHeading
              label="Routine chapter"
              onCompleted={
                habitPublication.chapter.id === "habit-building"
                  ? (current, run) =>
                      applyHabitBuildingCompletion(
                        current,
                        habitPublication.chapter,
                        run,
                      )
                  : undefined
              }
              publication={habitPublication}
            />
          </section>
        ) : (
          <section className={`os-habit${routineOpen ? " os-routine-open" : ""}`} aria-label="Routine session">
            {!routineOpen && !showTodayPreviews ? (
              <div className="os-routine-entry" aria-label="Daily commitments">
                <button className="os-note-entry" type="button" onClick={openNoteTool}>{noteLabel}</button>
                <button type="button" onClick={() => openWritingTool(checkInThoughtsApp)}>Deep Thoughts</button>
                <button ref={routineEntryRef} type="button" onClick={() => openRoutineTool(0)}>Routine</button>
                <button type="button" onClick={() => openRoutineTool(1)}>Protocol</button>
              </div>
            ) : null}
            <div hidden={!routineOpen}>
            <div className="os-routine-navigation" aria-label="Daily tool navigation">
              <button type="button" onClick={() => changeHabitAppPage(habitAppIndex === 0 ? (sealedProtocolDay ? 2 : 1) : 0)}>
                {habitAppIndex === 0 ? "Open Protocol" : "Open Routine"}
              </button>
            </div>
            <ChapterPlayer
              className={`os-habit-session${habitMode !== "habit" ? " is-history" : ""}${routineBack.className ? ` ${routineBack.className}` : ""}`}
              definition={activeHabitChapter}
              key={activeHabitChapter.id}
              idleLabel={
                <RoutineHeaderButton
                  aria-pressed={habitMode !== "habit"}
                  className="os-card-label os-habit-mode-toggle"
                  onClick={habitMode === "habit" ? closeRoutineTool : (event) => routineBack.flip("habit", undefined, event.currentTarget)}
                  type="button"
                >
                  Back
                </RoutineHeaderButton>
              }
              idleBody={habitMode !== "habit" ? (<>
                <section className="os-habit-body-session os-yesterday" aria-label="Habit record">
                  <p className="os-record-label">Today so far</p>
                  {todaySoFar.total ? <div className="os-yesterday-list">
                    {todaySoFar.habits.map((habit: { id: string; text: string }) => <article className="os-extra-mission os-record-row" key={habit.id}>
                      <HabitRecordCopy habit={todayHabitWording.get(habit.id) || habit} />
                      <CreativeButton aria-label={`Undo: ${todayHabitWording.get(habit.id)?.parts?.action || todayHabitWording.get(habit.id)?.text || habit.text}`} aria-pressed className="os-row-tick os-row-tick-habit" keepMountedOnSuccess onClick={() => toggleHabit(habit.id)} release="latch" role="habit" styleId="soft-clay" type="button" />
                    </article>)}
                    {todaySoFar.tasks.map((task: { id: string; text: string }) => <article className="os-extra-mission os-record-row is-task" key={task.id}>
                      <p className="os-record-text">{task.text}</p>
                      <CreativeButton aria-label={`Undo task: ${task.text}`} aria-pressed className="os-row-tick os-row-tick-task" keepMountedOnSuccess onClick={() => finishTask(task.id, "routine")} release="latch" role="habit" styleId="soft-clay" type="button" />
                    </article>)}
                  </div> : <p className="os-yesterday-empty">Nothing completed yet today.</p>}
                </section>
                <section className="os-habit-history-list" aria-label="Habit history">
                  {historyRecords.length ? historyRecords.map((record) => (
                    <section className="os-habit-history-day" key={record.dateKey} aria-label={record.dateKey}>
                      <p className="os-record-label">
                        {record.dateKey === yesterdayKey ? "Yesterday" : record.dateKey}
                      </p>
                      <div className="os-yesterday-list">
                        {record.habits.map((habit) => (
                          <div className="os-yesterday-row" key={habit.id}><HabitRecordCopy habit={habit} /></div>
                        ))}
                        {record.tasks.map((task: { id: string; text: string }) => (
                          <p className="os-yesterday-row is-task" key={task.id}>{task.text}</p>
                        ))}
                      </div>
                    </section>
                  )) : <p className="os-yesterday-empty">No past records yet.</p>}
                </section>
              </>) : null}
              idleContent={habitMode !== "habit" ? undefined : (
                <RoutineBody balanced>
                  <section className="os-habit-body-session" aria-labelledby="habit-session-title">
                    <h2 className="os-record-label" id="habit-session-title">Habits</h2>
                    <div className="os-repeated-habits">
                      {habits.map((habit) => {
                        if(timetableEnabled&&state.routinePlans?.some(p=>p.kind==='habit'&&p.itemId===habit.id))return <article key={habit.id} className="os-extra-mission os-repeated-habit"><button type="button" className="os-routine-clear" aria-label={`Clear habit: ${habit.text}`} onClick={()=>clearHabit(habit.id)}><span aria-hidden="true" className="os-routine-clear-cross"/></button><div style={{gridColumn:'2 / -1',minWidth:0}}><RoutineDayView day={dateKey} mode="full" itemKey={`habit:${habit.id}`}/></div><TemplateSource source={habit.templateAdoptionId?state.templateAdoptions[habit.templateAdoptionId]:undefined}/></article>;
                        const completed = Boolean(habitCompletion(habit.id)?.completed);
                        const action = Object.hasOwn(habit, "action")
                          ? habit.action
                          : habit.text;
                        const identity = habit.identity.trim();
                        return (
                          <article
                            className={`os-extra-mission os-repeated-habit${createdRoutineId === habit.id ? " is-new" : ""}${completed ? " completed" : ""}${
                              editingHabitId === habit.id ? " is-editing" : ""
                            }`}
                            key={habit.id}
                            inert={clearingRoutineRows.includes(`habit:${habit.id}`)}
                            data-clearing={clearingRoutineRows.includes(`habit:${habit.id}`) || undefined}
                            onBlurCapture={(event) => {
                              if ((event.target as HTMLElement).closest('.os-template-source')) return;
                              const next = event.relatedTarget as Node | null;
                              if (next && event.currentTarget.contains(next)) {
                                finishHabitEdit(habit.id);
                                return;
                              }
                              finishHabitEdit(habit.id, true);
                              setEditingHabitId((current) =>
                                current === habit.id ? null : current,
                              );
                            }}
                            onFocusCapture={(event) => {
                              if (event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLInputElement) {
                                setEditingHabitId(habit.id);
                              } else {
                                setEditingHabitId((current) => current === habit.id ? null : current);
                              }
                            }}
                          >
                            <button
                              aria-label={`Clear habit: ${action || "New Habit"}`}
                              className="os-routine-clear"
                              onClick={() => clearHabit(habit.id)}
                              type="button"
                            ><span aria-hidden="true" className="os-routine-clear-cross" /></button>
                            <HabitCopySwap
                              completed={completed}
                              // Editing wins over the completed face. Sai: "i want to
                              // be able to tap on the identity to see the full
                              // action cue and identity edit." A done habit
                              // reads as who it makes him until he asks for the
                              // words behind it, and then it is a habit again.
                              showIdentity={Boolean(
                                completed && identity && editingHabitId !== habit.id,
                              )}
                            >
                              <RoutineItemCopy>
                                <textarea
                                  aria-label={`Edit habit: ${action || "New Habit"}`}
                                  aria-required
                                  data-inline-editor-id={habit.id}
                                  className="os-extra-mission-copy os-mission-text-edit"
                                  maxLength={240}
                                  onChange={(event) => changeHabit(habit.id, event.target.value)}
                                  placeholder="Habit"
                                  rows={1}
                                  value={action}
                                />
                                <textarea
                                  aria-label={`When you do it: ${action || "New Habit"}`}
                                  className="os-extra-mission-copy os-mission-text-edit os-habit-cue-edit"
                                  data-empty={!habit.cue.trim()}
                                  maxLength={120}
                                  onChange={(event) =>
                                    changeHabitCue(habit.id, event.target.value)
                                  }
                                  placeholder="At time / location"
                                  rows={1}
                                  value={habit.cue}
                                />
                                <textarea
                                  aria-label={`Who this makes you: ${action || "New Habit"}`}
                                  className="os-habit-identity-edit"
                                  maxLength={120}
                                  onChange={(event) =>
                                    changeHabitIdentity(habit.id, event.target.value)
                                  }
                                  placeholder="The type of person I want to be"
                                  rows={1}
                                  value={habit.identity}
                                />
                              </RoutineItemCopy>
                              {identity ? (
                                // A button, not a line of text. It is the way
                                // back to the habit behind the identity, and
                                // focus is put in the identity field so the
                                // editor closes again on blur the way every
                                // other inline editor in the App does.
                                <button
                                  aria-label={`Edit habit behind: ${identity}`}
                                  className="os-habit-identity-copy"
                                  onClick={(event) => {
                                    setEditingHabitId(habit.id);
                                    const row = event.currentTarget.closest("article");
                                    // After the commit, not on the next frame.
                                    // The identity field is display:none until
                                    // the row is editing, and focusing a hidden
                                    // field does nothing — which left the row
                                    // open with focus still on the body, so it
                                    // never closed again on blur.
                                    window.setTimeout(() => {
                                      row
                                        ?.querySelector<HTMLTextAreaElement>(
                                          ".os-habit-identity-edit",
                                        )
                                        ?.focus();
                                    }, 0);
                                  }}
                                  type="button"
                                >
                                  {identity}
                                </button>
                              ) : null}
                            </HabitCopySwap>
                            <RoutineScheduleControl day={dateKey} schedule={habit.schedule} defaultMode="ongoing" onChange={(mode, days) => {
                              if (habit.id === setupHabitId && saveSetupHabit) {
                                const next = setRoutineSchedule(state, 'habit', habit.id, mode, days, dateKey).habits.definitions[habit.id];
                                if (next !== habit) saveSetupHabit({ ...next, status: "active" });
                              } else saveSharedHabitChange(habit.id, current => setRoutineSchedule(current, 'habit', habit.id, mode, days, dateKey));
                            }} />
                            <TemplateSource source={habit.templateAdoptionId ? state.templateAdoptions[habit.templateAdoptionId] : undefined} />
                            <CreativeButton
                              aria-label={`${completed ? "Undo" : "Mark done"}: ${action || "New Habit"}`}
                              aria-pressed={completed}
                              className="os-row-tick os-row-tick-habit"
                              disabled={!action.trim()}
                              keepMountedOnSuccess
                              onClick={() => {
                                setEditingHabitId((current) => current === habit.id ? null : current);
                                toggleHabit(habit.id);
                              }}
                              release="latch"
                              role="habit"
                              styleId="soft-clay"
                              type="button"
                            />
                          </article>
                        );
                      })}
                    </div>
                  </section>
                  <section className="os-task-body-session" aria-labelledby="task-session-title">
                    <h2 className="os-task-session-label" id="task-session-title">Tasks</h2>
                    <div className="os-one-time-tasks">
                      {oneTimeTasks.map((task) => timetableEnabled&&state.routinePlans?.some(p=>p.kind==='task'&&p.itemId===task.id)?<article key={task.id} className="os-extra-mission os-task-row"><button type="button" className="os-routine-clear" aria-label={`Clear task: ${task.text}`} onClick={()=>clearTask(task.id)}><span aria-hidden="true" className="os-routine-clear-cross"/></button><div style={{gridColumn:'2 / -1',minWidth:0}}><RoutineDayView day={dateKey} mode="full" itemKey={`task:${task.id}`}/></div><TemplateSource source={task.templateAdoptionId?state.templateAdoptions[task.templateAdoptionId]:undefined}/></article>:(
                        <article
                          className={`os-extra-mission os-task-row${createdRoutineId === task.id ? " is-new" : ""}${task.status === "completed" ? " completed" : ""}${fadingMissionIds.includes(task.id) ? " leaving" : ""}${goalStepForTask(state, task.id) ? " from-week" : ""}`}
                          key={task.id}
                          inert={clearingRoutineRows.includes(`task:${task.id}`)}
                          data-clearing={clearingRoutineRows.includes(`task:${task.id}`) || undefined}
                        >
                          <button
                            aria-label={`Clear task: ${task.text || "New Task"}`}
                            className="os-routine-clear"
                            onClick={() => clearTask(task.id)}
                            type="button"
                          ><span aria-hidden="true" className="os-routine-clear-cross" /></button>
                          <RoutineItemCopy>
                            <textarea
                              aria-label={`Edit task: ${task.text || "New Task"}`}
                              data-inline-editor-id={task.id}
                              className={`os-extra-mission-copy os-mission-text-edit${task.status === "completed" ? " completed" : ""}`}
                              maxLength={240}
                              onBlur={() => finishTaskEdit(task.id)}
                              onChange={(event) => changeTask(task.id, event.target.value)}
                              placeholder="New Task"
                              rows={1}
                              value={task.text}
                            />
                            {task.cue && <p className="os-record-cue">{task.cue}</p>}
                            {task.identity && <p className="os-record-cue">{task.identity}</p>}
                          </RoutineItemCopy>
                          {!goalStepForTask(state, task.id) && <RoutineScheduleControl day={dateKey} schedule={task.schedule} defaultMode="once" onChange={(mode, days) => saveSharedTaskChange(task.id, current => setRoutineSchedule(current, 'task', task.id, mode, days, dateKey))} />}
                          <TemplateSource source={task.templateAdoptionId ? state.templateAdoptions[task.templateAdoptionId] : undefined} />
                          <CreativeButton
                            aria-label={`${task.status === "completed" ? "Undo" : "Complete"} task: ${task.text || "New Task"}`}
                            aria-pressed={task.status === "completed"}
                            className={`os-row-tick os-row-tick-task${goalStepForTask(state, task.id) ? " os-row-tick-week" : ""}`}
                            disabled={!task.text.trim()}
                            keepMountedOnSuccess
                            onClick={() => finishTask(task.id, "routine")}
                            release="latch"
                            role="habit"
                            styleId="soft-clay"
                            type="button"
                          />
                        </article>
                      ))}
                    </div>
                  </section>
                  <div className="os-notes-footer">
                    <button className="os-notes-add" type="button" ref={routineAddButton} aria-label="Add to Routine"
                      onClick={() => setCreatingRoutineItem(true)}>+</button>
                  </div>
                  {creatingRoutineItem && <RoutineCreatePanel day={dateKey} earlier={earlierRoutineDraft}
                    discardEarlier={id => saveSharedHabitChange(id, current => archiveHabitDefinition(current, id))} onCreate={item => {
                    setCreatedRoutineId(item.id);
                    return saveRoutineItem(item);
                  }} onClose={closeRoutineCreatePanel} />}
                </RoutineBody>
              )}
              idlePlacement={
                habitMode !== "habit" ? "content-flow" : "identity-stack"
              }
              idleFooter={routineOpen && habitMode === "habit" ? <RoutineSwipeCue onClick={() => changeHabitAppPage(sealedProtocolDay ? 2 : 1)} /> : undefined}
              idleHeaderAction={undefined}
              hideIdleHeading
              idleApps={[
                ...(sealedProtocolDay ? [
                  <ProtocolKeptPage key="protocol-kept" seal={sealedProtocolDay} onClose={() => changeHabitAppPage(2)} />,
                ] : []),
                <ProtocolPage
                  key={`protocol-${protocolRun?.id || "home"}`}
                  navigation={routineOpen ? <RoutineSwipeCue back onClick={() => changeHabitAppPage(0)} /> : undefined}
                  protocol={protocol}
                  phaseRecords={phaseRecords}
                  historyImport={protocolHistorySync && accountIdentity ? {
                    ...protocolHistorySync,
                    account: `${accountIdentity.alias || "Signed-in account"} · ID ending ${accountIdentity.accountId.slice(-8)}`,
                    eligible: olderProtocolIds.length,
                    onConfirm: () => importProtocolHistory(olderProtocolIds),
                  } : undefined}
                  canBegin={canBeginProtocolRun(protocolRun)}
                  editingItemId={newProtocolItemId}
                  saveEditsOnBlur={sharedTaskPilot && typeof protocolRun?.sharedProtocolRevision === "number"}
                  onStart={startProtocol}
                  onBack={closeRoutineTool}
                  onRename={(name) =>
                    protocolRun &&
                    void saveProtocolChange(protocolRun.id, (current) => renameProtocolRun(current, protocolRun.id, name))
                  }
                  onSetDays={(days) =>
                    protocolRun &&
                    updateState((current) => setProtocolDays(current, protocolRun.id, days))
                  }
                  onAddItem={addProtocolTerm}
                  onChangeItem={changeProtocolTerm}
                  onFinishItemEdit={finishProtocolTermEdit}
                  onBegin={() =>
                    protocolRun &&
                    void saveProtocolChange(protocolRun.id, (current) =>
                      // The phase is begun and told what it is for in one act,
                      // so a phase started this week is explicitly serving this
                      // week's goal rather than inferring it later.
                      setProtocolGoal(
                        beginProtocolRun(current, protocolRun.id, dateKey),
                        protocolRun.id,
                        logWeekGoal?.id || "",
                      ), true,
                    )
                  }
                  onToggleItem={(itemId) =>
                    protocolRun && void saveProtocolChange(protocolRun.id, current => toggleProtocolRecordItem(current, protocolRun.id, itemId, dateKey))
                  }
                  onArchiveRecord={(runId) =>
                    void saveProtocolChange(runId, current => archiveProtocolRun(current, runId))
                  }
                  onSealToday={completeProtocolToday}
                  onEndRun={() =>
                    protocolRun &&
                    void saveProtocolChange(protocolRun.id, current => endProtocolRun(current, protocolRun.id))
                  }
                  onDiscardDraft={() =>
                    protocolRun &&
                    updateState((current) =>
                      discardProtocolDraft(current, protocolRun.id),
                    )
                  }
                />,
                ...(!SHOW_DREAMLINE || dreamlineEditing
                  ? []
                  : [
                      <DreamlineIdlePage
                        daysLeft={dreamlineProgressView?.daysLeft ?? null}
                        key="dreamline-idle"
                        onAddStep={addDreamlineStepToItem}
                        onEdit={() => setEditingDreamline(true)}
                        onReached={markDreamlineReached}
                        onSaveStep={saveDreamlineStep}
                        onStep={tickDreamlineStep}
                        strategy={dreamlineStrategyView}
                      />,
                    ]),
                ...(!SHOW_DREAMLINE || !dreamlineEditing ? [] : [
                <DreamlineSheetPage
                  history={pastDreamlines}
                  income={activeDreamline ? dreamlineIncomeView : null}
                  key={`dreamline-sheet-${activeDreamline?.id || "new"}`}
                  // The sheet is the whole editor now. Steps are written and
                  // ticked on the Page where they are read, so Continue and
                  // Done both mean the same thing: back to the plan.
                  onContinue={closeDreamlineEditor}
                  onDone={closeDreamlineEditor}
                  onSaveLine={saveDreamlineLine}
                  onSaveSetup={saveDreamlineSetup}
                  onStar={starDreamlineLine}
                  onStart={beginDreamline}
                  record={activeDreamline}
                />,
                ]),
              ]}
              idleAppIndex={habitAppIndex}
              onIdleAppIndexChange={changeHabitAppPage}
              rotateIdleApps={false}
              label="Routine chapter"
              run={activeHabitRun}
              onRunChange={saveHabitBuildingRun}
            />
            </div>
          </section>
        )}

        {/* One door, one sheet.
          *
          * Which of them stands here is decided in `day-door.js`, so the order
          * is a list somebody can read rather than something to be inferred
          * from four conditionals negating each other. Every one of them is
          * left by swiping back off its first page. */}
        {doorKind === "day-one" && dayOneChapter && dayOneRun ? (
          <ChapterSplash
            label="Day one"
            onDismiss={() => deferSplash(dayOneRun, dayOneChapter.session)}
          >
            <ChapterPlayer
              className="os-day-one-session"
              definition={dayOneChapter}
              label="Day one"
              onDismiss={() => deferSplash(dayOneRun, dayOneChapter.session)}
              run={dayOneRun}
              onRunChange={saveDayOneRun}
            />
          </ChapterSplash>
        ) : null}

        {doorKind === "week-setup" && weekSetupChapter && weekSetupRun ? (
          <ChapterSplash
            label="Week setup"
            onDismiss={() => deferSplash(weekSetupRun, weekSetupChapter.session)}
          >
            <ChapterPlayer
              className="os-week-setup-session"
              definition={weekSetupChapter}
              label="Week setup"
              onDismiss={() => deferSplash(weekSetupRun, weekSetupChapter.session)}
              run={weekSetupRun}
              onRunChange={saveWeekSetupRun}
            />
          </ChapterSplash>
        ) : null}

        {doorKind === "log-setup" ? (
          <ChapterSplash
            label="Log setup"
            onDismiss={
              logSetupPublication
                ? dismissLogSetupPublication
                : () => deferSplash(logSetupRun, logSetupChapter?.session || "")
            }
          >
            {logSetupPublication ? (
              <PublishedChapterDelivery
                className="os-log-setup-session"
                dismissOnBackSwipe
                label="Log setup"
                onCompleted={(current, run) =>
                  savePublishedLogSetup(current, logSetupPublication.chapter, run)
                }
                publication={logSetupPublication}
              />
            ) : logSetupChapter && logSetupRun ? (
              <ChapterPlayer
                className="os-log-setup-session"
                definition={logSetupChapter}
                label="Log setup"
                onDismiss={() => deferSplash(logSetupRun, logSetupChapter.session)}
                run={logSetupRun}
                onRunChange={saveLogSetupRun}
              />
            ) : null}
          </ChapterSplash>
        ) : null}

        {doorKind === "week-review" && weekReviewChapter && weekReviewRun ? (
          <ChapterSplash label="Week review" onDismiss={dismissWeekReview}>
            {failedWeekReview && <Feedback message="Couldn’t save your review."
              action={{ label: "Try again", run: () => void saveWeekReviewRun(failedWeekReview) }} />}
            <ChapterPlayer
              className="os-week-review-session"
              definition={weekReviewChapter}
              label="Week review"
              onDismiss={dismissWeekReview}
              run={weekReviewRun}
              onRunChange={saveWeekReviewRun}
            />
          </ChapterSplash>
        ) : null}

        {/* A chapter opened by name, from a Quest step. */}
        {doorKind === "chapter" && pinnedChapter && pinnedChapterRun ? (
          <ChapterSplash
            label={pinnedChapter.title || "Chapter"}
            onDismiss={releasePinnedDoor}
          >
            <ChapterPlayer
              className="os-quest-step-session"
              definition={pinnedChapter}
              label={pinnedChapter.session}
              onDismiss={releasePinnedDoor}
              run={pinnedChapterRun}
              onRunChange={savePinnedChapterRun}
            />
          </ChapterSplash>
        ) : null}

        {/* And on an ordinary morning, the greeting. It opens the day once and
          * then gets out of the way. Sai: "for that day whenever the user
          * login, it will be to use app." */}
        {doorKind === "day-open" && dayOpenChapter && dayOpenRun ? (
          <ChapterSplash
            label="A new day"
            onDismiss={() => deferSplash(dayOpenRun, dayOpenChapter.session)}
          >
            <ChapterPlayer
              className="os-day-open-session"
              definition={dayOpenChapter}
              label="A new day"
              onDismiss={() => deferSplash(dayOpenRun, dayOpenChapter.session)}
              run={dayOpenRun}
              onRunChange={saveDayOpenRun}
            />
          </ChapterSplash>
        ) : null}

        {logPublication ? (
          <section className="os-day os-day-gated" aria-label="Log chapter">
            <PublishedChapterDelivery
              className="os-log-setup-session"
              label="Log chapter"
              onCompleted={(current, run) =>
                savePublishedLogSetup(current, logPublication.chapter, run)
              }
              publication={logPublication}
            />
          </section>
        ) : (
        <section className={`os-log-section${logToolOpen ? " os-log-open" : ""}`} aria-label="Daily Log">
          {!logToolOpen && !showTodayPreviews ? <button className="os-log-entry os-routine-create" type="button" onClick={() => openLogTool(0)}>{timetableEnabled?'Timetable':'Log'}</button> : null}
          <div className="os-log-tool-content" inert={!logToolOpen} aria-hidden={!logToolOpen}>
          {timetableEnabled&&<h2 className="os-timetable-outer-title">{logAppIndex===0?'Timetable':'Week'}</h2>}
          <SwipeSession
            attentionKey={`today-log:${logAppVersion}`}
            availableIndices={weekBack.side !== "current" ? [1] : Array.from(
              { length: logBack.side === "today" ? logAppMaxIndex + 1 : 1 },
              (_, index) => index,
            )}
            className={`os-log-session os-note-glass-session ${logBack.className} ${weekBack.className}`}
            index={logAppIndex}
            label="Log apps"
            maxIndex={logAppMaxIndex}
            onIndexChange={saveLogAppIndex}
          >
            {timetableEnabled ? <TimetablePage day={selectedTodayDay} onDay={setSelectedTodayDay} onBack={closeLogTool} onWeek={()=>{const day=selectedTodayDay||dateKey;setPlanningWeek(weekStartKey(day));setLogChosenDayKey(day);saveLogAppIndex(1);}}/> : logBack.side !== "today" ? (
              <LogHistoryPage
                days={recordedLogDays}
                conflicts={logConflicts}
                savedCopies={savedLogCopies}
                onChooseCopy={resolveLogCopy}
                sourceDay={logHistoryDay ? state.days[logHistoryDay] : undefined}
                todayKey={dateKey}
                onSave={(request) => saveLogChange(request.dateKey, day => {
                  const result = correctLogEntry({ ...state, days: { ...state.days, [request.dateKey]: day } }, request, dateKey);
                  if (result.error) throw new Error(result.error);
                  return result.state.days[request.dateKey];
                })}
                selectedDay={logBack.side === "day" ? logHistoryDay : null}
                onBack={(event) => logBack.flip(logBack.side === "day" ? "history" : "today", undefined, event.currentTarget)}
                onSelect={(key, source) => logBack.flip("day", () => setLogHistoryDay(key), source)}
              />
            ) : (
            <PageLayout
              className="os-log-page"
              headerLeft={<RoutineHeaderButton className="os-card-label" onClick={closeLogTool}>Back</RoutineHeaderButton>}
              headerRight={undefined}
              heading={
                <input
                  aria-label="What this day is called"
                  className="os-app-page-heading os-day-name-edit"
                  data-os-app-heading
                  id="day-heading"
                  maxLength={60}
                  onChange={(event) =>
                    updateToday((day) => setDayTitle(day, event.target.value))
                  }
                  placeholder={logTodayName}
                  value={today.title || ""}
                />
              }
              footer={logToolOpen ? <RoutineSwipeCue label="Week" onClick={() => saveLogAppIndex(1)} /> : undefined}
              placement="content-flow"
              theme="dark"
            >
              {logSaveError && <Feedback message={logSaveError} />}
              <div className="os-timeline">
            {visibleHours.map((hour) => {
              const slotStart = hourLabel(hour);
              const block = today.timeBlocks.find(
                (item) => item.start === slotStart,
              );
              const defaultTitle = defaultTitleForHour(hour);
              const isCurrentHour = hour === liveClockHour;
              const editingMain = isLogOpen && start === slotStart;
              const moments =
                block?.moments?.length
                  ? block.moments
                  : block?.note
                    ? [block.note]
                    : [];

              return (
                <article
                  className={`${
                    block ? "filled" : defaultTitle ? "suggested" : "empty"
                  }${isCurrentHour ? " is-current-hour" : ""}`}
                  data-log-hour={hour}
                  key={hour}
                >
                  <div className="os-time-range">
                    <strong aria-current={isCurrentHour ? "time" : undefined}>{isCurrentHour ? <span className="os-visually-hidden">Current hour: </span> : null}{slotStart}</strong>
                  </div>
                  {editingMain ? (
                    <form
                      className="os-inline-main-form"
                      onSubmit={saveTimeBlock}
                    >
                      <input
                        type="text"
                        name="mainActivity"
                        value={blockTitle}
                        onChange={(event) => setBlockTitle(event.target.value)}
                        placeholder="Type the main activity"
                        aria-label={`Main activity at ${slotStart}`}
                        maxLength={60}
                        autoFocus
                      />
                      <button type="submit" aria-label="Save main activity">
                        ✓
                      </button>
                      {formError ? (
                        <span className="os-form-error">{formError}</span>
                      ) : null}
                    </form>
                  ) : block ? (
                    <>
                      <div className="os-log-copy">
                        <button
                          className={
                            block.title || block.activity ? "" : "is-empty"
                          }
                          type="button"
                          onClick={() => openEdit(block)}
                        >
                          {block.title || block.activity || (isCurrentHour ? "Add activity" : "")}
                        </button>
                        {moments.length ? (
                          <ul>
                            {moments.map((moment, index) => (
                              <li key={`${block.id}-${index}`}>
                                {editingMomentKey === `${block.id}-${index}` ? (
                                  <form
                                    className="os-edit-moment-form"
                                    onSubmit={(event) =>
                                      saveMoment(event, block, index)
                                    }
                                  >
                                    <input
                                      aria-label={`Edit small moment at ${slotStart}`}
                                      autoFocus
                                      maxLength={100}
                                      name="moment"
                                      value={momentDraft}
                                      onChange={(event) =>
                                        setMomentDraft(event.target.value)
                                      }
                                    />
                                    <button type="submit" aria-label="Save small moment">
                                      ✓
                                    </button>
                                  </form>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      editMoment(block, index, moment)
                                    }
                                  >
                                    {moment}
                                  </button>
                                )}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </>
                  ) : (
                    <button
                      className="os-empty-hour"
                      type="button"
                      aria-label={`Edit activity at ${slotStart}`}
                      onClick={() => openHour(hour, defaultTitle)}
                    >
                      {defaultTitle || (isCurrentHour ? "Add activity" : "")}
                    </button>
                  )}
                  {!editingMain ? (
                    <button
                      className="os-add-moment"
                      type="button"
                      aria-label={`Add a small moment at ${slotStart}`}
                      onClick={() => {
                        if (!block?.title && !block?.activity) {
                          openHour(hour, defaultTitle);
                          return;
                        }
                        logNewMomentDraft.current = { day: dateKey, expected: logBlockSignature(block) };
                        setMomentHour(hour);
                        setNewMoment("");
                      }}
                    >
                      +
                    </button>
                  ) : null}
                  {momentHour === hour ? (
                    <form
                      className="os-inline-moment-form"
                      onSubmit={(event) => addMoment(event, hour)}
                    >
                      <span aria-hidden="true">+</span>
                      <input
                        type="text"
                        value={newMoment}
                        onChange={(event) => setNewMoment(event.target.value)}
                        placeholder="Add a smaller moment"
                        aria-label={`Small moment at ${slotStart}`}
                        maxLength={100}
                        autoFocus
                      />
                      <button type="submit" aria-label="Save small moment">
                        ✓
                      </button>
                    </form>
                  ) : null}
                </article>
              );
            })}
            {logEndHour < CIRCLE_DAY_START_HOUR + 23 && !(logPreviewHour !== null && logPreviewHour > logEndHour) ? (
              <button
                className="os-expand-hour"
                type="button"
                aria-label={`Add ${hourLabel(logEndHour + 1)} to the log`}
                onClick={() =>
                  updateToday((day) =>
                    setDayLogRange(day, CIRCLE_DAY_START_HOUR, logEndHour + 1),
                  )
                }
              >
                +
              </button>
            ) : null}
              </div>
            </PageLayout>
            )}

            {/* Week opens independently of its retained setup Chapters. */}
            {weekBack.side !== "current" ? <WeekHistoryPage
              activity={weekActivityHistory(state)}
              weeks={recordedWeeks}
              selectedWeek={weekBack.side === "week" ? historyWeek : null}
              onPreviousGoals={Object.keys(state.goals.items).length ? () => { setPreviousGoals(true); weekBack.flip("current"); } : undefined}
              onBack={event => weekBack.flip(weekBack.side === "week" ? "history" : "current", () => setPreviousGoals(false), event.currentTarget)}
              onSelect={(key, source) => weekBack.flip("week", () => setHistoryWeek(key), source)}
            /> :
            <WeekPage
              logLabel={timetableEnabled?'Timetable':'Log'}
              previousGoals={previousGoals}
              previousGoalNavigation={<label>Week<select aria-label="Previous goals week" value={logWeekKey} onChange={event => { setPlanningWeek(event.target.value); setLogChosenDayKey(event.target.value); }}>{[...new Set([logWeekKey, ...Object.values(state.goals.items).filter(goal => goal.scope === 'week').map(goal => goal.dateKey)])].sort().reverse().map(key => <option key={key} value={key}>{key}</option>)}</select></label>}
              planner={<WeekPlanner weekKey={logWeekKey} onWeek={key => { setPlanningWeek(key); setLogChosenDayKey(key); }} onPlannedDay={timetableEnabled?day=>{setSelectedTodayDay(day);setLogChosenDayKey(day);}:undefined} onDay={day => { setSelectedTodayDay(day); closeLogTool(); }} onPreviousGoals={() => setPreviousGoals(true)} />}
              weekKey={logWeekKey}
              goals={logWeekGoals}
              days={logWeekDays}
              selectedDay={logChosenDay}
              todayKey={dateKey}
              newEditorId={newGoalEditorId}
              leavingGoalIds={leavingGoalIds}
              fadingGoalIds={fadingGoalIds}
              leavingTaskIds={leavingMissionIds}
              fadingTaskIds={fadingMissionIds}
              onClearGoal={id => updateState(current => finishWeekGoalEdit(updateGoal(current, id, ""), id, archiveTask))}
              onClearStep={clearTask}
              onSelectDay={setLogChosenDayKey}
              onHistory={event => weekBack.flip("history", undefined, event.currentTarget)}
              onBack={previousGoals ? () => { if(new URLSearchParams(window.location.search).has('historyGoals'))router.push('/os/history');else setPreviousGoals(false); } : closeLogTool}
              onLog={() => {if(timetableEnabled)setSelectedTodayDay(logChosenDayKey||dateKey);saveLogAppIndex(0);}}
              onAddGoal={() => addGoalToWeek(logWeekKey)}
              onAddStep={addStepToGoal}
              onGoalText={(id, text) => updateState(current => updateGoal(current, id, text))}
              onFinishGoalEdit={finishGoalEdit}
              onStepText={changeTask}
              onFinishStepEdit={finishStepEdit}
              onToggleGoal={finishWeekGoal}
              onToggleStep={(id) => finishTask(id, "week")}
            />
            }
          </SwipeSession>
          </div>
        </section>
        )}
      </main>
  );
}
