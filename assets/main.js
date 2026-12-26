// Change this to Urvi's WhatsApp number: country code + number, digits only.
const WHATSAPP = "910000000000";
const link = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const $ = s => document.querySelectorAll(s);
$("[data-wa]").forEach(a => { a.href = link(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
const menu = document.querySelector(".menu"), nav = document.getElementById("nav");
const toggle = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => toggle(!nav.classList.contains("open"));
addEventListener("keydown", e => e.key === "Escape" && toggle(false));
addEventListener("scroll", () => document.querySelector("header").classList.toggle("on", scrollY > 10), { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 });
$(".reveal").forEach(e => io.observe(e));
$(".flip").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
document.getElementById("form")?.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target.elements;
  location.href = link(`Hi Urvi, I am ${f.n.value}. Session: ${f.s.value}. ${f.m.value}`);
});
document.getElementById("yr").textContent = new Date().getFullYear();
