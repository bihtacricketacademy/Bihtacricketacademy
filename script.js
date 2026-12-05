const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("admissionForm");
form?.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const fields = [
    "BIHTA CRICKET ACADEMY — ADMISSION ENQUIRY",
    `Player Name: ${data.get("name")}`,
    `Age: ${data.get("age")}`,
    `Parent/Guardian: ${data.get("guardian") || "Not provided"}`,
    `Mobile: ${data.get("phone")}`,
    `Gender: ${data.get("gender")}`,
    `Skill Level: ${data.get("level")}`,
    `Training: ${data.get("program")}`,
    `Address / Message: ${data.get("message") || "Not provided"}`
  ];
  const message = encodeURIComponent(fields.join("\n"));
  document.getElementById("formStatus").textContent = "Opening WhatsApp. Please press Send there to complete your enquiry.";
  window.open(`https://wa.me/917050212100?text=${message}`, "_blank", "noopener,noreferrer");
});
