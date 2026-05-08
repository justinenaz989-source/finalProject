const products = [
  { id: 1, name: "Headphones", price: 50, emoji: "🎧" },
  { id: 2, name: "Smartwatch", price: 120, emoji: "⌚" },
  { id: 3, name: "Laptop", price: 800, emoji: "💻" },
  { id: 4, name: "Smartphone", price: 500, emoji: "📱" },
  { id: 5, name: "Camera", price: 300, emoji: "📷" },
  { id: 6, name: "Gaming Mouse", price: 40, emoji: "🖱️" },
];

let cart = [];

function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = products
    .map((product) => {
      const isItemInCart = cart.find((item) => item.id === product.id);
      return `
            <div class="product-card">
                <div class="product-emoji">${product.emoji}</div>
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button 
                    onclick="addToCart(${product.id})" 
                    ${isItemInCart ? "disabled" : ""}>
                    ${isItemInCart ? "Already in Cart" : "Add to Cart"}
                </button>
            </div>
        `;
    })
    .join("");
}

function updateCartUI() {
  const cartContent = document.getElementById("cart-content");
  const cartTotal = document.getElementById("cart-total");
  const cartBadge = document.getElementById("cart-badge");

  if (cart.length === 0) {
    cartContent.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartContent.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    $${item.price} x ${item.qty} = $${(item.price * item.qty).toFixed(2)}
                </div>
                <div>
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})" style="color:red; background:none">Remove</button>
                </div>
            </div>
        `,
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.innerText = total.toFixed(2);
  cartBadge.innerText = cart.length;

  displayProducts();
}

window.addToCart = (id) => {
  const product = products.find((p) => p.id === id);
  cart.push({ ...product, qty: 1 });
  updateCartUI();
};

window.updateQty = (id, change) => {
  const item = cart.find((i) => i.id === id);
  item.qty += change;
  if (item.qty <= 0) removeItem(id);
  else updateCartUI();
};

window.removeItem = (id) => {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
};

document.getElementById("clear-cart").onclick = () => {
  cart = [];
  updateCartUI();
};

document.getElementById("checkout-btn").onclick = () => {
  alert(
    "Checkout Order Total: $" + document.getElementById("cart-total").innerText,
  );
};

displayProducts();
updateCartUI();
