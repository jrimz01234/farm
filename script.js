/**
 * Katipunan Family Farm — Enhanced Scripts
 * Smooth scrolling, parallax, fade-in animations, lightbox with navigation
 */

(function () {
    'use strict';

    // ============================================
    // Smooth Scrolling Navigation
    // ============================================

    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                document.getElementById('navMenu').classList.remove('active');
                document.getElementById('navToggle').classList.remove('active');
            }
        });
    });

    // ============================================
    // Sticky Navbar — Transparent to solid on scroll
    // ============================================

    const navbar = document.getElementById('navbar');
    function updateNavbar() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // ============================================
    // Section Highlight — Active nav link on scroll
    // ============================================

    const sections = document.querySelectorAll('section[id]');
    function updateActiveSection() {
        const scrollY = window.scrollY + 150;
        sections.forEach((section, i) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + section.id) link.classList.add('active');
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();

    // ============================================
    // Hero — Subtle parallax on scroll
    // ============================================

    const hero = document.querySelector('.hero');
    const heroMedia = document.querySelector('.hero-media');

    function heroParallax() {
        if (!heroMedia || !hero || window.innerWidth < 768) return;
        const scrolled = window.scrollY;
        const heroHeight = hero.offsetHeight;
        if (scrolled < heroHeight) {
            const y = scrolled * 0.2;
            heroMedia.style.transform = `translate3d(0, ${y}px, 0)`;
        } else {
            heroMedia.style.transform = '';
        }
    }

    window.addEventListener('scroll', heroParallax, { passive: true });

    // ============================================
    // Video Fallback — Hide broken fallback image
    // ============================================

    const heroFallback = document.querySelector('.hero-fallback');
    if (heroFallback) {
        heroFallback.addEventListener('error', function () {
            this.style.display = 'none';
        });
    }

    // ============================================
    // Mobile Navigation Toggle
    // ============================================

    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // ============================================
    // Fade-in Animation on Scroll
    // ============================================

    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));

    // Timeline line animation when in view
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('animated');
            });
        }, { threshold: 0.2 });
        timelineObserver.observe(timeline);
    }

    // ============================================
    // Lightbox — Gallery with Prev/Next Navigation
    // ============================================

    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryItems = document.querySelectorAll('.gallery-item');

    const gallerySources = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        return item.getAttribute('data-src') || (img ? img.src : '');
    });

    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        lightboxImage.src = gallerySources[currentIndex];
        lightbox.setAttribute('aria-hidden', 'false');
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        lightboxPrev.style.display = gallerySources.length > 1 ? 'flex' : 'none';
        lightboxNext.style.display = gallerySources.length > 1 ? 'flex' : 'none';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + gallerySources.length) % gallerySources.length;
        lightboxImage.src = gallerySources[currentIndex];
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % gallerySources.length;
        lightboxImage.src = gallerySources[currentIndex];
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function () {
            openLightbox(index);
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
    if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

})();
