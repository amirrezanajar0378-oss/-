const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

// برای فعال‌کردن فرم، ایمیل خودت را در خط زیر قرار بده.
const CONTACT_EMAIL = "your-email@example.com";

if (localStorage.getItem("portfolio-theme") === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeToggle.textContent = isLight ? "☾" : "☼";
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (CONTACT_EMAIL === "your-email@example.com") {
    formNote.textContent = "ابتدا ایمیل خودت را در متغیر CONTACT_EMAIL داخل فایل script.js وارد کن.";
    return;
  }
  const data = new FormData(contactForm);
  const subject = encodeURIComponent("پیام از وب‌سایت شخصی");
  const body = encodeURIComponent(
    "نام: " + data.get("name") + "\nایمیل: " + data.get("email") + "\n\nپیام:\n" + data.get("message")
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});