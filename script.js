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

  /* ---------- 상품 카드 사진 여러 장 넘겨보기 ---------- */
  document.querySelectorAll('[data-shots]').forEach(function (track) {
    var shots = track.querySelectorAll('figure');
    var box = track.closest('.pcard__photo');
    if (!box) return;

    var prev = box.querySelector('[data-shots-prev]');
    var next = box.querySelector('[data-shots-next]');
    var dotsWrap = box.querySelector('.shots__dots');
    var dots = [];

    /* 사진이 한 장이면 넘기기 버튼과 점 표시를 감춥니다 */
    if (shots.length < 2) {
      if (prev) prev.style.display = 'none';
      if (next) next.style.display = 'none';
      if (dotsWrap) dotsWrap.style.display = 'none';
      return;
    }

    if (dotsWrap) {
      shots.forEach(function (_, i) {
        var d = document.createElement('span');
        d.className = 'shots__dot' + (i === 0 ? ' is-on' : '');
        dotsWrap.appendChild(d);
        dots.push(d);
      });
    }

    function current() {
      var w = track.clientWidth || 1;
      return Math.round(track.scrollLeft / w);
    }

    function sync() {
      var i = current();
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    }

    function go(dir) {
      var i = current() + dir;
      if (i < 0) i = shots.length - 1;
      if (i > shots.length - 1) i = 0;
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    }

    if (prev) prev.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      go(-1);
    });
    if (next) next.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      go(1);
    });

    var t;
    track.addEventListener('scroll', function () {
      window.clearTimeout(t);
      t = window.setTimeout(sync, 70);
    }, { passive: true });

    /* 사진을 좌우로 밀어 넘길 때 카드가 펼쳐지지 않도록 */
    var moved = false;
    var startX = 0;
    track.addEventListener('touchstart', function (e) {
      moved = false;
      startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchmove', function (e) {
      if (Math.abs(e.touches[0].clientX - startX) > 8) moved = true;
    }, { passive: true });
    track.addEventListener('click', function (e) {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }, true);
  });

  /* ---------- 포트폴리오 4컷 타일: 사진 넘겨보기 (링크 이동 없이) ---------- */
  document.querySelectorAll('[data-tile-shots]').forEach(function (track) {
    var shots = track.querySelectorAll('figure');
    var media = track.parentElement;
    if (!media) return;

    var prev = media.querySelector('[data-tile-prev]');
    var next = media.querySelector('[data-tile-next]');
    var dotsWrap = media.querySelector('.tile__dots');
    var dots = [];

    if (shots.length < 2) {
      if (prev) prev.style.display = 'none';
      if (next) next.style.display = 'none';
      if (dotsWrap) dotsWrap.style.display = 'none';
      return;
    }

    if (dotsWrap) {
      shots.forEach(function (_, i) {
        var d = document.createElement('button');
        d.type = 'button';
        d.className = 'tile__dot' + (i === 0 ? ' is-on' : '');
        d.setAttribute('aria-label', (i + 1) + '번째 사진 보기');
        dotsWrap.appendChild(d);
        dots.push(d);

        d.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          jump(i);
        });
      });
    }

    function current() {
      var w = track.clientWidth || 1;
      return Math.round(track.scrollLeft / w);
    }

    function sync() {
      var i = current();
      dots.forEach(function (d, k) {
        d.classList.toggle('is-on', k === i);
        d.setAttribute('aria-current', k === i ? 'true' : 'false');
      });
    }

    function jump(i) {
      if (i < 0) i = shots.length - 1;
      if (i > shots.length - 1) i = 0;
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      sync();
    }

    if (prev) prev.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      jump(current() - 1);
    });
    if (next) next.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      jump(current() + 1);
    });

    var t;
    track.addEventListener('scroll', function () {
      window.clearTimeout(t);
      t = window.setTimeout(sync, 70);
    }, { passive: true });

    /* 사진을 좌우로 밀어 넘길 때 타일 링크가 열리지 않도록 */
    var moved = false;
    var startX = 0;
    track.addEventListener('touchstart', function (e) {
      moved = false;
      startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchmove', function (e) {
      if (Math.abs(e.touches[0].clientX - startX) > 8) moved = true;
    }, { passive: true });
    track.addEventListener('click', function (e) {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }, true);
  });

  /* ---------- 포트폴리오 분류 필터 ---------- */
  var filterBar = document.querySelector('[data-filters]');
  var gallery = document.querySelector('[data-gallery]');

  if (filterBar && gallery) {
    var tiles = Array.prototype.slice.call(gallery.querySelectorAll('.tile[data-cat]'));
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll('[data-filter]'));

    buttons.forEach(function (btn) {
      var key = btn.getAttribute('data-filter');
      var n = key === 'all' ? tiles.length : tiles.filter(function (t) {
        return t.getAttribute('data-cat') === key;
      }).length;
      if (!n) return;
      var count = document.createElement('span');
      count.className = 'filter__count';
      count.textContent = n;
      btn.appendChild(count);
    });

    var applyFilter = function (key) {
      tiles.forEach(function (t) {
        var show = key === 'all' || t.getAttribute('data-cat') === key;
        t.classList.toggle('is-hidden', !show);
        if (show) t.classList.add('is-in');
      });
      buttons.forEach(function (b) {
        var on = b.getAttribute('data-filter') === key;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    };

    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      applyFilter(btn.getAttribute('data-filter'));
    });

    applyFilter('all');
  }

  /* ---------- 가격 카드: 한 번에 하나만 펼치기 ---------- */  document.querySelectorAll('.price-grid').forEach(function (grid) {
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
