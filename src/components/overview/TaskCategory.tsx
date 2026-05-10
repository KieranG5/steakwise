"use client";

import { IconCheck, IconClock } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Task = {
  id: string;
  name: string;
  time?: string;
  status: "done" | "open" | "skipped";
};

export function TaskCategory({
  title,
  tone,
  tasks,
  onToggle,
}: {
  title: string;
  tone: "purple" | "blue" | "gold";
  tasks: Task[];
  onToggle?: (id: string) => void;
}) {
  const colorClass = {
    purple: "text-streakwise-purple-700",
    blue: "text-streakwise-blue-600",
    gold: "text-streakwise-gold-900",
  }[tone];

  return (
    <section className="rounded-[16px] border border-border-tertiary bg-bg-primary px-3 py-2.5">
      <div className={cn("mb-1.5 flex items-center justify-between text-[12px] font-semibold", colorClass)}>
        <span>{title}</span>
        <Badge tone={tone === "gold" ? "gold" : tone === "blue" ? "blue" : "purple"}>
          {tasks.filter((task) => task.status === "done").length}/{tasks.length}
        </Badge>
      </div>
      <div className="divide-y divide-border-tertiary">
        {tasks.length === 0 && <p className="py-3 text-[12px] text-text-tertiary">No tasks for today.</p>}
        {tasks.map((task) => (
          <div key={task.id} className="flex min-h-[34px] items-center gap-2 py-1.5">
            <button
              aria-label={`Toggle ${task.name}`}
              onClick={() => onToggle?.(task.id)}
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border-secondary bg-bg-primary text-transparent transition",
                task.status === "done" && "border-streakwise-green-300 bg-streakwise-green-50 text-streakwise-green-700",
              )}
            >
              <IconCheck className="h-3.5 w-3.5" />
            </button>
            <div className="min-w-0 flex-1">
              <div className={cn("truncate text-[13px] text-text-primary", task.status === "done" && "text-text-tertiary line-through")}>
                {task.name}
              </div>
              {task.time && (
                <div className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-text-tertiary">
                  <IconClock className="h-3 w-3" />
                  {task.time}
                </div>
              )}
            </div>
            {task.status === "done" ? (
              <span className="rounded-full bg-streakwise-green-50 px-2 py-1 text-[10px] font-semibold text-streakwise-green-700">Done</span>
            ) : (
              <button
                className={cn(
                  "rounded-full border border-border-tertiary px-2 py-1 text-[10px] font-medium text-text-tertiary",
                  task.status === "skipped" && "border-streakwise-gold-200 bg-streakwise-gold-50 text-streakwise-gold-800",
                )}
              >
                {task.status === "skipped" ? "Skipped" : "Skip"}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
