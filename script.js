// Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");

    products.forEach(product => {
      if (category === "all" || product.getAttribute("data-category") === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

// Modal
const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");

document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    modalImg.src = card.querySelector("img").src;
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalPrice.textContent = card.querySelector("p").textContent;

    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Cart Functionality
let cartCount = 0;
let cartTotal = 0;
const cartCountSpan = document.getElementById("cartCount");
const cartTotalSpan = document.getElementById("cartTotal");

document.querySelectorAll(".cart-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    const price = parseInt(card.getAttribute("data-price"));

    cartCount++;
    cartTotal += price;

    cartCountSpan.textContent = cartCount;
    cartTotalSpan.textContent = cartTotal;

    alert(`${card.querySelector("h3").textContent} added to cart!`);
  });
});

// Enquiry Form
const enquiryForm = document.getElementById("enquiryForm");
const formResponse = document.getElementById("formResponse");

enquiryForm.addEventListener("submit", e => {
  e.preventDefault();
  formResponse.textContent = "Thank you! We will get back to you soon.";
  enquiryForm.reset();
});

