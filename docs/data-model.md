# Travio: data model (proposal v0)

> Status: **proposal v0, reviewed by Alberto on 2026-09-28** (decisions in section 6). It turns the conceptual model in `CLAUDE.md` into concrete tables, relationships and an RLS strategy. Nothing here is migrated yet.
>
> It is written at the PostgreSQL level on purpose, so it works whether we later choose an ORM or the Supabase client directly (still an open decision).

## 1. Entity overview

```mermaid
erDiagram
  profiles ||--o{ trip_members : "joins"
  trips ||--o{ trip_members : "has"
  trips ||--o{ travelers : "has"
  profiles |o--o{ travelers : "may be linked"
  trips ||--o{ trip_stops : "route"
  trips ||--o{ activities : "has"
  trips ||--o{ accommodations : "has"
  trips ||--o{ transportations : "has"
  trips ||--o{ saved_places : "has"
  trips ||--o{ files : "owns"
  trip_stops |o--o{ activities : "context"
  trip_stops |o--o{ accommodations : "context"
  trip_stops |o--o{ saved_places : "context"
  activities ||--o{ activity_participants : ""
  accommodations ||--o{ accommodation_participants : ""
  transportations ||--o{ transportation_participants : ""
  travelers ||--o{ activity_participants : ""
  travelers ||--o{ accommodation_participants : ""
  travelers ||--o{ transportation_participants : ""
  activities |o--o{ files : "attachments"
  accommodations |o--o{ files : "attachments"
  transportations |o--o{ files : "attachments"
  saved_places |o--o| activities : "scheduled as"
```

## 2. Cross-cutting decisions

### 2.1 `trip_id` on every row

Every trip-owned table carries `trip_id`, even when it could be reached through a parent (e.g. a file attached to an activity). Reasons:

- **RLS stays simple and fast**: every policy is "is the user a member of this row's `trip_id`?", with no joins through parents.
- Listing things per trip (all files, all activities) is a single indexed query.

### 2.2 Same-trip integrity with composite foreign keys

Carrying `trip_id` everywhere creates a risk: an activity in trip A pointing at a stop in trip B. We prevent it in the database, not just in the app:

```sql
-- each parent exposes (trip_id, id) as a unique key
alter table trip_stops add unique (trip_id, id);

-- the child references BOTH columns, so the stop must belong to the same trip
alter table activities
  add foreign key (trip_id, trip_stop_id)
  references trip_stops (trip_id, id)
  on delete set null (trip_stop_id);   -- PG15+: only null the stop, keep trip_id
```

The same pattern applies to every link between trip-owned rows (participants → travelers, files → activities, etc.).

### 2.3 Time and time zones

A trip crosses time zones (Mexico City → London → Krakow), and a flight departs in one zone and lands in another. Decision:

- Store instants as **`timestamptz`** (an absolute moment in time).
- Store the place's **IANA time zone** next to it (`Europe/London`), so the UI shows local time where the thing happens, not the phone's time zone.
- Activities store **`starts_at` + `duration_minutes`**; the end is **calculated**, never typed by the user.

`ends_at` is computed in the domain layer (and optionally exposed through a view), not as a generated column, because `timestamptz + interval` is not an immutable expression in PostgreSQL.

Trip dates (`start_date`, `end_date`) are plain `date`s: "6–20 Apr" is a calendar concept, not an instant.

### 2.4 Schedule conflicts are warnings, not constraints

The mockups let the user save an overlapping activity ("Puedes guardar igualmente"). So there is **no exclusion constraint** in the database. Conflict detection is a pure TypeScript domain function (activities in → conflicts out), easy to unit test and later extend with travel times.

### 2.5 Enumerations as `text` + `check`

Categories and types use `text` with a `check` constraint instead of PostgreSQL `enum` types. Adding a value to a check is a simple migration; changing a PG enum is more awkward. The TypeScript side mirrors them as union types.

### 2.6 Status is derived where possible

Trip "upcoming / active / past" (the filters in *Mis viajes*) is derived from `start_date`/`end_date` and today's date, not stored, so it can never go stale. "% planned" is also derived.

### 2.7 Booking status

Activities, accommodations and transportations have `booking_status text not null default 'planned'`:

