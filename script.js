/* 소-예 사진관 — v3 interactions */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');

  /* ---------- header scroll state ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function closeNav() {
    document.body.classList.remove('nav-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* ---------- smooth scrolling ---------- */
  function scrollToEl(el) {
    var offset = window.innerWidth > 920 ? 90 : 76;
    var top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function openCard(id) {
    var el = document.getElementById(id);
    if (!el) return false;
    if (el.tagName === 'DETAILS') el.open = true;
    return true;
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      var target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      openCard(hash.slice(1));
      scrollToEl(target);
      if (history.replaceState) history.replaceState(null, '', hash);
    });
  });

  /* ---------- 처음 열 때 해시 처리 (가격 카드 자동 펼침) ---------- */
  function handleHash() {
    var hash = (location.hash || '').replace('#', '');
    if (!hash) return;
    var target = document.getElementById(hash);
    if (!target) return;
    openCard(hash);
    setTimeout(function () { scrollToEl(target); }, 60);
  }
  handleHash();

  /* ---------- 가격 카드: 한 번에 하나만 펼치기 ---------- */
  document.querySelectorAll('.price-grid').forEach(function (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('details.pcard'));
    cards.forEach(function (card) {
      card.addEventListener('toggle', function () {
        if (!card.open) return;
        cards.forEach(function (other) {
          if (other !== card) other.open = false;
        });
      });
    });
  });

  /* ---------- FAQ: 한 번에 하나만 ---------- */
  var faqs = Array.prototype.slice.call(document.querySelectorAll('.faq__item'));
  faqs.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqs.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- 등장 애니메이션 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    reveals.forEach(function (el) { io.observe(el); });

    /* 이미 화면 안에 있는 요소는 바로 표시 */
    setTimeout(function () {
      reveals.forEach(function (el) {
        if (el.classList.contains('is-in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      });
    }, 400);
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
