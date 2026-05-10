"use client";

import { useMemo, useState } from "react";
import {
  IconBriefcase,
  IconCalendarEvent,
  IconCheck,
  IconClock,
  IconSchool,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { todayValue, useStreakwiseStore } from "@/lib/store/useStreakwiseStore";

type DayState = "good" | "partial" | "empty" | "today";
type BlockTone = "work" | "uni" | "personal";

type WeekDay = {
  date: string;
  label: string;
  dayNumber: number;
  state: DayState;
  complete: number;
  total: number;
};

type ScheduleBlock = {
  id: string;
  date: string;
  title: string;
  time: string;
  tone: BlockTone;
  note: string;
};

function formatTimeLabel(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: "2-digit" }).format(date);
}

const weekDays: WeekDay[] = [
  { date: "2026-05-04", label: "Mon", dayNumber: 4, state: "good", complete: 5, total: 5 },
  { date: "2026-05-05", label: "Tue", dayNumber: 5, state: "partial", complete: 3, total: 5 },
  { date: "2026-05-06", label: "Wed", dayNumber: 6, state: "good", complete: 4, total: 4 },
  { date: "2026-05-07", label: "Thu", dayNumber: 7, state: "partial", complete: 4, total: 6 },
  { date: "2026-05-08", label: "Fri", dayNumber: 8, state: "today", complete: 3, total: 5 },
  { date: "2026-05-09", label: "Sat", dayNumber: 9, state: "empty", complete: 0, total: 3 },
  { date: "2026-05-10", label: "Sun", dayNumber: 10, state: "empty", complete: 0, total: 2 },
];

const scheduleBlocks: ScheduleBlock[] = [
  { id: "block-1", date: "2026-05-08", title: "Work shift", time: "8:00 AM - 2:00 PM", tone: "work", note: "Pack lunch and log water before leaving." },
  { id: "block-2", date: "2026-05-08", title: "Uni quiz", time: "7:00 PM", tone: "uni", note: "Quick review before submitting." },
  { id: "block-3", date: "2026-05-08", title: "Gym push", time: "5:30 PM", tone: "personal", note: "Bench, shoulders, triceps." },
  { id: "block-4", date: "2026-05-09", title: "Meal prep", time: "11:00 AM", tone: "personal", note: "Make two easy lunches." },
  { id: "block-5", date: "2026-05-10", title: "Reset week", time: "6:00 PM", tone: "personal", note: "Plan classes, work, and training." },
];

const habits = [
  { name: "Sleep logged", done: 5, total: 7, tone: "purple" },
  { name: "Water target", done: 4, total: 7, tone: "green" },
  { name: "Food logged", done: 4, total: 7, tone: "red" },
  { name: "Study block", done: 3, total: 5, tone: "blue" },
  { name: "Gym session", done: 2, total: 4, tone: "gold" },
];

const dayGoals = {
  "2026-05-08": [
    { label: "Sleep logged", done: true },
    { label: "Water target", done: true },
    { label: "Food logged", done: false },
    { label: "Gym planned", done: true },
    { label: "Study block", done: false },
  ],
  "2026-05-09": [
    { label: "Sleep logged", done: false },
    { label: "Water target", done: false },
    { label: "Food logged", done: false },
    { label: "Meal prep", done: false },
  ],
  "2026-05-10": [
    { label: "Sleep logged", done: false },
    { label: "Water target", done: false },
    { label: "Food logged", done: false },
    { label: "Week reset", done: false },
  ],
} satisfies Record<string, { label: string; done: boolean }[]>;

