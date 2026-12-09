import { listSocials, SOCIALS, type SocialHandles, type SocialNetwork } from "@vestpayouts/shared";
import { cn } from "@/lib/utils";

/** Brand marks, drawn in currentColor so they follow the theme. Lucide v1 ships no brand icons. */
export function SocialIcon({ network, className }: { network: SocialNetwork; className?: string }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true, className: cn("size-4 shrink-0", className) } as const;
  switch (network) {
    case "x":
      return (
        <svg {...common} fill="currentColor">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} fill="currentColor">
          <path
            fillRule="evenodd"
            d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} fill="currentColor">
          <path d="M16.6 1h-3.9v14.6a3.1 3.1 0 1 1-3.1-3.1c.3 0 .6 0 .9.1V8.6a7.1 7.1 0 1 0 6.1 7V8.3a8.9 8.9 0 0 0 5.2 1.7V6.1A5.2 5.2 0 0 1 16.6 1Z" />
        </svg>
      );
  }
}

/** Icon + handle for each social the owner added; each opens their profile in a new tab. */
export function SocialLinks({ socials, className, compact = false }: { socials: SocialHandles | null | undefined; className?: string; compact?: boolean }) {
  const links = listSocials(socials);
  if (!links.length) return null;
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-3 gap-y-1", className)} aria-label="Social profiles">
      {links.map(({ network, handle, url }) => (
        <li key={network}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer nofollow ugc"
            title={`${handle} on ${SOCIALS[network].name}`}
            className={cn("inline-flex items-center gap-1.5 text-sub hover:text-ink", compact ? "text-[13px]" : "text-sm")}
          >
            <SocialIcon network={network} className={compact ? "size-3.5" : undefined} />
            <span className="max-w-[16ch] truncate">@{handle}</span>
            <span className="sr-only"> on {SOCIALS[network].name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
