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
