/* ==========================================================================
   Brenda Reynolds Music — site behaviour
   Vanilla JS, no dependencies. Everything here is progressive enhancement:
   with JS off the page still reads, navigates and links out correctly.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------- mobile nav */

  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    var setNav = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close after choosing a destination.
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setNav(false); }
    });

    // Escape closes and returns focus to the button.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        toggle.focus();
      }
    });

    // Clicking outside closes.
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') { return; }
      if (!nav.contains(e.target) && !toggle.contains(e.target)) { setNav(false); }
    });

    // Reset state when the layout leaves the mobile breakpoint.
    var mq = window.matchMedia('(min-width: 48.0625rem)');
    var onChange = function (ev) { if (ev.matches) { setNav(false); } };
    if (mq.addEventListener) { mq.addEventListener('change', onChange); }
    else if (mq.addListener) { mq.addListener(onChange); }
  }

  /* ------------------------------------------------- current-section mark */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.primary-nav a[href^="#"]')
  );

  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    var sections = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) { byId[id] = link; sections.push(section); }
    });

    var visible = new Set();

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { visible.add(entry.target.id); }
        else { visible.delete(entry.target.id); }
      });

      // Mark the first section currently in view; clear the rest.
      var activeId = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible.has(sections[i].id)) { activeId = sections[i].id; break; }
      }

      Object.keys(byId).forEach(function (id) {
        if (id === activeId) { byId[id].setAttribute('aria-current', 'location'); }
        else { byId[id].removeAttribute('aria-current'); }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ------------------------------------------------------------ lightbox */

  var dialog = document.getElementById('lightbox');
  var dialogImg = document.getElementById('lightbox-img');
  var dialogCap = document.getElementById('lightbox-caption');
  var closeBtn = document.getElementById('lightbox-close');
  var grid = document.getElementById('gallery-grid');

  var supportsDialog = dialog && typeof dialog.showModal === 'function';

  if (supportsDialog && grid && dialogImg && dialogCap) {
    var opener = null;

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('.gallery-item');
      if (!btn) { return; }

      var thumb = btn.querySelector('img');
      opener = btn;

      dialogImg.src = btn.getAttribute('data-full') || (thumb && thumb.src) || '';
      // The caption names the image; alt would repeat it to a screen reader,
      // so the image itself is marked decorative inside the dialog.
      dialogImg.alt = '';
      dialogCap.textContent = btn.getAttribute('data-caption') ||
        (thumb && thumb.getAttribute('alt')) || '';

      dialog.showModal();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () { dialog.close(); });
    }

    // Click on the backdrop (outside the figure) closes.
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) { dialog.close(); }
    });

    dialog.addEventListener('close', function () {
      dialogImg.src = '';
      if (opener) { opener.focus(); opener = null; }
    });
  } else if (grid) {
    // No <dialog> support: turn each button into a plain link to the full image.
    Array.prototype.forEach.call(grid.querySelectorAll('.gallery-item'), function (btn) {
      var link = document.createElement('a');
      link.href = btn.getAttribute('data-full') || '#';
      link.className = btn.className;
      while (btn.firstChild) { link.appendChild(btn.firstChild); }
      btn.replaceWith(link);
    });
  }

  /* ------------------------------------------------------ player reset */
  /* Playing a track swaps the Spotify embed to a now-playing view with no way
     back to the track list. Reloading the frame restores the album view.
     The button is hidden in the markup, so with JS off nothing dead shows. */

  var player = document.getElementById('spotify-player');
  var reset = document.getElementById('player-reset');
  var status = document.getElementById('player-status');

  if (player && reset && player.getAttribute('data-src')) {
    reset.hidden = false;

    reset.addEventListener('click', function () {
      // Removing src before setting it forces a reload even though the URL is
      // unchanged; assigning an identical src is not guaranteed to reload.
      var src = player.getAttribute('data-src');
      player.removeAttribute('src');
      player.setAttribute('src', src);

      // A live region does not re-announce identical text, so clear it first
      // and let the next tick carry the message. Matters on a second press.
      if (status) {
        status.textContent = '';
        window.setTimeout(function () {
          status.textContent = 'Player reloaded. The full track list is back.';
        }, 100);
      }
    });
  }

  /* ---------------------------------------------------------- footer year */

  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
