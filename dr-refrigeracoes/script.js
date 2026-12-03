'use strict';

/* =========================================================
   CONFIG — edite aqui os dados do negócio.
   Tudo na página (botões de WhatsApp, horário, bairros,
   garantia) é lido deste objeto.
   ========================================================= */
const CONFIG = {
  empresa: 'DR Refrigerações',
  cidade: 'Marabá',
  uf: 'PA',

  // Número do WhatsApp — formato: 55 + DDD + número, só dígitos
  whatsappNumber: '5594991175685',

  // Telefone exibido no "ou ligue" (o link tel: usa o whatsappNumber)
  telefone: '(94) 99117-5685',

  horarioAtendimento: 'Segunda a sábado, das 8h às 18h',
  garantiaServicos: 'Garantia em todos os serviços executados',
  tempoResposta: 'Resposta em 2 a 10 minutos',
  tecnico: 'Daylon Ribeiro',

  // Expediente usado no aviso automático "fora do horário" (dias: 0 = domingo … 6 = sábado)
  expediente: { dias: [1, 2, 3, 4, 5, 6], abre: 8, fecha: 18, fuso: 'America/Belem' },

  // Medição de cliques: cole os IDs quando tiver (deixe '' para não carregar nada)
  analytics: {
    ga4Id: '',        // ex.: 'G-XXXXXXXXXX'
    metaPixelId: '',  // ex.: '123456789012345'
  },

  regioes: ['Nova Marabá', 'Cidade Nova', 'Velha Marabá', 'São Félix', 'Morada Nova'],

  // Mensagem pré-preenchida no WhatsApp para cada intenção (atributo data-wa no HTML)
  // Final de toda mensagem: já pede o bairro e avisa da foto, para o orçamento sair mais rápido
  rodapeMensagem: '\n\nMeu bairro: \n(Vou mandar uma foto do aparelho e da etiqueta.)',

  mensagens: {
    geral: 'Olá, DR Refrigerações! Vim pelo site e gostaria de um orçamento para o meu ar-condicionado em Marabá.',
    higienizacao: 'Olá, DR Refrigerações! Vim pelo site e preciso de orçamento para higienização de ar-condicionado em Marabá.',
    conserto: 'Olá, DR Refrigerações! Vim pelo site. Meu ar-condicionado está com problema (não gela, pinga água ou faz barulho) e preciso de conserto em Marabá.',
    preventiva: 'Olá, DR Refrigerações! Vim pelo site e quero orçamento de manutenção preventiva de ar-condicionado em Marabá.',
    avaliacao: 'Olá, DR Refrigerações! Vim pelo site e gostaria de agendar uma avaliação técnica no local em Marabá.',
    urgente: 'Olá, DR Refrigerações! Vim pelo site. URGENTE: meu ar-condicionado parou e preciso de atendimento hoje em Marabá.',
    // Botões de sintoma ("Não gela", "Pinga água"…): {sintoma} vem do data-sintoma do HTML
    sintoma: 'Olá, DR Refrigerações! Vim pelo site. Meu ar-condicionado {sintoma} e preciso de conserto em Marabá.',
    // Usada no lugar da "urgente" fora do horário (não promete "hoje")
    urgenteForaDoHorario: 'Olá, DR Refrigerações! Vim pelo site. URGENTE: meu ar-condicionado parou e preciso de atendimento o quanto antes em Marabá.',
    outro: 'Olá, DR Refrigerações! Vim pelo site e quero um orçamento para um problema específico no meu ar-condicionado.',
  },
};

