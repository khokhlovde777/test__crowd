function createStepsSliderLogic(wrapper, config) {
  const elements = {
    main: wrapper,
    container: wrapper.querySelector(".steps-wrapper"),
    track: wrapper.querySelector(".steps__table"),
    items: wrapper.querySelectorAll(".slider__item"),
  };

  const buttons = {
    prev: wrapper.querySelector(".steps__btn-preview"),
    next: wrapper.querySelector(".steps__btn-next"),
  };

  const circles = wrapper.querySelectorAll(".circles-wrapper svg circle");
  
  let currentIndex = 0;
  const slidesToShow = config.slidesToShow;
  const totalSlides = elements.items.length;
  
  function updateActiveCircle() {
    circles.forEach((circle, index) => {
      if (index === currentIndex) {
        circle.setAttribute("fill", "#313131");
      } else {
        circle.setAttribute("fill", "#D9D9D9");
      }
    });
  }

  elements.track.style.display = 'flex';
  elements.track.style.gap = '20px';
  
  const containerWidth = elements.container.clientWidth;
  const gap = 20;
  const actualItemWidth = (containerWidth - gap * (slidesToShow - 1)) / slidesToShow;
  
  elements.items.forEach((item) => {
    item.style.minWidth = `${actualItemWidth}px`;
    item.style.flexShrink = '0';
  });
  
  function setPosition() {
    const slideWidth = actualItemWidth + gap;
    const position = -(currentIndex * slideWidth);
    elements.track.style.transform = `translateX(${position}px)`;
    elements.track.style.transition = 'transform 0.5s ease-in-out';
  }
  
  function checkBtns() {
    if (currentIndex === 0) {
      buttons.prev.classList.add("disabled");
    } else {
      buttons.prev.classList.remove("disabled");
    }
    
    if (currentIndex >= totalSlides - slidesToShow) {
      buttons.next.classList.add("disabled");
    } else {
      buttons.next.classList.remove("disabled");
    }
  }
  
  function handlePrevClick() {
    if (buttons.prev.classList.contains('disabled')) return;
    currentIndex--;
    setPosition();
    checkBtns();
    updateActiveCircle();
  }
  
  function handleNextClick() {
    if (buttons.next.classList.contains('disabled')) return;
    currentIndex++;
    setPosition();
    checkBtns();
    updateActiveCircle();
  }
  
  function destroy() {
    elements.track.style.transform = '';
    elements.track.style.transition = '';
    elements.items.forEach((item) => {
      item.style.minWidth = '';
      item.style.flexShrink = '';
    });
    buttons.prev.classList.remove('disabled');
    buttons.next.classList.remove('disabled');
    buttons.prev.removeEventListener("click", handlePrevClick);
    buttons.next.removeEventListener("click", handleNextClick);
  }
  
  checkBtns();
  updateActiveCircle();
  setPosition();
  
  buttons.prev.removeEventListener("click", handlePrevClick);
  buttons.next.removeEventListener("click", handleNextClick);
  buttons.prev.addEventListener("click", handlePrevClick);
  buttons.next.addEventListener("click", handleNextClick);
  
  return { destroy };
}

let stepsSliderInstance = null;

function createStepsSlider() {
  const isMobile = window.innerWidth <= 905;
  
  if (!isMobile) {
    if (stepsSliderInstance) {
      stepsSliderInstance.destroy();
      stepsSliderInstance = null;
    }
    return;
  }
  
  if (stepsSliderInstance) {
    return;
  }
  
  let config = {
    slidesToShow: 1,
    slidesCountDefault: 1,
    slidesToScroll: 1,
  };
      
  stepsSliderInstance = createStepsSliderLogic(document.querySelector(".steps"), config);
}

document.addEventListener("DOMContentLoaded", () => {
  createStepsSlider();
});

let stepsResizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(stepsResizeTimeout);
  stepsResizeTimeout = setTimeout(() => {
    createStepsSlider();
  }, 250);
});