document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // DYNAMIC NAVBAR SCROLLING STATE
  // ==========================================================================
  const navbar = document.getElementById('mainNavbar');
  
  const handleNavbarScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Run on load and on scroll
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll);

  // Close responsive navbar collapse when a link is clicked
  const navLinksList = document.querySelectorAll('.navbar-nav .nav-link:not(.btn-nav)');
  const menuToggle = document.getElementById('navbarNav');
  const bsCollapse = menuToggle ? new bootstrap.Collapse(menuToggle, { toggle: false }) : null;

  navLinksList.forEach((link) => {
    link.addEventListener('click', () => {
      if (bsCollapse && window.innerWidth < 992 && menuToggle.classList.contains('show')) {
        bsCollapse.hide();
      }
    });
  });

  // ==========================================================================
  // INTERSECTION OBSERVER FOR SCROLL REVEAL
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, we don't need to track it anymore
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // viewport
    threshold: 0.1, // trigger early when 10% visible
    rootMargin: '0px 0px -50px 0px' // adjust for offset trigger
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================================================
  // CARD MOUSE SPOTLIGHT EFFECT
  // ==========================================================================
  const cards = document.querySelectorAll('.team-card, .project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      // Calculate mouse coordinates relative to the card bounds
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Update custom CSS properties dynamically
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });

  // ==========================================================================
  // ACTIVE NAVIGATION LINK HIGHLIGHT (CUSTOM SCROLLSPY)
  // ==========================================================================
  const sections = document.querySelectorAll('header[id], section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const scrollspyCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const scrollspyObserver = new IntersectionObserver(scrollspyCallback, {
    root: null,
    threshold: 0.35, // Element should occupy at least 35% of the viewport to activate
    rootMargin: '-20% 0px -40% 0px' // Shrink vertical target area to avoid double triggers
  });

  sections.forEach(section => {
    scrollspyObserver.observe(section);
  });

});
