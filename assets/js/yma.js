/* YMA — comportamentos comuns às duas páginas */
(function () {
  'use strict';
  var YMA = window.YMA = window.YMA || {};
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  YMA.reduz = reduz;

  /* ---------- entrada da capa: uma única sequência ---------- */
  function pronto() { document.body.classList.add('is-pronto'); }
  if (document.fonts && document.fonts.ready) {
    var t = setTimeout(pronto, 900);
    document.fonts.ready.then(function () { clearTimeout(t); requestAnimationFrame(pronto); });
  } else { pronto(); }

  /* ---------- topo ---------- */
  var topo = $('[data-topo]');
  var hero = $('.hero') || $('.qe-hero');
  var escuros = $$('.arq, .frase, .rodape, .qe-cre');
  function atualizaTopo() {
    if (!topo) return;
    var lim = hero ? hero.offsetHeight * 0.72 : 60;
    topo.classList.toggle('is-solido', window.scrollY > lim);
    var y = 34, escuro = false;
    for (var i = 0; i < escuros.length; i++) {
      var r = escuros[i].getBoundingClientRect();
      if (r.top <= y && r.bottom >= y) { escuro = true; break; }
    }
    topo.classList.toggle('is-escuro', escuro);
  }

  /* ---------- menu ---------- */
  var menu = $('#menu'), botaoMenu = $('[data-menu-abrir]'), ultimoFoco = null;
  function abreMenu() {
    if (!menu) return;
    ultimoFoco = document.activeElement;
    menu.hidden = false; botaoMenu.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    var f = $('.menu-fechar', menu); if (f) f.focus();
  }
  function fechaMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true; botaoMenu.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
  }
  if (botaoMenu) botaoMenu.addEventListener('click', abreMenu);
  $$('[data-menu-fechar]').forEach(function (b) { b.addEventListener('click', fechaMenu); });
  if (menu) $$('a', menu).forEach(function (a) { a.addEventListener('click', fechaMenu); });

  /* ---------- manifesto: as palavras acendem com a rolagem ---------- */
  var manifesto = $('[data-manifesto-txt]'), fichas = [];
  if (manifesto) {
    var nos = Array.prototype.slice.call(manifesto.childNodes);
    nos.forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          var s = document.createElement('span'); s.className = 'w'; s.textContent = p;
          frag.appendChild(s); fichas.push(s);
        });
        manifesto.replaceChild(frag, n);
      } else if (n.nodeType === 1) { fichas.push(n); }
    });
  }
  function atualizaManifesto() {
    if (!fichas.length) return;
    if (reduz) { fichas.forEach(function (f) { f.classList.add('on'); }); return; }
    var r = manifesto.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.82 - r.top) / (r.height + vh * 0.32);
    var n = Math.round(Math.max(0, Math.min(1, p)) * fichas.length);
    for (var i = 0; i < fichas.length; i++) fichas[i].classList.toggle('on', i < n);
  }

  /* ---------- abas de serviços ---------- */
  var abas = $$('[data-aba]');
  function ativaAba(aba) {
    abas.forEach(function (a) {
      var on = a === aba;
      a.setAttribute('aria-selected', on ? 'true' : 'false');
      a.tabIndex = on ? 0 : -1;
      document.getElementById(a.getAttribute('aria-controls')).hidden = !on;
    });
  }
  abas.forEach(function (a, i) {
    a.addEventListener('click', function () { ativaAba(a); });
    a.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var prox = abas[(i + (e.key === 'ArrowRight' ? 1 : -1) + abas.length) % abas.length];
      ativaAba(prox); prox.focus();
    });
  });

  /* ---------- acordeão com imagem ---------- */
  var acc = $('[data-acc]'), accImg = $('[data-acc-img]');
  if (acc) {
    $$('[data-acc-btn]', acc).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-acc-btn]', acc).forEach(function (o) {
          var on = o === b, item = o.closest('.acc-item');
          item.classList.toggle('is-aberto', on);
          o.setAttribute('aria-expanded', on ? 'true' : 'false');
          document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
        });
        var src = b.getAttribute('data-img');
        if (accImg && src && accImg.getAttribute('src') !== src) {
          accImg.classList.add('is-saindo');
          var pre = new Image(); pre.src = src;
          setTimeout(function () { accImg.src = src; accImg.classList.remove('is-saindo'); }, reduz ? 0 : 260);
        }
      });
    });
  }

  /* ---------- carrossel: setas e arrasto com o mouse ---------- */
  var car = $('[data-car]');
  if (car) {
    var passo = function () { var c = car.querySelector('.perfil'); return c ? c.offsetWidth + 16 : 300; };
    var ant = $('[data-car-ant]'), prox = $('[data-car-prox]');
    if (ant) ant.addEventListener('click', function () { car.scrollBy({ left: -passo(), behavior: reduz ? 'auto' : 'smooth' }); });
    if (prox) prox.addEventListener('click', function () { car.scrollBy({ left: passo(), behavior: reduz ? 'auto' : 'smooth' }); });
    var arr = null;
    car.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      arr = { x: e.clientX, s: car.scrollLeft, moveu: false };
    });
    window.addEventListener('pointermove', function (e) {
      if (!arr) return;
      var dx = e.clientX - arr.x;
      if (Math.abs(dx) > 4) { arr.moveu = true; car.classList.add('is-arrastando'); }
      car.scrollLeft = arr.s - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!arr) return; arr = null;
      car.classList.remove('is-arrastando');
    });
  }

  /* ---------- método: as linhas crescem quando o mapa aparece ---------- */
  var metodo = $('[data-metodo]');
  if (metodo) {
    $$('.mapa-linhas path', metodo).forEach(function (p) {
      var len = Math.ceil(p.getTotalLength()); p.style.setProperty('--len', len);
    });
    if ('IntersectionObserver' in window && !reduz) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { metodo.classList.add('is-visivel'); io.disconnect(); } });
      }, { threshold: 0.35 });
      io.observe(metodo);
    } else { metodo.classList.add('is-visivel'); }
  }

  /* ---------- popup "Cartela" ---------- */
  var PASSOS = [
    { k: 'Objetivo', q: 'O que você quer que a sua imagem faça por você?', ops: [
      ['Transmitir autoridade', '#1F2A44'], ['Ser lembrada', '#B3201F'],
      ['Voltar a me reconhecer', '#B86B4B'], ['Comprar melhor, com menos', '#5E6142']] },
    { k: 'Momento', q: 'Em que momento você está?', ops: [
      ['Nova fase na carreira', '#C28A2E'], ['Vou falar em público', '#6E1F2E'],
      ['Uma mudança de vida', '#C99A92'], ['Só quero acertar mais', '#9AA7B0']] },
    { k: 'Serviço', q: 'Qual serviço chama a sua atenção?', ops: [
      ['Consultoria completa', '#1D1C1A'], ['Análise de coloração', '#1F4E4A'],
      ['Personal shopper', '#D9A62E'], ['Algo para a minha empresa', '#6F6B64']] },
    { k: 'Formato', q: 'Como prefere ser atendida?', ops: [
      ['Presencial', '#4A2C1F'], ['Online', '#3E5C8A'], ['Ainda não sei', '#C8C2B6']] }
  ];
  var CORES_SERV = { 'Consultoria completa': '#1D1C1A', 'Análise de coloração': '#1F4E4A', 'Personal shopper': '#D9A62E',
    'Imagem corporativa': '#6F6B64', 'Palestra ou workshop': '#6F6B64', 'Mentoria para lideranças': '#6F6B64' };

  var modal = $('[data-cartela-modal]');
  var cart = { passo: 0, resp: [], preset: null, foco: null };
  if (modal) {
    var card = $('.cartela-card', modal),
        slots = $$('[data-amostras] span', modal),
        rot = $('[data-cartela-passo]', modal),
        titulo = $('[data-cartela-q]', modal),
        ops = $('[data-cartela-ops]', modal),
        form = $('[data-cartela-form]', modal),
        resumo = $('[data-cartela-resumo]', modal),
        erro = $('[data-cartela-erro]', modal),
        voltar = $('[data-cartela-voltar]', modal);

    var passosAtivos = function () { return PASSOS.map(function (p, i) { return i; }).filter(function (i) { return !(cart.preset && i === 2); }); };

    var prende = function (i, cor) {
      var s = slots[i]; if (!s) return;
      s.style.setProperty('--c', cor); s.classList.remove('is-preso'); void s.offsetWidth; s.classList.add('is-preso');
    };
    var solta = function (i) { var s = slots[i]; if (s) { s.classList.remove('is-preso'); s.style.removeProperty('--c'); } };

    var mostraPasso = function () {
      var ativos = passosAtivos(), pos = ativos.indexOf(cart.passo);
      form.hidden = true; ops.hidden = false;
      var p = PASSOS[cart.passo];
      rot.textContent = 'Sua cartela, ' + (pos + 1) + ' de ' + ativos.length;
      titulo.textContent = p.q;
      ops.innerHTML = '';
      p.ops.forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'op';
        b.innerHTML = '<i style="--c:' + o[1] + '"></i><span></span>';
        b.querySelector('span').textContent = o[0];
        b.addEventListener('click', function () { escolhe(o[0], o[1]); });
        ops.appendChild(b);
      });
      voltar.hidden = pos <= 0;
      var f = ops.querySelector('button'); if (f) f.focus({ preventScroll: true });
    };

    var escolhe = function (txt, cor) {
      cart.resp[cart.passo] = txt; prende(cart.passo, cor);
      var ativos = passosAtivos(), pos = ativos.indexOf(cart.passo);
      if (pos < ativos.length - 1) { cart.passo = ativos[pos + 1]; setTimeout(mostraPasso, reduz ? 0 : 220); }
      else { setTimeout(mostraForm, reduz ? 0 : 220); }
    };

    var mostraForm = function () {
      ops.hidden = true; form.hidden = false; voltar.hidden = false;
      rot.textContent = 'Sua cartela está pronta';
      titulo.textContent = 'Para onde a Yu Mie envia a resposta?';
      resumo.innerHTML = '';
      PASSOS.forEach(function (p, i) {
        if (!cart.resp[i]) return;
        var d = document.createElement('div');
        d.innerHTML = '<dt></dt><dd></dd>';
        d.firstChild.textContent = p.k; d.lastChild.textContent = cart.resp[i];
        resumo.appendChild(d);
      });
      erro.textContent = '';
      form.elements.nome.focus({ preventScroll: true });
    };

    voltar.addEventListener('click', function () {
      var ativos = passosAtivos();
      if (!form.hidden) { cart.passo = ativos[ativos.length - 1]; }
      else {
        var pos = ativos.indexOf(cart.passo); if (pos <= 0) return;
        cart.passo = ativos[pos - 1];
      }
      solta(cart.passo); cart.resp[cart.passo] = null; mostraPasso();
    });

    form.elements.tel.addEventListener('input', function (e) {
      var d = e.target.value.replace(/\D/g, '').slice(0, 11), v = d;
      if (d.length > 2) v = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) v = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
      e.target.value = v;
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = form.elements.nome.value.trim(), tel = form.elements.tel.value.replace(/\D/g, '');
      if (nome.length < 2) { erro.textContent = 'Escreva o seu nome.'; form.elements.nome.focus(); return; }
      if (tel.length < 10) { erro.textContent = 'Confira o WhatsApp: são o DDD e o número.'; form.elements.tel.focus(); return; }
      var linhas = ['Olá, Yu Mie! Montei a minha cartela no site da YMA.'];
      PASSOS.forEach(function (p, i) { if (cart.resp[i]) linhas.push(p.k + ': ' + cart.resp[i]); });
      linhas.push('Nome: ' + nome, 'WhatsApp: ' + form.elements.tel.value);
      var lead = { nome: nome, whatsapp: tel, respostas: cart.resp, origem: 'site-yma' };
      if (window.YMA_LEAD_ENDPOINT) {
        try { fetch(window.YMA_LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), keepalive: true }); } catch (x) {}
      }
      window.open('https://wa.me/' + (window.YMA_WHATSAPP || '') + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
      form.hidden = true; voltar.hidden = true;
      rot.textContent = 'Cartela enviada';
      titulo.innerHTML = 'Obrigada, <span class="cartela-assina"></span>. A Yu Mie responde pelo WhatsApp.';
      titulo.querySelector('span').textContent = nome.split(' ')[0];
    });

    var abre = function (preset) {
      cart.foco = document.activeElement;
      cart.resp = []; cart.preset = preset || null;
      slots.forEach(function (s, i) { solta(i); });
      if (cart.preset) { cart.resp[2] = cart.preset; prende(2, CORES_SERV[cart.preset] || '#6F6B64'); }
      cart.passo = 0;
      form.reset(); modal.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      mostraPasso();
    };
    var fecha = function () {
      if (modal.hidden) return;
      modal.hidden = true; document.documentElement.style.overflow = '';
      if (cart.foco && cart.foco.focus) cart.foco.focus();
    };
    YMA.cartela = { abrir: abre, fechar: fecha };

    $$('[data-cartela]').forEach(function (b) {
      b.addEventListener('click', function () { fechaMenu(); abre(b.getAttribute('data-cartela') || null); });
    });
    $$('[data-cartela-fechar]', modal).forEach(function (b) { b.addEventListener('click', fecha); });
    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var foc = $$('button:not([hidden]), input, a[href]', card).filter(function (el) { return el.offsetParent !== null; });
      if (!foc.length) return;
      var pri = foc[0], ult = foc[foc.length - 1];
      if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
    });
    if (/[?&]contato\b/.test(location.search)) setTimeout(function () { abre(null); }, 400);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal && !modal.hidden) YMA.cartela.fechar(); else fechaMenu();
  });

  /* ---------- rolagem ---------- */
  var pedido = false;
  function quadro() { pedido = false; atualizaTopo(); atualizaManifesto(); if (YMA.aoRolar) YMA.aoRolar(); }
  function aoRolar() { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }
  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', aoRolar);
  quadro();
  YMA.atualizar = quadro;
})();
