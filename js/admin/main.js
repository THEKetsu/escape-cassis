/* Point d'entrée : barrière d'accès, délégation des clics, rafraîchissements périodiques. */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { E, Sync, GAME, S, SALT, $root, teamIds, REFRESH_MS, CODE_KEY } = A;

  // ---------- accès ----------

  // Le code d'accès est une simple barrière, vérifiée dans le navigateur : en ligne, il est bon s'il déchiffre le carnet
  // de réponses (answerBook de game.js), aucune empreinte du code n'étant publiée ; en local, on le compare à adminCode.
  async function checkCode(value) {
    if (window.GAME_SOURCE) return !S.adminCode || E.codeMatches(value, S.adminCode, undefined, SALT);
    if (!GAME.answerBook) throw new Error('Ce game.js ne contient pas de carnet de réponses : régénérez-le avec node outils/publier.js (adminCode renseigné).');
    try {
      A.book = await E.decryptJSON(GAME.answerBook, value);
      return true;
    } catch (e) {
      if (e && e.name === 'OperationError') return false; // AES-GCM refuse : mauvais code
      throw e;
    }
  }

  function gate() {
    if (sessionStorage.getItem('admin:' + GAME.id) === 'ok') return start();
    if (window.GAME_SOURCE && !S.adminCode) return start();
    $root.innerHTML = `
      <form class="gate">
        <h1>🧭 Dashboard</h1>
        <input type="password" placeholder="Code d'accès" autofocus>
        <button>Entrer</button>
        <p class="err"></p>
      </form>`;
    $root.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;
      const err = form.querySelector('.err');
      const button = form.querySelector('button');
      const value = form.querySelector('input').value;
      button.disabled = true;
      err.textContent = '';
      let ok = false;
      try {
        ok = await checkCode(value);
      } catch (error) {
        err.textContent = error.message;
      }
      if (!ok) {
        if (!err.textContent) err.textContent = 'Code incorrect';
        button.disabled = false;
        return;
      }
      sessionStorage.setItem('admin:' + GAME.id, 'ok');
      sessionStorage.setItem(CODE_KEY, value); // déchiffre le carnet de réponses, le temps de l'onglet
      start();
    });
  }

  function start() {
    if (!Sync.enabled) {
      $root.innerHTML = `<div class="gate"><h1>Dashboard non configuré</h1>
        <p>Renseignez <code>supabase.url</code> et <code>supabase.key</code> dans <code>config.js</code> (voir README).</p></div>`;
      return;
    }
    $root.addEventListener('click', async (e) => {
      const action = e.target.closest('[data-action]');
      if (action && action.dataset.action === 'refresh') return A.refresh();
      if (action && action.dataset.action === 'export') return A.exportCsv();
      if (action && action.dataset.action === 'broadcast') return A.showBroadcast();
      if (action && action.dataset.action === 'start-game') {
        const ids = A.activeIds();
        const ready = Object.values(A.rows).filter((r) => r.state && r.state.joined).length;
        const message = ready < ids.length
          ? `${ready} équipe${ready > 1 ? 's' : ''} sur ${ids.length} ${ready > 1 ? 'ont' : 'a'} rejoint la salle d'attente.\nDonner le départ quand même ?`
          : `Les ${ids.length} équipes sont prêtes. Donner le départ ?`;
        if (!confirm(message)) return;
        try {
          await Sync.startGame();
          A.session = await Sync.loadSession();
        } catch (err) { alert(err.message); }
        return A.render();
      }
      if (action && (action.dataset.action === 'teams-minus' || action.dataset.action === 'teams-plus')) {
        // une équipe de plus ou de moins : la salle d'attente des téléphones et les QR codes suivent
        const total = teamIds.length;
        const current = Number.isInteger(A.teamCount) && A.teamCount > 0 ? Math.min(A.teamCount, total) : total;
        const next = Math.max(1, Math.min(total, current + (action.dataset.action === 'teams-plus' ? 1 : -1)));
        if (next === current) return;
        A.teamCount = next;
        A.render();
        try {
          A.teamCount = await Sync.setTeamCount(next);
        } catch (err) {
          alert(err.message);
          return A.refresh();
        }
        return A.render();
      }
      if (action && action.dataset.action === 'launch-finale') {
        // les équipes arrivées (code d'arrivée saisi) attendent cet ordre ; les autres verront la mission finale en arrivant
        const arrived = Object.values(A.rows).filter((r) => r.state && r.state.finishedAt).length;
        const started = Object.values(A.rows).filter((r) => r.state && r.state.startedAt).length;
        const message = arrived < started
          ? `${arrived} équipe${arrived > 1 ? 's' : ''} sur ${started} ${arrived > 1 ? 'sont arrivées' : 'est arrivée'} au point final.
Lancer la mission finale quand même ?`
          : `Les ${arrived} équipes sont arrivées. Lancer la mission finale sur tous les téléphones ?`;
        if (!confirm(message)) return;
        try {
          A.finale = await Sync.launchFinale();
        } catch (err) { alert(err.message); }
        return A.render();
      }
      if (action && action.dataset.action === 'qr') return A.showQr();
      if (action && action.dataset.action === 'book') return A.showBook();
      if (action && action.dataset.action === 'zoom-in') return A.zoomMap(1);
      if (action && action.dataset.action === 'zoom-out') return A.zoomMap(-1);
      if (action && action.dataset.action === 'zoom-fit') return A.zoomMap(0);
      if (action && action.dataset.action === 'map-full') {
        A.mapFull = !A.mapFull;
        return A.render();
      }
      if (action && action.dataset.action === 'select') {
        A.selected = A.selected === action.dataset.team ? null : action.dataset.team;
        return A.render();
      }
      if (action && action.dataset.action === 'verdict') return A.setVerdict(action.dataset.team, action.dataset.status);
      if (action && action.dataset.action === 'live') return A.openLive(action.dataset.team);
      if (action && action.dataset.action === 'chat') return A.openChat(action.dataset.team);
      if (action && action.dataset.action === 'chat-next') return A.openChat(teamIds.find((t) => A.unread(t)));
      if (action && action.dataset.action === 'wipe') {
        if (!confirm('Terminer la partie ?\nLes téléphones reviendront à l\'accueil en moins de 10 secondes, et la progression et les messages de TOUTES les équipes seront effacés. Le bilan (CSV) est téléchargé juste avant.')) return;
        if (!confirm('Vraiment terminer la partie pour toutes les équipes ?')) return;
        if (Object.values(A.rows).some((r) => r.state && r.state.startedAt)) A.exportCsv(); // le bilan part avant l'effacement
        try { await Sync.resetAll(); } catch (err) { alert(err.message); }
        A.closeChat();
        A.msgs = {};
        return A.refresh();
      }
      const row = e.target.closest('tr.team');
      if (row) {
        const t = row.dataset.team;
        A.open.has(t) ? A.open.delete(t) : A.open.add(t);
        A.render();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && A.mapFull) {
        A.mapFull = false;
        A.render();
      }
    });
    A.refresh();
    A.pollChat();
    A.loadBook();
    A.checkSessionTable();
    setInterval(() => { if (A.sessionTable !== 'ok') A.checkSessionTable(); }, 30000);
    setInterval(A.refresh, REFRESH_MS);
    setInterval(A.render, 1000);
  }

  gate();
})();
