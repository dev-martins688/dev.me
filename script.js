/* ============================================
   DEV MARTINS PORTFOLIO — SCRIPT.JS
   All interactive features & animations
   ============================================ */

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2200);
});

document.body.style.overflow = 'hidden';


// ===== PARTICLE CANVAS (HERO BACKGROUND) =====
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particles = [];
  let mouse = { x: null, y: null };
  let frame = 0;

  if (prefersReducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    buildParticles();
  }

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
      this.size = Math.random() * 2 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '#00d4ff' : '#7b2fff';
      this.pulse = Math.random() * Math.PI * 2;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
      if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;

      // Subtle repulsion from mouse
      if (mouse.x && mouse.y) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          this.x += (dx / Math.max(dist, 1)) * force * 2.2;
          this.y += (dy / Math.max(dist, 1)) * force * 2.2;
        }
      }
    }
    draw() {
      ctx.beginPath();
      const shimmer = Math.sin(frame * 0.025 + this.pulse) * 0.35 + 0.65;
      ctx.arc(this.x, this.y, this.size * shimmer, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function buildParticles() {
    const count = Math.min(55, Math.max(24, Math.floor((window.innerWidth * window.innerHeight) / 26000)));
    particles = Array.from({ length: count }, () => new Particle());
  }


  function animate() {
    frame++;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);
  animate();
})();


// ===== HERO DEPTH TILT =====
(function initHeroTilt() {
  const hero = document.getElementById('hero');
  const content = document.querySelector('.hero-content');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!hero || !content || prefersReducedMotion) return;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    content.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateZ(0)`;
  });

  hero.addEventListener('mouseleave', () => {
    content.style.transform = '';
  });
})();


// ===== TYPING TEXT EFFECT =====
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Web Developer',
    'Cybersecurity Student',
    'Mobile Video Editor',
    'UI/UX Designer',
    'Frontend Developer',
    'Creative Technologist'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let pauseTimer = null;

  function type() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        pauseTimer = setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(type, deleting ? 55 : 90);
  }

  setTimeout(type, 1000);
})();


// ===== NAVBAR =====
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('.nav-link');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link on scroll
    updateActiveLink();
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close nav when link clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Active section detection
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
})();


// ===== THEME TOGGLE =====
(function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const body = document.body;

  // Restore saved theme
  const saved = localStorage.getItem('dm-theme');
  if (saved === 'light') {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    icon.className = 'fas fa-moon';
  }

  toggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
      body.classList.replace('dark-mode', 'light-mode');
      icon.className = 'fas fa-moon';
      localStorage.setItem('dm-theme', 'light');
    } else {
      body.classList.replace('light-mode', 'dark-mode');
      icon.className = 'fas fa-sun';
      localStorage.setItem('dm-theme', 'dark');
    }
  });
})();


// ===== SCROLL ANIMATIONS (Custom AOS) =====
(function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for grid children
        const delay = entry.target.closest('.skills-grid, .services-grid, .portfolio-grid, .stats-grid')
          ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
          : 0;

        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
})();


// ===== SKILL BARS ANIMATION =====
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));
})();


// ===== STATS COUNTER =====
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 1800;
        const step = Math.max(1, Math.floor(target / (duration / 16)));
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current;
        }, 16);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


// ===== PORTFOLIO FILTER =====
(function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();


// ===== PROJECT COMING SOON MESSAGE =====
(function initProjectComingSoon() {
  const grid = document.getElementById('portfolioGrid');
  const cvBtn = document.getElementById('cvBtn');
  const toast = document.getElementById('siteToast');
  const toastIcon = document.getElementById('toastIcon');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer;

  if (!toast || !toastIcon || !toastTitle || !toastMessage) return;

  grid?.addEventListener('click', e => {
    const card = e.target.closest('.project-card');
    if (!card || !grid.contains(card)) return;

    e.preventDefault();
    showToast({
      icon: 'fas fa-hammer',
      title: 'Project coming soon',
      message: "I'm still working on this. Please check back soon."
    });
  });

  cvBtn?.addEventListener('click', e => {
    e.preventDefault();
    showToast({
      icon: 'fas fa-file-lines',
      title: 'CV coming soon',
      message: "I'm still preparing my CV. It will be available soon."
    });
  });

  function showToast({ icon, title, message }) {
    clearTimeout(toastTimer);
    toastIcon.className = icon;
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
})();



// ===== BACK TO TOP =====
(function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


// ===== CONTACT FORM (EmailJS placeholder) =====
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const subject = document.getElementById('subject').value.trim();

    if (!name || !email || !subject) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    /*
    ============================================================
    TO ENABLE EMAILJS:
    1. Sign up at https://www.emailjs.com
    2. Create a service and template
    3. Replace YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, YOUR_TEMPLATE_ID
    4. Uncomment the EmailJS lines below and comment out the mock
    ============================================================
    */

    // Mock send (replace with real EmailJS call):
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY')
    //   .then(() => { ... })
    //   .catch(() => { ... });

    // Simulated response (REMOVE when EmailJS is configured)
    await new Promise(resolve => setTimeout(resolve, 1500));
    showStatus('Request sent! I\'ll reply within 24 hours.', 'success');
    form.reset();

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Request';
    }, 2000);
  });

  function showStatus(msg, type) {
    status.textContent = msg;
    status.className = 'form-status ' + type;
    setTimeout(() => { status.className = 'form-status'; }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
})();


// ===== CURRENT YEAR IN FOOTER =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ===== SMOOTH HOVER GLOW ON SERVICE CARDS =====
(function initCardGlow() {
  document.querySelectorAll('.service-card, .project-card, .stat-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,212,255,0.08), var(--bg-card) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
})();
