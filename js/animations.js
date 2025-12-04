// ============================================
// ELITE INNOVATION - ANIMATIONS ENGINE
// Scroll Effects, Parallax, and Interactions
// ============================================

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initScrollReveal);

// ============================================
// PARALLAX EFFECT
// ============================================
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

initParallax();

// ============================================
// MOUSE MOVEMENT PARALLAX (Hero Section)
// ============================================
function initMouseParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const floatingElements = hero.querySelectorAll('.hero-float');

    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        const xPercent = (clientX / innerWidth - 0.5) * 2;
        const yPercent = (clientY / innerHeight - 0.5) * 2;

        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 10;
            const x = xPercent * speed;
            const y = yPercent * speed;

            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

document.addEventListener('DOMContentLoaded', initMouseParallax);

// ============================================
// ANIMATED COUNTER
// ============================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.ceil(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.ceil(current);
        }
    }, 16);
}

function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.dataset.counter);
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

document.addEventListener('DOMContentLoaded', initCounters);

// ============================================
// TEXT REVEAL ANIMATION
// ============================================
function initTextReveal() {
    const textElements = document.querySelectorAll('[data-text-reveal]');

    textElements.forEach(element => {
        const text = element.textContent;
        const words = text.split(' ');

        element.innerHTML = words.map((word, index) =>
            `<span class="word" style="
        display: inline-block;
        opacity: 0;
        transform: translateY(20px);
        animation: fadeInUp 0.6s ease-out ${index * 0.1}s forwards;
      ">${word}</span>`
        ).join(' ');
    });
}

document.addEventListener('DOMContentLoaded', initTextReveal);

// ============================================
// TESTIMONIALS SLIDER
// ============================================
class TestimonialsSlider {
    constructor(container) {
        this.container = container;
        this.slides = container.querySelectorAll('.testimonial-slide');
        this.currentIndex = 0;
        this.startX = 0;
        this.isDragging = false;

        this.init();
    }

    init() {
        this.createDots();
        this.showSlide(0);
        this.attachEvents();
        this.autoPlay();
    }

    createDots() {
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'slider-dots';
        dotsContainer.style.cssText = `
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 2rem;
    `;

        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'slider-dot';
            dot.style.cssText = `
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #dee2e6;
        border: none;
        cursor: pointer;
        transition: all 0.3s ease;
      `;
            dot.addEventListener('click', () => this.showSlide(index));
            dotsContainer.appendChild(dot);
        });

        this.container.appendChild(dotsContainer);
        this.dots = dotsContainer.querySelectorAll('.slider-dot');
    }

    showSlide(index) {
        this.currentIndex = index;

        this.slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
        });

        this.dots.forEach((dot, i) => {
            dot.style.background = i === index ? '#00d4ff' : '#dee2e6';
            dot.style.transform = i === index ? 'scale(1.2)' : 'scale(1)';
        });
    }

    next() {
        this.showSlide((this.currentIndex + 1) % this.slides.length);
    }

    prev() {
        this.showSlide((this.currentIndex - 1 + this.slides.length) % this.slides.length);
    }

    attachEvents() {
        // Touch events
        this.container.addEventListener('touchstart', (e) => {
            this.startX = e.touches[0].clientX;
            this.isDragging = true;
        });

        this.container.addEventListener('touchend', (e) => {
            if (!this.isDragging) return;

            const endX = e.changedTouches[0].clientX;
            const diff = this.startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }

            this.isDragging = false;
        });

        // Mouse events
        this.container.addEventListener('mousedown', (e) => {
            this.startX = e.clientX;
            this.isDragging = true;
        });

        this.container.addEventListener('mouseup', (e) => {
            if (!this.isDragging) return;

            const endX = e.clientX;
            const diff = this.startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }

            this.isDragging = false;
        });
    }

    autoPlay() {
        setInterval(() => {
            if (!this.isDragging) {
                this.next();
            }
        }, 5000);
    }
}

// Initialize testimonials slider
document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.testimonials-slider');
    if (sliderContainer) {
        new TestimonialsSlider(sliderContainer);
    }
});

// ============================================
// IMAGE LIGHTBOX
// ============================================
class Lightbox {
    constructor() {
        this.currentIndex = 0;
        this.images = [];
        this.init();
    }

    init() {
        this.createLightbox();
        this.attachEvents();
    }

