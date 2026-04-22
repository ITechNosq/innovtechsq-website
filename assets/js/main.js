// Tech & Security IT Services - Fixed Production Script
// Compatible with all browsers (no ES6 modules)

// Use global CONFIG from config.js (no fallback needed)

document.addEventListener('DOMContentLoaded', function() {
    // CMS-ready content system
    window.SITE_CONTENT = window.SITE_CONTENT || {
        hero: {
            title: 'Reliable IT Solutions',
            subtitle: 'InnovTech Sq Pvt Ltd helps businesses with IT support, networking, website development, and CCTV security.',
            cta1: 'Get Free Consultation',
            cta2: 'Talk on WhatsApp'
        },
        services: [
            { icon: 'fa-headset', title: 'IT Support & AMC', desc: 'Reliable technical support packages' },
            { icon: 'fa-code', title: 'Website Development', desc: 'Professional websites for business' },
            { icon: 'fa-network-wired', title: 'Networking Setup', desc: 'Office network installation' },
            { icon: 'fa-video', title: 'CCTV & Security', desc: 'Modern security systems' }
        ],
        pricing: [
            { title: 'Starter IT', price: '₹999/mo', features: ['Basic IT support', 'Email support', 'Small business'] },
            { title: 'Business Pro', price: '₹2999/mo', features: ['Priority support', 'Networking help', 'Website maintenance'] },
            { title: 'Enterprise', price: 'Custom', features: ['Full IT management', 'Security + CCTV', 'Dedicated support'] }
        ],
        about: 'InnovTech Sq Pvt Ltd (Innovation Tech Squad Pvt Ltd) is a growing tech team focused on affordable, reliable IT services with personalized support for small businesses.'
    };
    
    // Initialize systems
    if (typeof emailjs !== 'undefined') {
        emailjs.init(window.CONFIG.EMAILJS_PUBLIC_KEY);
    }
    
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 120
        });
    }
    
    initAll();
    initCMS();
});

function initCMS() {
    // Render dynamic content (fallback to static HTML)
    // Future: fetch from Sanity API
    
    // Example: Update hero if elements exist
    const heroTitle = document.querySelector('#home h1');
    if (heroTitle && window.SITE_CONTENT.hero.title) {
        heroTitle.textContent = window.SITE_CONTENT.hero.title;
    }
    
    // Services
    const services = document.querySelectorAll('[id="services"] [data-service]');
    services.forEach((service, index) => {
        if (window.SITE_CONTENT.services[index]) {
            service.querySelector('h3').textContent = window.SITE_CONTENT.services[index].title;
            service.querySelector('p').textContent = window.SITE_CONTENT.services[index].desc;
        }
    });
    
    // Pricing
    const pricingCards = document.querySelectorAll('[id="pricing"] [data-pricing]');
    pricingCards.forEach((card, index) => {
        if (window.SITE_CONTENT.pricing[index]) {
            card.querySelector('.pricing-title')?.textContent = window.SITE_CONTENT.pricing[index].title;
            card.querySelector('.pricing-price')?.textContent = window.SITE_CONTENT.pricing[index].price;
        }
    });
    
    // About
    const aboutText = document.querySelector('#about p');
    if (aboutText && window.SITE_CONTENT.about) {
        aboutText.textContent = window.SITE_CONTENT.about;
    }
}

function initAll() {
    initNavigation();
    initMobileMenu();
    initForm();
    initWhatsApp();
    initActiveNav();
}

// 1. Smooth navigation
function initNavigation() {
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
            closeMobileMenu();
        });
    });
}

// 2. Mobile menu
function initMobileMenu() {
    const hamburger = document.querySelector('[data-hamburger]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    
    if (!hamburger || !mobileMenu) return;
    
    hamburger.addEventListener('click', function() {
        mobileMenu.classList.toggle('open');
        const icon = this.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    });
}

function closeMobileMenu() {
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    const hamburger = document.querySelector('[data-hamburger] i');
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (hamburger) {
        hamburger.classList.remove('fa-times');
        hamburger.classList.add('fa-bars');
    }
}

// 3. Contact form - Google Sheets integration
function initForm() {
    const form = document.querySelector('[data-contact-form]');
    const messageDiv = document.getElementById('form-message');
    const userTypeSelect = document.querySelector('[data-user-type]');
    const orgField = document.getElementById('org-field');
    
    if (!form || !messageDiv || !userTypeSelect || !orgField) return;
    
    // Toggle org field
    userTypeSelect.addEventListener('change', function() {
        if (this.value === 'Organization') {
            orgField.classList.remove('hidden');
            orgField.querySelector('[data-org-name]').required = true;
        } else {
            orgField.classList.add('hidden');
            orgField.querySelector('[data-org-name]').required = false;
            orgField.querySelector('[data-org-name]').value = '';
        }
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get values
        const name = document.querySelector('[data-name]').value.trim();
        const email = document.querySelector('[data-email]').value.trim();
        const phone = document.querySelector('[data-phone]').value.trim();
        const userType = document.querySelector('[data-user-type]').value;
        const orgName = document.querySelector('[data-org-name]').value.trim();
        const message = document.querySelector('[data-message]').value.trim();
        
        // Validation
        if (!name || !email || !phone || !userType || !message) {
            showMessage('Please fill all required fields (*).', 'error');
            return;
        }
        
        const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        if (phone.length < 10) {
            showMessage('Please enter a valid phone number.', 'error');
            return;
        }
        
        if (userType === 'Organization' && !orgName) {
            showMessage('Organization name is required.', 'error');
            return;
        }
        
        showMessage('Sending...', 'info');
        
        // Google Sheets POST
        fetch(window.CONFIG.SHEETS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                email,
                phone,
                userType,
                organizationName: orgName,
                message,
                timestamp: new Date().toISOString()
            })
        }).then(() => {
            showMessage('✅ Thank you! We will contact you within 24 hours.', 'success');
            form.reset();
            orgField.classList.add('hidden');
        }).catch((error) => {
            console.error('Sheets error:', error);
            showMessage('❌ Submission failed. Please try WhatsApp or call.', 'error');
        });
    });
}

function showMessage(text, type) {
    const msg = document.getElementById('form-message');
    if (!msg) return;
    msg.textContent = text;
    msg.className = `p-4 rounded-xl border mb-6 ${type === 'success' ? 'bg-green-500/20 border-green-500 text-green-100' : 'bg-red-500/20 border-red-500 text-red-100'}`;
    msg.classList.remove('hidden');
    if (type === 'success') setTimeout(() => msg.classList.add('hidden'), 5000);
}

// 4. WhatsApp links - improved message
function initWhatsApp() {
    document.querySelectorAll('[data-whatsapp]').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const msg = window.CONFIG.WHATSAPP_MESSAGE || 'Hi, I want IT services for my business from InnovTech Sq';
            window.open(`https://wa.me/${window.CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
        });
    });
}

// 5. Active nav
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                document.querySelector(`a[href="#${entry.target.id}"]`)?.classList.add('active');
            }
        });
    }, { rootMargin: '-20% 0px -40% 0px' });
    
    sections.forEach(section => observer.observe(section));
}

// Close mobile on outside click
document.addEventListener('click', (e) => {
    const hamburger = document.querySelector('[data-hamburger]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    if (mobileMenu && !hamburger.contains(e.target) && mobileMenu.classList.contains('open')) {
        closeMobileMenu();
    }
});
