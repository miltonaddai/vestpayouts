"use client";

import { Check, Copy, Loader2, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CHAINS, SOCIAL_NETWORKS, SOCIALS, txUrl, type ClaimStatus } from "@vestpayouts/shared";
import { SocialIcon } from "@/components/social/social-links";
import { shortAddress } from "@/lib/format";
import { cn } from "@/lib/utils";

/** How often the open claim asks the server to look for the self-transfer. */
const POLL_MS = 10_000;
const storageKey = (wallet: string) => `vestpayouts:claim:${wallet}`;

type Step = "form" | "claim";

/** Wallet page: "Is this your wallet?" with a button that opens the claim modal. */
export function ClaimWallet({ wallet, claimed }: { wallet: string; claimed: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="text-sm text-sub">
        {claimed ? "Own this wallet? " : "Is this your wallet? "}
        <button type="button" onClick={() => setOpen(true)} className="text-green underline underline-offset-4">
          {claimed ? "Update its profile" : "Claim it and add your name"}
        </button>
      </p>
      <ClaimDialog wallet={open ? wallet : null} onClose={() => setOpen(false)} />
    </>
  );
}

/** The claim flow in a modal. Open while `wallet` is set; used by the leaderboard and wallet pages. */
export function ClaimDialog({
  wallet,
  onClose,
  onVerified,
}: {
  wallet: string | null;
  onClose: () => void;
  /** Called once the claim is verified, e.g. to show the checkmark without a reload. */
  onVerified?: () => void;
}) {
  return (
    <Dialog.Root open={wallet !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <Dialog.Content
          className={cn(
            "fixed z-50 overflow-y-auto overscroll-contain border border-line bg-background shadow-lg data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
            // Phones: a sheet from the bottom edge, clear of the home indicator.
            "inset-x-0 bottom-0 max-h-[92dvh] border-x-0 border-b-0 px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] data-open:slide-in-from-bottom-8 data-closed:slide-out-to-bottom-8",
            // sm and up: a centered dialog.
            "sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:border-x sm:border-b sm:p-6 sm:data-open:slide-in-from-bottom-0 sm:data-open:zoom-in-95 sm:data-closed:slide-out-to-bottom-0 sm:data-closed:zoom-out-95",
          )}
        >
          <Dialog.Title className="pr-8 text-lg font-medium text-ink">
            Claim <span className="font-mono">{wallet ? shortAddress(wallet, 6) : ""}</span>
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-sub">
            Verify this wallet belongs to you by sending a small transaction to yourself.
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon-sm" className="absolute top-3 right-3">
              <X aria-hidden="true" />
              <span className="sr-only">Close</span>
            </Button>
          </Dialog.Close>
          {/* Keyed by wallet so switching rows starts a fresh flow. */}
          {wallet && (
            <div className="mt-5">
              <ClaimFlow key={wallet} wallet={wallet} onClose={onClose} onVerified={onVerified} />
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * Profile form → send an exact amount of ETH from the wallet to itself → verified.
 * The open claim is kept in localStorage, so closing the modal, reloading or a trip to the
 * wallet app doesn't lose it: reopening resumes where it left off.
 */
function ClaimFlow({ wallet, onClose, onVerified }: { wallet: string; onClose: () => void; onVerified?: () => void }) {
  const [step, setStep] = useState<Step>("form");
  // Held in a ref so a parent passing a new function each render doesn't re-run the effects below.
  const onVerifiedRef = useRef(onVerified);
  const verifiedSent = useRef(false);
  useEffect(() => {
    onVerifiedRef.current = onVerified;
  }, [onVerified]);
  const [claim, setClaim] = useState<ClaimStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [txHash, setTxHash] = useState("");

  const save = useCallback(
    (c: ClaimStatus | null) => {
      setClaim(c);
      if (c?.state === "verified" && !verifiedSent.current) {
        verifiedSent.current = true;
        onVerifiedRef.current?.();
      }
      try {
        if (c && c.state === "pending") localStorage.setItem(storageKey(wallet), c.id);
        else localStorage.removeItem(storageKey(wallet));
      } catch {
        /* private mode: the claim just won't survive a reload */
      }
    },
    [wallet],
  );

  const check = useCallback(
    async (id: string, hash?: string) => {
      const res = await fetch(`/api/claims/${id}/check`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(hash ? { txHash: hash } : {}),
      });
      const body = (await res.json().catch(() => ({}))) as ClaimStatus & { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Couldn't check the claim.");
      return body;
    },
    [],
  );

  // Resume a claim started earlier in this browser.
  useEffect(() => {
    let id: string | null = null;
    try {
      id = localStorage.getItem(storageKey(wallet));
    } catch {
      return;
    }
    if (!id) return;
    check(id)
      .then((c) => {
        save(c);
        if (c.state === "pending") setStep("claim");
      })
      .catch(() => save(null));
  }, [wallet, check, save]);

  // Watch for the transfer while the claim is open and the tab is visible.
  useEffect(() => {
    if (step !== "claim" || claim?.state !== "pending" || !claim.autoDetect) return;
    const id = claim.id;
    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      check(id)
        .then((c) => c.state !== "pending" && save(c))
        .catch(() => {});
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [step, claim, check, save]);

  async function start(form: FormData) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          wallet,
          display_name: form.get("display_name"),
          ...Object.fromEntries(SOCIAL_NETWORKS.map((n) => [`${n}_handle`, form.get(`${n}_handle`)])),
          url: form.get("url"),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as ClaimStatus & { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Couldn't start the claim.");
      save(body);
      setStep("claim");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function submitHash() {
    if (!claim) return;
    setBusy(true);
    setError(null);
    try {
      const c = await check(claim.id, txHash.trim());
      save(c);
      if (c.message) setError(c.message);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (step === "form") {
    return (
      <form action={start} className="grid gap-4">
        <label className="grid gap-1.5 text-sm">
          Display name
          <Input name="display_name" required maxLength={60} autoComplete="nickname" />
        </label>
        <fieldset className="grid grid-cols-2 gap-3">
          <legend className="col-span-2 mb-2 text-sm">
            Socials <span className="text-sub">(optional: a handle or a profile link)</span>
          </legend>
          {SOCIAL_NETWORKS.map((network) => (
            <label key={network} className="grid gap-1.5 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <SocialIcon network={network} className="size-3.5" />
                {SOCIALS[network].name}
              </span>
              <Input name={`${network}_handle`} placeholder="@name" maxLength={200} spellCheck={false} autoCapitalize="off" />
            </label>
          ))}
        </fieldset>
        <label className="grid gap-1.5 text-sm">
          <span>
            Link <span className="text-sub">(optional)</span>
          </span>
          <Input name="url" type="url" placeholder="https://" maxLength={200} />
        </label>
        {error && (
          <p role="alert" className="text-sm text-coral">
            {error}
          </p>
        )}
        <div className="flex gap-3">
          <Button type="submit" disabled={busy} className="flex-1 sm:flex-none">
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            Continue
          </Button>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  if (!claim) return null;

  if (claim.state === "verified") {
    return (
      <div role="status">
        <p className="inline-flex items-center gap-2 font-medium text-green">
          <Check className="size-4" aria-hidden="true" /> Wallet verified
        </p>
        <p className="mt-1 text-sm text-sub">
          Your profile is saved. The leaderboard and wallet page update within a minute or two.
          {claim.chain && claim.txHash && (
            <>
              {" "}
              <a href={txUrl(claim.chain, claim.txHash)} target="_blank" rel="noopener" className="text-green underline underline-offset-4">
                View proof on {CHAINS[claim.chain].explorerName}
              </a>
            </>
          )}
        </p>
        <Button className="mt-4" onClick={onClose}>
          Done
        </Button>
      </div>
    );
  }

  if (claim.state !== "pending") {
    return (
      <div>
        <p className="font-medium text-ink">This claim {claim.state === "expired" ? "expired" : "was replaced by a newer one"}.</p>
        <Button
          className="mt-3"
          variant="outline"
          onClick={() => {
            save(null);
            setError(null);
            setStep("form");
          }}
        >
          Start again
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div>
        <p className="font-medium text-ink">Send this exact amount from the wallet to itself</p>
        <p className="mt-1 text-sm text-sub">
          On <span className="text-ink">Base</span> or <span className="text-ink">Arbitrum</span>, from{" "}
          <span className="font-mono">{shortAddress(wallet, 6)}</span> to the same address. The ETH comes back to you; gas
          on Base is under a cent.
        </p>
      </div>
      <dl className="grid gap-2 text-sm">
        <CopyRow label="Amount" value={claim.amountEth} suffix="ETH" />
        <CopyRow label="To" value={wallet} />
      </dl>
      <p className="text-sm text-sub">
        Send it within 24 hours (until {new Date(claim.expiresAt).toLocaleString()}). Any other amount won&apos;t count.
      </p>

      {claim.autoDetect && (
        <p className="inline-flex items-center gap-2 text-sm text-ink" aria-live="polite">
          <Loader2 className="size-4 animate-spin text-sub" aria-hidden="true" />
          Watching the wallet for your transfer. This updates by itself.
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submitHash();
        }}
        className="grid gap-1.5 text-sm"
      >
        <label htmlFor="claim-tx" className={claim.autoDetect ? "text-sub" : undefined}>
          {claim.autoDetect ? "Taking a while? Paste the transaction hash" : "After sending, paste the transaction hash"}
        </label>
        <div className="flex gap-2">
          <Input
            id="claim-tx"
            value={txHash}
            onChange={(e) => setTxHash(e.target.value)}
            placeholder="0x…"
            className="font-mono"
            spellCheck={false}
          />
          <Button type="submit" variant="outline" disabled={busy || !txHash.trim()}>
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            Verify
          </Button>
        </div>
      </form>
      {error && (
        <p role="alert" className="text-sm text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

function CopyRow({ label, value, suffix }: { label: string; value: string; suffix?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 border border-line bg-background px-3 py-2">
      <dt className="text-sub">{label}</dt>
      <dd className="flex min-w-0 items-center gap-2">
        <span className="truncate font-mono text-ink">
          {value}
          {suffix && <span className="text-sub"> {suffix}</span>}
        </span>
        <button
          type="button"
          aria-label={`Copy ${label.toLowerCase()}`}
          className="shrink-0 text-sub hover:text-ink"
          onClick={() => {
            void navigator.clipboard?.writeText(value).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        </button>
      </dd>
    </div>
  );
}
