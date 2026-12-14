/* Shared behaviour for the blog pages. */
(function () {
  document.documentElement.classList.add('js');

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

  /* Campaign links: parameters on the visit are kept for 90 days and copied onto booking links. */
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
    if (cur) {
      var p = new URLSearchParams(cur), keys = Array.from(p.keys()).slice(0, 20);
      document.querySelectorAll('a[data-cta]').forEach(function (a) {
        var u = new URL(a.href);
        keys.forEach(function (k) { u.searchParams.set(k, p.get(k)); });
        a.href = u.toString();
      });
    }
  } catch (e) {}

  /* Button clicks go to analytics. */
  document.querySelectorAll('[data-track]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!window.gtag) return;
      var t = a.getAttribute('data-track');
      if (a.hasAttribute('data-cta')) gtag('event', 'booking_click', { cta: t, link_url: a.href });
      else if (t.indexOf('whatsapp') === 0) gtag('event', 'whatsapp_click', { cta: t });
      else gtag('event', 'cta_click', { cta: t });
    });
  });

  /* The email address is put together here so it never appears as plain text in the page source. */
  var a = ['jun', 'ta'].join(''), dm = ['theccgeeks', 'in'].join('.'), addr = a + '@' + dm;
  document.querySelectorAll('[data-mail]').forEach(function (el) { el.href = 'mai' + 'lto:' + addr; });
  document.querySelectorAll('[data-mail-text]').forEach(function (el) { el.textContent = addr; });
})();
