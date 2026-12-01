document.addEventListener('DOMContentLoaded', () => {
  // 1. Barra de progreso de lectura + fondo de header al hacer scroll
  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    if (scrollTop > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link, .nav .btn');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });

  // 3. Aparición suave al hacer scroll (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 4. Filtro de sesiones por modalidad (Online / Presencial)
  const modeButtons = document.querySelectorAll('.mode-btn');
  const sessionCards = document.querySelectorAll('.session-card');

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedMode = btn.getAttribute('data-mode');

      sessionCards.forEach((card) => {
        const modes = card.getAttribute('data-modes');
        if (selectedMode === 'all' || modes.includes(selectedMode)) {
          card.classList.remove('hidden-by-filter');
        } else {
          card.classList.add('hidden-by-filter');
        }
      });
    });
  });

  // 5. Seleccionar sesión y llevar al formulario de reserva
  const selectButtons = document.querySelectorAll('.select-session');
  const sesionInput = document.getElementById('sesionElegida');
  const bookingSection = document.getElementById('reserva');

  selectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sessionName = btn.getAttribute('data-session');
      sesionInput.value = sessionName;
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 6. Simulación de envío de reserva
  const bookingForm = document.getElementById('bookingForm');
  const bookingFeedback = document.getElementById('bookingFeedback');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const sesion = sesionInput.value.trim();

    bookingFeedback.textContent = `Gracias, ${nombre}. Tu solicitud para "${sesion}" quedó registrada. Valeria te contactará para confirmar horario.`;
    bookingForm.reset();
    sesionInput.value = sesion;
  });
});