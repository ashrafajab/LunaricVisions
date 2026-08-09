// === contact.js ===

// Preloader
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 1500);
});

// Custom cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

document.addEventListener('mousemove', (e) => {
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
  
  cursorOutline.style.left = e.clientX + 'px';
  cursorOutline.style.top = e.clientY + 'px';
});

document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity = '0';
  cursorOutline.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity = '1';
  cursorOutline.style.opacity = '1';
});

// Hover effects for interactive elements
const interactiveElements = document.querySelectorAll('a, button, .contact-method, .faq-question, .process-step');

interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '50px';
    cursorOutline.style.height = '50px';
    cursorOutline.style.borderColor = 'rgba(201, 168, 124, 0.5)';
  });
  
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '35px';
    cursorOutline.style.height = '35px';
    cursorOutline.style.borderColor = 'rgba(201, 168, 124, 0.3)';
  });
});

// Header scroll
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 50) {
    header.style.padding = '16px 60px';
    header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
  } else {
    header.style.padding = '32px 60px';
    header.style.backgroundColor = 'rgba(10, 10, 10, 0.92)';
  }
});

// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href;
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const offset = 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', () => {
    // Close all other items
    faqItems.forEach(otherItem => {
      if (otherItem !== item && otherItem.classList.contains('active')) {
        otherItem.classList.remove('active');
      }
    });
    
    // Toggle this item
    item.classList.toggle('active');
  });
});

// Form validation and submission
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const projectType = document.getElementById('projectType');
    const budget = document.getElementById('budget');
    const message = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const projectTypeError = document.getElementById('projectTypeError');
    const budgetError = document.getElementById('budgetError');
    const messageError = document.getElementById('messageError');
    
    let isValid = true;
    
    // Validate Name
    if (!name.value.trim()) {
      name.classList.add('error');
      nameError.classList.add('show');
      isValid = false;
    } else {
      name.classList.remove('error');
      nameError.classList.remove('show');
    }
    
    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      email.classList.add('error');
      emailError.classList.add('show');
      isValid = false;
    } else {
      email.classList.remove('error');
      emailError.classList.remove('show');
    }
    
    // Validate Project Type
    if (!projectType.value) {
      projectType.classList.add('error');
      projectTypeError.classList.add('show');
      isValid = false;
    } else {
      projectType.classList.remove('error');
      projectTypeError.classList.remove('show');
    }
    
    // Validate Budget
    if (!budget.value) {
      budget.classList.add('error');
      budgetError.classList.add('show');
      isValid = false;
    } else {
      budget.classList.remove('error');
      budgetError.classList.remove('show');
    }
    
    // Validate Message
    if (!message.value.trim()) {
      message.classList.add('error');
      messageError.classList.add('show');
      isValid = false;
    } else {
      message.classList.remove('error');
      messageError.classList.remove('show');
    }
    
    if (!isValid) {
      return;
    }
    
    // Success - send email via mailto
    const submitBtn = form.querySelector('.submit-button');
    const originalText = submitBtn.innerHTML;
    const successMessage = document.getElementById('successMessage');
    
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.style.opacity = '0.7';
    
    // Build mailto link
    const company = document.getElementById('company').value;
    const mailtoLink = `mailto:lunaricvisions@gmail.com?subject=Project Inquiry from ${name.value.trim()}&body=Name: ${name.value.trim()}%0AEmail: ${email.value.trim()}%0ACompany: ${company.trim() || 'Not provided'}%0AProject Type: ${projectType.options[projectType.selectedIndex].text}%0ABudget: ${budget.options[budget.selectedIndex].text}%0A%0AMessage:%0A${message.value.trim()}`;
    
    setTimeout(() => {
      window.location.href = mailtoLink;
      
      submitBtn.innerHTML = '<span>✓ Sent!</span>';
      submitBtn.style.backgroundColor = 'rgba(201, 168, 124, 0.1)';
      submitBtn.style.borderColor = 'var(--accent-gold)';
      
      successMessage.classList.add('show');
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
        submitBtn.style.opacity = '1';
        form.reset();
      }, 4000);
    }, 1500);
  });
  
  // Real-time validation on blur
  const formInputs = form.querySelectorAll('.form-input, .form-select, .form-textarea');
  
  formInputs.forEach(input => {
    input.addEventListener('blur', function() {
      if (this.value.trim()) {
        this.classList.remove('error');
        const errorId = this.id + 'Error';
        const errorEl = document.getElementById(errorId);
        if (errorEl) {
          errorEl.classList.remove('show');
        }
      }
    });
  });
}

// Schedule Call button
const scheduleBtn = document.getElementById('scheduleCall');

if (scheduleBtn) {
  scheduleBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const mailtoLink = 'mailto:lunaricvisions@gmail.com?subject=Discovery Call Request&body=Hi Lunaric Visions team,%0A%0AI would like to schedule a discovery call to discuss my project. Please let me know your availability.%0A%0AThank you!';
    window.location.href = mailtoLink;
  });
}

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '100%';
      nav.style.left = '0';
      nav.style.width = '100%';
      nav.style.background = 'rgba(10, 10, 10, 0.98)';
      nav.style.padding = '30px';
      nav.style.gap = '20px';
      nav.style.borderBottom = '1px solid var(--border-color)';
    }
  });
}

console.log('◆ Lunaric Visions — Crafted with obsession by Ashraf, Reina & Mouhammad');