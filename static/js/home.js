(function () {
  var d = document.documentElement;
  d.classList.add('js');
  var still = !('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Sections ease in as they scroll into view. Content is visible without script. */
  var rv = document.querySelectorAll('.rv');
  if (still) { rv.forEach(function (e) { e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.1 });
    rv.forEach(function (e) { io.observe(e); });
  }

  /* Photo rail: arrows and keyboard. */
  var rail = document.getElementById('rail');
  function slide(dir) { rail.scrollBy({ left: dir * Math.max(280, rail.clientWidth * 0.8), behavior: still ? 'auto' : 'smooth' }); }
  document.getElementById('railPrev').addEventListener('click', function () { slide(-1); });
  document.getElementById('railNext').addEventListener('click', function () { slide(1); });
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); slide(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1); }
  });

  /* Portrait reels, if any, play only while on screen. */
  var vids = document.querySelectorAll('#reels video');
  if (vids.length && 'IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { var p = x.target.play(); if (p && p.catch) p.catch(function () {}); } else { x.target.pause(); } });
    }, { threshold: 0.5 });
    vids.forEach(function (v) { vo.observe(v); });
  }

  /* Pages that are not live yet show a short note instead of a dead link. */
  var toast = document.getElementById('toast'), tt;
  document.querySelectorAll('a[data-soon]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      toast.classList.add('on');
      clearTimeout(tt);
      tt = setTimeout(function () { toast.classList.remove('on'); }, 2600);
    });
  });
})();
/* Meet-up videos: play on hover (or tap on touch screens), with sound where the browser allows it. */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.vtile'), function (t) {
  var v = t.querySelector('video'), b = t.querySelector('.vsnd'), txt = t.querySelector('.vt'), pref = null;
  function sync() { t.classList.toggle('snd', !v.muted); }
  var touch = window.matchMedia && matchMedia('(hover: none)').matches;
  if (touch && txt) txt.textContent = 'Tap to play';
  function play() {
    Array.prototype.forEach.call(document.querySelectorAll('.vtile.on'), function (o) { if (o !== t) { o.classList.remove('on'); o.querySelector('video').pause(); } });
    t.classList.add('on');
    v.muted = (pref === true);
    var p = v.play();
    if (p && p.then) p.then(sync).catch(function () { v.muted = true; var q = v.play(); if (q && q.catch) q.catch(function () {}); sync(); });
    else sync();
  }
  function stop() { t.classList.remove('on'); v.pause(); }
  if (!touch) {
    t.addEventListener('mouseenter', play);
    t.addEventListener('mouseleave', stop);
  } else {
    t.addEventListener('click', function (e) { if (e.target.closest('.vsnd')) return; if (v.paused) play(); else stop(); });
  }
  b.addEventListener('click', function (e) {
    e.stopPropagation();
    v.muted = !v.muted; pref = v.muted; sync();
    if (v.paused) play();
  });
  b.addEventListener('focus', function () { t.classList.add('on'); });
  });
})();
/* Campaign links: parameters on the visit are kept for 90 days and copied onto booking links. */
(function () {
  try {
    var C = 'ccg_aff', cur = '', q = location.search.replace(/^\?/, '');
    if (q) {
      cur = q;
      document.cookie = C + '=' + encodeURIComponent(q) + ';max-age=' + (90 * 86400) + ';path=/;SameSite=Lax';
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash);
    } else {
      var m = document.cookie.match(/(?:^|; )ccg_aff=([^;]*)/);
      if (m) cur = decodeURIComponent(m[1]);
    }
    if (!cur) return;
    var p = new URLSearchParams(cur), keys = Array.from(p.keys()).slice(0, 20);
    document.querySelectorAll('a[data-cta]').forEach(function (a) {
      var u = new URL(a.href);
      keys.forEach(function (k) { u.searchParams.set(k, p.get(k)); });
      a.href = u.toString();
    });
  } catch (e) {}
})();

/* Page menu: highlights the section in view and keeps its link on screen. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.subbar a[href^="#"]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) map[el.id] = a; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var a = map[e.target.id]; if (!a) return;
      links.forEach(function (l) { l.classList.remove('on'); });
      a.classList.add('on');
      var sc = a.parentNode;
      if (sc.scrollWidth > sc.clientWidth) sc.scrollLeft = a.offsetLeft - (sc.clientWidth - a.offsetWidth) / 2;
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
})();

/* Button clicks go to analytics. */
document.querySelectorAll('[data-track]').forEach(function (a) {
  a.addEventListener('click', function () { if (window.gtag) gtag('event', 'cta_click', { cta: a.getAttribute('data-track') }); });
});
/* The email address is put together here so it never appears as plain text in the page source. */
(function () {
  var a = ['jun', 'ta'].join(''), dm = ['theccgeeks', 'in'].join('.'), addr = a + '@' + dm;
  document.querySelectorAll('[data-mail]').forEach(function (el) { el.href = 'mai' + 'lto:' + addr; });
  document.querySelectorAll('[data-mail-text]').forEach(function (el) { el.textContent = addr; });
})();
