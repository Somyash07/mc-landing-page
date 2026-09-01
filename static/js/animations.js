(function() {
    'use strict';

    // ==========================================
    // Main Animation Engine
    // ==========================================

    class AnimationEngine {
        constructor() {
            this.scrollY = 0;
            this.mouseX = 0;
            this.mouseY = 0;
            this.ticking = false;
            this.cursorX = 0;
            this.cursorY = 0;
            this.init();
        }

        init() {
            this.setupCustomCursor();
            this.setupParticles();
            this.setupParallax();
            this.setupMagneticEffects();
            this.setupNavbar();
            this.setupMobileNav();
            this.setupScrollAnimations();
            this.setupFaceDetection();
            this.setupCounters();

            // Event listeners
            window.addEventListener('scroll', () => this.onScroll(), { passive: true });
            window.addEventListener('mousemove', (e) => this.onMouseMove(e), { passive: true });
            window.addEventListener('resize', () => this.onResize(), { passive: true });

            this.onScroll();
        }

        onScroll() {
            this.scrollY = window.scrollY;

            if (!this.ticking) {
                window.requestAnimationFrame(() => {
                    this.updateNavbar();
                    this.updateParallax();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        }

        onMouseMove(e) {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        }

        onResize() {
            if (this.particlesCanvas) {
                this.resizeCanvas();
                this.initParticles();
            }
        }

        // ==========================================
        // Custom Cursor with Trail
        // ==========================================

        setupCustomCursor() {
            const cursor = document.getElementById('cursor');
            if (!cursor) return;

            const cursorDot = cursor.querySelector('.cursor-dot');
            const cursorOutline = cursor.querySelector('.cursor-outline');

            let mouseX = 0, mouseY = 0;
            let dotX = 0, dotY = 0;
            let outlineX = 0, outlineY = 0;

            // Track mouse position
            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            }, { passive: true });

            // Animate cursor with easing
            const animateCursor = () => {
                // Dot follows immediately
                dotX += (mouseX - dotX) * 0.9;
                dotY += (mouseY - dotY) * 0.9;

                // Outline follows with delay
                outlineX += (mouseX - outlineX) * 0.15;
                outlineY += (mouseY - outlineY) * 0.15;

                cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
                cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0)`;

                requestAnimationFrame(animateCursor);
            };

            animateCursor();

            // Hover effects
            const interactiveElements = document.querySelectorAll('a, button, .magnetic, .magnetic-card');

            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('cursor-hover');
                });

                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('cursor-hover');
                });
            });

            // Hide cursor on mobile
            if ('ontouchstart' in window) {
                cursor.style.display = 'none';
            }
        }

        // ==========================================
        // Particle Background (Canvas)
        // ==========================================

        setupParticles() {
            this.particlesCanvas = document.getElementById('particles-canvas');
            if (!this.particlesCanvas) return;

            this.ctx = this.particlesCanvas.getContext('2d');
            this.particles = [];
            this.particleCount = window.innerWidth < 768 ? 30 : 60;

            this.resizeCanvas();
            this.initParticles();
            this.animateParticles();
        }

        resizeCanvas() {
            this.particlesCanvas.width = window.innerWidth;
            this.particlesCanvas.height = window.innerHeight;
        }

        initParticles() {
            this.particles = [];
            for (let i = 0; i < this.particleCount; i++) {
                this.particles.push({
                    x: Math.random() * this.particlesCanvas.width,
                    y: Math.random() * this.particlesCanvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 2 + 1,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
        }

        animateParticles() {
            if (!this.ctx) return;

            this.ctx.clearRect(0, 0, this.particlesCanvas.width, this.particlesCanvas.height);

            // Update and draw particles
            this.particles.forEach((particle, index) => {
                // Move particle
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Wrap around edges
                if (particle.x < 0) particle.x = this.particlesCanvas.width;
                if (particle.x > this.particlesCanvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = this.particlesCanvas.height;
                if (particle.y > this.particlesCanvas.height) particle.y = 0;

                // Draw particle
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(91, 91, 214, ${particle.opacity})`;
                this.ctx.fill();

                // Draw connections
                for (let j = index + 1; j < this.particles.length; j++) {
                    const p2 = this.particles[j];
                    const dx = particle.x - p2.x;
                    const dy = particle.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        this.ctx.beginPath();
                        this.ctx.strokeStyle = `rgba(91, 91, 214, ${0.15 * (1 - distance / 120)})`;
                        this.ctx.lineWidth = 1;
                        this.ctx.moveTo(particle.x, particle.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(() => this.animateParticles());
        }

        // ==========================================
        // Parallax Scrolling
        // ==========================================

        setupParallax() {
            this.parallaxElements = document.querySelectorAll('[data-speed]');
        }

        updateParallax() {
            const scrolled = this.scrollY;

            this.parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.speed) || 0.5;
                const yPos = scrolled * speed;
                el.style.transform = `translate3d(0, ${-yPos}px, 0)`;
            });
        }

        // ==========================================
        // Magnetic Effects (Mouse Follow)
        // ==========================================

        setupMagneticEffects() {
            const magneticElements = document.querySelectorAll('.magnetic, .magnetic-card');

            magneticElements.forEach(el => {
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    const strength = el.classList.contains('magnetic-card') ? 0.3 : 0.5;

                    el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
                });

                el.addEventListener('mouseleave', () => {
                    el.style.transform = 'translate3d(0, 0, 0)';
                });
            });
        }

        // ==========================================
        // Navbar
        // ==========================================

        setupNavbar() {
            this.navbar = document.getElementById('navbar');
        }

        updateNavbar() {
            if (this.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }

        // ==========================================
        // Mobile Navigation
        // ==========================================

        setupMobileNav() {
            const toggle = document.getElementById('nav-toggle');
            const mobileNav = document.getElementById('mobile-nav');
            const close = document.getElementById('mobile-nav-close');
            const links = mobileNav.querySelectorAll('a');

            const openNav = () => {
                mobileNav.classList.add('open');
                document.body.style.overflow = 'hidden';
            };

            const closeNav = () => {
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            };

            toggle.addEventListener('click', openNav);
            close.addEventListener('click', closeNav);
            links.forEach(link => link.addEventListener('click', closeNav));

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
                    closeNav();
                }
            });
        }

        // ==========================================
        // Scroll-triggered Animations
        // ==========================================

        setupScrollAnimations() {
            const elements = document.querySelectorAll('[data-scroll-animate]');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const delay = entry.target.dataset.scrollDelay || 0;
                        setTimeout(() => {
                            entry.target.classList.add('animated');
                        }, delay);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -80px 0px'
            });

            elements.forEach(el => observer.observe(el));
        }

        // ==========================================
        // Face Detection Grid (Signature Move)
        // ==========================================

        setupFaceDetection() {
            const grid = document.querySelector('.face-detection-grid');
            if (!grid) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
                        grid.classList.add('active');
                    } else {
                        grid.classList.remove('active');
                    }
                });
            }, {
                threshold: [0, 0.3, 0.5, 0.7, 1]
            });

            observer.observe(grid);
        }

        // ==========================================
        // Stat Counters
        // ==========================================

        setupCounters() {
            const counters = document.querySelectorAll('[data-counter]');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const target = parseFloat(el.dataset.counter);
                        this.animateCounter(el, target);
                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            counters.forEach(counter => observer.observe(counter));
        }

        animateCounter(element, target) {
            const duration = 2000;
            const start = 0;
            const startTime = performance.now();

            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = start + (target - start) * eased;

                element.textContent = current.toFixed(1) + '%';

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    element.textContent = target + '%';
                }
            };

            requestAnimationFrame(update);
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => new AnimationEngine());
    } else {
        new AnimationEngine();
    }

})();
