const recordList = document.getElementById("record-list");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const logoutBtn = document.getElementById("logoutBtn");

// // Redirect to login page if user is not logged in
const LOGIN_KEY = "isLoggedIn";
if (localStorage.getItem(LOGIN_KEY) !== "true") {
  // If this script runs on other pages where login is not required, consider guarding this.
  window.location.href = "login.html";
}

let records = JSON.parse(localStorage.getItem("records") || "[]");
// load registered users list (accounts)
let users_v1 = JSON.parse(localStorage.getItem("users_v1") || "[]");

function displayRecords(recordsToShow = null) {
  if (!recordList) return;

  // ✅ Use recordsToShow if given, otherwise use main records array
  const currentRecords = recordsToShow || records;

  recordList.innerHTML = "";

  if (!Array.isArray(currentRecords) || currentRecords.length === 0) {
    recordList.innerHTML = `<tr><td colspan="5" class="text-center text-danger">No Record Found</td></tr>`;
    return;
  }

  currentRecords.forEach((r) => {
    // index from original recor
    const safeIndex = records.indexOf(r);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${r.name || ""}</td>
      <td>${r.tel || ""}</td>
      <td>${r.dob || ""}</td>
<td><a href="mailto:${r.email}" class="text-decoration: underlineu
">${
      r.email || ""
    }</a></td>
      <td>
        <button class="btn btn-sm" style="background: #5D4037; color:white;" onclick="editRecord(${safeIndex})"><i class="bi bi-pencil"></i> Edit</button>
        <button class="btn  btn-sm" id="deleteBtn" style="background: #5D4037; color:white;" onclick="deleteRecord(${safeIndex})"><i class="bi bi-trash"></i> Delete</button>
      </td>
    `;
    recordList.appendChild(row);
  });
}

let recordIndexToDelete = -1;

function deleteRecord(index) {
  if (!Array.isArray(records) || index < 0 || index >= records.length) return;

  recordIndexToDelete = index;
  const deleteModal = new bootstrap.Modal(
    document.getElementById("deleteModal")
  );
  deleteModal.show();
}

function editRecord(index) {
  if (!Array.isArray(records) || index < 0 || index >= records.length) return;

  localStorage.setItem("editIndex", index);
  localStorage.setItem("editRecords", JSON.stringify(records));
  window.location.href = "update.html";
}

displayRecords();

function searchRecords() {
  const query = (searchInput.value || "").trim().toLowerCase();

  if (!query) {
    displayRecords();
    return;
  }

  const filteredRecords = records.filter(
    (record) =>
      (record.name || "").toLowerCase().includes(query) ||
      (record.email || "").toLowerCase().includes(query) ||
      (record.tel || "").toLowerCase().includes(query)
  );

  displayRecords(filteredRecords);
  console.log("Search:", query, "→", filteredRecords);
}

if (searchBtn) searchBtn.addEventListener("click", searchRecords);

if (searchInput) {
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") searchRecords();
  });
}

const sidebar = document.getElementById("sidebar");
if (sidebar) {
  const closeButton = sidebar.querySelector(".btn-close");
  if (closeButton)
    closeButton.addEventListener("click", () =>
      sidebar.classList.remove("show")
    );
}

// localStorage.clear("editrecord")
document.getElementById("confirmLogout").addEventListener("click", function () {
  // Clear login info
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  // Redirect to login page
  window.location.href = "login.html";
});

// Handle delete confirmation
document.getElementById("confirmDelete").addEventListener("click", function () {
  if (recordIndexToDelete >= 0) {
    records.splice(recordIndexToDelete, 1);
    localStorage.setItem("records", JSON.stringify(records));
    displayRecords();

    // Hide the modal
    const deleteModal = bootstrap.Modal.getInstance(
      document.getElementById("deleteModal")
    );
    deleteModal.hide();

    // Reset the index
    recordIndexToDelete = -1;
  }
});

document.getElementById("deleteAcc").addEventListener("click", function () {
  // Delete only the currently logged-in user's account from users_v1
  const currentUser = localStorage.getItem("currentUser");

  // Reload users from storage in case they changed elsewhere
  let users_v1 = JSON.parse(localStorage.getItem("users_v1") || "[]");

  // Find index by username, name or phone (tel)
  const idx = users_v1.findIndex(
    (u) => u && (u.name === currentUser || u.tel === currentUser)
  );

  // Remove the user from local storage
  users_v1.splice(idx, 1);
  localStorage.setItem("users_v1", JSON.stringify(users_v1));

  // for logout
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  // close deelete conformation modal
  const delModal = bootstrap.Modal.getInstance(
    document.getElementById("delAcc")
  );
  if (delModal) delModal.hide();

  // show pop up for ok button
  const conDelModal = new bootstrap.Modal(document.getElementById("conDel"));
  conDelModal.show();
});
