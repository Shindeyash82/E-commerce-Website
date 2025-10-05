// This script is prepared for future enhancements where users can add items to cart
// For now, it just initializes the cart count display and placeholder functions

document.addEventListener('DOMContentLoaded', () => {
    const cartCountSpan = document.getElementById('cart-count');
    
    // Initialize cart count to 0 or saved from localStorage (optional)
    let cartCount = 0; 
    // If using localStorage for persistent cart count
    // cartCount = parseInt(localStorage.getItem('cartCount')) || 0;
  
    function updateCartCount(count) {
      cartCount = count;
      cartCountSpan.textContent = count;
      // localStorage.setItem('cartCount', count); // Uncomment to save count persistently
    }
  
    // Placeholder function called when adding items to cart (to be implemented)
    function addToCart(productId) {
      updateCartCount(cartCount + 1);
      alert(`Product ${productId} added to cart!`);
    }
  
    // Add event listeners to future add-to-cart buttons if present on home page
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
      const addToCartBtn = card.querySelector('.add-to-cart');
      if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
          const id = card.getAttribute('data-id');
          addToCart(id);
        });
      }
    });
  
    updateCartCount(cartCount);
  });
  