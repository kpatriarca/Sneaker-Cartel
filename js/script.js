document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Simple Alert for Form Submission
    const feedbackForm = document.querySelector('button[type="submit"]');
    if (feedbackForm) {
        feedbackForm.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Thank you for your feedback!');
        });
    }

});
