// ============================================
// PARTICLE ANIMATION (3D Background)
// ============================================
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 100;
        this.mouse = { x: 0, y: 0 };

        this.init();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        this.resize();
        this.createParticles();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            // Mouse interaction
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                const force = (150 - distance) / 150;
                particle.x -= (dx / distance) * force * 2;
                particle.y -= (dy / distance) * force * 2;
            }

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(102, 126, 234, ${particle.opacity})`;
            this.ctx.fill();

            // Connect nearby particles
            this.particles.forEach((otherParticle, otherIndex) => {
                if (index !== otherIndex) {
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        this.ctx.beginPath();
                        this.ctx.moveTo(particle.x, particle.y);
                        this.ctx.lineTo(otherParticle.x, otherParticle.y);
                        this.ctx.strokeStyle = `rgba(102, 126, 234, ${0.1 * (1 - distance / 100)})`;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.stroke();
                    }
                }
            });
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// ORB INTERACTION
// ============================================
class OrbInteraction {
    constructor() {
        this.orb = document.querySelector('.orb');
        this.orbInner = document.querySelector('.orb-inner');
        this.orbText = document.querySelector('.orb-text');

        if (this.orb) {
            this.setupEventListeners();
            this.startTextAnimation();
        }
    }

    setupEventListeners() {
        this.orb.addEventListener('mouseenter', () => this.onHover());
        this.orb.addEventListener('mouseleave', () => this.onLeave());
        this.orb.addEventListener('click', () => this.onClick());
    }

    onHover() {
        this.orbInner.style.transform = 'scale(1.1)';
        this.orbInner.style.transition = 'transform 0.5s ease';

        // Add extra ripples
        this.createRipple();
    }

    onLeave() {
        this.orbInner.style.transform = 'scale(1)';
    }

    onClick() {
        // Scroll to contact section
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });

        // Pulse effect
        this.orbInner.style.animation = 'none';
        setTimeout(() => {
            this.orbInner.style.animation = '';
        }, 10);
    }

    createRipple() {
        const ripple = document.createElement('div');
        ripple.className = 'orb-ripple';
        this.orbInner.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 3000);
    }

    startTextAnimation() {
        const texts = [
            'Ready to Scale',
            'Growth System',
            'Performance Focus',
            'Data-Driven Results'
        ];
        let currentIndex = 0;

        setInterval(() => {
            currentIndex = (currentIndex + 1) % texts.length;
            this.orbText.style.opacity = '0';

            setTimeout(() => {
                this.orbText.textContent = texts[currentIndex];
                this.orbText.style.opacity = '1';
            }, 300);
        }, 4000);
    }
}

// ============================================
// SMOOTH SCROLL
// ============================================
class SmoothScroll {
    constructor() {
        this.setupLinks();
    }

    setupLinks() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));

                if (target) {
                    // Close mobile menu if open
                    const navLinks = document.querySelector('.nav-links');
                    const menuToggle = document.querySelector('.menu-toggle');
                    if (navLinks && navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        menuToggle.classList.remove('active');
                    }

                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// ============================================
// MOBILE MENU
// ============================================
class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navLinks = document.querySelector('.nav-links');

        if (this.menuToggle) {
            this.setupEventListener();
        }
    }

    setupEventListener() {
        this.menuToggle.addEventListener('click', () => {
            this.menuToggle.classList.toggle('active');
            this.navLinks.classList.toggle('active');

            // Prevent body scroll when menu is open
            if (this.navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
class ScrollAnimations {
    constructor() {
        this.observeElements();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });

        // Observe all cards and sections
        document.querySelectorAll('.glass-card, .system-card, .service-card, .result-card, .process-step').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
class NavbarScroll {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.setupScrollListener();
    }

    setupScrollListener() {
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.9)';
                this.navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
            } else {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.5)';
                this.navbar.style.boxShadow = 'none';
            }

            lastScroll = currentScroll;
        });
    }
}

// ============================================
// CURSOR GLOW EFFECT
// ============================================
class CursorGlow {
    constructor() {
        this.createGlow();
        this.setupMouseListener();
    }

    createGlow() {
        this.glow = document.createElement('div');
        this.glow.style.cssText = `
            position: fixed;
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(102, 126, 234, 0.15), transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
            opacity: 0;
        `;
        document.body.appendChild(this.glow);
    }

    setupMouseListener() {
        document.addEventListener('mousemove', (e) => {
            this.glow.style.left = e.clientX + 'px';
            this.glow.style.top = e.clientY + 'px';
            this.glow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            this.glow.style.opacity = '0';
        });
    }
}

// ============================================
// STATS COUNTER ANIMATION
// ============================================
class StatsCounter {
    constructor() {
        this.animateStats();
    }

    animateStats() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.countUp(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.stat-number, .result-number').forEach(el => {
            observer.observe(el);
        });
    }

    countUp(element) {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const hasTimes = text.includes('×');
        const hasArrow = text.includes('↓');
        const number = parseFloat(text.replace(/[^0-9.]/g, ''));

        if (isNaN(number)) return;

        let current = 0;
        const increment = number / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
                current = number;
                clearInterval(timer);
            }

            let displayText = Math.round(current).toString();
            if (text.includes('%')) displayText += '%';
            if (hasPlus) displayText = '+' + displayText;
            if (hasTimes) displayText = displayText + '×';
            if (hasArrow) displayText = '↓' + displayText;

            element.textContent = displayText;
        }, 20);
    }
}

// ============================================
// PORTFOLIO FILTER & LAPTOP ANIMATION
// ============================================
class PortfolioFilter {
    constructor() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.portfolioItems = document.querySelectorAll('.portfolio-item');
        this.laptopScreen = document.querySelector('.laptop-screen');

        if (this.filterBtns.length > 0) {
            this.setupEventListeners();
            this.setupIntersectionObserver();
        }
    }

    setupEventListeners() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');

                // Update active button
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter items
                this.portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.animation = 'fadeInUp 0.5s ease-out forwards';
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.5 });

        const marketplaceItem = document.querySelector('.marketplace-item');
        if (marketplaceItem) {
            observer.observe(marketplaceItem);
        }
    }
}

// ============================================
// INITIALIZE ALL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    new ParticleSystem();

    // Initialize orb interaction
    new OrbInteraction();

    // Initialize smooth scroll
    new SmoothScroll();

    // Initialize scroll animations
    new ScrollAnimations();

    // Initialize navbar scroll
    new NavbarScroll();

    // Initialize cursor glow
    new CursorGlow();

    // Initialize stats counter
    new StatsCounter();

    // Initialize portfolio filter
    new PortfolioFilter();

    // Initialize mobile menu
    new MobileMenu();

    console.log('🚀 Amr Farid Studio - Loaded Successfully');
});

// ============================================
// PRELOADER (OPTIONAL)
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// LIGHTBOX FUNCTIONS
// ============================================
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    lightboxImg.src = imageSrc;
    lightbox.classList.add('active');

    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');

    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// ============================================
// CONTACT MODAL FUNCTIONS
// ============================================
function openContactModal() {
    const modal = document.getElementById('contactModal');
    modal.classList.add('active');

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.classList.remove('active');

    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Close lightbox with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeContactModal();
    }
});
