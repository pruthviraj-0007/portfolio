// page dark mode and light mode
const button = document.querySelector("#theme-toggle");
const image = document.querySelector("#profile-image");

button.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
    image.src = "images/light.png";
    button.textContent = "Dark";
  } else {
    image.src = "images/dark.png";
    button.textContent = "light";
  }
});

// email validation code
const email = document.querySelector("#email");
const form = document.querySelector("#contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.value.trim())) {
    alert("Please enter a valid email address");
  } else {
    alert("Email is valid");
  }
});

// scroll button 
const backToTop = document.querySelector("#back-to-top");
window.addEventListener("scroll", function() {
  if (window.scrollY > 300) {
    document.body.classList.add("scrolled");
} else {
    document.body.classList.remove("scrolled");
}

});
backToTop.addEventListener("click", function(){
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
// navabr mobile responsive
const menuToggle = document.querySelector("#menu-toggle");
const navbar = document.querySelector("#navbar");


menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    } else {
      menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }
});

