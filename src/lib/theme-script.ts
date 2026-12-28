/** Corre antes de pintar: usa la elección guardada o, si no hay, la preferencia del sistema. */
export const themeScript = `(function () {
  var system = matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  window.applyTheme = function () { document.documentElement.dataset.theme = saved() || (system.matches ? 'dark' : 'light'); };
  applyTheme();
  system.addEventListener('change', applyTheme);
})();`;
