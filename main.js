/* ============================================================
   MAIN.JS – HIREHUB CORE FUNCTIONALITY (FIXED)
   ============================================================ */

'use strict';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {

    // ---------- STICKY NAVBAR ----------
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;

    function handleNavbarScroll() {
        const currentScrollY = window.scrollY;
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = currentScrollY;
    }

    let ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                handleNavbarScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    handleNavbarScroll();

    // ---------- MOBILE NAVIGATION ----------
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navbarLinks = document.getElementById('navbarLinks');

    if (hamburgerBtn && navbarLinks) {
        hamburgerBtn.addEventListener('click', function () {
            const isOpen = navbarLinks.classList.toggle('open');
            hamburgerBtn.classList.toggle('active');
            hamburgerBtn.setAttribute('aria-expanded', isOpen);
        });

        navbarLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navbarLinks.classList.remove('open');
                hamburgerBtn.classList.remove('active');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ---------- BACK TO TOP BUTTON ----------
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ---------- FAQ ACCORDION ----------
    const faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq__question');
        const answer = item.querySelector('.faq__answer');

        if (question && answer) {
            question.setAttribute('aria-expanded', 'false');

            question.addEventListener('click', function () {
                const isExpanded = question.getAttribute('aria-expanded') === 'true';

                faqItems.forEach(function (otherItem) {
                    if (otherItem !== item) {
                        const otherQuestion = otherItem.querySelector('.faq__question');
                        if (otherQuestion) {
                            otherQuestion.setAttribute('aria-expanded', 'false');
                        }
                    }
                });

                question.setAttribute('aria-expanded', !isExpanded);
            });
        }
    });

    // ---------- SCROLL REVEAL ANIMATIONS ----------
    const revealElements = document.querySelectorAll('.reveal, .reveal--left, .reveal--right, .reveal--scale, .reveal-stagger');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        revealElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // ============================================================
    // COUNTER ANIMATION — FIXED VERSION
    // ============================================================

    const counterElements = document.querySelectorAll('[data-count]');

    /**
     * Animate a counter element from 0 to target value
     */
    function animateCounter(element, target) {
        const duration = 2000; // ms
        const startTime = performance.now();
        const startValue = 0;

        // Check if this is a percentage (for satisfaction rate)
        const parentItem = element.closest('.statistics__item') || element.closest('.hero__stat');
        const labelEl = parentItem ? parentItem.querySelector('.statistics__label') : null;
        const isPercentage = labelEl && labelEl.textContent.includes('%');

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (target - startValue) * eased);

            if (isPercentage) {
                element.textContent = currentValue + '%';
            } else {
                element.textContent = currentValue.toLocaleString();
            }

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                // Final value
                if (isPercentage) {
                    element.textContent = target + '%';
                } else {
                    element.textContent = target.toLocaleString();
                }
                element.classList.add('animated');
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Check if element is in viewport
    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom > 0 &&
            rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
            rect.right > 0
        );
    }

    // Method 1: Use IntersectionObserver for counters
    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    const target = parseInt(entry.target.getAttribute('data-count'), 10);
                    if (!isNaN(target) && target > 0) {
                        animateCounter(entry.target, target);
                        entry.target.dataset.animated = 'true';
                    }
                }
            });
        }, {
            threshold: 0.3
        });

        counterElements.forEach(function (el) {
            // Check if already in viewport — if yes, animate immediately
            if (isInViewport(el) && !el.dataset.animated) {
                const target = parseInt(el.getAttribute('data-count'), 10);
                if (!isNaN(target) && target > 0) {
                    animateCounter(el, target);
                    el.dataset.animated = 'true';
                }
            } else {
                counterObserver.observe(el);
            }
        });
    } else {
        // Fallback: animate all counters immediately
        counterElements.forEach(function (el) {
            const target = parseInt(el.getAttribute('data-count'), 10);
            if (!isNaN(target) && target > 0) {
                animateCounter(el, target);
            }
        });
    }

    // ---------- ACTIVE NAVIGATION HIGHLIGHT ----------
    function setActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.navbar__links a');

        navLinks.forEach(function (link) {
            const href = link.getAttribute('href');
            if (href === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    setActiveNavLink();

    // ---------- TOAST NOTIFICATION SYSTEM ----------
    const toastContainer = document.getElementById('toastContainer');

    if (!toastContainer) {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    window.showToast = function (message, type = 'info', duration = 4000) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;

        const iconMap = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle'
        };
        const icon = iconMap[type] || iconMap.info;

        toast.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
            <button class="toast__close" aria-label="Close notification">&times;</button>
        `;

        container.appendChild(toast);

        const timeout = setTimeout(function () {
            removeToast(toast);
        }, duration);

        const closeBtn = toast.querySelector('.toast__close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                clearTimeout(timeout);
                removeToast(toast);
            });
        }
    };

    function removeToast(toast) {
        if (!toast || !toast.parentNode) return;
        toast.classList.add('removing');
        setTimeout(function () {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    // ---------- MODAL SYSTEM ----------
    window.openModal = function (modalId) {
        const overlay = document.getElementById(modalId);
        if (overlay) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function (modalId) {
        const overlay = document.getElementById(modalId);
        if (overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    document.addEventListener('click', function (e) {
        if (e.target.classList && e.target.classList.contains('modal-overlay')) {
            const overlay = e.target;
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            const activeOverlay = document.querySelector('.modal-overlay.active');
            if (activeOverlay) {
                activeOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // ---------- DARK MODE TOGGLE ----------
    const darkToggle = document.getElementById('darkModeToggle');
    if (darkToggle) {
        document.addEventListener('themeChanged', function (e) {
            const isDark = e.detail.theme === 'dark';
            const icon = darkToggle.querySelector('i');
            if (icon) {
                icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            }
        });
    }

    // ---------- INITIALIZE OTHER MODULES ----------
    if (typeof window.initSearch === 'function') {
        window.initSearch();
    }

    if (typeof window.initFilter === 'function') {
        window.initFilter();
    }

    if (typeof window.initValidation === 'function') {
        window.initValidation();
    }

    console.log('HireHub initialized successfully.');
});