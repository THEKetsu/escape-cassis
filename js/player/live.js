/* Écran en direct : pendant que l'organisation regarde cette équipe (dashboard, bouton « 👁 »), envoie une copie de l'écran. */
(function () {
  const A = window.EscapePlayer;
  if (!A || !A.Sync.enabled) return;
  const { Sync } = A;
  const WATCH_POLL_MS = 4000;  // le téléphone demande qui est observé
  const SEND_MS = 2000;        // copie de l'écran envoyée tant qu'on le regarde
  const KEEP_MS = 20000;       // sans signal du dashboard pendant ce temps, on arrête d'envoyer
  const MAX_CHARS = 110000;    // limite de la table (supabase/migrations)
  let lastBeat = null;
  let activeUntil = 0;
  let lastSent = '';

  // Copie de la page, avec ce qui est saisi (les valeurs des champs ne sont pas dans le HTML)
  function snapshot() {
    const clone = document.body.cloneNode(true);
    clone.querySelectorAll('script, iframe, video, audio').forEach((n) => n.remove());
    clone.querySelectorAll('img[src^="data:"]').forEach((n) => n.removeAttribute('src')); // photos du chat : trop lourdes
    const live = document.body.querySelectorAll('input, textarea, select');
    const copy = clone.querySelectorAll('input, textarea, select');
    live.forEach((el, i) => {
      const c = copy[i];
      if (!c) return;
      if (el.tagName === 'TEXTAREA') c.textContent = el.value;
      else if (el.tagName === 'SELECT') {
        [...c.options].forEach((o, k) => {
          if (el.options[k] && el.options[k].selected) o.setAttribute('selected', '');
          else o.removeAttribute('selected');
        });
      } else if (el.type === 'checkbox' || el.type === 'radio') {
        if (el.checked) c.setAttribute('checked', '');
        else c.removeAttribute('checked');
      } else c.setAttribute('value', el.type === 'password' ? '••••' : el.value);
    });
    return JSON.stringify({
      h: clone.innerHTML, bc: document.body.className, y: Math.round(window.scrollY),
      w: window.innerWidth, ht: window.innerHeight,
    });
  }

  async function send() {
    if (!A.state || Date.now() > activeUntil) return;
    const text = snapshot();
    if (text === lastSent || text.length > MAX_CHARS) return;
    lastSent = text;
    try {
      await Sync.saveLive(A.state.team, text);
    } catch (e) {
      lastSent = '';
    }
  }

  async function poll() {
    if (!A.state || !A.state.team) return;
    try {
      const watch = await Sync.loadLive('WATCH');
      if (!watch || !watch.html) return;
      const [team, beat] = watch.html.split('|');
      if (team !== A.state.team) return;
      if (beat !== lastBeat) { // le dashboard est toujours là : son compteur avance
        lastBeat = beat;
        activeUntil = Date.now() + KEEP_MS;
        lastSent = '';
        send();
      }
    } catch (e) { /* table absente ou réseau coupé : le jeu continue sans */ }
  }

  setInterval(poll, WATCH_POLL_MS);
  setInterval(send, SEND_MS);
})();
