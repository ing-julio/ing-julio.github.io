// Claro (inicial), Oscuro y Automático. Se carga en <head> para evitar parpadeo.
(function () {
  var CLAVE = 'jp-tema';
  var oscuro = window.matchMedia('(prefers-color-scheme: dark)');

  function preferencia() {
    try { return localStorage.getItem(CLAVE) || 'light'; } catch (e) { return 'light'; }
  }

  function aplicar(valor) {
    var real = valor === 'auto' ? (oscuro.matches ? 'dark' : 'light') : valor;
    document.documentElement.setAttribute('data-bs-theme', real);
    var selector = document.getElementById('selector-tema');
    if (selector) selector.value = valor;
  }

  aplicar(preferencia());
  oscuro.addEventListener('change', function () { aplicar(preferencia()); });
  window.addEventListener('storage', function (e) { if (e.key === CLAVE) aplicar(preferencia()); });

  document.addEventListener('DOMContentLoaded', function () {
    var selector = document.getElementById('selector-tema');
    if (!selector) return;
    selector.value = preferencia();
    selector.addEventListener('change', function () {
      try { localStorage.setItem(CLAVE, selector.value); } catch (e) { /* sin almacenamiento */ }
      aplicar(selector.value);
    });
  });
})();
