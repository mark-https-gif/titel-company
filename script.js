// TITEL — сайт компании.
// Ссылки на сайт игры настраиваются в одном месте: при публикации на
// отдельном домене достаточно поменять gameSite. Локально (file:// или
// localhost) ссылки ведут на соседнюю папку ../EfeGameSite/.
(function () {
  'use strict';

  var CONFIG = {
    gameSite: 'https://titel-site.pages.dev/'
  };

  var local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var gameBase = local ? '../EfeGameSite/' : CONFIG.gameSite.replace(/\/?$/, '/');

  function resolveGameLinks() {
    var nodes = document.querySelectorAll('[data-game]');
    for (var i = 0; i < nodes.length; i++) {
      var path = nodes[i].getAttribute('data-game') || '';
      nodes[i].setAttribute('href', gameBase + path);
    }
  }
  resolveGameLinks();

  // Тень шапки при прокрутке.
  var header = document.getElementById('top');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Мобильное меню.
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    if (header) header.classList.remove('open');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('active', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (header) header.classList.toggle('open', open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && e.target !== burger && !burger.contains(e.target)) closeMenu();
    });
  }

  // Год в подвале.
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Мягкое появление блоков при прокрутке.
  if (!('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var items = [].slice.call(document.querySelectorAll('main section .wrap > *, footer .foot-grid > *'));
  items.forEach(function (el) { el.classList.add('rev'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  items.forEach(function (el, i) {
    el.style.transitionDelay = (Math.min(i % 4, 3) * 55) + 'ms';
    io.observe(el);
  });
})();
