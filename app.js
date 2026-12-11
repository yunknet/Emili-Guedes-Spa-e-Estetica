/* =========================================================
   Emili Guedes Spa & Estética — interações
   Para atualizar preços/serviços, edite apenas o objeto CATALOGO abaixo.
   ========================================================= */
const WHATSAPP = "5538992250751";
const IMG = (n) => `assets/img/${n}.webp`;

const CATALOGO = {
  /* Textos, preços e durações copiados dos catálogos oficiais (Canva):
     emiliguedespaestetica.my.canva.site/headspa e /clinicaestetica */
  spa: [
    { id: "combo-renovacao", cat: "Combos", img: "s_renovacao", nome: "Combo Renovação",
      desc: "Uma experiência completa para relaxar da cabeça aos pés.",
      inclui: ["Escalda-pés revigorante, acompanhado de sua escolha sensorial.", "Revitalização facial com esfoliação, nutrição, hidratação e massagem.", "Terapia capilar com limpeza, hidratação profunda, massagem e secagem terapêutica."],
      escolha: "Escolha sua experiência de massagem:",
      opcoes: [
        { label: "Massagem relaxante costas, braços, ombros e panturrilhas no combo", dur: "Duração: 1h40min", preco: 369 },
        { label: "Massagem com pedras quentes no combo", dur: "Duração: 1h50min", preco: 439 },
        { label: "Massagem terapêutica no combo", dur: "Duração: 1h50min", preco: 459 },
        { label: "Drenagem linfática no combo", dur: "Duração: 2h40min", preco: 490 },
      ] },
    { id: "combo-harmonia", cat: "Combos", img: "s_harmonia", nome: "Combo Harmonia", dur: "1h15min", preco: 309,
      desc: "Ideal para quem precisa de uma pausa na rotina, com relaxamento e renovação.",
      inclui: ["Escalda-pés revigorante, acompanhado de sua escolha sensorial.", "Revitalização facial com esfoliação, nutrição, hidratação e massagem.", "Terapia capilar com limpeza, hidratação profunda, massagem e secagem terapêutica."] },
    { id: "combo-encanto", cat: "Combos", img: "s_encanto", nome: "Combo Encanto", dur: "1h", preco: 239,
      desc: "Perfeito para quem tem pouco tempo, mas valoriza o autocuidado.",
      inclui: ["Revitalização facial com esfoliação, nutrição, hidratação e massagem.", "Terapia capilar com limpeza, hidratação profunda, massagem e secagem terapêutica."] },
    { id: "combo-duplo", cat: "SPA Duplo", img: "s_duplo", nome: "Combo Duplo", dur: "1h 40min", preco: 639,
      desc: "O Combo Renovação em Dupla é a escolha perfeita para uma experiência completa, relaxante e memorável, criada para transformar o cuidado a dois em um ritual de amor e presença.",
      incluiTitulo: "O que está incluso (para cada pessoa):",
      inclui: ["Escalda-pés revigorante com escolha sensorial.", "Revitalização facial com esfoliação, nutrição, hidratação e massagem.", "Terapia capilar com limpeza, hidratação profunda, massagem e secagem terapêutica.", "Massagem relaxante nas costas e braços, ombros e panturrilha."] },
    { id: "combo-alegria", cat: "Kids", tag: "De 6 a 14 anos", img: "s_kids", nome: "Combo Alegria", dur: "45min", preco: 209,
      desc: "Um momento de cuidado, diversão e bem-estar para os pequenos! Uma experiência relaxante e divertida, feita com carinho e produtos suaves, próprios para crianças.",
      inclui: ["Degustação de bombons deliciosos.", "Escalda-pés revigorante para relaxar.", "Facial: Hidratação delicada para cuidar da pele com muito amor.", "Capilar: Esfoliação suave no couro cabeludo, hidratação profunda e secagem com técnica relaxante."] },
    { id: "massagem-terapeutica", cat: "Avulsos", img: "s_terapeutica", nome: "Massagem Terapêutica", preco: 149,
      desc: "Em meio à rotina agitada, cuidar de si é essencial. A massagem terapêutica alivia tensões, ativa a circulação, reduz o estresse e promove relaxamento profundo.",
      chips: ["Massagem manual", "Ventosaterapia", "Pedras quentes", "Aromaterapia"] },
    { id: "massagem-relaxante", cat: "Avulsos", img: "s_relaxante", nome: "Massagem Relaxante", preco: 120,
      desc: "Uma experiência completa de bem-estar, que alivia tensões, melhora a circulação e proporciona relaxamento profundo para corpo e mente.",
      chips: ["Costas", "Ombros", "Braços", "Mãos", "Panturrilhas", "Pés"] },
    { id: "drenagem-spa", cat: "Avulsos", img: "s_drenagem_spa", nome: "Drenagem Linfática", preco: 140,
      desc: "Técnica suave que estimula o sistema linfático, reduz o inchaço, melhora a circulação e promove leveza e bem-estar." },
    { id: "pedras-quentes", cat: "Avulsos", img: "s_pedras", nome: "Terapia Pedras Quentes", preco: 129,
      desc: "É uma massagem relaxante feita com pedras aquecidas que ajudam a aliviar dores musculares, reduzir o estresse e melhorar a circulação. Proporciona bem-estar, equilíbrio e uma sensação profunda de relaxamento.",
      chips: ["Massagem manual", "Pedras quentes", "Aromaterapia"] },
    { id: "spa-pes", cat: "Avulsos", img: "s_spa_pes", nome: "Spa dos Pés", preco: 100,
      desc: "Relaxe com um escalda-pés aromático, esfoliação suave e hidratação profunda, proporcionando leveza e bem-estar aos seus pés.",
      chips: ["Escalda-pés aromático", "Esfoliação suave", "Hidratação profunda"] },
    { id: "terapia-capilar", cat: "Avulsos", img: "s_terapia_capilar", nome: "Terapia Capilar", preco: 169,
      desc: "Tratamento que une tecnologia e ativos para cuidar da saúde do couro cabeludo e favorecer fios mais fortes e saudáveis.",
      chips: ["Alta frequência", "Limpeza capilar", "Hidratação profunda com vapor de ozônio", "Massagem relaxante nos ombros e pescoço", "Secagem terapêutica"] },
    { id: "revitalizacao-facial", cat: "Avulsos", tag: "Geoterapia e massagem", img: "s_revitalizacao", nome: "Revitalização Facial", preco: 109,
      desc: "Tratamento que revitaliza, nutre e hidrata a pele, proporcionando mais firmeza e um efeito lifting imediato.",
      chips: ["Esfoliação", "Nutrição", "Hidratação profunda", "Massagem relaxante"] },
  ],
  estetica: [
    { id: "limpeza-convencional", cat: "Limpezas de pele", img: "e_limpeza", nome: "Limpeza de Pele Convencional",
      desc: "Remove cravos, mílios e células mortas, deixando a pele mais limpa, uniforme e saudável. Pode incluir peeling de diamante e ledterapia para melhores resultados.",
      opcoes: [ { label: "Com a Emili", preco: 160 }, { label: "Com a equipe de Emili", preco: 130 } ],
      notas: ["Todas as quartas, com a equipe: de R$ 130 por R$ 110 (valor válido apenas para pagamento à vista, em dinheiro em espécie).", "Procedimento realizado pela equipe Carol e Maria Eduarda."] },
    { id: "limpeza-4d", cat: "Limpezas de pele", img: "e_limpeza4d", nome: "Limpeza de Pele 4D",
      desc: "Sucção profunda que remove impurezas e cravos, combinada com peeling de diamante e tecnologias que uniformizam, controlam a oleosidade e melhoram a firmeza. Finalização com ativos específicos e ledterapia regeneradora.",
      opcoes: [ { label: "Com a Emili", preco: 200 }, { label: "Com a equipe de Emili", preco: 170 } ],
      notas: ["Todas as quartas, com a equipe: de R$ 170 por R$ 140 (valor válido apenas para pagamento à vista, em dinheiro em espécie).", "Procedimento realizado pela equipe Carol e Maria Eduarda."] },
    { id: "dermaplaning", cat: "Limpezas de pele", img: "e_dermaplaning", nome: "Dermaplaning (adicional)", preco: 50,
      desc: "Adicione o dermaplaning a qualquer uma das limpezas por apenas mais R$ 50,00.",
      notas: ["Todas as quartas: adicione por apenas mais R$ 30,00."] },
    { id: "skin-tech", cat: "Limpeza Skin Tech", img: "e_skintech", nome: "Limpeza Skin Tech",
      desc: "A Limpeza Skin Tech é um protocolo de limpeza de pele mais moderno e completo, que combina técnicas de higienização profunda com tecnologia para remover impurezas, controlar a oleosidade e melhorar a qualidade da pele. A extração é realizada por meio de equipamento, sem extração manual!",
      chips: ["Limpeza profunda dos poros", "Redução de cravos e impurezas", "Pele mais fresca e equilibrada", "Mais viço, maciez e luminosidade"],
      opcoes: [ { label: "Valor", preco: 260 }, { label: "Sexta-feira", sub: "Pagamento à vista, em dinheiro em espécie e pix", preco: 189 } ] },
    { id: "peeling-mar-morto", cat: "Peelings", tag: "Incluso pós peeling", img: "e_marmorto", nome: "Peeling do Mar Morto",
      desc: "100% natural, promove descamação entre 3 a 5 dias, renovando a pele de forma intensa. Indicado para manchas de acne, deixa a pele mais clara, uniforme, viçosa e com aspecto jovem e saudável.",
      opcoes: [ { label: "Facial", preco: 390 }, { label: "Costas", preco: 650 } ] },
    { id: "peeling-evolution", cat: "Peelings", img: "e_evolution", nome: "Peeling Evolution", preco: 800, unidade: "3 sessões",
      desc: "Clareia melasmas e manchas de acne, promove rejuvenescimento e uniformiza o tom da pele. Aplicação por 3 dias e cuidados em casa para potencializar os resultados. Evite sol e não é indicado antes de viagens à praia." },
    { id: "peeling-diamante", cat: "Peelings", img: "e_diamante", nome: "Peeling Diamante", preco: 130, unidade: "por sessão",
      desc: "Renova a pele através de uma esfoliação com ponteira diamantada a vácuo. Melhora a textura, estimula o colágeno, controla a oleosidade e suaviza poros e imperfeições. Indolor, sem descamação ou vermelhidão. Resultados em média de 4 a 6 sessões." },
    { id: "peeling-quimico", cat: "Peelings", img: "e_quimico", nome: "Peeling Químico", preco: 130, unidade: "por sessão",
      desc: "Utiliza ácidos para renovar as camadas da pele, ajudando a tratar manchas, acne e sinais de envelhecimento." },
    { id: "acne", cat: "Tratamentos faciais", img: "e_acne", nome: "Acne e Cicatrizes", preco: 1200, apartir: true,
      desc: "Programa personalizado para tratar espinhas e marcas deixadas por elas, com resultados visíveis na textura e aparência da pele." },
    { id: "melasma", cat: "Tratamentos faciais", img: "e_melasma", nome: "Tratamento para Melasma", preco: 800, apartir: true,
      desc: "Foco na uniformização da pele e clareamento de manchas escuras, utilizando tecnologias e ativos específicos." },
    { id: "verrugas", cat: "Tratamentos faciais", img: "e_verrugas", nome: "Cauterização de Verrugas", preco: 180, apartir: true,
      desc: "Procedimento rápido e eficaz para remover pequenas verrugas da face e pescoço com jato de plasma." },
    { id: "drenagem", cat: "Tratamentos corporais", tag: "Método Renata França", img: "e_drenagem", nome: "Drenagem Linfática", preco: 150, unidade: "por sessão",
      desc: "Técnica reconhecida por promover desinchaço, melhora da circulação e contorno corporal, com resultados visíveis logo nas primeiras sessões." },
    { id: "vasinhos", cat: "Tratamentos corporais", img: "e_vasinhos", nome: "Aplicação de Vasinhos", preco: 150, unidade: "por sessão",
      desc: "Com a aplicação específica, eliminamos microvasos visíveis (telangiectasias), especialmente nas pernas, devolvendo à sua pele um aspecto mais uniforme e bonito." },
    { id: "foliculite", cat: "Tratamentos corporais", img: "e_foliculite", nome: "Foliculite Corporal", preco: 850,
      desc: "Inflamação nos folículos pilosos que causa bolinhas, vermelhidão e desconforto, principalmente em regiões como glúteos, pernas e costas. O tratamento ajuda a limpar, acalmar a pele e reduzir marcas, deixando-a mais lisa e saudável." },
    { id: "maci", cat: "MACI", tag: "Método avançado de clareamento íntimo", img: "e_maci", nome: "MACI",
      desc: "Um protocolo exclusivo, criado por Emili Guedes, para uniformizar o tom, clarear e melhorar o aspecto das regiões íntimas, trazendo mais segurança, liberdade e autoestima para você.",
      escolha: "Regiões para realizar o MACI:",
      opcoes: [ { label: "Axila + produto home care", dur: "8 sessões", preco: 980 }, { label: "Virilha completa + produto home care", dur: "8 sessões", preco: 1400 }, { label: "Interno de coxas + produto home care", dur: "8 sessões", preco: 1400 }, { label: "Bumbum + produto home care", dur: "4 sessões", preco: 850 } ] },
    { id: "hifu", cat: "HIFU", tag: "Retorno em 3 meses", img: "e_hifu", nome: "HIFU — Ultrassom Microfocado",
      desc: "O HIFU – ultrassom microfocado – promove efeito lifting imediato e progressivo, estimulando colágeno e elastina. Melhora a flacidez do rosto, papada e pescoço, define o contorno facial e devolve firmeza à pele, tudo de forma natural, sem alterar suas expressões.",
      escolha: "Regiões para realizar o HIFU:",
      opcoes: [ { label: "Rosto + pescoço + papada", dur: "1 sessão", preco: 1500 }, { label: "Rosto", dur: "1 sessão", preco: 1000 }, { label: "Papada", dur: "1 sessão", preco: 598 }, { label: "Pescoço", dur: "1 sessão", preco: 598 } ] },
    { id: "metodo-koreano", cat: "Método Koreano", tag: "Protocolo exclusivo da clínica", img: "e_koreano", nome: "Método Koreano", preco: 1987, unidade: "4 sessões de tecnologias + 4 sessões de peeling coreano",
      desc: "Um protocolo exclusivo da clínica, desenvolvido para tratar a pele de forma profunda e completa. A técnica associa tecnologias de estímulo de colágeno ao peeling coreano, proporcionando renovação, luminosidade, melhora da textura e um aspecto mais saudável e rejuvenescido.",
      chips: ["Pele mais lisa e uniforme", "Poros menos aparentes", "Mais firmeza e luminosidade", "Aspecto rejuvenescido", "Efeito lifting"] },
  ],
};

