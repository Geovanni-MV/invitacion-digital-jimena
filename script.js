// Número que recibe las confirmaciones, con lada de país (ej. "5219991234567").
// Vacío: WhatsApp deja elegir el contacto.
const WHATSAPP = "";
const FECHA = new Date("2027-02-27T18:00:00-06:00"); // hora de Mérida
const $ = (id) => document.getElementById(id);
const wa = (tel, texto) =>
  `https://wa.me/${tel}?text=${encodeURIComponent(texto)}`;
const plural = (n) => `${n} invitado${n === 1 ? "" : "s"}`;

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

// Si el enlace trae un pase (?invitado=...&pases=...), se muestra y se oculta el formulario.
const q = new URLSearchParams(location.search);
const invitado = q.get("invitado"),
  pases = Number(q.get("pases")) || 1;
if (invitado) {
  $("envio").hidden = true;
  $("pase").hidden = false;
  $("pase").textContent = `Pase para ${invitado}: ${plural(pases)}`;
}
$("confirmar").href = wa(
  WHATSAPP,
  invitado
    ? `Hola, somos ${invitado}. Confirmamos ${plural(pases)} para los XV de Jimena.`
    : "Hola, confirmo mi asistencia a los XV de Jimena.",
);

let n = 3;
const cambiar = d => {
  n = Math.min(3, Math.max(1, n + d));
  $("num").textContent = plural(n);
};
$("menos").onclick = () => cambiar(-1);
$("mas").onclick = () => cambiar(1);
$("form").onsubmit = (e) => {
  e.preventDefault();
  const nombre = $("nombre").value.trim();
  if (!nombre) return $("nombre").focus();
  const url = new URL(location.href.split("?")[0]);
  url.search = new URLSearchParams({ invitado: nombre, pases: n });
  window.open(
    wa(
      "",
      `${nombre}, te invitamos a los XV de Jimena. Tu pase es para ${plural(n)}: ${url}`,
    ),
    "_blank",
  );
};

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
