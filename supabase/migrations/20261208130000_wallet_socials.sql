-- Instagram, YouTube and TikTok handles alongside X, set by owners when they claim a wallet.
-- Stored bare (no "@"); the patterns mirror packages/shared/src/socials.ts.

alter table public.wallets
  add column if not exists instagram_handle text check (instagram_handle is null or instagram_handle ~ '^[A-Za-z0-9._]{1,30}$'),
  add column if not exists youtube_handle   text check (youtube_handle is null or youtube_handle ~ '^[A-Za-z0-9._-]{3,30}$'),
  add column if not exists tiktok_handle    text check (tiktok_handle is null or tiktok_handle ~ '^[A-Za-z0-9._]{2,24}$');

alter table public.wallet_claims
  add column if not exists instagram_handle text check (instagram_handle is null or instagram_handle ~ '^[A-Za-z0-9._]{1,30}$'),
  add column if not exists youtube_handle   text check (youtube_handle is null or youtube_handle ~ '^[A-Za-z0-9._-]{3,30}$'),
  add column if not exists tiktok_handle    text check (tiktok_handle is null or tiktok_handle ~ '^[A-Za-z0-9._]{2,24}$');

-- The leaderboard loads every claimed wallet's handles in one query.
create index if not exists wallets_claimed_idx on public.wallets (address) where claimed_at is not null;
