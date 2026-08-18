// ABC Traders — Main JS
// Handles: theme toggle, active nav, brand hover effects, scroll animations

document.addEventListener('DOMContentLoaded', () => {

    // ── DARK / LIGHT MODE TOGGLE ──────────────────────────────────────
    const html = document.getElementById('html-root');
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const STORAGE_KEY = 'abc-theme';

    function applyTheme(theme) {
        if (theme === 'light') {
            html.setAttribute('data-theme', 'light');
            if (toggleBtn) toggleBtn.textContent = '☀️';
        } else {
            html.removeAttribute('data-theme');
            if (toggleBtn) toggleBtn.textContent = '🌙';
        }
    }

    // Apply the saved theme on load
    const savedTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
    applyTheme(savedTheme);

    // Handle toggle click
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const current = html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            const next = current === 'light' ? 'dark' : 'light';
            applyTheme(next);
            localStorage.setItem(STORAGE_KEY, next);
        });
    }

    // Respect OS preference if user has never set a preference
    if (!localStorage.getItem(STORAGE_KEY)) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }

    // ── MOBILE MENU TOGGLE ────────────────────────────────────────────
    const hamburger = document.getElementById('hamburger-btn');
    const navLinks = document.querySelector('.nav-links');
    const mobileOverlay = document.getElementById('mobile-overlay');

    if (hamburger && navLinks && mobileOverlay) {
        const toggleMenu = () => {
            hamburger.classList.toggle('open');
            navLinks.classList.toggle('open');
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        };

        hamburger.addEventListener('click', toggleMenu);
        mobileOverlay.addEventListener('click', toggleMenu);

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('open')) toggleMenu();
            });
        });
    }

    // ── Active Nav Link Highlighting ──────────────────────────────────
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        if (
            href === path ||
            (path.startsWith('/parts') && href.includes('parts')) ||
            (path.startsWith('/exports') && href.includes('exports')) ||
            (path.startsWith('/about') && href.includes('about')) ||
            (path.startsWith('/contact') && href.includes('contact')) ||
            (path === '/' && href === '/')
        ) {
            link.classList.add('active');
        }
    });

    // ── Brand Card Hover: Apply Brand Colors ──────────────────────────
    document.querySelectorAll('.brand-card').forEach(card => {
        const color = card.style.getPropertyValue('--brand-color');
        if (color && color !== '#000000') {
            const logoWrap = card.querySelector('.brand-logo-wrap');
            if (!logoWrap) return;
            card.addEventListener('mouseenter', () => {
                logoWrap.style.backgroundColor = color;
                logoWrap.style.color = '#000';
            });
            card.addEventListener('mouseleave', () => {
                logoWrap.style.backgroundColor = '';
                logoWrap.style.color = '';
            });
        }
    });

    // ── Catalog Filter: Auto-Submit Selects ───────────────────────────
    const filterForm = document.getElementById('catalog-search-form');
    if (filterForm) {
        filterForm.querySelectorAll('select').forEach(select => {
            select.addEventListener('change', () => filterForm.submit());
        });
    }

    // ── Scroll Animations (Intersection Observer) ─────────────────────
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.machinery-card, .brand-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`;
        observer.observe(el);
    });

    // ── Back to Top Button ───────────────────────────────────────────
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});
