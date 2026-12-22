// Dark and light mode
const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// Use the saved choice, or else the device setting
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch {}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}

menuBtn.addEventListener("click", () => {
  setMenu(!nav.classList.contains("open"));
});

const navLinks = nav.querySelectorAll("a");
navLinks.forEach(link => link.addEventListener("click", () => setMenu(false)));

// Highlight the current section in the menu
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("main section").forEach(section => observer.observe(section));

// Show initials if the profile image is missing
const profileImg = document.getElementById("profileImg");

function hideBrokenImage() {
  profileImg.style.display = "none";
}

profileImg.addEventListener("error", hideBrokenImage);
if (profileImg.complete && profileImg.naturalWidth === 0) hideBrokenImage();

// Copy email button
const copyStatus = document.getElementById("copyStatus");

document.getElementById("copyBtn").addEventListener("click", async () => {
  const email = "ratnalapavithra7@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied.";
  } catch {
    copyStatus.textContent = "Could not copy. Please select the email above and copy it.";
  }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();