// Start the line animation once, when the section scrolls into view
(function () {
  var section = document.querySelector('.process');
  if (!section) return;

  function start() { section.classList.add('is-visible'); }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          start();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    observer.observe(section);
  } else {
    start();
  }
})();
