document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Dynamic Scroll Header State Handler
  // ==========================================
  const navbar = document.getElementById('navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Run on load to set initial state in case page was refreshed scrolled down
  handleScroll();
  window.addEventListener('scroll', handleScroll);

  // ==========================================
  // 2. Active Page Link Highlighter
  // ==========================================
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname;
  const currentFilename = currentPath.substring(currentPath.lastIndexOf('/') + 1);

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    link.classList.remove('active');
    
    // Check if link matches current filename or path
    if (currentFilename === linkHref || 
        (currentFilename === '' && linkHref === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ==========================================
  // 3. Mobile Hamburger Menu Drawer Toggle
  // ==========================================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const hamburgerSvg = document.getElementById('hamburger-svg');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      
      // Animate Hamburger icon (transform lines to 'X' and back)
      if (navMenu.classList.contains('open')) {
        // Toggle into an X
        hamburgerSvg.innerHTML = `
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        `;
      } else {
        // Back to 3 lines
        hamburgerSvg.innerHTML = `
          <line x1="4" y1="6" x2="20" y2="6"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="18" x2="20" y2="18"></line>
        `;
      }
    });

    // Close mobile menu when clicking outside of it
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburgerSvg.innerHTML = `
          <line x1="4" y1="6" x2="20" y2="6"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="18" x2="20" y2="18"></line>
        `;
      }
    });
  }

  // ==========================================
  // 4. Interactive Courses Category Filter
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  const filterCourses = (category) => {
    courseCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      
      // Animate fade out
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      
      setTimeout(() => {
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          // Force layout recalculation for transition
          card.offsetHeight; 
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.display = 'none';
        }
      }, 200);
    });

    // Update active button state
    filterButtons.forEach(btn => {
      if (btn.getAttribute('data-filter') === category) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  };

  if (filterButtons.length > 0 && courseCards.length > 0) {
    // Add event listeners to filter buttons
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const selectedFilter = button.getAttribute('data-filter');
        filterCourses(selectedFilter);
      });
    });

    // Support query parameters (e.g. ?filter=frontend)
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam) {
      filterCourses(filterParam);
    }
  }

  // ==========================================
  // 5. Contact Form Simulation & Alert Handler
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const successAlert = document.getElementById('form-success-alert');

  if (contactForm && successAlert) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      // Simulate sending state
      submitBtn.textContent = 'Sending Message...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        // Success state
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        
        successAlert.style.display = 'block';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }

  // ==========================================
  // 6. Testimonial Drag-to-Scroll Support
  // ==========================================
  const testimonialContainer = document.querySelector('.testimonial-container');
  
  if (testimonialContainer) {
    let isDown = false;
    let startX;
    let scrollLeft;

    testimonialContainer.addEventListener('mousedown', (e) => {
      isDown = true;
      testimonialContainer.style.cursor = 'grabbing';
      startX = e.pageX - testimonialContainer.offsetLeft;
      scrollLeft = testimonialContainer.scrollLeft;
    });

    testimonialContainer.addEventListener('mouseleave', () => {
      isDown = false;
      testimonialContainer.style.cursor = 'grab';
    });

    testimonialContainer.addEventListener('mouseup', () => {
      isDown = false;
      testimonialContainer.style.cursor = 'grab';
    });

    testimonialContainer.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - testimonialContainer.offsetLeft;
      const walk = (x - startX) * 1.5; // scroll speed multiplier
      testimonialContainer.scrollLeft = scrollLeft - walk;
    });

    // Set initial cursor style
    testimonialContainer.style.cursor = 'grab';
  }
});
