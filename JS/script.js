window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Hero slider
let index = 0;

const slides = document.querySelectorAll(".slide");

function showSlide(i) {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[i].classList.add("active");
}

function nextSlide() {
  index++;
  if (index >= slides.length) {
    index = 0;
  }
  showSlide(index);
}

showSlide(index);
setInterval(nextSlide, 3000);

// Service
const cards = document.querySelectorAll(".service-card");

function showCards() {
  const trigger = window.innerHeight * 0.85;

  cards.forEach((card, index) => {
    const top = card.getBoundingClientRect().top;

    if (top < trigger) {
      setTimeout(() => {
        card.classList.add("show");
      }, index * 150);
    }
  });
}
window.addEventListener("scroll", showCards);

/*==========================
      Back To Top
==========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

// /* ==========================
//       TESTIMONIAL SWIPER
// ========================== */


// const swiper = new Swiper(".testimonialSwiper", {


//     loop:true,


//     autoplay:{

//         delay:3000,

//         disableOnInteraction:false,

//     },


//     speed:800,


//     spaceBetween:30,


//     pagination:{

//         el:".swiper-pagination",

//         clickable:true,

//     },


//     navigation:{

//         nextEl:".swiper-button-next",

//         prevEl:".swiper-button-prev",

//     },


//     breakpoints:{


//         0:{

//             slidesPerView:1,

//         },


//         768:{

//             slidesPerView:2,

//         },


//         1200:{

//             slidesPerView:3,

//         }


//     }


// });

const swiper = new Swiper(".testimonialSwiper", {
  loop: true,

  slidesPerView: 3,

  spaceBetween: 30,

  speed: 4000,

  autoplay: {
    delay: 0,

    disableOnInteraction: false,
  },

  pagination: {
    el: ".swiper-pagination",

    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",

    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },

    768: {
      slidesPerView: 2,
    },

    1200: {
      slidesPerView: 3,
    },
  },
});