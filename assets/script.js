const leftArrow = document.querySelector('.arrow_left');
const rightArrow = document.querySelector('.arrow_right');
const imgBanner = document.querySelector('.banner-img');
const pBanner = document.querySelector('#banner p');
const dotsBanner = document.querySelector('.dots');

let index = 0;

const slides = [
  {
    image: 'slide1.jpg',
    tagLine: 'Impressions tous formats <span>en boutique et en ligne</span>',
  },
  {
    image: 'slide2.jpg',
    tagLine:
      'Tirages haute définition grand format <span>pour vos bureaux et events</span>',
  },
  {
    image: 'slide3.jpg',
    tagLine: 'Grand choix de couleurs <span>de CMJN aux pantones</span>',
  },
  {
    image: 'slide4.png',
    tagLine: 'Autocollants <span>avec découpe laser sur mesure</span>',
  },
];

// à voir pour les dots
slides.forEach((_elem, i) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');

  dotsBanner.appendChild(dot);
});

rightArrow.addEventListener('click', function () {
  index++;
  if (index > slides.length - 1) {
    index = 0;
  }
  imgBanner.src = './assets/images/slideshow/' + slides[index].image;
  pBanner.innerHTML = slides[index].tagLine;
});
