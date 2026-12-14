
/* TechNova website functionality */
(() => {
    'use strict';

    const root = document.documentElement;

    // Initialize theme
    function initializeTheme() {
        const savedTheme = localStorage.getItem('technova-theme');

        const prefersDark = window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches;

        root.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');

        const themeButton = document.getElementById('themeToggle');

        if (themeButton) {
            updateThemeButton(themeButton);
        }
    }

    // Update theme button icon
    function updateThemeButton(button) {
        const dark = root.dataset.theme === 'dark';

        button.textContent = dark ? '☀' : '☾';

        button.setAttribute(
            'aria-label',
            dark ? 'Switch to light mode' : 'Switch to dark mode'
        );

        button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }

    // Dark mode button
    function setupThemeToggle() {
        const themeButton = document.getElementById('themeToggle');

        if (!themeButton) return;

        updateThemeButton(themeButton);

        themeButton.addEventListener('click', () => {
            root.dataset.theme =
                root.dataset.theme === 'dark' ? 'light' : 'dark';

            localStorage.setItem('technova-theme', root.dataset.theme);

            updateThemeButton(themeButton);
        });
    }

    // Mobile navigation
    function setupMobileMenu() {
        const menuButton = document.getElementById('menuToggle');
        const mobileNav = document.getElementById('mobileNav');

        if (!menuButton || !mobileNav) return;

        menuButton.addEventListener('click', () => {
            const open = mobileNav.classList.toggle('open');

            menuButton.setAttribute('aria-expanded', String(open));
            menuButton.textContent = open ? '×' : '☰';

            menuButton.setAttribute(
                'aria-label',
                open ? 'Close navigation' : 'Open navigation'
            );
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');

                menuButton.setAttribute('aria-expanded', 'false');
                menuButton.textContent = '☰';
                menuButton.setAttribute('aria-label', 'Open navigation');
            });
        });
    }

    // Reveal animation
    function setupRevealAnimation() {
        const revealItems = document.querySelectorAll('.reveal');

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            revealItems.forEach(item => observer.observe(item));
        } else {
            revealItems.forEach(item => item.classList.add('visible'));
        }
    }

    // Contact form validation
    function setupContactForm() {
        const form = document.getElementById('contactForm');

        if (!form) return;

        form.addEventListener('submit', event => {
            event.preventDefault();

            if (!form.reportValidity()) return;

            const status = document.getElementById('formStatus');

            if (status) {
                status.textContent =
                    'Thank you! Your form is valid. Connect a backend or email service to receive messages.';
            }

            form.reset();
        });
    }

    // Bootstrap-style collapse support
    function setupCollapse() {
        document.querySelectorAll('[data-bs-toggle="collapse"]').forEach(trigger => {
            trigger.addEventListener('click', () => {
                const target = document.querySelector(
                    trigger.getAttribute('data-bs-target')
                );

                if (!target) return;

                target.classList.toggle('show');

                trigger.setAttribute(
                    'aria-expanded',
                    String(target.classList.contains('show'))
                );
            });
        });
    }

    // Footer year
    function setupFooterYear() {
        const year = document.getElementById('year');

        if (year) {
            year.textContent = new Date().getFullYear();
        }
    }

    // Initialize all features
    function initializeWebsite() {
        initializeTheme();
        setupThemeToggle();
        setupMobileMenu();
        setupRevealAnimation();
        setupContactForm();
        setupCollapse();
        setupFooterYear();
    }

    // Run after shared Navbar and Footer load
    document.addEventListener('componentsLoaded', initializeWebsite);

    // Also support pages without dynamically loaded components
    document.addEventListener('DOMContentLoaded', () => {
        if (!document.getElementById('navbar-placeholder')) {
            initializeWebsite();
        }
    });

})();
