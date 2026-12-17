document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    });
  }
});

function openItem(itemId) {
  fetch('homepage.json')
    .then((response) => response.json())
    .then((data) => {
      const item = data.find((entry) => entry.id === itemId);
      if (!item) return;
      localStorage.setItem('selectedItem', JSON.stringify(item));
      window.location.href = 'item.html';
    })
    .catch((error) => console.error(error));
}
