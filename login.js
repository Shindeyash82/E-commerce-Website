document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
  
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
  
      const username = loginForm.username.value.trim();
      const password = loginForm.password.value.trim();
  
      if (!username || !password) {
        alert('Please enter both username and password.');
        return;
      }
  
      // Simulated login validation
      if (username === 'admin' && password === 'admin123') {
        alert('Login successful! Welcome to ElectroShop.');
        // Redirect to user profile or home (example)
        window.location.href = 'index.html';
      } else {
        alert('Invalid username or password. Please try again.');
      }
    });
  });
  