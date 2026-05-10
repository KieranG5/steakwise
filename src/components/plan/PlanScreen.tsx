"use client";

import { useMemo, useState } from "react";
import {
  IconArrowDown,
  IconArrowUp,
  IconBrain,
  IconCalendarTime,
  IconCheck,
  IconClock,
  IconRefresh,
  IconSparkles,
} from "@tabler/icons-react";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PlanTone = "work" | "uni" | "health" | "personal";

type PlanItem = {
  id: string;
  title: string;
  time: string;
  duration: string;
  tone: PlanTone;
  reason: string;
  done: boolean;
};

const morningPlan: PlanItem[] = [
  {
    id: "plan-1",
    title: "Water + breakfast",
    time: "7:30 AM",
    duration: "20 min",
    tone: "health",
    reason: "Start with a low-friction health win before the day gets noisy.",
    done: false,
  },
  {
    id: "plan-2",
    title: "Uni review block",
    time: "9:00 AM",
    duration: "45 min",
    tone: "uni",
    reason: "Use the morning for focus work while energy is highest.",
    done: false,
  },
  {
    id: "plan-3",
    title: "Work prep",
    time: "11:15 AM",
    duration: "15 min",
    tone: "work",
    reason: "Small prep task before shift so it does not leak into the evening.",
    done: false,
  },
  {
    id: "plan-4",
    title: "Gym push session",
    time: "5:30 PM",
    duration: "55 min",
    tone: "personal",
    reason: "Training after work is realistic, but before the late-night slump.",
    done: false,
  },
];

const lighterPlan: PlanItem[] = [
  {
    id: "alt-1",
    title: "Sleep catch-up plan",
    time: "7:45 AM",
    duration: "10 min",
    tone: "health",
    reason: "Keep the morning gentle when recovery matters more than intensity.",
    done: false,
  },
  {
    id: "alt-2",
    title: "Top 1 uni task",
    time: "10:00 AM",
    duration: "30 min",
    tone: "uni",
    reason: "One focused academic task keeps momentum without overloading the day.",
    done: false,
  },
  {
    id: "alt-3",
    title: "Walk + water",
    time: "4:30 PM",
    duration: "25 min",
    tone: "health",
    reason: "A light movement block protects the habit even if the gym slips.",
    done: false,
  },
  {
    id: "alt-4",
    title: "Evening reset",
    time: "8:30 PM",
    duration: "20 min",
    tone: "personal",
    reason: "Close the day with a simple reset instead of adding more pressure.",
    done: false,
  },
];

