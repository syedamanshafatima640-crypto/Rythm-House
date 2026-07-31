document.addEventListener("DOMContentLoaded", () => {
  Promise.all([
    fetch("navbar.html").then(res => res.text()),
    fetch("footer.html").then(res => res.text())
  ]).then(([navbar, footer]) => {
    document.body.insertAdjacentHTML("afterbegin", navbar);
    document.body.insertAdjacentHTML("beforeend", footer);
    initNavbar();
  }).catch(err => console.error("Error loading navbar/footer:", err));
});
// navbar.js
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let count = cart.reduce((total, item) => total + item.qty, 0);
    document.getElementById('cart-count').textContent = count;
}

// Page load pe call karna zaruri hai
updateCartCount();

function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const sideMenu = document.getElementById('sideMenu');
  const closeBtn = document.getElementById('closeBtn');
  const header = document.querySelector('header');

  hamburger.addEventListener('click', () => sideMenu.classList.add('active'));
  closeBtn.addEventListener('click', () => sideMenu.classList.remove('active'));
  document.addEventListener('click', (e) => {
    if (!sideMenu.contains(e.target) && !hamburger.contains(e.target))
      sideMenu.classList.remove('active');
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '1rem 5%';
      header.style.backgroundColor = 'rgba(18,18,18,0.95)';
    } else {
      header.style.padding = '1.5rem 5%';
      header.style.backgroundColor = 'rgba(18,18,18,0.9)';
    }
  });
}
