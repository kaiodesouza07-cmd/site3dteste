/* Vértice 3D — dados de demonstração centralizados */
(function () {
  "use strict";
  window.V = window.V || {};

  const categories = [
    { id: "decor", name: "Decoração", tagline: "Formas que habitam o espaço", kind: "vase" },
    { id: "iluminacao", name: "Iluminação", tagline: "Luz desenhada em camadas", kind: "lamp" },
    { id: "escritorio", name: "Escritório", tagline: "Organização com intenção", kind: "organizer" },
    { id: "arte", name: "Arte & Colecionáveis", tagline: "Edições de pequena escala", kind: "sculpt" },
    { id: "tecnologia", name: "Tecnologia", tagline: "Peças técnicas e funcionais", kind: "drone" },
    { id: "utilidades", name: "Utilidades", tagline: "Soluções para o cotidiano", kind: "hook" }
  ];

  const materials = [
    { id: "pla", name: "PLA Premium", short: "PLA", note: "Acabamento fosco, ideal para decoração", surcharge: 0, rate: 0.42, density: 1.24, speed: 14 },
    { id: "pla-rec", name: "PLA Reciclado", short: "PLA-R", note: "Filamento de fonte circular", surcharge: 0, rate: 0.38, density: 1.24, speed: 14 },
    { id: "petg", name: "PETG", short: "PETG", note: "Resistência química e mecânica", surcharge: 15, rate: 0.52, density: 1.27, speed: 12 },
    { id: "abs", name: "ABS", short: "ABS", note: "Alta tolerância térmica", surcharge: 10, rate: 0.48, density: 1.04, speed: 11 },
    { id: "tpu", name: "TPU Flex", short: "TPU", note: "Flexível, tipo borracha técnica", surcharge: 25, rate: 0.86, density: 1.21, speed: 8 },
    { id: "resina", name: "Resina 8K", short: "RES", note: "Detalhe máximo para miniaturas", surcharge: 40, rate: 1.15, density: 1.12, speed: 6 },
    { id: "nylon", name: "Nylon PA12", short: "PA12", note: "Engenharia e peças estruturais", surcharge: 35, rate: 0.95, density: 1.01, speed: 10 }
  ];

  const colors = [
    { id: "grafite", name: "Preto Grafite", hex: "#1c1e22" },
    { id: "osso", name: "Branco Osso", hex: "#eeeae1" },
    { id: "areia", name: "Areia", hex: "#cdb99b" },
    { id: "salvia", name: "Verde Sálvia", hex: "#8ba58b" },
    { id: "terracota", name: "Terracota", hex: "#b46442" },
    { id: "translucido", name: "Translúcido", hex: "#dfe9e4" },
    { id: "sinal", name: "Amarelo Sinal", hex: "#d3f34a" },
    { id: "lilas", name: "Lilás", hex: "#9b89c8" }
  ];

  const finishing = [
    { id: "natural", name: "Natural", note: "Linhas de camada aparentes", add: 0 },
    { id: "liso", name: "Liso premium", note: "Lixado e selado", add: 28 },
    { id: "pintado", name: "Pintado", note: "Primer + pintura automotiva", add: 64 }
  ];

  const products = [
    {
      id: "p01", slug: "vaso-helix", name: "Vaso Helix", category: "decor", kind: "vase", palette: 0,
      price: 189, compareAt: 229, rating: 4.9, reviews: 34, badge: "Mais vendido", material: "PLA Premium",
      colors: ["grafite", "osso", "areia", "salvia"], sizes: ["P", "M", "G"],
      dims: "18 × 18 × 32 cm", weight: "480 g", production: "4 a 6 dias úteis", stock: 12, featured: true, popularity: 98,
      date: "2026-02-10", description: "Uma hélice contínua que transforma a luz em movimento. O Vaso Helix é impresso em camadas de 0,16 mm com parede dupla, criando um jogo de sombras que muda ao longo do dia. Peça autoral produzida sob demanda no nosso estúdio.",
      features: ["Parede dupla de 2,4 mm", "Base com inserto antiderrapante", "Resistente a ambientes internos", "Acabamento fosco natural"]
    },
    {
      id: "p02", slug: "luminaria-orbital", name: "Luminária Orbital", category: "iluminacao", kind: "lamp", palette: 3,
      price: 349, compareAt: 399, rating: 4.8, reviews: 21, badge: "Novo", material: "PETG",
      colors: ["translucido", "osso", "grafite"], sizes: ["Único"],
      dims: "22 × 22 × 28 cm", weight: "610 g", production: "5 a 7 dias úteis", stock: 6, featured: true, popularity: 92,
      date: "2026-03-18", description: "Uma esfera difusa suspensa por um arco minimalista. A Luminária Orbital usa PETG translúcido para distribuir a luz de forma uniforme, sem ofuscar. Compatível com lâmpadas E27 de até 9 W e dimmer externo.",
      features: ["Difusor translúcido de 1,8 mm", "Estrutura em PETG reforçado", "Cabo têxtil de 2 m", "Soquete E27 com bocal cerâmico"]
    },
    {
      id: "p03", slug: "vaso-ridge", name: "Vaso Ridge", category: "decor", kind: "vase2", palette: 1,
      price: 149, rating: 4.7, reviews: 18, badge: "", material: "PLA Premium",
      colors: ["osso", "areia", "terracota"], sizes: ["M", "G"],
      dims: "16 × 16 × 26 cm", weight: "390 g", production: "3 a 5 dias úteis", stock: 18, featured: false, popularity: 76,
      date: "2025-11-22", description: "Saliências verticais desenhadas para capturar sombra. Produzido com 0,20 mm de camada para um relevo tátil marcante, o Vaso Ridge é ideal para arranjos secos e composições escultóricas.",
      features: ["Superfície tátil em relevo", "Boca reforçada de 3 mm", "Vedação interna opcional", "Produção sob demanda"]
    },
    {
      id: "p04", slug: "organizador-grid", name: "Organizador Grid", category: "escritorio", kind: "organizer", palette: 4,
      price: 129, rating: 4.8, reviews: 27, badge: "", material: "PETG",
      colors: ["grafite", "osso", "sinal"], sizes: ["Único"],
      dims: "24 × 16 × 8 cm", weight: "340 g", production: "3 a 5 dias úteis", stock: 24, featured: true, popularity: 88,
      date: "2026-01-09", description: "Um sistema modular de organização para mesa. Compartimentos calibrados para canetas, cartões, cabos e um smartphone em ângulo de leitura. Módulos adicionais se conectam magneticamente.",
      features: ["Módulos conectáveis por ímã", "Base emborrachada", "Compatível com acessórios Grid", "PETG resistente a impacto"]
    },
    {
      id: "p05", slug: "suporte-studio", name: "Suporte Studio", category: "escritorio", kind: "stand", palette: 0,
      price: 99, rating: 4.6, reviews: 12, badge: "", material: "PLA Premium",
      colors: ["grafite", "osso", "areia"], sizes: ["Único"],
      dims: "12 × 9 × 14 cm", weight: "210 g", production: "3 a 4 dias úteis", stock: 30, featured: false, popularity: 67,
      date: "2025-10-04", description: "Suporte inclinado a 62° para smartphone ou tablet compacto. Geometria estável, sem peças móveis, com canal de passagem para o cabo de carregamento.",
      features: ["Ângulo ergonômico de 62°", "Passagem interna de cabo", "Compatível com capas", "Peso calibrado para estabilidade"]
    },
    {
      id: "p06", slug: "escultura-monolito", name: "Escultura Monolito", category: "arte", kind: "sculpt", palette: 2,
      price: 279, rating: 5.0, reviews: 9, badge: "Edição limitada", material: "Resina 8K",
      colors: ["grafite", "osso", "terracota"], sizes: ["Único"],
      dims: "14 × 12 × 30 cm", weight: "820 g", production: "6 a 8 dias úteis", stock: 4, featured: true, popularity: 84,
      date: "2026-04-02", description: "Estudo de massa e vazio em resina de alta definição. Cada Monolito é numerado e acompanha certificado impresso. A superfície recebe acabamento acetinado manual.",
      features: ["Edição numerada de 50 unidades", "Resina de alta definição", "Acabamento acetinado manual", "Certificado de autenticidade"]
    },
    {
      id: "p07", slug: "relogio-meridiano", name: "Relógio Meridiano", category: "decor", kind: "clock", palette: 3,
      price: 239, rating: 4.7, reviews: 15, badge: "", material: "PLA Premium",
      colors: ["osso", "grafite", "salvia"], sizes: ["Único"],
      dims: "26 × 26 × 5 cm", weight: "440 g", production: "4 a 6 dias úteis", stock: 9, featured: false, popularity: 71,
      date: "2026-02-27", description: "Um relógio de parede sem números, guiado por marcas mínimas. O mostrador é impresso em uma única peça com 0,12 mm de camada. Mecanismo silencioso incluído.",
      features: ["Mecanismo de varredura silenciosa", "Mostrador em peça única", "Fixação oculta", "Pilha AA incluída"]
    },
    {
      id: "p08", slug: "cachepo-terra", name: "Cachepô Terra", category: "decor", kind: "planter", palette: 5,
      price: 89, rating: 4.6, reviews: 31, badge: "Eco", material: "PLA Reciclado",
      colors: ["terracota", "salvia", "areia", "grafite"], sizes: ["P", "M"],
      dims: "14 × 14 × 12 cm", weight: "260 g", production: "3 a 4 dias úteis", stock: 40, featured: false, popularity: 80,
      date: "2025-09-15", description: "Cachepô facetado produzido com filamento reciclado pós-consumo. O prato interno removível facilita a rega e protege a superfície. Cada peça tem variação sutil de tom — parte do material.",
      features: ["Filamento reciclado pós-consumo", "Prato interno removível", "Furos de drenagem", "Variação natural de tonalidade"]
    },
    {
      id: "p09", slug: "suporte-headset-aero", name: "Suporte Headset Aero", category: "tecnologia", kind: "headset", palette: 0,
      price: 119, rating: 4.7, reviews: 22, badge: "", material: "PETG",
      colors: ["grafite", "osso", "sinal"], sizes: ["Único"],
      dims: "10 × 10 × 28 cm", weight: "290 g", production: "3 a 5 dias úteis", stock: 16, featured: false, popularity: 74,
      date: "2025-12-11", description: "Suporte vertical com base ponderada e apoio curvo que distribui o peso do headset. Compatível com arcos de até 42 cm e passagem de cabo na coluna.",
      features: ["Base com inserto de aço", "Apoio curvo de 42 cm", "Passagem interna de cabo", "Pés de silicone"]
    },
    {
      id: "p10", slug: "frame-drone-vector", name: "Frame Drone Vector", category: "tecnologia", kind: "drone", palette: 2,
      price: 459, rating: 4.9, reviews: 7, badge: "Técnico", material: "Nylon PA12",
      colors: ["grafite", "sinal"], sizes: ["5\"", "7\""],
      dims: "22 × 22 × 6 cm", weight: "168 g", production: "6 a 9 dias úteis", stock: 5, featured: false, popularity: 62,
      date: "2026-03-30", description: "Frame de drone FPV em nylon PA12 com geometria true-X. Projetado para motores de 2207 e hélices de 5 polegadas, com braços substituíveis e insertos metálicos rosqueados.",
      features: ["Nylon PA12 de engenharia", "Braços substituíveis", "Insertos metálicos M3", "Compatível com stacks 30,5 × 30,5 mm"]
    },
    {
      id: "p11", slug: "kit-ganchos-loop", name: "Kit Ganchos Loop", category: "utilidades", kind: "hook", palette: 4,
      price: 59, rating: 4.5, reviews: 40, badge: "", material: "PETG",
      colors: ["grafite", "osso", "areia"], sizes: ["4 peças", "8 peças"],
      dims: "8 × 3 × 7 cm", weight: "120 g", production: "2 a 4 dias úteis", stock: 60, featured: false, popularity: 85,
      date: "2025-08-19", description: "Ganchos modulares para parede com fixação por fita VHB de alta aderência. Suportam até 3 kg cada e são ideais para chaves, cabos, toalhas e acessórios leves.",
      features: ["Suporta até 3 kg por gancho", "Fita VHB pré-aplicada", "Design empilhável", "Uso interno e externo coberto"]
    },
    {
      id: "p12", slug: "conjunto-xadrez-vertice", name: "Conjunto Xadrez Vértice", category: "arte", kind: "chess", palette: 1,
      price: 319, rating: 4.9, reviews: 11, badge: "Sob encomenda", material: "Resina 8K",
      colors: ["osso", "grafite", "terracota"], sizes: ["Compacto", "Oficial"],
      dims: "32 × 32 × 8 cm", weight: "1,4 kg", production: "8 a 12 dias úteis", stock: 3, featured: false, popularity: 69,
      date: "2026-04-21", description: "Peças de xadrez redesenhadas a partir de sólidos platônicos, com acabamento fosco e peso calibrado. O tabuleiro é impresso em duas cores e montado à mão.",
      features: ["Peças com peso calibrado", "Tabuleiro bipartido", "Resina de alta definição", "Estojo têxtil incluso"]
    }
  ];

  const coupons = [
    { code: "VERTICE10", type: "percent", value: 10, min: 0, label: "10% em qualquer pedido", active: true },
    { code: "BEMVINDO15", type: "percent", value: 15, min: 150, label: "15% acima de R$ 150", active: true },
    { code: "FRETEGRATIS", type: "shipping", value: 100, min: 0, label: "Frete grátis", active: true }
  ];

  const shippingOptions = [
    { id: "retirada", name: "Retirada no estúdio", note: "Rio de Janeiro · Botafogo", days: "2 a 3 dias após produção", price: 0 },
    { id: "pac", name: "Envio PAC", note: "Todo o Brasil", days: "5 a 9 dias úteis", price: 24.9 },
    { id: "sedex", name: "Envio SEDEX", note: "Todo o Brasil", days: "2 a 4 dias úteis", price: 39.9 }
  ];

  const timeline = [
    { id: "recebido", label: "Pedido recebido", note: "Confirmamos os dados e reservamos sua produção." },
    { id: "pagamento", label: "Pagamento confirmado", note: "Após a confirmação do gateway, entramos na fila." },
    { id: "producao", label: "Em produção", note: "Sua peça está sendo impressa em camadas." },
    { id: "finalizada", label: "Impressão finalizada", note: "Acabamento, inspeção dimensional e limpeza." },
    { id: "preparacao", label: "Em preparação para envio", note: "Embalagem protetiva e emissão da etiqueta." },
    { id: "enviado", label: "Enviado", note: "Código de rastreio disponível na conta." },
    { id: "entregue", label: "Entregue", note: "Pedido concluído. Avalie sua experiência." }
  ];

  const faqs = [
    { id: "f1", cat: "Pedidos e pagamentos", q: "Quais formas de pagamento são aceitas?", a: "O checkout prevê PIX, cartão de crédito e carteiras via Mercado Pago e Stripe. Neste protótipo, todos os meios operam em ambiente de teste e nenhuma cobrança real é feita." },
    { id: "f2", cat: "Pedidos e pagamentos", q: "Como acompanho o status do meu pedido?", a: "Depois de entrar na sua conta, acesse Meus pedidos. Cada pedido possui uma linha do tempo com sete etapas, da confirmação à entrega, incluindo o progresso da fabricação." },
    { id: "f3", cat: "Pedidos e pagamentos", q: "Posso alterar ou cancelar um pedido?", a: "Alterações são possíveis enquanto o pedido estiver na etapa 'Pedido recebido'. Depois do início da produção, o cancelamento precisa ser avaliado pelo suporte." },
    { id: "f4", cat: "Frete e entrega", q: "Vocês entregam em todo o Brasil?", a: "Sim. O envio é feito por PAC ou SEDEX, além da opção de retirada no estúdio em Botafogo, Rio de Janeiro. O prazo total é produção + transporte." },
    { id: "f5", cat: "Frete e entrega", q: "Como o produto é embalado?", a: "Peças frágeis recebem espuma técnica sob medida e caixa de parede dupla. Luminárias e peças com partes móveis são desmontadas e protegidas individualmente." },
    { id: "f6", cat: "Produtos", q: "As peças são idênticas às fotos?", a: "A geometria é fiel ao projeto, mas a impressão 3D pode apresentar variações sutis de textura e tonalidade — especialmente em filamentos reciclados. Isso faz parte do processo." },
    { id: "f7", cat: "Produtos", q: "Os produtos são resistentes à água?", a: "PLA e PETG resistem a respingos, mas não são indicados para imersão prolongada. Peças para uso externo podem receber vedação e pintura como acabamento adicional." },
    { id: "f8", cat: "Impressão personalizada", q: "Quais formatos de arquivo posso enviar?", a: "Aceitamos STL, OBJ, 3MF e STEP. Recomendamos STEP para peças de engenharia e STL/3MF para modelos orgânicos. Arquivos devem estar em milímetros." },
    { id: "f9", cat: "Impressão personalizada", q: "Como funciona o orçamento?", a: "A calculadora estima o valor com base em volume, material, preenchimento e acabamento. O valor final é confirmado após a análise técnica do arquivo, que verifica espessuras e suportes." },
    { id: "f10", cat: "Materiais e acabamentos", q: "Qual material devo escolher?", a: "PLA para decoração, PETG para peças funcionais, ABS para calor, TPU para flexibilidade, Nylon para engenharia e resina para detalhes finos. A equipe pode recomendar o ideal." },
    { id: "f11", cat: "Trocas e devoluções", q: "Posso devolver um produto personalizado?", a: "Peças personalizadas são produzidas sob medida e não seguem a política padrão de devolução, salvo defeito de fabricação. Produtos do catálogo podem ser devolvidos em até 7 dias." },
    { id: "f12", cat: "Trocas e devoluções", q: "O que faço se a peça chegar danificada?", a: "Registre fotos e abra um chamado em até 48 horas. Fazemos a análise e, confirmado o transporte, produzimos uma reposição sem custo." }
  ];

  const testimonials = [
    { name: "Marina L.", role: "Arquiteta · Rio de Janeiro", quote: "Enviei o modelo do escritório e recebi uma peça com acabamento melhor do que eu esperava. O acompanhamento da produção faz diferença.", product: "Maquete personalizada" },
    { name: "Rafael T.", role: "Designer de produto", quote: "A precisão dimensional foi o ponto decisivo. Usei o orçamento instantâneo para fechar o escopo do projeto com o cliente no mesmo dia.", product: "Protótipo funcional" },
    { name: "Camila R.", role: "Cliente do marketplace", quote: "O Vaso Helix chegou muito bem embalado e a textura é exatamente o que as fotos mostravam. Já é a peça central da sala.", product: "Vaso Helix" }
  ];

  const demoOrders = [
    {
      id: "V3D-8F2A19", createdAt: "2026-11-28T14:20:00", demo: true, stage: 4,
      customer: { name: "Cliente Demonstração", email: "demo@vertice3d.com" },
      items: [{ productId: "p01", name: "Vaso Helix", qty: 1, price: 189, color: "areia", material: "PLA Premium", art: "vase", palette: 0 }],
      subtotal: 189, shipping: 24.9, discount: 0, total: 213.9, shippingMethod: "PAC", payment: "PIX", paymentStatus: "teste_confirmado",
      address: "Rua das Palmeiras, 128 — Botafogo, Rio de Janeiro / RJ", tracking: "V3DBR0000001"
    },
    {
      id: "V3D-7C41D0", createdAt: "2026-11-12T09:05:00", demo: true, stage: 6,
      customer: { name: "Cliente Demonstração", email: "demo@vertice3d.com" },
      items: [
        { productId: "p04", name: "Organizador Grid", qty: 1, price: 129, color: "grafite", material: "PETG", art: "organizer", palette: 4 },
        { productId: "p11", name: "Kit Ganchos Loop", qty: 1, price: 59, color: "osso", material: "PETG", art: "hook", palette: 4 }
      ],
      subtotal: 188, shipping: 0, discount: 18.8, total: 169.2, shippingMethod: "SEDEX", payment: "Cartão de crédito (teste)", paymentStatus: "teste_confirmado",
      address: "Rua das Palmeiras, 128 — Botafogo, Rio de Janeiro / RJ", tracking: "V3DBR0000002"
    },
    {
      id: "V3D-6B330F", createdAt: "2026-12-01T17:40:00", demo: true, stage: 1,
      customer: { name: "Cliente Demonstração", email: "demo@vertice3d.com" },
      items: [{ productId: "p02", name: "Luminária Orbital", qty: 1, price: 349, color: "translucido", material: "PETG", art: "lamp", palette: 3 }],
      subtotal: 349, shipping: 0, discount: 0, total: 349, shippingMethod: "Retirada", payment: "PIX", paymentStatus: "aguardando_teste",
      address: "Retirada no estúdio — Botafogo, Rio de Janeiro / RJ", tracking: ""
    }
  ];

  const demoQuotes = [
    { id: "ORC-2041", createdAt: "2026-11-30T10:12:00", demo: true, name: "Cliente Demonstração", email: "demo@vertice3d.com", material: "PETG", color: "grafite", qty: 2, dims: "120 × 80 × 45 mm", fileName: "suporte-sensor-v3.stl", notes: "Peça de fixação para sensor externo, com dois furos M4.", estimate: 86.4, status: "em_analise" },
    { id: "ORC-1988", createdAt: "2026-11-18T15:32:00", demo: true, name: "Cliente Demonstração", email: "demo@vertice3d.com", material: "Resina 8K", color: "osso", qty: 1, dims: "60 × 60 × 110 mm", fileName: "miniatura-colecionavel.obj", notes: "Miniatura para pintura, detalhe fino.", estimate: 142.8, status: "respondido", reply: "Orçamento confirmado: R$ 142,80 + frete. Prazo de 7 dias úteis." }
  ];

  const demoTickets = [
    { id: "ATD-1042", createdAt: "2026-11-29T11:00:00", demo: true, name: "Cliente Demonstração", email: "demo@vertice3d.com", category: "Frete e entrega", subject: "Prazo de entrega para Belo Horizonte", message: "Gostaria de confirmar se o prazo do SEDEX para BH considera o tempo de produção.", status: "respondido", reply: "Olá! O prazo exibido no checkout é a soma de produção e transporte. Para BH, o SEDEX leva de 2 a 4 dias úteis após a finalização da peça." },
    { id: "ATD-1038", createdAt: "2026-11-22T08:15:00", demo: true, name: "Cliente Demonstração", email: "demo@vertice3d.com", category: "Materiais e acabamentos", subject: "PLA resiste a sol direto?", message: "Quero usar o Vaso Ridge em uma varanda coberta. Há problema com calor?", status: "aberto", reply: "" }
  ];

  const defaultReviews = [
    { name: "Ana P.", rating: 5, date: "2026-10-18", demo: true, text: "Acabamento impecável e chegou antes do prazo. A embalagem protege muito bem." },
    { name: "Bruno M.", rating: 5, date: "2026-09-30", demo: true, text: "Comprei para presentear e a qualidade surpreendeu. As linhas de camada são parte do charme." },
    { name: "Lívia C.", rating: 4, date: "2026-09-02", demo: true, text: "Muito bonito. A cor é levemente diferente da tela, mas combina com o ambiente." }
  ];

  const newsletter = { note: "Cadastro demonstrativo. Nenhum e-mail será enviado." };

  V.data = {
    brand: { name: "Vértice 3D", tagline: "Fabricação digital de precisão" },
    categories, materials, colors, finishing, products, coupons, shippingOptions,
    timeline, faqs, testimonials, demoOrders, demoQuotes, demoTickets, defaultReviews, newsletter,
    categoryById(id) { return categories.find((c) => c.id === id); },
    materialByName(name) { return materials.find((m) => m.name === name) || materials[0]; },
    productById(id) { return products.find((p) => p.id === id) || null; },
    productBySlug(slug) { return products.find((p) => p.slug === slug) || null; },
    colorById(id) { return colors.find((c) => c.id === id) || colors[0]; },
    materialSurcharge(name) { const m = materials.find((x) => x.name === name); return m ? m.surcharge : 0; }
  };
})();
