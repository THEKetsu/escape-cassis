/* Équipes connectées : un chiffre et une pastille par équipe ; une alerte seulement si quelque chose empêche de jouer. */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { Sync } = A;
  const { esc } = window.Util;

  // La table de session existe-t-elle ? (sinon ni salle d'attente ni remise à zéro des téléphones)
  async function checkSessionTable() {
    try {
      A.sessionTable = (await Sync.loadEpoch()) ? 'ok' : 'absent';
    } catch (e) {
      A.sessionTable = 'erreur';
    }
    A.render();
  }

  // Connectée = le téléphone a donné signe de vie récemment (une ligne restée sur le serveur ne suffit pas)
  const fresh = (info) => !!info.row && Date.now() - info.row.updatedAt < A.OFFLINE_MS;

  // Pastille d'une équipe : jouant, prête (salle d'attente), connectée, absente
  function pill(info) {
    const st = info.st;
    const cls = !fresh(info) ? 'off' : st && st.startedAt ? 'play' : info.status === 'ready' ? 'ready' : 'on';
    const label = { play: 'en jeu', ready: 'prête (salle d\'attente)', on: 'connectée', off: 'pas connectée en ce moment' }[cls];
    return `<span class="tp ${cls}" title="${esc((st && st.teamName) || info.team.name || info.t)} · ${label}">${esc(info.t)}</span>`;
  }

  function alerts() {
    const list = [];
    if (A.fetchError) list.push(['err', `🚨 Supabase ne répond pas : ${esc(A.fetchError)}`]);
    if (A.leaked) list.push(['err', '🚨 contenu.js est en ligne : les réponses sont lisibles par tous. Supprimez-le du dépôt GitHub.']);
    if (!A.fetchError && (A.sessionTable === 'absent' || (A.session && A.session.startedAt === undefined))) {
      list.push(['err', '🚨 Départ impossible : mettez à jour la base (<code>supabase/migrations</code>, colonne <code>started_at</code>). Les équipes attendent, mais vous ne pouvez pas encore donner le départ.']);
    } else if (!A.fetchError && A.session && A.session.startedAt !== undefined && A.finale === undefined) {
      list.push(['err', '🚨 Mission finale impossible à lancer : mettez à jour la base (<code>supabase/migrations</code>, colonne <code>finale_at</code>).']);
    }
    // équipes qui attendent le verdict du Maître du jeu (étape « verdict ») : elles sont bloquées tant qu'on ne répond pas
    const waiting = A.activeIds().filter((t) => A.verdictWaiting(A.teamInfo(t)));
    if (waiting.length) list.push(['err', `📸 ${waiting.map(esc).join(', ')} : photo à valider (Maître du jeu). Voir la colonne Position ou le chat de l'équipe.`]);
    return list;
  }

  // Nombre d'équipes de la partie : on n'imprime et on ne suit que les premières (E1 à En). Gardé d'une partie à l'autre.
  function sizeHtml() {
    const total = A.teamIds.length;
    const n = Number.isInteger(A.teamCount) && A.teamCount > 0 ? Math.min(A.teamCount, total) : total;
    const off = A.teamCount === undefined; // colonne teams absente : migrations pas appliquées
    const tip = off ? ' title="Mettez à jour la base (supabase/migrations, colonne teams) pour choisir le nombre d\'équipes"' : '';
    return `<span class="ck-size"${tip}>Équipes de la partie
      <button data-action="teams-minus" aria-label="Une équipe de moins" ${off || n <= 1 ? 'disabled' : ''}>−</button>
      <b>${n}</b>
      <button data-action="teams-plus" aria-label="Une équipe de plus" ${off || n >= total ? 'disabled' : ''} ${n >= total && !off ? `title="Le contenu prévoit ${total} circuits : au-delà, il faut en ajouter dans contenu.js"` : ''}>+</button>
      <small>sur ${total}</small></span>`;
  }

  function checksHtml(infos) {
    const connected = infos.filter(fresh).length;
    const notes = alerts().map(([level, text]) => `<li class="${level}">${text}</li>`).join('');
    return `<section class="checks">
      <div class="ck-teams">
        <b>👥 Équipes connectées</b>
        <span class="ck-count ${connected === infos.length ? 'all' : ''}">${connected}/${infos.length}</span>
        <div class="tp-row">${infos.map(pill).join('')}</div>
        ${sizeHtml()}
      </div>
      ${notes ? `<ul class="ck-notes">${notes}</ul>` : ''}
    </section>`;
  }

  Object.assign(A, { checksHtml, checkSessionTable });
})();
