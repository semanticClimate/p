(function () {
  var root = document.querySelector('.event-gallery');
  if (!root) return;
  var toolbar = root.querySelector('.eg-toolbar');
  var sel = root.querySelector('.eg-year-select');
  var years = root.querySelectorAll('.eg-year');
  var carousels = root.querySelectorAll('.eg-carousel');

  carousels.forEach(function (c) {
    var track = c.querySelector('.eg-track');
    var n = track.children.length;
    var prev = c.querySelector('.eg-prev');
    var next = c.querySelector('.eg-next');
    var count = c.querySelector('.eg-count');
    if (n < 2) { c.classList.add('eg-single'); count.hidden = true; }
    function update() {
      var w = track.clientWidth || 1;
      var i = Math.round(track.scrollLeft / w);
      count.textContent = (i + 1) + ' / ' + n;
      prev.disabled = i <= 0;
      next.disabled = i >= n - 1;
    }
    prev.addEventListener('click', function () { track.scrollBy({ left: -track.clientWidth }); });
    next.addEventListener('click', function () { track.scrollBy({ left: track.clientWidth }); });
    track.addEventListener('scroll', update, { passive: true });
    c._update = update;
    update();
  });
  window.addEventListener('resize', function () {
    carousels.forEach(function (c) { c._update(); });
  });

  var list = [];
  years.forEach(function (y) { list.push(y.getAttribute('data-year')); });
  list.sort().reverse();
  list.concat(['all']).forEach(function (v) {
    var o = document.createElement('option');
    o.value = v;
    o.textContent = v === 'all' ? 'All years' : v;
    sel.appendChild(o);
  });
  function show(v) {
    years.forEach(function (y) {
      y.hidden = !(v === 'all' || y.getAttribute('data-year') === v);
      if (!y.hidden) {
        y.querySelectorAll('.eg-carousel').forEach(function (c) { c._update(); });
      }
    });
  }
  sel.value = list[0];
  show(sel.value);
  toolbar.hidden = false;
  sel.addEventListener('change', function () { show(sel.value); });

  var box = root.querySelector('.eg-lightbox');
  var big = box.querySelector('img');
  root.querySelectorAll('.eg-slide img').forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.src; big.alt = img.alt; box.showModal();
    });
  });
  box.addEventListener('click', function () { box.close(); });

  root.classList.add('eg-ready');
})();