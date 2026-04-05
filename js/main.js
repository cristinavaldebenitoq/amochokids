// =============================================
// AMOCHO KIDS – main.js
// Interacciones y animaciones del sitio
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. FILTROS (videos, juegos, material) =====
  // Muestra u oculta tarjetas según la categoría seleccionada
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Marcar el botón activo
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Filtrar tarjetas de video
      document.querySelectorAll('.video-item').forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });

      // Filtrar juegos por edad
      document.querySelectorAll('.game-card').forEach(card => {
        const parent = card.closest('[data-age]');
        if (parent) {
          if (filter === 'all' || parent.dataset.age === filter) {
            parent.style.display = 'block';
          } else {
            parent.style.display = 'none';
          }
        }
      });

      // Filtrar material descargable
      document.querySelectorAll('.material-item').forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // ===== 2. ANIMACIÓN DE ENTRADA AL HACER SCROLL =====
  // Las tarjetas aparecen con un efecto suave al entrar en pantalla
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Solo se anima una vez
      }
    });
  }, observerOptions);

  // Elementos que se animan al entrar en pantalla
  const animTargets = document.querySelectorAll(
    '.card-section, .video-card, .song-card, .game-card, .material-card, .channel-card, .testimonio-card, .stat-card'
  );

  animTargets.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${index * 0.07}s, transform 0.5s ease ${index * 0.07}s`;
    observer.observe(el);
  });

  // Clase que activa la animación de entrada
  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    </style>
  `);

  // ===== 3. REPRODUCTOR DE CANCIONES (toggle play/pause) =====
  const playSongBtns = document.querySelectorAll('.play-song-btn');

  playSongBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.song-card');
      const wave = card.querySelector('.song-wave');
      const icon = btn.querySelector('i');
      const isPlaying = btn.classList.contains('playing');

      // Pausar todas las demás canciones
      playSongBtns.forEach(b => {
        b.classList.remove('playing');
        b.querySelector('i').className = 'bi bi-play-fill';
        const w = b.closest('.song-card').querySelector('.song-wave');
        w?.querySelectorAll('span').forEach(s => s.style.animationPlayState = 'paused');
      });

      // Activar o pausar la canción actual
      if (!isPlaying) {
        btn.classList.add('playing');
        icon.className = 'bi bi-pause-fill';
        if (wave) {
          wave.querySelectorAll('span').forEach(s => s.style.animationPlayState = 'running');
        }
      }
    });
  });

  // ===== 4. NAVBAR CON SOMBRA AL HACER SCROLL =====
  const navbar = document.querySelector('.navbar-custom');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.12)';
      } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
      }
    });
  }

  // ===== 5. FORMULARIO DE NEWSLETTER =====
  // Muestra un mensaje de confirmación al suscribirse
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput.value && emailInput.checkValidity()) {
        const btn = newsletterForm.querySelector('button');
        btn.textContent = '¡Gracias! 🐼';
        btn.disabled = true;
        emailInput.value = '';
        emailInput.disabled = true;

        // Restablecer el formulario después de 4 segundos
        setTimeout(() => {
          btn.textContent = '¡Suscribirme! 🐼';
          btn.disabled = false;
          emailInput.disabled = false;
        }, 4000);
      }
    });
  }

  // ===== 6. ACCESIBILIDAD – TECLADO EN VIDEOS =====
  // Permite activar el botón de reproducción con Enter o Espacio
  document.querySelectorAll('.play-overlay').forEach(overlay => {
    overlay.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        overlay.click();
      }
    });
  });

});
