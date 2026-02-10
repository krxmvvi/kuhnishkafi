document.addEventListener('DOMContentLoaded', () => {

  /* ===================== СЛАЙДЕР ===================== */

  const sliderImages = [
    {
      src: 'assets/images/kitchen.jpg',
      title: 'Кухни на заказ',
      desc: 'Индивидуальные решения для вашей кухни'
    },
    {
      src: 'assets/images/wardrobe.jpg',
      title: 'Шкафы и гардеробные',
      desc: 'Системы хранения любой сложности'
    },
    {
      src: 'assets/images/wall.jpg',
      title: 'Стенки и стеллажи',
      desc: 'Функциональная мебель для гостиной'
    },
    {
      src: 'assets/images/bedroom.jpg',
      title: 'Спальни',
      desc: 'Уютные спальни на заказ'
    },
    {
      src: 'assets/images/kids.jpg',
      title: 'Детские комнаты',
      desc: 'Безопасная мебель для детей'
    },
    {
      src: 'assets/images/hall.jpg',
      title: 'Прихожие',
      desc: 'Практичные решения для дома'
    },
    {
      src: 'assets/images/fittings.jpg',
      title: 'Фурнитура',
      desc: 'Качественные комплектующие'
    }
  ];

  const slider = document.querySelector('.slider');
  if (slider) {
    let currentIndex = 0;
    let autoSlideInterval = null;
    let indicatorDots = [];

    const FALLBACK_SLIDE_IMAGE = 'assets/images/banner.jpg';

    const img = document.getElementById('sliderImg');
    const title = document.getElementById('sliderText');
    const desc = document.querySelector('.slider__description');
    const current = document.getElementById('currentSlide');
    const total = document.getElementById('totalSlides');
    const indicators = document.getElementById('sliderIndicators');

    if (!img || !title || !desc || !current || !total || !indicators) {
      return;
    }

    const AVAILABLE_SLIDE_IMAGES = new Set([
      'assets/images/kitchen.jpg',
      'assets/images/banner.jpg'
    ]);

    const resolveSlideImage = (src) => {
      if (!src || !AVAILABLE_SLIDE_IMAGES.has(src)) {
        return `frontend/${FALLBACK_SLIDE_IMAGE}`;
      }

      return `frontend/${src}`;
    };

    const normalizedSlides = sliderImages.map((slide) => ({
      ...slide,
      src: resolveSlideImage(slide.src)
    }));

    total.textContent = normalizedSlides.length;

    function renderIndicators() {
      indicators.innerHTML = '';
      normalizedSlides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(i));
        indicators.appendChild(dot);
      });

      indicatorDots = Array.from(indicators.children);
    }

    function updateSlider() {
      img.style.opacity = '0';

      setTimeout(() => {
        const activeSlide = normalizedSlides[currentIndex];
        img.src = activeSlide.src;
        title.textContent = activeSlide.title;
        desc.textContent = activeSlide.desc;
        current.textContent = currentIndex + 1;

        indicatorDots.forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });

        img.style.opacity = '1';
      }, 300);
    }

    function changeSlide(step = 1) {
      currentIndex = (currentIndex + step + normalizedSlides.length) % normalizedSlides.length;
      updateSlider();
    }

    function goToSlide(index) {
      currentIndex = index;
      updateSlider();
      resetAutoSlide();
    }

    function startAutoSlide() {
      if (autoSlideInterval) {
        return;
      }
      autoSlideInterval = setInterval(() => changeSlide(1), 5000);
    }

    function stopAutoSlide() {
      if (!autoSlideInterval) {
        return;
      }
      clearInterval(autoSlideInterval);
      autoSlideInterval = null;
    }

    function resetAutoSlide() {
      stopAutoSlide();
      startAutoSlide();
    }

    renderIndicators();
    updateSlider();
    startAutoSlide();

    document.getElementById('prevSlide')?.addEventListener('click', () => {
      changeSlide(-1);
      resetAutoSlide();
    });

    document.getElementById('nextSlide')?.addEventListener('click', () => {
      changeSlide(1);
      resetAutoSlide();
    });

    slider.addEventListener('mouseenter', stopAutoSlide);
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

  if (animatedItems.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -100px 0px' });

    animatedItems.forEach((el) => observer.observe(el));
  }

  /* ===================== КНОПКА "НАВЕРХ" ===================== */

  const scrollTopBtn = document.getElementById('scrollToTop');

  if (scrollTopBtn) {
    const toggleScrollTopButton = () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    };

    window.addEventListener('scroll', toggleScrollTopButton, { passive: true });
    toggleScrollTopButton();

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
