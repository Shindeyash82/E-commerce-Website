document.addEventListener('DOMContentLoaded', () => {
    const productNameElem = document.getElementById('product-name');
    const productDescElem = document.getElementById('product-description');
    const productPriceElem = document.getElementById('product-price');
    const productImageElem = document.getElementById('product-image');
    const qtyInput = document.getElementById('product-qty');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const cartCountSpan = document.getElementById('cart-count');
  
    // Sample product data array - should match products from products page
    const products = [
      { id: 1, name: "Smartphone", price: 499, description: "Latest smartphone with cutting-edge features.", img: "https://via.placeholder.com/450x300?text=Smartphone" },
      { id: 2, name: "Laptop", price: 899, description: "High performance laptop for work and gaming.", img: "https://via.placeholder.com/450x300?text=Laptop" },
      { id: 3, name: "Headphones", price: 199, description: "Noise cancelling over-ear headphones.", img: "https://via.placeholder.com/450x300?text=Headphones" },
      { id: 4, name: "Gaming Laptop", price: 1300, description: "Top-tier gaming laptop with powerful GPU.", img: "https://via.placeholder.com/450x300?text=Gaming+Laptop" },
      { id: 5, name: "Wireless Earbuds", price: 120, description: "Compact earbuds with crystal clear sound.", img: "https://via.placeholder.com/450x300?text=Wireless+Earbuds" },
      { id: 6, name: "Flagship Smartphone", price: 999, description: "The best smartphone with advanced camera.", img: "https://via.placeholder.com/450x300?text=Flagship+Smartphone" }
    ];
  
    // Extract product id from URL query string
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
  
    // Find product by id
    const product = products.find(p => p.id === productId);
  
    if (!product) {
      productNameElem.textContent = "Product not found";
      productDescElem.textContent = "";
      productPriceElem.textContent = "";
      productImageElem.src = "";
      addToCartBtn.disabled = true;
      return;
    }
  
    // Populate page with product data
    productNameElem.textContent = product.name;
    productDescElem.textContent = product.description;
    productPriceElem.textContent = `$${product.price.toFixed(2)}`;
    productImageElem.src = product.img;
    productImageElem.alt = product.name;
  
    // Placeholder cart data stored in localStorage
    function getCart() {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    }
  
    function saveCart(cart) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  
    // Update cart count in header
    function updateCartCount() {
      const cart = getCart();
      const count = cart.reduce((total, item) => total + item.qty, 0);
      cartCountSpan.textContent = count;
    }
  
    // Add product to cart
    addToCartBtn.addEventListener('click', () => {
      const qty = parseInt(qtyInput.value);
      if (isNaN(qty) || qty < 1) {
        alert('Please enter a valid quantity.');
        return;
      }
  
      const cart = getCart();
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty, img: product.img });
      }
      saveCart(cart);
      updateCartCount();
      alert(`${qty} ${product.name}(s) added to your cart!`);
    });
  
    updateCartCount();
  });
  