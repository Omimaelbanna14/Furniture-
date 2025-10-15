var furnitureToggle = document.querySelector('.furniture-toggle'); 
var navLinks = document.querySelector('.nav-links'); 

furnitureToggle.addEventListener('click', function () {
  navLinks.classList.toggle('open'); 
});