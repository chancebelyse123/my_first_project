document.addEventListener("DOMContentLoaded", function () {
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  loginBtn.addEventListener("click", function () {
    loginBtn.classList.add("active");
    registerBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  });

  registerBtn.addEventListener("click", function () {
    registerBtn.classList.add("active");
    loginBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  });

  // Basic form submission handling
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Login functionality would be implemented here.");
  });

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const password = registerForm.querySelector(
      'input[type="password"]:nth-child(3)',
    ).value;
    const confirmPassword = registerForm.querySelector(
      'input[type="password"]:nth-child(4)',
    ).value;
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    alert("Registration functionality would be implemented here.");
  });
});
