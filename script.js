/* ===========================
   PORTFOLIO WEBSITE - JAVASCRIPT
   =========================== */

// ===========================
// DOM Elements
// ===========================

const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');

// ===========================
// 1. MOBILE HAMBURGER MENU
// ===========================

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===========================
// 2. STICKY NAVBAR & SCROLL EFFECTS
// ===========================

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide back-to-top button
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }

    // Update active navigation link
    updateActiveLink();
});

// ===========================
// 3. ACTIVE NAVIGATION LINK
// ===========================

function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===========================
// 4. SMOOTH SCROLLING
// ===========================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Back to top button
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// 5. PORTFOLIO CATEGORY CARDS - OPEN GOOGLE DRIVE
// ===========================

const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
    card.addEventListener('click', function(e) {
        // Link opens in new tab (handled by HTML target="_blank")
        // This ensures smooth interaction
    });

    // Add focus state for accessibility
    card.addEventListener('focus', function() {
        this.style.outline = '2px solid var(--primary-color)';
        this.style.outlineOffset = '4px';
    });

    card.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

// ===========================
// 6. SCROLL REVEAL ANIMATIONS
// ===========================

function revealOnScroll() {
    const elements = document.querySelectorAll('.skill-card, .portfolio-card, .experience-card, .why-card, .about-text');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        // If element is in viewport
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.animation = 'slideUp 0.6s ease forwards';
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===========================
// 7. BUTTON HOVER EFFECTS
// ===========================

const buttons = document.querySelectorAll('.btn, .view-btn, .filter-btn');

buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });

    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===========================
// 8. CARD INTERACTIONS
// ===========================

const cards = document.querySelectorAll('.skill-card, .portfolio-card, .experience-card, .why-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===========================
// 9. PLACEHOLDER IMAGE FALLBACK
// ===========================

const images = document.querySelectorAll('img');

images.forEach(img => {
    img.addEventListener('error', function() {
        // Create a placeholder if image fails to load
        const container = this.parentElement;
        container.style.background = 'linear-gradient(135deg, #6366f1, #a855f7)';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'center';
        
        const placeholder = document.createElement('div');
        placeholder.style.color = 'white';
        placeholder.style.textAlign = 'center';
        placeholder.style.fontSize = '14px';
        placeholder.textContent = 'Image not found';
        
        this.style.display = 'none';
        container.appendChild(placeholder);
    });
});

// ===========================
// 10. VIDEO SUPPORT
// ===========================

// Videos in portfolio can be placed in assets/videos/
// Use HTML5 video tags with proper attributes
// Example: <video controls poster="assets/images/poster.jpg" style="width: 100%; height: auto;">
//              <source src="assets/videos/demo.mp4" type="video/mp4">
//          </video>

// ===========================
// 11. FORM PLACEHOLDER REPLACEMENTS
// ===========================

// Instructions for replacing placeholders:
// 1. Email: Replace [Your Email] with your actual email (e.g., avinash@example.com)
// 2. LinkedIn: Replace [Your LinkedIn URL] with your profile link
// 3. GitHub: Replace [Your GitHub URL] with your profile link
// 4. Resume: Place your PDF in assets/Avinash-Singh-Resume.pdf

// Function to help identify placeholders
function showPlaceholders() {
    const bodyText = document.body.innerHTML;
    const placeholders = [
        '[Your Email]',
        '[Your LinkedIn URL]',
        '[Your GitHub URL]',
        '[Add organization name]',
        '[Add duration]',
        '[Add role]'
    ];

    let found = [];
    placeholders.forEach(placeholder => {
        if (bodyText.includes(placeholder)) {
            found.push(placeholder);
        }
    });

    if (found.length > 0) {
        console.log('⚠️ Placeholders to replace:', found);
    }
}

// Run on page load
window.addEventListener('load', showPlaceholders);

// ===========================
// 12. INTERSECTION OBSERVER FOR PERFORMANCE
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards for lazy animation
const cardsToObserve = document.querySelectorAll('.skill-card, .portfolio-card, .experience-card, .why-card');
cardsToObserve.forEach(card => {
    observer.observe(card);
});

// ===========================
// 13. KEYBOARD NAVIGATION
// ===========================

// Allow Tab navigation through interactive elements
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target.classList.contains('btn') || e.target.classList.contains('filter-btn'))) {
        e.target.click();
    }
});

// ===========================
// 14. UTILITY FUNCTIONS
// ===========================

// Log initial setup complete
console.log('Portfolio website loaded successfully! ✨');
console.log('Need to customize? Search for: [Your Email], [Your LinkedIn URL], [Your GitHub URL]');
