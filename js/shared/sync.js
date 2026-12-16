/*
 * Synchronisation avec Supabase (table "progress", une ligne par équipe).
 * Appels REST directs : aucune bibliothèque à charger.
 */
window.Sync = (function () {
  const cfg = (window.CONFIG && window.CONFIG.supabase) || {};
  const enabled = !!(cfg.url && cfg.key);
  const rest = enabled ? cfg.url.replace(/\/+$/, '') + '/rest/v1/' : '';
  const base = rest + 'progress';
  const msgBase = rest + 'messages';
  const liveBase = rest + 'live_screen';
  const MSG_FIELDS = 'select=id,team,sender,body,step,created_at,image';
  const MSG_FIELDS_OLD = 'select=id,team,sender,body,step,created_at'; // table messages sans colonne image (migrations pas appliquées)
  const verdictBase = rest + 'verdicts';

  function headers(extra) {
    const h = Object.assign({ apikey: cfg.key, 'Content-Type': 'application/json' }, extra);
    // Les anciennes clés "anon" sont des JWT ; les nouvelles clés "publishable" vont seulement dans apikey
    if (cfg.key && cfg.key.startsWith('eyJ')) h.Authorization = 'Bearer ' + cfg.key;
    return h;
  }

  async function request(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`Supabase ${res.status} : ${await res.text()}`);
    return res;
  }

  function saveState(state) {
    return request(base + '?on_conflict=team', {
      method: 'POST',
      headers: headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify({ team: state.team, data: { state }, updated_at: new Date().toISOString() }),
      keepalive: true,
    });
  }

  async function loadTeam(team) {
    const res = await request(`${base}?team=eq.${encodeURIComponent(team)}&select=data,updated_at`, { headers: headers() });
    const rows = await res.json();
    return rows[0] || null;
  }

  async function loadAll() {
    const res = await request(base + '?select=team,data,updated_at', { headers: headers() });
    return res.json();
  }

  // Numéro de la session en cours (table game_session) ; null si la table n'existe pas (migrations pas appliquées)
  async function loadEpoch() {
    try {
      const res = await request(rest + 'game_session?id=eq.1&select=epoch', { headers: headers() });
      const rows = await res.json();
      return rows[0] ? rows[0].epoch : null;
    } catch (e) {
      if (e.message.includes(' 404')) return null;
      throw e;
    }
  }

  // Session en cours : numéro et heure du départ. null = pas de table ; startedAt undefined = table sans colonne started_at
  // (migrations pas appliquées : pas de salle d'attente) ; startedAt null = salle d'attente, le départ n'est pas donné.
  async function loadSession() {
    try {
      const res = await request(rest + 'game_session?id=eq.1&select=epoch,started_at', { headers: headers() });
      const rows = await res.json();
      return rows[0] ? { epoch: rows[0].epoch, startedAt: rows[0].started_at } : null;
    } catch (e) {
      if (e.message.includes(' 404')) return null;
      if (e.message.includes(' 400')) {
        const epoch = await loadEpoch();
        return epoch ? { epoch, startedAt: undefined } : null;
      }
      throw e;
    }
  }

  async function patchSession(fields) {
    const res = await request(rest + 'game_session?id=eq.1', {
      method: 'PATCH',
      headers: headers({ Prefer: 'return=representation' }),
      body: JSON.stringify(fields),
    });
    const rows = await res.json();
    if (!rows.length) throw new Error('table game_session vide ou absente : base Supabase pas à jour (supabase/migrations)');
    return rows[0];
  }

  // Nouvelle session : change le numéro (les téléphones qui en avaient un autre repartent de zéro) et remet la salle d'attente
  async function newSession() {
    const epoch = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const fields = { epoch, updated_at: new Date().toISOString() };
    // du plus complet au plus ancien schéma : avec finale_at (mission finale), avec started_at (salle d'attente), sans
    const tries = [{ started_at: null, finale_at: null }, { started_at: null }, {}];
    for (let i = 0; i < tries.length; i++) {
      try {
        await patchSession(Object.assign({}, tries[i], fields));
        return epoch;
      } catch (e) {
        if (!e.message.includes(' 400') || i === tries.length - 1) throw e;
      }
    }
    return epoch;
  }

  // Donne le départ : toutes les équipes de la salle d'attente démarrent
  async function startGame() {
    try {
      return (await patchSession({ started_at: new Date().toISOString() })).started_at;
    } catch (e) {
      if (e.message.includes(' 400')) throw new Error('colonne started_at absente : base Supabase pas à jour (supabase/migrations)');
      throw e;
    }
  }

  // Heure du lancement de la mission finale : null = pas encore lancée ; undefined = colonne finale_at absente (migrations pas appliquées)
  async function loadFinale() {
    try {
      const res = await request(rest + 'game_session?id=eq.1&select=finale_at', { headers: headers() });
      const rows = await res.json();
      return rows[0] ? rows[0].finale_at : undefined;
    } catch (e) {
      if (e.message.includes(' 400') || e.message.includes(' 404')) return undefined;
      throw e;
    }
  }

  // Nombre d'équipes de la partie choisi par l'organisation : null = toutes celles du contenu ;
  // undefined = colonne teams absente (migrations pas appliquées : toutes les équipes, réglage impossible)
  async function loadTeamCount() {
    try {
      const res = await request(rest + 'game_session?id=eq.1&select=teams', { headers: headers() });
      const rows = await res.json();
      return rows[0] ? rows[0].teams : undefined;
    } catch (e) {
      if (e.message.includes(' 400') || e.message.includes(' 404')) return undefined;
      throw e;
    }
  }

  // Change le nombre d'équipes de la partie (gardé d'une partie à l'autre)
  async function setTeamCount(count) {
    try {
      return (await patchSession({ teams: count })).teams;
    } catch (e) {
      if (e.message.includes(' 400')) throw new Error('colonne teams absente : base Supabase pas à jour (supabase/migrations)');
      throw e;
    }
  }

  // « Lancer la mission finale » : débloque l'écran de la mission finale sur tous les téléphones
  async function launchFinale() {
    try {
      return (await patchSession({ finale_at: new Date().toISOString() })).finale_at;
    } catch (e) {
      if (e.message.includes(' 400')) throw new Error('colonne finale_at absente : base Supabase pas à jour (supabase/migrations)');
      throw e;
    }
  }

  // « Terminer la partie » : d'abord le nouveau numéro (les téléphones n'écrivent plus rien), puis les lignes
  async function resetAll() {
    let warning = '';
    try {
      await newSession();
    } catch (e) {
      warning = e.message;
    }
    await deleteAll();
    if (warning) throw new Error('Données effacées, mais les téléphones ne seront pas remis à zéro : ' + warning);
  }

  function deleteAll() {
    return Promise.all([
      request(base + '?team=not.is.null', { method: 'DELETE', headers: headers() }),
      request(msgBase + '?id=gt.0', { method: 'DELETE', headers: headers() }),
      // écrans en direct : la table n'existe pas toujours (migrations pas appliquées)
      request(liveBase + '?team=not.is.null', { method: 'DELETE', headers: headers() }).catch(() => null),
      request(verdictBase + '?team=not.is.null', { method: 'DELETE', headers: headers() }).catch(() => null),
    ]);
  }

  // ---------- chat (table "messages") ----------

  // Renvoie le message enregistré (avec son id), pour l'afficher sans attendre la prochaine lecture
  async function sendMessage(msg) {
    const res = await request(msgBase + '?' + MSG_FIELDS, {
      method: 'POST',
      headers: headers({ Prefer: 'return=representation' }),
      body: JSON.stringify(msg),
    });
    return (await res.json())[0];
  }

  // Même message pour plusieurs équipes (message collectif) : renvoie les messages enregistrés
  async function sendMessages(list) {
    const res = await request(msgBase + '?' + MSG_FIELDS, {
      method: 'POST',
      headers: headers({ Prefer: 'return=representation' }),
      body: JSON.stringify(list),
    });
    return res.json();
  }

  // Messages postérieurs à afterId, d'une équipe ou de toutes (team omis)
  async function loadMessages(team, afterId) {
    const filter = (team ? `team=eq.${encodeURIComponent(team)}&` : '') + `id=gt.${afterId || 0}`;
    try {
      return await (await request(`${msgBase}?${filter}&order=id.asc&${MSG_FIELDS}`, { headers: headers() })).json();
    } catch (e) {
      if (!e.message.includes(' 400')) throw e;
      return (await request(`${msgBase}?${filter}&order=id.asc&${MSG_FIELDS_OLD}`, { headers: headers() })).json();
    }
  }

  // ---------- écran en direct (table "live_screen") : voir supabase/migrations ----------

  function saveLive(team, text) {
    return request(liveBase + '?on_conflict=team', {
      method: 'POST',
      headers: headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify({ team, html: text, updated_at: new Date().toISOString() }),
      keepalive: true,
    });
  }

  // { html, updatedAt } ou null ; lève une erreur contenant « 404 » si la table n'existe pas
  async function loadLive(team) {
    const res = await request(`${liveBase}?team=eq.${encodeURIComponent(team)}&select=html,updated_at`, { headers: headers() });
    const rows = await res.json();
    return rows[0] ? { html: rows[0].html, updatedAt: Date.parse(rows[0].updated_at) } : null;
  }

  // ---------- verdicts du Maître du jeu (table "verdicts") : voir supabase/migrations ----------

  function saveVerdict(team, status, step) {
    return request(verdictBase + '?on_conflict=team', {
      method: 'POST',
      headers: headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify({ team, status, step, updated_at: new Date().toISOString() }),
    });
  }

  // Liste de { team, status, step, updatedAt } (une équipe, ou toutes) ; lève une erreur contenant « 404 » si la table n'existe pas
  async function loadVerdicts(team) {
    const filter = team ? `?team=eq.${encodeURIComponent(team)}&` : '?';
    const res = await request(`${verdictBase}${filter}select=team,status,step,updated_at`, { headers: headers() });
    return (await res.json()).map((r) => ({ team: r.team, status: r.status, step: r.step, updatedAt: r.updated_at }));
  }

  return { enabled, saveVerdict, loadVerdicts, saveLive, loadLive, saveState, loadTeam, loadAll, loadEpoch, loadSession, startGame, loadFinale, launchFinale, loadTeamCount, setTeamCount, newSession, resetAll, deleteAll, sendMessage, sendMessages, loadMessages };
})();
