document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation Scroll Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Hamburger Menu ---
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('nav');
  
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    nav.classList.toggle('active');
  });

  // Close mobile menu when links are clicked
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      nav.classList.remove('active');
    });
  });

  // --- Scroll Spy for Navigation Active State ---
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav ul li a');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // --- Portfolio Dynamic Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || filterValue === itemCategory) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300); // match transition speed
        }
      });
    });
  });

  // --- Portfolio Image Lightbox ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxTitle = lightbox.querySelector('.lightbox-title');
  const lightboxTag = lightbox.querySelector('.lightbox-tag');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const zoomButtons = document.querySelectorAll('.btn-zoom, .thumbnail-container');

  zoomButtons.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      
      // If thumbnail container was clicked, prevent double action from overlay
      let targetItem = trigger.closest('.portfolio-item');
      if (!targetItem) return;

      const imgElement = targetItem.querySelector('.thumbnail-container img');
      const titleText = targetItem.querySelector('.item-title, .item-title-static').textContent;
      const categoryText = targetItem.querySelector('.item-category, .item-category-static').textContent;
      
      lightboxImg.src = imgElement.src;
      lightboxTitle.textContent = titleText;
      lightboxTag.textContent = categoryText;
      
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // stop page scrolling
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // restore page scrolling
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  // --- Contact Form Handling ---
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      showFormMessage('Please fill in all fields.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showFormMessage('Please enter a valid email address.', 'error');
      return;
    }

    // Success response simulation
    showFormMessage('Sending message...', 'success');
    
    // Simulate API delay
    setTimeout(() => {
      showFormMessage('🚀 Thank you! Your message has been sent successfully. Priya will get in touch with you shortly!', 'success');
      contactForm.reset();
    }, 1500);
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
  }
});
