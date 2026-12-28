"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animateFrameHeight } from "../app-session";
import { CreativeButton } from "../button-engine";
import { CheckboxFace } from "../checkbox-face";
import { useCircleState } from "../circle-os-shell";
import { dayRecord, getDateKey, habitCompletionId, routineHabitVisible, toggleProtocolRecordItem } from "../circle-os-model.js";
import { goalById, goalStepForTask, stepsForDay, taskIsUnderDoneGoal } from "../goal-model.js";
import { scheduleActive } from "../routine-schedule.js";
import { plannedDayItems } from '../timetable-completion';
import {useRoutineClock} from '../use-routine-clock';
import {circleClock,planDayRows,todayTimetable} from '../timetable-model';
import {dayItems,dayProtocol,shiftDay} from '../today/day-model';
import { useWriting } from "../writing-provider";
import { HomeQuickAdd } from "./home-quick-add";
import "./home-actions.css";

type Item = { id: string; text: string; checked: boolean; nonNegotiable?: boolean; disabled?: boolean; check: (checked: boolean) => void };

function StackWords({item}:{item:Item}) {
  return <span>{item.text}{item.nonNegotiable && <> <small className="os-home-term-kind" aria-label="Non-negotiable">N/N</small></>}</span>;
}

function HomeStack({ label, items, checkStyle = "habit" }: { label: string; items: Item[]; checkStyle?: "habit" | "task" }) {
  const [selection, setSelection] = useState("");
  const [outgoing, setOutgoing] = useState<Item>();
  const [direction, setDirection] = useState(1);
  const index = Math.max(0, items.findIndex(item => item.id === selection));
  const visible = items[index];
  const frame = useRef<HTMLDivElement>(null);
  const currentBar = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const growth = useRef<Animation | null>(null);
  const frozenHeight = useRef(0);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const move = useRef<(offset: number) => boolean>(() => false);

  useEffect(() => {
    move.current = offset => {
      if (!visible || items.length < 2) return false;
      if (busy.current) return true;
      const next = items[(index + offset + items.length) % items.length];
      if (!next) return false;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setSelection(next.id);
        return true;
      }
      busy.current = true;
      growth.current?.cancel();
      if (frame.current) {
        frozenHeight.current = frame.current.getBoundingClientRect().height;
        frame.current.style.setProperty('height', `${frozenHeight.current}px`);
      }
      setDirection(Math.sign(offset));
      setOutgoing(visible);
      setSelection(next.id);
      return true;
    };
  }, [index, items, visible]);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element || outgoing || !frozenHeight.current) return;
    element.style.removeProperty('height');
    const next = currentBar.current?.offsetHeight || element.offsetHeight;
    if (Math.abs(next - frozenHeight.current) > .5 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      growth.current = animateFrameHeight(element, frozenHeight.current, next, growth.current,
        {duration:320,easing:'cubic-bezier(.22,.8,.2,1)'});
      element.dataset.growing = 'true';
      growth.current.onfinish = () => { delete element.dataset.growing; busy.current = false; };
    } else busy.current = false;
    frozenHeight.current = 0;
  }, [outgoing, visible?.id]);
  useEffect(() => () => { growth.current?.cancel(); }, []);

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
  const moving = Boolean(outgoing && outgoing.id !== visible.id);
  return <section className="os-home-category" aria-label={label}>
    <div className="os-home-category-heading"><h2>{label}</h2>
      {items.length > 1 && <button type="button" className="os-home-position" disabled={moving}
        aria-label={`Next ${label.toLowerCase()} item, ${index + 1} of ${items.length}`}
        onClick={() => move.current(1)}>{index + 1} of {items.length}</button>}
    </div>
    <div ref={frame} className="os-home-stack" tabIndex={0} role="group"
      aria-label={`${label}, ${index + 1} of ${items.length}. Use up and down arrows to browse.`}
      data-direction={direction}
      data-depth={Math.min(3, items.length)}
      data-moving={moving}
      onKeyDown={event => {
        const offset = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
        if (offset && move.current(offset)) {
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
        }
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        const control = (event.target as HTMLElement).closest('button');
        gesture.current = !control && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { gesture.current = null; }}
      onTouchEnd={event => {
        const start = gesture.current;
        gesture.current = null;
        if (!start) return;
        const touch = event.changedTouches[0];
        const delta = start.y - touch.clientY;
        if (Math.abs(delta) > Math.max(24, Math.abs(start.x - touch.clientX) * 1.25)) move.current(Math.sign(delta));
      }}>
      {items.length > 2 && <div className="os-home-rim os-home-rim-third os-home-glass" aria-hidden="true" />}
      {items.length > 1 && <div className="os-home-rim os-home-rim-second os-home-glass" aria-hidden="true" />}
      {moving && outgoing && <div key={`leaving-${outgoing.id}`} className="os-home-bar os-home-bar-outgoing"
        aria-hidden="true" onAnimationEnd={event => { if (event.target === event.currentTarget) setOutgoing(undefined); }}><StackWords item={outgoing} /><span className="os-home-checkbox-placeholder" aria-pressed={outgoing.checked}><CheckboxFace /></span></div>}
      <div ref={currentBar} className="os-home-bar os-home-bar-current" key={visible.id}>
        <StackWords item={visible} />
        <CreativeButton aria-label={`${visible.checked ? "Undo" : "Complete"}: ${visible.text}`}
          aria-pressed={visible.checked} className={`os-row-tick os-row-tick-${checkStyle}`} keepMountedOnSuccess
          disabled={moving || visible.disabled}
          onClick={() => visible.check(!visible.checked)} release="latch" role="habit" styleId="soft-clay" type="button" />
      </div>
    </div>
  </section>;
}