| value | meaning | UI badge |
| --- | --- | --- |
| `planned` | in the plan, nothing booked yet (or no booking needed) | none |
| `booked` | reserved/paid, confirmation not received yet | "Reservada" |
| `confirmed` | confirmation/ticket in hand | "Confirmada" |

**Options (2026-10-30)**: accommodations and transportations (not activities) also take `option`: a stay or leg saved while comparing, before buying ("this hotel or that one?"). An option is the same row with the same data (dates, price, link, notes, who goes, screenshots), so choosing one only changes `booking_status` to `booked` or `planned`, and nothing is copied. Until then it stays out of the plan: `getAccommodations` / `getTransportations` leave options out, so the itinerary, Hoy, the map, the budget, "% planned", conflicts and the reminder email never see them; `getAccommodationOptions` / `getTransportationOptions` feed the Opciones lists (stays per city, legs per route, with the cheapest in the trip currency and the fastest marked). Options aren't news for the change summaries: `record_trip_event` skips them, records choosing one as "added" and turning it back into an option as "removed". After choosing, the other options for the same city (stays) or route (legs, compared ignoring case and accents) can be deleted in one go. Same permissions as any stay or leg (editor+). Why a status and not separate tables: separate tables would duplicate the form, the validation, participants and attachments, and "choosing" would mean copying a row into another table.

**Favorite option (2026-11-02)**: `favorite boolean not null default false` on both tables. While still comparing, the option you lean towards for a city (stays) or a route (legs) gets a star, and only that one is **previewed** in the itinerary and the map: check-in/check-out and departure/arrival rows, dashed and labeled "Opción · sin reservar", the stay's pin hollow and dashed, and "Esta noche, sin reservar: …" when no booked stay covers the night. The preview never counts as booked: it stays out of Hoy, the budget, "% planned", conflicts, travel times, "Ordenar" and the reminder email, and `?opciones=0` hides it (a toggle in the itinerary). Alberto chose "only the favorite" over "show every option" so the itinerary doesn't fill up with alternatives. One star per city/route is kept by the server action (`setAccommodationFavorite` / `setTransportationFavorite`), which takes it off the others in the same group, grouped like the Opciones lists (legs by route ignoring case and accents, which is app logic, so not a unique index). The database guarantees the rest: a `before` trigger drops the star whenever the row isn't an option (so choosing one, or editing its status, clears it) and a check keeps `favorite` only on options. Starring is not news for the change summaries (option → option updates are skipped).

### 2.8 Money

`cost_amount numeric(12,2)` + `cost_currency char(3)` (ISO 4217). Never floats. Conversion between currencies is out of scope for v1.

### 2.9 Common columns

Every table has `id uuid primary key default gen_random_uuid()`, `created_at timestamptz default now()`, `updated_at timestamptz` (maintained by a trigger). Content tables also have `created_by uuid references profiles`.

## 3. Tables

### Identity and access

**`profiles`**: one row per authenticated user (created by a trigger on `auth.users`).

| column | type | notes |
| --- | --- | --- |
| id | uuid PK | = `auth.users.id` |
| display_name | text | |
| avatar_url | text | from Google, nullable |

**`trips`**

| column | type | notes |
| --- | --- | --- |
| name | text not null | "Europa 2026" |
| description | text | notes |
| start_date, end_date | date | nullable: a trip can exist before dates are known; check `end_date >= start_date` |
| cover_image_path | text | path in Storage, not a URL |
| currency | char(3) not null | default `'MXN'` |
| budget_amount | numeric(12,2) | estimated total, nullable (budget comes later) |
| created_by | uuid → profiles | |

**`trip_members`**: authorization. Links a **user** to a trip.

| column | type | notes |
| --- | --- | --- |
| trip_id | uuid → trips (cascade) | PK part |
| user_id | uuid → profiles (cascade) | PK part |
| role | text | `owner` \| `editor` \| `viewer` |

Exactly one owner per trip: `unique (trip_id) where role = 'owner'`.

Ownership is **transferable** through one database function, `transfer_trip_ownership(trip_id, new_owner_id)`, so it happens atomically: it checks that the caller is the current owner and the target is already a member, demotes the current owner to `editor`, then promotes the target (in that order, so the single-owner index is never violated).

