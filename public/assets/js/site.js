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
      dialogImg.removeAttribute('src');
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

  /* ------------------------------------------------------- track list */
  /* Drives the Spotify embed through its iFrame API so choosing a track,
     pausing and moving on all happen here instead of in Spotify's own UI.
     Gotcha: createController REPLACES the element it is given, so the new
     iframe has to be re-labelled and re-sandboxed as it appears. */

  var list = document.getElementById('tracklist');
  var frame = document.getElementById('spotify-player');
  var status = document.getElementById('player-status');

  if (list && frame && frame.parentNode) {
    var buttons = Array.prototype.slice.call(list.querySelectorAll('.track'));
    var titles = buttons.map(function (b) {
      return (b.getAttribute('aria-label') || '').replace(/^Play /, '');
    });
    // Spotify renders one of a fixed set of card heights and reserves headroom
    // above it; asking for PANEL_BOX yields a PANEL_CARD-tall card at every
    // width we support, so the box is clipped back to the card.
    var PANEL_BOX = '280';

    var controller = null;
    var current = -1;
    var advancing = false;
    var lastState = '';

    var say = function (msg) { if (status) { status.textContent = msg; } };

    var paint = function (index, state) {
      buttons.forEach(function (b, i) {
        var on = i === index;
        b.setAttribute('aria-current', on ? 'true' : 'false');
        b.setAttribute('aria-label', (on && state === 'Playing' ? 'Pause ' : 'Play ') + titles[i]);
        b.querySelector('.track-state').textContent = on ? state : '';
      });
    };

    var select = function (index) {
      if (!controller) { return; }
      current = index;
      lastState = '';
      paint(index, 'Loading');
      say('Loading ' + titles[index]);
      controller.loadUri(buttons[index].getAttribute('data-uri'));
      controller.play();
    };

    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.track');
      if (!btn || !controller) { return; }
      var index = buttons.indexOf(btn);
      if (index === current) { controller.togglePlay(); return; }
      select(index);
    });

    // Re-label and re-sandbox the iframe the API swaps in.
    var dress = function (node) {
      if (!node || node.tagName !== 'IFRAME') { return; }
      node.id = 'spotify-player';
      node.title = 'Spotify player: Hold On To Love by Brenda Reynolds';
      node.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation');
    };
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        Array.prototype.forEach.call(r.addedNodes, dress);
      });
    }).observe(frame.parentNode, { childList: true });

    window.onSpotifyIframeApiReady = function (IFrameAPI) {
      IFrameAPI.createController(
        frame,
        { uri: buttons[0].getAttribute('data-uri'), width: '100%', height: PANEL_BOX },
        function (EmbedController) {
          controller = EmbedController;
          list.hidden = false;
          var player = document.getElementById('player');
          if (player) { player.classList.add('is-live', 'is-split'); }
          paint(-1, '');

          EmbedController.addListener('playback_update', function (e) {
            var d = (e && e.data) || {};
            if (current < 0) { return; }

            // This fires several times a second. Repainting every time rewrites
            // the live region with the same sentence, which screen readers
            // re-announce, so only act when the state has actually changed.
            var state = current + '|' + (d.isPaused ? 'p' : 'x');
            if (state !== lastState) {
              lastState = state;
              paint(current, d.isPaused ? 'Paused' : 'Playing');
              say((d.isPaused ? 'Paused ' : 'Playing ') + titles[current]);
            }

            // Run on into the next track rather than stopping dead.
            var ended = d.duration && d.position >= d.duration - 400;
            if (ended && !d.isPaused && !advancing) {
              if (current < buttons.length - 1) {
                advancing = true;
                select(current + 1);
                setTimeout(function () { advancing = false; }, 1500);
              } else {
                // Nothing left to run on to. The embed stops without reporting
                // isPaused, so without this the row would keep claiming to play.
                paint(current, 'Ended');
                say('Finished ' + titles[current] + '. End of the EP.');
                current = -1;
                lastState = '';
              }
            }
          });
        }
      );
    };

    var api = document.createElement('script');
    api.src = 'https://open.spotify.com/embed/iframe-api/v1';
    api.async = true;
    document.head.appendChild(api);
  }

  /* ---------------------------------------------------------- footer year */

  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
