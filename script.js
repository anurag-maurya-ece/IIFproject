// Navbar functionality
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Schedule tabs functionality
const tabButtons = document.querySelectorAll('.tab-button');
const scheduleDays = document.querySelectorAll('.schedule-day');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and days
        tabButtons.forEach(btn => btn.classList.remove('active'));
        scheduleDays.forEach(day => day.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding day
        const dayId = button.getAttribute('data-day');
        document.getElementById(dayId).classList.add('active');
    });
});

// Form validation
const registrationForm = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

// Validation functions
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return nameRegex.test(name.trim());
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

function validatePhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
}

function showError(inputId, message) {
    const errorElement = document.getElementById(inputId + 'Error');
    errorElement.textContent = message;
    document.getElementById(inputId).style.borderColor = '#ff6b6b';
}

function clearError(inputId) {
    const errorElement = document.getElementById(inputId + 'Error');
    errorElement.textContent = '';
    document.getElementById(inputId).style.borderColor = 'rgba(255, 255, 255, 0.2)';
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(error => {
        error.textContent = '';
    });
    
    const inputs = document.querySelectorAll('.form-group input, .form-group select');
    inputs.forEach(input => {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    });
}

// Real-time validation
document.getElementById('firstName').addEventListener('blur', function() {
    if (!validateName(this.value)) {
        showError('firstName', 'Please enter a valid first name (2-50 characters, letters only)');
    } else {
        clearError('firstName');
    }
});

document.getElementById('lastName').addEventListener('blur', function() {
    if (!validateName(this.value)) {
        showError('lastName', 'Please enter a valid last name (2-50 characters, letters only)');
    } else {
        clearError('lastName');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    if (!validateEmail(this.value)) {
        showError('email', 'Please enter a valid email address');
    } else {
        clearError('email');
    }
});

document.getElementById('phone').addEventListener('blur', function() {
    if (!validatePhone(this.value)) {
        showError('phone', 'Please enter a valid 10-digit Indian mobile number');
    } else {
        clearError('phone');
    }
});

document.getElementById('university').addEventListener('blur', function() {
    if (this.value.trim().length < 2) {
        showError('university', 'Please enter your university/college name');
    } else {
        clearError('university');
    }
});

document.getElementById('year').addEventListener('change', function() {
    if (this.value === '') {
        showError('year', 'Please select your year of study');
    } else {
        clearError('year');
    }
});

// Form submission
registrationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    clearAllErrors();
    
    let isValid = true;
    
    // Validate first name
    const firstName = document.getElementById('firstName').value;
    if (!validateName(firstName)) {
        showError('firstName', 'Please enter a valid first name (2-50 characters, letters only)');
        isValid = false;
    }
    
    // Validate last name
    const lastName = document.getElementById('lastName').value;
    if (!validateName(lastName)) {
        showError('lastName', 'Please enter a valid last name (2-50 characters, letters only)');
        isValid = false;
    }
    
    // Validate email
    const email = document.getElementById('email').value;
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone').value;
    if (!validatePhone(phone)) {
        showError('phone', 'Please enter a valid 10-digit Indian mobile number');
        isValid = false;
    }
    
    // Validate university
    const university = document.getElementById('university').value;
    if (university.trim().length < 2) {
        showError('university', 'Please enter your university/college name');
        isValid = false;
    }
    
    // Validate year
    const year = document.getElementById('year').value;
    if (year === '') {
        showError('year', 'Please select your year of study');
        isValid = false;
    }
    
    // Validate events selection
    const eventsCheckboxes = document.querySelectorAll('input[name="events"]:checked');
    if (eventsCheckboxes.length === 0) {
        showError('events', 'Please select at least one event');
        isValid = false;
    }
    
    // Validate terms and conditions
    const terms = document.getElementById('terms');
    if (!terms.checked) {
        showError('terms', 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        // Hide form and show success message
        registrationForm.style.display = 'none';
        successMessage.classList.add('show');
        
        // Log form data (in a real application, this would be sent to a server)
        const formData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            university: university,
            year: year,
            events: Array.from(eventsCheckboxes).map(cb => cb.value),
            timestamp: new Date().toISOString()
        };
        
        console.log('Registration Data:', formData);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Optional: Reset after 5 seconds to allow another registration
        setTimeout(() => {
            registrationForm.reset();
            registrationForm.style.display = 'block';
            successMessage.classList.remove('show');
            clearAllErrors();
        }, 10000);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.event-card, .stat-card, .timeline-item, .contact-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}