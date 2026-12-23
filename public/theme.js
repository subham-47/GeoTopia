(function () {
  var d = document.documentElement, k = 'geotopia-theme', saved = null;
  try { saved = localStorage.getItem(k); } catch (e) {}
  var t = (saved === 'night' || saved === 'paper') ? saved
    : (d.getAttribute('data-default-theme')
      || (matchMedia('(prefers-color-scheme: light)').matches ? 'paper' : 'night'));
  var CHROME = { night: '#071A2B', paper: '#F4F1E8' };

  function sync() {
    var cur = d.getAttribute('data-theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', CHROME[cur]);
    var btns = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', cur === 'night' ? 'true' : 'false');
    }
  }

  d.setAttribute('data-theme', t);

  window.GeoTheme = {
    get: function () { return d.getAttribute('data-theme'); },
    set: function (v) {
      d.setAttribute('data-theme', v);
      try { localStorage.setItem(k, v); } catch (e) {}
      sync();
    },
    toggle: function () { this.set(this.get() === 'night' ? 'paper' : 'night'); }
  };

  addEventListener('storage', function (e) {
    if (e.key === k && (e.newValue === 'night' || e.newValue === 'paper')) {
      d.setAttribute('data-theme', e.newValue);
      sync();
    }
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (b) window.GeoTheme.toggle();
  });

  document.addEventListener('DOMContentLoaded', sync);
})();