document.addEventListener('DOMContentLoaded', function() {
  let runningLineWrapper = document.querySelectorAll(".running-line");
  
  runningLineWrapper.forEach((el) => {
    let ulElement = el.querySelector("ul");

    let liElement = ulElement.querySelectorAll("li");

    for (let i = 0; i < 10; i++) {
      for (let i = 0; i < liElement.length; i++) {
        let newLiElement = document.createElement("li");
        newLiElement.textContent = liElement[i].textContent;
        ulElement.appendChild(newLiElement);
      }
    }
  })
});