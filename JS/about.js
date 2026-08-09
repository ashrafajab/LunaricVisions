// === about.js ===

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

// Hover effects
const interactiveElements = document.querySelectorAll('a, button, .project-card, .philosophy-card, .team-member-full');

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

// Smooth scroll for navigation
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      const offset = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Intersection Observer for animations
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

document.querySelectorAll('.timeline-item, .philosophy-card, .project-card, .team-member-full').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

// Parallax effect for hero orbs
const heroOrbs = document.querySelectorAll('.hero-orb, .hero-orb-2, .hero-orb-3');

window.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  
  heroOrbs.forEach((orb, index) => {
    const speed = (index + 1) * 10;
    const xOffset = (x - 0.5) * speed;
    const yOffset = (y - 0.5) * speed;
    orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
  });
});

// Animate stat numbers
const statNumbers = document.querySelectorAll('.stat-number');

const animateCounter = (el) => {
  const target = el.textContent;
  if (target === '∞') {
    el.textContent = '∞';
    return;
  }
  
  const targetNum = parseInt(target);
  let current = 0;
  const increment = targetNum / 60;
  const duration = 2000;
  const steps = 60;
  const stepTime = duration / steps;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= targetNum) {
      el.textContent = targetNum;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, stepTime);
};

// Trigger counter when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumber = entry.target;
      if (!statNumber.classList.contains('animated')) {
        statNumber.classList.add('animated');
        animateCounter(statNumber);
      }
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
  statsObserver.observe(stat);
});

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

console.log('◆ Lunaric Visions — About page crafted with obsession');