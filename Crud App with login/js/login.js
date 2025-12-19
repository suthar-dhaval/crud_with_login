document.addEventListener("DOMContentLoaded", function () {
  const STORAGE_KEY = "users_v1";
  const LOGIN = "isLoggedIn";

  // If already logged in, redirect straight to the main app
  if (localStorage.getItem(LOGIN) === "true") {
    window.location.href = "index.html";
    return;
  }

  // try to find the form
  var form =
    document.getElementById("loginForm") || document.querySelector("form");
  if (!form) {
    console.error(
      "Login form not found. Make sure your login form has id='loginForm' or there is a <form> element on the page."
    );
    return;
  }

  // Try several common IDs / selectors for the username input
  const nameInput =
    document.getElementById("name") ||
    document.getElementById("username") ||
    document.getElementById("phone") ||
    form.querySelector('input[type="text"]') ||
    form.querySelector('input[type="email"]') ||
    null;

  // Try several common IDs / selectors for the password input
  const passInput =
    document.getElementById("password") ||
    document.getElementById("pass") ||
    form.querySelector('input[type="password"]') ||
    null;

  // Try to find error display elements (if they don't exist we create safe stand-ins)
  const nameEr = document.getElementById("nameEr") || { textContent: "" };

  const passEr = document.getElementById("passEr") || { textContent: "" };

  // Debug log so you can see what was found (remove in production)

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous errors safely
    if (nameEr) nameEr.textContent = "";
    if (passEr) passEr.textContent = "";

    // Read values only after confirming inputs exist
    const username = (nameInput.value || "").toString().trim();
    const password = passInput.value || "";

    if (username === "") {
      if (nameEr) nameEr.textContent = "Enter your Username.";
      return;
    }
    if (password === "") {
      if (passEr) passEr.textContent = "Enter your password.";
      return;
    }

    var users = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    var foundUser = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].name === username || users[i].tel === username) {
        foundUser = users[i];
        break;
      }
    }

    if (!foundUser) {
      if (nameEr) nameEr.textContent = "User not found. Please first register.";
      return;
    }

    if (foundUser.password !== password) {
      if (passEr) passEr.textContent = "Incorrect password.";
      return;
    }

    localStorage.setItem(LOGIN, "true");
    localStorage.setItem("currentUser", foundUser.name || foundUser.tel || "");
    alert("Login successful!");
    window.location.href = "index.html";
  });
});
