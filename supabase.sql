-- À coller dans Supabase : SQL Editor > New query > Run.
-- Peut être relancé sans risque après une mise à jour : les données sont conservées.
-- Table progress : une ligne par équipe, contenant toute sa progression (JSON).
-- Table messages : le tchat entre chaque équipe et l'organisation.

create table if not exists public.progress (
  team text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Garde-fous sur ce que la clé publique peut écrire :
-- seulement les équipes du jeu (à tenir à jour avec teams dans contenu.js),
-- une progression cohérente avec la ligne, et de taille raisonnable.
-- "not valid" : les lignes déjà présentes ne sont pas revérifiées.
alter table public.progress drop constraint if exists progress_team_known;
alter table public.progress add constraint progress_team_known
  check (team in ('E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7')) not valid;

alter table public.progress drop constraint if exists progress_data_valid;
alter table public.progress add constraint progress_data_valid
  check (
    jsonb_typeof(data -> 'state') = 'object'
    and data -> 'state' ->> 'team' = team
    and octet_length(data::text) <= 50000
  ) not valid;

alter table public.progress enable row level security;

-- Le jeu (clé publique) peut lire, créer, mettre à jour et effacer la progression.
-- Aucune donnée personnelle n'est stockée : uniquement le nom d'équipe et l'avancement.
drop policy if exists "progress_select" on public.progress;
drop policy if exists "progress_insert" on public.progress;
drop policy if exists "progress_update" on public.progress;
drop policy if exists "progress_delete" on public.progress;
create policy "progress_select" on public.progress for select to anon using (true);
create policy "progress_insert" on public.progress for insert to anon with check (true);
create policy "progress_update" on public.progress for update to anon using (true) with check (true);
create policy "progress_delete" on public.progress for delete to anon using (true);

grant select, insert, update, delete on public.progress to anon;

-- ---------- tchat ----------

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  team text not null,
  sender text not null,       -- 'team' ou 'admin'
  body text not null,
  step text,                  -- étape en cours de l'équipe quand elle écrit (« Le Port · Amarrage »)
  created_at timestamptz not null default now()
);
create index if not exists messages_team_id on public.messages (team, id);

alter table public.messages drop constraint if exists messages_valid;
alter table public.messages add constraint messages_valid
  check (
    team in ('E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7')  -- comme progress_team_known
    and sender in ('team', 'admin')
    and char_length(body) between 1 and 1000
    and char_length(coalesce(step, '')) <= 200
  ) not valid;

alter table public.messages enable row level security;

-- Lecture et envoi pour le jeu et le dashboard ; un message envoyé ne se modifie pas.
-- La suppression sert au bouton « Terminer la partie » du dashboard.
drop policy if exists "messages_select" on public.messages;
drop policy if exists "messages_insert" on public.messages;
drop policy if exists "messages_delete" on public.messages;
create policy "messages_select" on public.messages for select to anon using (true);
create policy "messages_insert" on public.messages for insert to anon with check (true);
create policy "messages_delete" on public.messages for delete to anon using (true);

grant select, insert, delete on public.messages to anon;

-- Photo jointe à un message (preuve envoyée au Maître du jeu) : image JPEG réduite par le téléphone, en data URL
alter table public.messages add column if not exists image text;
alter table public.messages drop constraint if exists messages_image_size;
alter table public.messages add constraint messages_image_size
  check (image is null or (char_length(image) <= 700000 and image like 'data:image/%')) not valid;

-- ---------- verdicts du Maître du jeu ----------
-- Étape « verdict » (photo à faire valider) : une ligne par équipe, écrite par le dashboard (Valider / Refuser).
-- step = clé de l'étape concernée : un verdict ne vaut que pour l'étape en cours de l'équipe.
create table if not exists public.verdicts (
  team text primary key check (team in ('E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7')),  -- comme progress_team_known
  status text not null check (status in ('ok', 'ko')),
  step text not null check (char_length(step) <= 100),
  updated_at timestamptz not null default now()
);
alter table public.verdicts enable row level security;
drop policy if exists "verdicts_select" on public.verdicts;
drop policy if exists "verdicts_insert" on public.verdicts;
drop policy if exists "verdicts_update" on public.verdicts;
drop policy if exists "verdicts_delete" on public.verdicts;
create policy "verdicts_select" on public.verdicts for select to anon using (true);
create policy "verdicts_insert" on public.verdicts for insert to anon with check (true);
create policy "verdicts_update" on public.verdicts for update to anon using (true) with check (true);
create policy "verdicts_delete" on public.verdicts for delete to anon using (true);
grant select, insert, update, delete on public.verdicts to anon;

