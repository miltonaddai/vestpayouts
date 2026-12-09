"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** The referral code with a one-click copy button. */
export function CopyCode({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // Clipboard blocked (old browser, insecure context): select the code so it can be copied by hand.
      const el = document.getElementById(`code-${code}`);
      if (el) window.getSelection()?.selectAllChildren(el);
    }
  }

  return (
    <span className={cn("inline-flex items-center gap-1 bg-paper py-0.5 pr-1 pl-1.5 align-middle", className)}>
      <code id={`code-${code}`} className="font-mono text-ink">
        {code}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Referral code copied" : `Copy referral code ${code}`}
        title={copied ? "Copied" : "Copy code"}
        className={cn(
          "inline-flex size-6 items-center justify-center text-sub transition-colors hover:text-ink focus-visible:text-ink",
          copied && "text-green hover:text-green",
        )}
      >
        {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </span>
  );
}