const LASER_AREAS = [
  ["Abdômen", 70], ["Aréolas", 30], ["Axilas", 50], ["Braços", 70], ["Buço", 30], ["Costas", 90],
  ["Dedos (mãos)", 30], ["Dedos (pés)", 30], ["Glúteos", 60], ["Linha alba", 30], ["Meia perna", 70],
  ["Perna total", 100], ["Pescoço", 30], ["Queixo", 30], ["Rosto", 60], ["Tórax", 70], ["Virilha", 75],
];
const LASER_COMBOS = [
  { who: "Feminino · Combo 1", areas: "Axila + virilha + perna completa", de: 225, por: 150 },
  { who: "Feminino · Combo 2", areas: "Axila + virilha + meia perna", de: 195, por: 140 },
  { who: "Feminino · Combo 3", areas: "Axila + perna completa", de: 150, por: 120 },
  { who: "Feminino · Combo 4", areas: "Axila + virilha", de: 125, por: 105 },
  { who: "Feminino · Combo 5", areas: "Virilha + perna completa", de: 175, por: 130 },
  { who: "Masculino · Combo 1", areas: "Tórax + abdômen + costas", de: 230, por: 190 },
  { who: "Masculino · Combo 2", areas: "Tórax + abdômen + axilas + pescoço", de: 220, por: 180 },
  { who: "Masculino · Combo 3", areas: "Axilas + tórax + abdômen", de: 190, por: 150 },
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = (v) => "R$ " + v.toLocaleString("pt-BR");
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("is-on"), 2400);
}

