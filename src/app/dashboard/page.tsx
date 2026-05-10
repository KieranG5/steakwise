"use client";

import { IconFlame, IconMoon, IconScale, IconWaterpolo } from "@tabler/icons-react";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/overview/ProgressRing";
import { TaskCategory } from "@/components/overview/TaskCategory";
import { type TaskCategory as TaskCategoryName, todayValue, useStreakwiseStore } from "@/lib/store/useStreakwiseStore";

const categoryMeta: { title: TaskCategoryName; tone: "purple" | "blue" | "gold" }[] = [
  { title: "Work", tone: "purple" },
  { title: "Uni", tone: "blue" },
  { title: "Personal", tone: "gold" },
];

function formatTodayTitle() {
  return new Intl.DateTimeFormat("en-AU", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
}

export default function DashboardPage() {
  const tasks = useStreakwiseStore((state) => state.tasks);
  const health = useStreakwiseStore((state) => state.health);
  const foods = useStreakwiseStore((state) => state.foods);
  const mood = useStreakwiseStore((state) => state.mood);
  const toggleTask = useStreakwiseStore((state) => state.toggleTask);
  const today = todayValue();
  const todayTasks = tasks.filter((task) => task.date === today);
  const done = todayTasks.filter((task) => task.done).length;
  const total = todayTasks.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const onTrack = total === 0 ? "Plan today" : pct >= 60 ? "On track" : "Needs focus";

  return (
    <div>
      <ScreenHeader overline="Good evening, Kieran" title={formatTodayTitle()} />

      <Card tone="purple" className="mb-2.5 flex items-center gap-3 border-0">
        <ProgressRing value={pct} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[24px] font-semibold leading-none text-streakwise-purple-700">{done} / {total}</div>
              <div className="mt-1 text-[12px] font-medium text-streakwise-purple-500">done today</div>
            </div>
            <Badge tone="gold">
              <IconFlame className="h-3 w-3" />
              {Math.max(1, done)} day
            </Badge>
          </div>
        </div>
      </Card>

      <div className="mb-3 grid grid-cols-3 gap-1.5">
        <StatCard icon={<IconMoon className="h-4 w-4" />} label="Sleep" value={String(health.sleep)} unit="hrs" />
        <StatCard icon={<IconWaterpolo className="h-4 w-4" />} label="Water" value={String(health.water)} unit="/ 8" />
        <StatCard icon={<IconScale className="h-4 w-4" />} label="Weight" value={health.weight || "-"} unit="kg" />
      </div>

      <div className="mb-3 grid grid-cols-2 gap-1.5">
        <MiniCard label="Food logs" value={String(foods.length)} />
        <MiniCard label="Mood" value={`${mood.score}/5`} />
      </div>

      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Today</p>
        <Badge tone={pct >= 60 ? "green" : "gold"}>{onTrack}</Badge>
      </div>

      <div className="space-y-2">
        {categoryMeta.map((category) => (
          <TaskCategory
            key={category.title}
            title={category.title}
            tone={category.tone}
            onToggle={toggleTask}
            tasks={todayTasks
              .filter((task) => task.category === category.title)
              .map((task) => ({
                id: task.id,
                name: task.title,
                time: task.time,
                status: task.done ? "done" : "open",
              }))}
          />
        ))}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="rounded-[10px] bg-bg-secondary px-3 py-2.5">
      <div className="mb-1 flex items-center justify-between text-text-tertiary">
        <span className="text-[11px] font-medium">{label}</span>
        {icon}
      </div>
      <div className="text-[19px] font-semibold leading-none text-text-primary">
        {value}
        <span className="ml-1 text-[11px] font-medium text-text-secondary">{unit}</span>
      </div>
    </div>
  );
}

function MiniCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[10px] bg-bg-secondary px-3 py-2">
      <p className="text-[11px] font-medium text-text-tertiary">{label}</p>
      <p className="mt-0.5 text-[17px] font-semibold text-text-primary">{value}</p>
    </div>
  );
}
