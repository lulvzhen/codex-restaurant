const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const dialog = document.querySelector('.reservation-dialog');
const reservationForm = document.querySelector('#reservation-form');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
  mobileMenu.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.querySelectorAll('[data-open-reservation]').forEach((button) => {
  button.addEventListener('click', () => {
    setMenu(false);
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});

function closeDialog() {
  dialog.close();
  document.body.classList.remove('dialog-open');
}

document.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const today = new Date();
const dateInput = document.querySelector('input[type="date"]');
dateInput.min = today.toISOString().split('T')[0];

reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = new FormData(reservationForm).get('name');
  const status = reservationForm.querySelector('.form-status');
  status.textContent = `${name}，预订信息已提交，我们将尽快与您确认。`;
  reservationForm.reset();
  window.setTimeout(closeDialog, 2200);
});

document.querySelectorAll('.menu-tabs button').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tabs button').forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.dish-card').forEach((card) => {
      card.hidden = card.dataset.category !== tab.dataset.filter;
    });
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
