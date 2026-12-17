/* =========================================================
   TEAM — configurações de contato
   Para atualizar, troque apenas os valores abaixo.
   whatsapp: só números, com 55 + DDD (ex.: "5581999999999")
   ========================================================= */
const TEAM = {
  whatsapp: "5581997390674",
  email: "team.edutec@gmail.com",
  instagram: "team.edutec"
};

/* ---------- utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function waLink(text) {
  if (TEAM.whatsapp) {
    return `https://wa.me/${TEAM.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  }
  return `https://ig.me/m/${TEAM.instagram}`; // sem número cadastrado, abre o direct do Instagram
}

/* ---------- links de contato ---------- */
$$("[data-wa]").forEach(a => (a.href = waLink("Olá, TEAM! Vim pelo site e quero saber mais sobre a robótica educacional.")));
if (TEAM.email) {
  const li = $(".email-item");
  li.hidden = false;
  $("[data-mail]").href = `mailto:${TEAM.email}`;
  $("[data-mail-text]").textContent = TEAM.email;
}
$("#year").textContent = new Date().getFullYear();

/* ---------- escolas parceiras ---------- */
const PARTNERS = [
  ["Colégio Triunfo", "parceiro-triunfo.jpg", "https://www.instagram.com/colegiotriunfouni1/"],
  ["Educandário Nossa Senhora Aparecida", "parceiro-ensa.jpg", "https://www.instagram.com/educandarionsaparecida/"],
  ["CEBEL - Centro Educacional Bernardo Lucas", "parceiro-cebel.jpg", "https://www.instagram.com/colegio_cebel/"]
];
const mq = $("#marquee");
if (mq) {
  const one = PARTNERS.map(([n, img, url]) => `<a class="plogo" href="${url}" target="_blank" rel="noopener" aria-label="${n} no Instagram"><img src="assets/img/${img}" alt="${n}"></a>`).join("");
  // repete o conjunto para a faixa rolar sem emenda
  mq.innerHTML = `<div class="marquee__set">${one.repeat(3)}</div><div class="marquee__set" aria-hidden="true">${one.repeat(3).replace(/<a /g, '<a tabindex="-1" ')}</div>`;
}

/* ---------- header / menu ---------- */
const topbar = $(".topbar"), menuBtn = $("#menuBtn"), nav = $("#nav");
addEventListener("scroll", () => topbar.classList.toggle("is-scrolled", scrollY > 10), { passive: true });
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", false); }));

// item ativo do menu
const sections = $$("main section[id]");
const navLinks = $$('.nav a:not(.btn)');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
}), { threshold: .12 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });

/* ---------- contadores ---------- */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  cio.unobserve(e.target);
  const el = e.target, end = +el.dataset.count, pre = el.dataset.prefix || "";
  if (reduce) return;
  const start = el.hasAttribute("data-plain") ? end - 40 : 0, t0 = performance.now(), dur = 1400;
  const tick = t => {
    const p = Math.min(1, (t - t0) / dur), v = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
    el.textContent = pre + v;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold: .6 });
$$("[data-count]").forEach(el => cio.observe(el));

