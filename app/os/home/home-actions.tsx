"use client";

import { useEffect, useRef, useState } from "react";
import { useCircleState } from "../circle-os-shell";
import { dayRecord, getDateKey, habitCompletionId, routineHabitVisible } from "../circle-os-model.js";
import { goalById, goalStepForTask, stepsForDay, taskIsUnderDoneGoal } from "../goal-model.js";
import { scheduleActive } from "../routine-schedule.js";
import { useWriting } from "../writing-provider";
import { HomeQuickAdd } from "./home-quick-add";
import "./home-actions.css";

type Item = { id: string; text: string; checked: boolean; check: (checked: boolean) => void };

function HomeStack({ label, items }: { label: string; items: Item[] }) {
  const [selection, setSelection] = useState("");
  const [outgoing, setOutgoing] = useState<Item>();
  const [direction, setDirection] = useState(1);
  const index = Math.max(0, items.findIndex(item => item.id === selection));
  const visible = items[index];
  const frame = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const move = useRef<(offset: number) => boolean>(() => false);

  useEffect(() => {
    move.current = offset => {
      const next = items[index + offset];
      if (!next || !visible) return false;
      setDirection(Math.sign(offset));
      setOutgoing(visible);
      setSelection(next.id);
      return true;
    };
  }, [index, items, visible]);

  useEffect(() => {
    const target = frame.current;
    let total = 0;
    let last = 0;
    let moved = false;
    function wheel(event: WheelEvent) {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || event.ctrlKey) return;
      const now = performance.now();
      if (now - last > 150) { total = 0; moved = false; }
      last = now;
      total += event.deltaY * (event.deltaMode ? 20 : 1);
      if (!moved && Math.abs(total) >= 20) moved = move.current(Math.sign(total));
      if (moved) event.preventDefault();
    }
    target?.addEventListener("wheel", wheel, { passive: false });
    return () => target?.removeEventListener("wheel", wheel);
  }, []);

  if (!visible) return null;
  return <section className="os-home-category" aria-label={label}>
    <h2>{label}</h2>
    <div ref={frame} className="os-home-stack" tabIndex={0} role="group"
      aria-label={`${label}, ${index + 1} of ${items.length}. Use up and down arrows to browse.`}
      data-direction={direction}
      data-depth={Math.min(3, items.length - index)}
      onKeyDown={event => {
        const offset = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
        if (offset && move.current(offset)) {
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
        }
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        gesture.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { gesture.current = null; }}
      onTouchEnd={event => {
        const start = gesture.current;
        gesture.current = null;
        if (!start) return;
        const touch = event.changedTouches[0];
        const delta = start.y - touch.clientY;
        if (Math.abs(delta) > Math.max(24, Math.abs(start.x - touch.clientX))) move.current(Math.sign(delta));
      }}>
      {outgoing && outgoing.id !== visible.id && <div key={outgoing.id} className="os-home-bar os-home-bar-outgoing"
        aria-hidden="true" onAnimationEnd={() => setOutgoing(undefined)}>{outgoing.text}</div>}
      <div className="os-home-bar os-home-bar-current" data-moving={Boolean(outgoing)} key={visible.id}>
        <span>{visible.text}</span>
        <label className="os-home-check">
          <input type="checkbox" checked={visible.checked} aria-label={`${visible.checked ? "Undo" : "Complete"}: ${visible.text}`}
            onChange={event => visible.check(event.currentTarget.checked)} />
        </label>
      </div>
    </div>
  </section>;
}

export function HomeActions() {
  const { state, ready, dateKey, toggleRoutineHabit, changeTaskCompletion, saveWeekGoalCompletion } = useCircleState();
  const writing = useWriting();
  if (!ready) return null;
  const completedTasks = new Set(dayRecord(state, dateKey).tasks.map(task => task.id));
  const habits: Item[] = Object.values(state.habits.definitions)
    .filter(habit => habit.status === "active" && habit.text.trim() && routineHabitVisible(state, habit, dateKey))
    .map(habit => ({ id: habit.id, text: habit.action || habit.text,
      checked: Boolean(state.habits.completions[habitCompletionId(habit.id, dateKey)]?.completed),
      check: checked => toggleRoutineHabit(habit.id, checked) }));
  const tasks: Item[] = Object.values(state.tasks.items).flatMap(task => {
    const step = goalStepForTask(state, task.id);
    const checked = completedTasks.has(task.id);
    const due = scheduleActive(task.schedule, dateKey) && (task.schedule?.mode !== "once" || task.schedule.start === dateKey);
    if (!task.text.trim() || task.status === "archived" || (step?.dateKey && step.dateKey !== dateKey) ||
      (!checked && (task.status !== "open" || !due || taskIsUnderDoneGoal(state, task.id)))) return [];
    return [{ id: task.id, text: task.text, checked, check: value => changeTaskCompletion(task.id, value, step ? "week" : "routine") }];
  });
  const goals: Item[] = [...new Set(stepsForDay(state, dateKey).filter(step => step.text.trim()).map(step => step.goalId))].flatMap(id => {
    const goal = goalById(state, id);
    if (!goal?.text.trim() || goal.scope !== "week" || (goal.done && (!goal.completedAt || getDateKey(new Date(goal.completedAt)) !== dateKey))) return [];
    return [{ id, text: goal.text, checked: goal.done, check: checked => saveWeekGoalCompletion(id, checked) }];
  });
  return <>
    {Boolean(habits.length || tasks.length || goals.length) && <div className="os-home-stacks">
      {habits.length > 0 && <HomeStack label="Habits" items={habits} />}
      {tasks.length > 0 && <HomeStack label="Tasks & Week steps" items={tasks} />}
      {goals.length > 0 && <HomeStack label="Goals" items={goals} />}
    </div>}
    {writing && <HomeQuickAdd writing={writing} />}
  </>;
}
