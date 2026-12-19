// Número que recibe las confirmaciones, con lada de país (ej. "5219991234567").
// Vacío: WhatsApp deja elegir el contacto.
const WHATSAPP = "5219979770027";
const FECHA = new Date("2027-02-27T18:00:00-06:00"); // hora de Mérida
const $ = (id) => document.getElementById(id);
const wa = (tel, texto) =>
  `https://wa.me/${tel}?text=${encodeURIComponent(texto)}`;
const plural = (n) => `${n} invitado${n === 1 ? "" : "s"}`;
//Contador
function tic() {
  const t = Math.max(0, Math.floor((FECHA - Date.now()) / 1000));
  $("d").textContent = String(Math.floor(t / 86400)).padStart(3, "0");
  [
    ["h", (t / 3600) % 24],
    ["m", (t / 60) % 60],
    ["s", t % 60],
  ].forEach(
    ([id, v]) => ($(id).textContent = String(Math.floor(v)).padStart(2, "0")),
  );
}
tic();
setInterval(tic, 1000);
//Linternas dinamicas decoracion
for (let i = 0; i < 10; i++) {
  const l = new Image();
  l.src = `img/linterna_0${[1, 4, 7, 8][i % 4]}.png`;
  l.alt = "";
  l.style.cssText = `left:${Math.random() * 92}%;width:${18 + Math.random() * 24}px;animation-duration:${12 + Math.random() * 10}s;animation-delay:${Math.random() * 12}s`;
  $("cielo").append(l);
}

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const o = new IntersectionObserver((es) =>
    es.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  );
  document.querySelectorAll(".reveal").forEach((s) => o.observe(s));
}

$("confirmar").href = wa(
  WHATSAPP,
  "Hola, confirmo mi asistencia a los XV de Jimena."
);

// ---- Música de fondo ----
const audio = document.getElementById("audio");
const btnMusica = document.getElementById("musica");
audio.volume = 0.7;
let silenciado = false;

const aviso = document.getElementById("aviso");
const cerrarAviso = () => {
  aviso.classList.add("sale");
  setTimeout(() => aviso.hidden = true, 500);
};
const iniciar = () => {
  if (silenciado) return;
  audio.play().then(() => { quitarRespaldo(); cerrarAviso(); }).catch(() => {});
};
// Respaldo: el primer toque en cualquier parte también inicia la música.
const respaldo = e => { if (!btnMusica.contains(e.target)) iniciar(); };
const eventos = ["click", "pointerup", "touchend", "keydown"];
const quitarRespaldo = () => eventos.forEach(ev => removeEventListener(ev, respaldo));
eventos.forEach(ev => addEventListener(ev, respaldo, { passive: true }));

// Aviso junto al botón: aparece al entrar y se oculta solo.
setTimeout(() => { if (audio.paused && !silenciado) { aviso.hidden = false; setTimeout(cerrarAviso, 10000); } }, 1200);
document.getElementById("activar").addEventListener("click", iniciar);

btnMusica.addEventListener("click", () => {
  // Si aún no suena, el primer toque la inicia (no la silencia)
  if (audio.paused && !silenciado) { iniciar(); return; }
  silenciado = !silenciado;
  btnMusica.setAttribute("aria-pressed", silenciado);
  btnMusica.setAttribute("aria-label", silenciado ? "Activar música" : "Silenciar música");
  if (silenciado) audio.pause(); else audio.play().catch(() => {});
});

// Pausa al salir de la pestaña o apagar la pantalla, y reanuda al volver
document.addEventListener("visibilitychange", () => {
  if (document.hidden) audio.pause(); else if (!silenciado && audio.currentTime > 0) audio.play().catch(() => {});
});
