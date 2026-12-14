// Legördülő menü a fejlécben: gombra nyílik/zárul,
// bezárul ha mellé kattintasz, Esc-et nyomsz vagy választasz
const menu = document.querySelector('.menu');
const menuBtn = menu.querySelector('.menu-btn');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', function () {
  setMenu(!menu.classList.contains('open'));
});
document.addEventListener('click', function (e) {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});
menu.querySelectorAll('.menu-panel a').forEach(function (link) {
  link.addEventListener('click', function () { setMenu(false); });
});