/* ---------- WhatsApp links ---------- */
function wireWhatsApp(root = document) {
  $$("[data-wa]", root).forEach((a) => {
    a.href = waLink(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });
}

/* ---------- Header / menu ---------- */
const header = $("#topo");
const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const burger = $("#burger"), nav = $("#nav");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open);
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  document.body.style.overflow = open ? "hidden" : "";
});
$$("a", nav).forEach((a) => a.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  document.body.style.overflow = "";
}));

/* ---------- Reveal on scroll ---------- */
const isStatic = matchMedia("(max-width: 920px)").matches;
if (isStatic) $$(".reveal").forEach((el) => el.classList.add("is-in"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
if (!isStatic) $$(".reveal").forEach((el) => io.observe(el));

/* ---------- Cart (Minha seleção) ---------- */
const CART_KEY = "eg_selecao_v1";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }

function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} }

function addToCart(item) {
  if (cart.some((c) => c.key === item.key)) { toast("Esse item já está na sua seleção"); return false; }
  cart.push(item);
  saveCart(); renderCart();
  const b = $("#cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast("Adicionado à sua seleção ✓");
  return true;
}
function removeFromCart(key) { cart = cart.filter((c) => c.key !== key); saveCart(); renderCart(); renderCards(); }

function renderCart() {
  const count = $("#cartCount");
  count.textContent = cart.length;
  count.classList.toggle("is-on", cart.length > 0);
  const list = $("#cartList");
  if (!cart.length) {
    list.innerHTML = `<div class="drawer__empty"><span class="drawer__leaf">—</span>Sua seleção está vazia.<br/>Explore o catálogo e adicione os tratamentos que deseja.</div>`;
  } else {
    list.innerHTML = cart.map((c) => `
      <div class="line">
        <img src="${IMG(c.img)}" alt="" />
        <div><b>${esc(c.nome)}</b><small>${esc(c.detalhe || c.area)}</small></div>
        <span class="line__price">${c.apartir ? "a partir de " : ""}${brl(c.preco)}</span>
        <button aria-label="Remover ${esc(c.nome)}" data-remove="${esc(c.key)}">✕</button>
      </div>`).join("");
  }
  const total = cart.reduce((s, c) => s + c.preco, 0);
  $("#cartTotal").textContent = (cart.some((c) => c.apartir) ? "a partir de " : "") + brl(total);
  $("#cartSend").disabled = !cart.length;
}

$("#cartList").addEventListener("click", (e) => {
  const k = e.target.closest("[data-remove]")?.dataset.remove;
  if (k) removeFromCart(k);
});

const drawer = $("#drawer");
function openDrawer(open) {
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", !open);
  document.body.style.overflow = open ? "hidden" : "";
}
$("#cartBtn").addEventListener("click", () => openDrawer(true));
$$("[data-close]", drawer).forEach((b) => b.addEventListener("click", () => openDrawer(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape") openDrawer(false); });

$("#cartSend").addEventListener("click", () => {
  const nome = $("#cartName").value.trim();
  const linhas = cart.map((c) => `• ${c.nome}${c.detalhe ? ` (${c.detalhe})` : ""} — ${c.apartir ? "a partir de " : ""}${brl(c.preco)}`);
  const total = cart.reduce((s, c) => s + c.preco, 0);
  const msg = `Olá! ${nome ? `Meu nome é ${nome}. ` : ""}Vim pelo site e gostaria de agendar:\n\n${linhas.join("\n")}\n\nValor estimado: ${brl(total)}\n\nQuais horários vocês têm disponíveis?`;
  window.open(waLink(msg), "_blank", "noopener");
});

/* ---------- Catalog ---------- */
let currentTab = "spa", currentCat = "Todos";

function renderChips() {
  const cats = ["Todos", ...new Set(CATALOGO[currentTab].map((i) => i.cat))];
  if (currentTab === "estetica") cats.push("Depilação a laser");
  $("#chips").innerHTML = cats.map((c) => `<button class="chip ${c === currentCat ? "is-active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}

function selectedOption(item) {
  const el = document.querySelector(`input[name="opt-${item.id}"]:checked`);
  return el ? item.opcoes[+el.value] : item.opcoes[0];
}

function cardHTML(item, i) {
  const inCart = (key) => cart.some((c) => c.key === key);
  let priceBlock, optsBlock = "";
  if (item.opcoes) {
    optsBlock = `<div class="card__opts" role="radiogroup" aria-label="Opções de ${esc(item.nome)}">` + item.opcoes.map((o, k) => `
      <label class="opt"><input type="radio" name="opt-${item.id}" value="${k}" ${k === 0 ? "checked" : ""} />
        <span>${esc(o.label)}${o.dur || o.sub ? `<small>${esc([o.sub, o.dur].filter(Boolean).join(" · "))}</small>` : ""}</span><b>${brl(o.preco)}</b></label>`).join("") + `</div>`;
    const o = item.opcoes[0];
    priceBlock = `<div class="price"><small>Valor</small><strong data-price>${brl(o.preco)}</strong></div>`;
  } else {
    priceBlock = `<div class="price">${item.apartir ? "<small>a partir de</small>" : item.de ? "" : "<small>Valor</small>"}${item.de ? `<s>${brl(item.de)}</s>` : ""}<strong>${brl(item.preco)}</strong>${item.unidade || item.dur ? `<em>${esc(item.unidade || "Duração: " + item.dur)}</em>` : ""}</div>`;
  }
  const key = item.opcoes ? `${item.id}:0` : item.id;
  const added = inCart(key);
  return `
  <article class="card" style="animation-delay:${Math.min(i, 8) * 60}ms" data-id="${item.id}">
    <div class="card__media">
      <img src="${IMG(item.img)}" alt="${esc(item.nome)}" loading="lazy" />
      ${item.tag ? `<span class="card__tag ${item.hot ? "card__tag--hot" : ""}">${esc(item.tag)}</span>` : ""}
    </div>
    <div class="card__body">
      <span class="card__cat">${esc(item.cat)}</span>
      <h3>${esc(item.nome)}</h3>
      <p class="card__desc">${esc(item.desc)}</p>
      ${item.inclui ? `${item.incluiTitulo ? `<p class="card__label">${esc(item.incluiTitulo)}</p>` : ""}<ul class="card__list">${item.inclui.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${item.chips ? `<ul class="card__inc">${item.chips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${item.escolha ? `<p class="card__label">${esc(item.escolha)}</p>` : ""}
      ${optsBlock}
      ${item.notas ? item.notas.map((n) => `<p class="card__note">${esc(n)}</p>`).join("") : ""}
      <div class="card__foot">
        ${priceBlock}
        <div class="card__btns">
          <button class="icon-add ${added ? "is-added" : ""}" data-add="${item.id}" aria-label="Adicionar ${esc(item.nome)} à minha seleção" title="Adicionar à minha seleção">${added ? "✓" : "+"}</button>
          <button class="btn btn--sm" data-book="${item.id}">Agendar</button>
        </div>
      </div>
    </div>
  </article>`;
}

function renderCards() {
  const laser = $("#laser");
  const showLaser = currentTab === "estetica" && (currentCat === "Todos" || currentCat === "Depilação a laser");
  laser.hidden = !showLaser;
  const items = CATALOGO[currentTab].filter((i) => currentCat === "Todos" || i.cat === currentCat);
  $("#cards").innerHTML = items.map(cardHTML).join("");
  $("#cards").hidden = !items.length;
}

function itemById(id) { return CATALOGO[currentTab].find((i) => i.id === id); }

$("#cards").addEventListener("change", (e) => {
  if (!e.target.matches('input[type="radio"]')) return;
  const card = e.target.closest(".card");
  const item = itemById(card.dataset.id);
  const o = item.opcoes[+e.target.value];
  card.querySelector("[data-price]").textContent = brl(o.preco);
  const btn = card.querySelector("[data-add]");
  const added = cart.some((c) => c.key === `${item.id}:${e.target.value}`);
  btn.classList.toggle("is-added", added);
  btn.textContent = added ? "✓" : "+";
});

function entryFor(item) {
  if (item.opcoes) {
    const idx = +(document.querySelector(`input[name="opt-${item.id}"]:checked`)?.value || 0);
    const o = item.opcoes[idx];
    return { key: `${item.id}:${idx}`, nome: item.nome, detalhe: [o.label, o.sub, o.dur].filter(Boolean).join(" · "), preco: o.preco, img: item.img, obs: (item.notas || []).join(" ") };
  }
  return { key: item.id, nome: item.nome, detalhe: item.unidade || (item.dur ? `Duração ${item.dur}` : item.cat), preco: item.preco, img: item.img, apartir: !!item.apartir, obs: (item.notas || []).join(" ") };
}

const AREA = { spa: "Spa (Sala 212)", estetica: "Estética (Sala 1402)" };
function bookNow(e, area) {
  const nome = $("#cartName")?.value.trim();
  const msg = `Olá! ${nome ? `Meu nome é ${nome}. ` : ""}Vim pelo site e escolhi este serviço:\n\n*${e.nome}*${e.detalhe ? `\n${e.detalhe}` : ""}\nValor: ${e.apartir ? "a partir de " : ""}${brl(e.preco)}\nÁrea: ${area}${e.obs ? `\n\nObs.: ${e.obs}` : ""}\n\nGostaria de agendar. Quais horários vocês têm disponíveis?`;
  window.open(waLink(msg), "_blank", "noopener");
}

$("#cards").addEventListener("click", (e) => {
  const book = e.target.closest("[data-book]");
  if (book) { bookNow(entryFor(itemById(book.dataset.book)), AREA[currentTab]); return; }
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const item = itemById(btn.dataset.add);
  const entry = entryFor(item);
  if (addToCart(entry)) { btn.classList.add("is-added"); btn.textContent = "✓"; }
});

$("#chips").addEventListener("click", (e) => {
  const c = e.target.closest("[data-cat]");
  if (!c) return;
  currentCat = c.dataset.cat;
  renderChips(); renderCards();
});

function setTab(tab) {
  currentTab = tab; currentCat = "Todos";
  $$(".tab").forEach((t) => { const on = t.dataset.tab === tab; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on); });
  renderChips(); renderCards();
}
$$(".tab").forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));
$$("[data-open-tab]").forEach((a) => a.addEventListener("click", () => setTab(a.dataset.openTab)));

/* ---------- Laser builder ---------- */
$("#laserAreas").innerHTML = LASER_AREAS.map(([n, p], i) =>
  `<label class="area"><input type="checkbox" value="${i}" /><span>${n}</span><b>${brl(p)}</b></label>`).join("");
$("#laserCombos").innerHTML = LASER_COMBOS.map((c, i) => `
  <div class="lcombo">
    <span class="lcombo__who">${c.who}</span>
    <span class="lcombo__areas">${c.areas}</span>
    <div class="lcombo__row"><div><s>${brl(c.de)}</s><strong>${brl(c.por)}</strong></div>
    <div class="card__btns"><button class="icon-add" data-combo="${i}" aria-label="Adicionar à minha seleção" title="Adicionar à minha seleção">+</button><button class="btn btn--sm" data-combo-book="${i}">Agendar</button></div></div>
  </div>`).join("");

function laserSelection() { return $$("#laserAreas input:checked").map((i) => LASER_AREAS[+i.value]); }
$("#laserAreas").addEventListener("change", () => {
  const sel = laserSelection();
  $("#laserCount").textContent = sel.length;
  $("#laserSum").textContent = brl(sel.reduce((s, a) => s + a[1], 0));
  $("#laserAdd").disabled = !sel.length;
  $("#laserBook").disabled = !sel.length;
});
$("#laserBook").addEventListener("click", () => {
  const sel = laserSelection();
  bookNow({ nome: "Depilação a laser — sessão avulsa", detalhe: "Áreas: " + sel.map((a) => a[0]).join(", "), preco: sel.reduce((s, a) => s + a[1], 0) }, AREA.estetica);
});
$("#laserAdd").addEventListener("click", () => {
  const sel = laserSelection();
  const areas = sel.map((a) => a[0]).join(", ");
  if (addToCart({ key: "laser:" + areas, nome: "Depilação a laser", detalhe: areas, preco: sel.reduce((s, a) => s + a[1], 0), img: "e_laser" })) {
    $$("#laserAreas input").forEach((i) => (i.checked = false));
    $("#laserAreas").dispatchEvent(new Event("change"));
  }
});
$("#laserCombos").addEventListener("click", (e) => {
  const bk = e.target.closest("[data-combo-book]");
  if (bk) { const c = LASER_COMBOS[+bk.dataset.comboBook]; bookNow({ nome: `Depilação a laser — ${c.who}`, detalhe: c.areas, preco: c.por }, AREA.estetica); return; }
  const b = e.target.closest("[data-combo]");
  if (!b) return;
  const c = LASER_COMBOS[+b.dataset.combo];
  addToCart({ key: "lasercombo:" + b.dataset.combo, nome: `Laser ${c.who}`, detalhe: c.areas, preco: c.por, img: c.who.startsWith("Masc") ? "e_laser_masc" : "e_laser_fem" });
});

/* ---------- Indique e Ganhe ---------- */
const form = $("#referForm");
const onlyDigits = (s) => s.replace(/\D/g, "");
function maskPhone(e) {
  let d = onlyDigits(e.target.value).slice(0, 11);
  if (d.length > 6) e.target.value = `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
  else if (d.length > 2) e.target.value = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  else e.target.value = d;
}
$$('input[inputmode="tel"]', form).forEach((i) => i.addEventListener("input", maskPhone));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  let ok = true;
  $$("input", form).forEach((i) => {
    const bad = !i.value.trim() || (i.inputMode === "tel" && onlyDigits(i.value).length < 10);
    i.classList.toggle("is-invalid", bad);
    if (bad) ok = false;
  });
  $("#referError").textContent = ok ? "" : "Preencha todos os campos (WhatsApp com DDD).";
  if (!ok) return;
  const msg = `Olá! Quero participar do programa *Indique e Ganhe*\n\n*Meus dados*\nNome: ${f.nome}\nWhatsApp: ${f.tel}\n\n*Estou indicando*\nNome: ${f.amigo}\nWhatsApp: ${f.amigoTel}\nInteresse: ${f.proc}`;
  window.open(waLink(msg), "_blank", "noopener");
  toast("Indicação pronta para enviar no WhatsApp");
});

$("#shareFriend").addEventListener("click", async () => {
  const site = location.href.split("#")[0];
  const text = `Oi! Conheci a Emili Guedes Spa & Estética, o 1º Head Spa de Montes Claros, e amei! Dá uma olhada nos tratamentos e diz que foi indicação minha: ${site}`;
  if (navigator.share) {
    try { await navigator.share({ title: "Emili Guedes Spa & Estética", text }); return; } catch (err) { if (err.name === "AbortError") return; }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

/* ---------- init ---------- */
$("#year").textContent = new Date().getFullYear();
wireWhatsApp();
renderChips();
renderCards();
renderCart();

/* Altura da foto de fundo do topo: vai até o fim do botão "Agendar pelo WhatsApp" */
(function () {
  const hero = document.querySelector('.hero');
  const pic = document.querySelector('.hero__portrait');
  const btn = document.querySelector('.hero__cta .btn--primary');
  if (!hero || !pic || !btn) return;
  const fit = () => {
    const h = btn.getBoundingClientRect().bottom - hero.getBoundingClientRect().top;
    pic.style.setProperty('--portrait-h', Math.round(h) + 'px');
  };
  fit();
  addEventListener('resize', fit);
  addEventListener('load', fit);
  if (document.fonts) document.fonts.ready.then(fit);
})();
