const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 5000);
}

document.querySelectorAll("[data-auth]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast("Anmeldung ist noch nicht verbunden. Dafür müssen Roblox-/Discord-OAuth sicher eingerichtet werden.");
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Menü öffnen" : "Menü schließen");
  mainNav.classList.toggle("open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menü öffnen");
  });
});

document.querySelectorAll(".channel").forEach((channel) => {
  channel.addEventListener("click", () => {
    document.querySelectorAll(".channel").forEach((item) => item.classList.remove("active"));
    channel.classList.add("active");
    const channelName = channel.dataset.channel;
    const title = document.querySelector("#chat-title");
    const chatMessage = document.querySelector(".chat-empty p");
    if (channelName === "staff" || channelName === "dienstplan") {
      title.textContent = `# ${channelName}`;
      chatMessage.textContent = "Dieser Kanal ist nur für verifizierte Teammitglieder zugänglich.";
      showToast("Der Staff-Bereich ist geschützt und wird nach der Anmeldung mit Rollenprüfung freigeschaltet.");
      return;
    }
    title.textContent = `# ${channelName}`;
    chatMessage.textContent = "Der Chat wird nach der sicheren Anmeldung verfügbar.";
  });
});

document.querySelector("#application-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#form-message");
  message.hidden = false;
  message.textContent = "Danke für dein Interesse! Dies ist eine Vorschau – deine Bewerbung wurde nicht versendet. Verbinde zuerst den sicheren Bewerbungsdienst.";
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
