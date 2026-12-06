// Interacciones de la página Mis donaciones. Los datos se guardan en este navegador.
const menuItems = [
  ["inicio", "01", "Inicio"], ["quienes", "02", "Quiénes somos"],
  ["mapa", "03", "Encontrá tu punto"], ["donar", "04", "Cómo donar"],
  ["necesidades", "05", "Qué necesitamos"], ["voluntariado", "06", "Sumate"],
  ["historias", "07", "Historias"], ["mis-donaciones", "08", "Mis donaciones"],
];
const menuButton = document.querySelector(".menu-toggle");
menuButton?.addEventListener("click", () => {
  const currentMenu = document.querySelector(".menu-panel");
  if (currentMenu) {
    currentMenu.remove(); menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false"); menuButton.querySelector("span").textContent = "MENÚ";
    return;
  }
  const nav = document.createElement("nav");
  nav.className = "menu-panel"; nav.setAttribute("aria-label", "Navegación principal");
  nav.innerHTML = '<div class="menu-stamp">CABA · RED TEXTIL · 2025</div>' + menuItems.map(([id, number, label]) => `<a href="${id === "mis-donaciones" ? "mis-donaciones.html" : `index.html#${id}`}"${id === "mis-donaciones" ? ' aria-current="page"' : ""}><small>${number}</small>${label}<span>↘</span></a>`).join("");
  document.querySelector(".topbar").appendChild(nav); menuButton.classList.add("open");
  menuButton.setAttribute("aria-expanded", "true"); menuButton.querySelector("span").textContent = "CERRAR";
});

const STORAGE_KEY = "correoOportunidadesEnvios";
const DEMO_ORDERS = [
  { code: "2468", date: "2025-09-02T12:00:00.000Z", mailbox: "YPF Recoleta", status: "pickup" },
  { code: "1357", date: "2025-08-24T12:00:00.000Z", mailbox: "Coto Almagro", status: "store" },
  { code: "4821", date: "2025-07-18T12:00:00.000Z", mailbox: "Carrefour Market Belgrano", status: "sorting" },
  { code: "9034", date: "2025-06-06T12:00:00.000Z", mailbox: "Subte A · Plaza de Mayo", status: "pickup" },
  { code: "6672", date: "2024-11-13T12:00:00.000Z", mailbox: "DIA Palermo", status: "store" },
  { code: "7219", date: "2024-05-09T12:00:00.000Z", mailbox: "Punto móvil · Plaza Irlanda", status: "sorting" },
];
const LOCATIONS = [
  ["Carrefour Market Flores", "Av. Rivadavia 6538 · Flores", "Buzón fijo"],
  ["Carrefour Market Belgrano", "Av. Cabildo 2441 · Belgrano", "Buzón fijo"],
  ["Coto Almagro", "Av. Díaz Vélez 4531 · Almagro", "Buzón fijo"],
  ["DIA Palermo", "Gurruchaga 1824 · Palermo", "Buzón fijo"],
  ["YPF Recoleta", "Paraguay 1657 · Recoleta", "Buzón fijo"],
  ["Subte A · Plaza de Mayo", "Estación Plaza de Mayo · CABA", "Buzón fijo"],
  ["Subte D · Palermo", "Estación Palermo · CABA", "Buzón fijo"],
  ["Punto móvil · Plaza Irlanda", "Caballito · CABA", "Punto móvil"],
  ["Punto móvil · Parque Centenario", "Caballito · CABA", "Punto móvil"],
];
const readShipments = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
};
const writeShipments = (shipments) => localStorage.setItem(STORAGE_KEY, JSON.stringify(shipments));
const hashCode = (text) => [...text].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619), 2166136261) >>> 0;
function randomFor(text) {
  let seed = hashCode(text) || 1;
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
}
function makeGarments(code) {
  const random = randomFor(code);
  const total = 5 + Math.floor(random() * 7);
  return Array.from({ length: total }, (_, index) => {
    const location = LOCATIONS[Math.floor(random() * LOCATIONS.length)];
    const roll = random();
    const status = roll < .38 ? "store" : roll < .68 ? "sorting" : "pickup";
    const claimed = status === "pickup" && random() > .72;
    return { name: ["Remera", "Pantalón", "Campera", "Buzo", "Camisa", "Vestido", "Falda", "Sweater"][Math.floor(random() * 8)],
      location: location[0], address: location[1], locationType: location[2], claimed, status, id: index + 1 };
  });
}