/* ---------- WhatsApp ---------- */
function buildWhatsAppUrl(servico = 'geral', sintoma = '') {
  const base = sintoma
    ? CONFIG.mensagens.sintoma.replace('{sintoma}', sintoma)
    : (CONFIG.mensagens[servico] || CONFIG.mensagens.geral);
  const texto = base + CONFIG.rodapeMensagem;
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(texto)}`;
}

// O HTML já traz o link completo com a mensagem geral (funciona mesmo sem JS).
// Aqui o JS só troca pela mensagem específica de cada botão.
function initWhatsAppLinks() {
  document.querySelectorAll('[data-wa]').forEach((link) => {
    link.href = buildWhatsAppUrl(link.dataset.wa, link.dataset.sintoma);
    link.target = '_blank';
    link.rel = 'noopener';
  });
}

function initPhoneLinks() {
  document.querySelectorAll('[data-tel]').forEach((link) => {
    link.href = `tel:+${CONFIG.whatsappNumber}`;
    // Só troca o texto quando o link não tem ícone dentro
    if (!link.children.length) link.textContent = CONFIG.telefone;
  });
}

/* ---------- Textos vindos do CONFIG ---------- */
function formatList(itens) {
  if (itens.length < 2) return itens.join('');
  return `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`;
}

function initConfigText() {
  const valores = {
    horarioAtendimento: CONFIG.horarioAtendimento,
    garantiaServicos: CONFIG.garantiaServicos,
    tempoResposta: CONFIG.tempoResposta,
    tecnico: CONFIG.tecnico,
    regioes: formatList(CONFIG.regioes),
    ano: String(new Date().getFullYear()),
  };
  document.querySelectorAll('[data-config]').forEach((el) => {
    const valor = valores[el.dataset.config];
    if (valor) el.textContent = valor;
  });
}

/* ---------- Fallback de imagem (enquanto as fotos não estão na pasta) ---------- */
function escapeXml(texto) {
  return texto.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
}

function placeholderFor(img) {
  const w = Number(img.getAttribute('width')) || 1200;
  const h = Number(img.getAttribute('height')) || 900;
  const dark = img.dataset.tone === 'dark';
  const fundo = dark ? '#1E293B' : '#F0F7FC';
  const traco = dark ? '#FFFFFF' : '#0B4F8A';
  const titulo = dark ? '#FFFFFF' : '#0B4F8A';
  const sub = dark ? '#CBD5E1' : '#475569';
  const rotulo = escapeXml(img.dataset.placeholder || 'Foto');
  const arquivo = escapeXml(`assets/images/${(img.getAttribute('src') || '').split('/').pop()}`);
  const nome = img.dataset.placeholder || 'Foto';
  const fs = Math.round(Math.min(h / 14, (w * 0.7) / (nome.length * 0.6)));
  const subTexto = `Adicione a foto em ${arquivo}`;
  const fsSub = Math.round(Math.min(fs * 0.5, (w * 0.7) / (subTexto.length * 0.55)));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
    <defs><pattern id="p" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="22" stroke="${traco}" stroke-opacity=".09" stroke-width="2"/></pattern></defs>
    <rect width="100%" height="100%" fill="${fundo}"/><rect width="100%" height="100%" fill="url(#p)"/>
    <text x="50%" y="48%" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-weight="700" font-size="${fs}" fill="${titulo}">${rotulo}</text>
    <text x="50%" y="48%" dy="${Math.round(fs * 1.5)}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="${fsSub}" fill="${sub}">${subTexto}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// No seu computador (localhost) a foto faltando vira um aviso com o nome do arquivo.
// No site publicado, a área da foto é escondida para o cliente nunca ver o aviso.
function isLocalPreview() {
  const host = window.location.hostname;
  return window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '';
}

function initImageFallbacks() {
  const local = isLocalPreview();
  document.querySelectorAll('img[data-placeholder]').forEach((img) => {
    const trocar = () => {
      if (img.dataset.fallback) return;
      img.dataset.fallback = 'true';
      if (local) {
        if (img.parentElement && img.parentElement.tagName === 'PICTURE') {
          img.parentElement.querySelectorAll('source').forEach((src) => src.remove());
        }
        img.src = placeholderFor(img);
        return;
      }
      const bloco = img.closest('.compare, .media');
      if (bloco) bloco.classList.add('is-missing');
    };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) trocar();
    else img.addEventListener('error', trocar, { once: true });
  });
}

/* ---------- Slider antes / depois ---------- */
function initCompare(root) {
  const frame = root.querySelector('.compare-frame');
  const range = root.querySelector('.compare-range');
  if (!frame || !range) return;

  let interagiu = false;

  const setPos = (valor) => {
    const p = Math.min(100, Math.max(0, valor));
    root.style.setProperty('--pos', `${p}%`);
    range.value = String(Math.round(p));
    range.setAttribute('aria-valuetext', `${Math.round(p)}% da foto de antes visível`);
    // Etiqueta some quando o lado dela fica estreito demais (evita "Antes" sobre a foto limpa)
    root.classList.toggle('hide-before', p < 32);
    root.classList.toggle('hide-after', p > 68);
  };

  const fromClientX = (x) => {
    const r = frame.getBoundingClientRect();
    setPos(((x - r.left) / r.width) * 100);
  };

  // Ponteiro (mouse, toque e caneta).
  // No toque, só move depois de um arraste horizontal, para não atrapalhar a rolagem.
  let ativo = false;
  let moveu = false;
  let tipo = 'mouse';

  frame.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    interagiu = true;
    root.classList.remove('is-sweeping');
    ativo = true;
    moveu = false;
    tipo = e.pointerType;
    frame.setPointerCapture(e.pointerId);
    root.classList.add('is-dragging');
    if (tipo === 'mouse') fromClientX(e.clientX);
  });

  frame.addEventListener('pointermove', (e) => {
    if (!ativo) return;
    moveu = true;
    fromClientX(e.clientX);
  });

  const encerrar = (e) => {
    if (!ativo) return;
    if (e.type === 'pointerup' && !moveu && tipo !== 'mouse') fromClientX(e.clientX);
    ativo = false;
    root.classList.remove('is-dragging');
  };
  frame.addEventListener('pointerup', encerrar);
  frame.addEventListener('pointercancel', encerrar);

  // Teclado / leitor de tela
  range.addEventListener('input', () => {
    interagiu = true;
    root.classList.remove('is-sweeping');
    setPos(Number(range.value));
  });

  setPos(Number(range.value));

  // Momento de entrada: a divisória começa quase toda no "antes"
  // e desliza até o meio, revelando a turbina limpa.
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzMovimento || !('IntersectionObserver' in window)) return;

  setPos(86);
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      io.disconnect();
      if (interagiu) return;
      root.classList.add('is-sweeping');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPos(50));
      });
      window.setTimeout(() => root.classList.remove('is-sweeping'), 1200);
    });
  }, { threshold: 0.55 });
  io.observe(frame);
}

/* ---------- Barra fixa mobile ---------- */
function initMobileBar() {
  const bar = document.querySelector('.mobile-bar');
  // Observa o botão laranja do topo (não o topo inteiro): se ele não está na tela,
  // seja porque a pessoa rolou ou porque o celular é baixo, a barra aparece.
  const ctaTopo = document.querySelector('.hero .btn-cta') || document.querySelector('.hero');
  const final = document.querySelector('.final');
  if (!bar || !ctaTopo || !('IntersectionObserver' in window)) return;

  let heroVisivel = true;
  let finalVisivel = false;

  const atualizar = () => {
    const mostrar = !heroVisivel && !finalVisivel;
    bar.classList.toggle('is-visible', mostrar);
    bar.toggleAttribute('inert', !mostrar);
    bar.setAttribute('aria-hidden', String(!mostrar));
    document.body.classList.toggle('bar-on', mostrar);
  };

  new IntersectionObserver(([e]) => {
    heroVisivel = e.isIntersecting && e.intersectionRatio >= 0.9;
    // Passou do botão do topo (para cima): o botão do cabeçalho fica laranja até o fim
    document.body.classList.toggle('passou-cta', !heroVisivel && e.boundingClientRect.top < 0);
    atualizar();
  }, { threshold: [0, 0.9, 1] }).observe(ctaTopo);
  if (final) {
    new IntersectionObserver(([e]) => { finalVisivel = e.isIntersecting; atualizar(); }).observe(final);
  }
}

/* ---------- Entrada suave das seções ---------- */
function initReveal() {
  const itens = document.querySelectorAll('[data-reveal]');
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduzMovimento || !('IntersectionObserver' in window)) {
    itens.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('is-in');
      io.unobserve(entrada.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  itens.forEach((el) => io.observe(el));
}

/* ---------- Início ---------- */
/* ---------- Painel da marca: tocar ou arrastar a logo para baixo ---------- */
function initBrandSheet() {
  const brand = document.querySelector('.brand');
  const sheet = document.getElementById('brand-sheet');
  const scrim = document.querySelector('.sheet-scrim');
  if (!brand || !sheet) return;
  const grip = sheet.querySelector('.sheet-grip');
  const titulo = sheet.querySelector('.sheet-title');
  let aberto = false;
  let scrollAoAbrir = 0;
  // Com o painel aberto, o resto da página fica fora do alcance do teclado e do leitor de tela
  const fundo = () => document.querySelectorAll('main, footer, .mobile-bar, .nav, .header-inner > .btn-cta, .skip');
  const bloquearFundo = (sim) => fundo().forEach((el) => {
    if (sim) { el.dataset.sheetInert = el.inert ? '1' : '0'; el.inert = true; }
    else if (el.dataset.sheetInert) { el.inert = el.dataset.sheetInert === '1'; delete el.dataset.sheetInert; }
  });

  const setP = (p) => {
    sheet.style.setProperty('--p', p);
    if (scrim) scrim.style.opacity = document.body.classList.contains('sheet-dragging') ? p : '';
  };

  function abrir(focar) {
    aberto = true;
    scrollAoAbrir = window.scrollY;
    sheet.inert = false;
    sheet.classList.add('is-open');
    brand.setAttribute('aria-expanded', 'true');
    document.body.classList.add('sheet-on');
    bloquearFundo(true);
    setP(1);
    if (focar && titulo) titulo.focus({ preventScroll: true });
  }

  function fechar(devolverFoco) {
    aberto = false;
    sheet.classList.remove('is-open');
    sheet.inert = true;
    brand.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('sheet-on');
    bloquearFundo(false);
    setP(0);
    if (devolverFoco) brand.focus({ preventScroll: true });
  }

  // Arrastar: segue o dedo e decide ao soltar (passou de ~1/3 abre, senão volta)
  let ignorarClique = false;
  function arrastavel(alvo) {
    let inicioY = null;
    let inicioX = 0;
    let arrastando = false;
    let altura = 1;
    let base = 0;
    let p = 0;

    alvo.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      inicioY = e.clientY;
      inicioX = e.clientX;
      arrastando = false;
      base = aberto ? 1 : 0;
      altura = sheet.scrollHeight || 1;
    });
    alvo.addEventListener('pointermove', (e) => {
      if (inicioY === null) return;
      const dy = e.clientY - inicioY;
      if (!arrastando) {
        const dx = e.clientX - inicioX;
        if (Math.abs(dy) < 12) return;
        // Só vale um puxão claramente vertical; fechado, só para baixo
        if (Math.abs(dy) < Math.abs(dx) * 1.5 || (base === 0 && dy < 0)) { inicioY = null; return; }
        arrastando = true;
        alvo.setPointerCapture(e.pointerId);
        sheet.classList.add('is-dragging');
        document.body.classList.add('sheet-dragging');
      }
      p = Math.min(1, Math.max(0, base + dy / altura));
      setP(p);
    });
    const soltar = () => {
      if (inicioY === null) return;
      inicioY = null;
      if (!arrastando) return;
      arrastando = false;
      ignorarClique = true;
      sheet.classList.remove('is-dragging');
      document.body.classList.remove('sheet-dragging');
      if (base === 0) (p > 0.3 ? abrir(false) : fechar(false));
      else (p < 0.7 ? fechar(false) : abrir(false));
    };
    alvo.addEventListener('pointerup', soltar);
    alvo.addEventListener('pointercancel', soltar);
  }
  arrastavel(brand);
  if (grip) arrastavel(grip);

  // As fotos do painel começam a carregar no primeiro toque/foco na logo, antes de ele abrir
  const preCarregar = () => sheet.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
  ['pointerdown', 'pointerenter', 'focus'].forEach((ev) => brand.addEventListener(ev, preCarregar, { once: true }));

  // Com a página rolada, deslizar o dedo sobre a logo rola a página normalmente;
  // o "puxar para baixo" fica para o topo da página (ou para um toque).
  const ajustarToque = () => { brand.style.touchAction = window.scrollY > 8 ? 'pan-y' : 'none'; };
  ajustarToque();
  window.addEventListener('scroll', ajustarToque, { passive: true });

  brand.addEventListener('click', (e) => {
    if (ignorarClique) { ignorarClique = false; return; }
    if (aberto) fechar(false);
    else abrir(e.detail === 0); // teclado: leva o foco para o painel
  });
  if (grip) grip.addEventListener('click', () => {
    if (ignorarClique) { ignorarClique = false; return; }
    fechar(true);
  });
  if (scrim) scrim.addEventListener('click', () => fechar(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aberto) fechar(true);
  });
  sheet.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) fechar(false);
  });
  window.addEventListener('scroll', () => {
    if (aberto && Math.abs(window.scrollY - scrollAoAbrir) > 120) fechar(false);
  }, { passive: true });
}

/* ---------- Aviso de horário: fora do expediente, avisa quando a resposta vem ---------- */
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function agoraNoFuso(fuso) {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: fuso, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
  }).formatToParts(new Date());
  const get = (t) => partes.find((p) => p.type === t)?.value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const hora = Number(get('hour')) % 24 + Number(get('minute')) / 60;
  return { dia, hora };
}

// Retorna null quando não dá para saber a hora; senão { aberto, dia, hora }
function horarioAgora() {
  const { dias, abre, fecha, fuso } = CONFIG.expediente;
  let agora;
  try { agora = agoraNoFuso(fuso); } catch (_) { return null; }
  if (agora.dia < 0) return null;
  return { ...agora, aberto: dias.includes(agora.dia) && agora.hora >= abre && agora.hora < fecha };
}

// Fora do expediente: quando volta (ex.: { dia: 'amanhã', texto: 'amanhã a partir das 8h' })
function foraDoHorario() {
  const { dias, abre } = CONFIG.expediente;
  const agora = horarioAgora();
  if (!agora || agora.aberto) return null;

  let quando = 'hoje';
  let diaCurto = 'hoje';
  if (!(dias.includes(agora.dia) && agora.hora < abre)) {
    let n = 1;
    while (n < 7 && !dias.includes((agora.dia + n) % 7)) n += 1;
    const prox = (agora.dia + n) % 7;
    if (n === 1) quando = 'amanhã';
    else if (prox === 0 || prox === 6) quando = `no ${DIAS[prox]}`;
    else quando = `na ${DIAS[prox]}`;
    diaCurto = n === 1 ? 'amanhã' : DIAS[prox];
  }
  const sep = quando === 'hoje' || quando === 'amanhã' ? ' ' : ', ';
  return { dia: diaCurto, texto: `${quando}${sep}a partir das ${abre}h` };
}

// Status ao lado da logo e no topo do painel: "Aberto agora" ou "Abre amanhã às 8h"
function mostrarStatus(fora) {
  const agora = horarioAgora();
  if (!agora) return; // sem relógio confiável: fica o texto padrão "Horários e contato"
  const { abre, fecha } = CONFIG.expediente;
  document.body.classList.add(agora.aberto ? 'status-aberto' : 'status-fechado');
  const curto = document.querySelector('[data-brand-status]');
  const longo = document.querySelector('[data-sheet-status]');
  if (agora.aberto) {
    if (curto) curto.textContent = 'Aberto agora';
    if (longo) {
      longo.replaceChildren();
      const forte = document.createElement('strong');
      forte.textContent = `Aberto agora, até as ${fecha}h.`;
      longo.append(forte, ` ${CONFIG.tempoResposta}. Urgência no mesmo dia.`);
    }
  } else if (fora) {
    if (curto) curto.textContent = `Abre ${fora.dia} às ${abre}h`;
    if (longo) {
      longo.replaceChildren();
      const forte = document.createElement('strong');
      forte.textContent = 'Fechado agora.';
      longo.append(forte, ` Mande sua mensagem e respondemos ${fora.texto}.`);
    }
  }
}

// Fora do expediente, nenhuma promessa de "hoje" ou "2 a 10 minutos" fica na página
function initHorario() {
  const fora = foraDoHorario();
  mostrarStatus(fora);
  if (!fora) return;
  const quando = fora.texto;
  document.body.classList.add('fora-do-horario');
  const aviso = `Fora do horário agora: mande sua mensagem e respondemos ${quando}`;

  document.querySelectorAll('[data-status]').forEach((el) => {
    const tipo = el.dataset.status;
    if (tipo === 'urgente') {
      el.textContent = 'Aparelho parou de vez? Deixe a mensagem e respondemos ';
      const forte = document.createElement('strong');
      forte.textContent = quando;
      el.append(forte, '.');
    } else if (tipo === 'titulo') {
      el.textContent = 'Deixe o pedido pronto.';
    } else if (tipo === 'final' || tipo === 'painel') {
      el.textContent = `${aviso}.`;
    } else {
      el.textContent = aviso;
    }
  });

  document.querySelectorAll('[data-wa="urgente"]').forEach((link) => {
    link.href = buildWhatsAppUrl('urgenteForaDoHorario');
  });
}

/* ---------- Medição de cliques (GA4 / Meta Pixel / dataLayer) ---------- */
function carregarAnalytics() {
  const { ga4Id, metaPixelId } = CONFIG.analytics;
  if (ga4Id) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id);
  }
  if (metaPixelId && !window.fbq) {
    const fbq = function fbq() { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
    fbq.queue = []; fbq.loaded = true; fbq.version = '2.0'; fbq.push = fbq;
    window.fbq = fbq; window._fbq = fbq;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    fbq('init', metaPixelId);
    fbq('track', 'PageView');
  }
}

function localDoClique(el) {
  if (el.closest('.brand-sheet')) return 'painel-marca';
  if (el.closest('.site-header')) return 'cabecalho';
  if (el.closest('.mobile-bar')) return 'barra-fixa';
  if (el.closest('.hero')) return 'hero';
  const secao = el.closest('section[id], footer');
  return secao ? (secao.id || 'rodape') : 'pagina';
}

function registrarClique(evento, dados) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: evento, ...dados });
  if (typeof window.gtag === 'function') {
    window.gtag('event', evento, { ...dados, transport_type: 'beacon' });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { method: evento, ...dados });
  }
}

function initTracking() {
  carregarAnalytics();
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const local = localDoClique(link);
    if (link.dataset.wa) {
      const dados = { intencao: link.dataset.wa, local };
      if (link.dataset.sintoma) dados.sintoma = link.dataset.sintoma;
      registrarClique('whatsapp_click', dados);
    }
    else if (link.hasAttribute('data-tel')) registrarClique('telefone_click', { local });
    else if (link.href.includes('instagram.com')) registrarClique('instagram_click', { local });
  });
}

/* ---------- "Outro problema?": formulário livre que monta a mensagem do WhatsApp ---------- */
const NOMES_SERVICO = {
  outro: 'Não sei / outro',
  conserto: 'Conserto',
  higienizacao: 'Higienização',
  preventiva: 'Manutenção preventiva',
  avaliacao: 'Avaliação técnica',
};

function initOutroProblema() {
  const form = document.getElementById('form-problema');
  if (!form) return;
  const tipo = form.querySelector('#f-tipo');
  const problema = form.querySelector('#f-problema');
  const local = form.querySelector('#f-local');
  const bairro = form.querySelector('#f-bairro');
  const erro = form.querySelector('#f-problema-erro');
  // Vindo de um serviço (outro-problema.html?servico=conserto), o tipo já chega escolhido.
  // Sem foco automático: o teclado do celular só abre quando a pessoa toca no campo.
  const servico = new URLSearchParams(window.location.search).get('servico');
  if (tipo && servico && NOMES_SERVICO[servico]) tipo.value = servico;

  const mostrarErro = (sim) => {
    erro.hidden = !sim;
    problema.setAttribute('aria-invalid', sim ? 'true' : 'false');
    problema.setAttribute('aria-describedby', sim ? 'f-problema-erro f-problema-dica' : 'f-problema-dica');
  };
  problema.addEventListener('input', () => {
    if (!erro.hidden && problema.value.trim().length >= 10) mostrarErro(false);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = problema.value.trim();
    if (texto.length < 10) {
      mostrarErro(true);
      problema.focus();
      return;
    }
    mostrarErro(false);

    const linhas = [CONFIG.mensagens.outro, ''];
    linhas.push(`Serviço: ${NOMES_SERVICO[tipo.value] || NOMES_SERVICO.outro}`);
    linhas.push(`Problema: ${texto}`);
    if (local.value.trim()) linhas.push(`Onde fica o aparelho: ${local.value.trim()}`);
    if (bairro.value.trim()) linhas.push(`Meu bairro: ${bairro.value.trim()}`);
    linhas.push('', '(Vou mandar uma foto do aparelho e da etiqueta.)');
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(linhas.join('\n'))}`;

    registrarClique('whatsapp_click', { intencao: `outro-${tipo.value}`, local: 'outro-problema' });
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();

    // Retorno na tela: confirma e oferece o link caso o WhatsApp não tenha aberto
    const status = form.querySelector('#form-status');
    if (status) {
      status.textContent = 'Abrimos o WhatsApp com a sua mensagem. Não abriu? ';
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Toque aqui para abrir';
      status.appendChild(link);
      status.hidden = false;
    }
  });

  // No celular, a barra fixa some enquanto a pessoa preenche
  form.addEventListener('focusin', () => document.body.classList.add('form-on'));
  form.addEventListener('focusout', () => {
    setTimeout(() => {
      if (!form.contains(document.activeElement)) document.body.classList.remove('form-on');
    }, 0);
  });
}