/* ---------- jornada (metodologia) ---------- */
const STEPS = [
  { t: "Ideação", img: "foto-ideacao", d: "A criatividade vem antes da técnica. A turma levanta ideias, conversa, desenha e planeja o que quer construir." },
  { t: "Protótipo (reciclável)", img: "foto-prototipo-papelao", d: "A ideia ganha forma com papelão e materiais recicláveis. O protótipo torna o erro visível, e errar vira parte natural do aprendizado." },
  { t: "Circuitos eletrônicos", img: "foto-circuitos", d: "Circuitos digitais e físicos dão vida ao pensamento: LEDs, motores e sensores começam a funcionar dentro do projeto." },
  { t: "Programação em blocos", img: "foto-tela-blocos", d: "A programação em blocos mostra o resultado imediato a cada comando alterado. A lógica fica visível para a criança." },
  { t: "Hardware", img: "foto-hardware", d: "A placa Arduino, a tela LCD e os demais componentes entram quando o estudante já tem base lógica para dominá-los." },
  { t: "Projeto autoral", img: "foto-projeto-autoral", d: "O estudante cria o próprio projeto, com autoria e propósito, e apresenta o resultado no Projeto Integrador." }
];
const track = $(".journey__track"), panel = $("#jPanel"), fill = $("#jFill");
let cur = 0, auto;
STEPS.forEach((s, i) => {
  const b = document.createElement("button");
  b.className = "jstep"; b.setAttribute("role", "tab"); b.id = "jstep" + i;
  b.setAttribute("aria-controls", "jPanel");
  b.innerHTML = `<span class="jstep__dot">${i + 1}</span><span>${s.t.replace(" (", "<br>(")}</span>`;
  b.addEventListener("click", () => { stopAuto(); setStep(i); });
  track.appendChild(b);
});
const stepBtns = $$(".jstep");
track.addEventListener("keydown", e => {
  if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
  stopAuto();
  const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + STEPS.length) % STEPS.length;
  setStep(n); stepBtns[n].focus();
});
function setStep(i, instant) {
  cur = i;
  stepBtns.forEach((b, k) => {
    b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1;
    b.classList.toggle("is-done", k < i);
  });
  fill.style.width = (i / (STEPS.length - 1)) * 100 + "%";
  const s = STEPS[i];
  const apply = () => {
    $("#jImg").src = `assets/img/${s.img}.jpg`;
    $("#jImg").alt = s.t;
    $("#jNum").textContent = `Etapa ${i + 1} de 6`;
    $("#jTitle").textContent = s.t;
    $("#jText").textContent = s.d;
    panel.classList.remove("is-swap");
  };
  if (instant || reduce) return apply();
  panel.classList.add("is-swap"); setTimeout(apply, 260);
}
function stopAuto() { clearInterval(auto); auto = null; }
setStep(0, true);
// avança sozinho enquanto a seção está visível, até alguém interagir
const jio = new IntersectionObserver(([e]) => {
  if (e.isIntersecting && auto === undefined && !reduce) auto = setInterval(() => setStep((cur + 1) % STEPS.length), 4500);
  else if (!e.isIntersecting && auto) { stopAuto(); auto = undefined; }
}, { threshold: .5 });
jio.observe($(".journey"));
STEPS.forEach(s => { const im = new Image(); im.src = `assets/img/${s.img}.jpg`; });

/* ---------- apostilas ---------- */
const BOOKS = {
  1: { c: "#e8424f", p: ["Semáforo", "Garra com Joystick", "Campainha", "Cartão Iluminado"], m: "", k: ["Módulos de LED", "Servo motor", "Buzzer", "LED"] },
  2: { c: "#22a95a", p: ["Ventilador", "Motor com Joystick", "Alerta Musical", "Labirinto Elétrico"], m: "Semáforo e Jacaré", k: ["Motor CC", "Joystick", "Pushbutton", "Jumper"] },
  3: { c: "#13a39a", p: ["Girassol", "Password", "LCD", "Limpador de Para-brisa"], m: "Máquinas do campo e Jogos", k: ["Sensor LDR", "Teclado matricial", "Tela LCD", "Sensor de chuva"] },
  4: { c: "#2b3270", p: ["Dado Robótico", "Sistema de Alarme", "Moinho de Vento", "Energia Limpa"], m: "Gangorra e Humanoide", k: ["LEDs e resistores", "Sensor PIR", "Motor CC", "Pushbutton"] },
  5: { c: "#5b3cc4", p: ["Semáforo", "Servo com Joystick", "Sensor de Ré", "Genius"], m: "Máquinas do campo e Planetário", k: ["LEDs", "Servo motor", "Joystick", "Sensor ultrassônico"] }
};
const book = $("#book"), bookInner = $("#bookInner"), stage = $(".books__stage");
Object.keys(BOOKS).forEach(y => { const im = new Image(); im.src = `assets/img/apostila-${y}ano.jpg`; });
function setBook(y, animate) {
  const b = BOOKS[y];
  $$(".books__tabs button").forEach(t => t.setAttribute("aria-selected", t.dataset.year === y));
  stage.style.setProperty("--bc", b.c);
  const swap = () => {
    $("#bookImg").src = `assets/img/apostila-${y}ano.jpg`;
    $("#bookImg").alt = `Capa da apostila Robótica Educacional do ${y}º ano`;
  };
  if (animate && !reduce) { book.classList.remove("is-swap"); void book.offsetWidth; book.classList.add("is-swap"); setTimeout(swap, 250); }
  else swap();
  $("#bYear").textContent = `Apostila · ${y}º ano`;
  $("#bProjects").innerHTML = `<li><span>Conhecendo o Arduino<small>a placa Arduino Uno R3</small></span></li>` +
    b.p.map((p, i) => `<li style="animation-delay:${(i + 1) * 60}ms"><span>${p}</span></li>`).join("");
  $("#bMaker").innerHTML = b.m ? `<b>Robótica Maker:</b> projetos interdisciplinares como ${b.m}.` : "";
  $("#bParts").innerHTML = b.k.map(k => `<li>${k}</li>`).join("");
}
$$(".books__tabs button").forEach(t => t.addEventListener("click", () => setBook(t.dataset.year, true)));
$(".books__tabs").addEventListener("keydown", e => {
  if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
  const tabs = $$(".books__tabs button"), i = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
  const n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
  tabs[n].focus(); setBook(tabs[n].dataset.year, true);
});
setBook("1", false);
// inclinação 3D acompanhando o mouse
if (!reduce && matchMedia("(hover:hover)").matches) {
  book.addEventListener("mousemove", e => {
    const r = book.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    bookInner.style.transform = `rotateY(${-14 + x * 26}deg) rotateX(${4 - y * 14}deg) scale(1.02)`;
  });
  book.addEventListener("mouseleave", () => (bookInner.style.transform = ""));
}

