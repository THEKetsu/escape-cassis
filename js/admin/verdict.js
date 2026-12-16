/* Étape « verdict » : le Maître du jeu regarde la photo (chat) et valide ou refuse depuis le dashboard.
 * Le verdict est écrit dans la table verdicts ; le téléphone de l'équipe le lit en quelques secondes (js/player/verdict.js). */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { Sync } = A;
  const { esc } = window.Util;

  const MESSAGES = {
    ok: '✅ Signalement confirmé : votre photo est validée par le Maître du jeu. Votre enquête peut continuer !',
    ko: '❌ Signalement refusé : la photo ne permet pas de confirmer votre témoignage. Observez bien les deux caractéristiques de votre papier, poursuivez vos recherches et envoyez une nouvelle photo.',
  };

  A.verdicts = {}; // dernier verdict par équipe : { status, step, updatedAt }

  // L'équipe est-elle en train d'attendre un verdict ?
  function waiting(info) {
    return !!(info.st && info.st.startedAt && !info.st.finishedAt && info.step && info.step.type === 'verdict' && info.st.phase === 'step');
  }

  // Verdict rendu par photo (id du message), gardé sur ce navigateur : { 12: 'ok', 15: 'ko' }
  const PHOTO_KEY = 'admin:photo-verdicts:' + A.GAME.id;
  try { A.photoVerdicts = JSON.parse(localStorage.getItem(PHOTO_KEY)) || {}; } catch (e) { A.photoVerdicts = {}; }

  // Dans le tableau des équipes : rappel qu'une photo attend, avec un accès direct au chat (les boutons sont sur chaque photo)
  function verdictHtml(info) {
    if (!waiting(info)) return '';
    const v = A.verdicts[info.t];
    const last = v && v.step === info.step.key ? (v.status === 'ok' ? '✅ validé' : '❌ refusé') : 'aucun verdict';
    return `<div class="verdict-bar"><button class="verdict-link" data-action="chat" data-team="${esc(info.t)}">📸 Photo à valider : ouvrir le chat</button><small>${last}</small></div>`;
  }

  // Sous une photo du chat : boutons Valider / Refuser, ou le verdict déjà rendu pour cette photo
  function photoHtml(m) {
    if (m.sender !== 'team' || !m.image) return '';
    const done = A.photoVerdicts[m.id];
    if (done) return `<div class="photo-verdict ${done}">${done === 'ok' ? '✅ Photo validée' : '❌ Photo refusée'}</div>`;
    if (!waiting(A.teamInfo(m.team))) return '';
    return `<div class="verdict-actions">
      <button class="verdict-ok" data-action="verdict" data-team="${esc(m.team)}" data-status="ok" data-msg="${esc(m.id)}"><span>✓</span> Valider</button>
      <button class="verdict-ko" data-action="verdict" data-team="${esc(m.team)}" data-status="ko" data-msg="${esc(m.id)}"><span>✕</span> Refuser</button>
    </div>`;
  }

  async function setVerdict(team, status, msgId) {
    const info = A.teamInfo(team);
    if (!waiting(info)) return alert("Cette équipe n'est plus sur l'étape à valider.");
    try {
      await Sync.saveVerdict(team, status, info.step.key);
      A.verdicts[team] = { team, status, step: info.step.key, updatedAt: new Date().toISOString() };
      if (msgId) {
        A.photoVerdicts[msgId] = status;
        try { localStorage.setItem(PHOTO_KEY, JSON.stringify(A.photoVerdicts)); } catch (e) { /* stockage plein ou bloqué */ }
      }
      // la réponse est aussi envoyée dans le chat de l'équipe (écran : message de l'organisation)
      try {
        A.addMessages([await Sync.sendMessage({ team, sender: 'admin', body: MESSAGES[status] })], false);
      } catch (e) { /* le verdict est enregistré : seul le message n'est pas parti */ }
    } catch (e) {
      alert(e.message.includes(' 404') ? 'Table verdicts absente : base Supabase pas à jour (supabase/migrations).' : 'Verdict non enregistré : ' + e.message);
    }
    A.render();
    A.renderPanel();
  }

  async function loadVerdicts() {
    try {
      (await Sync.loadVerdicts()).forEach((v) => { A.verdicts[v.team] = v; });
    } catch (e) { /* table absente : les boutons le diront à l'enregistrement */ }
  }

  // Photo du chat en grand
  function showPhoto(src) {
    const overlay = document.createElement('div');
    overlay.className = 'qr-overlay photo-overlay';
    overlay.innerHTML = `<img src="${esc(src)}" alt="Photo de l'équipe">`;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  }

  Object.assign(A, { verdictHtml, photoHtml, setVerdict, loadVerdicts, showPhoto, verdictWaiting: waiting });
})();
