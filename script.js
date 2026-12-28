// CHANGE THIS: your WhatsApp number with country code, digits only (no + or spaces)
const WHATSAPP_NUMBER = "2348146772397";

document.querySelectorAll(".wa").forEach(link => {
  const item = link.dataset.item;
  const message = item
    ? `Hello Freshome, I'm interested in: ${item}`
    : "Hello Freshome, I'd like to make an enquiry.";
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// Show the placeholder label until a real image is added
document.querySelectorAll(".ph img").forEach(img => {
  const loaded = () => img.parentElement.classList.add("loaded");
  const missing = () => img.remove();
  if (img.complete) (img.naturalWidth ? loaded : missing)();
  else { img.onload = loaded; img.onerror = missing; }
});

const menu = document.querySelector(".menu");
const links = document.querySelector("#links");
const setMenu = open => {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

const track = document.querySelector(".track");
const slide = direction => track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
document.querySelector(".prev").addEventListener("click", () => slide(-1));
document.querySelector(".next").addEventListener("click", () => slide(1));

document.querySelector("#year").textContent = new Date().getFullYear();
