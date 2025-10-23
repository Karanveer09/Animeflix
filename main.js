let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  menu.classList.toggle('fa-times');
  navbar.classList.toggle('active');
}


document.querySelectorAll('.navbar a').forEach(item => {
  item.addEventListener('click', () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
  });
});
// Logo Transition 

 
//Search Bar //

const searchIcon = document.getElementById('search-icon');
const searchBar = document.getElementById('search-bar');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

searchIcon.addEventListener('click', () => {
    if (searchBar.style.display === 'block') {
        searchBar.classList.add('fadeOut');
        setTimeout(() => {
            searchBar.style.display = 'none';
            searchBar.classList.remove('fadeOut');
        }, 500);
    } else {
        searchBar.style.display = 'block';
    }
});

searchBtn.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        // Perform search logic here
        console.log(`Searching for: ${searchTerm}`);
        // Clear the search input field
        searchInput.value = '';
    }
});

document.addEventListener('click', (e) => {
    if (e.target !== searchIcon && e.target !== searchBar && e.target.parentNode !== searchBar) {
        searchBar.classList.add('fadeOut');
        setTimeout(() => {
            searchBar.style.display = 'none';
            searchBar.classList.remove('fadeOut');
        }, 500);
    }
});

let homeSwiper = new Swiper(".home-slider", {
  slidesPerView: 1,
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop:true,
});

let animeSwiper = new Swiper(".anime-slider", {
  slidesPerView: 3,
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop:true
});

let actionSwiper = new Swiper(".action-slider", {
  slidesPerView: 3,
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop:true
});

let childSwiper = new Swiper(".child-slider", {
  slidesPerView: 3,
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop:true
});

let moviesSwiper = new Swiper(".movies-slider", {
  slidesPerView: 3,
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop:true
});


window.addEventListener('resize', () => {
  homeSwiper.update();
  animeSwiper.update();
  actionSwiper.update();
  childSwiper.update();
  moviesSwiper.update();
});