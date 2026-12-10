/*
 * Moteur du jeu, module validate : Contrôle du contenu et simulation de l'occupation des zones.
 * Logique pure, sans DOM. Module UMD : Node (require) ou navigateur (window.Engine).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(Object.assign({}, require('./text.js'), require('./path.js'), require('./geo.js'), require('./zip.js')));
  else {
    const E = root.Engine = root.Engine || {};
    Object.assign(E, factory(E));
  }
})(typeof self !== 'undefined' ? self : this, function (E) {
  const { STEP_TYPES, normalize, variantFor, allSteps, zonePoint } = E;

  function validate(game) {
    const errors = [];
    const warnings = [];
    const zoneIds = Object.keys(game.zones || {});
    const teamIds = Object.keys(game.teams || {});
    if (!game.id) errors.push('game.id manquant');
    if (!teamIds.length) errors.push('Aucune équipe définie');

    teamIds.forEach((t) => {
      const team = game.teams[t];
      if (!Array.isArray(team.circuit) || !team.circuit.length) return errors.push(`Équipe ${t} : circuit vide`);
      const seen = new Set();
      team.circuit.forEach((z) => {
        const key = String(z);
        if (seen.has(key)) errors.push(`Équipe ${t} : zone ${z} présente deux fois`);
        seen.add(key);
        const zone = game.zones[key];
        const v = variantFor(team, key);
        if (!zone) errors.push(`Équipe ${t} : zone ${z} inexistante`);
        else if (!zone[v] || !zone[v].length) errors.push(`Équipe ${t} : zone ${z} n'a pas de variante ${v}`);
      });
      // zone avec notFirstNorLast (ex. le Maître du jeu) : jamais en première ni en dernière position du circuit
      team.circuit.forEach((z, i) => {
        const zone = game.zones[String(z)];
        if (zone && zone.notFirstNorLast && (i === 0 || i === team.circuit.length - 1)) {
          errors.push(`Équipe ${t} : la zone ${z} ne peut pas être ${i === 0 ? 'la première' : 'la dernière'} de son circuit`);
        }
      });
      const missing = zoneIds.filter((z) => !seen.has(z));
      if (missing.length) warnings.push(`Équipe ${t} ne visite pas la/les zone(s) ${missing.join(', ')}`);
    });

    // Carte du dashboard : dès qu'une zone a une position, les autres devraient en avoir une
    const located = zoneIds.filter((z) => zonePoint(game, z));
    if (located.length) {
      zoneIds.filter((z) => !zonePoint(game, z))
        .forEach((z) => warnings.push(`Zone ${z} : lat/lng manquants, ses équipes n'apparaîtront pas sur la carte`));
      if (game.final && !zonePoint(game, 'final')) warnings.push('Final : lat/lng manquants, les équipes arrivées n\'apparaîtront pas sur la carte');
    }

    allSteps(game).forEach(({ step, where }) => {
      if (!STEP_TYPES.includes(step.type)) return errors.push(`${where} : type "${step.type}" inconnu`);
      if (!step.title) warnings.push(`${where} : pas de titre`);
      const groups = step.groups || step.gh || [];
      const hasAnswers = (step.answers && step.answers.length) || (step.h && step.h.length) || groups.length;
      if (step.oneByOne && !groups.length) errors.push(`${where} : oneByOne demande des groups (une réponse = un groupe)`);
      if (step.atLeast && !(step.atLeast >= 1 && step.atLeast <= groups.length)) errors.push(`${where} : atLeast (${step.atLeast}) doit être entre 1 et le nombre de groupes (${groups.length})`);
      Object.keys(step.after || {}).forEach((k) => {
        if ('answers' in step.after[k] && !(step.after[k].answers && step.after[k].answers.length)) errors.push(`${where} : after.${k}.answers est vide`);
      });
      if (['text', 'number', 'qcm', 'multi', 'order', 'image-choice', 'qr'].includes(step.type) && !hasAnswers) errors.push(`${where} : aucune réponse acceptée`);
      if (['qcm', 'multi', 'order', 'image-choice'].includes(step.type)) {
        if (!step.options || step.options.length < 2) errors.push(`${where} : il faut au moins 2 options`);
        else if (step.answers) {
          const labels = step.options.map((o) => normalize(typeof o === 'string' ? o : o.label));
          // multi : une réponse = les options à cocher, dans l'ordre des options ; order : toutes les options, dans l'ordre à trouver ; séparées par " + "
          step.answers.forEach((a) => {
            const parts = ['multi', 'order'].includes(step.type) ? a.split(' + ') : [a];
            parts.forEach((p) => {
              if (!labels.includes(normalize(p))) errors.push(`${where} : la réponse "${a}" ne correspond à aucune option`);
            });
            if (step.type === 'order' && parts.length !== step.options.length) errors.push(`${where} : la réponse "${a}" doit contenir toutes les options, dans l'ordre`);
            if (step.type === 'multi' && parts.length !== step.count) errors.push(`${where} : count (${step.count}) doit être le nombre d'options de la réponse "${a}"`);
          });
        }
      }
      if (step.type === 'zip') {
        // une seule solution, ou bien toutes les lettres sont des repères ordonnés (icon « lettre ») : le mot lu ne dépend pas du chemin
        const unambiguous = (zip) => {
          const sols = E.zipSolve(zip, 2);
          if (sols.length === 1) return true;
          if (!sols.length) return false;
          const n = zip.size;
          const marked = new Set((zip.marks || []).map((m) => m.at[0] * n + m.at[1]));
          return (zip.letters || []).every((row, r) => row.split('').every((ch, c) => ch === '.' || marked.has(r * n + c)));
        };
        Object.keys(step.after || {}).forEach((k) => {
          const az = step.after[k].zip;
          if (az && !unambiguous(az)) errors.push(`${where} : zip de after.${k} : il faut une solution, et un seul mot lu quel que soit le chemin`);
        });
        const z = step.zip;
        if (!z || !z.size || !Array.isArray(z.marks) || z.marks.length < 2) errors.push(`${where} : zip { size, marks (au moins 2) } manquant`);
        else {
          const inside = ([r, c]) => r >= 0 && c >= 0 && r < z.size && c < z.size;
          if (!z.marks.every((m) => inside(m.at)) || !(z.walls || []).every((w) => inside(w))) errors.push(`${where} : zip : repère ou mur hors de la grille`);
          else {
            const solutions = E.zipSolve(z, 2);
            if (!solutions.length) errors.push(`${where} : zip : la grille n'a aucune solution`);
            else if (solutions.length > 1 && !unambiguous(z)) warnings.push(`${where} : zip : plusieurs chemins possibles (les lettres peuvent différer)`);
          }
        }
      }
      if (step.type === 'tap') {
        const t = step.target || {};
        if (!step.image) errors.push(`${where} : image manquante`);
        if (typeof t.x !== 'number' || typeof t.y !== 'number' || typeof t.r !== 'number') errors.push(`${where} : target { x, y, r } manquant`);
      }
      if (step.type === 'gps') {
        if (typeof step.lat !== 'number' || typeof step.lng !== 'number') errors.push(`${where} : lat/lng manquants`);
        if (!hasAnswers) warnings.push(`${where} : pas de code de secours si le GPS est imprécis`);
      }
    });
    return { errors, warnings };
  }

  // Occupation théorique des zones : créneau n = n-ième zone de chaque circuit.
  function simulate(game) {
    const teamIds = Object.keys(game.teams);
    const slots = Math.max(...teamIds.map((t) => game.teams[t].circuit.length));
    const result = [];
    for (let s = 0; s < slots; s++) {
      const byZone = {};
      teamIds.forEach((t) => {
        const team = game.teams[t];
        const z = team.circuit[s];
        if (z == null) return;
        (byZone[z] = byZone[z] || []).push({ team: t, variant: variantFor(team, String(z)) });
      });
      result.push(byZone);
    }
    return result;
  }

  // Limites d'occupation d'une zone : `capacite` équipes en même temps (2 par défaut), et `variantesLibres`
  // si les équipes peuvent y avoir la même variante (ex. le Bar de la Marine, où attend le maître du jeu).
  function zoneLimits(game, zoneId) {
    const zone = (game.zones || {})[String(zoneId)] || {};
    return { max: zone.capacite || 2, distinct: !zone.variantesLibres };
  }

  return { validate, simulate, zoneLimits };
});