export function PlanScreen() {
  const [plan, setPlan] = useState(morningPlan);
  const [accepted, setAccepted] = useState(false);
  const [variant, setVariant] = useState<"balanced" | "lighter">("balanced");
  const completeCount = plan.filter((item) => item.done).length;

  const briefing = useMemo(() => {
    if (variant === "lighter") {
      return "Lighter day: protect the essentials, reduce friction, and leave space to recover.";
    }
    return "Balanced day: handle study early, keep work prep small, and leave training for the evening.";
  }, [variant]);

  const move = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= plan.length) return;
    setPlan((current) => {
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
    setAccepted(false);
  };

  const regenerate = () => {
    const nextVariant = variant === "balanced" ? "lighter" : "balanced";
    setVariant(nextVariant);
    setPlan(nextVariant === "balanced" ? morningPlan : lighterPlan);
    setAccepted(false);
  };

  return (
    <div>
      <ScreenHeader overline="Today" title="AI plan" />

      <Card className="mb-3 bg-streakwise-purple-50/70">
        <div className="flex items-start gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-streakwise-purple-500 text-white">
            <IconSparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold text-streakwise-purple-700">Morning briefing</h2>
              <Badge tone={accepted ? "green" : "purple"}>{accepted ? "Accepted" : "Draft"}</Badge>
            </div>
            <p className="text-[12px] leading-5 text-text-secondary">{briefing}</p>
          </div>
        </div>
      </Card>

      <Card className="mb-3 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-text-tertiary">Plan progress</p>
            <p className="text-[13px] font-semibold text-text-primary">
              {completeCount} of {plan.length} blocks done
            </p>
          </div>
          <Badge tone={completeCount === plan.length ? "green" : "neutral"}>{Math.round((completeCount / plan.length) * 100)}%</Badge>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-bg-secondary">
          <div className="h-full rounded-full bg-streakwise-purple-500" style={{ width: `${Math.round((completeCount / plan.length) * 100)}%` }} />
        </div>
      </Card>

      <div className="mb-3 space-y-2">
        {plan.map((item, index) => (
          <PlanBlock
            key={item.id}
            item={item}
            index={index}
            isFirst={index === 0}
            isLast={index === plan.length - 1}
            onMove={move}
            onToggle={() => {
              setPlan((current) => current.map((entry) => (entry.id === item.id ? { ...entry, done: !entry.done } : entry)));
              setAccepted(false);
            }}
          />
        ))}
      </div>

      <Card className="mb-3 space-y-2">
        <div className="flex items-center gap-1.5 text-[12px] font-semibold text-text-primary">
          <IconBrain className="h-4 w-4 text-streakwise-purple-500" />
          Why this order?
        </div>
        <p className="text-[12px] leading-5 text-text-secondary">
          The plan puts focus-heavy tasks before low-energy admin, keeps fixed commitments visible, and leaves flexible habits where they are easiest to complete.
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-2 pb-2">
        <Button variant="secondary" onClick={regenerate}>
          <IconRefresh className="h-4 w-4" />
          Regenerate
        </Button>
        <Button onClick={() => setAccepted(true)}>
          <IconCheck className="h-4 w-4" />
          Accept
        </Button>
      </div>
    </div>
  );
}

function PlanBlock({
  item,
  index,
  isFirst,
  isLast,
  onMove,
  onToggle,
}: {
  item: PlanItem;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  onMove: (index: number, direction: -1 | 1) => void;
  onToggle: () => void;
}) {
  return (
    <Card className={cn("p-3", item.done && "bg-streakwise-green-50/70")}>
      <div className="flex gap-2">
        <button
          aria-label={`Mark ${item.title} done`}
          onClick={onToggle}
          className={cn(
            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-secondary text-transparent",
            item.done && "border-streakwise-green-300 bg-streakwise-green-300 text-white",
          )}
        >
          <IconCheck className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-start justify-between gap-2">
            <div>
              <h2 className={cn("text-[14px] font-semibold text-text-primary", item.done && "text-text-tertiary line-through")}>{item.title}</h2>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-text-tertiary">
                <IconClock className="h-3 w-3" />
                {item.time} · {item.duration}
              </p>
            </div>
            <Badge tone={toneToBadge(item.tone)}>{item.tone}</Badge>
          </div>
          <p className="text-[11px] leading-4 text-text-secondary">{item.reason}</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="flex items-center gap-1 text-[10px] font-medium text-text-tertiary">
              <IconCalendarTime className="h-3 w-3" />
              Block {index + 1}
            </span>
            <div className="flex gap-1">
              <button
                aria-label={`Move ${item.title} up`}
                disabled={isFirst}
                onClick={() => onMove(index, -1)}
                className="rounded-md border border-border-tertiary p-1 text-text-tertiary disabled:opacity-30"
              >
                <IconArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                aria-label={`Move ${item.title} down`}
                disabled={isLast}
                onClick={() => onMove(index, 1)}
                className="rounded-md border border-border-tertiary p-1 text-text-tertiary disabled:opacity-30"
              >
                <IconArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function toneToBadge(tone: PlanTone) {
  if (tone === "uni") return "blue";
  if (tone === "health") return "green";
  if (tone === "personal") return "gold";
  return "purple";
}
