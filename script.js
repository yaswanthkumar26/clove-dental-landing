document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initAccordion();
});

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        const isExpanded = hamburger.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

function initAccordion() {
    const triggers = document.querySelectorAll('.accordion-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const panel = trigger.nextElementSibling;
            const icon = trigger.querySelector('.icon');
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

            if (isExpanded) {
                panel.classList.remove('active');
                icon.textContent = '+';
                trigger.setAttribute('aria-expanded', 'false');
            } else {
                closeAllPanels();
                
                panel.classList.add('active');
                icon.textContent = '-';
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

function closeAllPanels() {
    const triggers = document.querySelectorAll('.accordion-trigger');
    const panels = document.querySelectorAll('.accordion-panel');

    triggers.forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        t.querySelector('.icon').textContent = '+';
    });

    panels.forEach(p => p.classList.remove('active'));
}