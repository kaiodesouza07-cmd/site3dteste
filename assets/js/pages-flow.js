/* Vértice 3D — estúdio de personalização, visualizador 3D, calculadora e checkout */
(function () {
  "use strict";
  window.V = window.V || {};
  V.pages = V.pages || {};

  const ui = V.ui;
  const money = V.store.money;

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

  V.calcEstimate = function (options) {
    const o = options || {};
    const mat = V.data.materials.find((m) => m.id === o.materialId) || V.data.materials[0];
    const w = clamp(Number(o.w) || 90, 10, 400);
    const h = clamp(Number(o.h) || 120, 10, 400);
    const d = clamp(Number(o.d) || 90, 10, 400);
    const qty = clamp(Number(o.qty) || 1, 1, 999);
    const infill = clamp(Number(o.infill) || 25, 5, 100);
    const finish = V.data.finishing.find((f) => f.id === o.finishId) || V.data.finishing[0];
    const volume = (w * h * d) / 1000; // cm³ (bounding box)
    const solid = volume * (0.12 + (infill / 100) * 0.76);
    const weight = solid * mat.density;
    const hours = solid / mat.speed;
    const materialCost = solid * mat.rate;
    const machine = hours * 2.4;
    const base = 18;
    const unit = Math.max(24, base + materialCost + machine + finish.add);
    const unitRounded = Math.round(unit * 100) / 100;
    return {
      material: mat,
      volume: Math.round(volume * 10) / 10,
      solid: Math.round(solid * 10) / 10,
      weight: weight * qty,
      weightUnit: weight,
      hours: hours * qty,
      hoursUnit: hours,
      materialCost: materialCost * qty,
      machine: machine * qty,
      base: base * qty,
      finish: finish.add * qty,
      unit: unitRounded,
      total: Math.round(unitRounded * qty * 100) / 100,
      qty,
      finishName: finish.name,
      infill
    };
  };

  /* ------------------------- VISUALIZADOR 3D EM CANVAS ---------------------- */
  function initViewer(canvas, options) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angleY = 0.6;
    let angleX = -0.14;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velocity = reduce ? 0 : 0.0032;
    let raf = 0;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let visible = true;

    const rings = 40;
    const segs = 28;
    const points = [];
    for (let i = 0; i <= rings; i++) {
      const t = i / rings;
      const y = 1.05 - t * 2.1;
      const profile = 0.18 + 0.34 * Math.sin(Math.PI * Math.min(1, t * 1.04)) + 0.055 * Math.sin(t * Math.PI * 7 + 0.4);
      const ring = [];
      for (let j = 0; j <= segs; j++) {
        const a = (j / segs) * Math.PI * 2;
        const twist = t * 1.15;
        ring.push({
          x: Math.cos(a + twist) * profile,
          y: y,
          z: Math.sin(a + twist) * profile
        });
      }
      points.push(ring);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    function project(p) {
      const cy = Math.cos(angleY);
      const sy = Math.sin(angleY);
      const cx = Math.cos(angleX);
      const sx = Math.sin(angleX);
      let x = p.x * cy - p.z * sy;
      let z = p.x * sy + p.z * cy;
      let y = p.y * cx - z * sx;
      z = p.y * sx + z * cx;
      const persp = 3.2 / (3.2 + z);
      return { x: x * persp, y: y * persp, z: z, scale: persp };
    }

    function draw() {
      if (!visible) { raf = requestAnimationFrame(draw); return; }
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) { raf = requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2 + h * 0.04;

      // grade de chão
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(211,243,74,.10)";
      ctx.lineWidth = 1;
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath();
        ctx.ellipse(0, scale * 1.28, scale * (0.6 + Math.abs(i) * 0.28), scale * 0.16, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // base
      const basePts = [];
      for (let j = 0; j < segs; j++) {
        const a = (j / segs) * Math.PI * 2;
        basePts.push(project({ x: Math.cos(a) * 0.3, y: 1.12, z: Math.sin(a) * 0.3 }));
      }
      ctx.beginPath();
      basePts.forEach((p, i) => {
        const x = cx + p.x * scale;
        const y = cy + p.y * scale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = "rgba(0,0,0,.28)";
      ctx.fill();

      // wireframe do vaso
      for (let i = 0; i <= rings; i++) {
        const ring = points[i];
        if (i % 2 !== 0 && i !== rings) continue;
        ctx.beginPath();
        for (let j = 0; j <= segs; j++) {
          const p = project(ring[j]);
          const x = cx + p.x * scale;
          const y = cy + p.y * scale;
          if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        const depth = i / rings;
        ctx.strokeStyle = "rgba(211,243,74," + (0.16 + depth * 0.34) + ")";
        ctx.lineWidth = (i % 8 === 0 ? 1.5 : 0.8) * dpr;
        ctx.stroke();
      }
      for (let j = 0; j < segs; j += 2) {
        ctx.beginPath();
        for (let i = 0; i <= rings; i++) {
          const p = project(points[i][j]);
          const x = cx + p.x * scale;
          const y = cy + p.y * scale;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(255,255,255,.10)";
        ctx.lineWidth = 0.8 * dpr;
        ctx.stroke();
      }

      // eixo luminoso
      const top = project({ x: 0, y: -1.08, z: 0 });
      const bottom = project({ x: 0, y: 1.08, z: 0 });
      const grad = ctx.createLinearGradient(cx, cy + top.y * scale, cx, cy + bottom.y * scale);
      grad.addColorStop(0, "rgba(211,243,74,.85)");
      grad.addColorStop(0.5, "rgba(211,243,74,.2)");
      grad.addColorStop(1, "rgba(211,243,74,0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath();
      ctx.moveTo(cx + top.x * scale, cy + top.y * scale);
      ctx.lineTo(cx + bottom.x * scale, cy + bottom.y * scale);
      ctx.stroke();

      // label
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,.34)";
      ctx.font = (10 * dpr) + "px 'JetBrains Mono', monospace";
      ctx.fillText("PREVIEW · WIREFRAME", 16 * dpr, 22 * dpr);
      ctx.fillStyle = "rgba(211,243,74,.7)";
      ctx.fillText("VÉRTICE / PARAMETRIC", 16 * dpr, 38 * dpr);
      ctx.restore();

      if (!dragging && !reduce) angleY += velocity;
      raf = requestAnimationFrame(draw);
    }

    function pointerDown(e) {
      dragging = true;
      lastX = e.clientX; lastY = e.clientY;
      canvas.classList.add("is-grabbing");
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    }
    function pointerMove(e) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      angleY += dx * 0.011;
      angleX = clamp(angleX + dy * 0.008, -0.7, 0.7);
    }
    function pointerUp(e) {
      dragging = false;
      canvas.classList.remove("is-grabbing");
      if (e.pointerId != null && canvas.releasePointerCapture) {
        try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      }
    }
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);
    canvas.addEventListener("pointercancel", pointerUp);
    canvas.addEventListener("pointerleave", () => { if (dragging) dragging = false; });

    const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.01 }) : null;
    if (io) io.observe(canvas);
    window.addEventListener("resize", resize);
    resize();
    draw();
    return { destroy() { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); if (io) io.disconnect(); } };
  }
  V.initViewer = initViewer;

  /* ----------------------------- PERSONALIZADO ----------------------------- */
  V.pages.custom = {
    title: "Estúdio de personalização — Vértice 3D",
    description: "Envie seu modelo 3D e receba uma estimativa imediata de impressão com material, preenchimento e acabamento.",
    render() {
      return (
        '<section class="studio-hero">' +
          '<div class="studio-mesh" aria-hidden="true"></div>' +
          '<div class="container">' +
            '<nav class="breadcrumb" aria-label="Você está aqui"><a href="#/">Início</a><span>/</span><span>Estúdio de personalização</span></nav>' +
            '<div class="studio-hero-grid">' +
              '<div>' +
                '<span class="eyebrow">ESTÚDIO · IMPRESSÃO SOB MEDIDA</span>' +
                '<h1>Seu arquivo.<br />Nossa <em>precisão.</em></h1>' +
                '<p>Envie um modelo 3D, ajuste material e acabamento e veja uma estimativa em tempo real. Antes de imprimir, nosso time valida espessuras, tolerâncias e suportes.</p>' +
                '<div class="studio-tags"><span>' + ui.icon("check") + " STL · OBJ · 3MF · STEP</span><span>" + ui.icon("check") + " Análise técnica inclusa</span><span>" + ui.icon("check") + " Resposta em 1 dia útil</span></div>" +
              "</div>" +
              '<div class="studio-viewer-card">' +
                '<canvas id="studioCanvas" aria-label="Pré-visualização 3D ilustrativa de uma peça paramétrica. Arraste para girar."></canvas>' +
                '<div class="viewer-hint">' + ui.icon("rotate") + " Arraste para girar · visualização ilustrativa</div>" +
                '<div class="viewer-badge"><span class="pulse-dot"></span> MOTOR DE PREVIEW</div>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</section>" +

        '<section class="section studio-body">' +
          '<div class="container">' +
            '<form id="quoteForm" class="studio-layout" novalidate>' +
              '<div class="studio-form">' +
                '<div class="studio-block">' +
                  '<div class="block-head"><span class="mono">01 — ARQUIVO</span><h2>Envie seu modelo</h2><p>Aceitamos STL, OBJ, 3MF e STEP. O arquivo fica apenas neste navegador durante a demonstração.</p></div>' +
                  '<label class="dropzone" id="dropzone" for="quoteFile">' +
                    '<input type="file" id="quoteFile" name="file" accept=".stl,.obj,.3mf,.step,.stp" hidden />' +
                    '<span class="drop-icon">' + ui.icon("upload") + "</span>" +
                    '<strong id="dropTitle">Arraste e solte seu arquivo 3D</strong>' +
                    '<span id="dropSub">ou clique para selecionar · até 50 MB</span>' +
                    '<span class="drop-file mono" id="dropFile" hidden></span>' +
                  "</label>" +
                  '<p class="field-hint">' + ui.icon("info") + " Nenhum upload real é realizado neste protótipo. O nome do arquivo é usado apenas para a solicitação de demonstração.</p>" +
                "</div>" +

                '<div class="studio-block">' +
                  '<div class="block-head"><span class="mono">02 — PROJETO</span><h2>Conte sobre a peça</h2></div>' +
                  '<label class="field"><span>Descrição do projeto <em>*</em></span><textarea class="input" name="notes" id="quoteNotes" rows="5" placeholder="Função da peça, ambiente de uso, restrições de montagem, referências…" minlength="20" required></textarea></label>' +
                  '<div class="form-grid form-grid-3">' +
                    '<label class="field"><span>Largura (mm) <em>*</em></span><input class="input" type="number" name="w" id="quoteW" value="90" min="10" max="400" required /></label>' +
                    '<label class="field"><span>Altura (mm) <em>*</em></span><input class="input" type="number" name="h" id="quoteH" value="120" min="10" max="400" required /></label>' +
                    '<label class="field"><span>Profundidade (mm) <em>*</em></span><input class="input" type="number" name="d" id="quoteD" value="90" min="10" max="400" required /></label>' +
                  "</div>" +
                  '<div class="form-grid form-grid-3">' +
                    '<label class="field"><span>Material</span><select class="input" name="material" id="quoteMaterial">' + V.data.materials.map((m) => '<option value="' + m.id + '"' + (m.id === "petg" ? " selected" : "") + ">" + m.name + "</option>").join("") + "</select></label>" +
                    '<label class="field"><span>Cor</span><select class="input" name="color" id="quoteColor">' + V.data.colors.map((c) => '<option value="' + c.id + '"' + (c.id === "grafite" ? " selected" : "") + ">" + c.name + "</option>").join("") + "</select></label>" +
                    '<label class="field"><span>Acabamento</span><select class="input" name="finish" id="quoteFinish">' + V.data.finishing.map((f) => '<option value="' + f.id + '"' + (f.id === "natural" ? " selected" : "") + ">" + f.name + (f.add ? " · +" + money(f.add) : "") + "</option>").join("") + "</select></label>" +
                  "</div>" +
                  '<div class="form-grid form-grid-2">' +
                    '<label class="field"><span>Quantidade</span><input class="input" type="number" name="qty" id="quoteQty" value="1" min="1" max="999" /></label>' +
                    '<label class="field"><span>Preenchimento <strong id="infillLabel">25%</strong></span><input class="range" type="range" name="infill" id="quoteInfill" value="25" min="5" max="100" step="5" /></label>' +
                  "</div>" +
                  '<label class="field"><span>Link ou referência (opcional)</span><input class="input" type="url" name="reference" placeholder="https://drive.google.com/…" /></label>' +
                "</div>" +

                '<div class="studio-block">' +
                  '<div class="block-head"><span class="mono">03 — CONTATO</span><h2>Quem está enviando</h2></div>' +
                  '<div class="form-grid form-grid-2">' +
                    '<label class="field"><span>Nome completo <em>*</em></span><input class="input" name="name" id="quoteName" required minlength="2" autocomplete="name" /></label>' +
                    '<label class="field"><span>E-mail <em>*</em></span><input class="input" type="email" name="email" id="quoteEmail" required autocomplete="email" /></label>' +
                  "</div>" +
                  '<label class="check terms-check"><input type="checkbox" name="consent" required /><span>Autorizo o contato do estúdio sobre esta solicitação e entendo que este é um ambiente de demonstração.</span></label>' +
                  '<p class="form-note" id="quoteNote" role="status"></p>' +
                "</div>" +
              "</div>" +

              '<aside class="studio-aside">' +
                '<div class="estimate-card">' +
                  '<div class="estimate-head"><div><span class="eyebrow">ESTIMATIVA</span><h3>Orçamento instantâneo</h3></div><span class="est-live"><i></i> AO VIVO</span></div>' +
                  '<div class="estimate-total"><span>Total estimado</span><strong id="estimateTotal">R$ 0,00</strong><small id="estimateUnit">— por peça</small></div>' +
                  '<div class="estimate-grid">' +
                    '<div><span class="mono">VOLUME</span><strong id="estimateVolume">—</strong></div>' +
                    '<div><span class="mono">PESO</span><strong id="estimateWeight">—</strong></div>' +
                    '<div><span class="mono">IMPRESSÃO</span><strong id="estimateHours">—</strong></div>' +
                    '<div><span class="mono">MATERIAL</span><strong id="estimateMaterial">—</strong></div>' +
                  "</div>" +
                  '<div class="estimate-breakdown" id="estimateBreakdown"></div>' +
                  '<button class="btn btn-primary btn-block btn-lg" type="submit" id="quoteSubmit">Enviar solicitação ' + ui.icon("arrow") + "</button>" +
                  '<p class="estimate-note">' + ui.icon("shield") + " Estimativa ilustrativa. O valor final é confirmado após análise técnica do arquivo.</p>" +
                "</div>" +
                '<div class="concierge-card"><span class="mono">PREFERE FALAR COM ALGUÉM?</span><p>Nosso time de engenharia pode ajudar a escolher material e revisar o modelo.</p><a href="#/suporte">Abrir um chamado ' + ui.icon("arrowUp") + "</a></div>" +
              "</aside>" +
            "</form>" +

            '<div class="quote-success" id="quoteSuccess" hidden>' +
              '<div class="success-mark">' + ui.icon("check") + "</div>" +
              '<span class="eyebrow">SOLICITAÇÃO REGISTRADA</span>' +
              "<h2>Recebemos seu projeto.</h2>" +
              '<p>Nossa equipe vai analisar a geometria e responder com o orçamento final em até um dia útil. Guarde o protocolo abaixo.</p>' +
              '<div class="protocol"><span class="mono">PROTOCOLO</span><strong id="successProtocol">—</strong><span class="mono" id="successEstimate">—</span></div>' +
              '<div class="success-actions"><a class="btn btn-primary" href="#/conta?tab=personalizados">Acompanhar em Minha conta</a><button class="btn btn-outline" type="button" id="quoteAgain">Enviar outro arquivo</button></div>' +
              '<p class="form-note">' + ui.icon("info") + " Solicitação demonstrativa: nenhum arquivo foi enviado e nenhum orçamento comercial foi gerado.</p>" +
            "</div>" +
          "</div>" +
        "</section>"
      );
    },
    mount(root) {
      const form = root.querySelector("#quoteForm");
      if (!form) return;
      const viewer = initViewer(root.querySelector("#studioCanvas"));
      const fileInput = root.querySelector("#quoteFile");
      const dropzone = root.querySelector("#dropzone");
      const dropTitle = root.querySelector("#dropTitle");
      const dropSub = root.querySelector("#dropSub");
      const dropFile = root.querySelector("#dropFile");
      const infill = root.querySelector("#quoteInfill");
      const infillLabel = root.querySelector("#infillLabel");
      const note = root.querySelector("#quoteNote");
      let selectedFile = null;

      const user = V.store.get().user;
      if (user) {
        root.querySelector("#quoteName").value = user.name;
        root.querySelector("#quoteEmail").value = user.email;
      }

      function readEstimate() {
        return V.calcEstimate({
          w: Number(root.querySelector("#quoteW").value),
          h: Number(root.querySelector("#quoteH").value),
          d: Number(root.querySelector("#quoteD").value),
          materialId: root.querySelector("#quoteMaterial").value,
          finishId: root.querySelector("#quoteFinish").value,
          qty: Number(root.querySelector("#quoteQty").value),
          infill: Number(infill.value)
        });
      }

      function updateEstimate() {
        const est = readEstimate();
        infillLabel.textContent = infill.value + "%";
        root.querySelector("#estimateTotal").textContent = money(est.total);
        root.querySelector("#estimateUnit").textContent = est.qty > 1 ? money(est.unit) + " por peça · " + est.qty + " peças" : "para 1 peça";
        root.querySelector("#estimateVolume").textContent = est.volume.toFixed(0) + " cm³";
        root.querySelector("#estimateWeight").textContent = Math.round(est.weight) + " g";
        root.querySelector("#estimateHours").textContent = est.hours.toFixed(1).replace(".", ",") + " h";
        root.querySelector("#estimateMaterial").textContent = est.material.short;
        root.querySelector("#estimateBreakdown").innerHTML =
          '<div><span>Base de setup</span><span>' + money(est.base) + "</span></div>" +
          '<div><span>Material (' + est.material.short + ")</span><span>" + money(est.materialCost) + "</span></div>" +
          '<div><span>Tempo de máquina</span><span>' + money(est.machine) + "</span></div>" +
          '<div><span>Acabamento · ' + est.finishName + "</span><span>" + (est.finish ? money(est.finish) : "incluso") + "</span></div>" +
          '<div class="breakdown-note"><span>Preenchimento ' + est.infill + "% · volume útil " + est.solid.toFixed(0) + " cm³</span></div>";
      }

      ["#quoteW", "#quoteH", "#quoteD", "#quoteMaterial", "#quoteColor", "#quoteFinish", "#quoteQty", "#quoteInfill"].forEach((sel) => {
        const el = root.querySelector(sel);
        el.addEventListener("input", updateEstimate);
        el.addEventListener("change", updateEstimate);
      });

      function setFile(file) {
        if (!file) return;
        if (file.size > 50 * 1024 * 1024) {
          ui.toast("O arquivo excede 50 MB. Selecione um modelo menor.", "error");
          return;
        }
        selectedFile = file;
        dropTitle.textContent = "Arquivo selecionado";
        dropSub.textContent = "Clique para trocar o modelo";
        dropFile.hidden = false;
        dropFile.textContent = file.name + " · " + (file.size / 1024 / 1024).toFixed(2).replace(".", ",") + " MB";
        dropzone.classList.add("has-file");
        ui.toast("Arquivo anexado localmente (demonstração).");
      }

      fileInput.addEventListener("change", () => setFile(fileInput.files[0]));
      ["dragenter", "dragover"].forEach((ev) => dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.add("is-drag");
      }));
      ["dragleave", "drop"].forEach((ev) => dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-drag");
      }));
      dropzone.addEventListener("drop", (e) => {
        if (e.dataTransfer.files && e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const est = readEstimate();
        const data = new FormData(form);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const notes = String(data.get("notes") || "").trim();
        const consent = data.get("consent");
        let error = "";
        if (!selectedFile && notes.length < 20) error = "Anexe um arquivo 3D ou descreva o projeto com pelo menos 20 caracteres.";
        else if (!name || name.length < 2) error = "Informe seu nome completo.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = "Informe um e-mail válido.";
        else if (!consent) error = "É necessário autorizar o contato sobre a solicitação.";
        if (error) {
          note.textContent = error;
          note.className = "form-note is-error";
          note.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        const color = V.data.colorById(String(data.get("color")));
        const quote = V.store.createQuote({
          name, email, notes,
          fileName: selectedFile ? selectedFile.name : "sem-arquivo",
          fileSize: selectedFile ? selectedFile.size : 0,
          material: est.material.name,
          materialId: est.material.id,
          color: color.name,
          qty: est.qty,
          dims: String(data.get("w")) + " × " + String(data.get("h")) + " × " + String(data.get("d")) + " mm",
          infill: est.infill,
          finish: est.finishName,
          estimate: est.total,
          reference: String(data.get("reference") || "")
        });
        root.querySelector("#successProtocol").textContent = quote.id;
        root.querySelector("#successEstimate").textContent = money(est.total) + " estimados";
        form.hidden = true;
        const success = root.querySelector("#quoteSuccess");
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "start" });
        ui.toast("Solicitação registrada. Protocolo " + quote.id + ".");
      });

      const again = root.querySelector("#quoteAgain");
      if (again) again.addEventListener("click", () => {
        form.hidden = false;
        root.querySelector("#quoteSuccess").hidden = true;
        form.reset();
        selectedFile = null;
        dropTitle.textContent = "Arraste e solte seu arquivo 3D";
        dropSub.textContent = "ou clique para selecionar · até 50 MB";
        dropFile.hidden = true;
        dropzone.classList.remove("has-file");
        updateEstimate();
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      updateEstimate();
      window.addEventListener("hashchange", () => { if (viewer) viewer.destroy(); }, { once: true });
    }
  };

  /* -------------------------------- CHECKOUT ------------------------------- */
  const PAYMENT_LABELS = {
    pix: "PIX",
    card: "Cartão de crédito (teste)",
    debit: "Cartão de débito (teste)",
    mercadopago: "Mercado Pago",
    stripe: "Stripe"
  };

  V.pages.checkout = {
    title: "Checkout — Vértice 3D",
    render() {
      const lines = V.store.cartLines();
      if (!lines.length) {
        return '<section class="section"><div class="container">' +
          ui.emptyState("bag", "Seu carrinho está vazio", "Explore o catálogo e adicione uma peça para continuar.", '<a class="btn btn-primary" href="#/loja">Explorar catálogo</a>') +
          "</div></section>";
      }
      return (
        '<section class="checkout-page">' +
          '<div class="container">' +
            '<nav class="breadcrumb" aria-label="Você está aqui"><a href="#/">Início</a><span>/</span><a href="#/loja">Catálogo</a><span>/</span><span>Checkout</span></nav>' +
            '<div class="checkout-top"><div><span class="eyebrow">FINALIZAR PEDIDO</span><h1>Checkout</h1></div><span class="checkout-secure">' + ui.icon("lock") + " Ambiente de teste — nenhuma cobrança real</span></div>" +
            '<div class="checkout-steps" id="checkoutSteps"></div>' +
            '<div class="checkout-layout">' +
              '<div class="checkout-left" id="checkoutLeft"></div>' +
              '<aside class="checkout-summary" id="checkoutSummary" aria-label="Resumo do pedido"></aside>' +
            "</div>" +
          "</div>" +
        "</section>"
      );
    },
    mount(root) {
      const lines = V.store.cartLines();
      if (!lines.length) return;
      const data = {
        name: "", email: "", cpf: "", phone: "",
        cep: "", address: "", number: "", complement: "", district: "", city: "", state: "",
        saveAddress: true
      };
      const user = V.store.get().user;
      const defaultAddress = V.store.get().addresses.find((a) => a.isDefault) || V.store.get().addresses[0];
      if (user) { data.name = user.name; data.email = user.email; }
      if (defaultAddress) Object.assign(data, {
        cep: defaultAddress.cep, address: defaultAddress.address, number: defaultAddress.number,
        complement: defaultAddress.complement, district: defaultAddress.district,
        city: defaultAddress.city, state: defaultAddress.state
      });
      let step = 0;
      let payment = "pix";
      let cardData = { name: "", number: "", expiry: "", cvv: "" };
      const steps = ["Identificação", "Entrega", "Pagamento", "Revisão"];
      const left = root.querySelector("#checkoutLeft");
      const summaryEl = root.querySelector("#checkoutSummary");
      const stepsEl = root.querySelector("#checkoutSteps");

      function paintStep() {
        stepsEl.innerHTML = ui.stepper(step, steps);
        if (step === 0) left.innerHTML = stepIdentity();
        else if (step === 1) left.innerHTML = stepDelivery();
        else if (step === 2) left.innerHTML = stepPayment();
        else left.innerHTML = stepReview();
        bindStep();
        ui.mountIcons(left);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function stepIdentity() {
        return '<div class="checkout-card">' +
          '<div class="card-head"><span class="mono">ETAPA 01</span><h2>Identificação</h2><p>Usamos seus dados apenas para processar este pedido de demonstração.</p></div>' +
          '<form id="formIdentity" novalidate>' +
            '<div class="form-grid form-grid-2">' +
              '<label class="field"><span>Nome completo <em>*</em></span><input class="input" name="name" value="' + ui.esc(data.name) + '" required autocomplete="name" /></label>' +
              '<label class="field"><span>E-mail <em>*</em></span><input class="input" type="email" name="email" value="' + ui.esc(data.email) + '" required autocomplete="email" /></label>' +
            "</div>" +
            '<div class="form-grid form-grid-2">' +
              '<label class="field"><span>CPF <em>*</em></span><input class="input" name="cpf" inputmode="numeric" data-mask="cpf" placeholder="000.000.000-00" required value="' + ui.esc(data.cpf) + '" /></label>' +
              '<label class="field"><span>Telefone <em>*</em></span><input class="input" name="phone" inputmode="tel" data-mask="phone" placeholder="(21) 90000-0000" required value="' + ui.esc(data.phone) + '" /></label>' +
            "</div>" +
            (user ? '<div class="notice">' + ui.icon("user") + " Você está comprando como <strong>" + ui.esc(user.name) + "</strong>.</div>" : '<div class="notice">' + ui.icon("info") + " Você pode continuar sem conta. Para acompanhar o pedido depois, <a href=\"#/entrar?next=checkout\">entre na sua conta</a>.</div>") +
            '<p class="form-note" id="formNote" role="status"></p>' +
            '<div class="step-actions"><a class="btn btn-ghost" href="#/loja">Continuar comprando</a><button class="btn btn-primary" type="submit">Continuar para entrega ' + ui.icon("arrow") + "</button></div>" +
          "</form></div>";
      }

      function stepDelivery() {
        return '<div class="checkout-card">' +
          '<div class="card-head"><span class="mono">ETAPA 02</span><h2>Entrega</h2><p>Informe o endereço e escolha como quer receber.</p></div>' +
          '<form id="formDelivery" novalidate>' +
            '<div class="form-grid form-grid-3">' +
              '<label class="field"><span>CEP <em>*</em></span><input class="input" name="cep" inputmode="numeric" data-mask="cep" placeholder="00000-000" required value="' + ui.esc(data.cep) + '" /></label>' +
              '<label class="field span-2"><span>Endereço <em>*</em></span><input class="input" name="address" placeholder="Rua, avenida…" required value="' + ui.esc(data.address) + '" /></label>' +
            "</div>" +
            '<div class="form-grid form-grid-3">' +
              '<label class="field"><span>Número <em>*</em></span><input class="input" name="number" required value="' + ui.esc(data.number) + '" /></label>' +
              '<label class="field"><span>Complemento</span><input class="input" name="complement" value="' + ui.esc(data.complement) + '" /></label>' +
              '<label class="field"><span>Bairro <em>*</em></span><input class="input" name="district" required value="' + ui.esc(data.district) + '" /></label>' +
            "</div>" +
            '<div class="form-grid form-grid-2">' +
              '<label class="field"><span>Cidade <em>*</em></span><input class="input" name="city" required value="' + ui.esc(data.city) + '" /></label>' +
              '<label class="field"><span>Estado <em>*</em></span><input class="input" name="state" maxlength="2" placeholder="RJ" required value="' + ui.esc(data.state) + '" /></label>' +
            "</div>" +
            '<fieldset class="ship-options"><legend>Método de envio</legend>' +
              V.data.shippingOptions.map((opt) => {
                const checked = V.store.get().shippingId === opt.id;
                return '<label class="ship-option' + (checked ? " is-selected" : "") + '"><input type="radio" name="shipping" value="' + opt.id + '"' + (checked ? " checked" : "") + ' /><span class="ship-radio"></span><span class="ship-info"><strong>' + opt.name + '</strong><small>' + opt.note + " · " + opt.days + "</small></span><span class=\"ship-price\">" + (opt.price ? money(opt.price) : "Grátis") + "</span></label>";
              }).join("") +
            "</fieldset>" +
            (user ? '<label class="check terms-check"><input type="checkbox" name="saveAddress"' + (data.saveAddress ? " checked" : "") + " /><span>Salvar este endereço na minha conta</span></label>" : "") +
            '<p class="form-note" id="formNote" role="status"></p>' +
            '<div class="step-actions"><button class="btn btn-ghost" type="button" data-back>Voltar</button><button class="btn btn-primary" type="submit">Continuar para pagamento ' + ui.icon("arrow") + "</button></div>" +
          "</form></div>";
      }

      function stepPayment() {
        const methods = [
          { id: "pix", name: "PIX", note: "Aprovação em segundos no ambiente real", icon: "pix", enabled: true },
          { id: "card", name: "Cartão de crédito", note: "Até 3× sem juros · simulação", icon: "card", enabled: true },
          { id: "debit", name: "Cartão de débito", note: "Disponível quando o gateway suportar", icon: "card", enabled: false },
          { id: "mercadopago", name: "Mercado Pago", note: "Integração não configurada neste protótipo", icon: "message", enabled: false },
          { id: "stripe", name: "Stripe", note: "Integração não configurada neste protótipo", icon: "card", enabled: false }
        ];
        return '<div class="checkout-card">' +
          '<div class="card-head"><span class="mono">ETAPA 03</span><h2>Pagamento</h2><p>Este checkout opera em modo de teste. Nenhum valor será cobrado.</p></div>' +
          '<form id="formPayment" novalidate>' +
            '<div class="pay-methods">' + methods.map((m) =>
              '<label class="pay-method' + (payment === m.id ? " is-selected" : "") + (m.enabled ? "" : " is-disabled") + '">' +
                '<input type="radio" name="payment" value="' + m.id + '"' + (payment === m.id ? " checked" : "") + (m.enabled ? "" : " disabled") + ' />' +
                '<span class="pay-icon">' + ui.icon(m.icon) + '</span><span class="pay-info"><strong>' + m.name + "</strong><small>" + m.note + "</small></span>" +
                (m.enabled ? '<span class="pay-check">' + ui.icon("check") + "</span>" : '<span class="status status-warn">Em breve</span>') +
              "</label>").join("") +
            "</div>" +
            '<div class="pay-detail" id="payDetail">' + payDetailHTML(payment) + "</div>" +
            '<p class="form-note" id="formNote" role="status"></p>' +
            '<div class="step-actions"><button class="btn btn-ghost" type="button" data-back>Voltar</button><button class="btn btn-primary" type="submit">Revisar pedido ' + ui.icon("arrow") + "</button></div>" +
          "</form></div>";
      }

      function payDetailHTML(method) {
        if (method === "pix") {
          return '<div class="pix-box">' + pixQR() + '<div><strong>PIX · ambiente de teste</strong><p>Um QR Code real seria gerado pelo gateway após a criação do pedido. Este código é meramente ilustrativo.</p><span class="status status-warn">' + ui.icon("info") + " Sem cobrança</span></div></div>";
        }
        if (method === "card") {
          return '<div class="card-fields">' +
            '<div class="test-banner">' + ui.icon("info") + " Use dados fictícios. Cartão de teste: <code>4242 4242 4242 4242</code> · validade futura · CVV 123.</div>" +
            '<label class="field"><span>Nome no cartão <em>*</em></span><input class="input" name="cardName" autocomplete="cc-name" required value="' + ui.esc(cardData.name) + '" /></label>' +
            '<label class="field"><span>Número do cartão <em>*</em></span><input class="input" name="cardNumber" inputmode="numeric" data-mask="card" autocomplete="cc-number" placeholder="0000 0000 0000 0000" required value="' + ui.esc(cardData.number) + '" /></label>' +
            '<div class="form-grid form-grid-2"><label class="field"><span>Validade <em>*</em></span><input class="input" name="cardExpiry" data-mask="expiry" placeholder="MM/AA" maxlength="5" required value="' + ui.esc(cardData.expiry) + '" /></label>' +
            '<label class="field"><span>CVV <em>*</em></span><input class="input" name="cardCvv" inputmode="numeric" data-mask="cvv" placeholder="123" maxlength="4" required value="' + ui.esc(cardData.cvv) + '" /></label></div>' +
            '<p class="field-hint">' + ui.icon("lock") + " Os dados não são enviados a nenhum servidor neste protótipo; permanecem apenas na memória da página.</p>" +
          "</div>";
        }
        return '<div class="notice">' + ui.icon("info") + " Selecione um método disponível para continuar.</div>";
      }

      function stepReview() {
        return '<div class="checkout-card">' +
          '<div class="card-head"><span class="mono">ETAPA 04</span><h2>Revisão do pedido</h2><p>Confira os dados antes de registrar o pedido de demonstração.</p></div>' +
          '<form id="formReview" novalidate>' +
            '<div class="review-blocks">' +
              '<div class="review-block"><div class="rb-head"><span class="mono">CONTATO</span><button class="link-btn" type="button" data-edit="0">Editar</button></div><strong>' + ui.esc(data.name) + "</strong><span>" + ui.esc(data.email) + "</span><span>" + ui.esc(data.cpf) + " · " + ui.esc(data.phone) + "</span></div>" +
              '<div class="review-block"><div class="rb-head"><span class="mono">ENTREGA</span><button class="link-btn" type="button" data-edit="1">Editar</button></div><strong>' + ui.esc(V.store.shippingOption().name) + "</strong><span>" + ui.esc(data.address) + ", " + ui.esc(data.number) + (data.complement ? " · " + ui.esc(data.complement) : "") + "</span><span>" + ui.esc(data.district) + " — " + ui.esc(data.city) + "/" + ui.esc(data.state) + " · CEP " + ui.esc(data.cep) + "</span></div>" +
              '<div class="review-block"><div class="rb-head"><span class="mono">PAGAMENTO</span><button class="link-btn" type="button" data-edit="2">Editar</button></div><strong>' + PAYMENT_LABELS[payment] + '</strong><span class="status status-warn">Processamento em ambiente de teste</span><span class="review-warn">' + ui.icon("info") + " Nenhuma cobrança será realizada. O pedido ficará com status de teste.</span></div>" +
            "</div>" +
            '<label class="check terms-check"><input type="checkbox" name="terms" required /><span>Declaro que revisei os dados e entendo que este é um pedido de demonstração, sem validade comercial.</span></label>' +
            '<p class="form-note" id="formNote" role="status"></p>' +
            '<div class="step-actions"><button class="btn btn-ghost" type="button" data-back>Voltar</button><button class="btn btn-primary btn-lg" type="submit">' + ui.icon("lock") + " Registrar pedido de teste</button></div>" +
          "</form></div>";
      }

      function bindStep() {
        const note = left.querySelector("#formNote");
        left.querySelectorAll("[data-back]").forEach((btn) => btn.addEventListener("click", () => { step = Math.max(0, step - 1); paintStep(); }));
        left.querySelectorAll("[data-edit]").forEach((btn) => btn.addEventListener("click", () => { step = Number(btn.dataset.edit); paintStep(); }));

        if (step === 0) {
          bindMasks(left);
          left.querySelector("#formIdentity").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = String(fd.get("name") || "").trim();
            const email = String(fd.get("email") || "").trim();
            const cpf = String(fd.get("cpf") || "").replace(/\D/g, "");
            const phone = String(fd.get("phone") || "").replace(/\D/g, "");
            let error = "";
            if (name.length < 3) error = "Informe seu nome completo.";
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = "Informe um e-mail válido.";
            else if (cpf.length !== 11) error = "CPF inválido — informe os 11 dígitos.";
            else if (phone.length < 10) error = "Telefone inválido — inclua DDD.";
            if (error) { note.textContent = error; note.className = "form-note is-error"; return; }
            Object.assign(data, { name, email, cpf: String(fd.get("cpf")), phone: String(fd.get("phone")) });
            step = 1; paintStep();
          });
        }

        if (step === 1) {
          bindMasks(left);
          const form = left.querySelector("#formDelivery");
          left.querySelectorAll("input[name='shipping']").forEach((radio) => radio.addEventListener("change", () => {
            V.store.setShipping(radio.value);
            left.querySelectorAll(".ship-option").forEach((el) => el.classList.toggle("is-selected", el.querySelector("input").checked));
            renderSummary();
          }));
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(form);
            const cep = String(fd.get("cep") || "").replace(/\D/g, "");
            const state = String(fd.get("state") || "").trim().toUpperCase();
            let error = "";
            if (cep.length !== 8) error = "CEP inválido — informe os 8 dígitos.";
            else if (!String(fd.get("address") || "").trim()) error = "Informe o endereço.";
            else if (!String(fd.get("number") || "").trim()) error = "Informe o número.";
            else if (!String(fd.get("district") || "").trim()) error = "Informe o bairro.";
            else if (!String(fd.get("city") || "").trim()) error = "Informe a cidade.";
            else if (state.length !== 2) error = "UF inválida — use duas letras.";
            if (error) { note.textContent = error; note.className = "form-note is-error"; return; }
            Object.assign(data, {
              cep: String(fd.get("cep")), address: String(fd.get("address")), number: String(fd.get("number")),
              complement: String(fd.get("complement") || ""), district: String(fd.get("district")),
              city: String(fd.get("city")), state, saveAddress: !!fd.get("saveAddress")
            });
            if (user && data.saveAddress && V.store.get().addresses.length < 4) {
              const exists = V.store.get().addresses.some((a) => a.cep === data.cep && a.number === data.number);
              if (!exists) V.store.addAddress({ label: "Endereço de entrega", cep: data.cep, address: data.address, number: data.number, complement: data.complement, district: data.district, city: data.city, state: data.state });
            }
            step = 2; paintStep();
          });
        }

        if (step === 2) {
          bindMasks(left);
          const form = left.querySelector("#formPayment");
          left.querySelectorAll("input[name='payment']").forEach((radio) => radio.addEventListener("change", () => {
            payment = radio.value;
            left.querySelectorAll(".pay-method").forEach((el) => el.classList.toggle("is-selected", el.querySelector("input").checked));
            left.querySelector("#payDetail").innerHTML = payDetailHTML(payment);
            bindMasks(left);
            bindCardCapture();
          }));
          bindCardCapture();
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const selected = form.querySelector("input[name='payment']:checked");
            if (!selected) { note.textContent = "Selecione um método de pagamento."; note.className = "form-note is-error"; return; }
            if (payment === "card") {
              const fd = new FormData(form);
              const number = String(fd.get("cardNumber") || "").replace(/\D/g, "");
              const name = String(fd.get("cardName") || "").trim();
              const expiry = String(fd.get("cardExpiry") || "");
              const cvv = String(fd.get("cardCvv") || "");
              let error = "";
              if (name.length < 3) error = "Informe o nome impresso no cartão.";
              else if (!luhn(number)) error = "Número de cartão inválido. Use 4242 4242 4242 4242 para testar.";
              else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) error = "Validade inválida — use MM/AA.";
              else if (cvv.length < 3) error = "CVV inválido.";
              if (error) { note.textContent = error; note.className = "form-note is-error"; return; }
              cardData = { name, number, expiry, cvv };
            }
            step = 3; paintStep();
          });
        }

        if (step === 3) {
          const form = left.querySelector("#formReview");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(form);
            if (!fd.get("terms")) {
              note.textContent = "É necessário confirmar que revisou o pedido de demonstração.";
              note.className = "form-note is-error";
              return;
            }
            const totals = V.store.totals();
            const address = V.store.shippingOption().id === "retirada"
              ? "Retirada no estúdio — Botafogo, Rio de Janeiro / RJ"
              : data.address + ", " + data.number + (data.complement ? " — " + data.complement : "") + " · " + data.district + ", " + data.city + "/" + data.state + " · CEP " + data.cep;
            const order = V.store.createOrder({
              name: data.name,
              email: data.email,
              totals,
              shippingName: V.store.shippingOption().name,
              payment: PAYMENT_LABELS[payment],
              paymentStatus: payment === "card" ? "processando_teste" : "aguardando_teste",
              address
            });
            ui.toast("Pedido de demonstração registrado. Nenhuma cobrança realizada.");
            location.hash = "#/pedido/" + order.id;
          });
        }
      }

      function bindCardCapture() {
        const fd = left.querySelector("#payDetail");
        if (!fd) return;
        fd.querySelectorAll("input").forEach((input) => input.addEventListener("input", () => {
          cardData.name = fd.querySelector("[name='cardName']") ? fd.querySelector("[name='cardName']").value : cardData.name;
          cardData.number = fd.querySelector("[name='cardNumber']") ? fd.querySelector("[name='cardNumber']").value : cardData.number;
          cardData.expiry = fd.querySelector("[name='cardExpiry']") ? fd.querySelector("[name='cardExpiry']").value : cardData.expiry;
          cardData.cvv = fd.querySelector("[name='cardCvv']") ? fd.querySelector("[name='cardCvv']").value : cardData.cvv;
        }));
      }

      function renderSummary() {
        const totals = V.store.totals();
        const linesNow = V.store.cartLines();
        summaryEl.innerHTML =
          '<div class="summary-head"><span class="eyebrow">SEU PEDIDO</span><span class="mono">' + linesNow.reduce((n, l) => n + l.item.qty, 0) + " ITENS</span></div>" +
          '<div class="summary-lines">' + linesNow.map((line) =>
            '<div class="summary-line">' +
              '<div class="summary-art">' + V.art.product(line.product.kind, line.product.palette) + "</div>" +
              '<div class="summary-info"><strong>' + ui.esc(line.name) + "</strong><span>" + ui.esc(line.color) + " · " + ui.esc(line.material) + '</span><div class="summary-qty"><button type="button" data-sum-minus="' + line.key + '" aria-label="Diminuir">' + ui.icon("minus") + "</button><span>" + line.item.qty + '</span><button type="button" data-sum-plus="' + line.key + '" aria-label="Aumentar">' + ui.icon("plus") + '</button><button type="button" class="sum-remove" data-sum-remove="' + line.key + '" aria-label="Remover">' + ui.icon("trash") + "</button></div></div>" +
              '<strong class="summary-price">' + money(line.total) + "</strong>" +
            "</div>").join("") + "</div>" +
          '<form class="coupon-form" id="couponForm"><label class="sr-only" for="couponInput">Cupom de desconto</label><input class="input input-sm" id="couponInput" placeholder="Cupom de desconto" value="' + (totals.coupon ? totals.coupon.code : "") + '" ' + (totals.coupon ? "disabled" : "") + ' /><button class="btn btn-outline btn-sm" type="submit">' + (totals.coupon ? "Remover" : "Aplicar") + "</button></form>" +
          (totals.coupon ? '<p class="coupon-ok">' + ui.icon("check") + " " + ui.esc(totals.coupon.label) + "</p>" : '<p class="coupon-hint">Experimente <button type="button" class="link-btn" data-coupon-demo="VERTICE10">VERTICE10</button></p>') +
          '<div class="summary-totals">' +
            "<div><span>Subtotal</span><span>" + money(totals.subtotal) + "</span></div>" +
            (totals.discount ? '<div class="discount-row"><span>Desconto</span><span>− ' + money(totals.discount) + "</span></div>" : "") +
            '<div><span>Frete · ' + ui.esc(V.store.shippingOption().name) + "</span><span>" + (totals.shipping ? money(totals.shipping) : "Grátis") + "</span></div>" +
            '<div class="grand-total"><span>Total</span><strong>' + money(totals.total) + "</strong></div>" +
          "</div>" +
          '<p class="summary-note">' + ui.icon("lock") + " Pagamento em ambiente de teste. Nenhuma cobrança será efetuada.</p>";

        summaryEl.querySelectorAll("[data-sum-plus]").forEach((b) => b.addEventListener("click", () => {
          const line = V.store.cartLines().find((l) => l.key === b.dataset.sumPlus);
          if (line) { V.store.updateQty(line.key, line.item.qty + 1); renderSummary(); }
        }));
        summaryEl.querySelectorAll("[data-sum-minus]").forEach((b) => b.addEventListener("click", () => {
          const line = V.store.cartLines().find((l) => l.key === b.dataset.sumMinus);
          if (line) { V.store.updateQty(line.key, line.item.qty - 1); renderSummary(); }
        }));
        summaryEl.querySelectorAll("[data-sum-remove]").forEach((b) => b.addEventListener("click", () => {
          V.store.removeItem(b.dataset.sumRemove);
          if (!V.store.cartLines().length) { location.hash = "#/checkout"; }
          renderSummary();
        }));
        const couponForm = summaryEl.querySelector("#couponForm");
        if (couponForm) couponForm.addEventListener("submit", (e) => {
          e.preventDefault();
          if (totals.coupon) {
            V.store.removeCoupon();
            ui.toast("Cupom removido.");
          } else {
            const res = V.store.applyCoupon(summaryEl.querySelector("#couponInput").value);
            ui.toast(res.message, res.ok ? "success" : "error");
          }
          renderSummary();
        });
        const demoCoupon = summaryEl.querySelector("[data-coupon-demo]");
        if (demoCoupon) demoCoupon.addEventListener("click", () => {
          const res = V.store.applyCoupon("VERTICE10");
          ui.toast(res.message, res.ok ? "success" : "error");
          renderSummary();
        });
      }

      renderSummary();
      paintStep();
    }
  };

  /* --------------------------- CONFIRMAÇÃO DE PEDIDO ------------------------ */
  V.pages.order = {
    title: "Pedido — Vértice 3D",
    render(params) {
      const order = V.store.orderById(params.id);
      if (!order) {
        return '<section class="section"><div class="container">' +
          ui.emptyState("box", "Pedido não encontrado", "Verifique o link ou acesse sua conta para ver seus pedidos.", '<a class="btn btn-primary" href="#/conta?tab=pedidos">Meus pedidos</a>') +
          "</div></section>";
      }
      const firstStage = V.data.timeline[order.stage] || V.data.timeline[0];
      return (
        '<section class="order-page">' +
          '<div class="container order-container">' +
            '<div class="order-hero">' +
              '<div class="success-mark">' + ui.icon("check") + "</div>" +
              '<span class="eyebrow">PEDIDO REGISTRADO</span>' +
              '<h1>Obrigado, ' + ui.esc(order.customer.name.split(" ")[0]) + ".</h1>" +
              "<p>Seu pedido de demonstração foi criado. Nenhum pagamento real foi processado. O status abaixo é ilustrativo.</p>" +
              '<div class="order-protocol"><div><span class="mono">PEDIDO</span><strong>' + order.id + '</strong></div><div><span class="mono">TOTAL</span><strong>' + money(order.total) + '</strong></div><div><span class="mono">CRIADO EM</span><strong>' + ui.dateShort(order.createdAt) + "</strong></div></div>" +
              '<div class="test-status">' + ui.icon("info") + " <strong>Pagamento em ambiente de teste</strong> — status atual: " + ui.statusBadge(order.paymentStatus) + "</div>" +
            "</div>" +
            '<div class="order-layout">' +
              '<div class="order-main">' +
                '<div class="order-card">' +
                  '<div class="oc-head"><div><span class="mono">ACOMPANHAMENTO</span><h2>' + firstStage.label + '</h2></div><span class="status status-warn">Demonstração</span></div>' +
                  ui.timelineHTML(order) +
                  '<p class="order-note">' + ui.icon("info") + " A linha do tempo é uma simulação visual. Em produção, cada etapa seria atualizada pelo estúdio.</p>" +
                "</div>" +
                '<div class="order-card">' +
                  '<div class="oc-head"><div><span class="mono">ITENS</span><h2>O que você pediu</h2></div></div>' +
                  '<div class="order-items">' + order.items.map((item) =>
                    '<div class="order-item"><div class="summary-art">' + V.art.product(item.art, item.palette) + '</div><div class="summary-info"><strong>' + ui.esc(item.name) + "</strong><span>" + ui.esc(item.color) + " · " + ui.esc(item.material) + ' · ' + ui.esc(item.size || "Único") + '</span><span class="mono">QTD ' + item.qty + '</span></div><strong>' + money(item.price * item.qty) + "</strong></div>"
                  ).join("") + "</div>" +
                "</div>" +
              "</div>" +
              '<aside class="order-side">' +
                '<div class="order-card">' +
                  '<span class="mono">RESUMO</span>' +
                  '<div class="summary-totals order-totals"><div><span>Subtotal</span><span>' + money(order.subtotal) + '</span></div><div><span>Frete</span><span>' + (order.shipping ? money(order.shipping) : "Grátis") + '</span></div>' + (order.discount ? '<div class="discount-row"><span>Desconto</span><span>− ' + money(order.discount) + '</span></div>' : "") + '<div class="grand-total"><span>Total</span><strong>' + money(order.total) + "</strong></div></div>" +
                  '<div class="order-meta"><div><span class="mono">PAGAMENTO</span><strong>' + ui.esc(order.payment) + "</strong></div><div><span class=\"mono\">ENTREGA</span><strong>" + ui.esc(order.shippingMethod) + "</strong></div><div><span class=\"mono\">ENDEREÇO</span><strong>" + ui.esc(order.address) + "</strong></div></div>" +
                "</div>" +
                '<div class="order-card order-support"><span class="mono">PRECISA DE AJUDA?</span><p>Fale com o estúdio sobre este pedido.</p><a class="btn btn-outline btn-block" href="#/suporte">Abrir suporte</a></div>' +
              "</aside>" +
            "</div>" +
            '<div class="order-actions"><a class="btn btn-primary" href="#/conta?tab=pedidos">Acompanhar pedidos</a><a class="btn btn-ghost" href="#/loja">Continuar comprando</a></div>' +
          "</div>" +
        "</section>"
      );
    }
  };

  /* --------------------------------- helpers ------------------------------- */
  function bindMasks(root) {
    root.querySelectorAll("[data-mask]").forEach((input) => {
      if (input.dataset.masked) return;
      input.dataset.masked = "1";
      input.addEventListener("input", () => {
        const mask = input.dataset.mask;
        let digits = input.value.replace(/\D/g, "");
        if (mask === "cpf") {
          digits = digits.slice(0, 11);
          input.value = digits.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        } else if (mask === "phone") {
          digits = digits.slice(0, 11);
          input.value = digits.length > 10
            ? digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3")
            : digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
        } else if (mask === "cep") {
          digits = digits.slice(0, 8);
          input.value = digits.replace(/(\d{5})(\d{0,3})/, "$1-$2");
        } else if (mask === "card") {
          digits = digits.slice(0, 19);
          input.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
        } else if (mask === "expiry") {
          digits = digits.slice(0, 4);
          input.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
        } else if (mask === "cvv") {
          input.value = digits.slice(0, 4);
        }
      });
    });
  }

  function luhn(number) {
    if (!number || number.length < 13) return false;
    let sum = 0;
    let alternate = false;
    for (let i = number.length - 1; i >= 0; i--) {
      let n = Number(number[i]);
      if (alternate) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
      alternate = !alternate;
    }
    return sum % 10 === 0;
  }

  function pixQR() {
    const size = 21;
    let seed = 20261204;
    function rand() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    const cells = [];
    function finder(x, y) {
      for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
        const border = i === 0 || i === 6 || j === 0 || j === 6;
        const inner = i >= 2 && i <= 4 && j >= 2 && j <= 4;
        if (border || inner) cells.push([x + i, y + j]);
      }
    }
    finder(0, 0); finder(14, 0); finder(0, 14);
    for (let x = 0; x < size; x++) for (let y = 0; y < size; y++) {
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      if (rand() > 0.55) cells.push([x, y]);
    }
    const rects = cells.map(([x, y]) => '<rect x="' + (x * 7) + '" y="' + (y * 7) + '" width="7" height="7" />').join("");
    return '<div class="pix-qr" aria-label="QR Code ilustrativo de demonstração"><svg viewBox="0 0 147 147" fill="#101112" role="img" aria-hidden="true"><rect width="147" height="147" fill="#f3f1e9"/>' + rects + "</svg><span class=\"mono\">QR ILUSTRATIVO</span></div>";
  }
})();