**`travelers`**: people on the trip. **Not** authorization; a traveler doesn't need an account.

| column | type | notes |
| --- | --- | --- |
| trip_id | uuid → trips (cascade) | |
| name | text not null | "Alberto", "Acompañante" |
| user_id | uuid → profiles | nullable; `unique (trip_id, user_id)` |
| color | text | avatar chip color |

`trip_members` answers "what can this account do?"; `travelers` answers "who is going?". They meet only through the optional `user_id` link.

Implemented rules: the trip's creator is added automatically as its first traveler (linked to their account); a traveler can only be linked to a **member** of the trip (trigger); when a member leaves, their traveler stays but is unlinked.

### Route

**`trip_stops`**

| column | type | notes |
| --- | --- | --- |
| trip_id | uuid → trips (cascade) | |
| name | text not null | "Londres" |
| kind | text not null | `destination` (default) / `origin` / `transit`, added 2026-10-26. The **origin** is home (where you leave from and come back to): no dates, at most one per trip, shown first, and the map closes the route back to it; reordering skips it. A **transit** stop is a connection without lodging (GDL → CDMX → London). Only destinations ask for lodging, get a number on the route, count as "the city you're in today" (a connection only when no destination matches) and appear in link previews |
| google_place_id | text | nullable |
| lat, lng | double precision | nullable |
| timezone | text not null | IANA "Area/Location" or `UTC`, checked by `is_valid_timezone` (rejects `EST`, `UTC+3`) |
| arrives_on, departs_on | date | the stay, in local dates |
| position | int | route order; a trigger always appends new stops at the end; reorder with `move_trip_stop(stop_id, ±1)`, which swaps two stops inside one transaction (`unique (trip_id, position) deferrable`) |
| notes | text | |

### Itinerary

**`activities`**

| column | type | notes |
| --- | --- | --- |
| trip_id | uuid → trips (cascade) | |
| trip_stop_id | uuid | same-trip FK, `set null` |
| saved_place_id | uuid | same-trip FK, `set null`; set when created from a saved place (added with the saved places migration) |
| title | text not null | |
| category | text | `sightseeing` \| `tour` \| `food` \| `free_time` \| `nightlife` \| `shopping` \| `other` |
| starts_at | timestamptz not null | |
| duration_minutes | int not null | `check > 0` |
| timezone | text not null | defaults from the stop |
| location_name, address | text | |
| google_place_id | text | |
| lat, lng | double precision | |
| cost_amount, cost_currency | numeric, char(3) | |
| external_url | text | |
| reservation_ref | text | |
| booking_status | text | see 2.7 |
| notes | text | |

Index: `(trip_id, starts_at)`, which powers the timeline and conflict detection.

Ideas without a time are **saved places**, not activities. That keeps `starts_at` required and the timeline simple.

When a stop's `timezone` changes, the `trip_stops_sync_activity_time_zones` trigger rewrites its activities' `starts_at` so their **local** time stays the same (a 10:30 visit stays at 10:30 in the corrected zone). Deleting a stop keeps its activities (`trip_stop_id` becomes null, their own `timezone` stays).

**`accommodations`**: first-class, not an activity.

| column | type | notes |
| --- | --- | --- |
| trip_id, trip_stop_id | | same-trip FK |
| name | text not null | |
| address, google_place_id, lat, lng | | |
| check_in_at, check_out_at | timestamptz | `check (check_out_at > check_in_at)` |
| timezone | text not null | |
| booking_ref, booking_url | text | |
| booking_status | text | see 2.7 |
| cost_amount, cost_currency | | |
| notes | text | |

Check-in/check-out appear in the itinerary as **derived events** (a query/view), not as duplicated activity rows.

**Implemented (2026-09-29)**: also `accommodation_participants` (same "no rows = everyone" rule, `set_accommodation_participants`), a 90-night limit, and the stop time-zone sync trigger (`sync_accommodation_time_zones`) so check-in/out keep their local times. Check-in/out events are computed in `src/lib/accommodations/stays.ts`. Removing a traveler who is the only guest of a stay is refused, like activities. Files gained `accommodation_id` and `files_single_parent` (`num_nonnulls(activity_id, accommodation_id) <= 1`); `transportation_id` joins that check with its table.

