-- BLAZT : table indépendante pour le module « Nos partenaires ».
-- La table groups et ses règles existantes ne sont pas modifiées.

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 90),
  description text not null default '',
  app_url text not null,
  logo_url text,
  status text not null default 'pending'
    check (status in ('approved', 'pending', 'suspended', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.partners enable row level security;

-- Les visiteurs ne peuvent lire que les partenaires approuvés.
drop policy if exists "Lecture publique des partenaires approuvés" on public.partners;
create policy "Lecture publique des partenaires approuvés"
on public.partners for select
to anon, authenticated
using (status = 'approved');

-- Aucun droit public d'insertion, modification ou suppression.
revoke all on public.partners from anon, authenticated;
grant select on public.partners to anon, authenticated;

-- Les écritures d'administration passent uniquement par l'Edge Function
-- qui utilise la clé service_role stockée côté serveur.

-- Protection basique contre les essais répétés du PIN.
create table if not exists public.partners_login_attempts (
  ip_hash text primary key,
  failed_count integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.partners_login_attempts enable row level security;
revoke all on public.partners_login_attempts from anon, authenticated;
