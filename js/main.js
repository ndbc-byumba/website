// Main.js - Interactivité pour le site web prototype de Groupe Scolaire Notre Dame du Bon Conseil
// Technologies autorisées: HTML5, CSS3 vanilla, JavaScript vanilla
// Fonctionne hors ligne - pas de dépendances externes

document.addEventListener('DOMContentLoaded', function() {
  // Mobile navigation toggle
  const navbar = document.querySelector('.navbar');
  let menuOpen = false;

  function toggleMenu() {
    menuOpen = !menuOpen;
    const links = document.querySelector('.navbar-links');

    if (menuOpen) {
      links.style.display = 'block';
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.width: '100%';
      links.style.background: 'var(--background)';
      links.style.flexDirection: 'column';
      links.style.padding: '1rem';
      links.style.gap: '1rem';
    } else {
      links.style.display = 'none';
    }
  }

  // Create mobile menu button
  const menuBtn = document.createElement('button');
  menuBtn.className = 'mobile-menu-btn';
  menuBtn.setAttribute('aria-label', 'Menu principal');
  menuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  menuBtn.addEventListener('click', toggleMenu);

  // Insert menu button before links in desktop or as navbar action
  const navContainer = navbar.querySelector('.navbar-container');
  if (navContainer && window.innerWidth < 768) {
    navContainer.insertBefore(menuBtn, navbar.querySelector('.navbar-links'));
  }

  // Close mobile menu on link click
  const links = document.querySelectorAll('.navbar-links a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (menuOpen) {
        toggleMenu();
      }
    });
  });

  // Sticky navigation background change on scroll
  const hero = document.querySelector('.hero');
  if (hero) {
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down - hide navbar or reduce height
        navbar.style.top = '-80px';
      } else {
        // Scrolling up - show navbar
        navbar.style.top = '0';
      }
      lastScroll = currentScroll <= 0 ? 0 : currentScroll;
    }, { passive: true });
  }

  // Scroll reveal animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(function(section) {
      section.style.opacity = '0';
      section.style.transform = 'translateY(20px)';
      section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(section);
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Form submission feedback
  const admissionForm = document.querySelector('.admissions-form form');
  if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(this);
      const submitBtn = this.querySelector('button[type="submit"]');

      if (submitBtn) {
        submitBtn.textContent = 'Message envoyé !';
        submitBtn.style.background = 'var(--success)';
      }

      // Reset after 3 seconds
      setTimeout(function() {
        admissionForm.reset();
        if (submitBtn) {
          submitBtn.textContent = 'Envoyer';
          submitBtn.style.background = '';
        }
      }, 3000);
    });
  }

  // Active navigation link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-links a');

  function updateActiveNav() {
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos > sectionTop && scrollPos <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav(); // Initial call
});