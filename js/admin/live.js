/* Écran en direct : copie, en lecture seule, de l'écran du téléphone d'une équipe (bouton « 👁 »).
 * Tant que la fenêtre est ouverte, le dashboard écrit « équipe|compteur » sur la ligne WATCH de la table live_screen ;
 * le téléphone concerné envoie alors son écran toutes les 2 s (js/player/live.js). */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { GAME, Sync } = A;
  const { esc } = window.Util;
  const BEAT_MS = 5000;
  const POLL_MS = 2000;

  // Mêmes feuilles de style que index.html (dans le même ordre)
  const CSS = ['tokens', 'base', 'story', 'cards', 'buttons', 'zip', 'map', 'lobby', 'hints', 'finish', 'mission', 'sheet', 'chat', 'toast', 'verdict', 'components']
    .map((f) => `<link rel="stylesheet" href="css/player/${f}.css">`).join('');
  // Le cadre est isolé (sandbox : aucun accès au dashboard) ; un petit script y remplace le contenu à chaque copie reçue
  const FRAME = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><base href="${esc(new URL('./', location.href).href)}">${CSS}
    </head><body><script>
    addEventListener('message', function (e) {
      if (e.source !== parent) return;
      var d = e.data || {};
      document.body.className = d.bc || '';
      document.body.innerHTML = d.h || '';
      scrollTo(0, d.y || 0);
    });
    <\/script></body></html>`;

  let current = null; // { team, overlay, frame, stage, beat, timers, data, loaded }

  function setWatch(text) {
    return Sync.saveLive('WATCH', text).catch(() => null);
  }

  function close() {
    if (!current) return;
    current.timers.forEach(clearInterval);
    current.overlay.remove();
    setWatch('');
    current = null;
  }

  function fit() {
    if (!current || !current.data) return;
    const { frame, stage, data } = current;
    const w = data.w || 390;
    const h = data.ht || 780;
    const scale = Math.min(1, (stage.parentElement.clientWidth - 12) / w, (window.innerHeight - 190) / h);
    frame.style.width = w + 'px';
    frame.style.height = h + 'px';
    frame.style.transform = `scale(${scale})`;
    stage.style.width = Math.round(w * scale) + 'px';
    stage.style.height = Math.round(h * scale) + 'px';
  }

  async function pull() {
    if (!current) return;
    const status = current.overlay.querySelector('.live-status');
    try {
      const row = await Sync.loadLive(current.team);
      if (!current) return;
      if (!row || !row.html) {
        status.className = 'live-status';
        status.textContent = 'En attente du téléphone… (l\'écran arrive en quelques secondes si l\'équipe a ouvert le jeu)';
        return;
      }
      const age = Math.max(0, Math.round((Date.now() - row.updatedAt) / 1000));
      status.className = 'live-status' + (age > 15 ? ' err' : '');
      status.textContent = age > 15 ? `Pas de nouvelle depuis ${age} s : téléphone fermé, hors réseau ou en veille.` : `En direct · il y a ${age} s`;
      current.data = JSON.parse(row.html);
      fit();
      if (current.loaded) current.frame.contentWindow.postMessage(current.data, '*');
    } catch (e) {
      if (!current) return;
      status.className = 'live-status err';
      status.textContent = e.message.includes(' 404')
        ? 'Table live_screen absente : base Supabase pas à jour (supabase/migrations).'
        : 'Lecture impossible : ' + e.message;
    }
  }

  function openLive(team) {
    close();
    const overlay = document.createElement('div');
    overlay.className = 'qr-overlay';
    overlay.innerHTML = `
      <div class="qr-panel live-panel">
        <header><h2>👁 ${esc((GAME.teams[team] || {}).name || team)}</h2><button data-close>✕ Fermer</button></header>
        <p class="live-status">Connexion au téléphone…</p>
        <div class="live-stage"><iframe sandbox="allow-scripts" title="Écran de l'équipe"></iframe></div>
      </div>`;
    document.body.appendChild(overlay);
    const frame = overlay.querySelector('iframe');
    const stage = overlay.querySelector('.live-stage');
    current = { team, overlay, frame, stage, beat: 0, timers: [], data: null, loaded: false };
    stage.style.width = '390px';
    stage.style.height = '600px';
    frame.addEventListener('load', () => {
      if (!current) return;
      current.loaded = true;
      if (current.data) frame.contentWindow.postMessage(current.data, '*');
    });
    frame.srcdoc = FRAME;
    overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.closest('[data-close]')) close(); });
    const beat = () => setWatch(`${team}|${++current.beat}`);
    beat();
    current.timers.push(setInterval(() => current && beat(), BEAT_MS), setInterval(pull, POLL_MS));
    pull();
  }

  window.addEventListener('pagehide', () => { if (current) setWatch(''); });
  window.addEventListener('resize', fit);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  Object.assign(A, { openLive, closeLive: close });
})();
