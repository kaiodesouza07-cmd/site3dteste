/* Vértice 3D — páginas: início, catálogo, produto e sobre */
(function () {
  "use strict";
  window.V = window.V || {};
  V.pages = V.pages || {};

  const ui = V.ui;
  const money = V.store.money;

  /* ---------------------------------- HOME --------------------------------- */
  V.pages.home = {
    title: "Vértice 3D — Fabricação digital de precisão",
    description: "Marketplace premium de impressão 3D: objetos autorais, peças sob medida, orçamento imediato e acompanhamento de fabricação.",
    render() {
      const products = V.store.get().products;
      const featured = products.filter((p) => p.featured).slice(0, 4);
      const cats = V.data.categories;

      return (
        '<section class="hero">' +
          '<div class="hero-noise" aria-hidden="true"></div>' +
          '<div class="container hero-grid">' +
            '<div class="hero-copy">' +
              '<div class="hero-eyebrow"><span class="pulse-dot"></span> Fabricação digital · Rio de Janeiro</div>' +
              '<h1>O impossível<br />agora tem <em>forma.</em></h1>' +
              '<p class="hero-sub">Marketplace e estúdio de impressão 3D. Objetos autorais prontos para levar, ou a sua ideia fabricada camada por camada com precisão de engenharia.</p>' +
              '<div class="hero-actions">' +
                '<a class="btn btn-primary btn-lg" href="#/loja">Explorar produtos ' + ui.icon("arrow") + "</a>" +
                '<a class="btn btn-outline btn-lg" href="#/personalizado">Solicitar impressão personalizada</a>' +
              "</div>" +
              '<div class="hero-assure">' +
                '<span>' + ui.icon("shield") + " Compra segura em ambiente de teste</span>" +
                '<span>' + ui.icon("truck") + " Envio para todo o Brasil</span>" +
              "</div>" +
            "</div>" +
            '<div class="hero-stage" aria-label="Composição com o Vaso Helix">' +
              '<div class="stage-halo"></div>' +
              '<div class="stage-ring stage-ring-1"></div>' +
              '<div class="stage-ring stage-ring-2"></div>' +
              '<div class="stage-ring stage-ring-3"></div>' +
              '<div class="hero-art">' + V.art.product("vase", 0, { label: "Vaso Helix impresso em 3D" }) + "</div>" +
              '<div class="float-chip chip-1"><span class="mono">CAMADA</span><strong>0,12 mm</strong></div>' +
              '<div class="float-chip chip-2"><span class="mono">MATERIAL</span><strong>PLA Premium</strong></div>' +
              '<div class="float-chip chip-3"><span class="mono">TOLERÂNCIA</span><strong>±0,10 mm</strong></div>' +
              '<div class="stage-caption"><span>Vaso Helix</span><span class="mono">EDIÇÃO 2026</span></div>' +
            "</div>" +
          "</div>" +
          '<div class="container">' +
            '<div class="hero-stats">' +
              '<div><strong>±0,10<span>mm</span></strong><span class="mono">PRECISÃO DIMENSIONAL</span></div>' +
              '<div><strong>07<span>mat.</span></strong><span class="mono">MATERIAIS TÉCNICOS</span></div>' +
              '<div><strong>100<span>%</span></strong><span class="mono">SOB DEMANDA</span></div>' +
              '<div><strong>48<span>h</span></strong><span class="mono">PARA INICIAR PRODUÇÃO</span></div>' +
            "</div>" +
          "</div>" +
        "</section>" +

        '<div class="marquee" aria-hidden="true"><div class="marquee-track">' +
          marqueeItems() + marqueeItems() +
        "</div></div>" +

        '<section class="section">' +
          '<div class="container">' +
            ui.sectionHead("SELEÇÃO DO ESTÚDIO", "Peças que saem da <em>tela</em> e ocupam o mundo.", "Objetos autorais produzidos sob demanda, com curadoria de material e acabamento.", '<a class="btn btn-ghost" href="#/loja">Ver catálogo ' + ui.icon("arrow") + "</a>") +
            '<div class="product-grid product-grid-4">' + featured.map((p) => ui.productCard(p)).join("") + "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section section-tight">' +
          '<div class="container">' +
            ui.sectionHead("NAVEGUE POR INTENÇÃO", "Categorias", "Do objeto decorativo à peça técnica de engenharia.", '<a class="btn btn-ghost" href="#/loja?view=categorias">Todas as categorias ' + ui.icon("arrow") + "</a>") +
            '<div class="category-grid">' + cats.map((cat, i) => categoryTile(cat, i, products)).join("") + "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section process-section">' +
          '<div class="container">' +
            '<div class="process-head">' +
              '<div><span class="eyebrow">DO ARQUIVO AO OBJETO</span><h2>Um processo<br />sem <em>atalhos.</em></h2></div>' +
              '<p>Cada peça passa por validação técnica, simulação de impressão e inspeção dimensional antes de ser embalada. O mesmo rigor para um vaso e para um componente funcional.</p>' +
            "</div>" +
            '<div class="process-grid">' +
              [["01", "Envie ou escolha", "Selecione um produto do catálogo ou envie seu arquivo STL, OBJ, 3MF ou STEP."],
               ["02", "Analisamos", "Verificamos espessuras, tolerâncias, orientação de impressão e suportes necessários."],
               ["03", "Produzimos", "Impressão em camadas de até 0,12 mm, com controle de temperatura e umidade do filamento."],
               ["04", "Entregamos", "Acabamento manual, inspeção e embalagem técnica. Rastreio do estúdio até você."]]
              .map((s) => '<div class="process-step reveal"><span class="process-num mono">' + s[0] + "</span><div class=\"process-line\"></div><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>").join("") +
            "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section">' +
          '<div class="container">' +
            '<div class="custom-cta reveal">' +
              '<div class="custom-cta-copy">' +
                '<span class="eyebrow">ESTÚDIO DE PERSONALIZAÇÃO</span>' +
                '<h2>Seu arquivo.<br />Nossa <em>precisão.</em></h2>' +
                '<p>Envie um modelo 3D e receba uma estimativa imediata. Ajuste material, preenchimento e acabamento até encontrar o equilíbrio perfeito entre resistência, detalhe e custo.</p>' +
                '<ul class="check-list">' +
                  "<li>" + ui.icon("check") + " Upload de STL, OBJ, 3MF e STEP</li>" +
                  "<li>" + ui.icon("check") + " Calculadora de orçamento em tempo real</li>" +
                  "<li>" + ui.icon("check") + " Análise técnica humana antes da produção</li>" +
                "</ul>" +
                '<a class="btn btn-primary" href="#/personalizado">Abrir o estúdio ' + ui.icon("arrow") + "</a>" +
              "</div>" +
              '<div class="mini-calc" id="miniCalc">' +
                '<div class="mini-calc-head"><span class="mono">ESTIMATIVA INSTANTÂNEA</span>' + ui.icon("spark") + "</div>" +
                '<label class="mini-field"><span>Material</span><select class="input input-sm" id="miniMaterial">' +
                  V.data.materials.map((m) => '<option value="' + m.id + '">' + m.name + "</option>").join("") +
                "</select></label>" +
                '<div class="mini-dims">' +
                  '<label class="mini-field"><span>Largura (mm)</span><input class="input input-sm" type="number" id="miniW" value="90" min="10" max="400" /></label>' +
                  '<label class="mini-field"><span>Altura (mm)</span><input class="input input-sm" type="number" id="miniH" value="120" min="10" max="400" /></label>' +
                  '<label class="mini-field"><span>Prof. (mm)</span><input class="input input-sm" type="number" id="miniD" value="90" min="10" max="400" /></label>' +
                "</div>" +
                '<div class="mini-result"><span>Estimativa para 1 peça</span><strong id="miniResult">R$ 0,00</strong><small id="miniMeta">—</small></div>' +
                '<p class="mini-note">' + ui.icon("info") + " Valor ilustrativo. O orçamento final é confirmado após análise do arquivo.</p>" +
                '<a class="mini-link" href="#/personalizado">Refinar orçamento no estúdio ' + ui.icon("arrowUp") + "</a>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section section-tight">' +
          '<div class="container">' +
            ui.sectionHead("POR QUE VÉRTICE", "Engenharia por trás da estética.", "") +
            '<div class="differential-grid">' +
              differential("layers", "Camadas sob controle", "Perfis calibrados por material, com inspeção visual e dimensional em cada lote.") +
              differential("shield", "Materiais rastreáveis", "Filamentos com lote e data registrados. Resina e nylon com ficha técnica disponível.") +
              differential("refresh", "Produção circular", "Retalhos e peças com defeito são triturados e reintegrados como filamento reciclado.") +
              differential("eye", "Acompanhamento real", "Sete etapas visíveis na sua conta, da confirmação do pedido à entrega.") +
            "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section">' +
          '<div class="container">' +
            ui.sectionHead("EXPERIÊNCIAS", "Quem já materializou.", '<span class="demo-inline">' + ui.icon("info") + " Depoimentos ilustrativos de demonstração — não são clientes reais.</span>") +
            '<div class="testimonial-grid">' + V.data.testimonials.map((t) => testimonial(t)).join("") + "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section section-final">' +
          '<div class="container">' +
            '<div class="final-cta reveal">' +
              '<span class="eyebrow">PRONTO PARA COMEÇAR?</span>' +
              '<h2>Existe uma forma<br />para cada <em>ideia.</em></h2>' +
              '<p>Explore o catálogo ou traga o seu arquivo. O estúdio responde em até um dia útil.</p>' +
              '<div class="final-actions"><a class="btn btn-primary btn-lg" href="#/loja">Explorar produtos</a><a class="btn btn-outline btn-lg" href="#/personalizado">Enviar arquivo 3D</a></div>' +
            "</div>" +
          "</div>" +
        "</section>"
      );
    },
    mount(root) {
      const material = root.querySelector("#miniMaterial");
      const w = root.querySelector("#miniW");
      const h = root.querySelector("#miniH");
      const d = root.querySelector("#miniD");
      const out = root.querySelector("#miniResult");
      const meta = root.querySelector("#miniMeta");
      if (!material) return;
      const update = () => {
        const est = V.calcEstimate({
          w: Number(w.value) || 90,
          h: Number(h.value) || 120,
          d: Number(d.value) || 90,
          materialId: material.value,
          qty: 1,
          infill: 25
        });
        out.textContent = money(est.unit);
        meta.textContent = est.weight.toFixed(0) + " g · " + est.hours.toFixed(1).replace(".", ",") + " h de impressão";
      };
      [material, w, h, d].forEach((el) => {
        el.addEventListener("input", update);
        el.addEventListener("change", update);
      });
      update();
    }
  };

  function marqueeItems() {
    const items = ["PLA Premium", "PETG", "Resina 8K", "Nylon PA12", "TPU Flex", "PLA Reciclado", "ABS", "Acabamento manual"];
    return '<div class="marquee-group">' + items.map((item) => '<span class="marquee-item"><i></i>' + item + "</span>").join("") + "</div>";
  }

  function categoryTile(cat, index, products) {
    const count = products.filter((p) => p.category === cat.id).length;
    return (
      '<a class="category-tile reveal" href="#/loja?cat=' + cat.id + '">' +
        '<div class="cat-art">' + V.art.product(cat.kind, (index + 1) % 6, { label: cat.name }) + "</div>" +
        '<div class="cat-info"><span class="mono">' + String(index + 1).padStart(2, "0") + " — " + count + " peças</span><h3>" + cat.name + '</h3><p>' + cat.tagline + '</p><span class="cat-arrow">' + ui.icon("arrowUp") + "</span></div>" +
      "</a>"
    );
  }

  function differential(iconName, title, text) {
    return '<div class="differential reveal"><span class="diff-icon">' + ui.icon(iconName) + '</span><div><h3>' + title + "</h3><p>" + text + "</p></div></div>";
  }

  function testimonial(t) {
    const initials = t.name.split(" ").map((n) => n[0]).slice(0, 2).join("");
    return '<figure class="testimonial reveal">' +
      '<div class="quote-mark" aria-hidden="true">“</div>' +
      "<blockquote>" + t.quote + "</blockquote>" +
      '<figcaption><span class="avatar">' + initials + '</span><div><strong>' + t.name + "</strong><span>" + t.role + '</span></div><span class="t-product">' + t.product + "</span></figcaption>" +
      '<span class="t-demo mono">DEMONSTRAÇÃO</span>' +
    "</figure>";
  }

  /* ---------------------------------- SOBRE -------------------------------- */
  V.pages.about = {
    title: "Sobre — Vértice 3D",
    description: "Conheça o estúdio Vértice 3D: fabricação digital, materiais técnicos e produção sob demanda.",
    render() {
      return (
        '<section class="page-hero page-hero-lg">' +
          '<div class="container">' +
            '<span class="eyebrow">O ESTÚDIO</span>' +
            '<h1>Fabricamos o que<br />ainda não <em>existe.</em></h1>' +
            '<p class="page-hero-sub">A Vértice nasceu de uma obsessão simples: transformar arquivos digitais em objetos que valem a pena tocar. Somos um estúdio de fabricação digital que une design autoral, engenharia e produção sob demanda.</p>' +
          "</div>" +
        "</section>" +
        '<section class="section section-tight">' +
          '<div class="container about-grid">' +
            '<div class="about-art">' + V.art.product("sculpt", 0, { label: "Escultura Monolito" }) + '<div class="about-art-tag rainbow-tag mono">ESTÚDIO · BOTAFOGO, RJ</div></div>' +
            '<div class="about-copy">' +
              '<span class="eyebrow">MANIFESTO</span>' +
              '<h2>Precisão não é um acabamento.<br />É o <em>começo.</em></h2>' +
              "<p>Todo objeto começa como uma decisão: uma espessura, uma orientação, um material. É nesse ponto que a impressão 3D deixa de ser curiosidade e se torna ferramenta de produção.</p>" +
              "<p>Trabalhamos com tolerâncias de ±0,10 mm, perfis calibrados por lote e inspeção manual. O resultado não é apenas uma peça bonita — é uma peça que cumpre o que promete.</p>" +
              '<div class="about-stats"><div><strong>2021</strong><span class="mono">ORIGEM</span></div><div><strong>7</strong><span class="mono">MATERIAIS</span></div><div><strong>100%</strong><span class="mono">SOB DEMANDA</span></div></div>' +
            "</div>" +
          "</div>" +
        "</section>" +
        '<section class="section">' +
          '<div class="container">' +
            ui.sectionHead("COMO PENSAMOS", "Três princípios, nenhuma exceção.", "") +
            '<div class="principles">' +
              '<div class="principle reveal"><span class="mono">01</span><h3>Forma com função</h3><p>Nenhuma peça é apenas decorativa. Cada geometria nasce de uma restrição real de fabricação, uso ou montagem.</p></div>' +
              '<div class="principle reveal"><span class="mono">02</span><h3>Material com rastro</h3><p>Sabemos de onde vem cada filamento e registramos lote, umidade e perfil de impressão de cada produção.</p></div>' +
              '<div class="principle reveal"><span class="mono">03</span><h3>Produção com propósito</h3><p>Imprimimos sob demanda para não gerar estoque parado. O que sobra volta para a cadeia como material reciclado.</p></div>' +
            "</div>" +
          "</div>" +
        "</section>" +
        '<section class="section section-tight">' +
          '<div class="container">' +
            '<div class="studio-band">' +
              '<div><span class="eyebrow">VISITE O ESTÚDIO</span><h2>Botafogo, Rio de Janeiro.</h2><p>Atendimento com hora marcada para ver materiais de perto, retirar pedidos e conversar sobre projetos.</p><a class="btn btn-primary" href="#/suporte">Falar com o estúdio ' + ui.icon("arrow") + "</a></div>" +
              '<div class="studio-art">' + V.art.product("organizer", 4) + "</div>" +
            "</div>" +
          "</div>" +
        "</section>"
      );
    }
  };

  /* ---------------------------------- LOJA --------------------------------- */
  V.pages.shop = {
    title: "Catálogo — Vértice 3D",
    description: "Explore vasos, luminárias, organização, arte e peças técnicas impressas em 3D.",
    render(params) {
      const q = params.query || {};
      return (
        '<section class="shop-hero">' +
          '<div class="container">' +
            '<nav class="breadcrumb" aria-label="Você está aqui"><a href="#/">Início</a><span>/</span><span>Catálogo</span></nav>' +
            '<div class="shop-hero-row"><div><span class="eyebrow">MARKETPLACE</span><h1>Objetos para <em>levar.</em></h1><p>Peças prontas ou produzidas sob demanda, com curadoria de materiais e acabamento.</p></div>' +
            '<div class="shop-quick"><div><strong id="catalogTotal">—</strong><span class="mono">PEÇAS</span></div><div><strong>07</strong><span class="mono">MATERIAIS</span></div><div><strong>48h</strong><span class="mono">PARA PRODUZIR</span></div></div></div>' +
          "</div>" +
        "</section>" +
        (q.view === "categorias" ? '<section class="section section-tight"><div class="container"><div class="category-grid">' + V.data.categories.map((cat, i) => categoryTile(cat, i, V.store.get().products)).join("") + "</div></div></section>" : "") +
        '<section class="section shop-section">' +
          '<div class="container shop-layout">' +
            '<aside class="shop-filters" id="shopFilters" aria-label="Filtros do catálogo">' +
              '<div class="filters-head"><span class="mono">FILTROS</span><button class="link-btn" type="button" id="clearFilters">Limpar tudo</button></div>' +
              '<div class="filter-group"><button class="filter-title" type="button" aria-expanded="true">Categoria <span>' + ui.icon("chevron") + '</span></button><div class="filter-body" data-filter="category">' +
                V.data.categories.map((c) => '<label class="check"><input type="checkbox" value="' + c.id + '" /><span>' + c.name + '</span><em class="mono">' + V.store.get().products.filter((p) => p.category === c.id).length + "</em></label>").join("") +
              "</div></div>" +
              '<div class="filter-group"><button class="filter-title" type="button" aria-expanded="true">Material <span>' + ui.icon("chevron") + '</span></button><div class="filter-body" data-filter="material">' +
                Array.from(new Set(V.store.get().products.map((p) => p.material))).map((m) => '<label class="check"><input type="checkbox" value="' + ui.esc(m) + '" /><span>' + ui.esc(m) + "</span></label>").join("") +
              "</div></div>" +
              '<div class="filter-group"><button class="filter-title" type="button" aria-expanded="true">Faixa de preço <span>' + ui.icon("chevron") + '</span></button><div class="filter-body"><div class="price-range"><label><span class="sr-only">Preço mínimo</span><input class="input input-sm" id="filterMin" type="number" min="0" placeholder="mín." /></label><span>—</span><label><span class="sr-only">Preço máximo</span><input class="input input-sm" id="filterMax" type="number" min="0" placeholder="máx." /></label></div></div></div>' +
              '<div class="filter-group"><button class="filter-title" type="button" aria-expanded="true">Disponibilidade <span>' + ui.icon("chevron") + '</span></button><div class="filter-body"><label class="switch-row"><span>Somente em estoque</span><input type="checkbox" id="filterStock" /><i></i></label></div></div>' +
              '<div class="filter-note">' + ui.icon("info") + " Dados de catálogo demonstrativos." + "</div>" +
            "</aside>" +
            '<div class="shop-main">' +
              '<div class="shop-toolbar">' +
                '<button class="btn btn-outline btn-sm mobile-filter" type="button" id="openFilters">' + ui.icon("filter") + " Filtros</button>" +
                '<div class="shop-count"><span class="mono" id="resultsCount">0 resultados</span></div>' +
                '<label class="sort-field"><span class="sr-only">Ordenar por</span><select class="input input-sm" id="sortSelect"><option value="relevance">Relevância</option><option value="price-asc">Menor preço</option><option value="price-desc">Maior preço</option><option value="popular">Popularidade</option><option value="new">Lançamentos</option></select></label>' +
              "</div>" +
              '<div class="active-filters" id="activeFilters"></div>' +
              '<div class="product-grid product-grid-3" id="shopGrid"></div>' +
              '<div class="load-more-wrap" id="loadMoreWrap" hidden><button class="btn btn-outline" type="button" id="loadMore">Carregar mais peças</button><span class="mono" id="loadMoreInfo"></span></div>' +
            "</div>" +
          "</div>" +
        "</section>"
      );
    },
    mount(root, params) {
      const query = params.query || {};
      const state = {
        categories: query.cat ? [query.cat] : [],
        materials: [],
        min: "",
        max: "",
        inStock: false,
        sort: "relevance",
        q: query.q || "",
        visible: 9
      };
      const grid = root.querySelector("#shopGrid");
      const countEl = root.querySelector("#resultsCount");
      const activeEl = root.querySelector("#activeFilters");
      const totalEl = root.querySelector("#catalogTotal");
      const sortEl = root.querySelector("#sortSelect");
      const minEl = root.querySelector("#filterMin");
      const maxEl = root.querySelector("#filterMax");
      const stockEl = root.querySelector("#filterStock");
      const loadWrap = root.querySelector("#loadMoreWrap");
      const loadBtn = root.querySelector("#loadMore");
      const loadInfo = root.querySelector("#loadMoreInfo");

      root.querySelectorAll("[data-filter='category'] input").forEach((input) => {
        input.checked = state.categories.includes(input.value);
      });
      root.querySelectorAll("[data-filter='category'] input").forEach((input) => {
        input.addEventListener("change", () => {
          state.categories = V.ui.qsa("[data-filter='category'] input:checked", root).map((el) => el.value);
          state.visible = 9;
          render();
        });
      });
      root.querySelectorAll("[data-filter='material'] input").forEach((input) => {
        input.addEventListener("change", () => {
          state.materials = V.ui.qsa("[data-filter='material'] input:checked", root).map((el) => el.value);
          state.visible = 9;
          render();
        });
      });
      [minEl, maxEl].forEach((el) => el.addEventListener("input", () => {
        state.min = minEl.value; state.max = maxEl.value; state.visible = 9; render();
      }));
      stockEl.addEventListener("change", () => { state.inStock = stockEl.checked; state.visible = 9; render(); });
      sortEl.addEventListener("change", () => { state.sort = sortEl.value; render(); });
      root.querySelector("#clearFilters").addEventListener("click", () => clearAll());
      const openFilters = root.querySelector("#openFilters");
      if (openFilters) openFilters.addEventListener("click", () => {
        const aside = root.querySelector("#shopFilters");
        aside.classList.toggle("is-open");
        openFilters.setAttribute("aria-expanded", aside.classList.contains("is-open") ? "true" : "false");
      });
      loadBtn.addEventListener("click", () => { state.visible += 6; render(); });
      root.querySelectorAll(".filter-title").forEach((btn) => {
        btn.addEventListener("click", () => {
          const body = btn.nextElementSibling;
          const open = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!open));
          if (body) body.hidden = open;
          btn.classList.toggle("is-closed", open);
        });
      });

      function filtered() {
        let list = V.store.get().products.slice();
        if (state.q) {
          const term = state.q.toLowerCase();
          list = list.filter((p) => (p.name + " " + p.material + " " + p.description + " " + V.data.categoryById(p.category).name).toLowerCase().includes(term));
        }
        if (state.categories.length) list = list.filter((p) => state.categories.includes(p.category));
        if (state.materials.length) list = list.filter((p) => state.materials.includes(p.material));
        if (state.min !== "") list = list.filter((p) => p.price >= Number(state.min));
        if (state.max !== "") list = list.filter((p) => p.price <= Number(state.max));
        if (state.inStock) list = list.filter((p) => p.stock > 0);
        if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
        else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
        else if (state.sort === "popular") list.sort((a, b) => b.popularity - a.popularity);
        else if (state.sort === "new") list.sort((a, b) => new Date(b.date) - new Date(a.date));
        else list.sort((a, b) => (b.featured === true) - (a.featured === true) || b.popularity - a.popularity);
        return list;
      }

      function chipsHTML() {
        const chips = [];
        state.categories.forEach((cat) => {
          const c = V.data.categoryById(cat);
          chips.push('<button class="chip" type="button" data-chip-cat="' + cat + '">' + ui.esc(c ? c.name : cat) + " " + ui.icon("close") + "</button>");
        });
        state.materials.forEach((m) => chips.push('<button class="chip" type="button" data-chip-mat="' + ui.esc(m) + '">' + ui.esc(m) + " " + ui.icon("close") + "</button>"));
        if (state.min !== "" || state.max !== "") chips.push('<button class="chip" type="button" data-chip-price>Preço ' + ui.esc(state.min || "0") + "–" + ui.esc(state.max || "∞") + " " + ui.icon("close") + "</button>");
        if (state.inStock) chips.push('<button class="chip" type="button" data-chip-stock>Em estoque ' + ui.icon("close") + "</button>");
        if (state.q) chips.push('<button class="chip" type="button" data-chip-q>“' + ui.esc(state.q) + "” " + ui.icon("close") + "</button>");
        return chips.length ? chips.join("") + '<button class="link-btn" type="button" id="chipsClear">Limpar</button>' : '<span class="muted small">Nenhum filtro ativo — mostrando o catálogo completo.</span>';
      }

      function render() {
        const list = filtered();
        const total = V.store.get().products.length;
        totalEl.textContent = total;
        countEl.textContent = list.length + (list.length === 1 ? " resultado" : " resultados");
        activeEl.innerHTML = chipsHTML();
        const shown = list.slice(0, state.visible);
        grid.innerHTML = shown.length
          ? shown.map((p) => ui.productCard(p)).join("")
          : ui.emptyState("search", "Nada encontrado", "Ajuste os filtros ou tente outro termo de busca.", '<button class="btn btn-outline" type="button" id="emptyClear">Limpar filtros</button>');
        loadWrap.hidden = list.length <= state.visible;
        loadInfo.textContent = "Mostrando " + shown.length + " de " + list.length;
        ui.observeReveals();
        ui.mountIcons(grid);
        const emptyClear = grid.querySelector("#emptyClear");
        if (emptyClear) emptyClear.addEventListener("click", clearAll);
        const chipsClear = activeEl.querySelector("#chipsClear");
        if (chipsClear) chipsClear.addEventListener("click", clearAll);
        activeEl.querySelectorAll("[data-chip-cat]").forEach((b) => b.addEventListener("click", () => {
          state.categories = state.categories.filter((c) => c !== b.dataset.chipCat);
          root.querySelectorAll("[data-filter='category'] input").forEach((i) => { i.checked = state.categories.includes(i.value); });
          render();
        }));
        activeEl.querySelectorAll("[data-chip-mat]").forEach((b) => b.addEventListener("click", () => {
          state.materials = state.materials.filter((m) => m !== b.dataset.chipMat);
          root.querySelectorAll("[data-filter='material'] input").forEach((i) => { i.checked = state.materials.includes(i.value); });
          render();
        }));
        const priceChip = activeEl.querySelector("[data-chip-price]");
        if (priceChip) priceChip.addEventListener("click", () => {
          state.min = ""; state.max = ""; minEl.value = ""; maxEl.value = ""; render();
        });
        const stockChip = activeEl.querySelector("[data-chip-stock]");
        if (stockChip) stockChip.addEventListener("click", () => { state.inStock = false; stockEl.checked = false; render(); });
        const qChip = activeEl.querySelector("[data-chip-q]");
        if (qChip) qChip.addEventListener("click", () => { state.q = ""; render(); });
      }

      function clearAll() {
        state.categories = []; state.materials = []; state.min = ""; state.max = ""; state.inStock = false; state.q = ""; state.visible = 9;
        root.querySelectorAll("input[type='checkbox']").forEach((i) => { i.checked = false; });
        minEl.value = ""; maxEl.value = "";
        render();
      }

      render();
    }
  };

  /* --------------------------------- PRODUTO -------------------------------- */
  V.pages.product = {
    title: "Produto — Vértice 3D",
    render(params) {
      const product = V.data.productBySlug(params.slug);
      if (!product) return notFoundHTML();
      const cat = V.data.categoryById(product.category);
      const reviews = V.data.defaultReviews.concat(V.store.reviewsFor(product.id).map((r) => ({ name: r.name, rating: r.rating, date: r.date || ui.dateShort(r.createdAt), text: r.text, demo: false })));
      const related = V.store.get().products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
      const fallback = V.store.get().products.filter((p) => p.id !== product.id).slice(0, 3);
      const relatedList = related.length >= 3 ? related : related.concat(fallback).slice(0, 3);
      const fav = V.store.isFavorite(product.id);
      const colors = product.colors.map((id) => V.data.colorById(id));
      const materialOptions = Array.from(new Set([product.material].concat(V.data.materials.map((m) => m.name))));
      const finishes = V.data.finishing;

      return (
        '<div class="container product-page">' +
          '<nav class="breadcrumb" aria-label="Você está aqui"><a href="#/">Início</a><span>/</span><a href="#/loja">Catálogo</a><span>/</span><a href="#/loja?cat=' + product.category + '">' + ui.esc(cat.name) + '</a><span>/</span><span>' + ui.esc(product.name) + "</span></nav>" +
          '<div class="product-layout">' +
            '<div class="product-gallery">' +
              '<div class="gallery-main" id="galleryMain">' + ui.productArt(product) + '<span class="gallery-tag mono">' + ui.esc(product.material) + "</span></div>" +
              '<div class="gallery-thumbs" role="group" aria-label="Variações visuais">' +
                [0, 1, 2].map((i) => '<button class="gallery-thumb' + (i === 0 ? " is-active" : "") + '" type="button" data-palette="' + ((product.palette + i) % 6) + '" aria-label="Vista ' + (i + 1) + '">' + V.art.product(product.kind, (product.palette + i) % 6) + "</button>").join("") +
              "</div>" +
              '<div class="gallery-note">' + ui.icon("info") + " Renderização ilustrativa. Variações de tom e textura são naturais do processo.</div>" +
            "</div>" +
            '<div class="product-info">' +
              '<div class="product-topline"><span class="eyebrow">' + ui.esc(cat.name) + "</span>" + (product.badge ? ui.badge(product.badge) : "") + "</div>" +
              "<h1>" + ui.esc(product.name) + "</h1>" +
              '<div class="product-rating">' + ui.stars(product.rating) + '<a href="#reviews" class="rating-link">' + product.reviews + " avaliações</a><span class=\"dot\">·</span><span class=\"mono\">" + ui.esc(product.material) + "</span></div>" +
              '<div class="product-price"><strong id="productPrice">' + money(product.price) + "</strong>" + (product.compareAt ? "<s>" + money(product.compareAt) + "</s>" : "") + '<span class="price-note">ou 3× de ' + money(product.price / 3) + " sem juros <em>(demonstração)</em></span></div>" +
              '<p class="product-desc">' + ui.esc(product.description) + "</p>" +
              '<div class="option-group"><div class="option-head"><span>Cor</span><span class="option-value" id="colorLabel">' + colors[0].name + "</span></div><div class=\"swatches\" role=\"group\" aria-label=\"Cor\">" +
                colors.map((c, i) => '<button class="swatch' + (i === 0 ? " is-active" : "") + '" type="button" data-color="' + c.id + '" data-color-name="' + ui.esc(c.name) + '" style="--sw:' + c.hex + '" aria-label="' + ui.esc(c.name) + '" aria-pressed="' + (i === 0) + '"><span></span></button>').join("") +
              "</div></div>" +
              '<div class="option-group"><div class="option-head"><span>Material</span><span class="option-value" id="materialLabel">' + ui.esc(product.material) + "</span></div><select class=\"input\" id=\"productMaterial\" aria-label=\"Material\">" + materialOptions.map((m) => '<option value="' + ui.esc(m) + '"' + (m === product.material ? " selected" : "") + ">" + ui.esc(m) + "</option>").join("") + "</select></div>" +
              '<div class="product-options-row">' +
                '<div class="option-group"><div class="option-head"><span>Tamanho</span></div><div class="size-options" role="group" aria-label="Tamanho">' + product.sizes.map((s, i) => '<button class="size-chip' + (i === 0 ? " is-active" : "") + '" type="button" data-size="' + ui.esc(s) + '" aria-pressed="' + (i === 0) + '">' + ui.esc(s) + "</button>").join("") + "</div></div>" +
                '<div class="option-group"><div class="option-head"><span>Acabamento</span></div><select class="input" id="productFinish" aria-label="Acabamento">' + finishes.map((f) => '<option value="' + f.id + '">' + f.name + (f.add ? " · +" + money(f.add) : "") + "</option>").join("") + "</select></div>" +
              "</div>" +
              '<div class="buy-row">' +
                '<div class="qty-stepper" role="group" aria-label="Quantidade"><button type="button" data-qty="-1" aria-label="Diminuir">' + ui.icon("minus") + '</button><input id="productQty" type="number" value="1" min="1" max="99" aria-label="Quantidade" /><button type="button" data-qty="1" aria-label="Aumentar">' + ui.icon("plus") + "</button></div>" +
                '<button class="btn btn-primary btn-lg btn-grow" type="button" id="addToCartBtn">' + ui.icon("bag") + " Adicionar ao carrinho</button>" +
                '<button class="btn btn-icon-lg" type="button" id="favBtn" aria-pressed="' + fav + '" aria-label="' + (fav ? "Remover dos favoritos" : "Adicionar aos favoritos") + '">' + ui.icon("heart") + "</button>" +
              "</div>" +
              '<div class="buy-meta">' +
                '<div>' + ui.icon("clock") + "<span><strong>Produção em " + ui.esc(product.production) + "</strong><small>Prazo começa após a confirmação do pagamento.</small></span></div>" +
                '<div>' + ui.icon("truck") + "<span><strong>Frete calculado no checkout</strong><small>PAC, SEDEX ou retirada no estúdio.</small></span></div>" +
                '<div>' + ui.icon("shield") + "<span><strong>Garantia de fabricação</strong><small>Reposição em caso de defeito comprovado.</small></span></div>" +
              "</div>" +
            "</div>" +
          "</div>" +

          '<div class="product-details">' +
            '<div class="product-accordions">' +
              accordion("Especificações técnicas", true,
                '<dl class="spec-list"><div><dt>Dimensões</dt><dd>' + ui.esc(product.dims) + "</dd></div><div><dt>Peso aproximado</dt><dd>" + ui.esc(product.weight) + "</dd></div><div><dt>Material</dt><dd>" + ui.esc(product.material) + "</dd></div><div><dt>Processo</dt><dd>FDM / impressão por deposição</dd></div><div><dt>Acabamento</dt><dd>Natural fosco com linhas de camada aparentes</dd></div><div><dt>Produção</dt><dd>" + ui.esc(product.production) + "</dd></div></dl>") +
              accordion("Materiais e cuidados", false,
                '<p>Limpe com pano macio levemente úmido. Evite solventes, álcool concentrado e exposição prolongada ao sol. Peças em PLA podem deformar acima de 55 °C — mantenha longe de fontes de calor intensas.</p><p>Pequenas variações de tom e textura entre peças são esperadas no processo de extrusão.</p>') +
              accordion("Envio, trocas e devolução", false,
                '<p>Enviamos para todo o Brasil por PAC ou SEDEX, além de retirada no estúdio. O prazo total é a soma do tempo de produção e do transporte.</p><p>Produtos de catálogo podem ser devolvidos em até 7 dias após o recebimento. Peças personalizadas seguem política própria, salvo defeito de fabricação.</p>') +
            "</div>" +
            '<aside class="product-side-card">' +
              '<span class="eyebrow">FICHA DO ESTÚDIO</span>' +
              '<div class="side-spec"><span class="mono">MATERIAL</span><strong>' + ui.esc(product.material) + "</strong></div>" +
              '<div class="side-spec"><span class="mono">DIMENSÕES</span><strong>' + ui.esc(product.dims) + "</strong></div>" +
              '<div class="side-spec"><span class="mono">PRODUÇÃO</span><strong>' + ui.esc(product.production) + "</strong></div>" +
              '<div class="side-spec"><span class="mono">ESTOQUE</span><strong>' + (product.stock > 0 ? product.stock + " unidades" : "Sob encomenda") + "</strong></div>" +
              '<a class="btn btn-outline btn-block" href="#/personalizado">Quero uma versão personalizada</a>' +
            "</aside>" +
          "</div>" +

          '<section class="reviews-section" id="reviews">' +
            '<div class="reviews-head"><div><span class="eyebrow">AVALIAÇÕES</span><h2>O que dizem sobre esta peça</h2><span class="demo-inline">' + ui.icon("info") + " Avaliações ilustrativas de demonstração.</span></div>" +
              '<div class="review-score"><strong>' + product.rating.toFixed(1).replace(".", ",") + "</strong>" + ui.stars(product.rating, true) + "<span>" + product.reviews + " avaliações</span></div></div>" +
            '<div class="review-list">' + reviews.map((r) => reviewCard(r)).join("") + "</div>" +
            '<div class="review-form-card">' +
              "<h3>Deixe sua avaliação</h3><p>Este formulário grava a avaliação apenas neste navegador, para fins de demonstração.</p>" +
              '<form id="reviewForm" class="review-form" novalidate>' +
                '<div class="form-grid"><label class="field"><span>Seu nome</span><input class="input" name="name" required minlength="2" placeholder="Como devemos chamar você?" /></label>' +
                '<label class="field"><span>Nota</span><select class="input" name="rating"><option value="5">5 — Excepcional</option><option value="4">4 — Muito bom</option><option value="3">3 — Bom</option><option value="2">2 — Regular</option><option value="1">1 — Ruim</option></select></label></div>' +
                '<label class="field"><span>Comentário</span><textarea class="input" name="text" rows="3" required minlength="8" placeholder="Conte como foi sua experiência com a peça…"></textarea></label>' +
                '<div class="form-actions"><button class="btn btn-primary" type="submit">Publicar avaliação</button><span class="form-note" role="status" id="reviewNote"></span></div>' +
              "</form>" +
            "</div>" +
          "</section>" +

          '<section class="section section-tight">' +
            ui.sectionHead("TALVEZ TAMBÉM", "Peças relacionadas", "", '<a class="btn btn-ghost" href="#/loja">Ver catálogo ' + ui.icon("arrow") + "</a>") +
            '<div class="product-grid product-grid-3">' + relatedList.map((p) => ui.productCard(p)).join("") + "</div>" +
          "</section>" +
        "</div>"
      );
    },
    mount(root, params) {
      const product = V.data.productBySlug(params.slug);
      if (!product) return;
      const state = {
        color: product.colors[0],
        material: product.material,
        size: product.sizes[0],
        finish: "",
        qty: 1
      };
      const priceEl = root.querySelector("#productPrice");
      const favBtn = root.querySelector("#favBtn");
      const qtyInput = root.querySelector("#productQty");

      function updatePrice() {
        const unit = V.store.unitPrice(product, state.material, state.finish);
        priceEl.textContent = money(unit);
      }
      function selectColor(btn) {
        root.querySelectorAll("[data-color]").forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        state.color = btn.dataset.color;
        const label = root.querySelector("#colorLabel");
        if (label) label.textContent = btn.dataset.colorName;
      }
      root.querySelectorAll("[data-color]").forEach((btn) => btn.addEventListener("click", () => selectColor(btn)));
      root.querySelector("#productMaterial").addEventListener("change", (e) => {
        state.material = e.target.value;
        const label = root.querySelector("#materialLabel");
        if (label) label.textContent = state.material;
        updatePrice();
      });
      root.querySelector("#productFinish").addEventListener("change", (e) => {
        state.finish = e.target.value;
        updatePrice();
      });
      root.querySelectorAll("[data-size]").forEach((btn) => btn.addEventListener("click", () => {
        root.querySelectorAll("[data-size]").forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        state.size = btn.dataset.size;
      }));
      root.querySelectorAll("[data-qty]").forEach((btn) => btn.addEventListener("click", () => {
        state.qty = Math.max(1, Math.min(99, state.qty + Number(btn.dataset.qty)));
        qtyInput.value = state.qty;
      }));
      qtyInput.addEventListener("change", () => {
        state.qty = Math.max(1, Math.min(99, Number(qtyInput.value) || 1));
        qtyInput.value = state.qty;
      });
      root.querySelector("#addToCartBtn").addEventListener("click", () => {
        const res = V.store.addToCart(product.id, state, state.qty);
        if (res.ok) {
          ui.toast(res.message);
          if (window.V.app) V.app.openCart();
        } else ui.toast(res.message, "error");
      });
      favBtn.addEventListener("click", () => {
        const added = V.store.toggleFavorite(product.id);
        favBtn.classList.toggle("is-fav", added);
        favBtn.setAttribute("aria-pressed", String(added));
        favBtn.setAttribute("aria-label", added ? "Remover dos favoritos" : "Adicionar aos favoritos");
        ui.toast(added ? "Adicionado aos favoritos." : "Removido dos favoritos.");
      });
      root.querySelectorAll("[data-palette]").forEach((btn) => {
        btn.addEventListener("click", () => {
          root.querySelectorAll("[data-palette]").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const main = root.querySelector("#galleryMain .art");
          if (main) main.innerHTML = V.art.product(product.kind, Number(btn.dataset.palette), { label: product.name });
        });
      });
      const reviewForm = root.querySelector("#reviewForm");
      reviewForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const form = new FormData(reviewForm);
        const name = String(form.get("name") || "").trim();
        const text = String(form.get("text") || "").trim();
        const note = root.querySelector("#reviewNote");
        if (name.length < 2 || text.length < 8) {
          note.textContent = "Preencha nome e comentário (mínimo de 8 caracteres).";
          note.className = "form-note is-error";
          return;
        }
        V.store.addReview({ productId: product.id, name, rating: Number(form.get("rating")), text, date: new Date().toISOString() });
        reviewForm.reset();
        note.textContent = "Avaliação publicada localmente. Obrigado!";
        note.className = "form-note is-ok";
        ui.toast("Avaliação publicada (demonstração).");
        root.querySelector(".review-list").insertAdjacentHTML("afterbegin", reviewCard({ name, rating: Number(form.get("rating")), date: ui.dateShort(new Date().toISOString()), text, demo: false }));
      });
      ui.initAccordions(root);
      updatePrice();
    }
  };

  function accordion(title, open, body) {
    return '<div class="acc' + (open ? " is-open" : "") + '"><button class="acc-trigger" type="button" aria-expanded="' + open + '"><span>' + title + "</span>" + ui.icon("plus") + '</button><div class="acc-panel"' + (open ? "" : " hidden") + ">" + body + "</div></div>";
  }

  function reviewCard(r) {
    return '<article class="review-card' + (r.demo ? " is-demo" : "") + '"><div class="review-head"><span class="avatar">' + r.name.split(" ").map((n) => n[0]).slice(0, 2).join("") + '</span><div><strong>' + ui.esc(r.name) + '</strong><span class="review-date">' + r.date + (r.demo ? " · demonstração" : "") + "</span></div>" + ui.stars(r.rating, true) + '</div><p>' + ui.esc(r.text) + "</p></article>";
  }

  function notFoundHTML() {
    return '<section class="section"><div class="container">' + ui.emptyState("search", "Peça não encontrada", "O produto que você procura pode ter saído do catálogo.", '<a class="btn btn-primary" href="#/loja">Voltar ao catálogo</a>') + "</div></section>";
  }

  V.pages.notFound = {
    title: "Página não encontrada — Vértice 3D",
    render() {
      return '<section class="section notfound"><div class="container">' + ui.emptyState("cube", "404 — Fora do eixo", "Esta página não existe ou foi movida. O catálogo continua no lugar.", '<a class="btn btn-primary" href="#/">Voltar ao início</a>') + "</div></section>";
    }
  };
})();
