/* ============================================================
   PORTFOLIO - script.js
   Premium Interactive Features
   ============================================================ */

'use strict';

// ============================================================
// PAGE LOADER
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
      loader.classList.add('hidden');
    }
  }, 800);
});

// ============================================================
// NAVIGATION
// ============================================================
(function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navbar = document.querySelector('.navbar');

  if (!hamburger || !navLinks) return;

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Navbar scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });
})();

// ============================================================
// ACTIVE SECTION HIGHLIGHTING (Scroll Spy)
// ============================================================
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const mobileLabel = document.querySelector('.mobile-section-label');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const sectionLabels = {
    home: 'Home',
    about: 'About',
    services: 'What I Do',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
        // Update mobile section label
        if (mobileLabel) {
          mobileLabel.textContent = sectionLabels[id] || '';
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
})();

// ============================================================
// TYPING EFFECT
// ============================================================
(function initTypingEffect() {
  const typingElement = document.querySelector('.hero-typing');
  if (!typingElement) return;

  const phrases = [
    'Vibe Coder',
    'Full Stack Developer',
    'Data Analytics Enthusiast',
    'Innovation Explorer',
    'Always Learning',
    'Tech Builder'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    const cursor = typingElement.querySelector('.cursor') || (() => {
      const span = document.createElement('span');
      span.className = 'cursor';
      typingElement.appendChild(span);
      return span;
    })();

    if (isPaused) {
      isPaused = false;
      setTimeout(type, 2000);
      return;
    }

    if (!isDeleting) {
      // Typing
      typingElement.innerHTML = currentPhrase.substring(0, charIndex + 1);
      typingElement.appendChild(cursor);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        isPaused = true;
        setTimeout(type, 2500);
        return;
      }
      setTimeout(type, 80);
    } else {
      // Deleting
      typingElement.innerHTML = currentPhrase.substring(0, charIndex);
      typingElement.appendChild(cursor);
      charIndex--;

      if (charIndex < 0) {
        isDeleting = false;
        charIndex = 0;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
        return;
      }
      setTimeout(type, 40);
    }
  }

  // Start typing after loader
  setTimeout(type, 1500);
})();

// ============================================================
// SCROLL REVEAL ANIMATIONS (Intersection Observer)
// ============================================================
(function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (!revealElements.length) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add delay for staggered animation
        const delay = entry.target.dataset.delay || (index * 100);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
})();

// ============================================================
// BUTTON RIPPLE EFFECT
// ============================================================
(function initRippleEffect() {
  document.querySelectorAll('.ripple').forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255, 255, 255, 0.3)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple-anim 0.6s ease-out';
      ripple.style.pointerEvents = 'none';

      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();

// ============================================================
// CURSOR GLOW EFFECT
// ============================================================
(function initCursorGlow() {
  const cursorGlow = document.querySelector('.cursor-glow');
  if (!cursorGlow) return;

  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.left = `${mouseX}px`;
    cursorGlow.style.top = `${mouseY}px`;
    cursorGlow.classList.add('show');
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.classList.remove('show');
  });

  // Smooth follow
  let currentX = 0;
  let currentY = 0;

  function animateGlow() {
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;
    cursorGlow.style.left = `${currentX}px`;
    cursorGlow.style.top = `${currentY}px`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
})();

// ============================================================
// PARTICLE ANIMATION (Canvas)
// ============================================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;
  let mouseX = 0;
  let mouseY = 0;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.pulse = Math.random() * 0.02 + 0.01;
      this.pulseDirection = 1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Pulse opacity
      this.opacity += this.pulse * this.pulseDirection;
      if (this.opacity > 0.6 || this.opacity < 0.05) {
        this.pulseDirection *= -1;
      }

      // Mouse interaction
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        this.x += dx * force * 0.02;
        this.y += dy * force * 0.02;
      }

      // Wrap around
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
ctx.fillStyle = `rgba(255, 46, 46, ${this.opacity})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
ctx.fillStyle = `rgba(255, 46, 46, ${this.opacity * 0.1})`;
      ctx.fill();
    }
  }

  // Create particles
  const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
ctx.strokeStyle = `rgba(255, 46, 46, ${0.05 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    connectParticles();
    animationId = requestAnimationFrame(animateParticles);
  }

  // Track mouse for particle interaction
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  animateParticles();

  // Cleanup
  window.addEventListener('beforeunload', () => {
    if (animationId) cancelAnimationFrame(animationId);
  });
})();

