document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const pageNumberSpan = document.getElementById('pageNumber');
  
    // Sample product data array
    const products = [
      { id: 1, name: "Smartphone", price: 499, category: "smartphones", img: "https://via.placeholder.com/250x180?text=Smartphone" },
      { id: 2, name: "Laptop", price: 899, category: "laptops", img: "https://via.placeholder.com/250x180?text=Laptop" },
      { id: 3, name: "Headphones", price: 199, category: "headphones", img: "https://via.placeholder.com/250x180?text=Headphones" },
      { id: 4, name: "Gaming Laptop", price: 1300, category: "laptops", img: "https://via.placeholder.com/250x180?text=Gaming+Laptop" },
      { id: 5, name: "Wireless Earbuds", price: 120, category: "headphones", img: "https://via.placeholder.com/250x180?text=Wireless+Earbuds" },
      { id: 6, name: "Flagship Smartphone", price: 999, category: "smartphones", img: "https://via.placeholder.com/250x180?text=Flagship+Smartphone" },
      { id: 7, name: "Bluetooth Speaker", price: 80, category: "headphones", img: "https://via.placeholder.com/250x180?text=Bluetooth+Speaker" },
      { id: 8, name: "Ultrabook", price: 700, category: "laptops", img: "https://via.placeholder.com/250x180?text=Ultrabook" },
      { id: 9, name: "Budget Smartphone", price: 199, category: "smartphones", img: "https://via.placeholder.com/250x180?text=Budget+Smartphone" },
      // Add more as needed for pagination demonstration
    ];
  
    // Pagination and filtering state
    let currentPage = 1;
    const itemsPerPage = 4;
    let currentCategory = "all";
  
    // Render products in grid
    function renderProducts() {
      productGrid.innerHTML = "";
  
      let filteredProducts = currentCategory === "all" 
        ? products 
        : products.filter(p => p.category === currentCategory);
  
      const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
      if(currentPage > totalPages) currentPage = totalPages;
  
      if (totalPages === 0) {
        productGrid.innerHTML = "<p>No products found in this category.</p>";
        pageNumberSpan.textContent = 0;
        prevPageBtn.disabled = true;
        nextPageBtn.disabled = true;
        return;
      }
  
      const startIndex = (currentPage - 1) * itemsPerPage;
      const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  
      paginatedProducts.forEach(product => {
        const article = document.createElement('article');
        article.classList.add('product-card');
        article.setAttribute('data-id', product.id);
  
        article.innerHTML = `
          <img src="${product.img}" alt="${product.name}" />
          <h3>${product.name}</h3>
          <p>$${product.price}</p>
          <a href="product-details.html?id=${product.id}" class="btn-secondary">View Details</a>
        `;
  
        productGrid.appendChild(article);
      });
  
      // Update pagination buttons and page number
      pageNumberSpan.textContent = currentPage;
      prevPageBtn.disabled = currentPage === 1;
      nextPageBtn.disabled = currentPage === totalPages;
    }
  
    // Category filter event handlers
    categoryButtons.forEach(button => {
      button.addEventListener('click', () => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentCategory = button.getAttribute('data-category');
        currentPage = 1;
        renderProducts();
      });
    });
  
    // Pagination buttons event handlers
    prevPageBtn.addEventListener('click', () => {
      if(currentPage > 1) {
        currentPage--;
        renderProducts();
      }
    });
  
    nextPageBtn.addEventListener('click', () => {
      currentPage++;
      renderProducts();
    });
  
    // Initial render
    renderProducts();
  });
  