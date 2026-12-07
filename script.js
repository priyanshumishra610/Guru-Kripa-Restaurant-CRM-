/* =========================================================
   GURUKRIPA RESTAURANT — SETTINGS
   ========================================================= */
const RESTAURANT_NAME = "Gurukripa Restaurant";
const WHATSAPP_NUMBER = "919111218915"; // country code + number, no "+" or spaces

/* =========================================================
   MENU — edit dishes, prices and photos here.

   One line per dish:
     category : the section the dish appears in
                (sections are shown in the order they first appear below)
     name     : dish name, shown on the menu and in the WhatsApp order
     price    : price in rupees (numbers only, no ₹ sign)
     veg      : true = veg (green mark), false = non-veg (red mark)
     image    : photo of the dish, kept in assets/images/

   To use your own photo: save it in assets/images/ with the same file
   name (for example assets/images/paneer-chilli.jpg), or change the
   image path on that dish's line.
   ========================================================= */
const MENU = [
  // Noodles
  { category: "Noodles", name: "Veg Noodles",              price: 80,  veg: true,  image: "assets/images/veg-noodles.jpg" },
  { category: "Noodles", name: "Schezwan Noodles",         price: 100, veg: true,  image: "assets/images/schezwan-noodles.jpg" },
  { category: "Noodles", name: "Hakka Noodles",            price: 100, veg: true,  image: "assets/images/hakka-noodles.jpg" },
  { category: "Noodles", name: "Egg Noodles",              price: 100, veg: false, image: "assets/images/egg-noodles.jpg" },
  { category: "Noodles", name: "Egg Schezwan Noodles",     price: 120, veg: false, image: "assets/images/egg-schezwan-noodles.jpg" },
  { category: "Noodles", name: "Chicken Noodles",          price: 120, veg: false, image: "assets/images/chicken-noodles.jpg" },
  { category: "Noodles", name: "Chicken Schezwan Noodles", price: 150, veg: false, image: "assets/images/chicken-schezwan-noodles.jpg" },

  // Veg Chilli Items
  { category: "Veg Chilli", name: "Manchurian",        price: 150, veg: true, image: "assets/images/manchurian.jpg" },
  { category: "Veg Chilli", name: "Paneer Chilli",     price: 180, veg: true, image: "assets/images/paneer-chilli.jpg" },
  { category: "Veg Chilli", name: "Paneer 65",         price: 200, veg: true, image: "assets/images/paneer-65.jpg" },
  { category: "Veg Chilli", name: "Soya Chilli",       price: 120, veg: true, image: "assets/images/soya-chilli.jpg" },
  { category: "Veg Chilli", name: "Sweet Corn Chilli", price: 150, veg: true, image: "assets/images/sweet-corn-chilli.jpg" },
  { category: "Veg Chilli", name: "Mushroom Chilli",   price: 170, veg: true, image: "assets/images/mushroom-chilli.jpg" },
  { category: "Veg Chilli", name: "Gobi Chilli",       price: 170, veg: true, image: "assets/images/gobi-chilli.jpg" },
  { category: "Veg Chilli", name: "Veg Crispy Chilli", price: 200, veg: true, image: "assets/images/veg-crispy-chilli.jpg" },

  // Non-Veg Chilli Items
  { category: "Non-Veg Chilli", name: "Chicken Chilli (Bone)",     price: 150, veg: false, image: "assets/images/chicken-chilli-bone.jpg" },
  { category: "Non-Veg Chilli", name: "Chicken Chilli (Boneless)", price: 200, veg: false, image: "assets/images/chicken-chilli-boneless.jpg" },
  { category: "Non-Veg Chilli", name: "Chicken 65",                price: 180, veg: false, image: "assets/images/chicken-65.jpg" },
  { category: "Non-Veg Chilli", name: "Chicken Lollipop",          price: 150, veg: false, image: "assets/images/chicken-lollipop.jpg" },

  // Chicken Fry Items
  { category: "Chicken Fry", name: "Chicken Pakoda",  price: 200, veg: false, image: "assets/images/chicken-pakoda.jpg" },
  { category: "Chicken Fry", name: "Chicken Tangadi", price: 150, veg: false, image: "assets/images/chicken-tangadi.jpg" },

  // Dal Items
  { category: "Dal", name: "Dal Fry",   price: 100, veg: true, image: "assets/images/dal-fry.jpg" },
  { category: "Dal", name: "Dal Tadka", price: 120, veg: true, image: "assets/images/dal-tadka.jpg" },

  // Veg Sabji Items
  { category: "Veg Sabji", name: "Mix Veg",    price: 180, veg: true, image: "assets/images/mix-veg.jpg" },
  { category: "Veg Sabji", name: "Aloo Matar", price: 150, veg: true, image: "assets/images/aloo-matar.jpg" },

  // Paneer Items
  { category: "Paneer", name: "Paneer Masala",        price: 200, veg: true, image: "assets/images/paneer-masala.jpg" },
  { category: "Paneer", name: "Paneer Kadai",         price: 200, veg: true, image: "assets/images/paneer-kadai.jpg" },
  { category: "Paneer", name: "Paneer Handi",         price: 200, veg: true, image: "assets/images/paneer-handi.jpg" },
  { category: "Paneer", name: "Paneer Butter Masala", price: 220, veg: true, image: "assets/images/paneer-butter-masala.jpg" },
  { category: "Paneer", name: "Paneer Lawabdar",      price: 250, veg: true, image: "assets/images/paneer-lawabdar.jpg" },

  // Chicken Items
  { category: "Chicken", name: "Chicken Masala",        price: 250, veg: false, image: "assets/images/chicken-masala.jpg" },
  { category: "Chicken", name: "Chicken Kadai",         price: 250, veg: false, image: "assets/images/chicken-kadai.jpg" },
  { category: "Chicken", name: "Chicken Handi",         price: 250, veg: false, image: "assets/images/chicken-handi.jpg" },
  { category: "Chicken", name: "Chicken Butter Masala", price: 300, veg: false, image: "assets/images/chicken-butter-masala.jpg" },
  { category: "Chicken", name: "Chicken Lawabdar",      price: 300, veg: false, image: "assets/images/chicken-lawabdar.jpg" },

  // Egg Items
  { category: "Egg", name: "Egg Curry",        price: 100, veg: false, image: "assets/images/egg-curry.jpg" },
  { category: "Egg", name: "Egg Bhurji Curry", price: 120, veg: false, image: "assets/images/egg-bhurji-curry.jpg" },

  // Breads
  { category: "Breads", name: "Tawa Roti", price: 10, veg: true, image: "assets/images/tawa-roti.jpg" },

  // Biryani Items
  { category: "Biryani", name: "Veg Biryani",     price: 150, veg: true,  image: "assets/images/veg-biryani.jpg" },
  { category: "Biryani", name: "Paneer Biryani",  price: 180, veg: true,  image: "assets/images/paneer-biryani.jpg" },
  { category: "Biryani", name: "Egg Biryani",     price: 120, veg: false, image: "assets/images/egg-biryani.jpg" },
  { category: "Biryani", name: "Chicken Biryani", price: 150, veg: false, image: "assets/images/chicken-biryani.jpg" },
];

