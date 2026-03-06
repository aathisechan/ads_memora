// Enhanced scroll-triggered animations for business2 website

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

document.addEventListener('DOMContentLoaded', function() {
  // Header scroll effect
  const header = document.querySelector('.main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with animate-on-scroll class
  const animateElements = document.querySelectorAll('.animate-on-scroll, .service-card, .industry-card, .gallery-container img, .vm-item, .stat-item, .privacy-section-content');
  animateElements.forEach(el => {
    observer.observe(el);
  });

  // Add stagger animation to service cards
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Add stagger animation to industry cards
  const industryCards = document.querySelectorAll('.industry-card');
  industryCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Add stagger animation to gallery images
  const galleryImages = document.querySelectorAll('.gallery-container img');
  galleryImages.forEach((img, index) => {
    img.style.animationDelay = `${index * 0.05}s`;
    observer.observe(img);
  });

  // Add stagger animation to vision/mission items
  const vmItems = document.querySelectorAll('.vm-item');
  vmItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Removed parallax effect from hero sections as requested

  // Removed parallax effect from hero sections as requested

  // Add loading animation
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    // Trigger entrance animations
    document.querySelectorAll('.fade-in-on-load').forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animated');
      }, index * 100);
    });
  });

  // Animate numbers on scroll
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => {
    statsObserver.observe(stat);
  });

  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target')) || parseInt(element.textContent.replace(/\D/g, ''));
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 2500;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        // Format number with comma if needed
        let displayValue = Math.floor(current);
        if (element.hasAttribute('data-format') && element.getAttribute('data-format') === 'comma') {
          displayValue = displayValue.toLocaleString();
        }
        element.textContent = displayValue + suffix;
        requestAnimationFrame(updateCounter);
      } else {
        // Ensure final value is exact
        let finalValue = target;
        if (element.hasAttribute('data-format') && element.getAttribute('data-format') === 'comma') {
          finalValue = target.toLocaleString();
        } else {
          finalValue = target.toString();
        }
        element.textContent = finalValue + suffix;
      }
    };

    updateCounter();
  }

  // Text reveal animation
  const textRevealElements = document.querySelectorAll('.text-reveal');
  textRevealElements.forEach(el => {
    const text = el.textContent;
    el.innerHTML = '';
    text.split('').forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.animationDelay = `${index * 0.05}s`;
      span.classList.add('char-reveal');
      el.appendChild(span);
    });
  });

  // Mouse parallax effect for cards
  const parallaxCards = document.querySelectorAll('.parallax-card');
  parallaxCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  // Image slider functionality with enhanced transitions
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    let currentSlide = 0;
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
          setTimeout(() => slide.classList.add('active'), 50);
        }
      });
    }
    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }
    setInterval(nextSlide, 4000);
  }
});

