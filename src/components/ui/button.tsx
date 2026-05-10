import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-[10px] px-4 text-[13px] font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "bg-streakwise-purple-500 text-white shadow-sm shadow-streakwise-purple-100",
        variant === "secondary" && "border border-border-secondary bg-bg-primary text-text-primary",
        variant === "ghost" && "bg-transparent text-text-secondary hover:bg-bg-secondary",
        className,
      )}
      {...props}
    />
  );
}
