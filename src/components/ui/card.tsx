import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "default" | "purple" | "soft";
};

export function Card({ className, tone = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[16px] border border-border-tertiary bg-bg-primary p-3",
        tone === "purple" && "border-transparent bg-streakwise-purple-50",
        tone === "soft" && "border-transparent bg-bg-secondary",
        className,
      )}
      {...props}
    />
  );
}
