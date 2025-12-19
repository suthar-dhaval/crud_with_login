function isDuplicateName(nameVal, records, editIndex) {
  if (!nameVal) return false;
  return records.some((record, i) => {
    const rName = (record.name || "").toString().trim().toLowerCase();
    return i !== editIndex && rName === nameVal;
  });
}

function isDuplicateEmail(emailVal, records, editIndex) {
  if (!emailVal) return false;
  return records.some((record, j) => {
    const rEmail = (record.email || "").toString().trim().toLowerCase();
    return j !== editIndex && rEmail === emailVal;
  });
}

function showError(input, errorSpan, message) {
  errorSpan.textContent = message;
  input.classList.add("error-border");
}

function clearError(input, errorSpan) {
  errorSpan.textContent = "";
  input.classList.remove("error-border");
}

document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const tel = document.getElementById("tel");
    const dob = document.getElementById("dob");
    const email = document.getElementById("email");

    const nameEr = document.getElementById("nameEr");
    const telEr = document.getElementById("telEr");
    const emailEr = document.getElementById("emailEr");

    let valid = true;

    clearError(nameEr, nameEr);
    clearError(telEr, telEr);
    clearError(emailEr, emailEr);

    // Individual field validations (will show alerts as before)
    if (!name.value.trim()) {
      showError(name, nameEr, "Name is required");
      valid = false;
    } else if (!/^[A-Za-z ]{1,50}$/.test(name.value.trim())) {
      showError(name, nameEr, "Only alphabets and spaces (max 50) ");
      valid = false;
    }

    if (!tel.value.trim()) {
      showError(tel, telEr, "Phone is required.");
      valid = false;
    } else if (!/^\d{10}$/.test(tel.value.trim())) {
      showError(tel, telEr, "Enter 10 digits for phone number.");
      valid = false;
    }

    if (!email.value.trim()) {
      showError(email, emailEr, "Email is required.");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, emailEr, "Invalid email.");
      valid = false;
    }

    if (dob.value.trim()) {
      const d = new Date(dob.value);
      if (isNaN(d.getTime())) {
        alert("Invalid date.");
        valid = false;
      }
    }

    if (!valid) return;

    // Load records from localStorage
    const records = JSON.parse(localStorage.getItem("records") || "[]");

    const nameVal = name.value.trim().toLowerCase();
    const emailVal = email.value.trim().toLowerCase();

    // Duplicate check
    if (isDuplicateName(nameVal, records)) {
      alert("Name already exists. Please use a different name.");
      return;
    }

    if (isDuplicateEmail(emailVal, records)) {
      alert("Email already exists. Please use a different email.");
      return;
    }

    // Create new record
    const newRecord = {
      name: name.value.trim(),
      tel: tel.value.trim(),
      dob: dob.value.trim(),
      email: email.value.trim(),
    };

    // Add to array and update localStorage
    records.push(newRecord);
    localStorage.setItem("records", JSON.stringify(records));

    // Show Bootstrap Modal
    var successModal = new bootstrap.Modal(
      document.getElementById("successModal")
    );
    successModal.show();

    // Redirect when OK is clicked
    document.getElementById("closeSuccessBtn").onclick = function () {
      window.location.href = "index.html";
    };
  });
