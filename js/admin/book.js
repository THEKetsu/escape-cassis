/* Carnet de réponses : en clair en local, sinon déchiffré avec le code d'accès. */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { E, GAME, S, CODE_KEY } = A;
  const { esc } = window.Util;

  // En local, contenu.js donne tout en clair. En ligne, les réponses sont dans game.js, chiffrées par le code d'accès (answerBook).
  A.book = window.GAME_SOURCE ? E.answerBook(GAME) : null;
  let bookError = '';

  async function loadBook() {
    if (A.book) return true;
    const code = sessionStorage.getItem(CODE_KEY);
    if (!GAME.answerBook) bookError = 'Ce game.js ne contient pas les réponses : régénérez-le avec node outils/publier.js (adminCode renseigné).';
    else if (!code) bookError = 'Saisissez à nouveau le code d\'accès pour déchiffrer les réponses.';
    else {
      try {
        A.book = await E.decryptJSON(GAME.answerBook, code);
        bookError = '';
      } catch (e) {
        bookError = 'Réponses illisibles avec ce code d\'accès.';
      }
    }
    A.render();
    A.renderPanel();
    return !!A.book;
  }

  const TYPE_ICONS = { info: 'ℹ️', text: '✏️', number: '🔢', qcm: '☑️', 'image-choice': '🖼️', qr: '📷', gps: '📡', tap: '👆', verdict: '📸' };

  // Ce qu'il faut répondre / faire à une étape, en clair
  function solution(step, key) {
    const answers = (A.book && A.book.answers[key]) || [];
    const list = answers.length
      ? `<b>${esc(answers[0])}</b>${answers.length > 1 ? ` <small>(aussi : ${answers.slice(1).map(esc).join(', ')})</small>` : ''}`
      : '';
    if (step.atLeast && answers.length) return `au moins <b>${step.atLeast}</b> parmi : ${answers.map(esc).join(', ')}`;
    switch (step.type) {
      case 'verdict': return `<small>photo validée par le Maître du jeu (boutons du dashboard) · abandon possible : +${Math.round((step.abandonPenalty === undefined ? 720 : step.abandonPenalty) / 60)} min</small>`;
      case 'info': return `<small>pas de réponse : bouton « ${esc(step.button || 'Continuer')} »</small>`;
      case 'zip': {
        const found = E.zipSolve(step.zip, 1)[0];
        return found ? `chemin à tracer dont les lettres donnent : <b>${esc(E.zipLetters(step.zip, found))}</b>` : '<small class="err">grille sans solution</small>';
      }
      case 'tap': return `toucher l'image à <b>${step.target.x} % / ${step.target.y} %</b> <small>(largeur / hauteur, rayon ${step.target.r} %)</small>`;
      case 'gps': return `se rendre à <b>${step.lat}, ${step.lng}</b> <small>(${step.radius || 40} m)</small>${list ? `<br>code de secours : ${list}` : ''}`;
      default: return list || '<small class="err">réponse indisponible</small>';
    }
  }

  function stepSolution(step) {
    return step ? solution(step, step.afterOverride ? `${step.key}~after-${step.afterOverride}` : step.key) : '';
  }

  // Indices disponibles à une étape : numéro, texte et pénalité de chrono (visibles directement, pas repliés)
  function hintsHtml(hints, step, label) {
    if (!(hints || []).length) return '';
    const cost = (n) => { const sec = E.hintPenalty(GAME, step, n); return sec ? ` <small>(+${E.formatDuration(sec)})</small>` : ''; };
    return `<div class="hints-line"><b>💡 ${label || ''}${hints.length} indice${hints.length > 1 ? 's' : ''}</b><ol>${hints.map((h, n) => `<li>${h}${cost(n)}</li>`).join('')}</ol></div>`;
  }

  function bookHtml() {
    const stepRow = (step, key, i) => `
      <li><span class="step-no">${i + 1}</span><div>
        <div>${TYPE_ICONS[step.type] || ''} <b>${esc((step.title || '').split('{{zone}}').join('N'))}</b>${i === 0 && key.startsWith('z') ? ' <small>(mène à la zone)</small>' : ''}</div>
        <div class="answer-line">${solution(step, key)}</div>
        ${hintsHtml(step.hints, step)}
        ${Object.keys(step.after || {}).map((k) => {
          const alt = Object.assign({}, step, step.after[k]);
          const where = k === 'final' ? 'la finale' : 'la zone ' + esc(k);
          return `<div class="answer-line">si la zone suivante est ${where} : ${solution(alt, `${key}~after-${k}`)}</div>${step.after[k].hints ? hintsHtml(step.after[k].hints, alt, `vers ${where} : `) : ''}`;
        }).join('')}
      </div></li>`;
    const zones = Object.keys(GAME.zones).map((z) => {
      const zone = GAME.zones[z];
      return `<section class="book-zone"><h3>${esc(z)} · ${esc(zone.name)}</h3><div class="book-variants">
        ${['A', 'B', 'C'].filter((v) => zone[v]).map((v) => `<div><h4>Variante ${v}</h4><ol class="book-steps">
          ${zone[v].map((step, i) => stepRow(step, `z${z}-${v}-${i}`, i)).join('')}</ol></div>`).join('')}
      </div></section>`;
    }).join('');
    const final = GAME.final && GAME.final.steps.length
      ? `<section class="book-zone"><h3>🏁 ${esc(GAME.final.name || 'Final')}</h3><ol class="book-steps">
          ${GAME.final.steps.map((step, i) => stepRow(step, `final-${i}`, i)).join('')}
          ${GAME.final.finale ? stepRow(GAME.final.finale, 'finale', 1) : ''}</ol></section>` : '';
    return `<p>🔑 Code organisation (fait passer une étape, +${E.formatDuration(S.skipPenalty || 0)}) : <b>${esc(A.book.masterCode || '–')}</b></p>${zones}${final}`;
  }

  function showBook() {
    const overlay = document.createElement('div');
    overlay.className = 'qr-overlay';
    const fill = () => {
      overlay.querySelector('.book-body').innerHTML = A.book ? bookHtml()
        : `<p class="err">${esc(bookError || 'Chargement…')}</p>`;
    };
    overlay.innerHTML = `
      <div class="qr-panel book">
        <header><h2>🔑 Réponses des énigmes</h2><button data-close>✕ Fermer</button></header>
        <p class="muted">À garder pour l'organisation : ne laissez pas cet écran à la vue des joueurs.</p>
        <div class="book-body"></div>
      </div>`;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('[data-close]')) overlay.remove();
    });
    fill();
    if (!A.book) loadBook().then(fill);
    document.body.appendChild(overlay);
  }

  Object.assign(A, { loadBook, stepSolution, showBook });
})();
