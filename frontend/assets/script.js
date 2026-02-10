document.addEventListener('DOMContentLoaded', () => {

  /* ===================== СЛАЙДЕР ===================== */

  const sliderImages = [
    {
      src: "assets/images/kitchen.jpg",
      title: "Кухни на заказ",
      desc: "Индивидуальные решения для вашей кухни"
    },
    {
      src: "assets/images/wardrobe.jpg",
      title: "Шкафы и гардеробные",
      desc: "Системы хранения любой сложности"
    },
    {
      src: "assets/images/wall.jpg",
      title: "Стенки и стеллажи",
      desc: "Функциональная мебель для гостиной"
    },
    {
      src: "assets/images/bedroom.jpg",
      title: "Спальни",
      desc: "Уютные спальни на заказ"
    },
    {
      src: "assets/images/kids.jpg",
      title: "Детские комнаты",
      desc: "Безопасная мебель для детей"
    },
    {
      src: "assets/images/hall.jpg",
      title: "Прихожие",
      desc: "Практичные решения для дома"
    },
    {
      src: "assets/images/fittings.jpg",
      title: "Фурнитура",
      desc: "Качественные комплектующие"
    }
  ];

  const slider = document.querySelector('.slider');
  if (slider) {

    let currentIndex = 0;
    let autoSlideInterval;

    const img = document.getElementById('sliderImg');
    const title = document.getElementById('sliderText');
    const desc = document.querySelector('.slider__description');
    const current = document.getElementById('currentSlide');
    const total = document.getElementById('totalSlides');
    const indicators = document.getElementById('sliderIndicators');

    total.textContent = sliderImages.length;

    function renderIndicators() {
      indicators.innerHTML = '';
      sliderImages.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(i));
        indicators.appendChild(dot);
      });
    }

    function updateSlider() {
      img.style.opacity = '0';

      setTimeout(() => {
        img.src = sliderImages[currentIndex].src;
        title.textContent = sliderImages[currentIndex].title;
        desc.textContent = sliderImages[currentIndex].desc;
        current.textContent = currentIndex + 1;

        document.querySelectorAll('.slider-dot').forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });

        img.style.opacity = '1';
      }, 300);
    }

    function changeSlide(step = 1) {
      currentIndex = (currentIndex + step + sliderImages.length) % sliderImages.length;
      updateSlider();
    }

    function goToSlide(index) {
      currentIndex = index;
      updateSlider();
      resetAutoSlide();
    }

    function startAutoSlide() {
      autoSlideInterval = setInterval(() => changeSlide(1), 5000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }

    renderIndicators();
    startAutoSlide();

    document.getElementById('prevSlide')?.addEventListener('click', () => {
      changeSlide(-1);
      resetAutoSlide();
    });

    document.getElementById('nextSlide')?.addEventListener('click', () => {
      changeSlide(1);
      resetAutoSlide();
    });

    slider.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    slider.addEventListener('mouseleave', startAutoSlide);
  }

  /* ===================== БОКОВОЕ МЕНЮ ===================== */

  const menuToggle = document.getElementById('menuToggle');
  const sideMenu = document.getElementById('sideMenu');
  const menuClose = document.getElementById('menuClose');

  if (menuToggle && sideMenu && menuClose) {
    menuToggle.addEventListener('click', () => {
      sideMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    menuClose.addEventListener('click', () => {
      sideMenu.classList.remove('active');
      document.body.style.overflow = '';
    });

    document.addEventListener('click', (e) => {
      if (
        sideMenu.classList.contains('active') &&
        !sideMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        sideMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ===================== АНИМАЦИИ ПРИ СКРОЛЛЕ ===================== */

  const animatedItems = document.querySelectorAll('.animate-on-scroll');

  function handleScroll() {
    animatedItems.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', handleScroll);
  window.addEventListener('load', handleScroll);

  /* ===================== КНОПКА "НАВЕРХ" ===================== */

  const scrollTopBtn = document.getElementById('scrollToTop');

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===================== ФОРМА ===================== */

  const form = document.querySelector('form.form-modern');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const phone = form.querySelector('#phone').value;
      const email = form.querySelector('#email').value;

      if (!/^[\+]?[78][\-\(]?\d{3}\)?[\-]?\d{3}[\-]?\d{2}[\-]?\d{2}$/.test(phone)) {
        alert('Введите корректный номер телефона');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Введите корректный email');
        return;
      }

      const btn = form.querySelector('.btn-submit');
      const original = btn.innerHTML;

      btn.innerHTML = 'Отправка...';
      btn.disabled = true;

      setTimeout(() => {
        alert('Заявка отправлена!');
        form.reset();
        btn.innerHTML = original;
        btn.disabled = false;
      }, 1500);
    });
  }

});
