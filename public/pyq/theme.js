(function () {
  var d = document.documentElement, k = 'geotopia-theme', saved = null;
  try { saved = localStorage.getItem(k); } catch (e) {}
  var t = (saved === 'night' || saved === 'paper') ? saved
    : (d.getAttribute('data-default-theme')
      || (matchMedia('(prefers-color-scheme: light)').matches ? 'paper' : 'night'));
  d.setAttribute('data-theme', t);
  window.GeoTheme = {
    get: function () { return d.getAttribute('data-theme'); },
    set: function (v) {
      d.setAttribute('data-theme', v);
      try { localStorage.setItem(k, v); } catch (e) {}
    },
    toggle: function () { this.set(this.get() === 'night' ? 'paper' : 'night'); }
  };
  addEventListener('storage', function (e) {
    if (e.key === k && (e.newValue === 'night' || e.newValue === 'paper')) {
      d.setAttribute('data-theme', e.newValue);
    }
  });
})();