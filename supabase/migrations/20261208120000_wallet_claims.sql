-- Self-serve wallet claims. A visitor asks to claim a wallet and gets a unique, tiny ETH amount.
-- When that exact amount moves from the wallet to itself (on Base or Arbitrum) after the claim
-- started, only the wallet's owner could have sent it, so the claim's profile is written to
-- public.wallets. No signature, no funds leave the wallet: only gas is spent.

create table if not exists public.wallet_claims (
  id            uuid primary key default gen_random_uuid(),
  wallet        text not null check (wallet ~ '^0x[0-9a-f]{40}$'),
  amount_wei    numeric(78, 0) not null check (amount_wei > 0),
  display_name  text not null check (char_length(display_name) between 1 and 60),
  x_handle      text check (x_handle is null or x_handle ~ '^[A-Za-z0-9_]{1,15}$'),
  url           text check (url is null or url ~ '^https?://'),
  status        text not null default 'pending' check (status in ('pending', 'verified', 'expired', 'superseded')),
  chain         public.payout_chain,
  tx_hash       text check (tx_hash is null or tx_hash ~ '^0x[0-9a-f]{64}$'),
  created_at    timestamptz not null default now(),
  expires_at    timestamptz not null default now() + interval '24 hours',
  last_checked_at timestamptz,
  verified_at   timestamptz
);

create index if not exists wallet_claims_wallet_idx on public.wallet_claims (wallet, created_at desc);
-- A transaction proves at most one claim.
create unique index if not exists wallet_claims_tx_unique on public.wallet_claims (chain, tx_hash) where tx_hash is not null;

-- Server-only: the API uses the service role. No public policies.
alter table public.wallet_claims enable row level security;
revoke all on table public.wallet_claims from anon, authenticated;

-- Proof of the latest owner claim, shown as a "verified owner" badge.
alter table public.wallets
  add column if not exists claimed_at     timestamptz,
  add column if not exists claim_chain    public.payout_chain,
  add column if not exists claim_tx_hash  text;
