(() => {
  const root    = document.getElementById('lang');
  const trigger = root.querySelector('.lang__trigger');
  const menu    = root.querySelector('.lang__menu');
  const current = document.documentElement.lang.slice(0, 2) || 'fr';

  root.querySelector('.lang__current').textContent = current.toUpperCase();

  // Stay on the same page when changing language
  const page = location.pathname.replace(/^.*\/(fr|ar|en)(\/|$)/, '/').split('/').pop();
  menu.querySelectorAll('a').forEach((a) => {
    const folder = a.dataset.lang === 'fr' ? '/' : `/${a.dataset.lang}/`;
    a.href = folder + page;
    if (a.dataset.lang === current) a.setAttribute('aria-current', 'true');
  });

  // Stay in the current language when clicking any internal link
  // (menu, logo, breadcrumb, footer, buttons). French keeps its normal links.
  if (current !== 'fr') {
    const alias = {
      '/contact': '/contact.html',
      '/a-propos': '/about.html',
      '/contentieux_administratif.html': '/Contentieux_administratif.html'
    };
    document.querySelectorAll('a[href]').forEach((a) => {
      if (a.closest('.lang__menu')) return;
      const raw = a.getAttribute('href');
      if (!raw || /^(#|mailto:|tel:|javascript:|[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) return;
      const url  = new URL(raw, `${location.origin}/${current}/`);
      let path   = url.pathname.replace(/^\/(ar|en)(\/|$)/, '/');
      path = alias[path.replace(/\/$/, '')] || path;
      a.setAttribute('href', `/${current}${path}${url.search}${url.hash}`);
    });
  }

  const setOpen = (open) => {
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', open);
  };

  trigger.addEventListener('click', () => setOpen(menu.hidden));
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) setOpen(false);
  });
  root.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !root.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setOpen(false); trigger.focus(); }
  });
})();
