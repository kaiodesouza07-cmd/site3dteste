/* Vértice 3D — aplicação: rotas, header, carrinho, busca e feedback global */
(function () {
  "use strict";
  window.V = window.V || {};
  const ui = V.ui;
  const store = V.store;
  const money = store.money;
  const view = document.getElementById("view");

  const routes = [
    { re: /^\/$/, page: "home" },
    { re: /^\/loja\/?$/, page: "shop" },
    { re: /^\/produto\/([^/]+)\/?$/, page: "product", keys: ["slug"] },
    { re: /^\/personalizado\/?$/, page: "custom" },
    { re: /^\/checkout\/?$/, page: "checkout" },
    { re: /^\/pedido\/([^/]+)\/?$/, page: "order", keys: ["id"] },
    { re: /^\/conta\/?$/, page: "account" },
    { re: /^\/entrar\/?$/, page: "login" },
    { re: /^\/cadastro\/?$/, page: "register" },
    { re: /^\/suporte\/?$/, page: "support" },
    { re: /^\/admin\/?$/, page: "admin" },
    { re: /^\/sobre\/?$/, page: "about" }
  ];

  let currentPath = "/";
  let currentQuery = {};

  function parseHash() {
    let raw = location.hash.replace(/^#/, "");
    if (!raw) raw = "/";
    if (raw.charAt(0) !== "/") raw = "/" + raw;
    const [pathname, search] = raw.split("?");
    const query = {};
    new URLSearchParams(search || "").forEach((value, key) => { query[key] = value; });
    return { pathname: pathname || "/", query };
  }

  function resolve(pathname) {
    for (const route of routes) {
      const match = pathname.match(route.re);
      if (match) {
        const params = { query: currentQuery };
        (route.keys || []).forEach((key, i) => { params[key] = decodeURIComponent(match[i + 1] || ""); });
        return { page: V.pages[route.page], key: route.page, params };
      }
    }
    return { page: V.pages.notFound, key: "notFound", params: { query: currentQuery } };
  }

  function route() {
    const { pathname, query } = parseHash();
    currentPath = pathname;
    currentQuery = query;
    const resolved = resolve(pathname);
    const page = resolved.page;
    if (!page) return;
    closeSearch();
    closeCart();
    closeMobile();
    view.innerHTML = page.render ? page.render(resolved.params) : "";
    document.title = page.title || "Vértice 3D";
    const meta = document.querySelector('meta[name="description"]');
    if (meta && page.description) meta.setAttribute("content", page.description);
    updateHeaderState();
    updateNav(pathname, query);
    if (page.mount) page.mount(view, resolved.params);
    ui.mountIcons(view);
    ui.observeReveals();
    window.scrollTo({ top: 0, behavior: "auto" });
    try { view.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    view.animate(
      [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
      { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" }
    );
    V.app.lastRoute = resolved.key;
  }

  function render() {
    const resolved = resolve(currentPath);
    const page = resolved.page;
    if (!page) return;
    const scroll = window.scrollY;
    view.innerHTML = page.render ? page.render(resolved.params) : "";
    if (page.mount) page.mount(view, resolved.params);
    ui.mountIcons(view);
    ui.observeReveals();
    updateHeaderState();
    window.scrollTo({ top: scroll, behavior: "auto" });
  }

  function updateNav(pathname, query) {
    ui.qsa(".main-nav a[data-nav]").forEach((a) => {
      const nav = a.dataset.nav;
      let active = false;
      if (nav === "/") active = pathname === "/";
      else if (nav === "/loja") active = pathname === "/loja" && (query.view || "") !== "categorias";
      else if (nav === "/categorias") active = pathname === "/loja" && query.view === "categorias";
      else active = pathname === nav;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function updateHeaderState() {
    const count = store.cartCount();
    const cartCount = document.getElementById("cartCount");
    if (cartCount) { cartCount.textContent = count; cartCount.hidden = count === 0; }
    const favCount = document.getElementById("favCount");
    const favs = store.get().favorites.length;
    if (favCount) { favCount.textContent = favs; favCount.hidden = favs === 0; }
    const accountLink = document.getElementById("accountLink");
    const user = store.get().user;
    if (accountLink) {
      accountLink.href = user ? "#/conta" : "#/entrar";
      accountLink.setAttribute("aria-label", user ? "Minha conta — " + user.name : "Entrar na conta");
      accountLink.classList.toggle("is-authed", !!user);
    }
    const bar = document.getElementById("demoBar");
    if (bar) bar.classList.toggle("is-hidden", !!store.get().dismissedDemo);
    const header = document.getElementById("siteHeader");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  /* -------------------------------- CARRINHO ------------------------------- */
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("drawerOverlay");
  const drawerBody = document.getElementById("cartDrawerBody");
  const drawerFoot = document.getElementById("cartDrawerFoot");
  const drawerCount = document.getElementById("drawerCount");

  function openCart() {
    renderCart();
    drawer.classList.add("is-open");
    drawer.inert = false;
    drawer.setAttribute("aria-hidden", "false");
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("is-open"));
    document.body.classList.add("drawer-open");
    setTimeout(() => {
      const btn = document.getElementById("closeCart");
      if (btn) btn.focus();
    }, 80);
  }

  function closeCart() {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.inert = true;
    drawer.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    setTimeout(() => { overlay.hidden = true; }, 300);
  }

  function renderCart() {
    const lines = store.cartLines();
    const totals = store.totals();
    if (drawerCount) drawerCount.textContent = "(" + lines.reduce((n, l) => n + l.item.qty, 0) + ")";
    if (!lines.length) {
      drawerBody.innerHTML = '<div class="drawer-empty">' +
        '<span class="drawer-empty-icon">' + ui.icon("bag") + "</span>" +
        "<h3>Seu carrinho está vazio.</h3>" +
        "<p>Explore o catálogo ou envie um arquivo para o estúdio.</p>" +
        '<a class="btn btn-primary" href="#/loja">Explorar produtos</a>' +
        '<a class="btn btn-ghost" href="#/personalizado">Solicitar impressão personalizada</a>' +
      "</div>";
      drawerFoot.innerHTML = '<p class="drawer-empty-note">' + ui.icon("shield") + " Checkout em ambiente de teste.</p>";
      return;
    }
    drawerBody.innerHTML =
      (totals.freeShipping
        ? '<div class="ship-progress is-done">' + ui.icon("truck") + "<span>Frete grátis liberado neste pedido.</span></div>"
        : '<div class="ship-progress"><div class="sp-head"><span>' + ui.icon("truck") + " Faltam " + money(totals.missingForFree) + " para frete grátis</span><em class=\"mono\">" + Math.min(100, Math.round((totals.subtotal / 299) * 100)) + "%</em></div><div class=\"sp-bar\"><i style=\"width:" + Math.min(100, (totals.subtotal / 299) * 100) + '%"></i></div></div>') +
      '<div class="drawer-lines">' + lines.map((line) =>
        '<div class="drawer-line">' +
          '<a class="dl-art" href="#/produto/' + (line.product ? line.product.slug : "") + '">' + V.art.product(line.art, line.palette) + "</a>" +
          '<div class="dl-info"><div class="dl-top"><a href="#/produto/' + (line.product ? line.product.slug : "") + '">' + ui.esc(line.name) + "</a><button class=\"dl-remove\" type=\"button\" data-cart-remove=\"" + line.key + "\" aria-label=\"Remover " + ui.esc(line.name) + "\">" + ui.icon("trash") + "</button></div>" +
            '<span class="dl-meta">' + ui.esc(line.color) + " · " + ui.esc(line.material) + (line.item.size ? " · " + ui.esc(line.item.size) : "") + "</span>" +
            '<div class="dl-bottom"><div class="qty-stepper qty-sm"><button type="button" data-cart-minus="' + line.key + '" aria-label="Diminuir quantidade">' + ui.icon("minus") + '</button><span>' + line.item.qty + '</span><button type="button" data-cart-plus="' + line.key + '" aria-label="Aumentar quantidade">' + ui.icon("plus") + "</button></div><strong>" + money(line.total) + "</strong></div>" +
          "</div>" +
        "</div>").join("") + "</div>";
    drawerFoot.innerHTML =
      '<div class="drawer-subtotal"><span>Subtotal</span><strong>' + money(totals.subtotal) + "</strong></div>" +
      (totals.discount ? '<div class="drawer-discount"><span>Desconto · ' + totals.coupon.code + "</span><span>− " + money(totals.discount) + "</span></div>" : "") +
      '<p class="drawer-note">Frete e cupom são calculados no checkout.</p>' +
      '<button class="btn btn-primary btn-block btn-lg" type="button" id="goCheckout">Finalizar compra ' + ui.icon("arrow") + "</button>" +
      '<button class="link-btn drawer-continue" type="button" id="continueShopping">Continuar comprando</button>' +
      '<p class="drawer-demo">' + ui.icon("lock") + " Ambiente de teste — nenhuma cobrança real.</p>";
    const checkoutBtn = drawerFoot.querySelector("#goCheckout");
    if (checkoutBtn) checkoutBtn.addEventListener("click", () => { closeCart(); location.hash = "#/checkout"; });
    const continueBtn = drawerFoot.querySelector("#continueShopping");
    if (continueBtn) continueBtn.addEventListener("click", closeCart);
  }

  // Delegação de eventos do carrinho lateral
  drawerBody.addEventListener("click", (e) => {
    const plus = e.target.closest("[data-cart-plus]");
    const minus = e.target.closest("[data-cart-minus]");
    const remove = e.target.closest("[data-cart-remove]");
    if (plus) {
      const line = store.cartLines().find((l) => l.key === plus.dataset.cartPlus);
      if (line) store.updateQty(line.key, line.item.qty + 1);
    }
    if (minus) {
      const line = store.cartLines().find((l) => l.key === minus.dataset.cartMinus);
      if (line) store.updateQty(line.key, line.item.qty - 1);
    }
    if (remove) store.removeItem(remove.dataset.cartRemove);
  });

  /* ------------------------------- PESQUISA -------------------------------- */
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const searchSug = document.getElementById("searchSuggestions");
  const searchAllLink = document.getElementById("searchAllLink");
  let searchTerm = "";

  function openSearch() {
    searchOverlay.hidden = false;
    document.body.classList.add("search-open");
    searchInput.value = "";
    searchTerm = "";
    renderSearch();
    setTimeout(() => searchInput.focus(), 50);
  }
  function closeSearch() {
    if (searchOverlay.hidden) return;
    searchOverlay.hidden = true;
    document.body.classList.remove("search-open");
  }

  function renderSearch() {
    const term = searchTerm.trim().toLowerCase();
    searchAllLink.href = term ? "#/loja?q=" + encodeURIComponent(searchTerm.trim()) : "#/loja";
    if (!term) {
      searchSug.innerHTML =
        '<div class="search-sug-group"><span class="mono">CATEGORIAS</span><div class="search-chips">' +
        V.data.categories.map((c) => '<a class="chip" href="#/loja?cat=' + c.id + '">' + c.name + "</a>").join("") + "</div></div>" +
        '<div class="search-sug-group"><span class="mono">MAIS BUSCADOS</span><div class="search-chips">' +
        ["vaso", "luminária", "organizador", "resina", "petg", "personalizado"].map((t) => '<button class="chip" type="button" data-search-term="' + t + '">' + t + "</button>").join("") + "</div></div>";
      searchResults.innerHTML = '<div class="search-popular"><span class="mono">DESTAQUES</span><div class="search-grid">' +
        store.get().products.filter((p) => p.featured).slice(0, 4).map((p) => searchResultRow(p)).join("") + "</div></div>";
      ui.mountIcons(searchOverlay);
      searchSug.querySelectorAll("[data-search-term]").forEach((btn) => btn.addEventListener("click", () => {
        searchInput.value = btn.dataset.searchTerm;
        searchTerm = btn.dataset.searchTerm;
        renderSearch();
      }));
      return;
    }
    const results = store.get().products.filter((p) => {
      const cat = V.data.categoryById(p.category);
      return (p.name + " " + p.material + " " + p.description + " " + (cat ? cat.name : "")).toLowerCase().includes(term);
    }).slice(0, 6);
    searchSug.innerHTML = "";
    searchResults.innerHTML = results.length
      ? '<span class="mono search-results-label">' + results.length + " RESULTADO" + (results.length > 1 ? "S" : "") + '</span><div class="search-grid">' + results.map((p) => searchResultRow(p)).join("") + "</div>"
      : '<div class="search-empty">' + ui.icon("search") + "<p>Nenhum produto encontrado para “" + ui.esc(searchTerm.trim()) + "”.</p><a class=\"btn btn-outline btn-sm\" href=\"#/personalizado\">Solicitar impressão personalizada</a></div>";
    ui.mountIcons(searchResults);
  }

  function searchResultRow(p) {
    return '<a class="search-result" href="#/produto/' + p.slug + '"><span class="sr-art">' + V.art.product(p.kind, p.palette) + '</span><span class="sr-info"><strong>' + ui.esc(p.name) + '</strong><span>' + ui.esc(p.material) + " · " + ui.esc((V.data.categoryById(p.category) || {}).name || "") + '</span></span><span class="sr-price">' + store.money(p.price) + "</span></a>";
  }

  searchInput.addEventListener("input", () => { searchTerm = searchInput.value; renderSearch(); });
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      closeSearch();
      location.hash = "#/loja?q=" + encodeURIComponent(searchInput.value.trim());
    }
  });

  /* ------------------------------- NEWSLETTER ------------------------------ */
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newsletterEmail");
      const note = document.getElementById("newsletterNote");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        note.textContent = "Informe um e-mail válido.";
        note.className = "form-note is-error";
        input.focus();
        return;
      }
      store.setNewsletter(true);
      note.textContent = "Inscrição registrada localmente (demonstração).";
      note.className = "form-note is-ok";
      newsletterForm.reset();
      ui.toast("Inscrição de demonstração registrada.");
    });
  }

  /* --------------------------------- GLOBAIS ------------------------------- */
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      e.preventDefault();
      const product = store.productById(add.dataset.add);
      if (!product) return;
      if (product.stock <= 0) { ui.toast("Esta peça está esgotada no momento.", "error"); return; }
      const res = store.addToCart(product.id);
      if (res.ok) { ui.toast(res.message); openCart(); }
      return;
    }
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      const added = store.toggleFavorite(fav.dataset.fav);
      ui.toast(added ? "Adicionado aos favoritos." : "Removido dos favoritos.");
      syncFavoriteButtons();
      if (currentPath === "/conta" && (currentQuery.tab || "") === "favoritos") render();
      return;
    }
    const close = e.target.closest("[data-close-drawer]");
    if (close) closeCart();
    const mobileLink = e.target.closest("#mobileNav a");
    if (mobileLink) closeMobile();
  });

  function syncFavoriteButtons() {
    ui.qsa("[data-fav]").forEach((btn) => {
      const active = store.isFavorite(btn.dataset.fav);
      btn.classList.toggle("is-fav", active);
      btn.setAttribute("aria-pressed", String(active));
      const label = btn.querySelector(".sr-only");
      if (label) label.textContent = active ? "Remover dos favoritos" : "Adicionar aos favoritos";
    });
  }

  store.subscribe(() => {
    updateHeaderState();
    syncFavoriteButtons();
    if (drawer && drawer.classList.contains("is-open")) renderCart();
  });

  /* -------------------------------- EVENTOS -------------------------------- */
  document.getElementById("btnCart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.getElementById("btnSearch").addEventListener("click", openSearch);
  document.getElementById("closeSearch").addEventListener("click", closeSearch);
  searchOverlay.addEventListener("click", (e) => { if (e.target === searchOverlay) closeSearch(); });

  const menuBtn = document.getElementById("btnMenu");
  const mobileNav = document.getElementById("mobileNav");
  function openMobile() {
    mobileNav.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => mobileNav.classList.add("is-open"));
    document.body.classList.add("mobile-open");
  }
  function closeMobile() {
    if (!mobileNav || mobileNav.hidden) return;
    mobileNav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("mobile-open");
    setTimeout(() => { mobileNav.hidden = true; }, 220);
  }
  menuBtn.addEventListener("click", () => {
    if (mobileNav.hidden) openMobile(); else closeMobile();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSearch();
      closeCart();
      closeMobile();
    }
    if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
      const editable = (document.activeElement && document.activeElement.isContentEditable);
      if (tag === "input" || tag === "textarea" || tag === "select" || editable) return;
      e.preventDefault();
      openSearch();
    }
  });

  window.addEventListener("scroll", () => {
    const header = document.getElementById("siteHeader");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }, { passive: true });

  window.addEventListener("hashchange", route);

  const demoClose = document.getElementById("demoBarClose");
  if (demoClose) demoClose.addEventListener("click", () => {
    store.dismissDemo();
    updateHeaderState();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const reset = document.getElementById("resetDemo");
  if (reset) reset.addEventListener("click", () => {
    ui.confirmAction({
      title: "Redefinir dados demo",
      message: "Pedidos de teste, favoritos, endereços, cupons criados e alterações no catálogo serão restaurados. Deseja continuar?",
      confirmLabel: "Redefinir",
      danger: true
    }, () => {
      store.reset();
      closeCart();
      closeSearch();
      ui.toast("Dados de demonstração restaurados.");
      location.hash = "#/";
      render();
    });
  });

  V.app = {
    render,
    route,
    openCart,
    closeCart,
    openSearch,
    closeSearch,
    get path() { return currentPath; }
  };

  // Inicialização
  ui.mountIcons(document);
  updateHeaderState();
  route();
})();
