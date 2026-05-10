"use client";

import { useState } from "react";
import {
  IconArrowRight,
  IconBrain,
  IconChefHat,
  IconFlame,
  IconMoodSmile,
  IconSchool,
  IconSparkles,
  IconTargetArrow,
} from "@tabler/icons-react";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { todayValue, useStreakwiseStore } from "@/lib/store/useStreakwiseStore";

type TipTone = "nutrition" | "uni" | "routine";

const patterns = [
  {
    title: "Best day",
    value: "Wednesday",
    body: "You completed every planned item after starting with study first.",
    tone: "green",
  },
  {
    title: "Watch point",
    value: "Aldi days",
    body: "Gym and food logs are easier to miss after longer work shifts.",
    tone: "gold",
  },
  {
    title: "Recovery signal",
    value: "Sleep dips",
    body: "Mood tracks lower on the mornings after less than 7 hours.",
    tone: "purple",
  },
];

const tips = [
  {
    category: "Nutrition",
    title: "Make food logging tiny",
    body: "On work days, log the rough meal first and tidy the numbers later. A rough log beats no log.",
    action: "Add food reminder",
    tone: "nutrition" as const,
  },
  {
    category: "Uni",
    title: "Protect the first study block",
    body: "Your strongest study days start before noon. Put one 30-minute review block before admin.",
    action: "Plan study block",
    tone: "uni" as const,
  },
  {
    category: "Routine",
    title: "Use a lighter gym fallback",
    body: "When work runs long, swap the full session for a 20-minute walk and keep the chain alive.",
    action: "Use fallback",
    tone: "routine" as const,
  },
];

export function CoachScreen() {
  const [savedTip, setSavedTip] = useState<string | null>(null);
  const tasks = useStreakwiseStore((state) => state.tasks);
  const foods = useStreakwiseStore((state) => state.foods);
  const health = useStreakwiseStore((state) => state.health);
  const today = todayValue();
  const todayTasks = tasks.filter((task) => task.date === today);
  const completion = todayTasks.length ? Math.round((todayTasks.filter((task) => task.done).length / todayTasks.length) * 100) : 0;
  const focusArea = foods.length === 0 ? "Food" : health.water < 8 ? "Water" : completion < 70 ? "Tasks" : "Routine";

  return (
    <div>
      <ScreenHeader overline="Weekly insights" title="Coach" />

      <Card className="mb-3 bg-streakwise-purple-50/70">
        <div className="flex items-start gap-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-streakwise-purple-500 text-white">
            <IconSparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold text-streakwise-purple-700">Weekly readout</h2>
              <Badge tone="purple">Draft</Badge>
            </div>
            <p className="text-[12px] leading-5 text-text-secondary">
              You are most consistent when the day starts with one clear task. Based on today, the main opportunity is {focusArea.toLowerCase()}.
            </p>
          </div>
        </div>
      </Card>

      <div className="mb-3 grid grid-cols-3 gap-1.5">
        <ScoreCard label="Complete" value={`${completion}%`} />
        <ScoreCard label="Food logs" value={String(foods.length)} />
        <ScoreCard label="Focus" value={focusArea} />
      </div>

      <Card className="mb-3 space-y-2">
        <div className="flex items-center gap-1.5">
          <IconBrain className="h-4 w-4 text-streakwise-purple-500" />
          <h2 className="text-[13px] font-semibold text-text-primary">Patterns</h2>
        </div>
        <div className="space-y-1.5">
          {patterns.map((pattern) => (
            <div key={pattern.title} className="rounded-[12px] bg-bg-secondary px-3 py-2">
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">{pattern.title}</p>
                <Badge tone={pattern.tone === "green" ? "green" : pattern.tone === "gold" ? "gold" : "purple"}>{pattern.value}</Badge>
              </div>
              <p className="text-[12px] leading-5 text-text-secondary">{pattern.body}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-text-primary">Suggested adjustments</h2>
        <Badge tone={savedTip ? "green" : "neutral"}>{savedTip ? "Saved" : "3 tips"}</Badge>
      </div>

      <div className="space-y-2">
        {tips.map((tip) => (
          <TipCard
            key={tip.title}
            tip={tip}
            saved={savedTip === tip.title}
            onSave={() => setSavedTip(tip.title)}
          />
        ))}
      </div>

      <Card className="mt-3 flex items-center gap-2 text-[12px] text-text-secondary">
        <IconTargetArrow className="h-4 w-4 shrink-0 text-streakwise-purple-500" />
        <span>
          Real AI insights will use your logged habits, food, mood, gym, and calendar data once the backend is connected.
        </span>
      </Card>
    </div>
  );
}

function ScoreCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[12px] bg-bg-secondary px-2.5 py-2">
      <p className="mb-1 text-[10px] font-medium text-text-tertiary">{label}</p>
      <p className="truncate text-[17px] font-semibold text-text-primary">{value}</p>
    </div>
  );
}

function TipCard({
  tip,
  saved,
  onSave,
}: {
  tip: { category: string; title: string; body: string; action: string; tone: TipTone };
  saved: boolean;
  onSave: () => void;
}) {
  const Icon = tip.tone === "nutrition" ? IconChefHat : tip.tone === "uni" ? IconSchool : IconFlame;

  return (
    <Card className={cn("space-y-2", saved && "border-streakwise-green-300 bg-streakwise-green-50/70")}>
      <div className="flex items-start gap-2">
        <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px]", toneClasses(tip.tone))}>
          <Icon className="h-4.5 w-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-text-tertiary">{tip.category}</p>
              <h3 className="text-[14px] font-semibold text-text-primary">{tip.title}</h3>
            </div>
            {saved && <Badge tone="green">Saved</Badge>}
          </div>
          <p className="text-[12px] leading-5 text-text-secondary">{tip.body}</p>
        </div>
      </div>
      <Button variant={saved ? "secondary" : "primary"} onClick={onSave} className="w-full">
        {tip.action}
        <IconArrowRight className="h-4 w-4" />
      </Button>
    </Card>
  );
}

function toneClasses(tone: TipTone) {
  if (tone === "nutrition") return "bg-streakwise-red-50 text-streakwise-red-700";
  if (tone === "uni") return "bg-blue-50 text-streakwise-blue-600";
  return "bg-streakwise-gold-50 text-streakwise-gold-900";
}
