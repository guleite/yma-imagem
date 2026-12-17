/* YMA — análise de coloração: capa que troca de cor e prévia das 12 estações */
(function () {
  'use strict';
  var YMA = window.YMA = window.YMA || {};
  var sec = document.querySelector('[data-cor]');
  if (!sec) return;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- dados ---------- */
  var ESTACOES = {
    'primavera-clara': { nome: 'Primavera Clara', desc: 'Leve e luminosa. Cores claras e quentes, como pêssego, manteiga e menta.',
      cores: [['#F6D7A7', 'Pêssego claro'], ['#F4B6A6', 'Coral claro'], ['#FBE38E', 'Manteiga'], ['#A8D8B9', 'Menta'], ['#9FD3E6', 'Água-marinha'], ['#F7C6C7', 'Salmão claro'], ['#E9D9B8', 'Bege claro'], ['#C6A27E', 'Camelo claro'], ['#FFF6E5', 'Marfim'], ['#B5C99A', 'Verde-maçã'] ] },
    'primavera-quente': { nome: 'Primavera Quente', desc: 'Dourada e viva. Coral, ouro e verde-folha acendem a pele.',
      cores: [['#F2A541', 'Laranja dourado'], ['#E8743B', 'Coral'], ['#F6C445', 'Ouro'], ['#8DB33A', 'Verde-folha'], ['#2FA39A', 'Turquesa'], ['#D9523B', 'Tomate'], ['#C68B59', 'Caramelo'], ['#F3E1C0', 'Creme'], ['#7A5230', 'Marrom dourado'], ['#E9A07A', 'Pêssego'] ] },
    'primavera-brilhante': { nome: 'Primavera Brilhante', desc: 'Contraste e energia. Cores puras e quentes, sem nada empoeirado.',
      cores: [['#FF5A5F', 'Melancia'], ['#FFB000', 'Amarelo vivo'], ['#00A6A6', 'Turquesa viva'], ['#2E7DE1', 'Azul royal claro'], ['#E8417F', 'Pink quente'], ['#4CBB17', 'Verde-kelly'], ['#FF7F11', 'Laranja'], ['#FFF8E7', 'Branco quente'], ['#1C3F94', 'Marinho vivo'], ['#7B2D8E', 'Violeta'] ] },
    'verao-claro': { nome: 'Verão Claro', desc: 'Delicada e fria. Azul-gelo, lavanda e rosa-claro.',
      cores: [['#DCE7F5', 'Azul-gelo'], ['#B9D3EE', 'Azul-céu'], ['#E8C7D9', 'Rosa-claro'], ['#C9B6E4', 'Lavanda'], ['#BFE3D0', 'Menta fria'], ['#F2E6EE', 'Rosa-névoa'], ['#D9D9E3', 'Cinza-pérola'], ['#A3B8D8', 'Azul acinzentado'], ['#F7F7F7', 'Branco suave'], ['#E5A9B9', 'Rosa-chá'] ] },
    'verao-frio': { nome: 'Verão Frio', desc: 'Fria e equilibrada. Azuis médios, framboesa e lilás.',
      cores: [['#6F8FBF', 'Azul médio'], ['#3E5C8A', 'Azul-ardósia'], ['#C25B87', 'Framboesa'], ['#8E7CC3', 'Lilás'], ['#5BA3A6', 'Verde-água frio'], ['#D88FB0', 'Rosa frio'], ['#8A8FA3', 'Cinza azulado'], ['#2E3B55', 'Marinho suave'], ['#B4C7E7', 'Azul-claro'], ['#7D3C64', 'Ameixa'] ] },
    'verao-suave': { nome: 'Verão Suave', desc: 'Esfumada e elegante. Tons acinzentados, malva e sálvia.',
      cores: [['#9AA7B0', 'Cinza azulado'], ['#B48A9F', 'Rosa antigo'], ['#7F8C7A', 'Sálvia'], ['#A3A1C2', 'Lavanda cinza'], ['#6C7A89', 'Ardósia'], ['#C9B8A8', 'Taupe claro'], ['#8E6E7E', 'Malva'], ['#D6D2CC', 'Pérola'], ['#5F6B73', 'Grafite suave'], ['#BFA5A9', 'Rosé'] ] },
    'outono-suave': { nome: 'Outono Suave', desc: 'Natural e serena. Cáqui, camelo e terracota suave.',
      cores: [['#B39B7D', 'Cáqui'], ['#A6806A', 'Terracota suave'], ['#8C8F6A', 'Oliva claro'], ['#C7A98B', 'Camelo'], ['#7E8C8A', 'Verde acinzentado'], ['#B07D6E', 'Rosa terroso'], ['#D8C3A5', 'Areia'], ['#6F6350', 'Marrom acinzentado'], ['#9C6B5E', 'Cobre suave'], ['#A9A88A', 'Sálvia quente'] ] },
    'outono-quente': { nome: 'Outono Quente', desc: 'Calor de especiarias. Abóbora, mostarda e oliva.',
      cores: [['#C8692C', 'Abóbora'], ['#D49A2C', 'Mostarda'], ['#A0522D', 'Siena'], ['#6B7A3A', 'Oliva'], ['#B5442A', 'Tijolo'], ['#E1B16A', 'Dourado'], ['#4E5D3A', 'Musgo'], ['#7A4A2A', 'Canela'], ['#2F6F6A', 'Petróleo quente'], ['#E9D2A6', 'Creme'] ] },
    'outono-profundo': { nome: 'Outono Profundo', desc: 'Rica e intensa. Vinho, petróleo, cobre e chocolate.',
      cores: [['#6E1F2E', 'Vinho'], ['#8B3A1E', 'Ferrugem'], ['#3E4A2C', 'Oliva escuro'], ['#1F4E4A', 'Petróleo'], ['#A0682C', 'Cobre'], ['#C28A2E', 'Mostarda escura'], ['#4A2C1F', 'Chocolate'], ['#7A2E2E', 'Bordô terroso'], ['#2B2B28', 'Carvão quente'], ['#B86B4B', 'Terracota'] ] },
    'inverno-brilhante': { nome: 'Inverno Brilhante', desc: 'Nítida e marcante. Branco óptico, preto e cores puras.',
      cores: [['#E4002B', 'Vermelho puro'], ['#0047AB', 'Cobalto'], ['#FF1493', 'Fúcsia'], ['#00A86B', 'Esmeralda'], ['#FFFFFF', 'Branco óptico'], ['#0D0D0D', 'Preto'], ['#6A0DAD', 'Roxo'], ['#00B7C3', 'Turquesa-gelo'], ['#FFE600', 'Limão'], ['#C0C0C0', 'Prata'] ] },
    'inverno-frio': { nome: 'Inverno Frio', desc: 'Gelo e joias. Marinho, rubi e violeta.',
      cores: [['#1B2A6B', 'Marinho'], ['#B0003A', 'Rubi'], ['#5C2A9D', 'Violeta'], ['#0B6E4F', 'Verde-pinho'], ['#E6E9F0', 'Branco-gelo'], ['#2C2C34', 'Grafite'], ['#D63384', 'Magenta'], ['#4682B4', 'Azul-aço'], ['#8B004B', 'Ameixa'], ['#A9B3C4', 'Cinza-gelo'] ] },
    'inverno-profundo': { nome: 'Inverno Profundo', desc: 'Dramática e profunda. Preto, vinho escuro e verde-garrafa.',
      cores: [['#0D0D0D', 'Preto'], ['#4B0F1E', 'Vinho escuro'], ['#0B2545', 'Marinho profundo'], ['#013220', 'Verde-garrafa'], ['#3B0A45', 'Berinjela'], ['#8B0000', 'Vermelho-sangue'], ['#FFFFFF', 'Branco'], ['#2F4F4F', 'Ardósia'], ['#5C4033', 'Café'], ['#191970', 'Azul-meia-noite'] ] }
  };

  var DOM = [
    { id: 'clara', nome: 'Clara', sub: 'Cabelos e olhos claros', c: ['#F6D7A7', '#DCE7F5', '#E9D9B8'] },
    { id: 'profunda', nome: 'Profunda', sub: 'Cabelos e olhos escuros', c: ['#4A2C1F', '#0B2545', '#6E1F2E'] },
    { id: 'quente', nome: 'Quente', sub: 'Subtom dourado', c: ['#C8692C', '#D49A2C', '#8DB33A'] },
    { id: 'fria', nome: 'Fria', sub: 'Subtom rosado', c: ['#3E5C8A', '#C25B87', '#8E7CC3'] },
    { id: 'brilhante', nome: 'Brilhante', sub: 'Contraste nítido', c: ['#E4002B', '#0047AB', '#FFB000'] },
    { id: 'suave', nome: 'Suave', sub: 'Traços esfumados', c: ['#B48A9F', '#9AA7B0', '#B39B7D'] }
  ];
  var SEC = {
    clara: { leg: 'E o seu subtom', ops: [['quente', 'Quente', 'Dourado, pêssego', 'primavera-clara'], ['fria', 'Fria', 'Rosado, azulado', 'verao-claro']] },
    profunda: { leg: 'E o seu subtom', ops: [['quente', 'Quente', 'Dourado, oliva', 'outono-profundo'], ['fria', 'Fria', 'Rosado, azulado', 'inverno-profundo']] },
    quente: { leg: 'E a sua profundidade', ops: [['clara', 'Clara e viva', 'Luz de primavera', 'primavera-quente'], ['profunda', 'Profunda e terrosa', 'Riqueza de outono', 'outono-quente']] },
    fria: { leg: 'E a sua profundidade', ops: [['clara', 'Clara e suave', 'Delicadeza de verão', 'verao-frio'], ['profunda', 'Profunda e nítida', 'Contraste de inverno', 'inverno-frio']] },
    brilhante: { leg: 'E o seu subtom', ops: [['quente', 'Quente', 'Dourado', 'primavera-brilhante'], ['fria', 'Fria', 'Rosado', 'inverno-brilhante']] },
    suave: { leg: 'E o seu subtom', ops: [['quente', 'Quente', 'Dourado', 'outono-suave'], ['fria', 'Fria', 'Rosado', 'verao-suave']] }
  };
  var ESTACAO_CLIENTE = 'outono-profundo';
  var BEM = [['#6E1F2E', 'Vinho'], ['#1F4E4A', 'Petróleo'], ['#A0682C', 'Cobre'], ['#3E4A2C', 'Oliva escuro'], ['#C28A2E', 'Mostarda escura'], ['#4A2C1F', 'Chocolate']];
  var MAL = [['#F7C6C7', 'Rosa-bebê'], ['#C9B6E4', 'Lavanda'], ['#DCE7F5', 'Azul-gelo'], ['#FF1493', 'Fúcsia'], ['#FFFFFF', 'Branco óptico'], ['#A9B3C4', 'Cinza-gelo']];
  var OBS_BEM = ['Pele mais uniforme e olhar aceso.', 'Ilumina o rosto sem competir com ele.', 'Realça o dourado natural da pele.'];
  var OBS_MAL = ['Marca olheiras e acinzenta a pele.', 'A cor chega antes do rosto.', 'Apaga a expressão e esfria o tom da pele.'];

  /* ---------- elementos ---------- */
  var fig = sec.querySelector('.cor-fig'),
      foto = sec.querySelector('[data-cor-foto]'),
      canvas = sec.querySelector('[data-cor-canvas]'),
      veredito = sec.querySelector('[data-cor-veredito]'),
      obs = sec.querySelector('[data-cor-obs]'),
      domBox = sec.querySelector('[data-dom]'),
      secBox = sec.querySelector('[data-sec]'),
      secLeg = sec.querySelector('[data-sec-legenda]'),
      estNome = sec.querySelector('[data-est-nome]'),
      estDesc = sec.querySelector('[data-est-desc]'),
      leque = sec.querySelector('[data-leque]');

  /* ---------- motor da capa (canvas) ---------- */
  var motor = { ok: false, idx: null, m: null, L: null, Lref: 0.7, orig: null, out: null, ctx: null, cor: [168, 168, 168] };

  function hexRgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }

  function iniciaMotor() {
    var masc = new Image();
    masc.onload = function () {
      var w = foto.naturalWidth, h = foto.naturalHeight;
      var escala = window.innerWidth < 700 ? 0.66 : 1;
      w = Math.round(w * escala); h = Math.round(h * escala);
      canvas.width = w; canvas.height = h;
      var ctx = canvas.getContext('2d', { willReadFrequently: true });
      try {
        ctx.drawImage(foto, 0, 0, w, h);
        var orig = ctx.getImageData(0, 0, w, h);
        var mc = document.createElement('canvas'); mc.width = w; mc.height = h;
        var mx = mc.getContext('2d');
        if ('filter' in mx) mx.filter = 'blur(' + (1.6 * escala).toFixed(1) + 'px)';
        mx.drawImage(masc, 0, 0, w, h);
        var md = mx.getImageData(0, 0, w, h).data, od = orig.data;
        var lista = [], soma = 0, n = 0, i, p;
        for (i = 0, p = 0; i < md.length; i += 4, p++) { if (md[i] > 6) lista.push(p); }
        var idx = new Uint32Array(lista), m = new Float32Array(idx.length), L = new Float32Array(idx.length);
        for (i = 0; i < idx.length; i++) {
          var o = idx[i] * 4, mv = md[o] / 255;
          var lum = (0.2126 * od[o] + 0.7152 * od[o + 1] + 0.0722 * od[o + 2]) / 255;
          m[i] = Math.min(1, mv * 1.08); L[i] = lum;
          if (mv > 0.92) { soma += lum; n++; }
        }
        motor.Lref = n ? soma / n : 0.7;
        motor.idx = idx; motor.m = m; motor.L = L; motor.orig = orig;
        motor.out = ctx.createImageData(w, h); motor.out.data.set(od);
        motor.ctx = ctx; motor.ok = true;
      } catch (e) {
        motor.ok = false; /* file:// ou navegador sem leitura de pixels: segue só com o reflexo */
      }
    };
    masc.src = 'assets/img/cor/mascara.png';
  }

  function desenha(rgb) {
    if (!motor.ok) return;
    var od = motor.orig.data, d = motor.out.data, idx = motor.idx, m = motor.m, L = motor.L, Lr = motor.Lref;
    var r = rgb[0], g = rgb[1], b = rgb[2];
    for (var i = 0; i < idx.length; i++) {
      var o = idx[i] * 4, k = m[i], s = L[i] / Lr, dd = (L[i] - Lr) * 64, ik = 1 - k;
      var nr = r * s + dd, ng = g * s + dd, nb = b * s + dd;
      nr = nr < 0 ? 0 : nr > 255 ? 255 : nr; ng = ng < 0 ? 0 : ng > 255 ? 255 : ng; nb = nb < 0 ? 0 : nb > 255 ? 255 : nb;
      d[o] = od[o] * ik + nr * k; d[o + 1] = od[o + 1] * ik + ng * k; d[o + 2] = od[o + 2] * ik + nb * k;
    }
    motor.ctx.putImageData(motor.out, 0, 0);
  }

  var anim = null;
  function veste(hex) {
    var alvo = hexRgb(hex), de = motor.cor.slice();
    fig.style.setProperty('--reflexo', hex);
    if (!motor.ok) return;
    fig.classList.add('is-vivo');
    if (anim) cancelAnimationFrame(anim);
    if (reduz) { motor.cor = alvo; desenha(alvo); return; }
    var t0 = null, dur = 420;
    (function passo(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      var c = [de[0] + (alvo[0] - de[0]) * e, de[1] + (alvo[1] - de[1]) * e, de[2] + (alvo[2] - de[2]) * e];
      motor.cor = c; desenha(c);
      if (k < 1) anim = requestAnimationFrame(passo); else anim = null;
    })(performance.now());
    
  }

  var giro = { bem: 0, mal: 0 };
  function marcaPressionado(el) {
    sec.querySelectorAll('.bola[aria-pressed="true"], .leque button[aria-pressed="true"]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    if (el) el.setAttribute('aria-pressed', 'true');
  }
  function legenda(tipo, nome) {
    veredito.className = 'cor-veredito' + (tipo ? ' is-' + tipo : '');
    if (tipo === 'bem') { veredito.textContent = nome + ': valoriza'; obs.textContent = OBS_BEM[giro.bem++ % OBS_BEM.length]; }
    else if (tipo === 'mal') { veredito.textContent = nome + ': pesa'; obs.textContent = OBS_MAL[giro.mal++ % OBS_MAL.length]; }
    else { veredito.textContent = nome; obs.textContent = 'Cor da cartela ' + ESTACOES[estAtual].nome + '.'; }
  }

  /* ---------- tecidos de teste ---------- */
  function bolas(box, lista, tipo) {
    lista.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'bola'; b.style.setProperty('--c', c[0]);
      b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Vestir capa ' + c[1]);
      b.title = c[1];
      b.addEventListener('click', function () { veste(c[0]); legenda(tipo, c[1]); marcaPressionado(b); });
      box.appendChild(b);
    });
  }
  bolas(sec.querySelector('[data-bolas="bem"]'), BEM, 'bem');
  bolas(sec.querySelector('[data-bolas="mal"]'), MAL, 'mal');

  /* ---------- configurador de estação ---------- */
  var domAtual = 'profunda', secAtual = 'quente', estAtual = ESTACAO_CLIENTE;

  function ficha(nome, sub, cores, marcado, aoClicar) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ficha'; b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', marcado ? 'true' : 'false');
    b.innerHTML = '<b></b><small></small>' + (cores ? '<span class="ficha-pontos">' + cores.map(function (c) { return '<i style="--c:' + c + '"></i>'; }).join('') + '</span>' : '');
    b.querySelector('b').textContent = nome; b.querySelector('small').textContent = sub;
    b.addEventListener('click', aoClicar);
    return b;
  }
  function montaDom() {
    domBox.innerHTML = ''; domBox.setAttribute('role', 'radiogroup');
    DOM.forEach(function (d) {
      domBox.appendChild(ficha(d.nome, d.sub, d.c, d.id === domAtual, function () {
        if (domAtual === d.id) return;
        domAtual = d.id; secAtual = SEC[d.id].ops[0][0]; montaDom(); montaSec(); atualizaEstacao();
      }));
    });
  }
  function montaSec() {
    var cfg = SEC[domAtual];
    secLeg.textContent = cfg.leg;
    secBox.innerHTML = ''; secBox.setAttribute('role', 'radiogroup');
    cfg.ops.forEach(function (o) {
      secBox.appendChild(ficha(o[1], o[2], null, o[0] === secAtual, function () {
        if (secAtual === o[0]) return;
        secAtual = o[0]; montaSec(); atualizaEstacao();
      }));
    });
  }
  function estacaoDe() { var o = SEC[domAtual].ops.filter(function (x) { return x[0] === secAtual; })[0]; return o ? o[3] : ESTACAO_CLIENTE; }

  function montaLeque(est) {
    leque.innerHTML = '';
    est.cores.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.style.setProperty('--c', c[0]); b.style.setProperty('--i', i);
      b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Vestir capa ' + c[1]); b.title = c[1];
      b.addEventListener('click', function () {
        veste(c[0]); marcaPressionado(b);
        if (estAtual === ESTACAO_CLIENTE) legenda('bem', c[1]); else legenda(null, c[1]);
      });
      leque.appendChild(b);
    });
  }
  function atualizaEstacao(inicial) {
    estAtual = estacaoDe();
    var est = ESTACOES[estAtual];
    estNome.textContent = est.nome; estDesc.textContent = est.desc;
    if (inicial || reduz) { montaLeque(est); return; }
    leque.classList.add('is-fechado');
    setTimeout(function () {
      montaLeque(est);
      leque.classList.add('is-fechado');
      requestAnimationFrame(function () { requestAnimationFrame(function () { leque.classList.remove('is-fechado'); }); });
    }, 380);
  }

  montaDom(); montaSec(); atualizaEstacao(true);
  if (foto.complete && foto.naturalWidth) iniciaMotor(); else foto.addEventListener('load', iniciaMotor);

  YMA.cor = {
    drape: function (hex) { veste(hex); },
    estacao: function (dom, sec2) { domAtual = dom; secAtual = sec2; montaDom(); montaSec(); atualizaEstacao(); },
    motor: motor
  };
})();
