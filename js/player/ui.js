/* Utilitaires d'affichage et fenêtres : thème, images, fenêtres modales, notifications, confettis. */
(function () {
  const A = window.EscapePlayer;
  if (!A) return;
  const { E, GAME, AVATARS, ZONE_COLORS, FINAL_COLOR } = A;
  const esc = window.Util.esc;

  // ---------- utilitaires ----------

  function teamName(teamId, custom) {
    return custom || GAME.teams[teamId].name || teamId;
  }

  // Emoji d'une équipe : celui qu'elle a choisi à l'accueil (state.emoji), sinon celui du contenu, sinon un par défaut
  function avatar(teamId, state) {
    const chosen = state ? state.emoji : (A.state && A.state.team === teamId ? A.state.emoji : null);
    if (chosen) return esc(chosen);
    const team = GAME.teams[teamId];
    return team.emoji || AVATARS[Object.keys(GAME.teams).indexOf(teamId) % AVATARS.length];
  }

  function current() {
    return A.path[A.state.stepIndex];
  }

  function minutes(sec) {
    return sec >= 60 ? `${Math.round(sec / 60)} min` : `${sec} s`;
  }

  function zoneColor(step) {
    if (!step || step.zoneId === 'final') return FINAL_COLOR;
    const zone = GAME.zones[step.zoneId];
    return zone.color || ZONE_COLORS[Object.keys(GAME.zones).indexOf(step.zoneId) % ZONE_COLORS.length];
  }

  function setTheme(color) {
    // direction artistique unique : plus de couleur par zone, seule la barre du navigateur suit le bleu marine
    color = '#17324D';
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = color;
  }

  function vibrate(pattern) {
    if (navigator.vibrate) navigator.vibrate(pattern);
  }

  function imagesHtml(images) {
    if (!images || !images.length) return '';
    return '<div class="images">' + images.map((src, i) =>
      `<button class="img" data-action="zoom" data-src="${esc(src)}"><img src="${esc(src)}" alt="Image ${i + 1}">` +
      (images.length > 1 ? `<span class="img-num">${i + 1}</span>` : '') + '<span class="img-zoom">⤢</span></button>').join('') + '</div>';
  }

  function feedback(msg, kind) {
    const el = document.getElementById('feedback');
    if (!el) return;
    el.className = 'feedback ' + (kind || '');
    el.innerHTML = msg;
    if (kind === 'bad') restartAnimation(el, 'shake');
  }

  // Pause de 2 s après une mauvaise réponse : une saisie pendant ce temps n'est pas vérifiée, on le dit au lieu de rester muet
  // (sinon « ACCÈS REFUSÉ » reste affiché et l'équipe croit que sa bonne réponse est refusée)
  function coolingDown() {
    if (Date.now() >= A.cooldownUntil) return false;
    feedback('Patientez 2 secondes avant de réessayer.');
    return true;
  }

  // Mauvaise réponse : toujours « ❌ ACCÈS REFUSÉ », puis l'aide propre à l'énigme (step.wrong) ou le message commun
  function refusedHtml(wrong) {
    return '<b>ACCÈS REFUSÉ</b><br>' + (wrong || 'Votre réponse ne permet pas encore de poursuivre.<br>Observez de nouveau et réessayez.');
  }

  function restartAnimation(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function preloadImages() {
    A.path.forEach((step) => E.stepImages(step).forEach((src) => { new Image().src = src; }));
  }

  // ---------- fenêtres, notifications, confettis ----------

  function sheet(html, onClick) {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    const close = () => {
      m.classList.add('closing');
      setTimeout(() => m.remove(), 180);
    };
    // un double appui sur le bouton qui ouvre la fenêtre retombe sur le fond : ce 2e appui ne doit pas la refermer aussitôt
    const openedAt = Date.now();
    const fresh = () => Date.now() - openedAt < 500;
    m.addEventListener('click', (e) => {
      if (e.target === m && fresh()) return;
      if (e.target === m || e.target.closest('[data-close]')) return close();
      if (onClick) onClick(e, close);
    });
    document.body.appendChild(m);
    return { el: m, close, fresh };
  }

  // Remplace confirm() / prompt() : renvoie true / le texte saisi, ou null si annulé.
  // Une seule question à la fois : un double appui sur « Indice » n'ouvre pas deux fenêtres (et ne compte pas deux pénalités).
  let asking = false;
  function ask(opts) {
    if (asking) return Promise.resolve(null);
    asking = true;
    return new Promise((resolve) => {
      let done = false;
      const finish = (value, close) => {
        if (done) return;
        done = true;
        asking = false;
        close();
        resolve(value);
      };
      const s = sheet(`
        ${opts.icon ? `<div class="sheet-icon">${opts.icon}</div>` : ''}
        <h2>${opts.title}</h2>
        ${opts.text ? `<p>${opts.text}</p>` : ''}
        ${opts.input ? `<input class="sheet-input" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(opts.input)}">` : ''}
        <div class="sheet-actions">
          <button class="btn" data-ask="cancel">${opts.cancel || 'Annuler'}</button>
          <button class="btn primary" data-ask="ok">${opts.ok || 'OK'}</button>
        </div>`, (e, close) => {
        const b = e.target.closest('[data-ask]');
        if (!b) return;
        const input = s.el.querySelector('input');
        finish(b.dataset.ask === 'ok' ? (input ? input.value : true) : null, close);
      });
      const input = s.el.querySelector('input');
      if (input) {
        input.focus();
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') finish(input.value, s.close); });
      }
      // fermeture par clic sur le fond = annulation
      s.el.addEventListener('click', (e) => { if (e.target === s.el && !s.fresh()) finish(null, () => {}); });
    });
  }

  function toast(html) {
    let box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts';
      document.body.appendChild(box);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = html;
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 3200);
    setTimeout(() => t.remove(), 3700);
  }

  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti';
    const colors = ['#ffd166', '#e76f51', '#2a9d8f', '#1d8fb3', '#ffffff', '#c2457a'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.5 + 's';
      p.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4000);
  }

  Object.assign(A, {
    teamName, avatar, current, minutes, zoneColor, setTheme, vibrate, imagesHtml, feedback, coolingDown, refusedHtml,
    restartAnimation, preloadImages, sheet, ask, toast, confetti,
  });
})();