**`transportations`**

| column | type | notes |
| --- | --- | --- |
| trip_id | uuid | |
| type | text | `flight` \| `train` \| `bus` \| `ferry` \| `car_rental` \| `other` |
| origin_name, destination_name | text not null | |
| origin_place_id, destination_place_id | text | |
| departs_at / departs_timezone | timestamptz / text | |
| arrives_at / arrives_timezone | timestamptz / text | two zones: flights cross them |
| carrier | text | airline / operator |
| service_number | text | flight or train number |
| booking_ref, booking_url | text | |
| booking_status | text | see 2.7 |
| departure_detail, arrival_detail | text | "Terminal 5 · puerta B32", "andén 4" |
| cost_amount, cost_currency | | |
| notes | text | |

**Implemented (2026-09-29)**: as above, plus a 90-day limit and `transportation_participants.seat`. `set_transportation_participants(id, [{traveler_id, seat}])` stores "everyone" as no rows only when nobody has a seat (seats need rows). Origin/destination stay free text; the form's city shortcuts fill in a stop's name and zone. Legs count in the itinerary's overlap check, and `files.transportation_id` completes `files_single_parent`.

**Seat map (2026-11-24)**: flights get a generic cabin drawing to tap seats on (form) and to see who sits where (cards, Hoy). `transportations.seat_layout` is one of `2-2`, `3-3`, `2-4-2`, `3-3-3`, `3-4-3` (seats per row between aisles, no airline/aircraft data), null until chosen; then the app guesses from the saved seat letters (`src/lib/transportations/seat-map.ts`). Seats are still `transportation_participants.seat` text, so trains/buses keep typing them and a seat the layout doesn't draw is still listed.

### Participation

`activity_participants`, `accommodation_participants`, `transportation_participants`: `(parent_id, traveler_id)` primary key, both same-trip FKs with cascade.

**No participant rows means "everyone".** Rows are only written when a subset of travelers takes part. Consequences:

- A traveler added to the trip later is automatically part of every "everyone" activity.
- If the user selects every traveler, the app stores **no rows** (normalizes back to "everyone"), so there is one representation per meaning.
- Filtering "Alberto's itinerary" = activities with no participant rows **or** with a row for Alberto.
- `set_activity_participants(activity_id, traveler_ids[])` replaces the rows in one transaction and normalizes "empty" and "every traveler" to no rows.
- Removing a traveler who is the **only** participant of an activity is refused by the app; otherwise that activity would silently become "everyone".
- Schedule conflicts only count when two overlapping activities share at least one traveler ("everyone" shares with anyone). `transportation_participants` also has a **`seat`** column, because the seat belongs to the person, not to the flight.

### Saved places

**`saved_places`**: `trip_id`, `trip_stop_id`, `name`, `category`, `google_place_id`, `address`, `lat`, `lng`, `estimated_minutes` ("Aprox. 1 h"), `notes`. "Add to itinerary" creates an activity with `saved_place_id` pointing back; the saved place stays.

**Implemented (2026-09-30)**: plus `external_url` (where the recommendation came from; http(s) only). `category` uses the activity categories so it carries over when scheduled, and `estimated_minutes` becomes the activity's duration. `activities.saved_place_id` is a same-trip FK with `on delete set null`: deleting the saved place keeps the planned activity. A place is "planned" when some activity points to it.

### Files (metadata only)

**`files`**: the binary lives in Supabase Storage; PostgreSQL stores **metadata**.

| column | type | notes |
| --- | --- | --- |
| trip_id | uuid → trips | permission anchor |
| uploaded_by | uuid → profiles | |
| bucket | text | `trip-files` |
| storage_path | text unique | `{trip_id}/{file_id}/{safe-filename}` |
| original_name | text | shown in the UI |
| mime_type | text | |
| size_bytes | bigint | |
| document_type | text | `flight` \| `train` \| `hotel` \| `tour` \| `ticket` \| `insurance` \| `other` (Documents screen grouping) |
| activity_id / accommodation_id / transportation_id | uuid | same-trip FKs, nullable, `set null` |

`check (num_nonnulls(activity_id, accommodation_id, transportation_id) <= 1)`: a file belongs to at most one entity; with none it is a trip-level document.

