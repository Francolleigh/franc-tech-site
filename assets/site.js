// Franc Tech site scripts: form submission and blog filters.
(function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Forms send to Formspree (https://formspree.io). All three forms post to one Formspree form; the hidden "form" field says which one.
  document.querySelectorAll('form[data-async]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var card = form.closest('.form-card');
      var btn = form.querySelector('[type=submit]');
      if (card) card.classList.remove('failed');
      if (form.action.indexOf('YOUR_') !== -1) {
        console.warn('Form not connected yet: set a Formspree form ID in the form action.');
        if (card) card.classList.add('failed');
        return;
      }
      if (btn) btn.disabled = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad status');
          form.reset();
          if (card) card.classList.add('sent');
        })
        .catch(function () { if (card) card.classList.add('failed'); })
        .finally(function () { if (btn) btn.disabled = false; });
    });
  });

  // Blog category filters
  var buttons = document.querySelectorAll('[data-filter]');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var cat = b.getAttribute('data-filter');
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var shown = 0;
      document.querySelectorAll('#posts .post').forEach(function (p) {
        var on = cat === 'All' || p.getAttribute('data-cat') === cat;
        p.hidden = !on;
        if (on) shown++;
      });
      var empty = document.getElementById('empty');
      if (empty) empty.hidden = shown > 0;
    });
  });
})();
