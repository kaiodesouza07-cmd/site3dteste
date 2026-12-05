/* Vértice 3D — autenticação, área do cliente e suporte */
(function () {
  "use strict";
  window.V = window.V || {};
  V.pages = V.pages || {};

  const ui = V.ui;
  const money = V.store.money;

  /* ---------------------------------- AUTH --------------------------------- */
  V.pages.login = {
    title: "Entrar — Vértice 3D",
    render() {
      return authShell(
        "Bem-vindo de volta.",
        "Acesse sua conta para acompanhar pedidos, orçamentos e favoritos.",
        '<form id="loginForm" class="auth-form" novalidate>' +
          '<label class="field"><span>E-mail</span><input class="input" type="email" name="email" required autocomplete="email" placeholder="voce@email.com" /></label>' +
          '<label class="field"><span>Senha</span><span class="password-wrap"><input class="input" type="password" name="password" required minlength="6" autocomplete="current-password" placeholder="Mínimo de 6 caracteres" /><button type="button" class="pw-toggle" aria-label="Mostrar senha">' + ui.icon("eye") + "</button></span></label>" +
          '<div class="auth-row"><label class="check"><input type="checkbox" checked /><span>Lembrar de mim</span></label><button type="button" class="link-btn" id="forgotBtn">Esqueci minha senha</button></div>' +
          '<p class="form-note" id="authNote" role="status"></p>' +
          '<button class="btn btn-primary btn-block btn-lg" type="submit">Entrar ' + ui.icon("arrow") + "</button>" +
          '<div class="demo-credential">' + ui.icon("info") + '<div><strong>Modo demonstração</strong><span>Qualquer e-mail válido e senha com 6+ caracteres funcionam. Nenhuma conta real é criada.</span><button type="button" class="link-btn" id="fillDemo">Preencher demonstração</button></div></div>' +
        "</form>",
        '<p class="auth-switch">Ainda não tem conta? <a href="#/cadastro">Criar conta</a></p>'
      );
    },
    mount(root, params) {
      const form = root.querySelector("#loginForm");
      const note = root.querySelector("#authNote");
      bindPasswordToggle(root);
      const fill = root.querySelector("#fillDemo");
      if (fill) fill.addEventListener("click", () => {
        form.querySelector("[name='email']").value = "demo@vertice3d.com";
        form.querySelector("[name='password']").value = "demo123";
        note.textContent = "Credenciais de demonstração preenchidas.";
        note.className = "form-note is-ok";
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const res = V.store.login(String(fd.get("email") || ""), String(fd.get("password") || ""));
        if (!res.ok) {
          note.textContent = res.message;
          note.className = "form-note is-error";
          return;
        }
        ui.toast(res.message);
        const next = params.query && params.query.next;
        location.hash = next === "checkout" ? "#/checkout" : "#/conta";
      });
      const forgot = root.querySelector("#forgotBtn");
      if (forgot) forgot.addEventListener("click", () => {
        ui.modal({
          eyebrow: "RECUPERAÇÃO",
          title: "Recuperar senha",
          size: "sm",
          body: '<p class="modal-text">Em produção, enviaríamos um link de redefinição para o e-mail cadastrado. Neste protótipo, a recuperação é apenas demonstrativa.</p><label class="field"><span>E-mail da conta</span><input class="input" id="forgotEmail" type="email" placeholder="voce@email.com" /></label><p class="form-note" id="forgotNote" role="status"></p>',
          actions: '<button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn btn-primary" type="button" id="forgotSend">Simular envio</button>',
          onMount(el, close) {
            el.querySelector("#forgotSend").addEventListener("click", () => {
              const email = el.querySelector("#forgotEmail").value.trim();
              const noteEl = el.querySelector("#forgotNote");
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                noteEl.textContent = "Informe um e-mail válido.";
                noteEl.className = "form-note is-error";
                return;
              }
              noteEl.textContent = "Simulação concluída. Nenhum e-mail foi enviado.";
              noteEl.className = "form-note is-ok";
              setTimeout(close, 1200);
            });
          }
        });
      });
    }
  };

  V.pages.register = {
    title: "Criar conta — Vértice 3D",
    render() {
      return authShell(
        "Crie sua conta.",
        "Histórico de pedidos, orçamentos, favoritos e acompanhamento de produção em um só lugar.",
        '<form id="registerForm" class="auth-form" novalidate>' +
          '<label class="field"><span>Nome completo</span><input class="input" name="name" required minlength="2" autocomplete="name" placeholder="Seu nome" /></label>' +
          '<label class="field"><span>E-mail</span><input class="input" type="email" name="email" required autocomplete="email" placeholder="voce@email.com" /></label>' +
          '<div class="form-grid form-grid-2">' +
            '<label class="field"><span>Senha</span><input class="input" type="password" name="password" required minlength="6" autocomplete="new-password" placeholder="6+ caracteres" /></label>' +
            '<label class="field"><span>Confirmar senha</span><input class="input" type="password" name="confirm" required minlength="6" autocomplete="new-password" placeholder="Repita a senha" /></label>' +
          "</div>" +
          '<label class="check terms-check"><input type="checkbox" name="terms" required /><span>Concordo com os Termos e a Política de Privacidade de demonstração deste projeto.</span></label>' +
          '<p class="form-note" id="authNote" role="status"></p>' +
          '<button class="btn btn-primary btn-block btn-lg" type="submit">Criar conta ' + ui.icon("arrow") + "</button>" +
          '<div class="demo-credential">' + ui.icon("info") + '<div><strong>Cadastro demonstrativo</strong><span>Nenhum dado é enviado ou armazenado fora deste navegador.</span></div></div>' +
        "</form>",
        '<p class="auth-switch">Já tem uma conta? <a href="#/entrar">Entrar</a></p>'
      );
    },
    mount(root) {
      const form = root.querySelector("#registerForm");
      const note = root.querySelector("#authNote");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = String(fd.get("name") || "").trim();
        const email = String(fd.get("email") || "").trim();
        const password = String(fd.get("password") || "");
        const confirm = String(fd.get("confirm") || "");
        let error = "";
        if (name.length < 2) error = "Informe seu nome completo.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = "Informe um e-mail válido.";
        else if (password.length < 6) error = "A senha precisa ter ao menos 6 caracteres.";
        else if (password !== confirm) error = "As senhas não coincidem.";
        else if (!fd.get("terms")) error = "Aceite os termos para continuar.";
        if (error) { note.textContent = error; note.className = "form-note is-error"; return; }
        const res = V.store.register(name, email, password);
        if (!res.ok) { note.textContent = res.message; note.className = "form-note is-error"; return; }
        ui.toast("Conta de demonstração criada.");
        location.hash = "#/conta";
      });
    }
  };

  function authShell(title, sub, form, foot) {
    return (
      '<section class="auth-page">' +
        '<div class="container auth-grid">' +
          '<div class="auth-visual">' +
            '<div class="auth-visual-art">' + V.art.product("sculpt", 0, { label: "Escultura Monolito" }) + "</div>" +
            '<div class="auth-quote"><span class="mono">VÉRTICE JOURNAL · 2026</span><blockquote>“A distância entre uma ideia e um objeto é apenas uma decisão de fabricação.”</blockquote><span>Estúdio Vértice 3D</span></div>' +
            '<div class="auth-badges"><span>' + ui.icon("shield") + " Dados locais</span><span>" + ui.icon("cube") + " Precisão ±0,10 mm</span></div>" +
          "</div>" +
          '<div class="auth-panel">' +
            '<a class="brand auth-brand" href="#/"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M6 9h9.4L20 28.2 24.6 9H34L25.8 34H14.2L6 9Z" fill="currentColor"/><path d="M20 9h14l-4.2 12H23L20 9Z" fill="currentColor" opacity=".28"/></svg></span><span class="brand-type">VÉRTICE<span>3D</span></span></a>' +
            "<h1>" + title + "</h1><p class=\"auth-sub\">" + sub + "</p>" +
            form + foot +
            '<p class="auth-demo-note">' + ui.icon("lock") + " Ambiente de demonstração. Não use senhas reais.</p>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function bindPasswordToggle(root) {
    root.querySelectorAll(".pw-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = btn.parentElement.querySelector("input");
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-label", show ? "Ocultar senha" : "Mostrar senha");
      });
    });
  }

  /* ---------------------------------- CONTA -------------------------------- */
  V.pages.account = {
    title: "Minha conta — Vértice 3D",
    render(params) {
      const user = V.store.get().user;
      if (!user) return accountGate();
      const tab = (params.query && params.query.tab) || "resumo";
      return (
        '<section class="account-page">' +
          '<div class="container account-layout">' +
            accountSidebar(user, tab) +
            '<div class="account-main">' + accountTab(tab, user) + "</div>" +
          "</div>" +
        "</section>"
      );
    },
    mount(root, params) {
      const user = V.store.get().user;
      if (!user) return;
      ui.initAccordions(root);
      const tab = (params.query && params.query.tab) || "resumo";
      root.querySelectorAll("[data-logout]").forEach((btn) => btn.addEventListener("click", () => {
        V.store.logout();
        ui.toast("Sessão encerrada.");
        location.hash = "#/";
      }));
      root.querySelectorAll("[data-order-toggle]").forEach((btn) => btn.addEventListener("click", () => {
        const card = btn.closest(".history-card");
        card.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", card.classList.contains("is-open") ? "true" : "false");
      }));
      root.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", () => {
        const text = btn.dataset.copy;
        const done = () => ui.toast("Cupom " + text + " copiado.");
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
        else done();
      }));
      root.querySelectorAll("[data-address-default]").forEach((btn) => btn.addEventListener("click", () => {
        V.store.setDefaultAddress(btn.dataset.addressDefault);
        ui.toast("Endereço padrão atualizado.");
        V.app.render();
      }));
      root.querySelectorAll("[data-address-remove]").forEach((btn) => btn.addEventListener("click", () => {
        ui.confirmAction({ title: "Remover endereço", message: "Este endereço será removido da sua conta de demonstração.", confirmLabel: "Remover", danger: true }, () => {
          V.store.removeAddress(btn.dataset.addressRemove);
          ui.toast("Endereço removido.");
          V.app.render();
        });
      }));
      const addBtn = root.querySelector("#addAddressBtn");
      if (addBtn) addBtn.addEventListener("click", () => addressModal());
      const emptyAdd = root.querySelector("#emptyAddressBtn");
      if (emptyAdd) emptyAdd.addEventListener("click", () => addressModal());
      const profileForm = root.querySelector("#profileForm");
      if (profileForm) profileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(profileForm);
        const name = String(fd.get("name") || "").trim();
        const email = String(fd.get("email") || "").trim();
        const note = root.querySelector("#profileNote");
        if (name.length < 2) { note.textContent = "Informe seu nome."; note.className = "form-note is-error"; return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { note.textContent = "Informe um e-mail válido."; note.className = "form-note is-error"; return; }
        V.store.update((s) => { s.user.name = name; s.user.email = email.toLowerCase(); });
        note.textContent = "Dados atualizados localmente (demonstração).";
        note.className = "form-note is-ok";
        ui.toast("Dados atualizados.");
      });
      const tabLinks = ui.qsa("[data-account-tab]", root);
      tabLinks.forEach((link) => {
        if (link.dataset.accountTab === tab) link.classList.add("is-active");
      });
    }
  };

  function accountGate() {
    const favs = V.store.get().favorites.map((id) => V.store.productById(id)).filter(Boolean);
    return '<section class="section account-gate-section"><div class="container">' +
      '<div class="account-gate">' +
        '<div class="gate-mark">' + ui.icon("user") + "</div>" +
        '<span class="eyebrow">ÁREA DO CLIENTE</span>' +
        "<h1>Entre para acompanhar<br />cada <em>camada.</em></h1>" +
        "<p>Pedidos, orçamentos personalizados, favoritos e endereços — tudo em um painel só seu.</p>" +
        '<div class="gate-actions"><a class="btn btn-primary btn-lg" href="#/entrar">Entrar na conta</a><a class="btn btn-outline btn-lg" href="#/cadastro">Criar conta</a></div>' +
        '<p class="gate-note">' + ui.icon("info") + " Acesso demonstrativo: nenhum cadastro real é necessário.</p>" +
      "</div>" +
      (favs.length ? '<div class="gate-favs"><div class="section-head"><div class="section-head-main"><span class="eyebrow">SALVOS NESTE NAVEGADOR</span><h2>Seus favoritos</h2></div></div><div class="product-grid product-grid-4">' + favs.map((p) => ui.productCard(p)).join("") + "</div></div>" : "") +
    "</div></section>";
  }

  function accountSidebar(user, tab) {
    const items = [
      ["resumo", "grid", "Visão geral"],
      ["pedidos", "box", "Meus pedidos"],
      ["personalizados", "cube", "Personalizados"],
      ["favoritos", "heart", "Favoritos"],
      ["enderecos", "pin", "Endereços"],
      ["cupons", "tag", "Cupons"],
      ["avaliacoes", "star", "Avaliações"],
      ["dados", "user", "Meus dados"]
    ];
    return '<aside class="account-sidebar">' +
      '<div class="account-user"><span class="avatar avatar-lg">' + user.name.split(" ").map((n) => n[0]).slice(0, 2).join("") + '</span><div><strong>' + ui.esc(user.name) + "</strong><span>" + ui.esc(user.email) + '</span><em class="mono">DEMO</em></div></div>' +
      '<nav class="account-nav" aria-label="Área do cliente">' + items.map((item) =>
        '<a href="#/conta?tab=' + item[0] + '" data-account-tab="' + item[0] + '" class="' + (tab === item[0] ? "is-active" : "") + '">' + ui.icon(item[1]) + "<span>" + item[2] + "</span>" + (item[0] === "favoritos" && V.store.get().favorites.length ? '<em class="nav-count">' + V.store.get().favorites.length + "</em>" : "") + "</a>").join("") +
      "</nav>" +
      '<div class="account-side-foot"><button class="account-logout" type="button" data-logout>' + ui.icon("logout") + " Sair da conta</button><p>" + ui.icon("shield") + " Sessão local de demonstração</p></div>" +
    "</aside>";
  }

  function accountTab(tab, user) {
    if (tab === "pedidos") return tabOrders();
    if (tab === "personalizados") return tabQuotes();
    if (tab === "favoritos") return tabFavorites();
    if (tab === "enderecos") return tabAddresses();
    if (tab === "cupons") return tabCoupons();
    if (tab === "avaliacoes") return tabReviews();
    if (tab === "dados") return tabProfile(user);
    return tabOverview(user);
  }

  function tabOverview(user) {
    const orders = V.store.get().orders;
    const quotes = V.store.get().quotes;
    const favs = V.store.get().favorites.map((id) => V.store.productById(id)).filter(Boolean);
    const active = orders.filter((o) => o.stage < 6);
    const latest = orders[0];
    return (
      '<div class="account-head"><span class="eyebrow">VISÃO GERAL</span><h1>Olá, ' + ui.esc(user.name.split(" ")[0]) + ".</h1><p>Aqui está o estado das suas peças e projetos.</p></div>" +
      '<div class="account-stats">' +
        '<div class="stat-card"><span class="stat-icon">' + ui.icon("box") + '</span><span class="mono">PEDIDOS</span><strong>' + orders.length + '</strong><small>' + active.length + " em andamento</small></div>" +
        '<div class="stat-card"><span class="stat-icon">' + ui.icon("cube") + '</span><span class="mono">ORÇAMENTOS</span><strong>' + quotes.length + '</strong><small>' + quotes.filter((q) => q.status === "em_analise").length + " aguardando análise</small></div>" +
        '<div class="stat-card"><span class="stat-icon">' + ui.icon("heart") + '</span><span class="mono">FAVORITOS</span><strong>' + favs.length + '</strong><small>peças salvas</small></div>' +
        '<div class="stat-card"><span class="stat-icon">' + ui.icon("tag") + '</span><span class="mono">CUPONS</span><strong>' + V.store.get().coupons.filter((c) => c.active).length + '</strong><small>disponíveis</small></div>' +
      "</div>" +
      '<div class="overview-grid">' +
        '<div class="overview-card overview-order">' +
          '<div class="oc-head"><div><span class="mono">PEDIDO MAIS RECENTE</span><h2>' + (latest ? latest.id : "Nenhum pedido") + "</h2></div>" + (latest ? ui.statusBadge(latest.stage >= 6 ? "concluido" : "em_analise").replace("Em análise", "Em produção") : "") + "</div>" +
          (latest
            ? '<div class="overview-order-body"><div class="overview-art">' + V.art.product(latest.items[0].art, latest.items[0].palette) + "</div><div><strong>" + ui.esc(latest.items[0].name) + "</strong><span>" + ui.dateShort(latest.createdAt) + " · " + money(latest.total) + '</span><div class="mini-progress"><div class="mini-progress-bar" style="width:' + Math.max(8, Math.round(((latest.stage + 1) / 7) * 100)) + '%"></div></div><small>' + (V.data.timeline[latest.stage] || V.data.timeline[0]).label + " · " + (latest.stage + 1) + ' de 7 etapas</small></div></div><a class="btn btn-outline btn-block" href="#/conta?tab=pedidos">Acompanhar pedido</a>'
            : '<div class="empty-mini"><p>Você ainda não fez pedidos neste navegador.</p><a class="btn btn-primary btn-sm" href="#/loja">Explorar catálogo</a></div>') +
        "</div>" +
        '<div class="overview-card">' +
          '<div class="oc-head"><div><span class="mono">ATALHOS</span><h2>Continuar</h2></div></div>' +
          '<div class="shortcut-list">' +
            '<a href="#/personalizado">' + ui.icon("cube") + '<span><strong>Novo orçamento 3D</strong><small>Envie um arquivo e calcule</small></span>' + ui.icon("arrow") + "</a>" +
            '<a href="#/conta?tab=favoritos">' + ui.icon("heart") + '<span><strong>Favoritos</strong><small>' + favs.length + " peças salvas</small></span>" + ui.icon("arrow") + "</a>" +
            '<a href="#/suporte">' + ui.icon("help") + '<span><strong>Central de ajuda</strong><small>Prazos, materiais e trocas</small></span>' + ui.icon("arrow") + "</a>" +
          "</div>" +
        "</div>" +
      "</div>" +
      (favs.length ? '<div class="overview-favs"><div class="section-head"><div class="section-head-main"><span class="eyebrow">SALVOS PARA DEPOIS</span><h2>Favoritos</h2></div><a class="link-btn" href="#/conta?tab=favoritos">Ver todos →</a></div><div class="product-grid product-grid-3">' + favs.slice(0, 3).map((p) => ui.productCard(p)).join("") + "</div></div>" : "")
    );
  }

  function tabOrders() {
    const orders = V.store.get().orders;
    return (
      '<div class="account-head"><span class="eyebrow">HISTÓRICO</span><h1>Meus pedidos</h1><p>Acompanhe pagamento, produção e entrega em tempo real (simulado).</p></div>' +
      '<div class="demo-inline-block">' + ui.icon("info") + " Os pedidos abaixo são exemplos de demonstração. Novos pedidos de teste também aparecem aqui.</div>" +
      (orders.length ? '<div class="history-list">' + orders.map((order) => orderCard(order)).join("") + "</div>" : ui.emptyState("box", "Nenhum pedido ainda", "Quando você finalizar um checkout de teste, ele aparecerá aqui.", '<a class="btn btn-primary" href="#/loja">Explorar catálogo</a>'))
    );
  }

  function orderCard(order) {
    const first = order.items[0];
    const stageLabel = (V.data.timeline[order.stage] || V.data.timeline[0]).label;
    return '<article class="history-card' + (order.stage < 6 ? " is-active" : "") + '">' +
      '<button class="history-head" type="button" data-order-toggle aria-expanded="false">' +
        '<span class="history-art">' + V.art.product(first.art, first.palette) + "</span>" +
        '<span class="history-main"><span class="mono">' + order.id + (order.demo ? " · DEMO" : "") + "</span><strong>" + order.items.length + (order.items.length > 1 ? " itens" : " item") + " · " + money(order.total) + "</strong><small>" + ui.dateShort(order.createdAt) + " · " + stageLabel + "</small></span>" +
        '<span class="history-status">' + '<span class="status ' + (order.stage >= 6 ? "status-ok" : "status-warn") + '">' + ui.orderStatusLabel(order) + "</span>" + ui.icon("chevron") + "</span>" +
      "</button>" +
      '<div class="history-body">' +
        '<div class="history-items">' + order.items.map((item) =>
          '<div class="history-item"><span class="hi-art">' + V.art.product(item.art, item.palette) + '</span><span><strong>' + ui.esc(item.name) + "</strong><small>" + ui.esc(item.color) + " · " + ui.esc(item.material) + " · QTD " + item.qty + "</small></span><strong>" + money(item.price * item.qty) + "</strong></div>"
        ).join("") + "</div>" +
        '<div class="history-track">' + ui.timelineHTML(order, true) + "</div>" +
        '<div class="history-meta"><div><span class="mono">PAGAMENTO</span><strong>' + ui.esc(order.payment) + '</strong>' + ui.statusBadge(order.paymentStatus) + '</div><div><span class="mono">ENTREGA</span><strong>' + ui.esc(order.shippingMethod) + '</strong><span>' + ui.esc(order.address) + '</span></div><div><span class="mono">RASTREIO</span><strong>' + (order.tracking || "Disponível após o envio") + "</strong></div></div>" +
        '<p class="history-note">' + ui.icon("info") + " Pedido de demonstração — prazos, status e rastreio são ilustrativos." + "</p>" +
      "</div>" +
    "</article>";
  }

  function tabQuotes() {
    const quotes = V.store.get().quotes;
    return (
      '<div class="account-head"><span class="eyebrow">ESTÚDIO</span><h1>Orçamentos personalizados</h1><p>Acompanhe as solicitações enviadas ao nosso time de engenharia.</p></div>' +
      '<div class="account-head-actions"><a class="btn btn-primary" href="#/personalizado">' + ui.icon("plus") + " Novo orçamento</a></div>" +
      '<div class="demo-inline-block">' + ui.icon("info") + " Solicitações demonstrativas. Nenhum arquivo foi enviado a um servidor." + "</div>" +
      (quotes.length ? '<div class="quote-list">' + quotes.map((q) =>
        '<article class="quote-card">' +
          '<div class="quote-head"><div><span class="mono">' + q.id + (q.demo ? " · DEMO" : "") + '</span><h3>' + (q.fileName && q.fileName !== "sem-arquivo" ? ui.esc(q.fileName) : "Projeto sem arquivo") + '</h3><span class="quote-date">' + ui.dateTime(q.createdAt) + "</span></div>" + ui.statusBadge(q.status) + "</div>" +
          '<div class="quote-grid">' +
            '<div><span class="mono">MATERIAL</span><strong>' + ui.esc(q.material) + " · " + ui.esc(q.color) + '</strong></div>' +
            '<div><span class="mono">DIMENSÕES</span><strong>' + ui.esc(q.dims) + '</strong></div>' +
            '<div><span class="mono">QUANTIDADE</span><strong>' + q.qty + " peça" + (q.qty > 1 ? "s" : "") + '</strong></div>' +
            '<div><span class="mono">ESTIMATIVA</span><strong>' + money(q.estimate) + "</strong></div>" +
          "</div>" +
          (q.notes ? '<p class="quote-notes">' + ui.esc(q.notes) + "</p>" : "") +
          (q.reply ? '<div class="quote-reply"><span class="mono">RESPOSTA DO ESTÚDIO</span><p>' + ui.esc(q.reply) + "</p></div>" : '<div class="quote-wait">' + ui.icon("clock") + " Aguardando análise técnica — resposta em até 1 dia útil.</div>") +
        "</article>").join("") + "</div>" : ui.emptyState("cube", "Nenhum orçamento ainda", "Envie seu primeiro arquivo 3D e receba uma estimativa imediata.", '<a class="btn btn-primary" href="#/personalizado">Abrir o estúdio</a>'))
    );
  }

  function tabFavorites() {
    const favs = V.store.get().favorites.map((id) => V.store.productById(id)).filter(Boolean);
    return (
      '<div class="account-head"><span class="eyebrow">SALVOS</span><h1>Favoritos</h1><p>Peças que você separou para decidir depois.</p></div>' +
      (favs.length ? '<div class="product-grid product-grid-3">' + favs.map((p) => ui.productCard(p)).join("") + "</div>" : ui.emptyState("heart", "Nenhum favorito ainda", "Toque no coração de um produto para salvá-lo aqui.", '<a class="btn btn-primary" href="#/loja">Explorar catálogo</a>'))
    );
  }

  function tabAddresses() {
    const addresses = V.store.get().addresses;
    return (
      '<div class="account-head"><span class="eyebrow">ENTREGA</span><h1>Endereços</h1><p>Gerencie os endereços usados no checkout.</p></div>' +
      '<div class="account-head-actions"><button class="btn btn-primary" type="button" id="addAddressBtn">' + ui.icon("plus") + " Adicionar endereço</button></div>" +
      (addresses.length ? '<div class="address-grid">' + addresses.map((a) =>
        '<div class="address-card' + (a.isDefault ? " is-default" : "") + '"><div class="address-head">' + ui.icon("pin") + "<div><strong>" + ui.esc(a.label || "Endereço") + '</strong><span class="mono">' + (a.isDefault ? "PADRÃO" : "ALTERNATIVO") + '</span></div></div><p>' + ui.esc(a.address) + ", " + ui.esc(a.number) + (a.complement ? " · " + ui.esc(a.complement) : "") + "<br />" + ui.esc(a.district) + " — " + ui.esc(a.city) + "/" + ui.esc(a.state) + "<br />CEP " + ui.esc(a.cep) + '</p><div class="address-actions">' +
          (a.isDefault ? '<span class="address-default">' + ui.icon("check") + " Endereço padrão</span>" : '<button class="link-btn" type="button" data-address-default="' + a.id + '">Tornar padrão</button>') +
          '<button class="link-btn danger" type="button" data-address-remove="' + a.id + '">Remover</button></div></div>'
      ).join("") + "</div>" : ui.emptyState("pin", "Nenhum endereço salvo", "Adicione um endereço para agilizar seus próximos checkouts.", '<button class="btn btn-primary" type="button" id="emptyAddressBtn">Adicionar endereço</button>'))
    );
  }

  function tabCoupons() {
    const coupons = V.store.get().coupons.filter((c) => c.active);
    return (
      '<div class="account-head"><span class="eyebrow">BENEFÍCIOS</span><h1>Cupons</h1><p>Códigos de demonstração válidos neste navegador.</p></div>' +
      '<div class="demo-inline-block">' + ui.icon("info") + " Cupons ilustrativos. Nenhuma campanha comercial real está ativa." + "</div>" +
      '<div class="coupon-grid">' + coupons.map((c) =>
        '<div class="coupon-card"><div class="coupon-cut"><span class="mono">VÉRTICE</span><strong>' + ui.esc(c.code) + '</strong><span>' + ui.esc(c.label) + '</span></div><div class="coupon-side"><button class="btn btn-outline btn-sm" type="button" data-copy="' + ui.esc(c.code) + '">Copiar código</button><span>' + (c.min ? "Mínimo " + money(c.min) : "Sem mínimo") + "</span></div></div>"
      ).join("") + "</div>"
    );
  }

  function tabReviews() {
    const reviews = V.store.get().reviews;
    return (
      '<div class="account-head"><span class="eyebrow">SUA VOZ</span><h1>Avaliações</h1><p>Avaliações publicadas por você neste navegador.</p></div>' +
      (reviews.length ? '<div class="my-reviews">' + reviews.map((r) => {
        const p = V.store.productById(r.productId);
        return '<article class="review-card"><div class="review-head"><span class="avatar">' + ui.esc(r.name.split(" ").map((n) => n[0]).slice(0, 2).join("")) + '</span><div><strong>' + ui.esc(p ? p.name : "Produto") + '</strong><span class="review-date">' + ui.dateShort(r.createdAt) + "</span></div>" + ui.stars(r.rating, true) + "</div><p>" + ui.esc(r.text) + "</p></article>";
      }).join("") + "</div>" : ui.emptyState("star", "Nenhuma avaliação publicada", "Compre uma peça e compartilhe sua experiência — mesmo em demonstração.", '<a class="btn btn-primary" href="#/loja">Explorar catálogo</a>'))
    );
  }

  function tabProfile(user) {
    return (
      '<div class="account-head"><span class="eyebrow">CONTA</span><h1>Meus dados</h1><p>Informações armazenadas apenas neste navegador.</p></div>' +
      '<form class="account-form card" id="profileForm" novalidate>' +
        '<div class="form-grid form-grid-2">' +
          '<label class="field"><span>Nome completo</span><input class="input" name="name" value="' + ui.esc(user.name) + '" required /></label>' +
          '<label class="field"><span>E-mail</span><input class="input" type="email" name="email" value="' + ui.esc(user.email) + '" required /></label>' +
        "</div>" +
        '<div class="form-grid form-grid-2">' +
          '<label class="field"><span>Telefone</span><input class="input" type="tel" placeholder="(21) 90000-0000" /></label>' +
          '<label class="field"><span>CPF</span><input class="input" placeholder="000.000.000-00" /></label>' +
        "</div>" +
        '<div class="profile-prefs"><label class="switch-row"><span>Receber novidades por e-mail</span><input type="checkbox" checked /><i></i></label><label class="switch-row"><span>Avisos de produção</span><input type="checkbox" checked /><i></i></label></div>' +
        '<p class="form-note" id="profileNote" role="status"></p>' +
        '<div class="form-actions"><button class="btn btn-primary" type="submit">Salvar alterações</button><button class="btn btn-ghost" type="button" data-logout>Sair da conta</button></div>' +
      "</form>" +
      '<div class="account-danger"><span class="mono">DADOS DE DEMONSTRAÇÃO</span><p>Para apagar pedidos, favoritos, endereços e configurações deste navegador, use “Redefinir dados demo” no rodapé.</p></div>'
    );
  }

  function addressModal() {
    ui.modal({
      eyebrow: "ENDEREÇO",
      title: "Adicionar endereço",
      size: "md",
      body:
        '<form id="addressForm" class="address-form" novalidate>' +
          '<label class="field"><span>Identificação</span><input class="input" name="label" placeholder="Casa, escritório…" /></label>' +
          '<div class="form-grid form-grid-3"><label class="field"><span>CEP</span><input class="input" name="cep" required maxlength="9" placeholder="00000-000" /></label><label class="field span-2"><span>Endereço</span><input class="input" name="address" required placeholder="Rua, avenida…" /></label></div>' +
          '<div class="form-grid form-grid-3"><label class="field"><span>Número</span><input class="input" name="number" required /></label><label class="field"><span>Complemento</span><input class="input" name="complement" /></label><label class="field"><span>Bairro</span><input class="input" name="district" required /></label></div>' +
          '<div class="form-grid form-grid-2"><label class="field"><span>Cidade</span><input class="input" name="city" required /></label><label class="field"><span>UF</span><input class="input" name="state" maxlength="2" required placeholder="RJ" /></label></div>' +
          '<p class="form-note" id="addressNote" role="status"></p>' +
          '<div class="form-actions"><button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn btn-primary" type="submit">Salvar endereço</button></div>' +
        "</form>",
      onMount(el, close) {
        const form = el.querySelector("#addressForm");
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          const note = el.querySelector("#addressNote");
          const cep = String(fd.get("cep") || "").replace(/\D/g, "");
          if (cep.length !== 8) { note.textContent = "Informe um CEP com 8 dígitos."; note.className = "form-note is-error"; return; }
          if (!String(fd.get("address") || "").trim() || !String(fd.get("number") || "").trim() || !String(fd.get("district") || "").trim() || !String(fd.get("city") || "").trim() || String(fd.get("state") || "").trim().length !== 2) {
            note.textContent = "Preencha os campos obrigatórios.";
            note.className = "form-note is-error";
            return;
          }
          V.store.addAddress({
            label: String(fd.get("label") || "Endereço"),
            cep: String(fd.get("cep")), address: String(fd.get("address")), number: String(fd.get("number")),
            complement: String(fd.get("complement") || ""), district: String(fd.get("district")),
            city: String(fd.get("city")), state: String(fd.get("state")).toUpperCase()
          });
          close();
          ui.toast("Endereço adicionado.");
          V.app.render();
        });
      }
    });
  }

  /* --------------------------------- SUPORTE ------------------------------- */
  V.pages.support = {
    title: "Suporte — Vértice 3D",
    description: "Central de ajuda Vértice 3D: pedidos, pagamentos, frete, materiais, impressão personalizada e trocas.",
    render(params) {
      const user = V.store.get().user;
      const categories = Array.from(new Set(V.data.faqs.map((f) => f.cat)));
      const tickets = V.store.get().tickets;
      return (
        '<section class="support-hero">' +
          '<div class="container">' +
            '<nav class="breadcrumb" aria-label="Você está aqui"><a href="#/">Início</a><span>/</span><span>Suporte</span></nav>' +
            '<div class="support-hero-inner">' +
              '<span class="eyebrow">CENTRAL DE AJUDA</span>' +
              "<h1>Como podemos<br /><em>ajudar?</em></h1>" +
              '<p>Encontre respostas sobre pedidos, materiais, prazos e impressão personalizada.</p>' +
              '<div class="support-search"><span>' + ui.icon("search") + '</span><label class="sr-only" for="faqSearch">Pesquisar dúvidas</label><input id="faqSearch" type="search" placeholder="Pesquise sua dúvida, ex.: prazo, PIX, resina…" autocomplete="off" /><span class="search-count mono" id="faqCount"></span></div>' +
              '<div class="support-channels">' +
                '<div>' + ui.icon("mail") + "<strong>E-mail</strong><span>resposta em até 1 dia útil</span></div>" +
                '<div>' + ui.icon("message") + "<strong>WhatsApp</strong><span>integração em breve</span></div>" +
                '<div>' + ui.icon("clock") + "<strong>Seg–sex · 9h–18h</strong><span>horário de Brasília</span></div>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section section-tight">' +
          '<div class="container support-layout">' +
            '<div class="support-faq">' +
              '<div class="support-faq-head"><span class="eyebrow">PERGUNTAS FREQUENTES</span><h2>Respostas rápidas</h2><div class="faq-cats" id="faqCats"><button class="chip is-active" type="button" data-faq-cat="all">Todas</button>' + categories.map((c) => '<button class="chip" type="button" data-faq-cat="' + ui.esc(c) + '">' + ui.esc(c) + "</button>").join("") + "</div></div>" +
              '<div class="faq-list" id="faqList">' + V.data.faqs.map((f) => faqItem(f)).join("") + "</div>" +
              '<div class="faq-empty" id="faqEmpty" hidden>' + ui.icon("search") + "<p>Nenhuma resposta encontrada. Tente outro termo ou abra um chamado.</p></div>" +
            "</div>" +
            '<aside class="support-aside">' +
              '<div class="ticket-card" id="ticketCard">' +
                '<div class="ticket-head"><span class="eyebrow">ABRIR CHAMADO</span><h2>Fale com o estúdio</h2><p>Descreva sua dúvida e retornaremos por e-mail.</p></div>' +
                (user && V.store.get().tickets.filter((t) => t.status === "aberto").length > 2
                  ? '<div class="notice">' + ui.icon("info") + " Você já tem 3 chamados abertos nesta demonstração.</div>"
                  : "") +
                '<form id="ticketForm" novalidate>' +
                  '<div class="form-grid form-grid-2"><label class="field"><span>Nome</span><input class="input" name="name" value="' + (user ? ui.esc(user.name) : "") + '" required /></label><label class="field"><span>E-mail</span><input class="input" type="email" name="email" value="' + (user ? ui.esc(user.email) : "") + '" required /></label></div>' +
                  '<label class="field"><span>Categoria</span><select class="input" name="category">' + categories.map((c) => '<option>' + ui.esc(c) + "</option>").join("") + "</select></label>" +
                  '<label class="field"><span>Assunto</span><input class="input" name="subject" required minlength="4" placeholder="Resuma sua solicitação" /></label>' +
                  '<label class="field"><span>Mensagem</span><textarea class="input" name="message" rows="4" required minlength="15" placeholder="Inclua número do pedido, se houver…"></textarea></label>' +
                  '<p class="form-note" id="ticketNote" role="status"></p>' +
                  '<button class="btn btn-primary btn-block" type="submit">Enviar chamado</button>' +
                "</form>" +
              "</div>" +
              '<div class="support-help">' + ui.icon("info") + "<div><strong>Precisa falar sobre um pedido?</strong><p>Tenha o número do pedido em mãos para um atendimento mais rápido.</p></div></div>" +
            "</aside>" +
          "</div>" +
        "</section>" +

        '<section class="section section-tight" id="meus-chamados">' +
          '<div class="container">' +
            '<div class="support-tickets-head"><div><span class="eyebrow">ACOMPANHAMENTO</span><h2>Meus chamados</h2></div><span class="mono">' + tickets.length + " CHAMADOS</span></div>" +
            '<div class="demo-inline-block">' + ui.icon("info") + " Atendimentos demonstrativos. Nenhuma mensagem real foi enviada." + "</div>" +
            (tickets.length ? '<div class="ticket-list">' + tickets.map((t) => ticketCard(t)).join("") + "</div>" : ui.emptyState("ticket", "Nenhum chamado aberto", "Quando você abrir um chamado, ele aparecerá aqui com o histórico.", "")) +
          "</div>" +
        "</section>"
      );
    },
    mount(root, params) {
      const search = root.querySelector("#faqSearch");
      const list = root.querySelector("#faqList");
      const empty = root.querySelector("#faqEmpty");
      const count = root.querySelector("#faqCount");
      let activeCat = "all";

      ui.initAccordions(list);

      function filterFaqs() {
        const term = (search.value || "").toLowerCase().trim();
        let visible = 0;
        list.querySelectorAll(".faq-item").forEach((item) => {
          const text = item.dataset.search.toLowerCase();
          const cat = item.dataset.cat;
          const match = (!term || text.includes(term)) && (activeCat === "all" || cat === activeCat);
          item.hidden = !match;
          if (match) visible++;
        });
        empty.hidden = visible > 0;
        count.textContent = visible ? visible + " respostas" : "";
      }
      search.addEventListener("input", filterFaqs);
      root.querySelectorAll("[data-faq-cat]").forEach((btn) => btn.addEventListener("click", () => {
        root.querySelectorAll("[data-faq-cat]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeCat = btn.dataset.faqCat;
        filterFaqs();
      }));
      filterFaqs();

      const ticketForm = root.querySelector("#ticketForm");
      if (ticketForm) ticketForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(ticketForm);
        const note = root.querySelector("#ticketNote");
        const name = String(fd.get("name") || "").trim();
        const email = String(fd.get("email") || "").trim();
        const subject = String(fd.get("subject") || "").trim();
        const message = String(fd.get("message") || "").trim();
        let error = "";
        if (name.length < 2) error = "Informe seu nome.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = "Informe um e-mail válido.";
        else if (subject.length < 4) error = "Informe um assunto.";
        else if (message.length < 15) error = "Descreva sua mensagem com pelo menos 15 caracteres.";
        if (error) { note.textContent = error; note.className = "form-note is-error"; return; }
        const ticket = V.store.createTicket({
          name, email, subject, message,
          category: String(fd.get("category") || "Pedidos e pagamentos")
        });
        ui.toast("Chamado " + ticket.id + " aberto (demonstração).");
        ticketForm.reset();
        note.textContent = "Chamado registrado com o protocolo " + ticket.id + ". Resposta em até 1 dia útil (simulada).";
        note.className = "form-note is-ok";
        const ticketList = root.querySelector(".ticket-list");
        if (ticketList) ticketList.insertAdjacentHTML("afterbegin", ticketCard(ticket));
      });

      if (params.query && params.query.tab === "chamados") {
        const card = root.querySelector("#ticketCard");
        if (card) setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
      }
    }
  };

  function faqItem(f) {
    return '<div class="acc faq-item" data-cat="' + ui.esc(f.cat) + '" data-search="' + ui.esc((f.q + " " + f.a + " " + f.cat).toLowerCase()) + '">' +
      '<button class="acc-trigger" type="button" aria-expanded="false"><span>' + ui.esc(f.q) + "</span>" + ui.icon("plus") + "</button>" +
      '<div class="acc-panel" hidden><p>' + ui.esc(f.a) + "</p></div></div>";
  }

  function ticketCard(t) {
    return '<article class="ticket-list-item">' +
      '<div class="ticket-item-head"><div><span class="mono">' + t.id + (t.demo ? " · DEMO" : "") + " · " + ui.esc(t.category) + '</span><h3>' + ui.esc(t.subject) + '</h3><span class="ticket-date">' + ui.dateTime(t.createdAt) + " · " + ui.esc(t.name) + "</span></div>" + ui.statusBadge(t.status) + "</div>" +
      '<p>' + ui.esc(t.message) + "</p>" +
      (t.reply ? '<div class="ticket-reply"><span class="mono">RESPOSTA DO SUPORTE</span><p>' + ui.esc(t.reply) + "</p></div>" : '<div class="ticket-wait">' + ui.icon("clock") + " Aguardando atendimento — prazo estimado de 1 dia útil.</div>") +
    "</article>";
  }
})();
