/* 소-예 사진관 — v2 interactions */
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

  /* ---------- portfolio tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-tab]'));
  var panels = {
    studio: document.getElementById('panel-studio'),
    onsite: document.getElementById('panel-onsite')
  };

  function activateTab(key, scroll) {
    if (!panels[key]) key = 'studio';
    tabs.forEach(function (btn) {
      var active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
    });
    Object.keys(panels).forEach(function (k) {
      if (panels[k]) panels[k].hidden = k !== key;
    });
    if (scroll) {
      var target = document.getElementById('portfolio');
      if (target) scrollToEl(target);
    }
    if (history.replaceState) {
      history.replaceState(null, '', '#' + key);
    }
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.dataset.tab, false);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var i = tabs.indexOf(btn);
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      activateTab(next.dataset.tab, false);
    });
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

      /* 탭으로 연결되는 링크 */
      if (link.hasAttribute('data-tab-link') || hash === '#studio' || hash === '#onsite') {
        e.preventDefault();
        activateTab(hash === '#onsite' ? 'onsite' : 'studio', true);
        return;
      }

      var target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      openCard(hash.slice(1));
      scrollToEl(target);
      if (history.replaceState) history.replaceState(null, '', hash);
    });
  });

  /* ---------- 처음 열 때 해시 처리 ---------- */
  function handleHash() {
    var hash = (location.hash || '').replace('#', '');
    if (!hash) return;
    if (hash === 'studio' || hash === 'onsite') {
      activateTab(hash, false);
      return;
    }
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

    /* 탭 전환으로 새로 보이는 요소가 이미 화면 안이면 바로 표시 */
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
