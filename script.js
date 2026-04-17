let cart = [];

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} x${item.quantity}
      <button onclick="changeQty(${i},1)">+</button>
      <button onclick="changeQty(${i},-1)">-</button>
    `;
    list.appendChild(li);
  });

  totalEl.textContent = total;
}

function changeQty(i, change) {
  cart[i].quantity += change;

  if (cart[i].quantity <= 0) {
    cart.splice(i, 1);
  }

  updateCart();
}

function toggleCart() {
  document.getElementById("cartPopup").classList.toggle("show");
}

function sendOrder() {
  const number = "919860259237";

  let msg = "Hi, I want to order:\n";

  cart.forEach(item => {
    msg += `${item.name} x${item.quantity}\n`;
  });

  const url = `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  window.open(url);
}

/* SWIPE DOWN TO CLOSE */
let startY = 0;
const popup = document.getElementById("cartPopup");

popup.addEventListener("touchstart", e => {
  startY = e.touches[0].clientY;
});

popup.addEventListener("touchmove", e => {
  let moveY = e.touches[0].clientY;

  if (moveY - startY > 80) {
    popup.classList.remove("show");
  }
});