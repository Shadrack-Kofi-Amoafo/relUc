// This script handles the 'active' class on navbar buttons and the sticky header/navbar behavior.

// Logic for the 'active' state of navbar buttons
const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        navButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
    });
});

// Logic to hide the header on scroll down and make the navbar stick to the top
let lastScrollY = window.scrollY;
const mainHeader = document.getElementById('main-header');
const secondNavbar = document.getElementById('second-navbar');

window.addEventListener('scroll', () => {
    // Check if the user is scrolling down
    if (window.scrollY > lastScrollY) {
        // scrolling down: hide the header and move the second navbar up
        mainHeader.style.transform = 'translateY(-100%)';
        secondNavbar.style.top = '0';
    } else {
        // scrolling up: show the header and move the second navbar back down
        mainHeader.style.transform = 'translateY(0)';
        secondNavbar.style.top = '56px';
    }
    // Update the last scroll position
    lastScrollY = window.scrollY;
});


