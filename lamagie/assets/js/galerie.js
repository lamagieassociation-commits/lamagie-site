/* L'AMagie Gallery — agrandissement des œuvres et mémoire de la langue.
   Sans JavaScript, le lien d'agrandissement ouvre simplement l'image en grand. */
(function () {
  // La langue de la page devient la préférence du visiteur pour le reste du site.
  try { localStorage.setItem('l-amagie-lang', document.documentElement.lang === 'en' ? 'en' : 'fr'); } catch (e) {}
  document.querySelectorAll('a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('l-amagie-lang', a.dataset.lang); } catch (e) {} });
  });

  // Filtres de l'accueil (catégories, œuvres acquises / proposées).
  // Sans JavaScript, toutes les œuvres restent affichées et les boutons cachés.
  var filtres = document.querySelector('[data-filtres]');
  var grille = document.querySelector('[data-grille]');
  if (filtres && grille) {
    filtres.hidden = false;
    filtres.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-filtre]');
      if (!b) return;
      var f = b.dataset.filtre;
      filtres.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      grille.querySelectorAll('.carte-oeuvre').forEach(function (c) {
        c.hidden = !(f === 'tout' || c.dataset.statut === f || c.dataset.categorie === f);
      });
    });
  }

  var dialog = document.querySelector('.visionneuse');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var img = dialog.querySelector('img');
  var closeBtn = dialog.querySelector('.visionneuse-fermer');
  var opener = null;

  document.querySelectorAll('[data-zoom]').forEach(function (link) {
    link.addEventListener('click', function (ev) {
      ev.preventDefault();
      opener = link;
      img.src = link.getAttribute('href');
      dialog.showModal();
      closeBtn.focus();
    });
  });
  function close() { dialog.close(); }
  closeBtn.addEventListener('click', close);
  img.addEventListener('click', close);
  dialog.addEventListener('click', function (ev) { if (ev.target === dialog) close(); });
  dialog.addEventListener('close', function () { if (opener) opener.focus(); });
})();
