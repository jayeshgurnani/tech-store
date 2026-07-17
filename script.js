function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  console.log(name + " added to cart!");

  updateCartCount();
}


/* SEARCH */
document.addEventListener("DOMContentLoaded", function () {

  const searchBar = document.getElementById("searchBar");
  const cards = document.querySelectorAll(".card");

  searchBar.addEventListener("keyup", function () {

    let value = searchBar.value.toLowerCase();

    cards.forEach(card => {

      let title = card.querySelector("h2").innerText.toLowerCase();

      if (title.includes(value)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }

    });

  });

  updateCartCount();
});

/* CART BADGE */
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = 0;

  cart.forEach(item => {
    count += item.qty;
  });

  let el = document.getElementById("cartCount");
  if (el) el.innerText = count;
}


/* ========================= */
/* 📱 NEW FEATURE: PRODUCT SPECS */
/* ========================= */

const productSpecs = {
  "iPhone 11 Pro Max": "A13 Bionic • 6.5 inch OLED • Triple Camera • Face ID",
  "iPhone 12 Pro Max": "A14 Bionic • 6.7 inch OLED • Ceramic Shield • 5G",
  "iPhone 13 Pro Max": "A15 Bionic • 120Hz Display • Pro Camera System",
  "iPhone 14 Pro Max": "A16 Bionic • Dynamic Island • 48MP Camera",
  "iPhone 15 Pro Max": "A17 Pro • Titanium Body • USB-C • Gaming Power",
  "iPhone 16 Pro Max": "Latest Apple Chip • AI Features • Ultra Camera",
  "iPhone 17 Pro Max": "Future Model • Advanced AI Chip • Next Gen Design",

  "Vivo Y100": "Snapdragon • AMOLED Display • Fast Charging",
  "Vivo Y200": "Better Camera • Smooth Display • 5G",
  "Vivo Y300": "High Performance Mid-range Phone",
  "Vivo Y400": "Premium Budget Phone with Strong Battery",

  "AirPods Pro 3": "Noise Cancellation • Spatial Audio • Wireless Charging",
  "AirPods Pro 4": "Improved Sound • AI Noise Control • Long Battery",

  "HP Gaming Laptop": "Intel i7 • RTX Graphics • 16GB RAM",
  "Lenovo Gaming Laptop": "Ryzen 7 • RTX GPU • High Performance",
  "Acer Gaming Laptop": "Cool Cooling System • Gaming Optimized",
  "Ryzen Gaming Laptop": "AMD Ryzen Power • Heavy Gaming Support"
};


/* ========================= */
/* 📱 VIEW SPECS FUNCTION */
/* ========================= */

function viewSpecs(name) {
  let spec = productSpecs[name];

  if (!spec) {
    alert("⚠️ Specs not available for " + name);
  } else {
    alert("📱 " + name + "\n\n" + spec);
  }
}
