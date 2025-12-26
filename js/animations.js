/* 
   ==========================================================================
   ANIMATIONS JS - PREMIUM REFINEMENT
   - GSAP & ScrollTrigger Setup
   - Premium Text Reveals
   - Counter Animations
   - Advanced Parallax & Scroll Effects
   - 3D Card Interactions
   ========================================================================== 
*/

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Split text into words/chars for animation
 */
const splitTextIntoSpans = (element, splitBy = 'words') => {
    const text = element.textContent;
    if (splitBy === 'words') {
        const words = text.split(' ');
        element.innerHTML = words.map(word =>
            `<span class="word" style="display: inline-block; overflow: hidden;">
                <span class="word-inner" style="display: inline-block;">${word}</span>
            </span>`
        ).join(' ');
    } else if (splitBy === 'chars') {
        const chars = text.split('');
        element.innerHTML = chars.map(char =>
            `<span class="char" style="display: inline-block;">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('');
    }
};

/**
 * Animate counter numbers
 */
const animateCounter = (element, target, duration = 2) => {
    const obj = { value: 0 };
    const suffix = element.textContent.replace(/[0-9]/g, '');

    gsap.to(obj, {
        value: target,
        duration: duration,
        ease: "power2.out",
        onUpdate: () => {
            element.textContent = Math.floor(obj.value) + suffix;
        }
    });
};

/**
 * Initialize all entrance animations
 */
const initEntranceAnimations = () => {
    console.log("LuxeEstate | Initializing Premium Animations...");

    // 1. Hero Premium Reveal Sequence - Simple and reliable
    const heroTl = gsap.timeline({ delay: 0.3 });

    heroTl.from(".hero-content h1", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    })
        .from(".hero-content p", {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.6");

    // 2. Search Section Reveal with Scale
    gsap.from(".search-filter-container", {
        scrollTrigger: {
            trigger: ".search-section",
            start: "top 90%"
        },
        autoAlpha: 0,
        y: 60,
        scale: 0.95,
        duration: 1,
        ease: "expo.out",
        clearProps: "all"
    });

    // Search tabs stagger
    gsap.from(".search-tabs .tab", {
        scrollTrigger: {
            trigger: ".search-filter-container",
            start: "top 85%"
        },
        autoAlpha: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.3
    });

    // 3. Parallax Hero Background (Desktop only)
    if (window.innerWidth > 1024) {
        gsap.to(".hero-section", {
            backgroundPositionY: "30%",
            ease: "none",
            scrollTrigger: {
                trigger: ".hero-section",
                start: "top top",
                end: "bottom top",
                scrub: 0.5
            }
        });
    }

    // 4. Stats Section - Counter Animation & Reveal
    const statsSection = document.querySelector(".stats-section");
    if (statsSection) {
        // Stats text reveal
        gsap.from(".stats-text", {
            scrollTrigger: {
                trigger: ".stats-section",
                start: "top 80%"
            },
            autoAlpha: 0,
            x: -50,
            duration: 1,
            ease: "power3.out"
        });

        // Stats image parallax
        gsap.from(".stats-image", {
            scrollTrigger: {
                trigger: ".stats-section",
                start: "top 80%"
            },
            autoAlpha: 0,
            x: 50,
            duration: 1,
            ease: "power3.out"
        });

        // Counter animation
        const statItems = document.querySelectorAll(".stat-item h3");
        statItems.forEach(item => {
            const text = item.textContent;
            const numMatch = text.match(/\d+/);
            if (numMatch) {
                const target = parseInt(numMatch[0]);

                ScrollTrigger.create({
                    trigger: item,
                    start: "top 85%",
                    onEnter: () => animateCounter(item, target, 2)
                });
            }
        });

        // Stat items stagger with bounce
        gsap.from(".stat-item", {
            scrollTrigger: {
                trigger: ".stats-grid",
                start: "top 85%"
            },
            autoAlpha: 0,
            scale: 0.8,
            y: 30,
            stagger: 0.15,
            duration: 0.8,
            ease: "back.out(1.7)"
        });
    }

    // 5. Section Headers - Premium Reveal
    gsap.utils.toArray(".section-header, section > .container > h2").forEach(elem => {
        const badge = elem.querySelector ? elem.querySelector(".badge") : null;
        const heading = elem.querySelector ? elem.querySelector("h2") : elem;

        if (badge) {
            gsap.from(badge, {
                scrollTrigger: {
                    trigger: elem,
                    start: "top 90%"
                },
                autoAlpha: 0,
                y: 20,
                scale: 0.9,
                duration: 0.6,
                ease: "power2.out"
            });
        }

        gsap.from(heading, {
            scrollTrigger: {
                trigger: elem,
                start: "top 90%"
            },
            autoAlpha: 0,
            y: 40,
            duration: 0.8,
            ease: "power3.out",
            delay: badge ? 0.2 : 0
        });
    });

    // 6. Property Cards - Wave Stagger Effect
    gsap.from(".property-cards .card", {
        scrollTrigger: {
            trigger: ".property-cards",
            start: "top 85%"
        },
        autoAlpha: 0,
        y: 60,
        scale: 0.9,
        stagger: {
            amount: 0.6,
            from: "start"
        },
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all"
    });

    // 7. Service Cards - 3D Tilt Reveal
    gsap.from(".service-card", {
        scrollTrigger: {
            trigger: ".services-section",
            start: "top 80%"
        },
        autoAlpha: 0,
        y: 50,
        rotateX: 15,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "all"
    });

    // 8. Video Section - Cinematic Reveal
    gsap.from(".video-container", {
        scrollTrigger: {
            trigger: ".video-section",
            start: "top 80%"
        },
        autoAlpha: 0,
        scale: 0.9,
        y: 40,
        duration: 1.2,
        ease: "power3.out"
    });

    // 9. Testimonials - Fade with Scale
    gsap.from(".testimonial-card", {
        scrollTrigger: {
            trigger: ".testimonials-section",
            start: "top 80%"
        },
        autoAlpha: 0,
        scale: 0.95,
        y: 40,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "all"
    });

    // 10. Agent Cards - Staggered Scale Reveal
    gsap.from(".agent-card", {
        scrollTrigger: {
            trigger: ".agents-section",
            start: "top 80%"
        },
        autoAlpha: 0,
        y: 50,
        scale: 0.9,
        stagger: 0.1,
        duration: 0.7,
        ease: "back.out(1.5)",
        clearProps: "all"
    });

    // 11. FAQ Items - Sequential Reveal
    gsap.from(".faq-item", {
        scrollTrigger: {
            trigger: ".faq-section",
            start: "top 80%"
        },
        autoAlpha: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out"
    });

    // 12. Newsletter Section - Grand Reveal
    gsap.from(".newsletter-box", {
        scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 85%"
        },
        autoAlpha: 0,
        scale: 0.95,
        y: 40,
        duration: 1,
        ease: "power3.out"
    });
};



/**
 * Initialize scroll-based header changes
 */
const initHeaderScroll = () => {
    const header = document.querySelector(".navbar");

    ScrollTrigger.create({
        start: "top -100",
        onUpdate: (self) => {
            if (self.direction === 1) {
                header.classList.add("header-scrolled");
            } else if (window.scrollY < 100) {
                header.classList.remove("header-scrolled");
            }
        }
    });
};

/**
 * Magnetic Button Effect (Premium)
 */
const initMagneticButtons = () => {
    const btns = document.querySelectorAll('.btn-primary');
    btns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
};

/**
 * 3D Card Tilt Effect
 */
const init3DCardEffects = () => {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.3,
                ease: "power2.out",
                transformPerspective: 1000
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    });
};

/**
 * Smooth Scroll for Navigation Links
 */
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: target,
                        offsetY: 80
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });
};

/**
 * Parallax Effect for Images
 */
const initParallaxImages = () => {
    gsap.utils.toArray('.stats-image .img-wrapper').forEach(img => {
        gsap.to(img, {
            y: -30,
            ease: "none",
            scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    });
};

// Export functions for main.js
window.LuxAnimations = {
    initEntranceAnimations,
    initHeaderScroll,
    initMagneticButtons,
    init3DCardEffects,
    initSmoothScroll,
    initParallaxImages
};
