/* ===== Jack's — interacción ===== */

// 📲 WhatsApp del local (servicio a domicilio / eventos). 52 + 10 dígitos.
const WHATSAPP = "523441050502"; // 344 105 05 02

// Links directos de WhatsApp (botón flotante y sección contacto)
const saludo = encodeURIComponent("¡Hola Jack's! 🌽 Me interesa su catering / información.");
const waLink = `https://wa.me/${WHATSAPP}?text=${saludo}`;
document.getElementById("waFloat").href = waLink;
const waDirect = document.getElementById("waDirect");
if (waDirect) waDirect.href = waLink;

// ===== Formulario -> WhatsApp =====
const form = document.getElementById("bookingForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const requeridos = ["nombre", "tel", "fecha"];
  let ok = true;
  requeridos.forEach((id) => {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.classList.add("invalid");
      ok = false;
    } else {
      el.classList.remove("invalid");
    }
  });
  if (!ok) {
    document.querySelector(".invalid").focus();
    return;
  }

  const v = (id) => (document.getElementById(id).value || "").trim();

  // Fecha bonita en español
  let fechaTxt = v("fecha");
  const d = new Date(v("fecha") + "T00:00:00");
  if (!isNaN(d)) {
    fechaTxt = d.toLocaleDateString("es-MX", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });
  }

  const lineas = [
    "🌽 *Solicitud de catering — Jack's* 🌽",
    "",
    `👤 Nombre: ${v("nombre")}`,
    `📞 Teléfono: ${v("tel")}`,
    `🎉 Evento: ${v("tipo")}`,
    v("personas") ? `👥 Personas: ${v("personas")}` : null,
    `📅 Fecha: ${fechaTxt}`,
    v("hora") ? `🕒 Hora: ${v("hora")}` : null,
    v("lugar") ? `📍 Lugar: ${v("lugar")}` : null,
    v("mensaje") ? `📝 Antojo: ${v("mensaje")}` : null,
    "",
    "¡Espero su cotización, gracias! 🙌",
  ].filter(Boolean);

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join("\n"))}`;

  lanzarConfeti();
  setTimeout(() => window.open(url, "_blank"), 650);
});

// Quita el estado inválido al escribir
form.querySelectorAll("input, select, textarea").forEach((el) => {
  el.addEventListener("input", () => el.classList.remove("invalid"));
});

// ===== Reveal al hacer scroll =====
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ===== Confeti 🎊 =====
function lanzarConfeti() {
  const layer = document.getElementById("confettiLayer");
  const colores = ["#FFC916", "#FF9A17", "#FFD84D", "#FFB43A", "#2B2118", "#FFE27A"];
  for (let i = 0; i < 90; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colores[i % colores.length];
    c.style.animationDuration = 2.4 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.5 + "s";
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(c);
    setTimeout(() => c.remove(), 4600);
  }
}
