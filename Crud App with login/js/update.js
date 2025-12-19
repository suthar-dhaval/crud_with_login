function normalize(s) {
  return (s || "").toString().trim().toLowerCase();
}

// duplicate checks
function isDuplicateEmail(emailVal, records, editIndex) {
  emailVal = normalize(emailVal); //email clean normalize function use
  if (!emailVal) return false;
  return records.some((record, j) => {
    const rEmail = normalize(record.email); //updated email clean
    return (
      j !== editIndex /*while editing ignore existing record*/ &&
      rEmail === emailVal
    ); /*any othr have samm email  */
  });
}

function isDuplicateName(nameVal, records, editIndex) {
  nameVal = normalize(nameVal);
  if (!nameVal) return false;
  return records.some((record, i) => {
    const rName = normalize(record.name);
    return i !== editIndex && rName === nameVal;
  });
}

function showError(input, errorSpan, message) {
  errorSpan.textContent = message;
  input.classList.add("error-border");
}

function clearError(input) {
  clearError.textContent = "";
  input.classList.remove("error-border");
}
// get selected record for editing
const editIndex = parseInt(localStorage.getItem("editIndex"), 10);
// load existing stored data from local storage
let storedRecords = JSON.parse(localStorage.getItem("records") || "[]");
if (!Array.isArray(storedRecords)) {
  storedRecords = [];
}

// Prefill form
document.addEventListener("DOMContentLoaded", () => {
  if (isNaN(editIndex) || editIndex < 0 || editIndex >= storedRecords.length) {
    window.location.href = "index.html";
    return;
  }

  const rec = storedRecords[editIndex];

  document.getElementById("name").value = rec.name || "";
  document.getElementById("tel").value = rec.tel || "";
  document.getElementById("dob").value = rec.dob || "";
  document.getElementById("email").value = rec.email || "";
});

// Update record when user click
document.getElementById("updateForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const tel = document.getElementById("tel");
  const dob = document.getElementById("dob");
  const email = document.getElementById("email");

  const nameEr = document.getElementById("nameEr");
  const telEr = document.getElementById("telEr");
  const emailEr = document.getElementById("emailEr");

  let valid = true;
  clearError(name, nameEr);
  clearError(tel, telEr);
  clearError(email, emailEr);

  //  validations for individual fields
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

  // duplicates check for name and email
  const nameVal = normalize(name.value);
  const emailVal = normalize(email.value);

  if (isDuplicateName(nameVal, storedRecords, editIndex)) {
    alert("Name already exists.");
    return;
  }

  if (isDuplicateEmail(emailVal, storedRecords, editIndex)) {
    alert("Email already exists.");
    return;
  }

  // update data in display
  storedRecords[editIndex] = {
    name: name.value.trim(),
    tel: tel.value.trim(),
    dob: dob.value.trim(),
    email: email.value.trim(),
  };

  // save back
  localStorage.setItem("records", JSON.stringify(storedRecords));

  alert("Member updated successfully!");
  window.location.href = "index.html";
});
