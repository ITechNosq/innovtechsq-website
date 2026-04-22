// Tech & Security IT Services - Fixed Production Script
// No ES6 modules - Direct browser script for maximum compatibility

// Configuration fallback
const CONFIG = {
    EMAILJS_PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',
    EMAILJS_SERVICE_ID: 'YOUR_SERVICE_ID',
    EMAILJS_TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
    WHATSAPP_NUMBER: 'YOUR_WHATSAPP_NUMBER',
    // Load from config.js if available
    ...window.CONFIG
};

// Wait for DOM and EmailJS
document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.init(CONFIG.EMAILJS_PUBLIC_KEY);
    }
    
    initAll();
});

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

// 2. Smooth mobile menu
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

// 3. EmailJS Form with success/error feedback
function initForm() {
    const form = document.querySelector('[data-contact-form]');
    const messageDiv = document.getElementById('form-message');
    
    if (!form || !messageDiv || typeof emailjs === 'undefined') {
        console.log('Form or EmailJS not ready');
        return;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            from_name: document.querySelector('[data-name]').value,
            from_phone: document.querySelector('[data-phone]').value,
            message: document.querySelector('[data-message]').value,
            to_email: 'contact@techsecurityit.com'
        };
        
        showMessage('Sending your message...', 'info');
        
        emailjs.send(CONFIG.EMAILJS_SERVICE_ID, CONFIG.EMAILJS_TEMPLATE_ID, formData)
            .then(function() {
                showMessage('✅ Message sent! We will contact you within 24 hours.', 'success');
                form.reset();
            }, function(error) {
                console.error('EmailJS Error:', error);
                showMessage('❌ Send failed. Please use WhatsApp button.', 'error');
            });
    });
}

function showMessage(text, type) {
    const msg = document.getElementById('form-message');
    msg.textContent = text;
    msg.className = `p-4 rounded-xl border mb-6 form-message ${type === 'success' ? 'success' : 'error'}`;
    msg.classList.remove('hidden');
    
    if (type === 'success') {
        setTimeout(() => msg.classList.add('hidden'), 5000);
    }
}

// 4. WhatsApp buttons
function initWhatsApp() {
    document.querySelectorAll('[data-whatsapp]').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const message = encodeURIComponent('Hello Tech & Security IT Services!');
            const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}

// 5. Active navigation highlight
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

// AOS animations on load
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}

// Close mobile menu on outside click
document.addEventListener('click', function(e) {
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    const hamburger = document.querySelector('[data-hamburger]');
    
    if (mobileMenu && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
        closeMobileMenu();
    }
});