/* =========================================================
   App — no changes needed below this line
   ========================================================= */
(function () {
  "use strict";

  const items = MENU.map((dish, i) => ({ ...dish, id: String(i), price: Number(dish.price) || 0 }));
  const byId = new Map(items.map((it) => [it.id, it]));
  const categories = [];
  items.forEach((it) => { if (!categories.includes(it.category)) categories.push(it.category); });

  const cart = new Map(); // dish id -> quantity (kept in the order dishes were added)

  const $ = (id) => document.getElementById(id);
  const els = {
    toolbar: $("toolbar"), search: $("search"), searchClear: $("search-clear"), chips: $("chips"),
    menu: $("menu"), empty: $("empty"), emptyQuery: $("empty-query"), emptyClear: $("empty-clear"),
    cartbar: $("cartbar"), cartbarCount: $("cartbar-count"), cartbarItems: $("cartbar-items"), cartbarTotal: $("cartbar-total"),
    drawer: $("drawer"), drawerCount: $("drawer-count"), billWrap: $("bill-wrap"), billItems: $("bill-items"),
    billTotal: $("bill-total"), cartEmpty: $("cart-empty"), fields: $("fields"), drawerFoot: $("drawer-foot"),
    tableField: $("table-field"), table: $("table"), tableError: $("table-error"), notes: $("notes"),
    orderBtn: $("order-btn"), live: $("live"),
  };
  const panel = els.drawer.querySelector(".drawer__panel");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Helpers ---------- */
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const dishes = (n) => (n === 1 ? "1 dish" : `${n} dishes`);

  function totals() {
    let count = 0, total = 0;
    cart.forEach((qty, id) => { count += qty; total += qty * byId.get(id).price; });
    return { count, total };
  }

  function announce(msg) {
    els.live.textContent = "";
    setTimeout(() => { els.live.textContent = msg; }, 40);
  }

  /* ---------- Templates ---------- */
  function dietHTML(it) {
    if (typeof it.veg !== "boolean") return "";
    const label = it.veg ? "Veg" : "Non-veg";
    return `<span class="diet diet--${it.veg ? "veg" : "nonveg"}" role="img" aria-label="${label}" title="${label}"></span>`;
  }

  function stepperHTML(it, qty) {
    return `<div class="stepper" role="group" aria-label="${esc(it.name)} quantity">` +
      `<button class="stepper__btn" type="button" data-action="dec" data-id="${it.id}" aria-label="Remove one ${esc(it.name)}">${icon("minus")}</button>` +
      `<span class="stepper__qty">${qty}</span>` +
      `<button class="stepper__btn" type="button" data-action="inc" data-id="${it.id}" aria-label="Add one more ${esc(it.name)}">${icon("plus")}</button>` +
      `</div>`;
  }

  function buyHTML(it) {
    const qty = cart.get(it.id) || 0;
    const control = qty
      ? stepperHTML(it, qty)
      : `<button class="add-btn" type="button" data-action="add" data-id="${it.id}" aria-label="Add ${esc(it.name)} to order">${icon("plus")}ADD</button>`;
    return `<span class="price">${rupees(it.price)}</span>${control}`;
  }

  function cardHTML(it) {
    const media = it.image
      ? `<img class="card__img" src="${esc(it.image)}" alt="${esc(it.name)}" loading="lazy" decoding="async" width="640" height="480">`
      : "";
    return `<li class="card${it.image ? "" : " no-img"}" data-id="${it.id}" data-search="${esc(norm(it.name + " " + it.category))}">` +
      `<div class="card__media">${media}<span class="card__fallback" aria-hidden="true">${esc(initials(it.name))}</span>${dietHTML(it)}</div>` +
      `<div class="card__body"><h3 class="card__name">${esc(it.name)}</h3><div class="card__buy">${buyHTML(it)}</div></div>` +
      `</li>`;
  }

  function renderMenu() {
    els.chips.innerHTML = categories.map((cat, i) =>
      `<button class="chip" type="button" data-cat="${esc(slug(cat))}"${i === 0 ? ' aria-current="true"' : ""}>${esc(cat)}</button>`
    ).join("");

    els.menu.innerHTML = categories.map((cat) => {
      const list = items.filter((it) => it.category === cat);
      const key = esc(slug(cat));
      return `<section class="section" id="cat-${key}" data-cat="${key}" aria-labelledby="h-${key}">` +
        `<div class="section__head"><h2 class="section__title" id="h-${key}">${esc(cat)}</h2>` +
        `<span class="section__count" data-total="${list.length}">${dishes(list.length)}</span>` +
        `<span class="section__rule" aria-hidden="true"></span></div>` +
        `<ul class="grid">${list.map(cardHTML).join("")}</ul>` +
        `</section>`;
    }).join("");
  }

  /* ---------- Cart ---------- */
  function setQty(id, qty, action) {
    const it = byId.get(id);
    if (!it) return;
    qty = Math.max(0, Math.min(99, qty));
    if (qty === 0) cart.delete(id); else cart.set(id, qty);

    updateCard(id);
    updateCartBar(action !== "dec");
    if (drawerOpen) renderBill();

    const { count, total } = totals();
    const summary = `${plural(count, "item")}, ${rupees(total)}.`;
    announce(qty === 0 ? `${it.name} removed. ${summary}` : `${it.name}: ${qty}. ${summary}`);
  }

  function onQtyClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const qty = cart.get(id) || 0;
    if (btn.dataset.action === "dec") setQty(id, qty - 1, "dec");
    else setQty(id, qty + 1, btn.dataset.action);
  }

  function updateCard(id) {
    const card = els.menu.querySelector(`.card[data-id="${id}"]`);
    if (!card) return;
    const buy = card.querySelector(".card__buy");
    const qty = cart.get(id) || 0;
    const qtyEl = buy.querySelector(".stepper__qty");
    if (qty && qtyEl) { qtyEl.textContent = qty; return; }

    const hadFocus = buy.contains(document.activeElement);
    buy.innerHTML = buyHTML(byId.get(id));
    if (hadFocus) buy.querySelector(qty ? '[data-action="inc"]' : '[data-action="add"]').focus();
  }

  function updateCartBar(bump) {
    const { count, total } = totals();
    els.cartbar.hidden = count === 0;
    document.body.classList.toggle("has-cart", count > 0);
    els.cartbarCount.textContent = count;
    els.cartbarItems.textContent = count === 1 ? "item" : "items";
    els.cartbarTotal.textContent = rupees(total);
    if (bump && count) {
      els.cartbarCount.classList.remove("is-bumping");
      void els.cartbarCount.offsetWidth; // restart the animation
      els.cartbarCount.classList.add("is-bumping");
    }
  }

  function renderBill() {
    const { count, total } = totals();
    const empty = count === 0;
    els.billWrap.hidden = empty;
    els.fields.hidden = empty;
    els.drawerFoot.hidden = empty;
    els.cartEmpty.hidden = !empty;
    els.drawerCount.textContent = empty ? "" : plural(count, "item");

    // remember focus so +/- keeps working from the keyboard
    const active = document.activeElement;
    const focusKey = els.billItems.contains(active) && active.dataset.action
      ? `[data-action="${active.dataset.action}"][data-id="${active.dataset.id}"]` : null;

    els.billItems.innerHTML = [...cart].map(([id, qty]) => {
      const it = byId.get(id);
      return `<li class="bill-item" data-id="${id}">` +
        `<span class="bill-item__name">${dietHTML(it)}<span>${esc(it.name)}</span></span>` +
        stepperHTML(it, qty) +
        `<span class="bill-item__each">${rupees(it.price)} × ${qty}</span>` +
        `<span class="bill-item__line">${rupees(it.price * qty)}</span>` +
        `</li>`;
    }).join("");
    els.billTotal.textContent = rupees(total);

    if (focusKey) {
      const target = els.billItems.querySelector(focusKey) || els.billItems.querySelector("[data-action]") ||
        els.cartEmpty.querySelector("button");
      if (target) target.focus();
    }
  }

  /* ---------- Drawer ---------- */
  let drawerOpen = false;
  let closeTimer = 0;
  const background = () => [document.querySelector(".signboard"), $("main"), document.querySelector(".footer"), els.cartbar, document.querySelector(".skip")];

  function openDrawer() {
    clearTimeout(closeTimer);
    renderBill();
    els.drawer.hidden = false;
    document.body.classList.add("is-locked");
    background().forEach((el) => { if (el) el.inert = true; });
    void els.drawer.offsetWidth; // let the panel start off-screen
    els.drawer.classList.add("is-open");
    drawerOpen = true;
    panel.querySelector(".icon-btn").focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    els.drawer.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    background().forEach((el) => { if (el) el.inert = false; });
    closeTimer = setTimeout(() => { els.drawer.hidden = true; }, reduceMotion.matches ? 0 : 440);
    (els.cartbar.hidden ? els.search : els.cartbar).focus({ preventScroll: true });
  }

  function trapFocus(e) {
    if (e.key !== "Tab") return;
    const focusables = [...panel.querySelectorAll("button, input, textarea, [href]")].filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- WhatsApp order ---------- */
  function formatTable(raw) {
    const t = raw.trim();
    return /^\d$/.test(t) ? "0" + t : t; // "4" -> "04"
  }

  function buildMessage(table, instructions) {
    const lines = [
      `Hello ${RESTAURANT_NAME}!`,
      "",
      "I would like to place an order.",
      "",
      `Table: ${table}`,
      "",
      "Order Details:",
    ];
    let n = 0, total = 0;
    cart.forEach((qty, id) => {
      const it = byId.get(id);
      const lineTotal = it.price * qty;
      total += lineTotal;
      lines.push(`${++n}. ${it.name} x ${qty} = ${rupees(lineTotal)}`);
    });
    lines.push("", `Total: ${rupees(total)}`);
    if (instructions) lines.push("", `Special Instructions: ${instructions}`);
    lines.push("", "Please confirm my order.");
    return lines.join("\n");
  }

  function showTableError() {
    els.tableField.classList.remove("has-error");
    void els.tableField.offsetWidth; // replay the nudge
    els.tableField.classList.add("has-error");
    els.tableError.hidden = false;
    els.table.setAttribute("aria-invalid", "true");
    els.table.focus({ preventScroll: true });
    els.table.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
  }

  function clearTableError() {
    els.tableField.classList.remove("has-error");
    els.tableError.hidden = true;
    els.table.removeAttribute("aria-invalid");
  }

  function placeOrder() {
    if (!cart.size) return;
    const table = els.table.value.trim();
    if (!table) { showTableError(); return; }

    const message = buildMessage(formatTable(table), els.notes.value.trim());
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const win = window.open(url, "_blank");
    if (win) { try { win.opener = null; } catch (_) { /* ignore */ } }
    else { window.location.href = url; } // pop-up blocked: open in this tab
  }

  /* ---------- Search ---------- */
  function applySearch() {
    const query = els.search.value.trim();
    const tokens = query.split(/\s+/).map(norm).filter(Boolean);
    els.searchClear.hidden = !query;

    let anyShown = false;
    els.menu.querySelectorAll(".section").forEach((section) => {
      let shown = 0;
      section.querySelectorAll(".card").forEach((card) => {
        const match = tokens.every((t) => card.dataset.search.includes(t));
        card.hidden = !match;
        if (match) shown++;
      });
      section.hidden = shown === 0;
      const count = section.querySelector(".section__count");
      const totalInSection = Number(count.dataset.total);
      count.textContent = tokens.length && shown !== totalInSection
        ? `${shown} of ${totalInSection}`
        : dishes(totalInSection);
      const chip = els.chips.querySelector(`.chip[data-cat="${section.dataset.cat}"]`);
      if (chip) chip.hidden = shown === 0;
      if (shown) anyShown = true;
    });

    els.empty.hidden = anyShown;
    els.emptyQuery.textContent = query;

    // keep results in view when typing while scrolled down
    const menuTop = els.menu.getBoundingClientRect().top + window.scrollY - els.toolbar.offsetHeight;
    if (window.scrollY > menuTop) window.scrollTo(0, menuTop);
    spy();
  }

  function clearSearch() {
    els.search.value = "";
    applySearch();
    els.search.focus();
  }

  /* ---------- Sticky toolbar + category highlight ---------- */
  let ticking = false;
  let spyPausedUntil = 0;
  let activeCat = null;

  function measureToolbar() {
    document.documentElement.style.setProperty("--toolbar-h", els.toolbar.offsetHeight + "px");
  }

  function setActiveChip(cat) {
    if (!cat || cat === activeCat) return;
    activeCat = cat;
    els.chips.querySelectorAll(".chip").forEach((chip) => {
      if (chip.dataset.cat === cat) chip.setAttribute("aria-current", "true");
      else chip.removeAttribute("aria-current");
    });
    const chip = els.chips.querySelector(`.chip[data-cat="${cat}"]`);
    if (chip) {
      const left = chip.offsetLeft - (els.chips.clientWidth - chip.offsetWidth) / 2;
      els.chips.scrollTo({ left, behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
  }

  function spy() {
    if (Date.now() < spyPausedUntil) return;
    const sections = [...els.menu.querySelectorAll(".section")].filter((s) => !s.hidden);
    if (!sections.length) return;
    const line = els.toolbar.offsetHeight + 40;
    let current = sections[0];
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= line) current = s; else break;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1];
    setActiveChip(current.dataset.cat);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      els.toolbar.classList.toggle("is-stuck", els.toolbar.getBoundingClientRect().top <= 0 && window.scrollY > 0);
      spy();
    });
  }

  function onChipClick(e) {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const section = document.getElementById("cat-" + chip.dataset.cat);
    if (!section) return;
    setActiveChip(chip.dataset.cat);
    spyPausedUntil = Date.now() + 900;
    section.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
  }

  /* ---------- Start ---------- */
  renderMenu();

  // show dish initials if a photo is missing
  els.menu.addEventListener("error", (e) => {
    if (e.target.tagName === "IMG") e.target.closest(".card").classList.add("no-img");
  }, true);
  const banner = document.querySelector(".banner__img");
  if (banner) banner.addEventListener("error", () => { banner.style.visibility = "hidden"; });

  els.menu.addEventListener("click", onQtyClick);
  els.billItems.addEventListener("click", onQtyClick);
  els.chips.addEventListener("click", onChipClick);

  els.search.addEventListener("input", applySearch);
  els.search.addEventListener("keydown", (e) => { if (e.key === "Escape" && els.search.value) clearSearch(); });
  els.searchClear.addEventListener("click", clearSearch);
  els.emptyClear.addEventListener("click", clearSearch);

  els.cartbar.addEventListener("click", openDrawer);
  els.drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeDrawer(); });
  els.drawer.addEventListener("keydown", trapFocus);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawerOpen) closeDrawer(); });

  els.table.addEventListener("input", () => { if (els.table.value.trim()) clearTableError(); });
  els.orderBtn.addEventListener("click", placeOrder);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", measureToolbar);
  measureToolbar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureToolbar);
})();
