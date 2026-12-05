-- "Simplificar cuentas" (2026-12-05), like Splitwise's "simplify group debts".
-- On (default, what the app always did): Cuentas suggests the fewest payments,
-- so someone may pay a person who never paid for them. Off: each one pays
-- whoever paid for them, pair by pair. Balances are the same either way; only
-- the suggested payments change, so this is just a column the app reads.
--
-- A setting of the trip, so the whole group sees the same payments. Same
-- permissions as the rest of the row: owners and editors (trips RLS).
--
-- "if not exists" so it can also be run by hand in the SQL Editor first, and
-- a later `supabase db push` still goes through.

alter table public.trips add column if not exists simplify_debts boolean not null default true;

comment on column public.trips.simplify_debts is
  'Cuentas: true = fewest payments (debts passed along), false = each pays whoever paid for them.';
