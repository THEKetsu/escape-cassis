/* Rendu du tableau de bord : équipes, classement, occupation des zones, page complète. */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;
  const { E, GAME, $root, STATUS } = A;
  const { esc } = window.Util;

  function chips(info) {
    const st = info.st;
    const circuit = info.team.circuit.map(String).concat('final');
    const doneZones = new Set();
    if (st) {
      info.path.forEach((p, i) => {
        if (i < st.stepIndex || st.finishedAt) doneZones.add(p.zoneId);
      });
      // une zone n'est terminée que si toutes ses étapes le sont
      info.path.forEach((p, i) => { if (i >= st.stepIndex && !st.finishedAt) doneZones.delete(p.zoneId); });
    }
    const currentZone = st && st.startedAt && !st.finishedAt ? info.step.zoneId : null;
    return '<div class="chips">' + circuit.map((z) => {
      const cls = z === currentZone ? 'cur' : doneZones.has(z) ? 'ok' : '';
      return `<span class="chip ${cls}">${z === 'final' ? 'F' : esc(z) + E.variantFor(info.team, z).toLowerCase()}</span>`;
    }).join('<i>›</i>') + '</div>';
  }

  function teamRow(info) {
    const [icon, label, cls] = STATUS[info.status];
    const st = info.st;
    let position = '–';
    if (st && st.startedAt) {
      position = st.finishedAt
        ? `Arrivée à ${new Date(st.finishedAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`
        : `<b>${esc(info.step.zoneName)}</b> <small>${info.step.variant ? '(' + info.step.variant + ') ' : ''}étape ${info.step.zoneStep + 1}/${info.step.zoneSteps}</small><br><small>${esc(info.step.title || '')}</small>${A.verdictHtml(info)}`;
    }
    const lastSeen = info.row ? Math.round((Date.now() - info.row.updatedAt) / 1000) : null;
    const main = `
      <tr class="team ${cls}" data-team="${esc(info.t)}">
        <td><b>${esc(info.team.name || info.t)}</b>${st && st.teamName ? `<br><small>${st.emoji ? esc(st.emoji) + ' ' : ''}${esc(st.teamName)}</small>` : ''}${st && st.version && A.VERSION !== 'dev' && st.version < A.VERSION ? `<br><small class="err" title="Version du téléphone : ${esc(st.version)}">⚠️ ancienne version</small>` : ''}</td>
        <td><span class="status ${cls}">${icon} ${label}</span></td>
        <td>${chips(info)}</td>
        <td>${position}</td>
        <td class="num">${st && st.startedAt && !st.finishedAt ? E.formatDuration(info.stepSec) : '–'}${st && st.wrongOnStep && !st.finishedAt ? `<br><small>${st.wrongOnStep} erreur(s)</small>` : ''}</td>
        <td class="num">${st ? st.hintsTotal || 0 : '–'}${st && st.skips ? ` <small>🔑${st.skips}</small>` : ''}</td>
        <td class="num">${st && st.penalty ? '+' + E.formatDuration(st.penalty) : '–'}</td>
        <td class="num"><b>${st && st.startedAt ? E.formatDuration(info.total) : '–'}</b></td>
        <td class="num"><small>${lastSeen == null ? '–' : lastSeen < 60 ? lastSeen + ' s' : Math.round(lastSeen / 60) + ' min'}</small></td>
        <td>${A.chatCell(info.t)}</td>
        <td><button class="live-team-btn" data-action="live" data-team="${esc(info.t)}" title="Voir l'écran de cette équipe en direct">👁</button></td>
      </tr>`;
    if (!A.open.has(info.t) || !st) return main;
    const log = (st.log || []).map((l) => `
      <tr><td>${new Date(l.at).toLocaleTimeString('fr-FR')}</td><td>${esc(l.zoneName)}</td><td>${esc(l.title)}</td>
      <td class="num">${E.formatDuration(l.sec)}</td><td class="num">${l.hints}</td><td class="num">${l.wrong || 0}</td><td>${l.skipped ? '🔑 passée' : ''}</td></tr>`).join('');
    return main + `
      <tr class="detail"><td colspan="11">
        ${A.book && info.step && !st.finishedAt ? `<p class="answer-line">🔑 Étape en cours : ${A.stepSolution(info.step)}</p>` : ''}
        ${log ? `<table class="log"><tr><th>Heure</th><th>Zone</th><th>Étape</th><th>Durée</th><th>Indices</th><th>Erreurs</th><th></th></tr>${log}</table>` : '<p>Aucune étape validée.</p>'}
      </td></tr>`;
  }

  function ranking(infos) {
    const started = infos.filter((i) => i.st && i.st.startedAt);
    if (!started.length) return '<p class="muted">Aucune équipe partie.</p>';
    const done = started.filter((i) => i.status === 'done').sort((a, b) => a.total - b.total);
    const running = started.filter((i) => i.status !== 'done')
      .sort((a, b) => b.st.stepIndex / b.path.length - a.st.stepIndex / a.path.length || a.total - b.total);
    return '<ol class="ranking">' + done.concat(running).map((i) => `
      <li class="${i.status === 'done' ? 'done' : ''}">
        <span>${esc(i.st.teamName || i.team.name)}</span>
        <b>${E.formatDuration(i.total)}</b>
        <small>${i.status === 'done' ? `dont +${E.formatDuration(i.st.penalty)} de pénalités` : `en cours · ${i.st.stepIndex}/${i.path.length} étapes`}</small>
      </li>`).join('') + '</ol>';
  }

  function occupancy(infos) {
    const zones = Object.keys(GAME.zones).map((z) => ({ id: z, name: GAME.zones[z].name }))
      .concat({ id: 'final', name: (GAME.final && GAME.final.name) || 'Final' });
    return '<div class="zones">' + zones.map((z) => {
      const here = infos.filter((i) => i.st && i.st.startedAt && !i.st.finishedAt && i.step.zoneId === z.id);
      return `<div class="zone ${here.length > E.zoneLimits(GAME, z.id).max ? 'crowded' : ''}"><b>${z.id === 'final' ? '🏁' : esc(z.id)} · ${esc(z.name)}</b>
        <div>${here.map((i) => `<span class="tag">${esc(i.t)}${i.step.variant ? ' ' + i.step.variant : ''}</span>`).join('') || '<small>—</small>'}</div></div>`;
    }).join('') + '</div>';
  }

  // État du départ, à côté du titre : salle d'attente ou partie lancée (rien si le serveur n'a pas de salle d'attente)
  function gameStatus() {
    const s = A.session;
    if (s === undefined) return '';
    if (!s || s.startedAt === undefined) return ' · 🔴 départ impossible : base Supabase pas à jour (supabase/migrations)';
    const hour = (iso) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    if (A.finale) return ` · 🎬 mission finale lancée à ${hour(A.finale)}`;
    if (s.startedAt) return ` · 🟢 partie lancée à ${hour(s.startedAt)}`;
    const ids = A.activeIds();
    const ready = ids.filter((t) => A.rows[t] && A.rows[t].state && A.rows[t].state.joined).length;
    return ` · 🟡 salle d'attente : ${ready}/${ids.length} équipes prêtes`;
  }
  A.gameStatus = gameStatus;

  // Met à jour le DOM existant au lieu de le recréer : pas de scintillement ni de saut de défilement au rafraîchissement,
  // les animations en cours (point « en direct », pastille de chat) ne repartent pas de zéro.
  function syncAttributes(from, to) {
    [...from.attributes].forEach((a) => { if (!to.hasAttribute(a.name)) from.removeAttribute(a.name); });
    [...to.attributes].forEach((a) => { if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value); });
  }

  function morphChildren(from, to) {
    const olds = [...from.childNodes];
    const news = [...to.childNodes];
    news.forEach((nw, i) => {
      const old = olds[i];
      if (nw.nodeType === 1 && nw.id === 'map-tiles') { // fonds de carte : créés une fois par niveau de zoom (map.js)
        const tiles = A.tiles();
        if (old !== tiles) old ? old.replaceWith(tiles) : from.appendChild(tiles);
        return;
      }
      if (!old) return from.appendChild(nw);
      const sameKind = old.nodeType === nw.nodeType && old.nodeName === nw.nodeName && !(old.classList && old.classList.contains('map-tiles'));
      if (!sameKind) return old.replaceWith(nw);
      if (nw.nodeType !== 1) {
        if (old.nodeValue !== nw.nodeValue) old.nodeValue = nw.nodeValue;
        return;
      }
      syncAttributes(old, nw);
      morphChildren(old, nw);
    });
    for (let i = olds.length - 1; i >= news.length; i--) olds[i].remove();
  }

  function render() {
    const infos = A.activeIds().map(A.teamInfo);
    const count = (s) => infos.filter((i) => i.status === s).length;
    const html = `
      <header class="bar glass">
        <div class="title">
          <h1>${esc(GAME.title)}</h1>
          <small>${A.fetchError ? `<span class="err">⚠️ ${esc(A.fetchError)}</span>` : `<span class="live-dot"></span>En direct · mis à jour à ${A.lastFetch ? new Date(A.lastFetch).toLocaleTimeString('fr-FR') : '…'}`} · version ${esc(A.VERSION)}${A.gameStatus()}</small>
        </div>
        <div class="meta">
          ${A.unreadTotal() ? `<button data-action="chat-next" class="unread">💬 ${A.unreadTotal()} message${A.unreadTotal() > 1 ? 's' : ''}</button>` : ''}
          ${A.session && A.session.startedAt === null ? '<button data-action="start-game" class="go">▶️ Démarrer la partie</button>' : ''}
          ${A.session && A.session.startedAt && !A.finale ? `<button data-action="launch-finale" class="go">🎬 Lancer la mission finale (${infos.filter((i) => i.status === 'done').length}/${infos.length} arrivées)</button>` : ''}
          <button data-action="broadcast" title="Écrire à toutes les équipes">📣 Message à tous</button>
          <button data-action="export" title="Télécharger le bilan de la partie (CSV)">📊 Export</button>
          <button data-action="book" class="dark">🔑 Réponses</button>
          <button data-action="qr" class="primary">📱 QR codes équipes</button>
          <button data-action="refresh" class="icon" title="Actualiser">↻</button>
          <button data-action="wipe" class="danger">🏁 Terminer la partie</button>
        </div>
      </header>
      <div id="warn">${A.leaked ? '<p class="leak">🚨 contenu.js est en ligne : les réponses sont lisibles par tous. Supprimez-le du dépôt GitHub !</p>' : ''}</div>
      ${A.checksHtml(infos)}
      <section class="kpis">
        <div><span class="kpi-icon blue">🏃</span><b>${count('playing') + count('stuck') + count('offline')}</b><small>en jeu</small></div>
        <div class="${count('stuck') ? 'alert' : ''}"><span class="kpi-icon red">🆘</span><b>${count('stuck')}</b><small>bloquée(s) ?</small></div>
        <div class="${count('offline') ? 'warnk' : ''}"><span class="kpi-icon orange">📵</span><b>${count('offline')}</b><small>sans signal</small></div>
        <div><span class="kpi-icon green">🏁</span><b>${count('done')}<i>/${infos.filter((i) => i.st && i.st.startedAt).length}</i></b><small>arrivées</small></div>
      </section>
      <section><h2>Classement</h2>${ranking(infos)}</section>
      <section>
        <h2>Équipes <small>cliquez une ligne pour le détail</small></h2>
        <div class="table-wrap"><table class="teams">
          <tr><th>Équipe</th><th>Statut</th><th>Circuit</th><th>Position</th><th>Sur l'étape</th><th>Indices</th><th>Pénalités</th><th>Total</th><th>Signal</th><th>Chat</th><th>Écran</th></tr>
          ${infos.map(teamRow).join('')}
        </table></div>
      </section>
      <section><h2>Zones en ce moment</h2>${occupancy(infos)}</section>
      <section>
        <h2>Parcours <small>zone + variante de chaque équipe à chaque étape</small></h2>
        ${A.parcoursHtml(infos)}
      </section>
      <section><h2>Carte</h2>${A.map(infos)}</section>
      <footer>
        <span>Code organisation pour débloquer une équipe : ${A.book && A.book.masterCode ? `<b>${esc(A.book.masterCode)}</b>` : 'voir 🔑 Réponses'}</span>
      </footer>`;
    const next = document.createElement('template');
    next.innerHTML = html;
    morphChildren($root, next.content);
    document.title = (A.unreadTotal() ? `(${A.unreadTotal()}) ` : '') + A.baseTitle;
    A.checkLeak();
  }

  Object.assign(A, { render });
})();
