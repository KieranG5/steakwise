import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type PillProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Pill({ className, active, ...props }: PillProps) {
  return (
    <button
      className={cn(
        "rounded-full border border-border-secondary bg-bg-primary px-3 py-1.5 text-[11px] font-medium text-text-secondary transition",
        active && "border-streakwise-purple-500 bg-streakwise-purple-500 text-white",
        className,
      )}
      {...props}
    />
  );
}