const accountLogin = document.querySelector("#account-login");
const accountLoginWrap = document.querySelector("#account-login-wrap");
const trackingContent = document.querySelector("#tracking-content");
const accountMessage = document.querySelector("#account-message");
const trackingMessage = document.querySelector("#tracking-message");
const trackingForm = document.querySelector("#tracking-form");
const donationCode = document.querySelector("#donation-code");
const donationResult = document.querySelector("#donation-result");
const actionChoices = document.querySelector("#action-choices");
const sendView = document.querySelector("#send-view");
const trackView = document.querySelector("#track-view");
const ordersView = document.querySelector("#orders-view");
const shipmentForm = document.querySelector("#shipment-form");
const envelopeCount = document.querySelector("#envelope-count");
const envelopeFields = document.querySelector("#envelope-fields");
const shipmentMessage = document.querySelector("#shipment-message");

function updateStats() {
  const shipments = readShipments();
  document.querySelector("#shipment-count").textContent = shipments.length;
  document.querySelector("#people-count").textContent = shipments.reduce((sum, shipment) =>
    sum + shipment.envelopes.reduce((count, envelope) => count + envelope.garments.filter((item) => item.claimed).length, 0), 0);
}
function showChoices() {
  actionChoices.hidden = false; sendView.hidden = true; trackView.hidden = true; ordersView.hidden = true;
}
const STATUS_INFO = {
  store: { label: "En tienda", className: "store" },
  sorting: { label: "En clasificación", className: "sorting" },
  pickup: { label: "Sin retirar", className: "pickup" },
};
const formatOrderDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Fecha no disponible" : new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric" }).format(date);
};
function renderOrders() {
  const list = document.querySelector("#orders-list");
  const query = document.querySelector("#orders-search").value.trim().toLocaleLowerCase("es");
  const dateFilter = document.querySelector("#orders-date").value;
  const statusFilter = document.querySelector("#orders-status").value;
  const from = document.querySelector("#orders-from").value;
  const to = document.querySelector("#orders-to").value;
  const now = new Date();
  const cutoff = dateFilter === "30" || dateFilter === "90" || dateFilter === "180" ? new Date(now.getTime() - Number(dateFilter) * 86400000) : null;
  const savedRecords = readShipments().flatMap((shipment) => (shipment.envelopes || []).map((envelope) => ({ ...envelope, date: shipment.date })));
  const savedCodes = new Set(savedRecords.map((order) => order.code));
  const sampleRecords = DEMO_ORDERS.filter((order) => !savedCodes.has(order.code)).map((order) => ({
    ...order,
    garments: makeGarments(order.code).map((garment, index) => ({
      ...garment,
      status: index % 3 === 0 ? order.status : garment.status,
      claimed: order.status === "store" && index % 2 === 0,
    })),
  }));
  const records = [...savedRecords, ...sampleRecords];
  const matches = records.filter((order) => {
    const date = new Date(order.date);
    const textMatches = !query || `${order.code} ${order.mailbox || ""} ${(order.garments || []).map((item) => item.location).join(" ")}`.toLocaleLowerCase("es").includes(query);
    const statuses = (order.garments || []).map((item) => item.status || (item.claimed ? "store" : "pickup"));
    const statusMatches = statusFilter === "all" || statuses.includes(statusFilter);
    let dateMatches = true;
    if (cutoff) dateMatches = date >= cutoff;
    else if (dateFilter === "year") dateMatches = date.getFullYear() === now.getFullYear();
    else if (/^20\d{2}$/.test(dateFilter)) dateMatches = date.getFullYear() === Number(dateFilter);
    else if (dateFilter === "custom") dateMatches = (!from || date >= new Date(`${from}T00:00:00`)) && (!to || date <= new Date(`${to}T23:59:59`));
    return textMatches && statusMatches && dateMatches;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));
  document.querySelector("#orders-count").textContent = `${matches.length} ${matches.length === 1 ? "pedido" : "pedidos"}`;
  list.innerHTML = matches.length ? matches.map((order) => {
    const garments = order.garments || [];
    const statuses = [...new Set(garments.map((item) => item.status || (item.claimed ? "store" : "pickup")))];
    const pills = statuses.map((status) => { const info = STATUS_INFO[status] || STATUS_INFO.sorting; return `<span class="order-status ${info.className}">${info.label}</span>`; }).join("");
    const itemNames = garments.map((item) => item.name).filter(Boolean);
    return `<article class="order-card ${statuses.length === 1 ? `status-${statuses[0]}` : "status-mixed"}" role="button" tabindex="0" data-order-code="${order.code}" aria-label="Ver recorrido de la bolsa ${order.code}">
      <div class="order-card-top"><div><span class="order-overline">NÚMERO DE BOLSA</span><h4>#${order.code}</h4></div><div class="order-card-date"><span class="order-overline">FECHA DE ENVÍO</span><time>${formatOrderDate(order.date)}</time></div></div>
      <div class="order-card-details"><div><span class="order-overline">PUNTO DE ENTREGA</span><strong>${order.mailbox || "Punto de donación"}</strong></div><div><span class="order-overline">CONTENIDO</span><strong>${garments.length} ${garments.length === 1 ? "prenda" : "prendas"}${itemNames.length ? ` · ${itemNames.slice(0, 3).join(", ")}${itemNames.length > 3 ? "…" : ""}` : ""}</strong></div></div>
      <div class="order-card-bottom"><div class="order-statuses">${pills}</div><span class="order-open">Ver recorrido <span>↗</span></span></div>
    </article>`;
  }).join("") : '<div class="orders-empty"><span>⌕</span><h4>No encontramos pedidos</h4><p>Probá cambiar la búsqueda o los filtros. Los envíos que registres aparecerán acá.</p></div>';
}
function renderEnvelopeFields() {
  const count = Math.min(20, Math.max(1, Number(envelopeCount.value) || 1));
  envelopeCount.value = count;
  envelopeFields.innerHTML = Array.from({ length: count }, (_, index) => `
    <fieldset class="envelope-card">
      <legend>SOBRE ${String(index + 1).padStart(2, "0")}</legend>
      <label for="bag-${index}">Número de bolsa (4 dígitos)
        <input id="bag-${index}" name="bag" type="text" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="0000" required>
      </label>
      <label for="mailbox-${index}">¿En qué buzón lo dejaste?
        <select id="mailbox-${index}" name="mailbox" required><option value="">Elegí un buzón</option>${LOCATIONS.map(([name, address]) => `<option value="${name}">${name} · ${address}</option>`).join("")}</select>
      </label>
    </fieldset>`).join("");
}
function renderTracking(code) {
  const shipments = readShipments();
  const saved = shipments.flatMap((shipment) => shipment.envelopes).find((envelope) => envelope.code === code);
  const garments = saved?.garments || makeGarments(code);
  trackingMessage.textContent = saved ? "Encontramos el recorrido de esta bolsa." : "Este es un recorrido de ejemplo para explorar distintos destinos.";
  const grouped = garments.reduce((groups, garment) => {
    const key = garment.claimed ? `${garment.location}|retirada` : `${garment.location}|disponible`;
    (groups[key] ||= { location: garment.location, address: garment.address, locationType: garment.locationType || "Punto de la red", claimed: garment.claimed, items: [] }).items.push(garment.name);
    return groups;
  }, {});
  const unclaimed = garments.filter((garment) => !garment.claimed).length;
  donationResult.innerHTML = `<div class="results-summary"><span>BOLSA ${code}</span><h4>${garments.length} PRENDAS EN CAMINO</h4>${saved ? `<p>Dejaste este sobre en: <b>${saved.mailbox}</b>.</p>` : ""}<p>Las prendas de un mismo sobre pueden seguir recorridos distintos.</p></div>
    <div class="destination-list">${Object.values(grouped).map((group) => `<article class="garment-destination ${group.claimed ? "is-claimed" : "is-available"}"><span>${group.claimed ? "NUEVO HOGAR" : "TODAVÍA EN EL CIRCUITO"} · ${group.locationType.toUpperCase()}</span><h5>${group.location}</h5><p>${group.address}</p><b>${group.items.length} ${group.items.length === 1 ? "PRENDA" : "PRENDAS"} · ${group.items.join(", ")}</b>${group.claimed ? '<small>Esta prenda ya fue elegida por alguien. Gracias por ayudarla a encontrar un nuevo hogar.</small>' : ""}</article>`).join("")}</div>
    ${unclaimed ? `<p class="unclaimed-note">${unclaimed} ${unclaimed === 1 ? "prenda todavía no fue retirada" : "prendas todavía no fueron retiradas"}. Sigue disponible para que alguien la encuentre pronto.</p>` : '<p class="unclaimed-note">¡Todas las prendas ya encontraron un nuevo hogar! Gracias por hacerlo posible.</p>'}`;
}

