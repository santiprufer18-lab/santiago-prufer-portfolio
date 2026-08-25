document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Typing Effect
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'Desarrollador de Software',
    'Creador de Soluciones Web',
    'Entusiasta de la Tecnología',
    'Apasionado por el Clean Code'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }
  typeEffect();

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 3. Contact Form Submission Handler
  window.handleContactSubmit = function() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const feedback = document.getElementById('formFeedback');

    if (!name || !email || !message) return;

    feedback.style.color = 'var(--accent-cyan)';
    feedback.textContent = 'Enviando mensaje...';

    setTimeout(() => {
      feedback.style.color = '#10b981';
      feedback.textContent = '¡Gracias ' + name + '! Tu mensaje ha sido simulado y enviado con éxito.';
      document.getElementById('contactForm').reset();

      setTimeout(() => {
        feedback.textContent = '';
      }, 5000);
    }, 1000);
  };
});
