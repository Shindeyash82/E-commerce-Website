document.addEventListener('DOMContentLoaded', () => {
    const usernameDisplay = document.getElementById('username-display');
    const ordersList = document.getElementById('orders-list');
    const logoutButton = document.getElementById('logout-btn');
  
    // Simulated current user info (replace with real auth system)
    const currentUser = {
      username: 'ElectroUser',
      orders: [
        { id: '1001', date: '2025-09-01', total: 499 },
        { id: '1002', date: '2025-09-15', total: 899 },
        { id: '1003', date: '2025-09-25', total: 299 }
      ]
    };
  
    // Display username
    usernameDisplay.textContent = currentUser.username;
  
    // Populate recent orders
    if(currentUser.orders.length === 0){
      ordersList.innerHTML = '<li>No recent orders found.</li>';
    } else {
      currentUser.orders.forEach(order => {
        const li = document.createElement('li');
        li.innerHTML = `Order <span class="order-id">#${order.id}</span> placed on ${order.date} - Total: $${order.total.toFixed(2)}`;
        ordersList.appendChild(li);
      });
    }
  
    // Logout button - simulate clearing auth and redirect to Home
    logoutButton.addEventListener('click', () => {
      alert('You are now logged out.');
      // Remove user data from storage or auth system here if used
      window.location.href = 'index.html';
    });
  });
  