accountLogin?.addEventListener("submit", (event) => {
  event.preventDefault(); accountLoginWrap.hidden = true; trackingContent.hidden = false; updateStats(); showChoices();
});
document.querySelectorAll(".action-choice").forEach((button) => button.addEventListener("click", () => {
  actionChoices.hidden = true;
  const nextView = button.dataset.view;
  sendView.hidden = nextView !== "send-view"; trackView.hidden = nextView !== "track-view"; ordersView.hidden = nextView !== "orders-view";
  if (nextView === "send-view") renderEnvelopeFields();
  if (nextView === "track-view") { donationResult.innerHTML = ""; trackingMessage.textContent = ""; donationCode.focus(); }
  if (nextView === "orders-view") renderOrders();
}));
document.querySelectorAll(".back-to-actions").forEach((button) => button.addEventListener("click", showChoices));
document.querySelector("#orders-search")?.addEventListener("input", renderOrders);
document.querySelector("#orders-status")?.addEventListener("change", renderOrders);
document.querySelector("#orders-date")?.addEventListener("change", (event) => {
  document.querySelector("#orders-custom-range").hidden = event.target.value !== "custom";
  renderOrders();
});
document.querySelector("#orders-from")?.addEventListener("change", renderOrders);
document.querySelector("#orders-to")?.addEventListener("change", renderOrders);
document.querySelector("#orders-list")?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-order-code]");
  if (!card) return;
  openOrderTracking(card.dataset.orderCode);
});
document.querySelector("#orders-list")?.addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-order-code]");
  if (!card || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  openOrderTracking(card.dataset.orderCode);
});
function openOrderTracking(code) {
  donationCode.value = code;
  ordersView.hidden = true; trackView.hidden = false; donationResult.innerHTML = ""; trackingMessage.textContent = "";
  trackingForm.requestSubmit();
}
document.querySelector("#orders-track-link")?.addEventListener("click", () => {
  ordersView.hidden = true; trackView.hidden = false; donationResult.innerHTML = ""; trackingMessage.textContent = ""; donationCode.focus();
});
envelopeCount?.addEventListener("input", renderEnvelopeFields);
shipmentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!shipmentForm.reportValidity()) return;
  const bags = [...shipmentForm.querySelectorAll('[name="bag"]')];
  const invalidBag = bags.find((input) => !/^\d{4}$/.test(input.value));
  if (invalidBag) { invalidBag.setCustomValidity("Ingresá exactamente cuatro números."); invalidBag.reportValidity(); invalidBag.setCustomValidity(""); return; }
  const envelopes = [...envelopeFields.querySelectorAll(".envelope-card")].map((card) => {
    const code = card.querySelector('[name="bag"]').value;
    return { code, mailbox: card.querySelector('[name="mailbox"]').value, garments: makeGarments(code) };
  });
  const shipments = readShipments(); shipments.push({ date: new Date().toISOString(), envelopes }); writeShipments(shipments);
  updateStats();
  if (!ordersView.hidden) renderOrders();
  shipmentMessage.textContent = `¡Listo! Registramos ${envelopes.length === 1 ? "tu sobre" : `tus ${envelopes.length} sobres`}. Podés seguir cada bolsa desde “Ver destino de mi pedido”.`;
  shipmentForm.reset(); envelopeCount.value = 1; renderEnvelopeFields();
});
trackingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!trackingForm.reportValidity()) return;
  renderTracking(donationCode.value.trim());
});
document.querySelector("#account-logout")?.addEventListener("click", () => {
  trackingContent.hidden = true; accountLoginWrap.hidden = false; accountLogin.reset();
  donationResult.innerHTML = ""; accountMessage.textContent = ""; trackingMessage.textContent = "";
});
