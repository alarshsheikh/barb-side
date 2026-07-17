  const backToTopBtn = document.getElementById('backToTop');
  const showAfter = 300; // px

  window.addEventListener('scroll', () => {
    if (window.scrollY > showAfter) {
      backToTopBtn.style.display = 'flex';
      backToTopBtn.style.alignItems = 'center';
      backToTopBtn.style.justifyContent = 'center';
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.transition = 'opacity 0.3s, transform 0.3s';
      backToTopBtn.style.transform = 'translateY(0)';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.transform = 'translateY(20px)';
      setTimeout(() => {
        if (window.scrollY <= showAfter) backToTopBtn.style.display = 'none';
      }, 300);
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    backToTopBtn.blur();
  });

  backToTopBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Optional JS for smooth scrolling with buttons (if you want arrows on mobile too)
    const slider = document.querySelector('.food-slider');
    if (slider) {
      let startX;
      slider.addEventListener('touchstart', e => startX = e.touches[0].clientX);
      slider.addEventListener('touchmove', e => {
        const moveX = e.touches[0].clientX;
        slider.scrollLeft += startX - moveX;
        startX = moveX;
      });
    }