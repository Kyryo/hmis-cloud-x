import { Zap } from "lucide-react";

import { cn } from "@/lib/utils";

type LandingPillLabelProps = {
  children: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Small uppercase section label with a bolt icon. */
export function LandingPillLabel({
  children,
  tone = "light",
  className,
}: LandingPillLabelProps) {
  return (
    <p
      className={cn(
        "landing-body inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-[13px] font-medium uppercase tracking-[0.08em]",
        tone === "light"
          ? "bg-[color:var(--landing-teal-tint)] text-[color:var(--landing-ink)]"
          : "bg-white/10 text-white",
        className,
      )}
    >
      <Zap className="size-3.5 fill-current" aria-hidden="true" />
      {children}
    </p>
  );
}
