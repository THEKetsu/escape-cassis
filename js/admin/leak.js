/* Alerte si contenu.js (réponses en clair) a été publié par erreur. */
(function () {
  const A = window.EscapeAdmin;
  if (!A) return;

  // L'alerte elle-même est dessinée par render() (views.js) d'après A.leaked
  let leak = null;
  function checkLeak() {
    if (leak === null && location.protocol.startsWith('http') && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      leak = false;
      fetch('contenu.js', { method: 'HEAD', cache: 'no-store' }).then((r) => { leak = r.ok; A.leaked = leak; A.render(); }, () => {});
    }
  }

  Object.assign(A, { checkLeak });
})();
