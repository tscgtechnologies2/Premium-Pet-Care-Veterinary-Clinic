/* ----------------------------------------------------
   Premium Pet Care / Veterinary Clinic - Logic
   Handling Scroll, Animations, FAQ, Menu, Forms
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 2. Header Scroll Effect
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled

  // 3. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 4. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const headerBtn = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    headerBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all open FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-body').style.maxHeight = null;
      });

      // Toggle current FAQ
      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // 5. Booking Form Submission Interceptor
  const bookingForm = document.getElementById('booking-form');
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (bookingForm && successModal && modalCloseBtn) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic field validation check
      const petName = document.getElementById('pet-name').value.trim();
      const ownerName = document.getElementById('owner-name').value.trim();
      const preferredDate = document.getElementById('preferred-date').value;
      const species = document.getElementById('pet-species').value;
      const concern = document.getElementById('concern-type').value;

      if (!petName || !ownerName || !preferredDate || !species || !concern) {
        alert('Please fill in all required fields.');
        return;
      }

      // Display the custom feedback modal
      successModal.classList.add('active');
      
      // Reset the form values
      bookingForm.reset();
    });

    // Close the Success Modal
    modalCloseBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });

    // Close modal when clicking outside contents
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
      }
    });
  }

  // 6. Navigation Link Active Scroll Tracker
  const sections = document.querySelectorAll('section[id]');
  const activeNavTracker = () => {
    const scrollPosition = window.scrollY + 200; // offset for nav height

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

      if (navLink) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  };
  window.addEventListener('scroll', activeNavTracker);
  activeNavTracker(); // Run once at start
});
