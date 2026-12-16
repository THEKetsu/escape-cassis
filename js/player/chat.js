/* Chat avec l'organisation. */
(function () {
  const A = window.EscapePlayer;
  if (!A) return;
  const { E, Sync, STORE } = A;
  const esc = window.Util.esc;

  const CHAT_MS = 3000;      // vérification des nouveaux messages, fenêtre fermée
  const CHAT_OPEN_MS = 2000; // fenêtre ouverte
  let chat = { team: null, msgs: [], lastId: 0, loaded: false };
  let chatSheet = null;
  let chatTimer = null;

  // Dernier message lu, gardé sur le téléphone (par équipe)
  function readKey() { return STORE + ':lu:' + A.state.team; }
  function chatUnread() { return A.state ? E.unreadCount(chat.msgs, Number(localStorage.getItem(readKey())) || 0, 'admin') : 0; }
  function chatIsOpen() { return !!chatSheet && document.body.contains(chatSheet.el); }

  function chatButtonContent() {
    const n = chatUnread();
    return `${A.ICON_CHAT}<span id="chat-badge" class="chat-badge" ${n ? '' : 'hidden'}>${n}</span>`;
  }

  function chatButton() {
    return `<button class="pill icon chat-btn" data-action="chat" aria-label="Chat avec l'organisation">${chatButtonContent()}</button>`;
  }

  function updateChatBadge() {
    const badge = document.getElementById('chat-badge');
    if (!badge) return;
    const n = chatUnread();
    badge.textContent = n;
    badge.hidden = !n;
  }

  function markChatRead() {
    if (chat.msgs.length) localStorage.setItem(readKey(), chat.msgs[chat.msgs.length - 1].id);
    updateChatBadge();
  }

  function timeOf(iso) {
    return new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  // fromPoll : messages lus sur le serveur (fait avancer lastId) ; sinon message qu'on vient d'envoyer.
  // Les doublons sont écartés par id : un message envoyé revient aussi à la lecture suivante.
  function addMessages(list, fromPoll) {
    const known = new Set(chat.msgs.map((m) => m.id));
    const fresh = list.filter((m) => !known.has(m.id));
    if (fromPoll) list.forEach((m) => { chat.lastId = Math.max(chat.lastId, m.id); });
    if (!fresh.length) return;
    chat.msgs = chat.msgs.concat(fresh).sort((a, b) => a.id - b.id);
    if (chatIsOpen()) {
      renderChat();
      markChatRead();
      return;
    }
    const incoming = fresh.filter((m) => m.sender === 'admin');
    if (fromPoll && chat.loaded && incoming.length) {
      A.vibrate([100, 60, 100]);
      A.toast(`<span class="toast-icon">${A.icon('chat')}</span><div><b>Message de l'organisation</b><small>${esc(incoming[incoming.length - 1].body.slice(0, 90))}</small></div>`);
    }
    updateChatBadge();
  }

  async function pollChat() {
    clearTimeout(chatTimer);
    if (Sync.enabled && A.state) {
      const team = A.state.team;
      if (chat.team !== team) chat = { team, msgs: [], lastId: 0, loaded: false };
      try {
        const list = await Sync.loadMessages(team, chat.lastId);
        if (A.state && A.state.team === team) {
          addMessages(list, true);
          chat.loaded = true;
        }
      } catch (e) { /* hors connexion : nouvel essai au prochain tour */ }
    }
    chatTimer = setTimeout(pollChat, chatIsOpen() ? CHAT_OPEN_MS : CHAT_MS);
  }

  function renderChat() {
    const box = chatSheet.el.querySelector('.chat-list');
    box.innerHTML = chat.msgs.map((m) => `
      <div class="msg ${m.sender === 'team' ? 'me' : ''}">
        ${m.image ? `<img class="msg-img" src="${esc(m.image)}" alt="Photo envoyée">` : ''}<p>${esc(m.body)}</p><small>${m.sender === 'admin' ? 'Organisation · ' : ''}${timeOf(m.created_at)}</small>
      </div>`).join('') || '<p class="help">Une question, un souci ? Écrivez ici, l\'organisation vous répond dans cette fenêtre.</p>';
    box.scrollTop = box.scrollHeight;
  }

  const PHOTO_MAX_SIDE = 1280;
  const PHOTO_MAX_CHARS = 600000; // la table accepte 700 000 caractères (supabase/migrations)

  // Photo réduite (côté le plus long 1280 px) et recompressée en JPEG jusqu'à tenir dans la limite
  function compressPhoto(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, PHOTO_MAX_SIDE / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * k);
        canvas.height = Math.round(img.height * k);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        let quality = 0.7;
        let out = canvas.toDataURL('image/jpeg', quality);
        while (out.length > PHOTO_MAX_CHARS && quality > 0.3) {
          quality -= 0.1;
          out = canvas.toDataURL('image/jpeg', quality);
        }
        out.length > PHOTO_MAX_CHARS ? reject(new Error('trop lourde')) : resolve(out);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('illisible')); };
      img.src = url;
    });
  }

  async function sendPhoto(form, file) {
    const err = form.querySelector('.feedback');
    err.textContent = 'Envoi de la photo…';
    try {
      const image = await compressPhoto(file);
      const step = A.state.startedAt && !A.state.finishedAt ? A.current() : null;
      const input = form.querySelector('textarea');
      const msg = await Sync.sendMessage({
        team: A.state.team, sender: 'team', body: input.value.trim().slice(0, 1000) || '📷 Photo', image,
        step: step ? [step.zoneName, step.title].filter(Boolean).join(' · ') : null,
      });
      input.value = '';
      err.textContent = '';
      addMessages([msg], false);
      if (A.photoSent) A.photoSent();
    } catch (e) {
      err.textContent = 'Photo non envoyée : vérifiez la connexion et réessayez.';
    }
  }

  async function sendChat(form) {
    const input = form.querySelector('textarea');
    const body = input.value.trim().slice(0, 1000);
    if (!body) return;
    const step = A.state.startedAt && !A.state.finishedAt ? A.current() : null;
    const button = form.querySelector('button');
    const err = form.querySelector('.feedback');
    button.disabled = true;
    try {
      const msg = await Sync.sendMessage({
        team: A.state.team, sender: 'team', body,
        step: step ? [step.zoneName, step.title].filter(Boolean).join(' · ') : null,
      });
      input.value = '';
      err.textContent = '';
      addMessages([msg], false);
    } catch (e) {
      err.textContent = 'Message non envoyé : vérifiez la connexion et réessayez.';
    }
    button.disabled = false;
  }

  // Appel d'urgence : un lien tel: vers le numéro de l'organisation (settings.emergency), un appui lance l'appel
  function emergencyHtml() {
    const e = A.S.emergency;
    if (!e || !e.phone) return '';
    return `<a class="btn emergency" href="tel:${esc(e.phone)}">${A.icon('phone')}<span>Appel d'urgence<small>${esc(e.name || '')} · ${esc(e.label || e.phone)}</small></span></a>
      <p class="emergency-note">À utiliser seulement en cas de problème grave ou de blocage important.</p>`;
  }

  function showChat() {
    chatSheet = A.sheet(`
      <h2>Organisation</h2>
      <div class="chat-list"></div>
      <form class="chat-form">
        <textarea rows="2" maxlength="1000" placeholder="Votre message…"></textarea>
        <button class="btn primary">Envoyer</button>
        <label class="btn chat-photo">📷 Envoyer une photo<input type="file" accept="image/*" hidden></label>
        <p class="feedback bad"></p>
      </form>
      ${emergencyHtml()}
      <button class="btn" data-close>Fermer</button>`);
    const form = chatSheet.el.querySelector('form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendChat(form);
    });
    form.querySelector('input[type=file]').addEventListener('change', (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (file) sendPhoto(form, file);
    });
    chatSheet.el.addEventListener('click', (e) => {
      if (e.target.classList.contains('msg-img')) A.zoom(e.target.src);
    });
    renderChat();
    markChatRead();
    pollChat();
  }

  // Ouvre le chat et le sélecteur de photo (à appeler depuis un geste du joueur : le navigateur l'exige)
  function chatPhoto() {
    showChat();
    chatSheet.el.querySelector('input[type=file]').click();
  }

  Object.assign(A, { chatButtonContent, chatButton, pollChat, showChat, chatPhoto });
})();
