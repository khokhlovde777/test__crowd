function createSliderLogic(wrapper, config) {
  const elements = {
    main: wrapper,
    container: wrapper.querySelector(".participants__content"),
    track: wrapper.querySelector(".participants__content"),
    items: wrapper.querySelectorAll(".participant"),
  };

  // Все кнопки prev и next
  const buttons = {
    prev: document.querySelectorAll(".btn-preview"),
    next: document.querySelectorAll(".btn-next"),
  };

  // Все элементы счетчиков
  const countElements = document.querySelectorAll(".participants__count-slides .count");
  const totalElements = document.querySelectorAll(".participants__count-slides .total");
  
  let position = 0;
  let positionCount;
  let movePosition;
  let maxPosition;
  let autoplayInterval = null;
  const slidesToShow = config.slidesToShow;
  const slidesCountDefault = config.slidesCountDefault;
  
  // Устанавливаем общее количество для всех total элементов
  if (totalElements.length) {
    totalElements.forEach(el => {
      el.textContent = elements.items.length;
    });
  }

  const containerWidth = elements.container.clientWidth;
  const gap = 20;
  const actualItemWidth = (containerWidth - gap * (slidesToShow - 1)) / slidesToShow;
  
  movePosition = config.slidesToScroll * (actualItemWidth + gap);
  
  const totalWidth = elements.items.length * (actualItemWidth + gap) - gap;
  const visibleWidth = slidesToShow * (actualItemWidth + gap) - gap;
  maxPosition = -(totalWidth - visibleWidth);
  
  elements.items.forEach((item) => {
    item.style.minWidth = `${actualItemWidth}px`;
  });
  
  positionCount = slidesCountDefault;
  
  function setPosition() {
    elements.track.style.transform = `translateX(${position}px)`;
    elements.track.style.transition = 'transform 0.5s ease-in-out';
  }
  
  // Обновляем ВСЕ счетчики
  function setCountPosition() {
    if (countElements.length) {
      countElements.forEach(el => {
        el.innerHTML = positionCount;
      });
    }
  }
  
  // Обновляем состояние ВСЕХ кнопок
  function checkBtns() {
    const isPrevDisabled = position === 0;
    const isNextDisabled = position <= maxPosition;
    
    buttons.prev.forEach(btn => {
      if (isPrevDisabled) {
        btn.classList.add("disabled");
      } else {
        btn.classList.remove("disabled");
      }
    });
    
    buttons.next.forEach(btn => {
      if (isNextDisabled) {
        btn.classList.add("disabled");
      } else {
        btn.classList.remove("disabled");
      }
    });
  }
  
  function handlePrevClick() {
    if (buttons.prev[0] && buttons.prev[0].classList.contains('disabled')) {
      return;
    }
    position += movePosition;
      
    if (position > 0) {
        position = maxPosition;
        positionCount = elements.items.length - slidesToShow + 1;
    } else {
        positionCount -= 1;
    }
    
    setPosition();
    checkBtns();
    setCountPosition();
  }
  
  function handleNextClick() {
    if (buttons.next[0] && buttons.next[0].classList.contains('disabled')) {
      return;
    }
    position -= movePosition;
    
    if (position < maxPosition) {
        position = 0;
        positionCount = slidesCountDefault;
    } else {
        positionCount += 1;
    }
    
    setPosition();
    checkBtns();
    setCountPosition();
  }
  
  function startAutoplay() {
    if (autoplayInterval) return;
    
    autoplayInterval = setInterval(() => {
      position -= movePosition;
      
      if (position < maxPosition) {
        position = 0;
        positionCount = slidesCountDefault;
      } else {
        positionCount += 1;
      }
      
      setPosition();
      checkBtns();
      setCountPosition();
    }, 4000);
  }
  
  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }
  
  setCountPosition();
  checkBtns();
  
  // Добавляем слушатели на ВСЕ кнопки
  buttons.prev.forEach(btn => {
    if (btn) {
      btn.addEventListener("click", handlePrevClick);
    }
  });
  
  buttons.next.forEach(btn => {
    if (btn) {
      btn.addEventListener("click", handleNextClick);
    }
  });
  
  if (config.autoplay) {
    startAutoplay();
  }
  
  elements.track.addEventListener("mouseenter", stopAutoplay);
  elements.track.addEventListener("mouseleave", startAutoplay);
  
  return {
    stopAutoplay,
    startAutoplay,
    get autoplayInterval() {
      return autoplayInterval;
    }
  };
}

let sliderInstance = null;

function createSlider() {
  if (sliderInstance) {
    sliderInstance.stopAutoplay();
  }
  
  const isMobile = window.innerWidth <= 768;
  const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
  
  let config;
  if (isMobile) {
    config = {
      slidesToShow: 1,
      slidesCountDefault: 1,
      slidesToScroll: 1,
      autoplay: true
    };
  } else if (isTablet) {
    config = {
      slidesToShow: 2,
      slidesCountDefault: 2,
      slidesToScroll: 1,
      autoplay: true
    };
  } else {
    config = {
      slidesToShow: 3,
      slidesCountDefault: 3,
      slidesToScroll: 1,
      autoplay: true
    };
  }
    
  sliderInstance = createSliderLogic(document.querySelector(".slider-participants"), config);
}

createSlider();

let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    createSlider();
  }, 250);
});