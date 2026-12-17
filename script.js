const toggleButton = document.getElementsByClassName('toggle-button')[0];
const mobileLinks = document.getElementById('mobile-links');
const mobileNav = document.getElementsByClassName('mobile-nav')[0];

if (toggleButton) {
    toggleButton.addEventListener('click', (event) => {
        event.preventDefault();
        if (mobileLinks) {
            mobileLinks.classList.toggle('active');
        } else {
            // Fallback for pages that only use the first navbar-links panel
            const navbarLinks = document.getElementsByClassName('navbar-links')[0];
            if (navbarLinks) {
                navbarLinks.classList.toggle('active');
            }
        }
        if (mobileNav) {
            mobileNav.classList.toggle('active');
        }
        toggleButton.classList.toggle('open');
        document.body.classList.toggle('nav-open');
    });
}

function openItem(itemId) {
    fetch('homepage.json')
        .then((response) => response.json())
        .then((data) => {
            const item = data.find((entry) => entry.id === itemId);
            if (item) {
                localStorage.setItem('selectedItem', JSON.stringify(item));
                window.location.href = 'item.html';
            } else {
                console.log('Item not found');
            }
        })
        .catch((error) => console.log(error));
}
