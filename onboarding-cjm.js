(function () {
  'use strict';

  var cards = [];
  var current = 0;
  var screenshotMode = false;
  var bound = false;

  function init() {
    cards = Array.from(document.querySelectorAll('.screen-card'));
    if (!cards.length) return;

    var prevBtn = document.getElementById('btn-prev');
    var nextBtn = document.getElementById('btn-next');
    var shotBtn = document.getElementById('btn-screenshot-mode');
    var counter = document.getElementById('screen-counter');

    function updateView() {
      cards.forEach(function (card, i) {
        card.classList.toggle('is-visible', !screenshotMode || i === current);
      });
      if (counter) {
        counter.textContent = (current + 1) + ' / ' + cards.length;
      }
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === cards.length - 1;

      if (screenshotMode && cards[current]) {
        cards[current].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    if (!bound) {
      bound = true;

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          if (current > 0) {
            current -= 1;
            updateView();
          }
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (current < cards.length - 1) {
            current += 1;
            updateView();
          }
        });
      }

      if (shotBtn) {
        shotBtn.addEventListener('click', function () {
          screenshotMode = !screenshotMode;
          document.body.classList.toggle('screenshot-mode', screenshotMode);
          shotBtn.classList.toggle('btn--active', screenshotMode);
          shotBtn.textContent = screenshotMode ? '✓ Режим скриншота' : 'Режим скриншота';
          updateView();
        });
      }

      document.addEventListener('keydown', function (e) {
        if (!screenshotMode) return;
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          if (current < cards.length - 1) {
            current += 1;
            updateView();
          }
        }
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          if (current > 0) {
            current -= 1;
            updateView();
          }
        }
      });
    }

    if (current >= cards.length) current = 0;
    updateView();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.initStoryboard = init;
  document.addEventListener('storyboard-ready', init);
})();
