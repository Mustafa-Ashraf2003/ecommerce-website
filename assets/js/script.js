'use strict';

function toggleClass(element, className, action = "add") {
  if (!element) return;
  element.classList[action](className);
}

const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

if (modal && modalCloseBtn && modalCloseOverlay) {
  const closeModal = () => toggleClass(modal, 'closed');
  modalCloseOverlay.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
}

const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

if (notificationToast && toastCloseBtn) {
  toastCloseBtn.addEventListener('click', () => toggleClass(notificationToast, 'closed'));
}

const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

mobileMenuOpenBtn.forEach((btn, i) => {
  const openMenu = () => {
    toggleClass(mobileMenu[i], 'active', 'add');
    toggleClass(overlay, 'active', 'add');
  };

  const closeMenu = () => {
    toggleClass(mobileMenu[i], 'active', 'remove');
    toggleClass(overlay, 'active', 'remove');
  };

  btn.addEventListener('click', openMenu);
  mobileMenuCloseBtn[i].addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
});

const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

accordionBtn.forEach((btn, i) => {
  btn.addEventListener('click', function () {
    const clickedBtn = this.nextElementSibling.classList.contains('active');

    accordion.forEach((acc, j) => {
      if (clickedBtn) return;
      if (acc.classList.contains('active')) {
        acc.classList.remove('active');
        accordionBtn[j].classList.remove('active');
      }
    });

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');
  });
});
