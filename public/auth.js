async function register() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    const res = await fetch('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
  
    document.getElementById('message').textContent = await res.text();
  }
  
  async function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
  
    const text = await res.text();
    document.getElementById('message').textContent = text;
    
    if (text === "Login successful") {
      localStorage.setItem("user", username);
      window.location.href = "index.html";
    }
  }
  
  function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
  }
  