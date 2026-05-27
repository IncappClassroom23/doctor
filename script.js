// ============================================
// Dr. Ramesh Anatomy Ebook - Landing Page JS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animation for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.problem-card, .solution-card, .benefit-item, .testimonial-card, .content-list, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Counter animation for benefits (optional enhancement)
    animateCounters();

    // Handle "Buy Now" button
    const buyButtons = document.querySelectorAll('.btn-primary');
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('Buy Now') || this.textContent.includes('Get Your Ebook')) {
                handlePurchase(e);
            }
        });
    });

    // Add hover effects to cards
    addCardHoverEffects();

    // Mobile menu close on link click
    const navbarToggle = document.querySelector('.navbar-toggler');
    const navbarMenu = document.querySelector('.navbar-collapse');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navbarMenu.classList.contains('show')) {
                navbarToggle.click();
            }
        });
    });
});

// Animate counters
function animateCounters() {
    const stats = document.querySelectorAll('.pricing-card');
    
    // You can customize this function to count up to specific numbers
    const numbers = {
        pages: 250,
        illustrations: 300,
        systems: 11,
        experience: 15
    };
}

// Handle purchase flow
function handlePurchase(e) {
    // In a real application, this would integrate with payment gateway
    // For now, we'll show a confirmation modal
    const purchaseModal = document.createElement('div');
    purchaseModal.innerHTML = `
        <div class="modal fade" id="purchaseModal" tabindex="-1" role="dialog">
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Complete Your Purchase</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Thank you for your interest in Dr. Ramesh's Anatomy Ebook!</p>
                        <p><strong>Price: ₹499</strong> (Regular: ₹999)</p>
                        <p class="text-muted">To complete your purchase, you would be redirected to our secure payment gateway.</p>
                        <div class="alert alert-info">
                            <i class="fas fa-lock"></i> 100% Secure Checkout
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary">Proceed to Payment</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(purchaseModal);
    const modal = new bootstrap.Modal(purchaseModal.querySelector('.modal'));
    modal.show();
}

// Add card hover effects
function addCardHoverEffects() {
    const cards = document.querySelectorAll('[class*="card"]');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'none';
        });
    });
}

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.backgroundColor = '#ffffff';
    }
});

// Form validation for contact (if needed)
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you soon.');
        this.reset();
    });
}

// Add loading state to buttons
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
    } else {
        button.disabled = false;
        button.innerHTML = 'Buy Now - Secure Payment';
    }
}

// Track scroll position
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    document.documentElement.style.setProperty('--scroll-position', scrollPosition + 'px');
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'P' to go to pricing section
    if (e.key === 'p' || e.key === 'P') {
        const pricingSection = document.querySelector('#purchase');
        if (pricingSection) {
            pricingSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'B' to go to benefits section
    if (e.key === 'b' || e.key === 'B') {
        const benefitsSection = document.querySelector('#benefits');
        if (benefitsSection) {
            benefitsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Add testimonial slider functionality (optional)
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;

    if (testimonials.length > 1) {
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            testimonials.forEach((testimonial, index) => {
                if (index === currentTestimonial) {
                    testimonial.style.display = 'block';
                } else {
                    testimonial.style.display = 'none';
                }
            });
        }, 5000);
    }
}

// Analytics tracking (if needed)
function trackPageView() {
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            'page_title': 'Dr. Ramesh Anatomy Ebook',
            'page_path': window.location.pathname
        });
    }
}

// Initialize all features
console.log('Landing page loaded successfully');
console.log('Dr. Ramesh Anatomy Ebook - Premium Edition');
console.log('Contact: support@drramesh.com');