export function HomeActions() {
  const { state, ready, dateKey, toggleRoutineHabit, changeTaskCompletion, saveWeekGoalCompletion, setOccurrenceCompletion, saveProtocolChange, timetableError,timetableEnabled } = useCircleState();
  const [protocolPending,setProtocolPending]=useState(false);
  const protocolSaving=useRef(false);
  const [completionError,setCompletionError]=useState('');
  const clock=useRoutineClock();
  const writing = useWriting();
  if (!ready) return null;
  const protocol=dayProtocol(state,dateKey,dateKey);
  const protocolItems:Item[]=protocol ? ['non-negotiable','negotiable'].flatMap(kind=>protocol.terms.filter(term=>term.kind===kind).map(term=>({
    id:term.id,text:term.text,checked:term.completed,nonNegotiable:kind==='non-negotiable',disabled:!protocol.editable || protocolPending,
    check:()=>{
      if(!protocol.editable || protocolSaving.current)return;
      protocolSaving.current=true;setProtocolPending(true);
      void saveProtocolChange(protocol.run.id,latest=>{
        const current=dayProtocol(latest,dateKey,getDateKey());
        if(!current?.editable || current.run.id!==protocol.run.id)return latest;
        // Set the requested value, so retry cannot undo a successful check.
        const item=current.terms.find(item=>item.id===term.id);
        return item && item.completed===term.completed ? toggleProtocolRecordItem(latest,protocol.run.id,term.id,dateKey) : latest;
      }).finally(()=>{protocolSaving.current=false;setProtocolPending(false);});
    }
  }))) : [];
  const completedTasks = new Set(dayRecord(state, dateKey).tasks.map(task => task.id));
  const managed=state.routinePlans || [], planned=plannedDayItems(state,dateKey,dateKey);
  const habits: Item[] = Object.values(state.habits.definitions)
    .filter(habit=>!managed.some(p=>p.kind==='habit'&&p.itemId===habit.id))
    .filter(habit => habit.status === "active" && habit.text.trim() && routineHabitVisible(state, habit, dateKey))
    .map(habit => ({ id: habit.id, text: habit.action || habit.text,
      checked: Boolean(state.habits.completions[habitCompletionId(habit.id, dateKey)]?.completed),
      check: checked => toggleRoutineHabit(habit.id, checked) }));
  const tasks: Item[] = Object.values(state.tasks.items).flatMap(task => {
    if(managed.some(p=>p.kind==='task'&&p.itemId===task.id))return [];
    const step = goalStepForTask(state, task.id);
    const checked = completedTasks.has(task.id);
    const due = scheduleActive(task.schedule, dateKey) && (task.schedule?.mode !== "once" || task.schedule.start === dateKey);
    if (!task.text.trim() || task.status === "archived" || (step?.dateKey && step.dateKey !== dateKey) ||
      (!checked && (task.status !== "open" || !due || taskIsUnderDoneGoal(state, task.id)))) return [];
    return [{ id: task.id, text: task.text, checked, check: value => changeTaskCompletion(task.id, value, step ? "week" : "routine") }];
  });
  for(const row of planned.filter(r=>!timetableEnabled||r.plannedStart==null)) (row.kind==='habit'?habits:tasks).push({id:row.id,text:row.text,checked:row.checked,check:checked=>row.kind==='habit'?toggleRoutineHabit(row.id,checked):changeTaskCompletion(row.id,checked,row.linked?'week':'routine')});
  const todayGoalIds = new Set(stepsForDay(state, dateKey).filter(step => step.text.trim()).map(step => step.goalId));
  for (const goal of Object.values(state.goals.items)) {
    if (goal.scope === "week" && goal.createdAt && getDateKey(new Date(goal.createdAt)) === dateKey) todayGoalIds.add(goal.id);
  }
  const goals: Item[] = [...todayGoalIds].flatMap(id => {
    const goal = goalById(state, id);
    if (state.goals.items[id]?.removedAt || !goal?.text.trim() || goal.scope !== "week" ||
      (goal.done && (!goal.completedAt || getDateKey(new Date(goal.completedAt)) !== dateKey))) return [];
    return [{ id, text: goal.text, checked: goal.done, check: checked => saveWeekGoalCompletion(id, checked) }];
  });
  const availablePlans=managed.filter(p=>p.kind==='habit'?state.habits.definitions[p.itemId]?.status==='active':state.tasks.items[p.itemId]&&state.tasks.items[p.itemId].status!=='archived'&&!taskIsUnderDoneGoal(state,p.itemId));
  const currentItems=todayTimetable(planDayRows(availablePlans,dateKey),circleClock(clock).minute,planDayRows(availablePlans,shiftDay(dateKey,-1))).now;
  const now:Item[]=currentItems.filter(row=>row.kind==='task').map(row=>{
    const item=dayItems(state,row.day,dateKey).find(item=>item.kind===row.kind&&item.id===row.itemId);
    return {id:row.id,text:item?.text??row.action,checked:item?.checked??false,check:checked=>{
      setCompletionError('');
      void setOccurrenceCompletion({kind:row.kind,itemId:row.itemId,day:row.day,planId:row.planId},checked,item?.linked?'week':'routine')
        .catch(cause=>setCompletionError(cause instanceof Error?cause.message:'Could not save. Try again.'));
    }};
  });
  return <>
    {timetableError && <p role="alert">{timetableError}</p>}
    {completionError && <p role="alert">{completionError}</p>}
    {Boolean((timetableEnabled&&now.length) || habits.length || tasks.length || protocolItems.length || goals.length) && <div className="os-home-stacks">
      {timetableEnabled&&now.length>0&&<HomeStack label="Now" items={now} checkStyle="task" />}
      {habits.length > 0 && <HomeStack label="Habits" items={habits} />}
      {tasks.length > 0 && <HomeStack label="Tasks & Week steps" items={tasks} checkStyle="task" />}
      {protocolItems.length > 0 && <HomeStack key={protocol!.run.id} label={protocol!.run.name.trim() || 'Monk Mode'} items={protocolItems} />}
      {goals.length > 0 && <HomeStack label="Goals" items={goals} />}
    </div>}
    {writing && <HomeQuickAdd writing={writing} />}
  </>;
}
