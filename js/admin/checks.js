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
      list.push(['err', '🚨 Départ impossible : relancez <code>supabase.sql</code> (colonne <code>started_at</code>). Les équipes attendent, mais vous ne pouvez pas encore donner le départ.']);
    } else if (!A.fetchError && A.session && A.session.startedAt !== undefined && A.finale === undefined) {
      list.push(['err', '🚨 Mission finale impossible à lancer : relancez <code>supabase.sql</code> (colonne <code>finale_at</code>).']);
    }
    // équipes qui attendent le verdict du Maître du jeu (étape « verdict ») : elles sont bloquées tant qu'on ne répond pas
    const waiting = A.teamIds.filter((t) => A.verdictWaiting(A.teamInfo(t)));
    if (waiting.length) list.push(['err', `📸 ${waiting.map(esc).join(', ')} : photo à valider (Maître du jeu). Voir la colonne Position ou le chat de l'équipe.`]);
    return list;
  }

  function checksHtml(infos) {
    const connected = infos.filter(fresh).length;
    const notes = alerts().map(([level, text]) => `<li class="${level}">${text}</li>`).join('');
    return `<section class="checks">
      <div class="ck-teams">
        <b>👥 Équipes connectées</b>
        <span class="ck-count ${connected === infos.length ? 'all' : ''}">${connected}/${infos.length}</span>
        <div class="tp-row">${infos.map(pill).join('')}</div>
      </div>
      ${notes ? `<ul class="ck-notes">${notes}</ul>` : ''}
    </section>`;
  }

  Object.assign(A, { checksHtml, checkSessionTable });
})();
