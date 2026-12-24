// Visor de capturas. Sin JavaScript, el enlace abre la imagen.
(function () {
  var visor = document.getElementById('visor');
  if (!visor || !visor.showModal) return;
  document.addEventListener('click', function (e) {
    var enlace = e.target.closest('a[data-titulo]');
    if (!enlace || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    var img = visor.querySelector('img');
    img.src = enlace.getAttribute('href');
    img.alt = enlace.dataset.titulo;
    document.getElementById('visor-titulo').textContent = enlace.dataset.titulo;
    visor.showModal();
  });
  visor.addEventListener('click', function (e) { if (e.target === visor) visor.close(); });
})();

// Filtro de proyectos. Sin JavaScript se muestran todos y los botones quedan ocultos.
(function () {
  var barra = document.querySelector('.filtros');
  var conteo = document.getElementById('conteo');
  var proyectos = document.querySelectorAll('.proyecto');
  barra.hidden = false;

  barra.addEventListener('click', function (e) {
    var boton = e.target.closest('button');
    if (!boton) return;
    var filtro = boton.dataset.filtro;
    var visibles = 0;

    barra.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === boton));
    });
    proyectos.forEach(function (p) {
      var ver = filtro === 'todos' || (filtro === 'movil' ? p.dataset.movil === '1' : p.dataset.cat === filtro);
      p.hidden = !ver;
      if (ver) visibles++;
    });
    conteo.textContent = visibles + (visibles === 1 ? ' proyecto' : ' proyectos');
  });
})();
