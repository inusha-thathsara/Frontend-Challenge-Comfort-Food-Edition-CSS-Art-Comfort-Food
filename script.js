document.addEventListener('DOMContentLoaded', () => {
  const yolk = document.querySelector('.yolk');
  if (!yolk) return;

  function triggerJiggle() {
    if (yolk.classList.contains('jiggle')) return;
    yolk.classList.add('jiggle');
    setTimeout(() => yolk.classList.remove('jiggle'), 700);
  }

  yolk.addEventListener('click', triggerJiggle);
  yolk.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerJiggle();
    }
  });
});
