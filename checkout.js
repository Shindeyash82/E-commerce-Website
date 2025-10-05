document.addEventListener('DOMContentLoaded', () => {
    const checkoutForm = document.getElementById('checkout-form');
    const orderSummaryDiv = document.getElementById('order-summary');
    const orderTotalSpan = document.getElementById('order-total');
    const cartCountSpan = document.getElementById('cart-count');
  
    // Get cart from localStorage (same structure as used before)
    function getCart() {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    }
  
    // Calculate total price from cart
    function calculateTotal(cart) {
      return cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);
    }
  
    // Render order summary in checkout page
    function renderOrderSummary() {
      const cart = getCart();
      orderSummaryDiv.innerHTML = '';
  
      if(cart.length === 0){
        orderSummaryDiv.innerHTML = '<p>Your cart is empty.</p>';
        orderTotalSpan.textContent = '0';
        return;
      }
  
      cart.forEach(item => {
        const p = document.createElement('p');
        p.textContent = `${item.name} x ${item.qty} - $${(item.price * item.qty).toFixed(2)}`;
        orderSummaryDiv.appendChild(p);
      });
  
      orderTotalSpan.textContent = calculateTotal(cart);
    }
  
    // Update cart count in header
    function updateCartCount() {
      const cart = getCart();
      const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
      cartCountSpan.textContent = totalQty;
    }
  
    // Clear cart after order success
    function clearCart() {
      localStorage.removeItem('cart');
      updateCartCount();
    }
  
    // Form submission handling
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
  
      // Simple form validation (HTML5 also ensures required fields)
      if(!checkoutForm.checkValidity()){
        checkoutForm.reportValidity();
        return;
      }
  
      alert('Order placed successfully! Thank you for shopping with ElectroShop.');
      clearCart();
      renderOrderSummary();
      checkoutForm.reset();
    });
  
    renderOrderSummary();
    updateCartCount();
  });
  