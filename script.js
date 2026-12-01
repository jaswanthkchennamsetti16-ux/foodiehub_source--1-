/* =========================================
 FOODIEHUB
 Online Food Ordering Website - JavaScript
 ========================================= */
/* 1. GET HTML ELEMENTS */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const categoryButtons = document.querySelectorAll(".category-btn");
const cardWrappers = document.querySelectorAll(".card-wrapper");
const orderButtons = document.querySelectorAll(".order-btn, .add-btn");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
let cartItems = 0;
let toastTimer;
/* 2. MOBILE NAVIGATION TOGGLE */
menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});
/* Close the menu after choosing a link */
navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", false);
    }
});
/* 3. FILTER RESTAURANTS BY CATEGORY */
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        categoryButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        const selected = button.dataset.category;
        cardWrappers.forEach(function (wrapper) {
            const match = selected === "all" ||
                wrapper.dataset.category === selected;
            wrapper.classList.toggle("hidden", !match);
        });
    });
});
/* 4. ADD ITEMS TO CART */
orderButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        cartItems++;
        cartCount.textContent = cartItems;
        showToast(button.dataset.item + " added to cart");
    });
});
/* 5. SHOW MESSAGE */
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2000);
}
