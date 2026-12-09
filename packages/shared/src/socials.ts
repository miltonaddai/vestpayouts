/** Social profiles a wallet owner can attach when claiming. Stored as bare handles, no "@". */

export const SOCIAL_NETWORKS = ["x", "instagram", "youtube", "tiktok"] as const;
export type SocialNetwork = (typeof SOCIAL_NETWORKS)[number];

export type SocialHandles = Partial<Record<SocialNetwork, string | null>>;

interface SocialSpec {
  name: string;
  /** What each network itself allows in a handle. */
  pattern: RegExp;
  rule: string;
  /** Characters a handle can't contain, and its longest length: for cleaning input as it's typed. */
  disallowed: RegExp;
  maxLength: number;
  /** Hosts whose profile links are accepted and reduced to the handle. */
  hosts: RegExp;
  profileUrl: (handle: string) => string;
}

export const SOCIALS: Record<SocialNetwork, SocialSpec> = {
  x: {
    name: "X",
    pattern: /^[A-Za-z0-9_]{1,15}$/,
    rule: "1–15 letters, numbers or underscores",
    disallowed: /[^A-Za-z0-9_]/g,
    maxLength: 15,
    hosts: /^(?:www\.|mobile\.)?(?:x|twitter)\.com$/i,
    profileUrl: (h) => `https://x.com/${h}`,
  },
  instagram: {
    name: "Instagram",
    pattern: /^(?!.*\.\.)(?!\.)(?!.*\.$)[A-Za-z0-9._]{1,30}$/,
    rule: "1–30 letters, numbers, periods or underscores",
    disallowed: /[^A-Za-z0-9._]/g,
    maxLength: 30,
    hosts: /^(?:www\.)?instagram\.com$/i,
    profileUrl: (h) => `https://www.instagram.com/${h}/`,
  },
  youtube: {
    name: "YouTube",
    pattern: /^[A-Za-z0-9._-]{3,30}$/,
    rule: "3–30 letters, numbers, periods, dashes or underscores",
    disallowed: /[^A-Za-z0-9._-]/g,
    maxLength: 30,
    hosts: /^(?:www\.|m\.)?youtube\.com$/i,
    profileUrl: (h) => `https://www.youtube.com/@${h}`,
  },
  tiktok: {
    name: "TikTok",
    pattern: /^(?!.*\.$)[A-Za-z0-9._]{2,24}$/,
    rule: "2–24 letters, numbers, periods or underscores",
    disallowed: /[^A-Za-z0-9._]/g,
    maxLength: 24,
    hosts: /^(?:www\.|m\.)?tiktok\.com$/i,
    profileUrl: (h) => `https://www.tiktok.com/@${h}`,
  },
};

/**
 * "@name", "name" or a pasted profile link ("https://www.tiktok.com/@name?lang=en") → "name".
 * Returns the input unchanged (minus whitespace) when it isn't a link to this network, so the
 * pattern check can reject it with a clear message.
 */
export function normalizeHandle(network: SocialNetwork, raw: string) {
  let v = raw.trim();
  const link = v.match(/^(?:https?:\/\/)?([^/?#\s]+)\/+([^?#]*)/i);
  if (link && SOCIALS[network].hosts.test(link[1])) v = link[2].split("/")[0];
  return v.replace(/^@/, "");
}

/** Live cleanup for a handle input: accepts a pasted link or "@name", drops characters the network forbids. */
export function cleanHandleInput(network: SocialNetwork, raw: string) {
  const spec = SOCIALS[network];
  return normalizeHandle(network, raw).replace(spec.disallowed, "").slice(0, spec.maxLength);
}

export function socialProfileUrl(network: SocialNetwork, handle: string) {
  return SOCIALS[network].profileUrl(handle.replace(/^@/, ""));
}

/** The handles that are set, in display order. */
export function listSocials(handles: SocialHandles | null | undefined) {
  if (!handles) return [];
  return SOCIAL_NETWORKS.flatMap((network) => {
    const handle = handles[network]?.replace(/^@/, "");
    return handle ? [{ network, handle, url: socialProfileUrl(network, handle) }] : [];
  });
}
