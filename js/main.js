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
            // Image failed to load - handle silently
        };
    }
}

// Initialize on DOM content loaded
window.addEventListener('DOMContentLoaded', function() {
    // Load logo and owner photos
    loadImage('logoImg', 'images/logo/logo.png');
    loadImage('owner1Img', 'images/team/owner1.png');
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

});

// Reviews scroll functionality
(function() {
    const reviewsContainer = document.querySelector('.reviews-scroll-container');
    const scrollLeftBtn = document.querySelector('.scroll-btn.scroll-left');
    const scrollRightBtn = document.querySelector('.scroll-btn.scroll-right');

    if (reviewsContainer && scrollLeftBtn && scrollRightBtn) {
        // Calculate scroll amount based on card width + gap
        function getScrollAmount() {
            const isMobile = window.innerWidth <= 768;
            const isSmallMobile = window.innerWidth <= 480;
            
            if (isSmallMobile) {
                return 300; // 280px card + 20px gap
            } else if (isMobile) {
                return 350; // 320px card + 30px gap
            } else {
                return 470; // 450px card + 20px gap
            }
        }

        scrollLeftBtn.addEventListener('click', function() {
            reviewsContainer.scrollBy({
                left: -getScrollAmount(),
                behavior: 'smooth'
            });
        });

        scrollRightBtn.addEventListener('click', function() {
            reviewsContainer.scrollBy({
                left: getScrollAmount(),
                behavior: 'smooth'
            });
        });

        // Update button states based on scroll position
        function updateScrollButtons() {
            const scrollLeft = reviewsContainer.scrollLeft;
            const scrollWidth = reviewsContainer.scrollWidth;
            const clientWidth = reviewsContainer.clientWidth;

            // Disable left button at the start
            scrollLeftBtn.disabled = scrollLeft <= 0;

            // Disable right button at the end (with 1px tolerance)
            scrollRightBtn.disabled = scrollLeft + clientWidth >= scrollWidth - 1;
        }

        // Initial button state
        updateScrollButtons();

        // Update button state on scroll
        reviewsContainer.addEventListener('scroll', updateScrollButtons);

        // Update button state on window resize
        window.addEventListener('resize', updateScrollButtons);

        // Touch/swipe support for mobile
        let isDown = false;
        let startX;
        let scrollLeftStart;

        reviewsContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            reviewsContainer.style.cursor = 'grabbing';
            startX = e.pageX - reviewsContainer.offsetLeft;
            scrollLeftStart = reviewsContainer.scrollLeft;
        });

        reviewsContainer.addEventListener('mouseleave', () => {
            isDown = false;
            reviewsContainer.style.cursor = 'grab';
        });

        reviewsContainer.addEventListener('mouseup', () => {
            isDown = false;
            reviewsContainer.style.cursor = 'grab';
        });

        reviewsContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - reviewsContainer.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            reviewsContainer.scrollLeft = scrollLeftStart - walk;
        });
    }
})();

// Form submission handler
(function() {
    const contactForm = document.getElementById('contactForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeSuccessModal');
    const submitButton = contactForm ? contactForm.querySelector('.submit-button') : null;

    if (contactForm && successModal) {
        // Handle form submission
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            if (!submitButton) return;
            
            // Disable button and show loading state
            submitButton.disabled = true;
            submitButton.classList.add('loading');
            submitButton.textContent = 'Se trimite...';

            try {
                // Get form data
                const formData = new FormData(contactForm);
                
                // Submit to FormSubmit
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Show success modal
                    successModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    // Reset form
                    contactForm.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('A apărut o eroare la trimiterea mesajului. Te rugăm să încerci din nou sau să ne contactezi direct la telefon.');
            } finally {
                // Re-enable button
                submitButton.disabled = false;
                submitButton.classList.remove('loading');
                submitButton.textContent = 'Trimite Cererea';
            }
        });

        // Close modal handlers
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', function() {
                successModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close modal when clicking outside
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                successModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && successModal.classList.contains('active')) {
                successModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
})();