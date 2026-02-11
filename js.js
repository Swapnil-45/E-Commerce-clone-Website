
var swiper = new Swiper(".mySwiper", {
    slidesPerView: "4",
    spaceBetween: 50,
    autoplay:{
        delay:3000,
        disableOnInteraction: false,
    },
    slidesPerView:'auto',
    pagination: {
      el: ".swiper-pagination",
      type:'bullets',
      clickable: true,
    },
    breakpoints: {
      320: {
          slidesPerView: 2,
          spaceBetween: 40
      },
      480: {
          slidesPerView: 3,
          spaceBetween: 60
      },
      640: {
          slidesPerView: 4,
          spaceBetween: 60
      },
      992: {
          slidesPerView: 5,
          spaceBetween: 120
      }
  }
  });
