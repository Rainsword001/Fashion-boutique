// Cart array to store items
let cart = [];
let cartTotal = 0;
// Add item to cart
function addToCart(name, price) {
  cart.push({ name, price });
  cartTotal += price;
  updateCart();
}
// Update cart display
function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotalElement = document.getElementById('cart-total');
  // Update cart count
  cartCount.textContent = cart.length;
  // Update cart items
  cartItems.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    cartItems.appendChild(li);
  });
  // Update total
  cartTotalElement.textContent = cartTotal.toFixed(2);
}
// Checkout function (placeholder)
function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
  } else {
    alert('Thank you for your purchase!');
    cart = [];
    cartTotal = 0;
    updateCart();
  }
}
// Search functionality
document.getElementById('search-bar').addEventListener('input', function(e) {
  const searchTerm = e.target.value.toLowerCase();
  const products = document.querySelectorAll('.product-card');
  products.forEach(product => {
    const name = product.querySelector('h3').textContent.toLowerCase();
    if (name.includes(searchTerm)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}); 