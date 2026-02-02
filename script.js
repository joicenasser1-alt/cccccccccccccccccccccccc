document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('navbar');

    menuToggle.addEventListener('click', function () {
        nav.classList.toggle('active');
    });

    // Close menu when clicking a link (mobile UX)
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });

    // WhatsApp Ordering
    const iphoneNumber = "201000000000"; // Replace with actual shop number
    const addButtons = document.querySelectorAll('.btn-add');

    addButtons.forEach(button => {
        button.addEventListener('click', function () {
            const card = this.closest('.product-card');
            const name = card.querySelector('h3').innerText;
            const price = card.querySelector('.price').innerText;

            const message = `مرحباً، أود طلب ${name} بسعر ${price}.`;
            const whatsappUrl = `https://wa.me/${iphoneNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappUrl, '_blank');
        });
    });
});
