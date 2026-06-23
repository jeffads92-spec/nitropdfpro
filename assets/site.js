document.addEventListener('DOMContentLoaded', function () {
  var navEl = document.querySelector('nav');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav-links');

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '\u2630';
  }

  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.innerHTML = open ? '\u2715' : '\u2630';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  // Cegah menu terpotong: jika link tak muat satu baris (nama brand panjang,
  // banyak menu), runtuhkan ke mode hamburger berapa pun lebar layarnya.
  function fitNav() {
    if (!navEl || !nav) return;
    var container = navEl.querySelector('.container');
    var logo = navEl.querySelector('.logo');
    if (!container) return;
    if (window.innerWidth <= 1024) {
      navEl.classList.add('nav--compact');
      return;
    }
    navEl.classList.remove('nav--compact');
    var available = container.clientWidth - (logo ? logo.offsetWidth : 0) - 56;
    if (nav.scrollWidth > available) {
      navEl.classList.add('nav--compact');
      closeMenu();
    }
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitNav, 120);
  });
  fitNav();
  window.addEventListener('load', fitNav);

  // Tandai menu yang sedang aktif berdasarkan halaman saat ini
  var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.classList.contains('nav-cta')) return;
    var href = (a.getAttribute('href') || '').toLowerCase();
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
});
