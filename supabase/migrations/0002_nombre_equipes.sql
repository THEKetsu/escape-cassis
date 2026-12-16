-- Migration 0002 : nombre d'équipes de la partie, choisi sur le dashboard (« Équipes de la partie » − / +).
-- Vide = toutes les équipes du contenu. Peut être relancée sans risque.
alter table public.game_session add column if not exists teams smallint check (teams between 1 and 99);
