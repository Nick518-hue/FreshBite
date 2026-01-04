const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.onclick = () => {
  navLinks.classList.toggle("active");
  menuToggle.textContent = navLinks.classList.contains("active") ? "✖" : "☰";
};

function closeMenu() {
  navLinks.classList.remove("active");
  menuToggle.textContent = "☰";
}

let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
}

// Greeting
let hour = new Date().getHours();
let greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

document.getElementById("greeting").innerText =
  greeting + " | " + new Date().toDateString();

// Email Validation
function validateForm() {
  let email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Invalid email address");
    return false;
  }
  alert("Message sent successfully!");
  return true;
}

// Theme Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "🌙" : "🌞";
};