**Why explicit nullable FKs instead of a polymorphic `entity_type` + `entity_id` pair?** A polymorphic pair can't have a real foreign key, so the database can't guarantee the target exists or belongs to the same trip. Three nullable columns keep full integrity; the cost is one more column if a new attachable entity appears.

**Why the path starts with `trip_id`:** Storage RLS policies can read the first folder of the path and check trip membership without touching the `files` table.

**Deleting**: deleting an activity keeps its files as trip documents (`set null`). Deleting a `files` row does **not** delete the Storage object; the `deleteFile` server action removes the row first, then the object (a failed second step leaves an unreachable object rather than a row pointing at nothing).

**Implemented (2026-09-29)**: bucket limits 10 MB, PDF + JPG/PNG/WebP/HEIC/HEIF. Only `activity_id` exists so far; `accommodation_id` / `transportation_id` (and the `num_nonnulls` check) arrive with those tables. Uploads go browser → Storage, then `registerFile` records the size/type Storage reports. Files open through `/viajes/[id]/documentos/[fileId]`, which redirects to a 60-second signed URL.

## 4. Authorization (RLS strategy)

Roles, from `CLAUDE.md`: **owner** (everything), **editor** (content), **viewer** (read-only, including tickets).

### Helper functions

```sql
create function public.trip_role(p_trip_id uuid)
returns text
language sql stable
security definer            -- reads trip_members without triggering its own RLS (avoids recursion)
set search_path = ''
as $$
  select role from public.trip_members
  where trip_id = p_trip_id and user_id = auth.uid()
$$;

-- is_trip_member(trip_id) := trip_role(trip_id) is not null
-- can_edit_trip(trip_id)  := trip_role(trip_id) in ('owner', 'editor')
```

### Policies per table

| table | select | insert / update / delete |
| --- | --- | --- |
| trips | member, or `created_by = auth.uid()` * | insert: any authenticated user as `created_by`; update: editor+; delete: owner |
| trip_members | member | owner only; members can delete their own row (leave); joining by invitation goes through `accept_trip_invitation` |
| trip_invitations | owner | insert/delete: owner (no update; delete = revoke) |
| travelers, trip_stops, activities, accommodations, transportations, participants | member | editor+ |
| saved_places, expenses, expense_shares | member | editor+; a viewer with the matching permission adds them and changes/deletes the ones they added (`created_by = auth.uid()`) |
| files | member | insert: editor+ with `uploaded_by = auth.uid()`; update/delete: editor+ |
| storage.objects (`trip-files`) | member of the path's trip | editor+ of the path's trip |

\* Creating a trip: a trigger inserts the creator as `owner` in `trip_members`. The `created_by` clause in the select policy is there because `insert ... returning` checks the select policy before that trigger's row is visible.

Other rules:

- **Extra permissions per member (2026-10-22)**: `trip_members.permissions text[]` (fixed list, check constraint: `saved_places`, `expenses`). The owner grants them to a viewer from the person's access dialog; each one means "add these, and change or delete the ones you added", never what others added. Owners and editors already do everything, so the list only counts for viewers (it stays stored if the role changes). `has_trip_permission(trip_id, permission)` (security definer, like `trip_role`) is what the policies ask; `my_trip_permissions(trip_id)` lets the app decide what to show; `can_change_expense(expense_id)` covers the split. A new permission needs its own policies, so it always comes with a migration. Code: `src/lib/trips/permissions.ts`.
- The owner can't remove or demote themselves directly; ownership changes only through `transfer_trip_ownership`.
- Every policy targets the `authenticated` role; `anon` gets nothing. The one exception is `get_trip_invitation`, a function `anon` may call for the invitation preview.
- The bucket is **private**; files are opened via short-lived signed URLs created server-side.

## 5. Deferred (no tables yet)

