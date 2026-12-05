/* Vértice 3D — painel administrativo (demonstração) */
(function () {
  "use strict";
  window.V = window.V || {};
  V.pages = V.pages || {};

  const ui = V.ui;
  const money = V.store.money;

  V.pages.admin = {
    title: "Painel administrativo — Vértice 3D",
    render(params) {
      if (!V.store.get().adminAuthed) return adminGate();
      const tab = (params.query && params.query.tab) || "visao";
      return adminShell(tab);
    },
    mount(root, params) {
      const gateBtn = root.querySelector("#adminEnter");
      if (gateBtn) gateBtn.addEventListener("click", () => {
        V.store.toggleAdmin(true);
        ui.toast("Sessão administrativa de demonstração iniciada.");
        V.app.render();
      });
      const exit = root.querySelector("#adminExit");
      if (exit) exit.addEventListener("click", () => {
        V.store.toggleAdmin(false);
        ui.toast("Sessão administrativa encerrada.");
        location.hash = "#/";
      });
      if (!V.store.get().adminAuthed) return;
      const tab = (params.query && params.query.tab) || "visao";
      bindAdmin(root, tab);
    }
  };

  function adminGate() {
    return '<section class="admin-gate"><div class="container admin-gate-grid">' +
      '<div class="admin-gate-copy"><span class="eyebrow">PAINEL ADMINISTRATIVO</span><h1>Controle a operação<br />da <em>fábrica.</em></h1><p>Produtos, pedidos, produção, orçamentos e indicadores em um único ambiente separado da área do cliente.</p><ul class="check-list"><li>' + ui.icon("check") + " Gestão de catálogo e estoque</li><li>" + ui.icon("check") + " Atualização de status de produção</li><li>" + ui.icon("check") + " Respostas a orçamentos e chamados</li></ul><div class=\"admin-gate-note\">" + ui.icon("lock") + " Ambiente de demonstração. Nenhuma autenticação real é exigida.</div></div>" +
      '<div class="admin-login-card"><span class="mono">ACESSO RESTRITO</span><h2>Entrar no painel</h2><p>Este protótipo usa uma sessão local para simular o acesso administrativo.</p><label class="field"><span>E-mail administrativo</span><input class="input" value="admin@vertice3d.com" disabled /></label><label class="field"><span>Senha</span><input class="input" type="password" value="demo1234" disabled /></label><button class="btn btn-primary btn-block btn-lg" type="button" id="adminEnter">Entrar no modo demonstração ' + ui.icon("arrow") + "</button><p class=\"form-note\">" + ui.icon("info") + " Não há validação de credenciais neste protótipo.</p></div>" +
    "</div></section>";
  }

  function adminShell(tab) {
    const items = [
      ["visao", "chart", "Visão geral"],
      ["pedidos", "box", "Pedidos"],
      ["produtos", "cube", "Produtos"],
      ["personalizados", "layers", "Personalizados"],
      ["cupons", "tag", "Cupons"],
      ["chamados", "ticket", "Chamados"],
      ["clientes", "user", "Clientes"]
    ];
    return '<div class="admin-shell">' +
      '<div class="admin-topbar"><div class="container admin-topbar-inner">' +
        '<div class="admin-brand"><a href="#/" class="brand"><span class="brand-mark"><svg viewBox="0 0 40 40"><path d="M6 9h9.4L20 28.2 24.6 9H34L25.8 34H14.2L6 9Z" fill="currentColor"/><path d="M20 9h14l-4.2 12H23L20 9Z" fill="currentColor" opacity=".28"/></svg></span><span class="brand-type">VÉRTICE<span>3D</span></span></a><span class="admin-divider"></span><span class="admin-label">PAINEL ADMINISTRATIVO</span></div>' +
        '<div class="admin-top-actions"><span class="status status-warn"><i class="pulse-dot"></i> DEMONSTRAÇÃO</span><a href="#/loja">Ver loja ' + ui.icon("arrowUp") + '</a><button class="btn btn-ghost btn-sm" type="button" id="adminExit">Sair do painel</button></div>' +
      "</div></div>" +
      '<div class="container admin-layout">' +
        '<aside class="admin-sidebar"><div class="admin-profile"><span class="avatar">AD</span><div><strong>Admin Demo</strong><span>admin@vertice3d.com</span></div></div><nav aria-label="Painel administrativo">' + items.map((item) =>
          '<a href="#/admin?tab=' + item[0] + '" class="' + (tab === item[0] ? "is-active" : "") + '">' + ui.icon(item[1]) + "<span>" + item[2] + "</span>" + (item[0] === "chamados" ? '<em class="nav-count">' + V.store.get().tickets.filter((t) => t.status === "aberto").length + "</em>" : "") + (item[0] === "personalizados" ? '<em class="nav-count">' + V.store.get().quotes.filter((q) => q.status === "em_analise").length + "</em>" : "") + "</a>").join("") +
        "</nav><div class=\"admin-side-foot\"><span class=\"mono\">DADOS DEMONSTRATIVOS</span><p>Os indicadores não representam vendas reais.</p></div></aside>" +
        '<div class="admin-content">' + adminContent(tab) + "</div>" +
      "</div>" +
    "</div>";
  }

  function adminContent(tab) {
    if (tab === "pedidos") return adminOrders();
    if (tab === "produtos") return adminProducts();
    if (tab === "personalizados") return adminQuotes();
    if (tab === "cupons") return adminCoupons();
    if (tab === "chamados") return adminTickets();
    if (tab === "clientes") return adminCustomers();
    return adminOverview();
  }

  function adminHead(eyebrow, title, sub, action) {
    return '<div class="admin-head"><div><span class="eyebrow">' + eyebrow + "</span><h1>" + title + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + (action || "") + "</div>";
  }

  function adminOverview() {
    const orders = V.store.get().orders;
    const quotes = V.store.get().quotes;
    const products = V.store.get().products;
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);
    const ticket = orders.length ? revenue / orders.length : 0;
    const openQuotes = quotes.filter((q) => q.status === "em_analise").length;
    const lowStock = products.filter((p) => p.stock < 6).slice(0, 5);
    const series = [3.2, 4.4, 3.9, 5.8, 4.7, 7.1, 6.4];
    const top = products.slice().sort((a, b) => b.popularity - a.popularity).slice(0, 5);

    return adminHead("VISÃO GERAL", "Operação em tempo real", "Uma leitura rápida da produção e do catálogo.", '<div class="admin-head-actions"><span class="status status-warn">DADOS ILUSTRATIVOS</span><a class="btn btn-primary btn-sm" href="#/admin?tab=produtos">Gerenciar produtos</a></div>') +
      '<div class="admin-kpis">' +
        kpi("Faturamento (demo)", money(revenue), "Soma dos pedidos de demonstração", "chart", "up") +
        kpi("Pedidos", String(orders.length), orders.filter((o) => o.stage < 6).length + " em andamento", "box", "") +
        kpi("Ticket médio", money(ticket), "Média dos pedidos demo", "tag", "") +
        kpi("Orçamentos abertos", String(openQuotes), quotes.length + " solicitações no total", "layers", openQuotes ? "warn" : "") +
      "</div>" +
      '<div class="admin-charts">' +
        '<div class="chart-card"><div class="chart-head"><div><span class="mono">RECEITA · ÚLTIMOS 7 DIAS</span><h3>Movimento ilustrativo</h3></div><span class="chart-total">' + money(series.reduce((a, b) => a + b, 0) * 1000) + "</span></div>" + lineChart(series) + '<p class="chart-note">Série fictícia para demonstrar o componente de gráfico. Não representa vendas reais.</p></div>' +
        '<div class="chart-card"><div class="chart-head"><div><span class="mono">CATÁLOGO</span><h3>Mais procurados</h3></div><span class="mono">ÍNDICE</span></div><div class="bar-chart">' + top.map((p) => '<div class="bar-row"><span>' + ui.esc(p.name) + '</span><div class="bar-track"><i style="width:' + p.popularity + '%"></i></div><em class="mono">' + p.popularity + "</em></div>").join("") + '</div><p class="chart-note">Índice de popularidade do catálogo de demonstração.</p></div>' +
      "</div>" +
      '<div class="admin-panels">' +
        '<div class="admin-panel"><div class="panel-head"><div><span class="mono">PEDIDOS RECENTES</span><h3>Últimas movimentações</h3></div><a class="link-btn" href="#/admin?tab=pedidos">Ver todos →</a></div>' +
          '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Pedido</th><th>Cliente</th><th>Status</th><th>Total</th></tr></thead><tbody>' +
          orders.slice(0, 5).map((o) => '<tr><td><span class="mono">' + o.id + '</span></td><td>' + ui.esc(o.customer.name) + '</td><td>' + '<span class="status ' + (o.stage >= 6 ? "status-ok" : "status-warn") + '">' + ui.orderStatusLabel(o) + '</span>' + '</td><td>' + money(o.total) + "</td></tr>").join("") +
          "</tbody></table></div></div>" +
        '<div class="admin-panel"><div class="panel-head"><div><span class="mono">ATENÇÃO</span><h3>Estoque baixo</h3></div><a class="link-btn" href="#/admin?tab=produtos">Gerenciar →</a></div><div class="lowstock-list">' +
          (lowStock.length ? lowStock.map((p) => '<div class="lowstock-item"><span class="ls-art">' + V.art.product(p.kind, p.palette) + "</span><div><strong>" + ui.esc(p.name) + "</strong><span>" + p.stock + " unidades</span></div>" + ui.badge(p.stock === 0 ? "Esgotado" : "Baixo", "warn") + "</div>").join("") : '<p class="muted">Nenhum produto com estoque crítico.</p>') +
        "</div></div>" +
      "</div>" +
      '<div class="admin-panel"><div class="panel-head"><div><span class="mono">PRODUÇÃO</span><h3>Status da fila</h3></div></div><div class="production-strip">' +
        V.data.timeline.map((step, i) => '<div class="prod-step"><span class="mono">' + String(i + 1).padStart(2, "0") + "</span><strong>" + step.label + "</strong><span>" + orders.filter((o) => o.stage === i).length + " pedidos</span></div>").join("") +
      "</div></div>";
  }

  function kpi(label, value, note, iconName, trend) {
    return '<div class="admin-kpi reveal"><div class="kpi-head"><span class="mono">' + label + '</span><span class="kpi-icon">' + ui.icon(iconName) + "</span></div><strong>" + value + "</strong><span class=\"kpi-note\">" + note + "</span>" + (trend ? '<span class="kpi-trend kpi-' + trend + '">' + (trend === "up" ? "▲ ilustrativo" : "atenção") + "</span>" : "") + "</div>";
  }

  function lineChart(series) {
    const w = 600;
    const h = 210;
    const pad = 26;
    const max = Math.max.apply(null, series) * 1.2;
    const step = (w - pad * 2) / (series.length - 1);
    const points = series.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)]);
    const line = points.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const area = line + " L" + (w - pad) + " " + (h - pad) + " L" + pad + " " + (h - pad) + " Z";
    const labels = ["S", "T", "Q", "Q", "S", "S", "D"];
    return '<svg class="line-chart" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Gráfico ilustrativo de receita nos últimos sete dias"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3f34a" stop-opacity=".28"/><stop offset="1" stop-color="#d3f34a" stop-opacity="0"/></linearGradient></defs>' +
      '<g stroke="rgba(255,255,255,.08)" stroke-width="1">' + [0, 1, 2, 3].map((i) => '<line x1="' + pad + '" y1="' + (pad + i * ((h - pad * 2) / 3)) + '" x2="' + (w - pad) + '" y2="' + (pad + i * ((h - pad * 2) / 3)) + '"/>').join("") + "</g>" +
      '<path d="' + area + '" fill="url(#chartFill)"/>' +
      '<path d="' + line + '" fill="none" stroke="#d3f34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      points.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#0d0f10" stroke="#d3f34a" stroke-width="2"/>' + '<text x="' + p[0] + '" y="' + (h - 6) + '" fill="rgba(255,255,255,.4)" font-size="11" font-family="monospace" text-anchor="middle">' + labels[i] + "</text>").join("") +
    "</svg>";
  }

  function adminOrders() {
    const orders = V.store.get().orders;
    return adminHead("PEDIDOS", "Gestão de pedidos", "Atualize a etapa de produção e acompanhe pagamentos de teste.", '<span class="status status-warn">' + orders.length + " PEDIDOS DEMO</span>") +
      '<div class="admin-table-wrap"><table class="admin-table admin-table-full"><thead><tr><th>Pedido</th><th>Cliente</th><th>Data</th><th>Total</th><th>Pagamento</th><th>Etapa de produção</th><th></th></tr></thead><tbody>' +
      orders.map((o) =>
        '<tr><td><span class="mono">' + o.id + '</span><small class="table-sub">' + (o.demo ? "Demonstração" : "Teste local") + "</small></td>" +
        "<td>" + ui.esc(o.customer.name) + '<small class="table-sub">' + ui.esc(o.customer.email) + "</small></td>" +
        "<td>" + ui.dateShort(o.createdAt) + "</td><td><strong>" + money(o.total) + "</strong></td>" +
        "<td>" + ui.esc(o.payment) + "<br />" + ui.statusBadge(o.paymentStatus) + "</td>" +
        '<td><select class="input input-sm admin-stage" data-order-stage="' + o.id + '" aria-label="Etapa do pedido ' + o.id + '">' + V.data.timeline.map((t, i) => '<option value="' + i + '"' + (o.stage === i ? " selected" : "") + ">" + t.label + "</option>").join("") + "</select></td>" +
        '<td><a class="icon-btn icon-btn-sm" href="#/conta?tab=pedidos" aria-label="Ver pedido">' + ui.icon("eye") + "</a></td></tr>"
      ).join("") +
      "</tbody></table></div>" +
      '<p class="admin-note">' + ui.icon("info") + " Alterações de etapa são salvas apenas neste navegador e não enviam notificações.</p>";
  }

  function adminProducts() {
    const products = V.store.get().products;
    return adminHead("CATÁLOGO", "Produtos", "Cadastre, edite e acompanhe o estoque do catálogo.", '<button class="btn btn-primary" type="button" id="addProductBtn">' + ui.icon("plus") + " Novo produto</button>") +
      '<div class="admin-table-wrap"><table class="admin-table admin-table-full"><thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Estoque</th><th>Destaque</th><th>Ações</th></tr></thead><tbody>' +
      products.map((p) =>
        '<tr><td><div class="table-product"><span class="tp-art">' + V.art.product(p.kind, p.palette) + '</span><div><strong>' + ui.esc(p.name) + '</strong><small class="table-sub">' + ui.esc(p.material) + "</small></div></div></td>" +
        "<td>" + ui.esc((V.data.categoryById(p.category) || {}).name || p.category) + "</td><td>" + money(p.price) + "</td>" +
        '<td><span class="' + (p.stock < 6 ? "stock-low" : "") + '">' + p.stock + " un.</span></td>" +
        '<td>' + (p.featured ? ui.badge("Sim", "ok") : '<span class="muted">—</span>') + "</td>" +
        '<td><div class="table-actions"><button class="icon-btn icon-btn-sm" type="button" data-edit-product="' + p.id + '" aria-label="Editar ' + ui.esc(p.name) + '">' + ui.icon("edit") + '</button><button class="icon-btn icon-btn-sm danger" type="button" data-delete-product="' + p.id + '" aria-label="Excluir ' + ui.esc(p.name) + '">' + ui.icon("trash") + "</button></div></td></tr>"
      ).join("") +
      "</tbody></table></div>" +
      '<p class="admin-note">' + ui.icon("info") + " Produtos criados aqui ficam salvos neste navegador e aparecem imediatamente no catálogo." + "</p>";
  }

  function adminQuotes() {
    const quotes = V.store.get().quotes;
    return adminHead("ESTÚDIO", "Solicitações personalizadas", "Analise arquivos, responda orçamentos e atualize o status.", '<span class="status status-warn">' + quotes.filter((q) => q.status === "em_analise").length + " EM ANÁLISE</span>") +
      (quotes.length ? '<div class="admin-quote-list">' + quotes.map((q) =>
        '<div class="admin-quote"><div class="aq-head"><div><span class="mono">' + q.id + (q.demo ? " · DEMO" : "") + '</span><h3>' + ui.esc(q.fileName && q.fileName !== "sem-arquivo" ? q.fileName : "Projeto sem arquivo") + '</h3><span>' + ui.esc(q.name) + " · " + ui.esc(q.email) + " · " + ui.dateTime(q.createdAt) + "</span></div>" + ui.statusBadge(q.status) + "</div>" +
          '<div class="aq-grid"><div><span class="mono">MATERIAL</span><strong>' + ui.esc(q.material) + "</strong></div><div><span class=\"mono\">COR</span><strong>" + ui.esc(q.color) + "</strong></div><div><span class=\"mono\">DIMENSÕES</span><strong>" + ui.esc(q.dims) + "</strong></div><div><span class=\"mono\">QTD</span><strong>" + q.qty + "</strong></div><div><span class=\"mono\">ESTIMATIVA</span><strong>" + money(q.estimate) + "</strong></div></div>" +
          (q.notes ? '<p class="aq-notes">' + ui.esc(q.notes) + "</p>" : "") +
          (q.reply ? '<div class="aq-reply"><span class="mono">RESPOSTA ENVIADA</span><p>' + ui.esc(q.reply) + "</p></div>" : "") +
          '<div class="aq-actions"><button class="btn btn-outline btn-sm" type="button" data-quote-reply="' + q.id + '">' + (q.reply ? "Revisar resposta" : "Responder orçamento") + "</button>" + (q.status !== "concluido" ? '<button class="btn btn-ghost btn-sm" type="button" data-quote-done="' + q.id + '">Marcar como concluído</button>' : "") + "</div>" +
        "</div>").join("") + "</div>" : ui.emptyState("layers", "Nenhuma solicitação", "Quando um cliente enviar um arquivo, ele aparecerá aqui."));
  }

  function adminCoupons() {
    const coupons = V.store.get().coupons;
    return adminHead("PROMOÇÕES", "Cupons", "Crie e controle códigos de desconto demonstrativos.", '<button class="btn btn-primary" type="button" id="addCouponBtn">' + ui.icon("plus") + " Novo cupom</button>") +
      '<div class="admin-table-wrap"><table class="admin-table admin-table-full"><thead><tr><th>Código</th><th>Benefício</th><th>Mínimo</th><th>Status</th><th></th></tr></thead><tbody>' +
      coupons.map((c) =>
        '<tr><td><span class="mono">' + ui.esc(c.code) + "</span></td><td>" + ui.esc(c.label) + "</td><td>" + (c.min ? money(c.min) : "—") + "</td><td>" +
        '<label class="switch-row switch-inline"><span class="sr-only">Ativar cupom</span><input type="checkbox" data-coupon-toggle="' + ui.esc(c.code) + '"' + (c.active ? " checked" : "") + " /><i></i></label></td>" +
        '<td><button class="icon-btn icon-btn-sm danger" type="button" data-coupon-delete="' + ui.esc(c.code) + '" aria-label="Excluir cupom">' + ui.icon("trash") + "</button></td></tr>"
      ).join("") +
      "</tbody></table></div>";
  }

  function adminTickets() {
    const tickets = V.store.get().tickets;
    return adminHead("ATENDIMENTO", "Chamados de suporte", "Responda e atualize o status dos atendimentos.", '<span class="status status-warn">' + tickets.filter((t) => t.status === "aberto").length + " ABERTOS</span>") +
      (tickets.length ? '<div class="admin-ticket-list">' + tickets.map((t) =>
        '<div class="admin-ticket"><div class="at-head"><div><span class="mono">' + t.id + (t.demo ? " · DEMO" : "") + " · " + ui.esc(t.category) + '</span><h3>' + ui.esc(t.subject) + '</h3><span>' + ui.esc(t.name) + " · " + ui.esc(t.email) + " · " + ui.dateTime(t.createdAt) + "</span></div>" + ui.statusBadge(t.status) + "</div>" +
          "<p>" + ui.esc(t.message) + "</p>" +
          (t.reply ? '<div class="aq-reply"><span class="mono">RESPOSTA</span><p>' + ui.esc(t.reply) + "</p></div>" : "") +
          '<div class="aq-actions"><button class="btn btn-outline btn-sm" type="button" data-ticket-reply="' + t.id + '">' + (t.reply ? "Revisar resposta" : "Responder chamado") + "</button>" + (t.status !== "resolvido" ? '<button class="btn btn-ghost btn-sm" type="button" data-ticket-done="' + t.id + '">Marcar como resolvido</button>' : "") + "</div>" +
        "</div>").join("") + "</div>" : ui.emptyState("ticket", "Nenhum chamado", "A fila de atendimento está vazia."));
  }

  function adminCustomers() {
    const orders = V.store.get().orders;
    const user = V.store.get().user;
    const map = {};
    orders.forEach((o) => {
      const key = o.customer.email;
      if (!map[key]) map[key] = { name: o.customer.name, email: key, orders: 0, total: 0, last: o.createdAt };
      map[key].orders++;
      map[key].total += o.total;
      if (new Date(o.createdAt) > new Date(map[key].last)) map[key].last = o.createdAt;
    });
    if (user && !map[user.email]) map[user.email] = { name: user.name, email: user.email, orders: 0, total: 0, last: null };
    const customers = Object.keys(map).map((k) => map[k]).sort((a, b) => b.total - a.total);
    return adminHead("CRM", "Clientes", "Visão consolidada de clientes de demonstração.", '<span class="status status-warn">' + customers.length + " CLIENTES DEMO</span>") +
      '<div class="admin-table-wrap"><table class="admin-table admin-table-full"><thead><tr><th>Cliente</th><th>E-mail</th><th>Pedidos</th><th>Total gasto</th><th>Último pedido</th><th>Perfil</th></tr></thead><tbody>' +
      customers.map((c) =>
        '<tr><td><div class="table-customer"><span class="avatar">' + ui.esc(c.name.split(" ").map((n) => n[0]).slice(0, 2).join("")) + "</span><strong>" + ui.esc(c.name) + "</strong></div></td>" +
        "<td>" + ui.esc(c.email) + "</td><td>" + c.orders + "</td><td>" + money(c.total) + "</td><td>" + (c.last ? ui.dateShort(c.last) : "—") + "</td><td>" + ui.badge("Demonstração", "warn") + "</td></tr>"
      ).join("") +
      "</tbody></table></div>" +
      '<p class="admin-note">' + ui.icon("info") + " Nenhum dado real de cliente é utilizado. A lista deriva apenas dos pedidos de demonstração." + "</p>";
  }

  /* ------------------------------- ações admin ----------------------------- */
  function bindAdmin(root, tab) {
    root.querySelectorAll("[data-order-stage]").forEach((select) => {
      select.addEventListener("change", () => {
        V.store.setOrderStage(select.dataset.orderStage, select.value);
        ui.toast("Etapa do pedido atualizada.");
      });
    });

    root.querySelectorAll("[data-quote-done]").forEach((btn) => btn.addEventListener("click", () => {
      V.store.updateQuote(btn.dataset.quoteDone, { status: "concluido" });
      ui.toast("Orçamento marcado como concluído.");
      V.app.render();
    }));
    root.querySelectorAll("[data-quote-reply]").forEach((btn) => btn.addEventListener("click", () => {
      const quote = V.store.get().quotes.find((q) => q.id === btn.dataset.quoteReply);
      ui.modal({
        eyebrow: "ORÇAMENTO " + quote.id,
        title: "Responder ao cliente",
        body: '<p class="modal-text">Cliente: ' + ui.esc(quote.name) + " · " + ui.esc(quote.email) + "</p><label class=\"field\"><span>Mensagem / valor final</span><textarea class=\"input\" id=\"quoteReplyText\" rows=\"5\" placeholder=\"Descreva o orçamento final, prazo e condições…\">" + ui.esc(quote.reply || "") + "</textarea></label><p class=\"form-note\" id=\"quoteReplyNote\"></p>",
        actions: '<button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn btn-primary" type="button" id="sendQuoteReply">Enviar resposta</button>',
        onMount(el, close) {
          el.querySelector("#sendQuoteReply").addEventListener("click", () => {
            const text = el.querySelector("#quoteReplyText").value.trim();
            if (text.length < 5) {
              const note = el.querySelector("#quoteReplyNote");
              note.textContent = "Escreva uma resposta com pelo menos 5 caracteres.";
              note.className = "form-note is-error";
              return;
            }
            V.store.respondQuote(quote.id, text);
            close();
            ui.toast("Resposta registrada (demonstração).");
            V.app.render();
          });
        }
      });
    }));

    root.querySelectorAll("[data-ticket-done]").forEach((btn) => btn.addEventListener("click", () => {
      V.store.updateTicket(btn.dataset.ticketDone, { status: "resolvido" });
      ui.toast("Chamado marcado como resolvido.");
      V.app.render();
    }));
    root.querySelectorAll("[data-ticket-reply]").forEach((btn) => btn.addEventListener("click", () => {
      const ticket = V.store.get().tickets.find((t) => t.id === btn.dataset.ticketReply);
      ui.modal({
        eyebrow: "CHAMADO " + ticket.id,
        title: "Responder atendimento",
        body: '<p class="modal-text">' + ui.esc(ticket.subject) + "</p><label class=\"field\"><span>Resposta</span><textarea class=\"input\" id=\"ticketReplyText\" rows=\"5\" placeholder=\"Responda ao cliente…\">" + ui.esc(ticket.reply || "") + "</textarea></label>",
        actions: '<button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn btn-primary" type="button" id="sendTicketReply">Enviar resposta</button>',
        onMount(el, close) {
          el.querySelector("#sendTicketReply").addEventListener("click", () => {
            const text = el.querySelector("#ticketReplyText").value.trim();
            if (text.length < 5) return;
            V.store.updateTicket(ticket.id, { reply: text, status: "respondido" });
            close();
            ui.toast("Resposta registrada (demonstração).");
            V.app.render();
          });
        }
      });
    }));

    const addProduct = root.querySelector("#addProductBtn");
    if (addProduct) addProduct.addEventListener("click", () => productModal(null));
    root.querySelectorAll("[data-edit-product]").forEach((btn) => btn.addEventListener("click", () => {
      const product = V.store.get().products.find((p) => p.id === btn.dataset.editProduct);
      productModal(product);
    }));
    root.querySelectorAll("[data-delete-product]").forEach((btn) => btn.addEventListener("click", () => {
      const product = V.store.get().products.find((p) => p.id === btn.dataset.deleteProduct);
      ui.confirmAction({ title: "Excluir produto", message: "“" + product.name + "” será removido do catálogo. Esta ação é local e pode ser desfeita redefinindo os dados demo.", confirmLabel: "Excluir", danger: true }, () => {
        V.store.deleteProduct(product.id);
        ui.toast("Produto excluído.");
        V.app.render();
      });
    }));

    const addCoupon = root.querySelector("#addCouponBtn");
    if (addCoupon) addCoupon.addEventListener("click", () => couponModal());
    root.querySelectorAll("[data-coupon-toggle]").forEach((input) => input.addEventListener("change", () => {
      V.store.updateCoupon(input.dataset.couponToggle, { active: input.checked });
      ui.toast("Cupom " + (input.checked ? "ativado" : "desativado") + ".");
    }));
    root.querySelectorAll("[data-coupon-delete]").forEach((btn) => btn.addEventListener("click", () => {
      ui.confirmAction({ title: "Excluir cupom", message: "O cupom " + btn.dataset.couponDelete + " será removido.", confirmLabel: "Excluir", danger: true }, () => {
        V.store.removeCouponAdmin(btn.dataset.couponDelete);
        ui.toast("Cupom removido.");
        V.app.render();
      });
    }));
  }

  function productModal(product) {
    const isEdit = !!product;
    const cats = V.data.categories.map((c) => '<option value="' + c.id + '"' + (product && product.category === c.id ? " selected" : "") + ">" + c.name + "</option>").join("");
    const kinds = ["vase", "vase2", "lamp", "organizer", "stand", "sculpt", "clock", "planter", "headset", "drone", "hook", "chess"].map((k) => '<option value="' + k + '"' + (product && product.kind === k ? " selected" : "") + ">" + k + "</option>").join("");
    const colors = V.data.colors.map((c) => '<option value="' + c.id + '"' + (product && product.palette === 0 ? "" : "") + ">" + c.name + "</option>").join("");
    ui.modal({
      eyebrow: isEdit ? "EDITAR PRODUTO" : "NOVO PRODUTO",
      title: isEdit ? product.name : "Cadastrar produto",
      size: "lg",
      body:
        '<form id="productForm" class="product-form" novalidate>' +
          '<div class="form-grid form-grid-2"><label class="field"><span>Nome do produto</span><input class="input" name="name" required value="' + (product ? ui.esc(product.name) : "") + '" /></label><label class="field"><span>Categoria</span><select class="input" name="category">' + cats + "</select></label></div>" +
          '<div class="form-grid form-grid-3"><label class="field"><span>Preço (R$)</span><input class="input" name="price" type="number" min="0" step="1" required value="' + (product ? product.price : "") + '" /></label><label class="field"><span>Estoque</span><input class="input" name="stock" type="number" min="0" value="' + (product ? product.stock : 10) + '" /></label><label class="field"><span>Material</span><select class="input" name="material">' + V.data.materials.map((m) => '<option' + (product && product.material === m.name ? " selected" : "") + ">" + m.name + "</option>").join("") + "</select></label></div>" +
          '<div class="form-grid form-grid-3"><label class="field"><span>Geometria do preview</span><select class="input" name="kind">' + kinds + "</select></label><label class=\"field\"><span>Paleta</span><select class=\"input\" name=\"palette\">" + [0, 1, 2, 3, 4, 5].map((i) => '<option value="' + i + '"' + (product && product.palette === i ? " selected" : "") + ">Paleta " + (i + 1) + "</option>").join("") + "</select></label><label class=\"field\"><span>Produção</span><input class=\"input\" name=\"production\" value=\"" + (product ? ui.esc(product.production) : "4 a 6 dias úteis") + '" /></label></div>' +
          '<label class="field"><span>Descrição</span><textarea class="input" name="description" rows="3">' + (product ? ui.esc(product.description) : "") + "</textarea></label>" +
          '<label class="check"><input type="checkbox" name="featured"' + (product && product.featured ? " checked" : "") + " /><span>Exibir em destaque na página inicial</span></label>" +
          '<p class="form-note" id="productNote"></p>' +
          '<div class="form-actions"><button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn btn-primary" type="submit">' + (isEdit ? "Salvar alterações" : "Cadastrar produto") + "</button></div>" +
        "</form>",
      onMount(el, close) {
        el.querySelector("#productForm").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const name = String(fd.get("name") || "").trim();
          const price = Number(fd.get("price"));
          const note = el.querySelector("#productNote");
          if (name.length < 2) { note.textContent = "Informe o nome do produto."; note.className = "form-note is-error"; return; }
          if (!(price > 0)) { note.textContent = "Informe um preço maior que zero."; note.className = "form-note is-error"; return; }
          const payload = {
            name, price,
            category: String(fd.get("category")),
            stock: Number(fd.get("stock")) || 0,
            material: String(fd.get("material")),
            kind: String(fd.get("kind")),
            palette: Number(fd.get("palette")),
            production: String(fd.get("production") || "4 a 6 dias úteis"),
            description: String(fd.get("description") || ""),
            featured: !!fd.get("featured")
          };
          if (isEdit) {
            V.store.updateProduct(product.id, payload);
            ui.toast("Produto atualizado.");
          } else {
            V.store.addProduct(payload);
            ui.toast("Produto cadastrado no catálogo.");
          }
          close();
          V.app.render();
        });
      }
    });
  }

  function couponModal() {
    ui.modal({
      eyebrow: "NOVO CUPOM",
      title: "Criar cupom",
      size: "md",
      body:
        '<form id="couponForm" class="coupon-form-admin" novalidate>' +
          '<div class="form-grid form-grid-2"><label class="field"><span>Código</span><input class="input" name="code" placeholder="EXEMPLO10" required maxlength="16" /></label><label class="field"><span>Benefício</span><select class="input" name="type"><option value="percent">Percentual</option><option value="fixed">Valor fixo</option><option value="shipping">Frete grátis</option></select></label></div>' +
          '<div class="form-grid form-grid-2"><label class="field"><span>Valor (%)</span><input class="input" name="value" type="number" min="1" max="100" value="10" /></label><label class="field"><span>Mínimo (R$)</span><input class="input" name="min" type="number" min="0" value="0" /></label></div>' +
          '<label class="field"><span>Descrição</span><input class="input" name="label" placeholder="10% em qualquer pedido" /></label>' +
          '<p class="form-note" id="couponNote"></p>' +
          '<div class="form-actions"><button class="btn btn-ghost" type="button" data-modal-close>Cancelar</button><button class="btn btn-primary" type="submit">Criar cupom</button></div>' +
        "</form>",
      onMount(el, close) {
        el.querySelector("#couponForm").addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const code = String(fd.get("code") || "").trim().toUpperCase();
          const note = el.querySelector("#couponNote");
          if (code.length < 3) { note.textContent = "Informe um código com pelo menos 3 caracteres."; note.className = "form-note is-error"; return; }
          if (V.store.get().coupons.some((c) => c.code === code)) { note.textContent = "Já existe um cupom com este código."; note.className = "form-note is-error"; return; }
          const type = String(fd.get("type"));
          const value = type === "shipping" ? 100 : Number(fd.get("value")) || 10;
          const label = String(fd.get("label") || "") || (type === "shipping" ? "Frete grátis" : type === "percent" ? value + "% de desconto" : money(value) + " de desconto");
          V.store.addCoupon({ code, type, value, min: Number(fd.get("min")) || 0, label, active: true });
          close();
          ui.toast("Cupom " + code + " criado.");
          V.app.render();
        });
      }
    });
  }
})();
