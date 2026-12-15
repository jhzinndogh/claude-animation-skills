# Ótica Atacadão dos Óculos: landing page

Uma página só, em HTML com Tailwind CSS e JavaScript puro. O objetivo é levar o visitante até a loja (botão "Como chegar") e, em segundo lugar, para o WhatsApp.

## Como abrir
Abra o `index.html` no navegador. O CSS já compilado está em `dist/styles.css`.

## Como editar
- **Dados da loja** (WhatsApp, telefone, endereço, horário, preços, garantia): mude o objeto `SITE_CONFIG` no fim do `index.html`. Tudo que está marcado `[PREENCHER]` precisa do dado real.
- **SEO local:** atualize também o bloco JSON-LD no `<head>` e o `<title>`.
- **Fotos:** procure `[SUBSTITUIR]` no HTML. As fotos atuais do Unsplash servem só para marcar o lugar.
- **Avaliações:** deixe `showReviews: false` até a loja ter umas 20 avaliações reais no Google.
- **Cores e fontes:** `src/input.css` (bloco `@theme`). Depois de mudar classes ou tokens, rode `npm install` e `npm run build`.

## Métricas
Os cliques enviam os eventos `maps_click`, `tel_click` e `whatsapp_click` (com `origin`) para o GA4, se o `gtag` estiver instalado.
