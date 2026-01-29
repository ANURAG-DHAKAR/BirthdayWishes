/**
 * Birthday Wishes — Button & Nav Dynamic Behavior
 * Minimal JS for interactive buttons and nav active state.
 */

(function () {
  'use strict';

  // ----- Set active nav link based on current page -----
  function setActiveNav() {
    var path = window.location.pathname || '';
    var segments = path.split(/[/\\]/).filter(Boolean);
    var base = segments.pop() || 'index.html';
    if (base.indexOf('.html') === -1) base = 'index.html';
    var links = document.querySelectorAll('.nav-links a');
    links.forEach(function (link) {
      var h = (link.getAttribute('href') || '').trim();
      var isActive = h === base || (base === 'index.html' && h === 'index.html');
      link.classList.toggle('active', isActive);
    });
  }

  // ----- Celebrate button: subtle hover feedback (optional enhancement) -----
  function initCelebrateBtn() {
    var btn = document.getElementById('celebrateBtn');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      // Optional: add a quick "celebrate" feel before navigate
      btn.style.transform = 'scale(0.96)';
      setTimeout(function () {
        btn.style.transform = '';
      }, 150);
    });
  }

  // ----- Any .btn with [data-href]: use for dynamic navigation -----
  function initDynamicButtons() {
    var btns = document.querySelectorAll('.btn[data-href]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var href = btn.getAttribute('data-href');
        if (href) window.location.href = href;
      });
    });
  }

  // ----- Run on DOM ready -----
  function init() {
    setActiveNav();
    initCelebrateBtn();
    initDynamicButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