/* ---------- kit ---------- */
const YC = { 1: "#e8424f", 2: "#22a95a", 3: "#13a39a", 4: "#2b3270", 5: "#5b3cc4" };
const ICON = {
  arduino: '<rect x="6" y="12" width="44" height="32" rx="4"/><rect class="a" x="24" y="22" width="14" height="12" rx="2"/><path d="M12 12V8M17 12V8M22 12V8M27 12V8M32 12V8M37 12V8M42 12V8M14 44v4M19 44v4M24 44v4M34 44v4M39 44v4"/><rect x="2" y="20" width="8" height="10" rx="1"/>',
  protoboard: '<rect x="4" y="12" width="48" height="32" rx="4"/><path class="a" d="M8 17h40M8 39h40"/><path d="M28 21v14" stroke-dasharray="2 3"/><g class="f"><circle cx="12" cy="25" r="1.4"/><circle cx="17" cy="25" r="1.4"/><circle cx="22" cy="25" r="1.4"/><circle cx="34" cy="25" r="1.4"/><circle cx="39" cy="25" r="1.4"/><circle cx="44" cy="25" r="1.4"/><circle cx="12" cy="31" r="1.4"/><circle cx="17" cy="31" r="1.4"/><circle cx="22" cy="31" r="1.4"/><circle cx="34" cy="31" r="1.4"/><circle cx="39" cy="31" r="1.4"/><circle cx="44" cy="31" r="1.4"/></g>',
  jumper: '<path d="M10 44c4-20 32-12 36-32"/><path class="a" d="M8 48c10-16 30-6 40-36"/><rect x="6" y="42" width="8" height="8" rx="2"/><rect x="42" y="6" width="8" height="8" rx="2"/>',
  led: '<path d="M18 30V18a10 10 0 0 1 20 0v12z"/><path d="M14 30h28M22 30v18M34 30v12"/><path class="a" d="M44 10l5-5M46 18h6M40 4l2-3"/>',
  resistor: '<path d="M4 28h10M42 28h10"/><rect x="14" y="20" width="28" height="16" rx="8"/><path class="a" d="M21 20v16M27 20v16M33 20v16"/>',
  buzzer: '<circle cx="24" cy="30" r="14"/><circle cx="24" cy="30" r="4"/><path d="M20 44v8M28 44v8"/><path class="a" d="M42 20a12 12 0 0 1 0 16M47 14a20 20 0 0 1 0 28"/>',
  pushbutton: '<rect x="12" y="22" width="32" height="22" rx="3"/><circle class="a" cx="28" cy="33" r="7"/><path d="M14 44v6M42 44v6M14 22v-6M42 22v-6"/>',
  servo: '<rect x="8" y="20" width="36" height="22" rx="3"/><circle cx="20" cy="31" r="6"/><path class="a" d="M20 31L44 12"/><circle class="a" cx="44" cy="12" r="3"/><path d="M44 31h8"/>',
  motor: '<rect x="8" y="18" width="30" height="22" rx="10"/><path d="M38 29h12"/><path class="a" d="M50 22v14M14 18v-4M24 18v-4"/><path d="M8 26l-4 0M8 32H4"/>',
  joystick: '<rect x="8" y="34" width="40" height="14" rx="4"/><path d="M28 34V18"/><circle class="a" cx="28" cy="13" r="7"/><path d="M16 41h4M36 41h4"/>',
  ldr: '<circle cx="28" cy="26" r="12"/><path class="a" d="M20 22c3 3 5-3 8 0s5-3 8 0M20 30c3 3 5-3 8 0s5-3 8 0"/><path d="M24 38v12M32 38v12"/><path d="M8 6l6 6M4 16h6"/>',
  keypad: '<rect x="10" y="6" width="36" height="44" rx="4"/><g class="f"><rect x="15" y="11" width="6" height="6" rx="1"/><rect x="25" y="11" width="6" height="6" rx="1"/><rect x="35" y="11" width="6" height="6" rx="1"/><rect x="15" y="21" width="6" height="6" rx="1"/><rect x="25" y="21" width="6" height="6" rx="1"/><rect x="35" y="21" width="6" height="6" rx="1"/><rect x="15" y="31" width="6" height="6" rx="1"/><rect x="25" y="31" width="6" height="6" rx="1"/><rect x="35" y="31" width="6" height="6" rx="1"/><rect x="25" y="41" width="6" height="6" rx="1"/></g>',
  lcd: '<rect x="4" y="12" width="48" height="32" rx="4"/><rect class="a" x="10" y="18" width="36" height="16" rx="2"/><path d="M14 24h12M14 29h20"/><path d="M10 40h4M18 40h4M26 40h4"/>',
  pot: '<circle cx="28" cy="26" r="14"/><path class="a" d="M28 26l7-9"/><path d="M18 40v10M28 40v10M38 40v10"/>',
  rain: '<rect x="8" y="24" width="40" height="24" rx="3"/><path class="a" d="M12 30h32M12 36h32M12 42h32"/><path d="M18 6c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9zM38 4c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9z"/>',
  pir: '<rect x="12" y="30" width="32" height="18" rx="3"/><path d="M14 30a14 14 0 0 1 28 0"/><path class="a" d="M22 22l4 4M28 18v6M34 22l-4 4"/><path d="M8 12a24 24 0 0 1 40 0" stroke-dasharray="3 4"/>',
  ultra: '<rect x="4" y="18" width="48" height="24" rx="3"/><circle class="a" cx="17" cy="30" r="8"/><circle class="a" cx="39" cy="30" r="8"/><path d="M24 42v8M32 42v8"/><path d="M12 10a10 10 0 0 1 10 0M34 10a10 10 0 0 1 10 0"/>'
};
const PARTS = [
  ["arduino", "Arduino Uno R3", "O cérebro dos projetos: recebe a programação e comanda luzes, motores e sensores.", [1, 2, 3, 4, 5]],
  ["protoboard", "Protoboard", "Placa de montagem sem solda, onde os componentes são encaixados e trocados com facilidade.", [1, 2, 3, 4, 5]],
  ["jumper", "Fios jumper", "Fios macho-macho e macho-fêmea que ligam a placa aos componentes.", [1, 2, 3, 4, 5]],
  ["led", "LEDs", "Pequenas luzes usadas em semáforos, alertas, jogos e cartões iluminados.", [1, 2, 3, 4, 5]],
  ["resistor", "Resistores", "Limitam a corrente elétrica e protegem os componentes do circuito.", [3, 4, 5]],
  ["buzzer", "Buzzer", "Emite sons para campainhas, alarmes, alertas musicais e jogos.", [1, 2, 4, 5]],
  ["pushbutton", "Pushbutton", "Botão que envia um comando para a placa quando é apertado.", [1, 2, 4, 5]],
  ["servo", "Servo motor", "Motor que gira em ângulos precisos, como na garra e no girassol.", [1, 3, 5]],
  ["motor", "Motor CC", "Motor de rotação contínua para ventiladores e moinhos de vento.", [2, 4]],
  ["joystick", "Joystick", "Controle de dois eixos para comandar garras, servos e motores.", [1, 2, 5]],
  ["ldr", "Sensor LDR", "Percebe a intensidade da luz, como o girassol que segue o sol.", [3]],
  ["keypad", "Teclado matricial 4x4", "Teclado para digitar senhas no projeto Password.", [3]],
  ["lcd", "Tela LCD", "Mostra textos e informações direto no projeto.", [3]],
  ["pot", "Potenciômetro", "Botão giratório que ajusta valores, como o contraste da tela LCD.", [3]],
  ["rain", "Sensor de chuva", "Detecta água para acionar o limpador de para-brisa.", [3]],
  ["pir", "Sensor PIR", "Detecta movimento e dispara o sistema de alarme.", [4]],
  ["ultra", "Sensor ultrassônico", "Mede distâncias com ultrassom, como um sensor de ré.", [5]]
];
$("#kitGrid").innerHTML = PARTS.map(([ic, n, d, ys]) => `
  <article class="part reveal is-in" data-years="${ys.join(",")}">
    <svg viewBox="0 0 56 56" aria-hidden="true">${ICON[ic]}</svg>
    <h3>${n}</h3><p>${d}</p>
    <div class="part__years" aria-label="Usado em: ${ys.map(y => y + "º ano").join(", ")}">
      ${[1, 2, 3, 4, 5].map(y => `<span class="${ys.includes(y) ? "on" : ""}" style="--yc:${YC[y]}">${y}º</span>`).join("")}
    </div>
  </article>`).join("");
