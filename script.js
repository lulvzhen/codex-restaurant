const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  menuButton.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
  document.body.classList.toggle('menu-open', open);
  window.lucide?.createIcons();
}

menuButton.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

const dialog = document.querySelector('.booking-dialog');
document.querySelectorAll('.js-book').forEach(button => button.addEventListener('click', () => {
  setMenu(false);
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

document.getElementById('booking-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.hidden = true;
  dialog.querySelector('.form-success').hidden = false;
});

document.querySelectorAll('.program-filters button').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.program-filters .active').classList.remove('active');
  button.classList.add('active');
  document.querySelectorAll('.program-card').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));

window.lucide?.createIcons({ attrs: { 'stroke-width': 1.7 } });