- ~~Expenses / budget detail~~ **Implemented (2026-09-30)**: `expenses` (category, description, amount, currency, `spent_on`, optional `paid_by` traveler, notes) and `trip_exchange_rates` (`1 currency = rate × trip currency`, one row per foreign currency). "Estimated" is summed from `cost_amount` on stays, legs and activities, mapped to the six budget categories in `src/lib/budget/categories.ts`; amounts without a rate are shown apart, never guessed. Splitting costs between travelers is deferred.
- **Simplify debts (2026-12-05)**: `trips.simplify_debts` (default true, editable by owners and editors like the rest of the trip). On, Cuentas suggests the fewest payments (`settleUp`, debts are passed along, like Splitwise); off, each pair settles what they owe each other directly (`PairDebts` in `src/lib/budget/split.ts`, both directions cancel out). Balances are identical either way; recorded payments lower the pair's debt in both modes. Switch "Simplificar cuentas" in the trip form.
- ~~Invitations~~ **Implemented (2026-10-03)**: `trip_invitations` (trip, role editor/viewer, `token_hash`, `expires_at` = 7 days, `accepted_by/at`, and who it's for: `traveler_id` for an existing traveler, `adds_traveler` for someone new who's travelling, or neither for someone who only follows the trip). The owner decides who it's for when creating it; the invitee doesn't pick, because adding a traveler changes everything that's "everyone" (participants, expense splits). The link `/invitacion/<token>` carries 32 random bytes (base64url); the table stores only `sha256(token)`, so the link is shown once. Owner only, link only (no email yet), single use. `get_trip_invitation` (security definer, callable signed out) returns a minimal preview: trip name and dates, inviter, role, who it's for. `accept_trip_invitation` (security definer) locks the row, adds the member and links or creates the traveler; existing members keep their role and don't use up the link. Joining needs an explicit click, since chat apps open links to build previews. Code: `src/lib/invitations/`, `src/app/invitacion/[token]/`, `src/app/viajes/[id]/viajeros/access-*`.
- **Group links** **(2026-10-20)**: `trip_group_links` (one per trip, `token_hash` like invitations, `expires_at` of 1, 7 or 30 days, optional `max_members`) and `trip_join_requests` (one per trip and person: `pending` / `approved` / `rejected`, plus a snapshot of the requester's name, email and avatar, since the owner can't read a non-member's profile). For sharing in a WhatsApp group: nobody joins with the link; they ask (`request_to_join_trip`, security definer) and the owner approves with `decide_join_request`, choosing the role and whether they travel (no traveler, an existing one without an account, or a new one). Creating a new link replaces the old one; pending requests survive it. A "no" stands for that link only. Limits: the cap counts approved requests per link, and at most 50 pending requests per trip. Page `/unirse/<token>` (public preview, like `/invitacion`); code in `src/lib/invitations/group-links.ts`, `src/app/unirse/[token]/`, `src/components/access/group-link.tsx`.
- **Share links** **(2026-10-22)**: `trips.share_code` (random, 22 characters, nobody can change it) gives every trip a link `/v/<share_code>` that any member shares with the "Compartir" button. It gives no access: members who open it go to the trip, anyone else sees a preview. Decided with Alberto: the preview (and the WhatsApp picture) shows the cover, name, dates and cities, nothing else; `trip_preview` defines it in one place, and `get_trip_share_preview` and `get_trip_group_link` (so `/unirse` gets the same picture) return it signed out. The cover is private, so the picture is drawn on the server, reading the cover with the secret key only after one of those functions found the link. Code in `src/lib/trips/share*.ts(x)`, `src/app/v/[code]/`, `src/components/trips/share-trip-button.tsx`.
- **Weather**: fetched live, not stored.
- **Travel-time validation**: domain logic + Google APIs, no schema needed.

## 6. Decisions (reviewed with Alberto, 2026-09-28)

1. **Empty participants = everyone** (section 3, Participation).
2. **Exactly one owner per trip, transferable** via `transfer_trip_ownership`.
3. **Booking status** on activities, accommodations and transportations: `planned` / `booked` / `confirmed` (2.7).
4. **Deleting an entity keeps its files** as trip-level documents (`on delete set null`).
5. **Default currency `MXN`** for new trips.

Open, found while testing (2026-09-28): **what happens to a trip when its owner deletes their account?** Today the membership rows cascade away and `trips.created_by` becomes null, leaving a trip nobody can see. Options: block account deletion while owning trips with other members, auto-transfer to the oldest editor, or delete trips the user owns alone.

Invitation flow decided 2026-10-03 (see section 5); editors can't invite for now.
