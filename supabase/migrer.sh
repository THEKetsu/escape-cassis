#!/usr/bin/env bash
# Applique dans l'ordre les migrations de supabase/migrations/ qui ne l'ont pas encore été.
# Chaque migration passe dans une transaction : si elle échoue, rien n'est appliqué et la suite s'arrête.
# Les migrations appliquées sont notées dans la table migrations.appliquees (schéma hors de l'API publique).
#
# Usage : SUPABASE_DB_URL='postgresql://…' bash supabase/migrer.sh [--essai]
#   --essai : affiche les migrations à appliquer sans rien changer.
# En automatique : .github/workflows/migrations.yml, au merge sur main.
set -euo pipefail

: "${SUPABASE_DB_URL:?Renseignez SUPABASE_DB_URL (Supabase > Connect > Session pooler)}"
essai=false
[ "${1:-}" = "--essai" ] && essai=true
dossier="$(cd "$(dirname "$0")" && pwd)/migrations"
sql() { psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -X -q "$@"; }

sql -c "set client_min_messages = warning;
  create schema if not exists migrations;
  create table if not exists migrations.appliquees (version text primary key, appliquee_le timestamptz not null default now());"
deja=$(sql -At -c "select version from migrations.appliquees")

nouvelles=0
for fichier in "$dossier"/[0-9][0-9][0-9][0-9]_*.sql; do
  version=$(basename "$fichier" .sql)
  if grep -qxF "$version" <<<"$deja"; then
    echo "déjà appliquée : $version"
    continue
  fi
  nouvelles=$((nouvelles + 1))
  if $essai; then
    echo "à appliquer    : $version"
    continue
  fi
  echo "application    : $version"
  { echo 'set client_min_messages = warning;'; cat "$fichier"; printf '\ninsert into migrations.appliquees (version) values (%s);\n' "'$version'"; } \
    | sql --single-transaction -f -
done
echo "$nouvelles migration(s) $($essai && echo 'à appliquer' || echo 'appliquée(s)')."
