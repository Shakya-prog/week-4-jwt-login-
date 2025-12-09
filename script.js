// Fake Users
const users = [
  { email: "admin@example.com", password: "admin123", role: "admin" },
  { email: "user@example.com", password: "user123", role: "user" },
];

// Elements
const loginPage = document.getElementById("login-page");
const userPage = document.getElementById("user-page");
const adminPage = document.getElementById("admin-page");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const goAdmin = document.getElementById("goAdminBtn");
const goUser = document.getElementById("goUserBtn");

// Login Event
loginBtn.onclick = () => {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  const user = users.find((u) => u.email === email && u.password === pass);

  if (!user) {
    alert("Invalid login!");
    return;
  }

  // Fake JWT (for demo only)
  const jwt = {
    email: user.email,
    role: user.role,
  };

  localStorage.setItem("jwt", JSON.stringify(jwt));

  showUserPage();
};

// Show User Page
function showUserPage() {
  loginPage.classList.add("hidden");
  adminPage.classList.add("hidden");

  userPage.classList.remove("hidden");
}

// Show Admin Page (only if admin)
goAdmin.onclick = () => {
  const tokenStr = localStorage.getItem("jwt");
  const token = tokenStr ? JSON.parse(tokenStr) : null;

  if (!token || token.role !== "admin") {
    alert("Access Denied! Only admins can view this page.");
    return;
  }

  userPage.classList.add("hidden");
  adminPage.classList.remove("hidden");
};

// go back to user page
const backUser = goUser;
backUser.onclick = showUserPage;

// Logout
function logout() {
  localStorage.removeItem("jwt");
  loginPage.classList.remove("hidden");
  adminPage.classList.add("hidden");
  userPage.classList.add("hidden");
}

// Attach logout handler to any logout button(s)
const logoutBtns = document.querySelectorAll("#logoutBtn");
logoutBtns.forEach((btn) => btn.addEventListener("click", logout));

// Auto Login Check
window.onload = () => {
  const token = localStorage.getItem("jwt");
  if (token) showUserPage();
};