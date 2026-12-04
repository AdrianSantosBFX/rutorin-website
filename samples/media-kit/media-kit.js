// Fits each 1280 × 720 slide inside the window on screen (print uses full size).
(() => {
  const deck = document.getElementById('deck');
  if (!deck) return;
  const fit = () => {
    const bar = document.querySelector('.toolbar');
    const room = window.innerHeight - (bar ? bar.offsetHeight : 0) - 48;
    const scale = Math.min(1, (window.innerWidth - 32) / 1280, Math.max(room, 360) / 720);
    deck.style.setProperty('--fit', scale.toFixed(4));
  };
  fit();
  window.addEventListener('resize', fit, { passive: true });
})();
