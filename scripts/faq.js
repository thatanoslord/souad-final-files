(function () {
  var root = document.getElementById('faq');
  if (!root) return;
  var items = root.querySelectorAll('.lw-faq__item');
  items.forEach(function (item) {
    var btn = item.querySelector('.lw-faq__q');
    btn.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      items.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.lw-faq__q').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
