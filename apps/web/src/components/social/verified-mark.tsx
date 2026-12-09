import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/** Checkmark for wallets whose owner proved control with a self-transfer claim. */
export function VerifiedMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 align-[-0.125em] text-green", className)} title="Verified owner">
      <BadgeCheck className="size-[1em]" strokeWidth={2.25} aria-hidden="true" />
      <span className="sr-only">Verified owner</span>
    </span>
  );
}
