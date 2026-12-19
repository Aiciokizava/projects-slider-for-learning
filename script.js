// Единая структура данных для всех слайдов
const slides = [
  {
    tabLabel: "Rostov-on-Don, Admiral",
    city: "Rostov-on-Don\nLCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon request",
    image: "images/slide-1.png",
    alt: "Rostov-on-Don, LCD Admiral interior",
  },
  {
    tabLabel: "Sochi Thieves",
    city: "Sochi\nThieves",
    area: "105 m2",
    time: "4 months",
    cost: "Upon request",
    image: "images/slide-2.png",
    alt: "Sochi Thieves interior",
  },
  {
    tabLabel: "Rostov-on-Don Patriotic",
    city: "Rostov-on-Don\nPatriotic",
    area: "93 m2",
    time: "3 months",
    cost: "Upon request",
    image: "images/slide-3.png",
    alt: "Rostov-on-Don Patriotic interior",
  },
];

// Кэшируем DOM-элементы слайдера
const cityElement = document.querySelector('[data-field="city"]');
const areaElement = document.querySelector('[data-field="area"]');
const timeElement = document.querySelector('[data-field="time"]');
const costElement = document.querySelector('[data-field="cost"]');
const imageElement = document.querySelector('[data-field="image"]');

const prevButton = document.querySelector('[data-action="prev"]');
const nextButton = document.querySelector('[data-action="next"]');
const dotsContainer = document.querySelector(".slider-controls__dots");
const tabsContainer = document.querySelector(".slider-tabs");

let currentSlideIndex = 0;

// Создаём ссылки над слайдером и точки пагинации на основе массива slides
function initControls() {
  dotsContainer.innerHTML = "";
  tabsContainer.innerHTML = "";

  slides.forEach((slide, index) => {
    const tabButton = document.createElement("button");
    tabButton.type = "button";
    tabButton.className = "slider-tabs__link";
    tabButton.textContent = slide.tabLabel;
    tabButton.setAttribute("data-index", String(index));
    tabButton.addEventListener("click", () => setActiveSlide(index));
    tabsContainer.appendChild(tabButton);

    const dotButton = document.createElement("button");
    dotButton.type = "button";
    dotButton.className = "slider-controls__dot";
    dotButton.setAttribute("role", "tab");
    dotButton.setAttribute("aria-label", `Go to slide ${index + 1}: ${slide.tabLabel}`);
    dotButton.setAttribute("data-index", String(index));
    dotButton.addEventListener("click", () => setActiveSlide(index));
    dotsContainer.appendChild(dotButton);
  });
}

// Безопасная подстановка переносов строк для поля City без XSS
function setMultilineText(element, text) {
  element.textContent = "";
  const lines = text.split("\n");
  lines.forEach((line, idx) => {
    element.appendChild(document.createTextNode(line));
    if (idx < lines.length - 1) {
      element.appendChild(document.createElement("br"));
    }
  });
}

// Нормализация индекса по кольцу: после последнего -> первый, до первого -> последний
function normalizeIndex(index) {
  const total = slides.length;
  return (index + total) % total;
}

// Единая универсальная функция переключения слайда
function setActiveSlide(index) {
  currentSlideIndex = normalizeIndex(index);
  const slide = slides[currentSlideIndex];

  // Обновляем текстовую информацию об объекте
  setMultilineText(cityElement, slide.city);
  areaElement.textContent = slide.area;
  timeElement.textContent = slide.time;
  costElement.textContent = slide.cost;

  // Плавно обновляем изображение
  imageElement.classList.add("slider-frame__image--fading");
  imageElement.src = slide.image;
  imageElement.alt = slide.alt;
  requestAnimationFrame(() => {
    imageElement.classList.remove("slider-frame__image--fading");
  });

  // Синхронизируем активное состояние ссылок над слайдером
  const tabButtons = tabsContainer.querySelectorAll(".slider-tabs__link");
  tabButtons.forEach((button, idx) => {
    const isActive = idx === currentSlideIndex;
    button.classList.toggle("slider-tabs__link--active", isActive);
    button.setAttribute("aria-current", isActive ? "true" : "false");
  });

  // Синхронизируем активное состояние точек пагинации
  const dotButtons = dotsContainer.querySelectorAll(".slider-controls__dot");
  dotButtons.forEach((button, idx) => {
    const isActive = idx === currentSlideIndex;
    button.classList.toggle("slider-controls__dot--active", isActive);
    button.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

// Предзагрузка изображений для мгновенного переключения
function preloadImages() {
  slides.forEach((slide) => {
    const img = new Image();
    img.src = slide.image;
  });
}

// Обработчики стрелок
prevButton.addEventListener("click", () => {
  setActiveSlide(currentSlideIndex - 1);
});

nextButton.addEventListener("click", () => {
  setActiveSlide(currentSlideIndex + 1);
});

// Поддержка переключения с клавиатуры (стрелки влево/вправо)
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    setActiveSlide(currentSlideIndex - 1);
  } else if (event.key === "ArrowRight") {
    setActiveSlide(currentSlideIndex + 1);
  }
});

// Инициализация слайдера
initControls();
preloadImages();
setActiveSlide(0);