// ============================================================
// BACK TO TOP BUTTON
// ============================================================
(function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================
(function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${scrollPercent}%`;
  });
})();

// ============================================================
// SKILLS PROGRESS BAR ANIMATION
// ============================================================
(function initSkillBars() {
  const skillCards = document.querySelectorAll('.skill-card');

  if (!skillCards.length) return;

  const observerOptions = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) {
          const width = fill.getAttribute('data-width') || fill.style.width || '85';
          setTimeout(() => {
            fill.style.width = width + '%';
          }, 200);
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  skillCards.forEach(card => observer.observe(card));
})();

// ============================================================
// SMOOTH SCROLL NAVIGATION (Enhancement)
// ============================================================
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        const offset = 80; // Navbar height
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

// ============================================================
// CONTACT FORM HANDLING
// ============================================================
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

// Get form data
    const formData = new FormData(this);

    // Simple validation
    let isValid = true;
    this.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        isValid = false;
        field.style.borderColor = '#ef4444';
      } else {
        field.style.borderColor = '';
      }
    });

    if (!isValid) return;

    // Send the contact form data
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    // Helper to reset button after submission
    function resetButton() {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();
    }

    // Primary: PHP mail handler (sends directly to hibanoushadvillan@gmail.com)
    var data = new URLSearchParams(formData);

    fetch('contact.php', {
      method: 'POST',
      body: data,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }).then(function (response) {
      return response.json().catch(function () {
        throw new Error('Invalid server response');
      });
    }).then(function (result) {
      if (result.success) {
        submitBtn.innerHTML = '&#10003; Message Sent!';
      } else {
        submitBtn.innerHTML = '&#10007; Send Failed';
      }
      setTimeout(resetButton, 3000);
    }).catch(function () {
      // Fallback: Formspree (ensure the Formspree form forwards to hibanoushadvillan@gmail.com)
      var formspreeUrl = 'https://formspree.io/f/xovepajk';
      return fetch(formspreeUrl, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      }).then(function () {
        submitBtn.innerHTML = '&#10003; Message Sent!';
        setTimeout(resetButton, 3000);
      }).catch(function () {
        submitBtn.innerHTML = '&#10007; Send Failed';
        setTimeout(resetButton, 3000);
      });
    });
  });
})();

// ============================================================
// PARALLAX EFFECT ON HERO
// ============================================================
(function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      const heroContent = hero.querySelector('.hero-content');
      const heroImage = hero.querySelector('.hero-image-wrapper');
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
      }
      if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.08}px)`;
      }
    }
  });
})();

// ============================================================
// ANIMATED SECTION HEADINGS
// ============================================================
(function initAnimatedHeadings() {
  document.querySelectorAll('.section-heading').forEach((heading, index) => {
    heading.classList.add('reveal');
    heading.style.transitionDelay = `${index * 100}ms`;
    // Ensure headings become visible (the scroll-reveal observer already ran,
    // so add .visible directly to avoid them staying hidden)
    setTimeout(() => heading.classList.add('visible'), index * 100 + 100);
  });

  document.querySelectorAll('.section-subtitle').forEach((subtitle, index) => {
    subtitle.classList.add('reveal');
    subtitle.style.transitionDelay = `${index * 100 + 150}ms`;
    setTimeout(() => subtitle.classList.add('visible'), index * 100 + 250);
  });
})();

// ============================================================
// PROFILE IMAGE HOVER EFFECT
// ============================================================
(function initProfileHover() {
  const frame = document.querySelector('.hero-image-frame');
  if (!frame) return;

  frame.addEventListener('mousemove', (e) => {
    const rect = frame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });

  frame.addEventListener('mouseleave', () => {
    frame.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  });
})();

// ============================================================
// RANDOM GLOW SPARKLES
// ============================================================
(function initSparkles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
      position: absolute;
      width: 4px;
      height: 4px;
background: var(--accent-light, #FF7A7A);
      border-radius: 50%;
      pointer-events: none;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      box-shadow: 0 0 6px var(--accent-primary, #FF2E2E);
      animation: sparkle-fade ${1.5 + Math.random() * 2}s ease-out forwards;
    `;
    hero.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3000);
  }

  // Periodically create sparkles
  setInterval(createSparkle, 2000);
})();

// Add sparkle keyframe if not already in CSS
(function ensureSparkleKeyframe() {
  if (!document.getElementById('sparkle-keyframe')) {
    const style = document.createElement('style');
    style.id = 'sparkle-keyframe';
    style.textContent = `
      @keyframes sparkle-fade {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0) translateY(-30px); }
      }
    `;
    document.head.appendChild(style);
  }
})();

// ============================================================
// PROJECT LINK HANDLING (direct navigation - access request removed)
// ============================================================
(function initProjectAccess() {
  // Project links now navigate directly (default browser behavior)
})();

console.log('%c&#128640; Portfolio Website Loaded', 'color: #FF2E2E; font-size: 16px; font-weight: bold;');
console.log('%cDesigned with &#10084;&#65039; using Pure HTML, CSS & JavaScript', 'color: #FF7A7A; font-size: 12px;');