    createLightbox() {
        const lightboxHTML = `
      <div class="lightbox" style="
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        align-items: center;
        justify-content: center;
      ">
        <button class="lightbox-close" style="
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          color: white;
          font-size: 3rem;
          cursor: pointer;
          z-index: 10001;
        ">×</button>
        
        <button class="lightbox-prev" style="
          position: absolute;
          left: 20px;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          color: white;
          font-size: 2rem;
          padding: 1rem 1.5rem;
          cursor: pointer;
          border-radius: 0.5rem;
        ">‹</button>
        
        <img class="lightbox-image" style="
          max-width: 90%;
          max-height: 90%;
          object-fit: contain;
        ">
        
        <button class="lightbox-next" style="
          position: absolute;
          right: 20px;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          color: white;
          font-size: 2rem;
          padding: 1rem 1.5rem;
          cursor: pointer;
          border-radius: 0.5rem;
        ">›</button>
      </div>
    `;

        document.body.insertAdjacentHTML('beforeend', lightboxHTML);

        this.lightbox = document.querySelector('.lightbox');
        this.lightboxImage = document.querySelector('.lightbox-image');
        this.closeBtn = document.querySelector('.lightbox-close');
        this.prevBtn = document.querySelector('.lightbox-prev');
        this.nextBtn = document.querySelector('.lightbox-next');
    }

    attachEvents() {
        // Gallery images
        document.querySelectorAll('[data-lightbox]').forEach((img, index) => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                this.images = Array.from(document.querySelectorAll('[data-lightbox]'));
                this.open(index);
            });
        });

        // Close button
        this.closeBtn.addEventListener('click', () => this.close());

        // Navigation
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightbox.style.display === 'flex') {
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.prev();
                if (e.key === 'ArrowRight') this.next();
            }
        });

        // Click outside to close
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.close();
            }
        });
    }

    open(index) {
        this.currentIndex = index;
        this.lightboxImage.src = this.images[index].src;
        this.lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.lightbox.style.display = 'none';
        document.body.style.overflow = '';
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.lightboxImage.src = this.images[this.currentIndex].src;
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.lightboxImage.src = this.images[this.currentIndex].src;
    }
}

// Initialize lightbox
document.addEventListener('DOMContentLoaded', () => {
    new Lightbox();
});

// ============================================
// MASONRY GRID WITH FILTERING
// ============================================
class MasonryGrid {
    constructor(container) {
        this.container = container;
        this.items = container.querySelectorAll('.masonry-item');
        this.init();
    }

    init() {
        this.attachFilterEvents();
    }

    attachFilterEvents() {
        const filterButtons = document.querySelectorAll('[data-filter]');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;

                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filter items
                this.items.forEach(item => {
                    const category = item.dataset.category;

                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        item.style.animation = 'scaleIn 0.5s ease-out';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Initialize masonry grid
document.addEventListener('DOMContentLoaded', () => {
    const masonryContainer = document.querySelector('.masonry-grid');
    if (masonryContainer) {
        new MasonryGrid(masonryContainer);
    }
});

// ============================================
// ACCORDION
// ============================================
function initAccordions() {
    const accordions = document.querySelectorAll('.accordion-item');

    accordions.forEach(accordion => {
        const header = accordion.querySelector('.accordion-header');
        const content = accordion.querySelector('.accordion-content');

        header.addEventListener('click', () => {
            const isActive = accordion.classList.contains('active');

            // Close all accordions
            accordions.forEach(item => {
                item.classList.remove('active');
                item.querySelector('.accordion-content').style.maxHeight = null;
            });

            // Open clicked accordion if it wasn't active
            if (!isActive) {
                accordion.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initAccordions);

// ============================================
// PROGRESS BARS ANIMATION
// ============================================
function initProgressBars() {
    const progressBars = document.querySelectorAll('[data-progress]');

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const progress = entry.target.dataset.progress;
                const bar = entry.target.querySelector('.progress-bar');

                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, 100);

                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

document.addEventListener('DOMContentLoaded', initProgressBars);

// ============================================
// STAGGERED ANIMATION
// ============================================
function initStaggeredAnimation() {
    const staggeredGroups = document.querySelectorAll('[data-stagger]');

    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, { threshold: 0.2 });

    staggeredGroups.forEach(group => {
        Array.from(group.children).forEach(child => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(20px)';
            child.style.transition = 'all 0.6s ease-out';
        });

        staggerObserver.observe(group);
    });
}

document.addEventListener('DOMContentLoaded', initStaggeredAnimation);
