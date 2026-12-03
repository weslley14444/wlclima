// Personalize o número abaixo com DDI + DDD + número, somente números.
const whatsappNumber = "5518991397135";
const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para limpeza ou manutenção de ar-condicionado.";
const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappLink) {
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
}

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});
