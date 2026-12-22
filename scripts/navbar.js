(() => {
  const nav        = document.getElementById('nav');
  const dropdown   = document.getElementById('services');
  const trigger    = dropdown.querySelector('.nav__services-link');
  const burger     = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mBtn       = document.getElementById('mServicesBtn');
  const SCROLL_AT  = 50;
  const isMobile   = () => window.matchMedia('(max-width: 809px)').matches;

  // Scroll state
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > SCROLL_AT);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Desktop dropdown (hover + keyboard)
  const setDropdown = (open) => {
    dropdown.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', open);
  };
  dropdown.addEventListener('mouseenter', () => !isMobile() && setDropdown(true));
  dropdown.addEventListener('mouseleave', () => setDropdown(false));
  dropdown.addEventListener('focusin',    () => !isMobile() && setDropdown(true));
  dropdown.addEventListener('focusout',   (e) => {
    if (!dropdown.contains(e.relatedTarget)) setDropdown(false);
  });
  // The trigger is a plain <button>: clicking it never navigates anywhere,
  // it just makes sure the dropdown is open (useful on touch devices).
  trigger.addEventListener('click', () => {
    if (!isMobile()) setDropdown(true);
  });
  // Close when hovering other links
  document.querySelectorAll('.nav__links > a').forEach(a =>
    a.addEventListener('mouseenter', () => setDropdown(false))
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setDropdown(false); setMobile(false); }
  });

  // Mobile menu
  const setMobile = (open) => {
    burger.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    if (!open) setMServices(false);
  };
  const setMServices = (open) => mBtn.setAttribute('aria-expanded', open);

  burger.addEventListener('click', () => setMobile(!burger.classList.contains('is-open')));
  mBtn.addEventListener('click', () =>
    setMServices(mBtn.getAttribute('aria-expanded') !== 'true')
  );
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => setMobile(false))
  );

  // Reset states when resizing across the breakpoint
  window.addEventListener('resize', () => {
    if (!isMobile()) setMobile(false);
  });
})();