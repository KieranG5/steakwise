import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "purple" | "green" | "gold" | "red" | "blue" | "neutral";
};

const tones = {
  purple: "bg-streakwise-purple-50 text-streakwise-purple-700",
  green: "bg-streakwise-green-50 text-streakwise-green-700",
  gold: "bg-streakwise-gold-50 text-streakwise-gold-900",
  red: "bg-streakwise-red-50 text-streakwise-red-700",
  blue: "bg-blue-50 text-streakwise-blue-600",
  neutral: "bg-bg-secondary text-text-secondary",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium", tones[tone], className)}
      {...props}
    />
  );
}