export function WeekScreen() {
  const [selectedDate, setSelectedDate] = useState(todayValue());
  const storedTasks = useStreakwiseStore((state) => state.tasks);
  const health = useStreakwiseStore((state) => state.health);
  const foods = useStreakwiseStore((state) => state.foods);
  const exercises = useStreakwiseStore((state) => state.exercises);
  const selectedDay = weekDays.find((day) => day.date === selectedDate) ?? weekDays[4];
  const storedBlocks = storedTasks
    .filter((task) => task.date === selectedDate)
    .map<ScheduleBlock>((task) => ({
      id: `task-${task.id}`,
      date: task.date,
      title: task.title,
      time: task.time ? formatTimeLabel(task.time) : "Any time",
      tone: task.category === "Uni" ? "uni" : task.category === "Work" ? "work" : "personal",
      note: task.done ? "Added from Log and already done." : "Added from Log calendar planning.",
    }));
  const selectedBlocks = [...scheduleBlocks.filter((block) => block.date === selectedDate), ...storedBlocks];
  const todayGoals = [
    { label: "Sleep logged", done: health.sleep > 0 },
    { label: "Water target", done: health.water >= 8 },
    { label: "Food logged", done: foods.length > 0 },
    { label: "Gym planned", done: exercises.length > 0 },
    { label: "Tasks done", done: storedTasks.some((task) => task.date === selectedDate && task.done) },
  ];
  const selectedGoals = selectedDate === todayValue()
    ? todayGoals
    : (dayGoals[selectedDate as keyof typeof dayGoals] ?? [
        { label: "Sleep logged", done: false },
        { label: "Water target", done: false },
        { label: "Food logged", done: false },
      ]);

  const weeklyTotals = useMemo(() => {
    const complete = weekDays.reduce((sum, day) => sum + day.complete, 0);
    const total = weekDays.reduce((sum, day) => sum + day.total, 0);
    return { complete, total, pct: Math.round((complete / total) * 100) };
  }, []);

  return (
    <div>
      <ScreenHeader overline="This week" title="Week view" />

      <Card className="mb-3 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold text-text-primary">4-10 May</p>
            <p className="text-[11px] text-text-tertiary">{weeklyTotals.complete} of {weeklyTotals.total} logged</p>
          </div>
          <Badge tone="purple">{weeklyTotals.pct}%</Badge>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => (
            <button
              key={day.date}
              onClick={() => setSelectedDate(day.date)}
              className={cn(
                "flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-[12px] border border-transparent text-[11px] transition",
                selectedDate === day.date ? "border-streakwise-purple-500 bg-streakwise-purple-50" : "bg-bg-secondary",
              )}
            >
              <span className="font-medium text-text-tertiary">{day.label}</span>
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold",
                  day.state === "good" && "bg-streakwise-green-50 text-streakwise-green-700",
                  day.state === "partial" && "bg-streakwise-gold-50 text-streakwise-gold-900",
                  day.state === "empty" && "bg-bg-primary text-text-tertiary",
                  day.state === "today" && "bg-streakwise-purple-500 text-white",
                )}
              >
                {day.dayNumber}
              </span>
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  day.state === "good" && "bg-streakwise-green-300",
                  day.state === "partial" && "bg-streakwise-gold-400",
                  day.state === "today" && "bg-streakwise-purple-500",
                  day.state === "empty" && "bg-border-secondary",
                )}
              />
            </button>
          ))}
        </div>
      </Card>

      <Card className="mb-3 bg-streakwise-purple-50/60">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Selected day</p>
            <h2 className="text-[15px] font-semibold text-streakwise-purple-700">
              {selectedDay.label}, {selectedDay.dayNumber} May
            </h2>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge tone={selectedDay.complete === selectedDay.total ? "green" : "gold"}>
              {selectedDay.complete}/{selectedDay.total}
            </Badge>
            <Badge tone="neutral">{selectedBlocks.length} planned</Badge>
          </div>
        </div>

        <div className="space-y-1.5">
          {selectedBlocks.length === 0 ? (
            <p className="py-2 text-[12px] text-text-tertiary">Nothing planned yet.</p>
          ) : (
            selectedBlocks.map((block) => <ScheduleItem key={block.id} block={block} />)
          )}
        </div>
      </Card>

      <Card className="mb-3 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-text-primary">Day goals</h2>
          <Badge tone={selectedGoals.every((goal) => goal.done) ? "green" : "gold"}>
            {selectedGoals.filter((goal) => goal.done).length}/{selectedGoals.length}
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {selectedGoals.map((goal) => (
            <div
              key={goal.label}
              className={cn(
                "flex items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[11px] font-medium",
                goal.done ? "bg-streakwise-green-50 text-streakwise-green-700" : "bg-streakwise-red-50 text-streakwise-red-700",
              )}
            >
              {goal.done ? <IconCheck className="h-3.5 w-3.5" /> : <IconX className="h-3.5 w-3.5" />}
              <span className="min-w-0 truncate">{goal.label}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[13px] font-semibold text-text-primary">Habit breakdown</h2>
            <p className="text-[11px] text-text-tertiary">Weekly goal progress</p>
          </div>
          <Badge tone="neutral">7 days</Badge>
        </div>
        <div className="space-y-2">
          {habits.map((habit) => (
            <div key={habit.name}>
              <div className="mb-1 flex items-center justify-between text-[12px]">
                <span className="font-medium text-text-primary">{habit.name}</span>
                <span className="text-text-tertiary">{habit.done}/{habit.total}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-bg-secondary">
                <div
                  className={cn(
                    "h-full rounded-full",
                    habit.tone === "purple" && "bg-streakwise-purple-500",
                    habit.tone === "green" && "bg-streakwise-green-300",
                    habit.tone === "red" && "bg-streakwise-red-500",
                    habit.tone === "blue" && "bg-streakwise-blue-600",
                    habit.tone === "gold" && "bg-streakwise-gold-400",
                  )}
                  style={{ width: `${Math.round((habit.done / habit.total) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ScheduleItem({ block }: { block: ScheduleBlock }) {
  const Icon = block.tone === "work" ? IconBriefcase : block.tone === "uni" ? IconSchool : IconUser;
  const toneClass = {
    work: "bg-streakwise-purple-50 text-streakwise-purple-700",
    uni: "bg-blue-50 text-streakwise-blue-600",
    personal: "bg-streakwise-gold-50 text-streakwise-gold-900",
  }[block.tone];

  return (
    <div className="flex gap-2 rounded-[12px] bg-bg-primary px-3 py-2">
      <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]", toneClass)}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[13px] font-semibold text-text-primary">{block.title}</p>
          <IconCalendarEvent className="h-3.5 w-3.5 shrink-0 text-text-tertiary" />
        </div>
        <p className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-text-tertiary">
          <IconClock className="h-3 w-3" />
          {block.time}
        </p>
        <p className="mt-1 text-[11px] leading-4 text-text-secondary">{block.note}</p>
      </div>
    </div>
  );
}
