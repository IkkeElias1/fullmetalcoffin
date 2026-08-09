(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* frame corners */
  document.querySelectorAll('.frame').forEach(function (frame) {
    ['tl', 'tr', 'bl', 'br'].forEach(function (pos) {
      var span = document.createElement('span');
      span.className = 'corner corner--' + pos;
      span.setAttribute('aria-hidden', 'true');
      frame.appendChild(span);
    });
  });

  /* boot sequence */
  var boot = document.getElementById('boot');
  if (boot) {
    if (reduceMotion || sessionStorage.getItem('fmc_booted')) {
      boot.parentNode.removeChild(boot);
    } else {
      runBoot(boot);
    }
  }

  function runBoot(el) {
    var lines = [
      'BOOTING FULL_METAL_COFFIN.SYS',
      'LOADING BALLAST CONTROL......[OK]',
      'CALIBRATING SONAR ARRAY.......[OK]',
      'ESTABLISHING UPLINK...........[OK]',
      'WELCOME ABOARD, OPERATOR.'
    ];
    el.hidden = false;
    document.body.classList.add('no-scroll');

    var pre = document.createElement('pre');
    pre.className = 'boot__text';
    el.appendChild(pre);

    var li = 0, ci = 0, typeTimer, doneTimer;

    function type() {
      if (li >= lines.length) {
        finish();
        return;
      }
      var line = lines[li];
      if (ci <= line.length) {
        var prior = lines.slice(0, li).join('\n');
        pre.textContent = (prior ? prior + '\n' : '') + line.slice(0, ci);
        ci++;
        typeTimer = setTimeout(type, 14);
      } else {
        li++;
        ci = 0;
        typeTimer = setTimeout(type, 140);
      }
    }
    type();

    function finish() {
      sessionStorage.setItem('fmc_booted', '1');
      doneTimer = setTimeout(leave, 550);
    }

    function leave() {
      el.classList.add('is-leaving');
      document.body.classList.remove('no-scroll');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 520);
    }

    function skip() {
      clearTimeout(typeTimer);
      clearTimeout(doneTimer);
      sessionStorage.setItem('fmc_booted', '1');
      document.body.classList.remove('no-scroll');
      if (el.parentNode) el.parentNode.removeChild(el);
    }

    el.addEventListener('click', skip);
    document.addEventListener('keydown', skip, { once: true });
  }

  /* Header scroll state */
  var header = document.querySelector('.topbar');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* mobile nav toggle */
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '[ CLOSE ]' : '[ MENU ]';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '[ MENU ]';
      });
    });
  }

  /* active section highlight */
  var sections = document.querySelectorAll('main > section[id]');
  var navLinks = document.querySelectorAll('#site-nav a[href^="#"]');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    navLinks.forEach(function (a) {
      map[a.getAttribute('href').slice(1)] = a;
    });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link || !entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('is-active'); });
        link.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* lightbox */
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
  var lightbox = document.getElementById('lightbox');
  if (items.length && lightbox) {
    var lbImg = lightbox.querySelector('.lightbox__img');
    var lbCaption = lightbox.querySelector('.lightbox__caption');
    var idx = 0;

    var openLb = function (i) {
      idx = (i + items.length) % items.length;
      var item = items[idx];
      var img = item.querySelector('img');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = item.dataset.label || '';
      lightbox.classList.add('is-open');
      document.body.classList.add('no-scroll');
      lightbox.querySelector('.lightbox__close').focus();
    };
    var closeLb = function () {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    };

    items.forEach(function (item, i) {
      item.addEventListener('click', function (e) {
        e.preventDefault();
        openLb(i);
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target.matches('[data-close]')) closeLb();
    });
    lightbox.querySelector('.lightbox__prev').addEventListener('click', function () { openLb(idx - 1); });
    lightbox.querySelector('.lightbox__next').addEventListener('click', function () { openLb(idx + 1); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openLb(idx - 1);
      if (e.key === 'ArrowRight') openLb(idx + 1);
    });
  }

  /* local time readout */
  var clock = document.getElementById('local-time');
  if (clock) {
    var tick = function () {
      clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* copy-link share button */
  var copyBtn = document.querySelector('[data-share-copy]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = copyBtn.getAttribute('data-share-copy');
      var reset = function () {
        copyBtn.textContent = '[ COPY LINK ]';
      };
      var showCopied = function () {
        copyBtn.textContent = '[ COPIED ]';
        setTimeout(reset, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(showCopied, reset);
      } else {
        var input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        try { document.execCommand('copy'); showCopied(); } catch (e) { reset(); }
        document.body.removeChild(input);
      }
    });
  }
})();
