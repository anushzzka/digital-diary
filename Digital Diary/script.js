let saveBtn = document.getElementById("saveBtn");
let entryText = document.getElementById("entryText");
let entryDate = document.getElementById("entryDate");
let entriesList = document.getElementById("entriesList");
let searchBox = document.getElementById("searchBox");
let sortSelect = document.getElementById("sortSelect");
let charCount = document.getElementById("charCount");

// Character counter
entryText?.addEventListener("input", () => {
  charCount.textContent = entryText.value.length;
});

// Logout
let logout = document.getElementById("logoutBtn");
if (logout) {
  logout.onclick = () => {
    window.location.href = "login.html";
  };
}

// Theme toggle
let themeToggle = document.getElementById("themeToggle");
themeToggle.onclick = () => {
  document.body.classList.toggle("light");
  themeToggle.textContent =
    document.body.classList.contains("light") ? "🌙" : "☀️";
  localStorage.setItem("theme", themeToggle.textContent);
};

// Load entries
function loadEntries() {
  entriesList.innerHTML = "";
  let entries = JSON.parse(localStorage.getItem("diary")) || [];

  let searchText = searchBox.value.toLowerCase();
  entries = entries.filter(e => e.text.toLowerCase().includes(searchText));

  if (sortSelect.value === "newest") {
    entries.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else {
    entries.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  entries.forEach((e, i) => {
    let div = document.createElement("div");
    div.className = "entry";
    div.innerHTML =
      "<b>" + e.date + "</b><p>" + e.text + "</p>" +
      "<div class='entry-buttons'>" +
      "<button onclick='editEntry(" + i + ")'>Edit</button>" +
      "<button onclick='deleteEntry(" + i + ")'>Delete</button>" +
      "</div>";
    entriesList.appendChild(div);
  });
}

// Save Entry
saveBtn.onclick = () => {
  let text = entryText.value;
  let date = entryDate.value;
  if (!text || !date) return;

  let entries = JSON.parse(localStorage.getItem("diary")) || [];
  entries.push({ text, date });
  localStorage.setItem("diary", JSON.stringify(entries));

  entryText.value = "";
  entryDate.value = "";
  charCount.textContent = 0;
  loadEntries();
};

// Delete
function deleteEntry(i) {
  let entries = JSON.parse(localStorage.getItem("diary")) || [];
  entries.splice(i, 1);
  localStorage.setItem("diary", JSON.stringify(entries));
  loadEntries();
}

// Edit
function editEntry(i) {
  let entries = JSON.parse(localStorage.getItem("diary")) || [];
  entryText.value = entries[i].text;
  entryDate.value = entries[i].date;
  deleteEntry(i);
}

loadEntries();

searchBox.oninput = loadEntries;
sortSelect.onchange = loadEntries;
