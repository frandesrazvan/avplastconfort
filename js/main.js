// Sends a conversion event to whichever analytics tool is installed (GA4 or Plausible).
// Does nothing if none is loaded.
function track(eventName, params) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params || {});
    }
    if (typeof window.plausible === 'function') {
        window.plausible(eventName, { props: params || {} });
    }
}

// Mobile menu
(function () {
    const toggle = document.getElementById('mobileMenuToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    function setOpen(open) {
        toggle.classList.toggle('active', open);
        links.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
        setOpen(!links.classList.contains('active'));
    });

    links.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setOpen(false); });
    });
})();

// Phone and email taps
document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
        track('phone_click', { number: link.getAttribute('href').replace('tel:', '') });
    });
});

document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () { track('email_click'); });
});

// Reviews carousel buttons
(function () {
    const scroller = document.querySelector('.reviews-scroll-container');
    const prev = document.querySelector('.scroll-btn.scroll-left');
    const next = document.querySelector('.scroll-btn.scroll-right');
    if (!scroller || !prev || !next) return;

    function step() {
        const card = scroller.querySelector('.review-card');
        return card ? card.offsetWidth + 24 : 400;
    }

    function update() {
        prev.disabled = scroller.scrollLeft <= 0;
        next.disabled = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 1;
    }

    prev.addEventListener('click', function () { scroller.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { scroller.scrollBy({ left: step(), behavior: 'smooth' }); });
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

// Contact form: submit without leaving the page
(function () {
    const form = document.getElementById('contactForm');
    const modal = document.getElementById('successModal');
    const closeBtn = document.getElementById('closeSuccessModal');
    if (!form || !modal) return;

    const button = form.querySelector('.submit-button');
    const buttonLabel = button.textContent;

    function closeModal() {
        modal.classList.remove('active');
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        button.disabled = true;
        button.textContent = 'Se trimite...';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });
            if (!response.ok) throw new Error('HTTP ' + response.status);

            track('generate_lead', { form: 'contact' });
            form.reset();
            modal.classList.add('active');
            closeBtn.focus();
        } catch (error) {
            alert('Mesajul nu a putut fi trimis. Încearcă din nou sau sună-ne la 0757 472 980.');
        } finally {
            button.disabled = false;
            button.textContent = buttonLabel;
        }
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });
})();
