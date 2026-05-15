/* =========================
   MOBILE NAVBAR TOGGLE
========================= */

const menuBtn = document.querySelector(".menu-btn")
const navLinks = document.querySelector(".nav-links")

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active")

  if(navLinks.classList.contains("active")){
    menuBtn.innerHTML = "❌"
  }
  else{
    menuBtn.innerHTML = "☰"
  }

})

/* =========================
   CLOSE NAVBAR AFTER CLICK
========================= */

const allLinks = document.querySelectorAll(".nav-links a")

allLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active")
    menuBtn.innerHTML = "☰"

  })

})