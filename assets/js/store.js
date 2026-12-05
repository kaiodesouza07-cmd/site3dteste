/* Vértice 3D — estado local, persistência e regras de negócio do protótipo */
(function () {
  "use strict";
  window.V = window.V || {};

  const KEY = "vertice3d.state.v1";
  const listeners = new Set();
  let state = load();

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function defaults() {
    return {
      v: 1,
      products: clone(V.data.products),
      coupons: clone(V.data.coupons),
      orders: clone(V.data.demoOrders),
      quotes: clone(V.data.demoQuotes),
      tickets: clone(V.data.demoTickets),
      reviews: [],
      cart: [],
      favorites: [],
      coupon: null,
      shippingId: "pac",
      user: null,
      addresses: [],
      adminAuthed: false,
      newsletter: false,
      dismissedDemo: false,
      seq: 1000
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      const parsed = JSON.parse(raw);
      return Object.assign(defaults(), parsed);
    } catch (err) {
      return defaults();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (err) {
      /* modo privado/quota — o app continua funcionando em memória */
    }
  }

  function emit() {
    save();
    listeners.forEach((fn) => {
      try { fn(state); } catch (err) { /* isolamento de listener */ }
    });
    document.dispatchEvent(new CustomEvent("v3d:state", { detail: state }));
  }

  function get() { return state; }

  function update(mutator) {
    if (typeof mutator === "function") mutator(state);
    emit();
    return state;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function money(value) {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value) || 0);
  }

  function productById(id) {
    return state.products.find((p) => p.id === id) || V.data.products.find((p) => p.id === id) || null;
  }

  function unitPrice(product, material, finishId) {
    if (!product) return 0;
    let price = product.price;
    if (material && material !== product.material) {
      price += V.data.materialSurcharge(material);
    }
    if (finishId) {
      const f = V.data.finishing.find((x) => x.id === finishId);
      if (f) price += f.add;
    }
    return Math.round(price * 100) / 100;
  }

  function lineKey(item) {
    return [item.productId, item.color || "", item.material || "", item.size || "", item.finish || ""].join("|");
  }

  function addToCart(productId, options, qty) {
    const product = productById(productId);
    if (!product) return { ok: false, message: "Produto não encontrado." };
    const opts = options || {};
    const item = {
      productId,
      qty: Math.max(1, Number(qty) || 1),
      color: opts.color || product.colors[0],
      material: opts.material || product.material,
      size: opts.size || product.sizes[0],
      finish: opts.finish || ""
    };
    const existing = state.cart.find((x) => lineKey(x) === lineKey(item));
    if (existing) existing.qty = Math.min(99, existing.qty + item.qty);
    else state.cart.push(item);
    emit();
    return { ok: true, message: product.name + " adicionado ao carrinho." };
  }

  function updateQty(key, qty) {
    const item = state.cart.find((x) => lineKey(x) === key);
    if (!item) return;
    item.qty = Math.max(0, Math.min(99, Number(qty) || 0));
    if (item.qty === 0) state.cart = state.cart.filter((x) => lineKey(x) !== key);
    emit();
  }

  function removeItem(key) {
    state.cart = state.cart.filter((x) => lineKey(x) !== key);
    emit();
  }

  function clearCart() {
    state.cart = [];
    state.coupon = null;
    emit();
  }

  function cartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function cartLines() {
    return state.cart.map((item) => {
      const product = productById(item.productId);
      const price = unitPrice(product, item.material, item.finish);
      return {
        key: lineKey(item),
        item,
        product,
        name: product ? product.name : "Produto removido",
        art: product ? product.kind : "vase",
        palette: product ? product.palette : 0,
        unit: price,
        total: Math.round(price * item.qty * 100) / 100,
        color: item.color,
        material: item.material,
        size: item.size
      };
    });
  }

  function subtotal() {
    return Math.round(cartLines().reduce((sum, line) => sum + line.total, 0) * 100) / 100;
  }

  function couponByCode(code) {
    if (!code) return null;
    return state.coupons.find((c) => c.code.toUpperCase() === String(code).trim().toUpperCase() && c.active) || null;
  }

  function applyCoupon(code) {
    const coupon = couponByCode(code);
    if (!coupon) return { ok: false, message: "Cupom inválido ou expirado." };
    const sub = subtotal();
    if (sub < coupon.min) {
      return { ok: false, message: "Este cupom exige um mínimo de " + money(coupon.min) + "." };
    }
    state.coupon = coupon.code;
    emit();
    return { ok: true, message: "Cupom " + coupon.code + " aplicado.", coupon };
  }

  function removeCoupon() {
    state.coupon = null;
    emit();
  }

  function shippingOption() {
    return V.data.shippingOptions.find((s) => s.id === state.shippingId) || V.data.shippingOptions[1];
  }

  function totals() {
    const sub = subtotal();
    const coupon = couponByCode(state.coupon);
    let discount = 0;
    let shipping = shippingOption().price;
    if (coupon) {
      if (coupon.type === "percent") discount = Math.round(sub * (coupon.value / 100) * 100) / 100;
      if (coupon.type === "shipping") shipping = 0;
      if (coupon.type === "fixed") discount = Math.min(sub, coupon.value);
    }
    if (sub >= 299 && shipping > 0 && shippingOption().id !== "retirada") shipping = 0;
    const total = Math.max(0, Math.round((sub - discount + shipping) * 100) / 100);
    return { subtotal: sub, discount, shipping, total, coupon, freeShipping: sub >= 299, missingForFree: Math.max(0, 299 - sub) };
  }

  function toggleFavorite(productId) {
    const index = state.favorites.indexOf(productId);
    let added = false;
    if (index >= 0) state.favorites.splice(index, 1);
    else { state.favorites.push(productId); added = true; }
    emit();
    return added;
  }

  function isFavorite(productId) {
    return state.favorites.includes(productId);
  }

  function login(email, password) {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, message: "Informe um e-mail válido." };
    }
    if (!password || password.length < 6) {
      return { ok: false, message: "A senha precisa ter ao menos 6 caracteres." };
    }
    const local = email.split("@")[0].replace(/[._-]+/g, " ");
    const name = state.user && state.user.email === email.toLowerCase()
      ? state.user.name
      : local.replace(/\b\w/g, (c) => c.toUpperCase());
    state.user = { name, email: email.toLowerCase(), demo: true, since: new Date().toISOString().slice(0, 10) };
    emit();
    return { ok: true, message: "Sessão de demonstração iniciada. Nenhuma credencial real foi criada." };
  }

  function register(name, email, password) {
    if (!name || name.trim().length < 2) return { ok: false, message: "Informe seu nome completo." };
    const check = login(email, password);
    if (!check.ok) return check;
    state.user.name = name.trim();
    state.user.demo = true;
    emit();
    return { ok: true, message: "Conta de demonstração criada." };
  }

  function logout() {
    state.user = null;
    emit();
  }

  function requireUser() {
    return !!state.user;
  }

  function addAddress(address) {
    const entry = Object.assign({ id: "end-" + (++state.seq) }, address);
    if (address.isDefault || state.addresses.length === 0) {
      state.addresses.forEach((a) => { a.isDefault = false; });
      entry.isDefault = true;
    }
    state.addresses.push(entry);
    emit();
    return entry;
  }

  function removeAddress(id) {
    state.addresses = state.addresses.filter((a) => a.id !== id);
    emit();
  }

  function setDefaultAddress(id) {
    state.addresses.forEach((a) => { a.isDefault = a.id === id; });
    emit();
  }

  function newId(prefix) {
    state.seq = (state.seq || 1000) + 1;
    const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
    return prefix + "-" + (state.seq + "").slice(-4) + rand;
  }

  function createOrder(data) {
    const items = cartLines().map((line) => ({
      productId: line.item.productId,
      name: line.name,
      qty: line.item.qty,
      price: line.unit,
      color: line.color,
      material: line.material,
      size: line.item.size,
      art: line.art,
      palette: line.palette
    }));
    const order = {
      id: newId("V3D"),
      createdAt: new Date().toISOString(),
      demo: true,
      stage: 0,
      customer: { name: data.name, email: data.email },
      items,
      subtotal: data.totals.subtotal,
      shipping: data.totals.shipping,
      discount: data.totals.discount,
      total: data.totals.total,
      coupon: state.coupon || "",
      shippingMethod: data.shippingName,
      payment: data.payment,
      paymentStatus: data.paymentStatus,
      address: data.address,
      tracking: ""
    };
    state.orders.unshift(order);
    state.cart = [];
    state.coupon = null;
    emit();
    return order;
  }

  function orderById(id) {
    return state.orders.find((o) => o.id === id) || null;
  }

  function setOrderStage(id, stage) {
    const order = state.orders.find((o) => o.id === id);
    if (!order) return;
    order.stage = Math.max(0, Math.min(6, Number(stage) || 0));
    emit();
  }

  function advanceOrder(id) {
    const order = state.orders.find((o) => o.id === id);
    if (!order) return;
    order.stage = Math.min(6, order.stage + 1);
    emit();
    return order.stage;
  }

  function createQuote(quote) {
    const entry = Object.assign({
      id: newId("ORC"),
      createdAt: new Date().toISOString(),
      demo: true,
      status: "em_analise",
      reply: ""
    }, quote);
    state.quotes.unshift(entry);
    emit();
    return entry;
  }

  function updateQuote(id, patch) {
    const quote = state.quotes.find((q) => q.id === id);
    if (!quote) return;
    Object.assign(quote, patch);
    emit();
  }

  function respondQuote(id, reply) {
    updateQuote(id, { reply, status: "respondido" });
  }

  function createTicket(ticket) {
    const entry = Object.assign({
      id: newId("ATD"),
      createdAt: new Date().toISOString(),
      demo: true,
      status: "aberto",
      reply: ""
    }, ticket);
    state.tickets.unshift(entry);
    emit();
    return entry;
  }

  function updateTicket(id, patch) {
    const ticket = state.tickets.find((t) => t.id === id);
    if (!ticket) return;
    Object.assign(ticket, patch);
    emit();
  }

  function addReview(review) {
    state.reviews.unshift(Object.assign({
      id: newId("AV"),
      createdAt: new Date().toISOString(),
      demo: false
    }, review));
    emit();
  }

  function reviewsFor(productId) {
    return state.reviews.filter((r) => r.productId === productId);
  }

  function updateProduct(id, patch) {
    const product = state.products.find((p) => p.id === id);
    if (!product) return;
    Object.assign(product, patch);
    emit();
  }

  function addProduct(product) {
    const base = {
      id: "p" + (++state.seq),
      slug: slugify(product.name || "peca") + "-" + Math.random().toString(36).slice(2, 5),
      kind: product.kind || "vase",
      palette: Number(product.palette) || 0,
      rating: 0,
      reviews: 0,
      badge: product.badge || "Novo",
      colors: ["grafite", "osso"],
      sizes: ["Único"],
      dims: product.dims || "—",
      weight: product.weight || "—",
      production: product.production || "5 a 7 dias úteis",
      stock: Number(product.stock) || 0,
      featured: false,
      popularity: 50,
      date: new Date().toISOString().slice(0, 10),
      features: [],
      description: product.description || "Produto cadastrado no painel de demonstração."
    };
    const entry = Object.assign(base, product);
    state.products.unshift(entry);
    emit();
    return entry;
  }

  function deleteProduct(id) {
    state.products = state.products.filter((p) => p.id !== id);
    state.cart = state.cart.filter((line) => line.productId !== id);
    emit();
  }

  function addCoupon(coupon) {
    const entry = Object.assign({ code: "CUPOM" + Math.floor(Math.random() * 900 + 100), type: "percent", value: 10, min: 0, label: "Desconto", active: true }, coupon);
    entry.code = String(entry.code).toUpperCase().replace(/\s+/g, "");
    state.coupons.unshift(entry);
    emit();
    return entry;
  }

  function updateCoupon(code, patch) {
    const coupon = state.coupons.find((c) => c.code === code);
    if (!coupon) return;
    Object.assign(coupon, patch);
    emit();
  }

  function removeCouponAdmin(code) {
    state.coupons = state.coupons.filter((c) => c.code !== code);
    emit();
  }

  function toggleAdmin(flag) {
    state.adminAuthed = flag === undefined ? !state.adminAuthed : !!flag;
    emit();
  }

  function setShipping(id) {
    state.shippingId = id;
    emit();
  }

  function setNewsletter(flag) {
    state.newsletter = !!flag;
    emit();
  }

  function dismissDemo() {
    state.dismissedDemo = true;
    emit();
  }

  function reset() {
    state = defaults();
    emit();
    return state;
  }

  function slugify(text) {
    return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function orderStageForCreatedAt(order) {
    return order.stage;
  }

  V.store = {
    get, update, subscribe, reset,
    money, productById, unitPrice, lineKey,
    addToCart, updateQty, removeItem, clearCart, cartCount, cartLines,
    subtotal, totals, couponByCode, applyCoupon, removeCoupon, setShipping, shippingOption,
    toggleFavorite, isFavorite,
    login, register, logout, requireUser,
    addAddress, removeAddress, setDefaultAddress,
    createOrder, orderById, setOrderStage, advanceOrder, orderStageForCreatedAt,
    createQuote, updateQuote, respondQuote,
    createTicket, updateTicket,
    addReview, reviewsFor,
    updateProduct, addProduct, deleteProduct,
    addCoupon, updateCoupon, removeCouponAdmin,
    toggleAdmin,
    setNewsletter, dismissDemo, newId, slugify
  };
})();
