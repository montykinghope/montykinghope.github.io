(function () {
  // ---- dropdown menus ----
  var open = null;
  function close(li) {
    if (!li) return;
    li.classList.remove('open');
    var b = li.querySelector('.navbtn');
    if (b) b.setAttribute('aria-expanded', 'false');
  }
  document.querySelectorAll('.has-menu > .navbtn').forEach(function (btn) {
    var li = btn.parentNode;
    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var wasOpen = li.classList.contains('open');
      close(open);
      if (!wasOpen) {
        li.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        open = li;
      } else { open = null; }
    });
  });
  document.addEventListener('click', function () { close(open); open = null; });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { close(open); open = null; }
  });

  // ---- mobile nav ----
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var nav = document.querySelector('.mainnav');
      var on = nav.classList.toggle('show');
      burger.setAttribute('aria-expanded', on ? 'true' : 'false');
      burger.classList.toggle('x', on);
    });
  }

  // ---- filtering (chips + search) ----
  var cards = Array.prototype.slice.call(document.querySelectorAll('#grid .card, .herolead .card'));
  if (!cards.length) return;
  var chips = document.querySelectorAll('.chip');
  var q = document.getElementById('q');
  var empty = document.querySelector('.noresult');
  var cat = 'all';

  function apply() {
    var term = (q && q.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = cat === 'all' || c.dataset.cat === cat;
      var okTerm = !term || (c.dataset.title || '').indexOf(term) > -1 ||
                            (c.dataset.src || '').indexOf(term) > -1;
      var show = okCat && okTerm;
      c.hidden = !show;
      if (show) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      cat = c.dataset.f;
      apply();
    });
  });
  if (q) {
    q.addEventListener('input', apply);
    q.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { q.value = ''; apply(); } });
  }
})();
