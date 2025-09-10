// This file contains JavaScript functionality for the sports motorcycle dealership webpage.

document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('header nav a');

    menuItems.forEach(item => {
        item.addEventListener('click', function(event) {
            event.preventDefault();
            const target = this.getAttribute('href');
            if (target) {
                window.location.href = target;
            }
        });
    });

    const motorcycleCards = document.querySelectorAll('.motorcycle-card');

    motorcycleCards.forEach(card => {
        card.addEventListener('click', function() {
            const motorcycleName = this.querySelector('.motorcycle-name').textContent;
            const motorcyclePage = motorcycleName.toLowerCase().replace(/\s+/g, '-') + '.html';
            window.location.href = `motorcycles/${motorcyclePage}`;
        });
    });
});