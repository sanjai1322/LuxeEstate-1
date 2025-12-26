/* 
   ==========================================================================
   MAIN JS
   - Application Entry Point
   - Component Initializations
   - Event Listeners
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log("LuxeEstate | Premium Real Estate initialized.");

    // Initialize Animations
    if (window.LuxAnimations) {
        window.LuxAnimations.initEntranceAnimations();
        window.LuxAnimations.initHeaderScroll();
        window.LuxAnimations.init3DCardEffects();
        window.LuxAnimations.initParallaxImages();
    }

    // Initialize UI Components
    initSearchTabs();
    initFAQInteraction();
    initMobileMenu();
    initVideoModal();
    initPropertyFilter();
    initPropertyModal();

    if (window.LuxAnimations) {
        window.LuxAnimations.initMagneticButtons();
    }
});

/**
 * Handle Property Search Filtering
 */
const initPropertyFilter = () => {
    const searchBtn = document.getElementById('search-btn');
    if (!searchBtn) return;

    searchBtn.addEventListener('click', () => {
        const location = document.getElementById('location-select').value.toLowerCase();
        const type = document.getElementById('type-select').value;
        const priceRange = document.getElementById('price-select').value;

        const cards = document.querySelectorAll('.property-cards .card');
        let visibleCount = 0;

        cards.forEach(card => {
            const cardLocation = card.dataset.location.toLowerCase();
            const cardType = card.dataset.type;
            const cardPrice = parseInt(card.dataset.price);

            // Filter Logic
            let isMatch = true;

            // Location Match
            if (location && !cardLocation.includes(location)) {
                isMatch = false;
            }

            // Type Match
            if (type && cardType !== type) {
                isMatch = false;
            }

            // Price Match
            if (priceRange) {
                if (priceRange === '50L-1Cr') {
                    if (cardPrice < 5000000 || cardPrice > 10000000) isMatch = false;
                } else if (priceRange === '1Cr-5Cr') {
                    if (cardPrice < 10000000 || cardPrice > 50000000) isMatch = false;
                } else if (priceRange === '5Cr+') {
                    if (cardPrice < 50000000) isMatch = false;
                }
            }

            // Animation
            if (isMatch) {
                visibleCount++;
                gsap.to(card, {
                    autoAlpha: 1,
                    scale: 1,
                    display: 'block',
                    duration: 0.5,
                    ease: "power2.out"
                });
            } else {
                gsap.to(card, {
                    autoAlpha: 0,
                    scale: 0.8,
                    display: 'none',
                    duration: 0.4,
                    ease: "power2.in"
                });
            }
        });

        // Show "No Results" message if visibleCount === 0
        console.log(`Filter applied. Found ${visibleCount} properties.`);

        const existingMsg = document.getElementById('no-results-msg');
        const container = document.querySelector('.property-cards');

        if (visibleCount === 0) {
            if (!existingMsg) {
                const msg = document.createElement('div');
                msg.id = 'no-results-msg';
                msg.className = 'text-center mt-l w-100';
                msg.innerHTML = '<h3>No properties found matching your criteria.</h3><p class="text-muted">Try adjusting your filters.</p>';
                container.appendChild(msg);
            } else {
                existingMsg.style.display = 'block';
            }
        } else {
            if (existingMsg) {
                existingMsg.style.display = 'none';
            }
        }
    });
};

/**
 * Handle Video Modal
 */
const initVideoModal = () => {
    const playBtn = document.querySelector('.play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            // Simple visual feedback for demo
            playBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                playBtn.style.transform = 'translate(-50%, -50%) scale(1)';
                alert("Premium Video Tour would open in a high-end modal here.");
            }, 200);
        });
    }
};

/**
 * Handle Mobile Menu Toggle
 */
const initMobileMenu = () => {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger/close icon
            const span = toggle.querySelector('span');
            if (span) {
                span.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const span = toggle.querySelector('span');
                if (span) span.textContent = '☰';
            });
        });
    }
};

/**
 * Handle Search Filter Tabs (Buy, Rent, Sell)
 */
const initSearchTabs = () => {
    const tabs = document.querySelectorAll('.search-tabs .tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            // Add to current
            tab.classList.add('active');

            const category = tab.dataset.tab;
            console.log(`Filtering by category: ${category}`);
            // Logic to update filters based on category could go here
        });
    });
};

/**
 * Basic FAQ Accordion Interaction
 */
const initFAQInteraction = () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items first
            faqItems.forEach(faq => faq.classList.remove('active'));

            // Toggle current item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
};

/**
 * Handle Property Details Modal
 */
const initPropertyModal = () => {
    const modal = document.getElementById('property-modal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.modal-close');
    const cards = document.querySelectorAll('.property-cards .card');

    // UI Elements map
    const ui = {
        img: modal.querySelector('#modal-img'),
        tag: modal.querySelector('#modal-tag'),
        title: modal.querySelector('#modal-title'),
        location: modal.querySelector('#modal-location'),
        price: modal.querySelector('#modal-price'),
        beds: modal.querySelector('#modal-beds')
    };

    // Open Modal
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Extract data
            const imgSrc = card.querySelector('.card-img img').src;
            const tag = card.querySelector('.tag').textContent;
            const title = card.querySelector('h3').textContent;
            const location = card.querySelector('.location').textContent;
            const price = card.querySelector('.price').textContent;
            const beds = card.querySelector('.beds').textContent;

            // Populate Modal
            ui.img.src = imgSrc;
            ui.tag.textContent = tag;
            ui.title.textContent = title;
            ui.location.textContent = location;
            ui.price.textContent = price;
            ui.beds.textContent = beds;

            // Show
            modal.style.display = 'flex';
            // Slight delay to allow display flex to apply before opacity transition
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close Modal Function
    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // Match CSS transition duration
        document.body.style.overflow = '';
    };

    // Event Listeners for Closing
    closeBtn.addEventListener('click', closeModal);

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
};
