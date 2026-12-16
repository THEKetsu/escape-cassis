/*
 * Abonnement : offre → collectivité → validation, puis transition animée qui ouvre le jeu (index.html).
 * Aucun paiement en ligne : la demande est gardée sur l'appareil (localStorage) pour que la page
 * sache qu'un abonnement est actif. Rien n'est envoyé à un serveur.
 */
(function () {
  const STORE = 'escape:abonnement';
  const GAME_URL = 'index.html?jeu'; // ?jeu : sinon index.html renvoie vers la présentation
  const OFFRES = {
    pilote: { nom: 'Saison pilote', prix: '149 € HT pour 3 mois, sans engagement' },
    evenement: { nom: 'Événement', prix: '290 € HT, une journée' },
    saison: { nom: 'Saison', prix: '79 € HT par mois, engagement 12 mois' },
    ville: { nom: 'Ville', prix: 'Sur devis' },
  };

  const form = document.getElementById('sub-form');
  if (!form) return;
  const panes = [...form.querySelectorAll('.pane')];
  const marks = [...document.querySelectorAll('.stepper li')];
  const submit = document.getElementById('submit');
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let step = 1;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const val = (name) => (form.elements[name].value || '').trim();

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)); } catch (e) { return null; }
  }

  // Offre choisie depuis la présentation : abonnement.html?offre=saison
  const asked = new URLSearchParams(location.search).get('offre');
  if (asked && OFFRES[asked]) form.elements.offre.value = asked;

  const previous = load();
  if (previous) {
    document.getElementById('already').hidden = false;
    document.getElementById('already-who').textContent = `(${previous.collectivite}, offre ${OFFRES[previous.offre] ? OFFRES[previous.offre].nom : previous.offre}).`;
  }

  function show(n) {
    step = n;
    panes.forEach((p) => p.classList.toggle('on', Number(p.dataset.step) === n));
    marks.forEach((m) => {
      const k = Number(m.dataset.for);
      m.classList.toggle('on', k === n);
      m.classList.toggle('done', k < n);
    });
    if (n === 3) recap();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    const first = panes[n - 1].querySelector('input:not([type=radio]), select, button');
    if (first && n === 2) first.focus({ preventScroll: true });
  }

  function checkStep2() {
    const err = document.getElementById('err2');
    const missing = [];
    for (const name of ['collectivite', 'contact', 'email']) {
      const input = form.elements[name];
      const bad = !input.value.trim() || (name === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value.trim()));
      input.classList.toggle('bad', bad);
      if (bad) missing.push(input);
    }
    err.hidden = !missing.length;
    if (missing.length) {
      err.textContent = 'Merci de renseigner la collectivité, le nom du contact et une adresse e-mail valide.';
      missing[0].focus();
    }
    return !missing.length;
  }

  function recap() {
    const o = OFFRES[form.elements.offre.value];
    const rows = [
      ['Offre', `${o.nom} · ${o.prix}`],
      ['Collectivité', [val('collectivite'), val('service')].filter(Boolean).join(' · ')],
      ['Contact', [val('contact'), val('fonction')].filter(Boolean).join(', ')],
      ['E-mail', val('email')],
      ['Téléphone', val('tel') || '—'],
      ['Première partie', val('date') ? new Date(val('date') + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'À définir'],
      ['Équipes', val('equipes')],
      ['Commerçants partenaires', val('commerces') || 'À définir ensemble'],
    ];
    document.getElementById('recap').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  }

  form.addEventListener('click', (e) => {
    if (e.target.closest('[data-next]')) {
      if (step === 2 && !checkStep2()) return;
      show(step + 1);
    } else if (e.target.closest('[data-prev]')) {
      show(step - 1);
    }
  });
  document.getElementById('cgv').addEventListener('change', (e) => { submit.disabled = !e.target.checked; });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    const record = {
      offre: form.elements.offre.value,
      collectivite: val('collectivite'),
      service: val('service'),
      contact: val('contact'),
      fonction: val('fonction'),
      email: val('email'),
      tel: val('tel'),
      date: val('date'),
      equipes: val('equipes'),
      commerces: val('commerces'),
      le: new Date().toISOString(),
    };
    try { localStorage.setItem(STORE, JSON.stringify(record)); } catch (err) { /* navigation privée : la transition se joue quand même */ }
    const r = submit.getBoundingClientRect();
    play(record, r.left + r.width / 2, r.top + r.height / 2);
  });

  // Transition : validé → bienvenue → ouverture du jeu, puis la mer recouvre l'écran et le jeu s'ouvre.
  let leaving = false;
  function goGame() {
    if (leaving) return;
    leaving = true;
    const tr = document.getElementById('transition');
    if (tr.hidden || reduced) { location.href = GAME_URL; return; }
    tr.classList.add('flood');
    setTimeout(() => { location.href = GAME_URL; }, 1100);
  }
  document.querySelectorAll('[data-go-game]').forEach((b) => b.addEventListener('click', goGame));

  function play(record, x, y) {
    const tr = document.getElementById('transition');
    document.getElementById('tr-who').textContent = record.collectivite;
    tr.style.setProperty('--cx', `${x}px`);
    tr.style.setProperty('--cy', `${y}px`);
    tr.hidden = false;
    document.body.style.overflow = 'hidden';
    const stages = [...tr.querySelectorAll('.tr-stage')];
    const at = (i) => stages.forEach((s, k) => s.classList.toggle('on', k === i));
    const k = reduced ? 0.5 : 1;
    const timeline = [
      [300, () => at(0)],
      [2300, () => { at(1); tr.classList.add('rise'); }],
      [5200, () => at(2)],
      [7200, goGame],
    ];
    timeline.forEach(([t, fn]) => setTimeout(fn, t * k));
  }
})();
