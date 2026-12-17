/* YMA — roda dos 12 arquétipos aplicados pela roupa */
(function () {
  'use strict';
  var YMA = window.YMA = window.YMA || {};
  var sec = document.querySelector('[data-arq]');
  if (!sec) return;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = window.matchMedia('(min-width: 1100px)');
  var P = 'assets/img/arq/';

  var ANTES = {
    id: 'antes', nome: 'Sem intenção', msg: 'O ponto de partida',
    desc: 'Roupas largas, cores apagadas e nenhuma escolha consciente. Ela está vestida, mas a imagem não diz nada sobre ela.',
    pecas: ['Camiseta larga desbotada', 'Cardigã sem forma', 'Jeans comprido demais', 'Tênis gasto'],
    cores: ['#8E9086', '#BFB9AA', '#8CA9C9', '#E9E6DF'],
    onde: 'Em nenhum lugar de propósito.',
    alt: 'A cliente antes: camiseta cinza larga, cardigã comprido sem forma, jeans largo, tênis gasto e cabelo preso sem cuidado.'
  };

  var ARQ = [
    { id: 'sabio', nome: 'Sábio', msg: 'Conhecimento e credibilidade',
      desc: 'Alfaiataria em fibras nobres, tons terrosos e acessórios discretos. A roupa não disputa atenção com o que você diz.',
      pecas: ['Blazer de lã camelo', 'Camisa de seda marfim', 'Pantalona grafite', 'Óculos de tartaruga'],
      cores: ['#B08A5E', '#EFE7DA', '#3A3936', '#6B4A2E'],
      onde: 'Consultorias, aulas, bancas e reuniões técnicas.',
      alt: 'Blazer camelo, camisa de seda marfim, calça pantalona grafite, óculos de tartaruga e um livro nas mãos.' },
    { id: 'inocente', nome: 'Inocente', msg: 'Leveza e confiança',
      desc: 'Tecidos naturais, cores claras e formas simples. Uma imagem limpa, otimista e fácil de confiar.',
      pecas: ['Chemise midi de algodão', 'Cardigã manteiga', 'Sapatilha branca', 'Brinco de pérola'],
      cores: ['#FAF8F2', '#F3E3A8', '#E9DCCB', '#CFC6B8'],
      onde: 'Saúde, educação, bem-estar e marcas de cuidado.',
      alt: 'Chemise branca com cinto fino, cardigã amarelo-manteiga nos ombros, sapatilha branca e um buquê de flores brancas.' },
    { id: 'explorador', nome: 'Explorador', msg: 'Liberdade e autenticidade',
      desc: 'Utilitário com acabamento: bolsos, linho e couro que envelhece bem. Pronta para ir a qualquer lugar.',
      pecas: ['Jaqueta utilitária oliva', 'Camisa de linho cru', 'Calça cargo cáqui', 'Chapéu fedora e bota de couro'],
      cores: ['#5E6142', '#C7B48E', '#EDE6D6', '#7A4F2D'],
      onde: 'Turismo, esporte, empreendedorismo autoral.',
      alt: 'Jaqueta utilitária verde-oliva, camisa de linho, calça cargo cáqui, chapéu fedora, óculos escuros, bolsa de couro e botas.' },
    { id: 'governante', nome: 'Governante', msg: 'Autoridade e controle',
      desc: 'Alfaiataria impecável, ombro estruturado e paleta contida. Cada linha comunica decisão.',
      pecas: ['Terno trespassado marinho', 'Camisa branca', 'Scarpin preto', 'Relógio dourado'],
      cores: ['#1F2A44', '#FFFFFF', '#141414', '#B89A5B'],
      onde: 'Diretoria, conselhos, negociações e cargos de liderança.',
      alt: 'Terno trespassado azul-marinho com botões dourados, camisa branca, scarpin preto e bolsa estruturada.' },
    { id: 'criador', nome: 'Criador', msg: 'Originalidade e visão',
      desc: 'Formas arquitetônicas, cor com intenção e uma peça autoral que vira assinatura.',
      pecas: ['Blusa assimétrica mostarda', 'Pantacourt cobalto', 'Colar de cerâmica', 'Mocassim tratorado'],
      cores: ['#D9A62E', '#2547A8', '#1B1B1B', '#EDE5D5'],
      onde: 'Arquitetura, design, artes e inovação.',
      alt: 'Blusa mostarda assimétrica, pantacourt azul-cobalto, colar de cerâmica e mocassim preto.' },
    { id: 'cuidador', nome: 'Cuidador', msg: 'Acolhimento e empatia',
      desc: 'Malhas macias, tons de pele e caimento fluido. A roupa abre espaço para a conversa.',
      pecas: ['Tricô de cashmere rosé', 'Calça fluida bege', 'Cardigã longo cru', 'Corrente fina dourada'],
      cores: ['#C99A92', '#DCCBB5', '#F1EADF', '#A8876B'],
      onde: 'Saúde, terapia, RH e atendimento.',
      alt: 'Tricô rosé, cardigã longo cru, calça bege fluida e sapatilha nude.' },
    { id: 'mago', nome: 'Mago', msg: 'Transformação e mistério',
      desc: 'Fluidez, profundidade de cor e brilho contido. Uma presença que intriga antes de explicar.',
      pecas: ['Vestido de cetim berinjela', 'Sobretudo longo preto', 'Anéis de prata antiga', 'Bota de bico fino'],
      cores: ['#4B2445', '#141214', '#9C9AA0', '#2E1A2B'],
      onde: 'Mentoria, tecnologia, terapias e lançamentos.',
      alt: 'Vestido longo de cetim berinjela, sobretudo preto aberto sobre os ombros e joias de prata.' },
    { id: 'heroi', nome: 'Herói', msg: 'Coragem e determinação',
      desc: 'Estrutura, contraste e uma cor de ação. A imagem de quem resolve.',
      pecas: ['Blazer vermelho estruturado', 'Gola alta preta', 'Calça reta preta', 'Bota chelsea'],
      cores: ['#B3201F', '#121212', '#E9E5DE', '#8A8A8A'],
      onde: 'Vendas, esporte, direito e momentos de virada.',
      alt: 'Blazer vermelho de ombros marcados, gola alta preta, calça reta, bota chelsea e rabo de cavalo alto.' },
    { id: 'rebelde', nome: 'Rebelde', msg: 'Ruptura e independência',
      desc: 'Couro, preto e metal. Regras quebradas de propósito, com o corte certo.',
      pecas: ['Jaqueta de couro', 'Camiseta preta lavada', 'Jeans rasgado', 'Coturno e óculos escuros'],
      cores: ['#101010', '#3A3A3A', '#B9B9B9', '#5B4B3F'],
      onde: 'Música, moda, marcas disruptivas e criadores.',
      alt: 'Jaqueta de couro preta, camiseta preta, jeans preto rasgado nos joelhos, coturno e óculos escuros.' },
    { id: 'amante', nome: 'Amante', msg: 'Sedução e prazer',
      desc: 'Tecidos que acompanham o corpo, decotes elegantes e cores quentes e profundas.',
      pecas: ['Vestido envelope vinho', 'Sandália nude', 'Brinco gota dourado', 'Batom terroso'],
      cores: ['#6E1F2E', '#D8B79A', '#C49A4E', '#3B1219'],
      onde: 'Beleza, gastronomia, moda e eventos à noite.',
      alt: 'Vestido envelope de cetim vinho, sandália nude de salto e brincos dourados.' },
    { id: 'tolo', nome: 'Tolo', msg: 'Alegria e leveza',
      desc: 'Listras, estampas e combinações inesperadas. Uma imagem que convida a sorrir.',
      pecas: ['Cardigã listrado', 'Lenço de seda estampado', 'Calça cobalto', 'Tênis verde e óculos redondos'],
      cores: ['#D9452B', '#EBA3B5', '#2148B8', '#2E8B57'],
      onde: 'Comunicação, entretenimento e educação.',
      alt: 'Cardigã listrado vermelho e rosa, lenço estampado, calça azul-cobalto, tênis verde e óculos redondos.' },
    { id: 'comum', nome: 'Pessoa Comum', msg: 'Pertencimento e proximidade',
      desc: 'Básicos de qualidade e bom caimento. A elegância de quem está do seu lado.',
      pecas: ['Jeans índigo reto', 'Camiseta branca', 'Blazer de malha cinza', 'Tênis de couro branco'],
      cores: ['#1F2D4D', '#FFFFFF', '#9B9B9B', '#E6E0D6'],
      onde: 'Varejo, serviços e marcas de proximidade.',
      alt: 'Blazer de malha cinza, camiseta branca, jeans índigo reto, tênis branco e bolsa de lona.' }
  ];

  var roda = sec.querySelector('[data-roda]'),
      nomes = sec.querySelector('[data-nomes]'),
      ticks = sec.querySelector('[data-ticks]'),
      ponto = sec.querySelector('[data-ponto]'),
      fig = sec.querySelector('[data-fig]'),
      base = sec.querySelector('[data-base]'),
      topoImg = sec.querySelector('[data-topo-img]'),
      cortina = sec.querySelector('[data-cortina]'),
      figAlt = sec.querySelector('[data-fig-alt]'),
      info = sec.querySelector('[data-info]'),
      chipsBox = sec.querySelector('[data-chips]');
  var I = {
    msg: sec.querySelector('[data-i-msg]'), nome: sec.querySelector('[data-i-nome]'),
    desc: sec.querySelector('[data-i-desc]'), pecas: sec.querySelector('[data-i-pecas]'),
    cores: sec.querySelector('[data-i-cores]'), onde: sec.querySelector('[data-i-onde]')
  };

  /* pré-carrega as 13 fotos */
  var cache = {};
  [ANTES].concat(ARQ).forEach(function (a) { var im = new Image(); im.src = P + a.id + '.webp'; cache[a.id] = im; });

  /* ---------- monta a roda ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  var botoes = [], chips = [];
  ARQ.forEach(function (a, i) {
    var ang = (i * 30 - 90) * Math.PI / 180, c = Math.cos(ang), s = Math.sin(ang);
    var l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', 50 + c * 49.6); l.setAttribute('y1', 50 + s * 49.6);
    l.setAttribute('x2', 50 + c * 48.2); l.setAttribute('y2', 50 + s * 48.2);
    ticks.appendChild(l);

    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'arq-nome-btn'; b.textContent = a.nome;
    b.style.setProperty('--x', 'calc(50% + ' + c.toFixed(4) + ' * (50% + 14px))');
    b.style.setProperty('--y', 'calc(50% + ' + s.toFixed(4) + ' * (50% + 12px))');
    b.style.setProperty('--c', c.toFixed(4)); b.style.setProperty('--s', s.toFixed(4));
    b.addEventListener('click', function () { vai(i, true); });
    li.appendChild(b); nomes.appendChild(li); botoes.push(b);
  });

  [ANTES].concat(ARQ).forEach(function (a, k) {
    var ch = document.createElement('button');
    ch.type = 'button'; ch.className = 'arq-chip'; ch.setAttribute('role', 'tab');
    ch.textContent = k === 0 ? 'Antes' : a.nome;
    ch.addEventListener('click', function () { vai(k - 1, true); });
    chipsBox.appendChild(ch); chips.push(ch);
  });

  /* ---------- troca de arquétipo ---------- */
  var atual = null, anguloPonto = 0, animacao = null, alvoSrc = base.getAttribute('src');

  function dados(i) { return i < 0 ? ANTES : ARQ[i]; }

  function trocaFoto(src) {
    if (src === alvoSrc) return;
    var anterior = alvoSrc; alvoSrc = src;
    if (animacao) { animacao.cancel(); animacao = null; base.src = anterior; }
    topoImg.src = src;
    if (reduz || !topoImg.animate) { base.src = src; return; }
    var go = function () {
      if (alvoSrc !== src) return;
      animacao = topoImg.animate(
        [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }],
        { duration: 760, easing: 'cubic-bezier(.22,.7,.2,1)', fill: 'forwards' }
      );
      animacao.onfinish = function () { base.src = src; animacao = null; };
    };
    if (topoImg.decode) topoImg.decode().then(go, go); else go();
  }

  function preencheInfo(a) {
    I.msg.textContent = a.msg; I.nome.textContent = a.nome; I.desc.textContent = a.desc;
    I.pecas.innerHTML = ''; a.pecas.forEach(function (p) { var li = document.createElement('li'); li.textContent = p; I.pecas.appendChild(li); });
    I.cores.innerHTML = ''; a.cores.forEach(function (c) { var s = document.createElement('i'); s.style.setProperty('--c', c); s.title = c; I.cores.appendChild(s); });
    I.onde.textContent = a.onde;
    figAlt.textContent = a.alt;
  }

  function aplica(i) {
    if (i === atual) return;
    var primeira = atual === null;
    atual = i;
    var a = dados(i);
    botoes.forEach(function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    chips.forEach(function (c, k) {
      var on = k - 1 === i; c.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && !desk.matches && !primeira) c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduz ? 'auto' : 'smooth' });
    });
    roda.classList.toggle('is-antes', i < 0);
    if (i >= 0) {
      var alvo = i * 30, delta = ((alvo - anguloPonto) % 360 + 540) % 360 - 180;
      anguloPonto += delta;
      ponto.style.transform = 'rotate(' + anguloPonto + 'deg)';
    }
    trocaFoto(P + a.id + '.webp');
    corte(0);
    if (primeira || reduz) preencheInfo(a);
    else {
      info.classList.add('is-trocando');
      setTimeout(function () { preencheInfo(dados(atual)); info.classList.remove('is-trocando'); }, 200);
    }
    if (i === 0 && !dica.feita) dicaCortina();
  }

  /* ---------- rolagem controla a roda no desktop ---------- */
  function totalRolagem() { return sec.offsetHeight - window.innerHeight; }
  function porRolagem() {
    if (!desk.matches) return;
    var r = sec.getBoundingClientRect(), tot = totalRolagem();
    if (tot <= 0) return;
    var p = Math.max(0, Math.min(0.9999, -r.top / tot));
    aplica(Math.floor(p * 13) - 1);
  }
  function vai(i, rolar) {
    if (rolar && desk.matches) {
      var topoSec = sec.getBoundingClientRect().top + window.scrollY;
      var y = topoSec + ((i + 1) + 0.5) / 13 * totalRolagem();
      window.scrollTo({ top: y, behavior: reduz ? 'auto' : 'smooth' });
    }
    aplica(i);
  }

  /* ---------- cortina antes/depois ---------- */
  var valorCorte = 0, arrastando = false, dica = { feita: false };
  function corte(pct) {
    valorCorte = Math.max(0, Math.min(100, pct));
    fig.style.setProperty('--corte', valorCorte + '%');
    fig.classList.toggle('is-corte', valorCorte > 3);
    cortina.setAttribute('aria-valuenow', Math.round(valorCorte));
  }
  function pctDe(e) { var r = fig.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
  fig.addEventListener('pointerdown', function (e) {
    if (atual === null || atual < 0) return;
    arrastando = true; dica.feita = true; fig.setPointerCapture(e.pointerId); corte(pctDe(e));
  });
  fig.addEventListener('pointermove', function (e) { if (arrastando) corte(pctDe(e)); });
  ['pointerup', 'pointercancel'].forEach(function (ev) { fig.addEventListener(ev, function () { arrastando = false; }); });
  cortina.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { corte(valorCorte + 5); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { corte(valorCorte - 5); e.preventDefault(); }
  });

  /* um único aceno da cortina, na primeira vez que um arquétipo aparece */
  function dicaCortina() {
    dica.feita = true;
    if (reduz) return;
    var t0 = null, dur = 1400;
    function passo(t) {
      if (t0 === null) t0 = t;
      var k = (t - t0) / dur; if (k >= 1 || arrastando) { if (!arrastando) corte(0); return; }
      corte(Math.sin(k * Math.PI) * 34);
      requestAnimationFrame(passo);
    }
    setTimeout(function () { requestAnimationFrame(passo); }, 700);
  }

  /* ---------- inicia ---------- */
  aplica(-1);
  window.addEventListener('scroll', function () { requestAnimationFrame(porRolagem); }, { passive: true });
  window.addEventListener('resize', porRolagem);
  porRolagem();

  YMA.arq = { ir: function (i) { vai(i, true); }, cortina: corte, dados: ARQ };
})();
