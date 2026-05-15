// ======================================
// SECTION REVEAL ANIMATION
// ======================================

const sections = document.querySelectorAll("section")

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add("show-section")

    }

  })

}, {
  threshold: 0.15
})

sections.forEach((section) => {

  section.classList.add("hidden-section")

  observer.observe(section)

})


// ======================================
// SMOOTH SCROLL
// ======================================

const bookingSection =
document.querySelector("#booking")

const heroBtn =
document.querySelector("#book-service-btn")

heroBtn.addEventListener("click", () => {

  bookingSection.scrollIntoView({
    behavior: "smooth"
  })

})


// ======================================
// NAVBAR SCROLL
// ======================================

const homeLink =
document.querySelector("#home-link")

const serviceLink =
document.querySelector("#service-link")

const aboutLink =
document.querySelector("#about-link")

const contactLink =
document.querySelector("#contact-link")

const heroSection =
document.querySelector(".hero")

const featureSection =
document.querySelector(".features-section")

const footerSection =
document.querySelector(".footer-section")

homeLink.addEventListener("click", (e) => {

  e.preventDefault()

  heroSection.scrollIntoView({
    behavior: "smooth"
  })

})

serviceLink.addEventListener("click", (e) => {

  e.preventDefault()

  bookingSection.scrollIntoView({
    behavior: "smooth"
  })

})

aboutLink.addEventListener("click", (e) => {

  e.preventDefault()

  featureSection.scrollIntoView({
    behavior: "smooth"
  })

})

contactLink.addEventListener("click", (e) => {

  e.preventDefault()

  footerSection.scrollIntoView({
    behavior: "smooth"
  })

})


// ======================================
// CART SYSTEM
// ======================================

const serviceItems =
document.querySelectorAll(".service-item")

const tableBody =
document.querySelector("tbody")

const totalAmount =
document.querySelector(".total-amount span")

let total = 0
let serialNumber = 1

const cart = []


// ======================================
// START EMPTY CART
// ======================================

tableBody.innerHTML = ""
totalAmount.innerText = "₹0.00"


// ======================================
// ADD / REMOVE ITEM
// ======================================

serviceItems.forEach((item) => {

  const serviceName =
  item.querySelector("h3").innerText

  const servicePriceText =
  item.querySelector("span").innerText

  const servicePrice =
  Number(
    servicePriceText
    .replace("₹", "")
    .replace(".00", "")
  )

  let button =
  item.querySelector("button")

  let added = false

  button.addEventListener("click", () => {

    // ======================
    // ADD ITEM
    // ======================

    if(!added){

      added = true

      cart.push({
        name: serviceName,
        price: servicePrice
      })

      button.innerText = "Remove Item"

      button.classList.remove("add-btn")

      button.classList.add("remove-btn")

    }

    // ======================
    // REMOVE ITEM
    // ======================

    else{

      added = false

      const itemIndex =
      cart.findIndex(
        (cartItem) =>
        cartItem.name === serviceName
      )

      cart.splice(itemIndex, 1)

      button.innerText = "Add Item"

      button.classList.remove("remove-btn")

      button.classList.add("add-btn")

    }

    renderCart()

  })

})


// ======================================
// RENDER CART
// ======================================

function renderCart(){

  tableBody.innerHTML = ""

  total = 0
  serialNumber = 1

  cart.forEach((item) => {

    total += item.price

    const row =
    document.createElement("tr")

    row.innerHTML = `
      <td>${serialNumber}</td>
      <td>${item.name}</td>
      <td>₹${item.price}.00</td>
    `

    tableBody.appendChild(row)

    serialNumber++

  })

  totalAmount.innerText = `₹${total}.00`

}


// ======================================
// BOOKING FORM
// ======================================

const form =
document.querySelector("form")

const bookBtn =
document.querySelector(".book-btn")

const fullNameInput =
form.querySelectorAll("input")[0]

const emailInput =
form.querySelectorAll("input")[1]

const phoneInput =
form.querySelectorAll("input")[2]


// ===============================
// SHOW ERROR
// ===============================

function showError(input, message){

  removeError(input)

  const error =
  document.createElement("small")

  error.className = "error-text"

  error.innerText = message

  input.style.border = "1px solid red"

  input.parentElement.appendChild(error)

}


// ===============================
// REMOVE ERROR
// ===============================

