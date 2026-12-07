/* Étape « verdict » : l'équipe envoie une photo au Maître du jeu (chat) et attend son verdict (boutons du dashboard).
 * Elle peut aussi abandonner la recherche contre une pénalité (step.abandonPenalty, 720 s par défaut). */
(function () {
  const A = window.EscapePlayer;
  if (!A) return;
  const { Sync, $app } = A;
  const VERDICT_MS = 3000;
  const DEFAULT_PENALTY = 720;
  let busy = false;

  const penaltyOf = (step) => (step.abandonPenalty === undefined ? DEFAULT_PENALTY : step.abandonPenalty);

  // Écran de l'étape : verdict en attente, ou refus (jusqu'à l'envoi d'une nouvelle photo), puis les deux boutons
  function verdictHtml(step) {
    const refused = A.state.verdictKo === step.key;
    const box = refused
      ? `<div class="verdict-box ko">${A.tpl(step.refused || '<b>Le signalement ne correspond pas.</b>')}</div>`
      : `<div class="verdict-box wait">${A.tpl(step.waiting || '<b>Une fois la photo envoyée</b><br>Attendez le verdict du Maître du jeu.')}</div>`;
    return `<div class="verdict">
      ${box}
      <button class="btn primary big" data-action="photo">${A.icon('chat')} Envoyer la photo au Maître du jeu</button>
      <button class="btn verdict-abandon" data-action="abandon">${esc(step.abandonButton || 'ABANDONNER LA RECHERCHE')}</button>
    </div>`;
  }
  const esc = window.Util.esc;

  async function abandon(step) {
    const pen = penaltyOf(step);
    const ok = await A.ask({
      icon: A.icon('bulb'), title: step.abandonTitle || 'PASSER CETTE ÉPREUVE',
      text: A.tpl(step.abandonText || `Vous mettez fin à la recherche et poursuivez votre parcours.<br>Pénalité : <b>+${A.minutes(pen)}</b>.`),
      ok: step.abandonOk || `ABANDONNER LA MISSION — +${A.minutes(pen)}`, cancel: 'POURSUIVRE LA RECHERCHE',
    });
    if (!ok || A.current().key !== step.key || A.state.phase !== 'step') return;
    A.state.skips++;
    A.state.penalty += pen;
    A.state.abandoned = step.key; // l'écran de réussite affiche alors step.abandon (screens.js)
    A.solve(step, true);
  }

  // Une nouvelle photo a été envoyée (chat.js) : le refus précédent disparaît, on attend à nouveau
  function photoSent() {
    const state = A.state;
    if (!state || !state.verdictKo) return;
    delete state.verdictKo;
    A.save();
    const step = state.startedAt && !state.finishedAt ? A.current() : null;
    if (step && step.type === 'verdict' && state.phase === 'step') A.render();
  }

  async function poll() {
    const state = A.state;
    if (!Sync.enabled || busy || !state || !state.startedAt || state.finishedAt || state.phase !== 'step' || !A.path) return;
    const step = A.current();
    if (!step || step.type !== 'verdict') return;
    busy = true;
    try {
      const v = (await Sync.loadVerdicts(state.team))[0];
      if (!v || v.step !== step.key || !A.state || A.current().key !== step.key) return;
      if (v.status === 'ok') A.solve(step, false);
      else if (state.verdictSeen !== v.updatedAt) { // nouveau refus
        state.verdictSeen = v.updatedAt;
        state.verdictKo = step.key;
        A.save();
        A.vibrate([100, 60, 100]);
        A.render();
      }
    } catch (e) { /* hors connexion ou table absente : nouvel essai au prochain tour */ } finally {
      busy = false;
    }
  }

  $app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !['photo', 'abandon'].includes(el.dataset.action)) return;
    const step = A.state && A.path && A.state.startedAt ? A.current() : null;
    if (!step || step.type !== 'verdict') return;
    if (el.dataset.action === 'photo') A.chatPhoto();
    else abandon(step);
  });

  setInterval(poll, VERDICT_MS);
  Object.assign(A, { verdictHtml, photoSent });
})();
