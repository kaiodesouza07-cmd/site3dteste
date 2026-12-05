# Vértice 3D

**Site publicado:** https://kaiodesouza07-cmd.github.io/site3dteste/

Protótipo navegável de marketplace e estúdio de fabricação digital. Aplicação estática em HTML, CSS e JavaScript puro, sem build, sem dependências e sem backend. Todos os dados são locais e de demonstração.

## Como abrir

Abra `index.html` diretamente no navegador. Também é possível servir a pasta com qualquer servidor estático:

```bash
npx serve .
# ou
python3 -m http.server 8080
```

O app usa rotas por hash (`#/...`) e persiste o estado em `localStorage` na chave `vertice3d.state.v1`.

## Rotas principais

| Rota | Tela |
| --- | --- |
| `#/` | Home |
| `#/loja` | Catálogo com busca, filtros e ordenação |
| `#/produto/vaso-helix` | Detalhe de produto (variantes, avaliações e relacionados) |
| `#/personalizado` | Estúdio de orçamento com visualizador 3D e cálculo estimado |
| `#/checkout` | Checkout em 4 etapas |
| `#/pedido/:id` | Confirmação e acompanhamento do pedido |
| `#/entrar` / `#/cadastro` | Login e cadastro |
| `#/conta` | Painel do cliente |
| `#/suporte` | Central de ajuda, FAQ e chamados |
| `#/admin` | Painel administrativo (modo demonstração) |
| `#/sobre` | Sobre o estúdio |

## Credenciais e valores de teste

- **Cliente:** `demo@vertice3d.com` / `demo123` (qualquer e-mail válido e senha com 6+ caracteres também funciona).
- **Admin:** na tela `#/admin`, use “Entrar no modo demonstração”.
- **Cupom:** `VERTICE10` (10% de desconto).
- **Cartão de teste:** `4242 4242 4242 4242`, CVV `123`, validade futura no formato `MM/AA`.
- **Pix/boleto:** disponíveis apenas como demonstração visual, sem cobrança.

Nenhum pagamento é processado ou aprovado. Os pedidos permanecem com status de teste (`aguardando_teste` / `processando_teste`).

## O que está implementado

- Catálogo com 12 produtos, 6 categorias, busca global, filtros por categoria, material, preço e estoque, ordenação e carregamento progressivo.
- Favoritos, carrinho lateral, cupons, frete e checkout com validação por etapa.
- Página de produto com galeria SVG paramétrica, seleção de cor, material, tamanho, acabamento e quantidade, além de avaliações locais.
- Estúdio de personalização com upload de arquivo, cálculo de estimativa por volume/material/preenchimento e visualizador 3D em canvas.
- Conta do cliente com resumo, pedidos, orçamentos, favoritos, endereços, cupons, avaliações e dados.
- Suporte com busca de FAQ, abertura de chamados e acompanhamento.
- Painel admin com visão geral, pedidos, produtos, orçamentos, cupons, chamados e clientes.
- Estados de carregamento, vazio, sucesso e erro; navegação por teclado; foco gerenciado em drawers, modais e busca; `Escape` para fechar camadas.
- Layout responsivo (desktop, tablet e mobile) e metadados de SEO/Open Graph.

## Limitações do protótipo

- Sem backend, autenticação real, upload persistente ou gateway de pagamento.
- Imagens são ilustrações SVG originais, não fotos de produtos reais.
- Pedidos, avaliações, chamados e depoimentos são dados de demonstração claramente sinalizados.
- Alterações feitas no admin ficam apenas neste navegador. Use “Redefinir dados demo” no rodapé para restaurar o estado inicial.

## Estrutura

```
vertice-3d/
├── index.html
├── robots.txt
├── assets/
│   ├── css/
│   │   ├── styles.css       # tokens, base, layout compartilhado
│   │   ├── components.css   # componentes globais
│   │   └── pages.css        # estilos por página e responsividade
│   └── js/
│       ├── data.js          # catálogo e conteúdo demo
│       ├── art.js           # arte SVG paramétrica
│       ├── store.js         # estado, carrinho, pedidos e regras
│       ├── ui.js            # ícones, cards, estados e helpers
│       ├── pages-core.js    # home, sobre, loja e produto
│       ├── pages-flow.js    # estúdio, checkout e pedido
│       ├── pages-account.js # autenticação, conta e suporte
│       ├── pages-admin.js   # painel administrativo
│       └── app.js           # roteador, navegação e busca global
```

## Acessibilidade e SEO

- HTML semântico, `lang="pt-BR"`, títulos por página, landmarks, foco visível e rótulos ARIA.
- Contraste revisado; drawer do carrinho usa `inert` quando fechado.
- Lighthouse local (via `file://`): Acessibilidade 100, Boas práticas 100. O item de SEO pendente é apenas a validação de `robots.txt` em ambiente `file://`.
