(function () {
  'use strict';

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Project filter
  var filterButtons = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('.card[data-category]');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      cards.forEach(function (c) {
        c.hidden = !(f === 'all' || c.getAttribute('data-category') === f);
      });
    });
  });
})();