function removeError(input){

  input.style.border = "1px solid #dcdcdc"

  const oldError =
  input.parentElement.querySelector(".error-text")

  if(oldError){
    oldError.remove()
  }

}


// ===============================
// EMAIL VALIDATION
// ===============================

function isValidEmail(email){

  const emailPattern =
  /^[^ ]+@[^ ]+\.[a-z]{2,3}$/

  return emailPattern.test(email)

}


// ===============================
// PHONE VALIDATION
// ===============================

function isValidPhone(phone){

  const phonePattern =
  /^[0-9]{10}$/

  return phonePattern.test(phone)

}


// ===============================
// BOOK BUTTON
// ===============================

bookBtn.addEventListener("click", (e) => {

  e.preventDefault()

  const fullName =
  fullNameInput.value.trim()

  const email =
  emailInput.value.trim()

  const phone =
  phoneInput.value.trim()

  let isValid = true


  // remove old errors

  removeError(fullNameInput)
  removeError(emailInput)
  removeError(phoneInput)


  // full name validation

  if(fullName === ""){

    showError(
      fullNameInput,
      "Full name is required"
    )

    isValid = false

  }


  // email validation

  if(email === ""){

    showError(
      emailInput,
      "Email is required"
    )

    isValid = false

  }

  else if(!isValidEmail(email)){

    showError(
      emailInput,
      "Enter valid email"
    )

    isValid = false

  }


  // phone validation

  if(phone === ""){

    showError(
      phoneInput,
      "Phone number is required"
    )

    isValid = false

  }

  else if(!isValidPhone(phone)){

    showError(
      phoneInput,
      "Enter valid 10 digit number"
    )

    isValid = false

  }


  // cart validation

  if(cart.length === 0){

    alert("Please add at least one service")

    return

  }


  // stop submit

  if(!isValid){
    return
  }


  // success

  alert(`
Booking Successful!

Name: ${fullName}

Services: ${cart.length}

Total: ₹${total}.00
  `)


  // reset form

  form.reset()


  // reset cart

  cart.length = 0

  renderCart()


  // reset buttons

  serviceItems.forEach((item) => {

    const button =
    item.querySelector("button")

    button.innerText = "Add Item"

    button.classList.remove("remove-btn")

    button.classList.add("add-btn")

  })

})


// ======================================
// NEWSLETTER
// ======================================

// ======================================
// NEWSLETTER VALIDATION
// ======================================

const subscribeBtn =
document.querySelector(".newsletter-right button")

const newsletterInputs =
document.querySelectorAll(".newsletter-inputs input")

const newsletterName =
newsletterInputs[0]

const newsletterEmail =
newsletterInputs[1]


// ==========================
// EMAIL CHECK
// ==========================

function validNewsletterEmail(email){

  const pattern =
  /^[^ ]+@[^ ]+\.[a-z]{2,3}$/

  return pattern.test(email)

}


// ==========================
// SHOW ERROR
// ==========================

function newsletterError(input, message){

  removeNewsletterError(input)

  const error =
  document.createElement("small")

  error.className = "error-text"

  error.innerText = message

  input.style.border = "1px solid red"

  input.parentElement.appendChild(error)

}


// ==========================
// REMOVE ERROR
// ==========================

function removeNewsletterError(input){

  input.style.border = "none"

  const oldError =
  input.parentElement.querySelector(".error-text")

  if(oldError){
    oldError.remove()
  }

}


// ==========================
// SUBSCRIBE BUTTON
// ==========================

subscribeBtn.addEventListener("click", () => {

  const name =
  newsletterName.value.trim()

  const email =
  newsletterEmail.value.trim()

  let isValid = true


  removeNewsletterError(newsletterName)
  removeNewsletterError(newsletterEmail)


  // name validation

  if(name === ""){

    newsletterError(
      newsletterName,
      "Full name is required"
    )

    isValid = false

  }


  // email validation

  if(email === ""){

    newsletterError(
      newsletterEmail,
      "Email is required"
    )

    isValid = false

  }

  else if(!validNewsletterEmail(email)){

    newsletterError(
      newsletterEmail,
      "Enter valid email"
    )

    isValid = false

  }


  // stop

  if(!isValid){
    return
  }


  // success

  alert("Subscribed Successfully!")


  newsletterName.value = ""
  newsletterEmail.value = ""

})

