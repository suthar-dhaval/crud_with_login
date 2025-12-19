// === register.js (minimal fixes; no new features) ===
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "users_v1";
  const form = document.getElementById("registerForm");

  const nameEl = document.getElementById("name");
  const telEl = document.getElementById("tel");
  const passEl = document.getElementById("password");
  const addrEl = document.getElementById("address");

  const nameEr = document.getElementById("nameEr");
  const telEr = document.getElementById("telEr");
  const passEr = document.getElementById("passEr");
  const addEr = document.getElementById("addEr");

  // If form not found, stop (prevents JS errors)
  if (!form) return;

  // Helper functions
  const validName = (s) => /^[A-Za-z ]{2,50}$/.test(s);
  const validtel = (p) => /^\d{10}$/.test(p);
  const validPassword = (p) => p && p.length >= 6;

  const loadUsers = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  const saveUsers = (arr) =>
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Clear old errors (guarded)
    if (nameEr) nameEr.textContent = "";
    if (telEr) telEr.textContent = "";
    if (passEr) passEr.textContent = "";
    if (addEr) addEr.textContent = "";

    const name = ((nameEl && nameEl.value) || "").trim();
    const tel = ((telEl && telEl.value) || "").trim();
    const password = (passEl && passEl.value) || "";
    const address = ((addrEl && addrEl.value) || "").trim();

    let valid = true;

    if (!validName(name)) {
      if (nameEr) nameEr.textContent = "Enter a valid name (letters only).";
      valid = false;
    }
    if (!validtel(tel)) {
      if (telEr) telEr.textContent = "Enter 10-digit tel number.";
      valid = false;
    }
    if (!validPassword(password)) {
      if (passEr)
        passEr.textContent = "Password must be at least 6 characters.";
      valid = false;
    }
    if (!address) {
      if (addEr) addEr.textContent = "Address is required.";
      valid = false;
    }
    if (!valid) return;

    // Check duplicates
    const users = loadUsers();
    if (users.some((u) => u.tel === tel)) {
      if (telEr) telEr.textContent = "tel already registered. Please login.";
      return;
    }

    // Save new user
    users.push({ name, tel, password, address });
    saveUsers(users);
    // renderTable();

    // Clear form (guarded)
    if (nameEl) nameEl.value = "";
    if (telEl) telEl.value = "";
    if (passEl) passEl.value = "";
    if (addrEl) addrEl.value = "";

    // Redirect to login page after register
    alert("Registered successfully! Redirecting to login page...");
    window.location.href = "login.html";
  });
});
