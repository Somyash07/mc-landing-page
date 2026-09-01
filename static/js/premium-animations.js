/* ============================================================
   MyClass AI — Premium Animations & Interactions
   ============================================================ */

(function() {
    'use strict';

    // ==========================================
    // Initialize AOS (Animate On Scroll)
    // ==========================================
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
            delay: 0
        });
    }

    // ==========================================
    // Navbar Scroll Effect
    // ==========================================
    const navbar = document.querySelector('.premium-nav');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            mobileToggle.classList.toggle('active');
        });

        // Close menu when clicking links
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // Counter Animation
    // ==========================================
    function animateCounter(element, target, suffix = '') {
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease out cubic)
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * eased);

            if (suffix === '%') {
                element.textContent = current.toFixed(1) + suffix;
            } else if (suffix === 's') {
                element.textContent = current + suffix;
            } else {
                element.textContent = current.toLocaleString() + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (suffix === '%') {
                    element.textContent = target.toFixed(1) + suffix;
                } else {
                    element.textContent = target.toLocaleString() + suffix;
                }
            }
        }

        requestAnimationFrame(update);
    }

    // Observe stat numbers and trigger counter animation
    const statNumbers = document.querySelectorAll('[data-count]');

    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const target = parseFloat(element.dataset.count);
                    const parent = element.closest('.stat-number');

                    if (parent && parent.textContent.includes('%')) {
                        animateCounter(element, target, '%');
                    } else if (parent && parent.textContent.includes('s')) {
                        animateCounter(element, target, 's');
                    } else {
                        animateCounter(element, target, '');
                    }

                    statsObserver.unobserve(element);
                }
            });
        }, {
            threshold: 0.5
        });

        statNumbers.forEach(stat => statsObserver.observe(stat));
    }

    // ==========================================
    // Dashboard Circle Progress Animation
    // ==========================================
    const circleProgress = document.querySelector('.circle-progress');

    if (circleProgress) {
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Trigger CSS transition by ensuring the CSS variable is set
                    setTimeout(() => {
                        circleProgress.style.strokeDashoffset =
                            `calc(283 - (283 * ${circleProgress.style.getPropertyValue('--progress') || 87}) / 100)`;
                    }, 100);
                    progressObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });

        progressObserver.observe(circleProgress);
    }

    // ==========================================
    // Floating Cards Animation Enhancement
    // ==========================================
    const floatingCards = document.querySelectorAll('.floating-card');

    floatingCards.forEach(card => {
        // Add slight parallax effect on mouse move
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ==========================================
    // Feature Cards Hover Effects
    // ==========================================
    const featureCards = document.querySelectorAll('.feature-card-premium');

    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Animate internal visuals on hover
            const visual = this.querySelector('.feature-visual');
            if (visual) {
                visual.style.transform = 'scale(1.05)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const visual = this.querySelector('.feature-visual');
            if (visual) {
                visual.style.transform = 'scale(1)';
            }
        });
    });

    // ==========================================
    // Timeline Progress Animation
    // ==========================================
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (timelineItems.length > 0) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, {
            threshold: 0.2
        });

        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transition = 'all 0.6s ease-out';

            if (item.dataset.aos === 'fade-right') {
                item.style.transform = 'translateX(-40px)';
            } else if (item.dataset.aos === 'fade-left') {
                item.style.transform = 'translateX(40px)';
            }

            timelineObserver.observe(item);
        });
    }

    // ==========================================
    // Dashboard Sidebar Interaction
    // ==========================================
    const sidebarItems = document.querySelectorAll('.sidebar-item');

    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            sidebarItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ==========================================
    // Chart Bars Hover Effect
    // ==========================================
    const chartBars = document.querySelectorAll('.bar');

    chartBars.forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            this.style.opacity = '1';
        });

        bar.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.opacity = '0.3';
            }
        });
    });

    // ==========================================
    // Flow Steps Stagger Animation
    // ==========================================
    const flowSteps = document.querySelectorAll('.flow-step');

    if (flowSteps.length > 0) {
        const flowObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, {
            threshold: 0.3
        });

        flowSteps.forEach(step => {
            step.style.opacity = '0';
            step.style.transform = 'translateY(20px)';
            step.style.transition = 'all 0.5s ease-out';
            flowObserver.observe(step);
        });
    }

    // ==========================================
    // Tech Cards Stagger Animation
    // ==========================================
    const techCards = document.querySelectorAll('.tech-card');

    if (techCards.length > 0) {
        const techObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    techObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        techCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease-out';
            techObserver.observe(card);
        });
    }

    // ==========================================
    // Add SVG Gradient for Circle Progress
    // ==========================================
    const svg = document.querySelector('.attendance-circle svg');
    if (svg && !svg.querySelector('defs')) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'gradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');

        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('style', 'stop-color:#5B5BD6;stop-opacity:1');

        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('style', 'stop-color:#8B5CF6;stop-opacity:1');

        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);
    }

    // ==========================================
    // Parallax Effect for Hero Elements
    // ==========================================
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const orbs = document.querySelectorAll('.gradient-orb');

        orbs.forEach((orb, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = scrolled * speed;
            orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });

        ticking = false;
    }

    function requestParallax() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    if (window.innerWidth > 768) {
        window.addEventListener('scroll', requestParallax, { passive: true });
    }

    // ==========================================
    // Scan Animation for Feature Cards
    // ==========================================
    const scanFrames = document.querySelectorAll('.scan-frame');

    scanFrames.forEach(frame => {
        setInterval(() => {
            frame.style.opacity = '0.3';
            setTimeout(() => {
                frame.style.opacity = '1';
            }, 500);
        }, 2000);
    });

    // ==========================================
    // Performance: Pause animations when tab not visible
    // ==========================================
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause expensive animations
            document.body.style.animationPlayState = 'paused';
        } else {
            document.body.style.animationPlayState = 'running';
        }
    });

    // ==========================================
    // Browser Mockup Interaction
    // ==========================================
    const browserMockup = document.querySelector('.browser-mockup');

    if (browserMockup) {
        const mockupObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                    mockupObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        browserMockup.style.transform = 'translateY(40px)';
        browserMockup.style.opacity = '0';
        browserMockup.style.transition = 'all 0.8s ease-out';

        mockupObserver.observe(browserMockup);
    }

    // ==========================================
    // CTA Section Animation
    // ==========================================
    const ctaContent = document.querySelector('.cta-content');

    if (ctaContent) {
        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transform = 'scale(1)';
                    entry.target.style.opacity = '1';
                    ctaObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });

        ctaContent.style.transform = 'scale(0.95)';
        ctaContent.style.opacity = '0';
        ctaContent.style.transition = 'all 0.6s ease-out';

        ctaObserver.observe(ctaContent);
    }

    // ==========================================
    // Add gradient animation to buttons
    // ==========================================
    const gradientButtons = document.querySelectorAll('.btn-primary, .nav-cta');

    gradientButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.backgroundSize = '200% 200%';
            this.style.backgroundPosition = 'right center';
        });

        button.addEventListener('mouseleave', function() {
            this.style.backgroundPosition = 'left center';
        });
    });

    // ==========================================
    // Console message
    // ==========================================
    console.log('%cMyClass AI', 'font-size: 24px; font-weight: bold; color: #5B5BD6;');
    console.log('%cNext-Generation Attendance System', 'font-size: 14px; color: #8B5CF6;');
    console.log('Built with ❤️ for educators worldwide.');

})();
