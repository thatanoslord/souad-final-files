(function () {
  var el = document.querySelector('.metric-value');
  if (!el) return;
  var target = parseFloat(el.dataset.target);
  var duration = 1800;
  var started = false;

  function animate() {
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting && !started) {
        started = true;
        animate();
        obs.disconnect();
      }
    }).observe(el);
  } else {
    el.textContent = target;
  }
})();

// second
(function () {
  var el = document.querySelector('.metric-value-2');
  if (!el) return;
  var target = parseFloat(el.dataset.target);
  var duration = 2200;
  var started = false;

  function animate() {
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting && !started) {
        started = true;
        animate();
        obs.disconnect();
      }
    }).observe(el);
  } else {
    el.textContent = target;
  }
})();