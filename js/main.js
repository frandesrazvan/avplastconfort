/**
 * AV PLAST CONFORT - Main JavaScript
 * Handles image loading, scroll effects, smooth scrolling, and form submission
 */

// Image loading utility
function loadImage(imgId, filename) {
    const img = document.getElementById(imgId);
    if (img) {
        img.src = filename;
        img.onerror = function() {
            console.log(`Could not load ${filename}`);
        };
    }
}

// Initialize on DOM content loaded
window.addEventListener('DOMContentLoaded', function() {
    // Load logo and owner photos
    loadImage('logoImg', 'images/logo/logo.png');
    loadImage('owner11Img', 'images/team/owner11.png');
    loadImage('owner2Img', 'images/team/owner2.png');

    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking on backdrop
        document.addEventListener('click', function(e) {
            if (navLinks.classList.contains('active') && 
                !navLinks.contains(e.target) && 
                !mobileMenuToggle.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form submission handler
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mulțumim! Mesajul tău a fost trimis. Te vom contacta în cel mai scurt timp posibil!');
            this.reset();
        });
    }
});