$$(".kit-filter button").forEach(b => b.addEventListener("click", () => {
  $$(".kit-filter button").forEach(x => x.classList.toggle("is-on", x === b));
  const f = b.dataset.f;
  $$(".part").forEach(p => p.classList.toggle("is-off", f !== "all" && !p.dataset.years.split(",").includes(f)));
}));

/* ---------- formulário -> e-mail (FormSubmit) ---------- */
// Na primeira mensagem enviada, o FormSubmit manda um e-mail de ativação para TEAM.email.
// É só clicar em "Activate Form" uma vez; depois disso, as mensagens chegam direto.
const form = $("#waForm"), hint = $("#formHint"), sendBtn = $("#fSend");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const nome = form.nome.value.trim(), email = form.email.value.trim();
  const badEmail = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  form.nome.classList.toggle("is-bad", !nome);
  form.email.classList.toggle("is-bad", badEmail);
  if (!nome || badEmail) {
    hint.textContent = !nome ? "Conta pra gente o seu nome." : "Confira o seu e-mail para podermos responder.";
    (!nome ? form.nome : form.email).focus();
    return;
  }
  if (form._honey.value) return; // robô
  const data = {
    _subject: `Contato pelo site: ${nome}${form.escola.value.trim() ? " · " + form.escola.value.trim() : ""}`,
    _template: "table", _captcha: "false",
    Nome: nome, Perfil: form.perfil.value, Escola: form.escola.value.trim(), Cidade: form.cidade.value.trim(),
    email, Telefone: form.telefone.value.trim(), Mensagem: form.mensagem.value.trim()
  };
  sendBtn.disabled = true; sendBtn.textContent = "Enviando...";
  hint.textContent = "";
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${TEAM.email}`, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data)
    });
    const out = await r.json().catch(() => ({}));
    if (!r.ok || out.success === "false" || out.success === false) throw new Error(out.message || r.status);
    form.reset();
    hint.textContent = "Mensagem enviada! Vamos responder no seu e-mail em breve.";
  } catch (err) {
    hint.innerHTML = "";
    const p = document.createElement("span");
    p.textContent = "Não conseguimos enviar agora. Escreva para ";
    const a = document.createElement("a"); a.href = `mailto:${TEAM.email}`; a.textContent = TEAM.email;
    hint.append(p, a, document.createTextNode(" ou chame no WhatsApp."));
  } finally {
    sendBtn.disabled = false; sendBtn.textContent = "Enviar mensagem";
  }
});
