const menuBtn = document.querySelector('.header__menu-btn');
const mobileNav = document.querySelector('.header__mobile-nav');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  mobileNav.classList.toggle('open');
});

const swiper = new Swiper('.mySwiper', {
  slidesPerView: 1,
  spaceBetween: 30,

  navigation: {
    nextEl: '.blend__nav--next',
    prevEl: '.blend__nav--prev',
  },

  pagination: {
    el: '.blend__dots',
    clickable: true,
    bulletClass: 'swiper-pagination-bullet',
    bulletActiveClass: 'swiper-pagination-bullet-active',
  },
});

const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach((item) => {
  const header = item.querySelector('.faq__header');

  header.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    faqItems.forEach((faqItem) => {
      faqItem.classList.remove('active');
    });

    if (!isActive) {
      item.classList.add('active');
    }
  });
});