/* ---------- Portfólio: foto ampliada com setas, teclado e deslizar ---------- */
function initLightbox() {
  const caixa = document.querySelector('.lightbox');
  const links = [...document.querySelectorAll('a[data-lightbox]')];
  if (!caixa || !links.length || typeof caixa.showModal !== 'function') return; // sem <dialog>: o link abre a foto
  const img = caixa.querySelector('.lightbox-img');
  const legenda = caixa.querySelector('.lightbox-cap');
  let atual = 0;
  let origem = null;

  function mostrar(i) {
    atual = (i + links.length) % links.length;
    const link = links[atual];
    const mini = link.querySelector('img');
    img.src = (mini && mini.currentSrc) || link.href;
    img.alt = mini ? mini.alt : '';
    legenda.textContent = `${link.dataset.caption || ''} (${atual + 1} de ${links.length})`;
  }

  links.forEach((link, i) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      origem = link;
      mostrar(i);
      caixa.showModal();
      document.body.classList.add('lightbox-on');
    });
  });

  caixa.querySelector('.lightbox-close').addEventListener('click', () => caixa.close());
  caixa.querySelector('.lightbox-prev').addEventListener('click', () => mostrar(atual - 1));
  caixa.querySelector('.lightbox-next').addEventListener('click', () => mostrar(atual + 1));
  caixa.addEventListener('click', (e) => { if (e.target === caixa) caixa.close(); });
  caixa.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
  caixa.addEventListener('close', () => {
    document.body.classList.remove('lightbox-on');
    if (origem) origem.focus({ preventScroll: true });
  });

  // Deslizar o dedo para os lados troca de foto
  let x0 = null;
  let y0 = 0;
  img.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; });
  img.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(atual + (dx < 0 ? 1 : -1));
  });
  img.addEventListener('pointercancel', () => { x0 = null; });
}

function init() {
  initImageFallbacks();
  initWhatsAppLinks();
  initPhoneLinks();
  initConfigText();
  initHorario();
  initTracking();
  initOutroProblema();
  initBrandSheet();
  initLightbox();
  document.querySelectorAll('[data-compare]').forEach(initCompare);
  initMobileBar();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
