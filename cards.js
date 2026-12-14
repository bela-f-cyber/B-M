// Szolgáltatás kártyák: fénypont és döntés az egér helyzete alapján
// (főoldal + services.html használja)
document.querySelectorAll('.service-card').forEach(function (card) {
  card.addEventListener('mousemove', function (e) {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', y + 'px');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    card.style.setProperty('--ry', ((x / r.width) - 0.5) * 8 + 'deg');
    card.style.setProperty('--rx', (0.5 - (y / r.height)) * 8 + 'deg');
  });
  card.addEventListener('mouseleave', function () {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
});
