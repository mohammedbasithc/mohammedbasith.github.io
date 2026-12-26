(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s) { return document.querySelector(s); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* toast */
  var toast = $('#toast'), tt;
  function say(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 3800);
  }

  /* nav: sticky style, mobile menu, active link, back-to-top */
  var nav = $('#nav'), menu = $('#menu'), burger = $('#burger'), top = $('#top');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });
  var links = [].slice.call(menu.querySelectorAll('a'));
  var secs = links.map(function (a) { return $(a.getAttribute('href')); });
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('stuck', y > 20);
    top.classList.toggle('show', y > 600);
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop - 120 <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* typed rotating text */
  var words = ['Embedded Systems', 'Firmware Development', 'IoT', 'QNX', 'Real-Time Systems'];
  var el = $('#typed'), w = 0, c = 0, del = false;
  if (reduce) { el.textContent = words.join(' | '); }
  else (function tick() {
    var word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 85);
  })();

  /* scroll reveal */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  } else { items.forEach(function (i) { i.classList.add('in'); }); }

  /* placeholder links (GitHub / LinkedIn / repos) */
  document.querySelectorAll('[data-placeholder]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      say('Placeholder link for "' + a.dataset.placeholder + '". Replace the href in index.html with the real URL.');
    });
  });

  /* contact form: frontend validation only */
  var form = $('#form'), ok = $('#ok');
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'; },
    subject: function (v) { return v.trim().length >= 3 ? '' : 'Enter a subject (at least 3 characters).'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'; }
  };
  function check(f) {
    var input = form.elements[f], msg = rules[f](input.value);
    $('#e-' + f).textContent = msg;
    input.classList.toggle('invalid', !!msg);
    input.setAttribute('aria-invalid', !!msg);
    return !msg;
  }
  Object.keys(rules).forEach(function (f) {
    form.elements[f].addEventListener('blur', function () { check(f); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); ok.textContent = '';
    var good = Object.keys(rules).map(check).every(Boolean);
    if (!good) { return; }
    ok.textContent = 'Form is valid, but no message was sent: this demo has no backend. Please email basithmohammed664@gmail.com directly.';
    form.reset();
  });

  $('#year').textContent = new Date().getFullYear();
})();
