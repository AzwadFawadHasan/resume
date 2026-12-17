document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.coding-card').forEach(function (card) {
    card.addEventListener('click', function (event) {
      if (event.target.closest('a, button, input')) return;
      card.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      });
    });
  });
});
