// Shopping Cart Functionality

document.addEventListener('DOMContentLoaded', () => {
  // Get cart from localStorage
  let cart = JSON.parse(localStorage.getItem('novaBeautyCart')) || [];

  // Update cart count
  const updateCartCount = () => {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      cartCount.textContent = cart.length;
    }
  };

  // Display cart items
  const displayCart = () => {
    const emptyCart = document.getElementById('emptyCart');
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');

    if (cart.length === 0) {
      emptyCart.style.display = 'block';
      cartItems.style.display = 'none';
      cartSummary.style.display = 'none';
      return;
    }

    emptyCart.style.display = 'none';
    cartItems.style.display = 'block';
    cartSummary.style.display = 'block';

    // Clear existing items
    cartItems.innerHTML = '';

    // Add each cart item
    cart.forEach((item, index) => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item__image">
        <div class="cart-item__info">
          <h3>${item.name}</h3>
          <p>$${item.price}</p>
        </div>
        <button class="cart-item__remove" data-index="${index}">Remove</button>
      `;
      cartItems.appendChild(cartItem);
    });

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `$${subtotal.toFixed(2)}`;

    // Add remove event listeners
    document.querySelectorAll('.cart-item__remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        cart.splice(index, 1);
        localStorage.setItem('novaBeautyCart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
      });
    });
  };

  // Cart button click - navigate to cart page
  const cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      window.location.href = 'cart.html';
    });
  }

  // Initialize
  updateCartCount();
  displayCart();
});
