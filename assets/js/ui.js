/* Vértice 3D — biblioteca de interface: ícones, componentes e feedback */
(function () {
  "use strict";
  window.V = window.V || {};

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M7 17 17 7M8 7h9v9"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    filter: '<path d="M3 5h18M6 12h12M10 19h4"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" fill="currentColor" stroke="none"/>',
    truck: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="19" r="1.6"/><circle cx="17.5" cy="19" r="1.6"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6L12 3Z"/><path d="m8.5 12 2.3 2.3 4.7-4.6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    cube: '<path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4l8-4.6Z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    edit: '<path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m14 6 4 4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z"/><path d="M14 6v12" stroke-dasharray="2 3"/>',
    logout: '<path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
    pix: '<path d="m12 3 4.2 4.2-4.2 4.2-4.2-4.2L12 3ZM3 12l4.2-4.2L11.4 12l-4.2 4.2L3 12ZM21 12l-4.2-4.2L12.6 12l4.2 4.2L21 12ZM12 12.6l4.2 4.2L12 21l-4.2-4.2L12 12.6Z"/>',
    spark: '<path d="m12 2 2.3 6.7L21 11l-6.7 2.3L12 20l-2.3-6.7L3 11l6.7-2.3L12 2Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.4 2"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H4l2.2-3.1A8 8 0 1 1 21 12Z"/><path d="M8 11h8M8 14.5h5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.1-1.5 2.1"/><circle cx="12" cy="17.5" r=".8" fill="currentColor"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    phone: '<path d="M6 3h3l2 5-2.4 1.4a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A18 18 0 0 1 4 5.2 2 2 0 0 1 6 3Z"/>',
    rotate: '<path d="M20 11a8 8 0 1 0-2.3 6.7"/><path d="M20 4v7h-7"/>',
    file: '<path d="M14 3H6v18h12V7l-4-4Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.6" r=".9" fill="currentColor"/>',
    tag: '<path d="m3 12 9-9h9v9l-9 9-9-9Z"/><circle cx="16.5" cy="7.5" r="1.4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    settings: '<circle cx="12" cy="12" r="3.2"/><path d="M19 12a7 7 0 0 0-.2-1.6l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2.7-1.5L13.5 2h-4l-.3 2.9a7 7 0 0 0-2.7 1.5l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 4 12c0 .5.1 1 .2 1.6l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2.7 1.5l.3 3h4l.3-2.9a7 7 0 0 0 2.7-1.5l2.3 1 2-3.4-2-1.5c.1-.6.2-1.1.2-1.7Z"/>',
    download: '<path d="M12 3v13M7 11l5 5 5-5"/><path d="M4 20h16"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.7"/><path d="M20 4v7h-7M4 13a8 8 0 0 0 2.3 6.7"/>',
    box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
    whatsapp: '<path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.2A8 8 0 1 1 20 11.6Z"/><path d="M8.8 8.5c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3-.1.5.3.6 1.5 1.8 2.1 2.1.2.1.3 0 .5-.1l.6-.6c.2-.2.4-.2.6-.1l1.7.7c.4.2.5.4.5.6v.5c0 .3 0 .5-.4.7-.5.3-1.2.4-1.9.2-2.2-.6-4.2-2.6-4.8-4.8-.2-.7-.1-1.4.2-1.9Z"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.spark;
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function mountIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = icon(el.getAttribute("data-icon"));
      el.removeAttribute("data-icon");
    });
  }

  function money(value) { return V.store.money(value); }

  function dateShort(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(d);
  }

  function dateTime(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(d);
  }

  function stars(rating, small) {
    return '<span class="rating' + (small ? " rating-sm" : "") + '" aria-label="Avaliação ' + rating + ' de 5">' +
      icon("star") + "<strong>" + Number(rating).toFixed(1).replace(".", ",") + "</strong></span>";
  }

  function badge(text, tone) {
    if (!text) return "";
    return '<span class="badge ' + (tone ? "badge-" + tone : "") + '">' + esc(text) + "</span>";
  }

  function productArt(product, extraClass, label) {
    return '<div class="art ' + (extraClass || "") + '">' + V.art.product(product.kind, product.palette, { label: label || product.name }) + "</div>";
  }

  function productCard(product) {
    const cat = V.data.categoryById(product.category);
    const fav = V.store.isFavorite(product.id);
    return (
      '<article class="product-card reveal" data-product-card="' + product.id + '">' +
        '<div class="pc-art-wrap">' +
          '<a class="pc-art" href="#/produto/' + product.slug + '" aria-label="Ver ' + esc(product.name) + '">' + productArt(product) + "</a>" +
          (product.badge ? '<span class="pc-badge">' + badge(product.badge) + "</span>" : "") +
          '<button class="pc-fav' + (fav ? " is-fav" : "") + '" type="button" data-fav="' + product.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? "Remover dos favoritos" : "Adicionar aos favoritos") + '">' + icon("heart") + "</button>" +
        "</div>" +
        '<div class="pc-body">' +
          '<div class="pc-top"><span class="pc-cat">' + esc(cat ? cat.name : "Produto") + "</span>" + (product.stock < 6 ? '<span class="pc-stock">Últimas unidades</span>' : "") + "</div>" +
          '<h3 class="pc-name"><a href="#/produto/' + product.slug + '">' + esc(product.name) + "</a></h3>" +
          '<div class="pc-meta">' + stars(product.rating, true) + '<span class="pc-reviews">(' + product.reviews + ")</span><span class=\"dot\">·</span><span>" + esc(product.material) + "</span></div>" +
          '<div class="pc-foot">' +
            '<div class="pc-price"><span>' + money(product.price) + "</span>" + (product.compareAt ? '<s>' + money(product.compareAt) + "</s>" : "") + "</div>" +
            '<button class="pc-add" type="button" data-add="' + product.id + '" aria-label="Adicionar ' + esc(product.name) + ' ao carrinho">' + icon("plus") + "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function sectionHead(eyebrow, title, desc, action) {
    return (
      '<div class="section-head reveal">' +
        '<div class="section-head-main"><span class="eyebrow">' + esc(eyebrow) + "</span><h2>" + title + "</h2>" + (desc ? '<p class="section-desc">' + desc + "</p>" : "") + "</div>" +
        (action ? '<div class="section-action">' + action + "</div>" : "") +
      "</div>"
    );
  }

  function emptyState(iconName, title, text, action) {
    return '<div class="empty-state">' +
      '<div class="empty-icon">' + icon(iconName) + "</div>" +
      "<h3>" + esc(title) + "</h3><p>" + esc(text) + "</p>" +
      (action ? '<div class="empty-action">' + action + "</div>" : "") +
      "</div>";
  }

  function statusBadge(status) {
    const map = {
      em_analise: ["Em análise", "warn"],
      respondido: ["Respondido", "ok"],
      aprovado: ["Aprovado", "ok"],
      concluido: ["Concluído", "ok"],
      aberto: ["Aberto", "warn"],
      resolvido: ["Resolvido", "ok"],
      teste_confirmado: ["Confirmado · teste", "ok"],
      aguardando_teste: ["Aguardando · teste", "warn"],
      processando_teste: ["Processando · teste", "warn"],
      recusado_teste: ["Recusado · teste", "danger"]
    };
    const entry = map[status] || [status, ""];
    return '<span class="status status-' + entry[1] + '">' + entry[0] + "</span>";
  }

  function timelineHTML(order, compact) {
    const stage = Number(order.stage) || 0;
    return '<ol class="timeline' + (compact ? " timeline-compact" : "") + '">' +
      V.data.timeline.map((step, i) => {
        const state = i < stage ? "done" : i === stage ? "current" : "pending";
        const current = i === stage && stage < 6;
        return '<li class="tl-step tl-' + state + '">' +
          '<span class="tl-dot">' + (i < stage ? icon("check") : '<span>' + String(i + 1).padStart(2, "0") + "</span>") + "</span>" +
          '<div class="tl-text"><strong>' + step.label + "</strong>" + (compact ? "" : "<p>" + step.note + "</p>") +
          (current ? '<span class="tl-now">Etapa atual</span>' : "") + "</div></li>";
      }).join("") + "</ol>";
  }

  function orderStatusLabel(order) {
    if (order.stage >= 6) return "Entregue";
    if (order.stage >= 5) return "Enviado";
    if (order.stage >= 3) return "Em produção";
    if (order.stage >= 1) return "Pagamento em teste";
    return "Aguardando confirmação";
  }

  let toastTimer = 0;
  function toast(message, type) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast toast-" + (type || "success");
    el.setAttribute("role", "status");
    el.innerHTML = '<span class="toast-icon">' + icon(type === "error" ? "info" : "check") + "</span><p>" + esc(message) + "</p>";
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    clearTimeout(toastTimer);
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 300);
    }, 4200);
  }

  let lastFocus = null;
  function modal(options) {
    const root = document.getElementById("modalRoot");
    if (!root) return { close() {} };
    lastFocus = document.activeElement;
    const size = options.size || "md";
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-close></div>' +
      '<div class="modal modal-' + size + '" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
        '<div class="modal-head">' +
          '<div><span class="eyebrow">' + esc(options.eyebrow || "VÉRTICE 3D") + '</span><h2 id="modalTitle">' + esc(options.title || "") + "</h2></div>" +
          '<button class="icon-btn" type="button" data-modal-close aria-label="Fechar">' + icon("close") + "</button>" +
        "</div>" +
        '<div class="modal-body">' + (options.body || "") + "</div>" +
        (options.actions ? '<div class="modal-foot">' + options.actions + "</div>" : "") +
      "</div>";
    const modalEl = root.querySelector(".modal");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => modalEl.classList.add("is-in"));
    const close = () => {
      document.body.classList.remove("modal-open");
      root.innerHTML = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (event) => {
      if (event.key === "Escape") { close(); return; }
      if (event.key !== "Tab") return;
      const focusables = modalEl.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    root.querySelectorAll("[data-modal-close]").forEach((el) => el.addEventListener("click", close));
    document.addEventListener("keydown", onKey);
    setTimeout(() => {
      const input = modalEl.querySelector("input, select, textarea, button");
      if (input) input.focus();
    }, 60);
    if (options.onMount) options.onMount(modalEl, close);
    return { close, root: modalEl };
  }

  function confirmAction(options, onConfirm) {
    modal({
      eyebrow: options.eyebrow || "CONFIRMAÇÃO",
      title: options.title || "Confirmar ação",
      body: '<p class="modal-text">' + esc(options.message || "") + "</p>",
      actions: '<button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn ' + (options.danger ? "btn-danger" : "btn-primary") + '" type="button" id="confirmActionBtn">' + esc(options.confirmLabel || "Confirmar") + "</button>",
      size: "sm",
      onMount(el, close) {
        el.querySelector("#confirmActionBtn").addEventListener("click", () => {
          close();
          onConfirm();
        });
      }
    });
  }

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function observeReveals() {
    const els = qsa(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  function initAccordions(root) {
    qsa(".acc-trigger", root).forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const item = btn.closest(".acc");
        const panel = item.querySelector(".acc-panel");
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        if (panel) panel.hidden = open;
        item.classList.toggle("is-open", !open);
      });
    });
  }

  function stepper(current, steps) {
    return '<ol class="stepper">' + steps.map((step, i) => {
      const status = i < current ? "done" : i === current ? "current" : "todo";
      return '<li class="step step-' + status + '"><span class="step-dot">' + (i < current ? icon("check") : String(i + 1).padStart(2, "0")) + "</span><span>" + esc(step) + "</span></li>";
    }).join("") + "</ol>";
  }

  V.ui = {
    icon, esc, mountIcons, money, dateShort, dateTime, stars, badge,
    productArt, productCard, sectionHead, emptyState, statusBadge, timelineHTML,
    orderStatusLabel, toast, modal, confirmAction, qs, qsa, observeReveals,
    initAccordions, stepper
  };
})();