-- ---------- session de jeu ----------
-- Une seule ligne : le numéro de la session en cours. Le dashboard le change à chaque « Terminer la partie » :
-- les téléphones qui ont un autre numéro repartent de zéro.
create table if not exists public.game_session (
  id int primary key check (id = 1),
  epoch text not null check (char_length(epoch) between 1 and 40),
  updated_at timestamptz not null default now()
);
-- started_at : heure du départ donné par l'organisation (vide = salle d'attente : les équipes attendent le départ)
alter table public.game_session add column if not exists started_at timestamptz;
-- finale_at : heure du lancement de la mission finale par l'organisation (vide = les équipes arrivées attendent)
alter table public.game_session add column if not exists finale_at timestamptz;
-- teams : nombre d'équipes de la partie, choisi sur le dashboard (vide = toutes les équipes du contenu)
alter table public.game_session add column if not exists teams smallint check (teams between 1 and 99);
insert into public.game_session (id, epoch) values (1, '0') on conflict (id) do nothing;
alter table public.game_session enable row level security;
drop policy if exists "session_select" on public.game_session;
drop policy if exists "session_update" on public.game_session;
create policy "session_select" on public.game_session for select to anon using (true);
create policy "session_update" on public.game_session for update to anon using (id = 1) with check (id = 1);
grant select, update on public.game_session to anon;

-- ---------- écran en direct ----------
-- Une ligne par équipe : copie de l'écran du téléphone (JSON), envoyée seulement pendant que l'organisation regarde
-- cette équipe. La ligne 'WATCH' dit quelle équipe est observée (valeur « E3|12 », vide = personne).
create table if not exists public.live_screen (
  team text primary key check (team in ('E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'WATCH')),  -- comme progress_team_known
  html text not null check (char_length(html) <= 120000),
  updated_at timestamptz not null default now()
);
alter table public.live_screen enable row level security;
drop policy if exists "live_select" on public.live_screen;
drop policy if exists "live_insert" on public.live_screen;
drop policy if exists "live_update" on public.live_screen;
drop policy if exists "live_delete" on public.live_screen;
create policy "live_select" on public.live_screen for select to anon using (true);
create policy "live_insert" on public.live_screen for insert to anon with check (true);
create policy "live_update" on public.live_screen for update to anon using (true) with check (true);
create policy "live_delete" on public.live_screen for delete to anon using (true);
grant select, insert, update, delete on public.live_screen to anon;

-- ---------- retour au mode simple (à garder, sans danger si l'ancien mode n'a jamais été installé) ----------
-- Retire le compte organisateur et les clés d'équipe de l'ancien mode : plus de fonctions team_*, plus de tables
-- team_secrets / organiser_book. L'accès au dashboard est un simple code secret vérifié dans le navigateur.
drop policy if exists "progress_organiser_select" on public.progress;
drop policy if exists "progress_organiser_delete" on public.progress;
drop policy if exists "messages_organiser_select" on public.messages;
drop policy if exists "messages_organiser_insert" on public.messages;
drop policy if exists "messages_organiser_delete" on public.messages;
drop function if exists public.team_save(text, text, jsonb);
drop function if exists public.team_load(text, text);
drop function if exists public.team_board(text, text);
drop function if exists public.team_messages(text, text, bigint);
drop function if exists public.team_send(text, text, text, text);
drop function if exists public.team_ok(text, text);
drop table if exists public.team_secrets;
drop table if exists public.organiser_book; -- avant is_organiser() : sa règle en dépend
drop function if exists public.is_organiser();
