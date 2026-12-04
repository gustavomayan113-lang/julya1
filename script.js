const NUM = ""; // WhatsApp da assessoria com DDI e DDD, ex.: "5571900000000"
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const fmt = (n, d) => n.toLocaleString("pt-BR", {minimumFractionDigits: d, maximumFractionDigits: d});

document.documentElement.classList.add("js");
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold: .15});
$$(".rv").forEach(el => io.observe(el));
addEventListener("click", e => {
  if (reduce || e.target.closest("input,textarea")) return;
  ["♡", "✦", "♡", "✦", "♡"].forEach((c, i) => {
    const s = document.createElement("span"), a = i / 5 * 6.28 + Math.random();
    s.className = "burst"; s.textContent = c;
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a) * 60}px;--y:${Math.sin(a) * 60 - 20}px;color:${["#fff", "#FFE58A", "#B79CFF", "#FF6FA8"][i % 4]}`;
    document.body.append(s); setTimeout(() => s.remove(), 900);
  });
});
/* contadores */
function count(panel) {
  $$(".n", panel).forEach(el => {
    const to = +el.dataset.to, d = +(el.dataset.dec || 0), suf = el.dataset.suf || "";
    if (reduce) { el.textContent = fmt(to, d) + suf; return; }
    let s = null;
    const step = t => { s ??= t; const p = Math.min((t - s) / 900, 1);
      el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)), d) + suf;
      if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
count($("#p1"));

/* abas */
const tabs = $$('[role="tab"]');
function openTab(t) {
  tabs.forEach(b => { const on = b === t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
    $("#" + b.getAttribute("aria-controls")).hidden = !on; });
  count($("#" + t.getAttribute("aria-controls")));
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => openTab(t));
  t.addEventListener("keydown", e => {
    const k = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!k) return;
    const n = tabs[(i + k + tabs.length) % tabs.length]; n.focus(); openTab(n);
  });
});

/* proposta de parceria */
const state = {};
function render() {
  const marca = $("#marca").value.trim() || "(informar)";
  const text = `Olá! Vi o site da Julya Maciel e quero propor uma parceria.\n\nFormato: ${state.formato}\nObjetivo: ${state.objetivo}\nPrazo: ${state.prazo}\nMarca: ${marca}`;
  $("#msg").textContent = text;
  $("#send").href = NUM ? `https://wa.me/${NUM}?text=${encodeURIComponent(text)}` : "#parceria";
}
$$("fieldset[data-group]").forEach(fs => {
  const btns = $$(".chip", fs);
  state[fs.dataset.group] = btns[0].textContent;
  btns.forEach(b => b.addEventListener("click", () => {
    btns.forEach(x => x.setAttribute("aria-pressed", x === b));
    state[fs.dataset.group] = b.textContent; render();
  }));
});
$("#marca").addEventListener("input", render);
$("#send").addEventListener("click", () => {
  $("#toast").textContent = NUM ? "Abrindo o WhatsApp da assessoria." :
    "Demonstração: na versão final, este botão abre o WhatsApp da assessoria com a mensagem pronta.";
});
render();

/* lista VIP */
$("#vip").addEventListener("submit", e => {
  e.preventDefault();
  const n = $("#nome").value.trim(), z = $("#zap").value.replace(/\D/g, "");
  $("#ok").textContent = !n ? "Escreva seu nome para continuar." : z.length < 10 ? "Confira o número: informe o DDD e o telefone." :
    `Pronto, ${n.split(" ")[0]}! Demonstração: na versão final, este contato entra na lista dela.`;
});

/* adesivos arrastáveis */
$$(".sticker").forEach(el => {
  let sx, sy, ox = 0, oy = 0;
  el.addEventListener("pointerdown", e => { el.setPointerCapture(e.pointerId); sx = e.clientX - ox; sy = e.clientY - oy; el.classList.add("drag"); });
  el.addEventListener("pointermove", e => { if (!el.classList.contains("drag")) return; ox = e.clientX - sx; oy = e.clientY - sy; el.style.translate = `${ox}px ${oy}px`; });
  ["pointerup", "pointercancel"].forEach(t => el.addEventListener(t, () => el.classList.remove("drag")));
});
