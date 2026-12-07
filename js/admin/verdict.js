/* Étape « verdict » : le Maître du jeu regarde la photo (chat) et valide ou refuse depuis le dashboard.
 * Le verdict est écrit dans la table verdicts ; le téléphone de l'équipe le lit en quelques secondes (js/player/verdict.js). */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { Sync } = A;
  const { esc } = window.Util;

  A.verdicts = {}; // dernier verdict par équipe : { status, step, updatedAt }

  // L'équipe est-elle en train d'attendre un verdict ?
  function waiting(info) {
    return !!(info.st && info.st.startedAt && !info.st.finishedAt && info.step && info.step.type === 'verdict' && info.st.phase === 'step');
  }

  // Boutons Valider / Refuser, avec le dernier verdict rendu pour cette étape
  function verdictHtml(info) {
    if (!waiting(info)) return '';
    const v = A.verdicts[info.t];
    const last = v && v.step === info.step.key ? (v.status === 'ok' ? '✅ validé' : '❌ refusé') : 'aucun verdict';
    return `<div class="verdict-bar"><b>📸 Photo à valider</b>
      <button class="verdict-ok" data-action="verdict" data-team="${esc(info.t)}" data-status="ok">✅ Valider</button>
      <button class="verdict-ko" data-action="verdict" data-team="${esc(info.t)}" data-status="ko">❌ Refuser</button>
      <small>${last}</small></div>`;
  }

  async function setVerdict(team, status) {
    const info = A.teamInfo(team);
    if (!waiting(info)) return alert('Cette équipe n\'est plus sur l\'étape à valider.');
    try {
      await Sync.saveVerdict(team, status, info.step.key);
      A.verdicts[team] = { team, status, step: info.step.key, updatedAt: new Date().toISOString() };
    } catch (e) {
      alert(e.message.includes(' 404') ? 'Table verdicts absente : relancez supabase.sql dans Supabase.' : 'Verdict non enregistré : ' + e.message);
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

  Object.assign(A, { verdictHtml, setVerdict, loadVerdicts, showPhoto, verdictWaiting: waiting });
})();
