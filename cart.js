document.addEventListener('DOMContentLoaded', () => {
    const cartItemsTbody = document.getElementById('cart-items');
    const totalPriceSpan = document.getElementById('total-price');
    const cartCountSpan = document.getElementById('cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');
  
    // Sample cart data structure to simulate items (to be replaced with persistent state)
    let cartItems = [
      { id: 1, name: "Smartphone", price: 499, qty: 1, img: "https://via.placeholder.com/70x50?text=Smartphone" },
      { id: 2, name: "Laptop", price: 899, qty: 1, img: "https://via.placeholder.com/70x50?text=Laptop" },
    ];
  
    // Render the cart items table
    function renderCartItems() {
      cartItemsTbody.innerHTML = "";
  
      if (cartItems.length === 0) {
        cartItemsTbody.innerHTML = `<tr><td colspan="5" style="text-align:center; font-style: italic;">Your cart is empty</td></tr>`;
        totalPriceSpan.textContent = '0';
        cartCountSpan.textContent = '0';
        checkoutBtn.disabled = true;
        return;
      }
      checkoutBtn.disabled = false;
  
      cartItems.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>
            <img src="${item.img}" alt="${item.name}">
            <span>${item.name}</span>
          </td>
          <td>$${item.price}</td>
          <td>
            <input type="number" class="quantity-input" min="1" value="${item.qty}" data-id="${item.id}"/>
          </td>
          <td>$${(item.price * item.qty).toFixed(2)}</td>
          <td>
            <button class="remove-btn" data-id="${item.id}">X</button>
          </td>
        `;
        cartItemsTbody.appendChild(tr);
      });
  
      updateCartCount();
      updateTotalPrice();
      addEventListeners();
    }
  
    // Update cart total price
    function updateTotalPrice() {
      const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
      totalPriceSpan.textContent = total.toFixed(2);
    }
  
    // Update cart count shown in header
    function updateCartCount() {
      const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
      cartCountSpan.textContent = count;
    }
  
    // Add event listeners for quantity inputs and remove buttons
    function addEventListeners() {
      const qtyInputs = cartItemsTbody.querySelectorAll('.quantity-input');
      qtyInputs.forEach(input => {
        input.addEventListener('change', event => {
          const id = parseInt(event.target.getAttribute('data-id'));
          const newQty = parseInt(event.target.value);
          if (isNaN(newQty) || newQty < 1) {
            event.target.value = getCurrentQty(id);
            return;
          }
          updateQuantity(id, newQty);
        });
      });
  
      const removeButtons = cartItemsTbody.querySelectorAll('.remove-btn');
      removeButtons.forEach(button => {
        button.addEventListener('click', event => {
          const id = parseInt(event.target.getAttribute('data-id'));
          removeItem(id);
        });
      });
    }
  
    // Get current quantity of item by id
    function getCurrentQty(id) {
      const item = cartItems.find(i => i.id === id);
      return item ? item.qty : 0;
    }
  
    // Update quantity of a cart item
    function updateQuantity(id, qty) {
      const item = cartItems.find(i => i.id === id);
      if (item) {
        item.qty = qty;
        renderCartItems();
      }
    }
  
    // Remove item from cart
    function removeItem(id) {
      cartItems = cartItems.filter(i => i.id !== id);
      renderCartItems();
    }
  
    // Checkout button click handler
    checkoutBtn.addEventListener('click', () => {
      alert(`Thank you for your purchase! Total: $${totalPriceSpan.textContent}`);
      cartItems = [];
      renderCartItems();
    });
  
    // Initial render on page load
    renderCartItems();
  });
  