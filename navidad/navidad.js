/* ============================================================
   CAMPAÑA NAVIDAD Y REYES · Pulsera Canaria
   Configuración: cambia "activa", "desde" o "hasta".
   Para probar fuera de fechas: añade ?navidad=on a la dirección
   (o ?navidad=off para verla sin decoración).
   ============================================================ */
(function(){
  var CAMPANA = { activa: true, desde: '2026-12-01', hasta: '2027-01-07' };

  var q = (location.search.match(/[?&]navidad=(on|off)/) || [])[1];
  var hoy = new Date(), ymd = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
  var on = q ? q === 'on' : (CAMPANA.activa && ymd >= CAMPANA.desde && ymd <= CAMPANA.hasta);
  if (!on) return;

  var BASE = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/navidad\.js.*$/, '') : '/navidad/';
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pref = null; try { pref = localStorage.getItem('pc-xm-anim'); } catch (e) {}
  var anim = pref === 'on' ? true : (!reduce && pref !== 'off');
  root.classList.add('xm-on', anim ? 'xm-anim' : 'xm-still');
  var NS = 'http://www.w3.org/2000/svg';
  var mobile = function(){ return innerWidth <= 760; };

  function ready(fn){ if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function(){
    portada();
    guirnalda();
    ramas();
    colgantes();
    lazos();
    barra();
    nieveFranja();
    acebo();
    pie();
    boton();
    if (anim) { nieve(); reyes(); chispas(); }
  });

  /* ---------- Portada: vídeo, estrellas y gorro ---------- */
  function portada(){
    var hero = document.getElementById('inicio');
    if (!hero) return;
    var bg = document.createElement('div');
    bg.className = 'xm-bg'; bg.setAttribute('aria-hidden', 'true');
    var save = navigator.connection && navigator.connection.saveData;
    if (anim && !save) {
      var v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('autoplay', '');
      v.preload = 'auto'; v.poster = BASE + 'reyes.jpg'; v.src = BASE + 'reyes.mp4';
      bg.appendChild(v);
      // si el móvil no deja reproducir solo (p. ej. iPhone en bajo consumo), se pone la imagen fija sin botón de play
      var fallback = function(){ if (!v.parentNode) return; var im = document.createElement('img'); im.className = 'xm-poster'; im.alt = ''; im.src = BASE + 'reyes.jpg'; v.replaceWith(im); };
      var p = v.play && v.play(); if (p && p.catch) p.catch(fallback);
      setTimeout(function(){ if (v.parentNode && v.paused && v.currentTime === 0) fallback(); }, 3500);
      document.addEventListener('visibilitychange', function(){ if (document.hidden) v.pause(); else { var r = v.play(); if (r && r.catch) r.catch(function(){}); } });
    } else {
      var im = document.createElement('img'); im.className = 'xm-poster'; im.alt = ''; im.src = BASE + 'reyes.jpg'; bg.appendChild(im);
    }
    [[78,12,0],[86,22,.8],[70,8,1.6],[93,14,2.2],[63,18,.4],[82,32,1.2]].forEach(function(s){
      var t = document.createElementNS(NS, 'svg'); t.setAttribute('class', 'xm-tw'); t.setAttribute('viewBox', '0 0 20 20');
      t.style.left = s[0] + '%'; t.style.top = s[1] + '%'; t.style.animationDelay = s[2] + 's';
      t.innerHTML = '<path d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8Z"/>';
      bg.appendChild(t);
    });
    hero.insertBefore(bg, hero.firstChild);

    var h = hero.querySelector('.giant'), l1 = h && h.querySelector('.l1');
    if (!l1) return;
    var hat = document.createElement('div'); hat.className = 'xm-hat'; hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = '<img src="' + BASE + 'gorro.png" alt="" width="563" height="577">';
    h.style.position = 'relative'; h.appendChild(hat);
    function place(){
      // se coloca sobre la P real: medidas sin contar la animación de las letras
      var P = l1.querySelector('span[style*="--i:0"]') || l1;
      var fs = parseFloat(getComputedStyle(l1).fontSize) || 100;
      var hr = h.getBoundingClientRect(), lr = l1.getBoundingClientRect();
      var pLeft = lr.left - hr.left + (P === l1 ? 0 : P.offsetLeft) + fs * .04;   // borde izquierdo de la P
      var pTop = lr.top - hr.top + (P === l1 ? 0 : P.offsetTop) + fs * .05;       // parte de arriba de la P
      var pW = fs * .58;                                                          // ancho de la P
      var w = pW * 1.2 / .78, hh = w * 577 / 563;                                 // el ala blanca ocupa el 78% del gorro
      hat.style.width = w + 'px';
      hat.style.left = Math.max(pLeft - pW * .1 - w * .007, 4 - hr.left) + 'px';
      hat.style.top = (pTop + fs * .1 - hh * .55) + 'px';
    }
    var go = function(){ requestAnimationFrame(place); };
    addEventListener('resize', go);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function(){
      go(); setTimeout(go, 300);
      // se enseña cuando ya está colocado en su sitio (después de que las letras se ajusten)
      setTimeout(function(){ place(); requestAnimationFrame(function(){ hat.classList.add('ok'); }); }, 1100);
    });
  }

  /* ---------- Guirnalda de luces bajo la cabecera ---------- */
  function guirnalda(){
    var head = document.querySelector('header');
    if (!head) return;
    var g = document.createElement('div'); g.className = 'xm-garland'; g.setAttribute('aria-hidden', 'true');
    head.appendChild(g);
    var COL = ['#FFE7A8', '#F2B33D', '#E0393E', '#FFE7A8', '#4D8DFF', '#F2B33D', '#E0393E', '#FFE7A8'];
    function draw(){
      var W = head.getBoundingClientRect().width, H = mobile() ? 30 : 44, gap = mobile() ? 38 : 54;
      var n = Math.max(6, Math.round(W / gap)), seg = W / n, r = mobile() ? 4.2 : 5.6;
      var top = 2, sag = H * .38, wire = 'M0 ' + top, defs = '', bulbs = '';
      COL.forEach(function(c, i){
        defs += '<radialGradient id="xb' + i + '" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity=".85"/></radialGradient>'
             + '<radialGradient id="xg' + i + '"><stop offset="0" stop-color="' + c + '" stop-opacity=".75"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>';
      });
      for (var k = 0; k < n; k++) {
        var x0 = k * seg, x1 = x0 + seg;
        wire += ' Q' + (x0 + seg / 2) + ' ' + (top + sag * 2) + ' ' + x1 + ' ' + top;
        var bx = x0 + seg / 2, by = top + sag + 2, ci = k % COL.length, dur = (1.6 + ((k * 37) % 10) / 10).toFixed(2), d = ((k % 2 ? -dur / 2 : 0) - ((k * 53) % 7) / 10).toFixed(2), st = 'animation-delay:' + d + 's;animation-duration:' + dur + 's';
        bulbs += '<g transform="translate(' + bx + ' ' + by + ') rotate(' + ((k % 2 ? 1 : -1) * 6) + ')">'
          + '<circle class="glow" style="' + st + '" cx="0" cy="' + (r * 1.9) + '" r="' + (r * 3.2) + '" fill="url(#xg' + ci + ')"/>'
          + '<rect x="' + (-r * .5) + '" y="0" width="' + r + '" height="' + (r * .9) + '" rx="' + (r * .2) + '" fill="#3a4560"/>'
          + '<path class="lit" style="' + st + '" d="M' + (-r * .55) + ' ' + (r * .85) + ' C' + (-r * 1.15) + ' ' + (r * 1.6) + ' ' + (-r * .95) + ' ' + (r * 3) + ' 0 ' + (r * 3.3) + ' C' + (r * .95) + ' ' + (r * 3) + ' ' + (r * 1.15) + ' ' + (r * 1.6) + ' ' + (r * .55) + ' ' + (r * .85) + 'Z" fill="url(#xb' + ci + ')"/>'
          + '<ellipse cx="' + (-r * .3) + '" cy="' + (r * 1.7) + '" rx="' + (r * .18) + '" ry="' + (r * .45) + '" fill="#fff" opacity=".7"/>'
          + '</g>';
      }
      g.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><defs>' + defs + '</defs><path d="' + wire + '" fill="none" stroke="#1d2740" stroke-width="2"/><path d="' + wire + '" fill="none" stroke="#56627e" stroke-width=".8" transform="translate(0 -.6)"/>' + bulbs + '</svg>';
    }
    draw();
    var t; addEventListener('resize', function(){ clearTimeout(t); t = setTimeout(draw, 150); });
  }

  /* ---------- Nieve ---------- */
  function nieve(){
    var c = document.createElement('canvas'); c.className = 'xm-snow'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), W, H, F = [];
    function size(){
      W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = mobile() ? 22 : 55;
      while (F.length < n) F.push(flake(true));
      F.length = n;
    }
    function flake(any){ return { x: Math.random() * W, y: any ? Math.random() * H : -10, r: .8 + Math.random() * 2.2, s: .25 + Math.random() * .6, a: Math.random() * 6.28, w: .3 + Math.random() * .6, o: .25 + Math.random() * .4 }; }
    var last = 0, run = true;
    function step(t){
      if (!run) return;
      var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < F.length; i++) {
        var f = F[i]; f.y += f.s * dt; f.a += .012 * dt; f.x += Math.sin(f.a) * f.w * .5 * dt;
        if (f.y > H + 6) { F[i] = flake(false); continue; }
        ctx.globalAlpha = f.o; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(step);
    }
    size(); addEventListener('resize', size);
    document.addEventListener('visibilitychange', function(){ run = !document.hidden; if (run) { last = 0; requestAnimationFrame(step); } });
    requestAnimationFrame(step);
  }

  /* ---------- Reyes Magos cruzando la parte de abajo ---------- */
  function reyes(){
    var camel = '<path d="M12 30C9 28 10 24 14 23L24 22C29 22 31 26 31 31C31 38 33 46 38 52C41 56 45 58 50 57C56 46 66 38 76 38C86 38 92 46 98 50C106 50 116 52 122 60C124 63 125 68 123 72L121 70C121 75 119 78 115 80L117 98L119 112H114L112 98L108 82C100 84 94 84 88 82L90 98L92 112H87L84 98L82 82C74 82 66 82 60 80L60 98L62 112H57L55 98L53 80C50 79 47 77 45 74L44 98L46 112H41L39 98L39 72C35 66 31 58 27 48C25 42 24 36 22 32L16 33Z"/>';
    function king(x, k, gift, cape){
      return '<g transform="translate(' + x + ' 8)"><g class="k k' + k + '">'
        + '<g fill="#0E1A33" stroke="#E3A92B" stroke-opacity=".55" stroke-width="1.3" stroke-linejoin="round">'
        + camel
        + '<path d="M80 18C90 24 95 36 97 47L83 42Z"/>'
        + '<path d="M66 41C66 30 68 20 74 14C80 20 82 30 82 41Z"/>'
        + '<circle cx="74" cy="10" r="4.6"/>'
        + '<path d="M60 44C70 51 84 51 94 44L94 52C84 59 70 59 60 52Z"/>'
        + '</g>'
        + '<path d="M60 47C70 53 84 53 94 47" fill="none" stroke="' + cape + '" stroke-width="2.4" opacity=".9"/>'
        + '<path d="M69.3 6.5L70.3 .5L72.4 4L74 -.5L75.6 4L77.7 .5L78.7 6.5Z" fill="#E3A92B"/>'
        + gift
        + '</g></g>';
    }
    var g1 = '<rect x="60" y="22" width="8" height="7" rx="1" fill="#E3A92B"/><path d="M64 22V29M60 25.5H68" stroke="#0E1A33" stroke-width="1"/>';
    var g2 = '<path d="M58 28L62 20L66 28Z" fill="#E3A92B"/><circle cx="62" cy="19" r="1.6" fill="#E3A92B"/>';
    var g3 = '<ellipse cx="63" cy="25" rx="4.5" ry="3.5" fill="#E3A92B"/><rect x="61.5" y="19.5" width="3" height="3" fill="#E3A92B"/>';
    var svg = '<svg class="xm-caravan" viewBox="-10 -10 560 140" aria-hidden="true">'
      + '<g class="star"><circle cx="18" cy="22" r="16" fill="#F6E3A6" opacity=".18"/><path d="M18 2L21.5 18.5L38 22L21.5 25.5L18 42L14.5 25.5L-2 22L14.5 18.5Z" fill="#FFF3C9" stroke="#E3A92B" stroke-width="1.2"/></g>'
      + '<path d="M30 24L120 60" stroke="#F6E3A6" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>'
      + king(60, 1, g1, '#E0393E') + king(220, 2, g2, '#4D8DFF') + king(380, 3, g3, '#2BB673')
      + '</svg>';
    var wrap = document.createElement('div'); wrap.className = 'xm-reyes'; wrap.setAttribute('aria-hidden', 'true'); wrap.innerHTML = svg;
    document.body.appendChild(wrap);
  }

  /* ---------- Ramas de abeto con adorno ---------- */
  function ramas(){
    var sprig = '<svg viewBox="0 0 120 90" aria-hidden="true">'
      + '<path d="M4 18C30 14 62 16 116 30" stroke="#5a3b20" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + (function(){ var s = ''; for (var i = 0; i < 16; i++) { var t = i / 15, x = 8 + t * 104, y = 17 + t * t * 12; var l = 16 - t * 6;
          s += '<path d="M' + x + ' ' + y + 'l' + (-l * .5) + ' ' + (-l * .7) + 'M' + x + ' ' + y + 'l' + (-l * .55) + ' ' + (l * .6) + 'M' + (x + 3) + ' ' + y + 'l' + (-l * .3) + ' ' + (-l * .85) + 'M' + (x + 3) + ' ' + y + 'l' + (-l * .35) + ' ' + (l * .8) + '" stroke="' + (i % 2 ? '#1f6b3a' : '#2c8a4b') + '" stroke-width="2.2" stroke-linecap="round"/>'; } return s; })()
      + '<g class="orn"><path d="M60 30V46" stroke="#E3A92B" stroke-width="1.2"/><circle cx="60" cy="56" r="11" fill="#D62839"/><circle cx="56" cy="52" r="3" fill="#fff" opacity=".55"/><rect x="56.5" y="43" width="7" height="4" rx="1" fill="#E3A92B"/></g>'
      + '<path d="M96 46L98.5 53L106 55L98.5 57L96 64L93.5 57L86 55L93.5 53Z" fill="#E3A92B"/>'
      + '<path d="M24 40L25.6 44.5L30 46L25.6 47.5L24 52L22.4 47.5L18 46L22.4 44.5Z" fill="#F6E3A6"/>'
      + '</svg>';
    var list = [['#calc', ''], ['#tarifas .box:not(.inc)', ''], ['#presupuesto .est', 'l'], ['.pbox', '']];
    list.forEach(function(it){
      var el = document.querySelector(it[0]); if (!el) return;
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var d = document.createElement('div'); d.className = 'xm-sprig' + (it[1] ? ' ' + it[1] : ''); d.innerHTML = sprig; el.appendChild(d);
    });
  }

  /* ---------- Adornos colgando del borde de arriba de cada sección ---------- */
  var COLS = [['#D62839', '#8E1F2F'], ['#E3A92B', '#a87612'], ['#2a6fd6', '#18407e'], ['#2BB673', '#17734a']];
  function bola(x, len, c, k){
    var r = 11, id = 'xo' + k;
    return '<g class="sw" style="transform-origin:' + x + 'px 0;animation-delay:-' + (k * .7 % 3).toFixed(1) + 's">'
      + '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (len - r - 3) + '" stroke="#c9a24a" stroke-width="1.2"/>'
      + '<defs><radialGradient id="' + id + '" cx="35%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></radialGradient></defs>'
      + '<rect x="' + (x - 3.5) + '" y="' + (len - r - 5) + '" width="7" height="5" rx="1.2" fill="#E3A92B"/>'
      + '<circle cx="' + x + '" cy="' + len + '" r="' + r + '" fill="url(#' + id + ')"/>'
      + '<path d="M' + (x - r + 2) + ' ' + (len + 1) + 'Q' + x + ' ' + (len + 5) + ' ' + (x + r - 2) + ' ' + (len + 1) + '" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none"/>'
      + '</g>';
  }
  function estrella(x, len, k){
    return '<g class="sw" style="transform-origin:' + x + 'px 0;animation-delay:-' + (k * .9 % 3).toFixed(1) + 's">'
      + '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (len - 12) + '" stroke="#c9a24a" stroke-width="1.2"/>'
      + '<path d="M' + x + ' ' + (len - 13) + 'L' + (x + 3.8) + ' ' + (len - 4) + 'L' + (x + 13) + ' ' + (len - 3) + 'L' + (x + 6) + ' ' + (len + 3.5) + 'L' + (x + 8.5) + ' ' + (len + 13) + 'L' + x + ' ' + (len + 8) + 'L' + (x - 8.5) + ' ' + (len + 13) + 'L' + (x - 6) + ' ' + (len + 3.5) + 'L' + (x - 13) + ' ' + (len - 3) + 'L' + (x - 3.8) + ' ' + (len - 4) + 'Z" fill="#F2B33D" stroke="#a87612" stroke-width="1"/>'
      + '</g>';
  }
  function colgantes(){
    var secs = [].slice.call(document.querySelectorAll('main section[id], body > section[id], main > section, .lp section'))
      .filter(function(s, i, a){ return a.indexOf(s) === i && s.id !== 'inicio' && s.id !== 'bot' && !s.classList.contains('hero'); });
    secs.forEach(function(s, i){
      var h2 = s.querySelector('h2'); if (!h2) return;
      var free = h2.getBoundingClientRect().top - s.getBoundingClientRect().top - 14;
      if (free < 44) return;
      var L = Math.min(free, mobile() ? 70 : 90), n = mobile() ? 2 : 3, gap = 34;
      var W = gap * (n - 1) + 40, x0 = 20, svg = '';
      var lens = [L * .78, L, L * .6];
      for (var k = 0; k < n; k++) {
        var x = x0 + k * gap, seed = i * 3 + k;
        svg += (seed % 4 === 2) ? estrella(x, lens[k] - 12, seed) : bola(x, lens[k] - 12, COLS[seed % COLS.length], seed);
      }
      var d = document.createElement('div'); d.className = 'xm-hang'; d.setAttribute('aria-hidden', 'true');
      d.style[i % 2 ? 'left' : 'right'] = mobile() ? '5%' : '7%';
      d.innerHTML = '<svg width="' + W + '" height="' + (L + 6) + '" viewBox="0 0 ' + W + ' ' + (L + 6) + '">' + svg + '</svg>';
      if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
      s.appendChild(d);
    });
  }

  /* ---------- Lazos rojos en las esquinas de las tarjetas ---------- */
  function lazos(){
    var lazo = '<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M30 22C22 8 6 6 6 18C6 28 20 28 30 22Z" fill="#D62839"/><path d="M30 22C38 8 54 6 54 18C54 28 40 28 30 22Z" fill="#B71F30"/><path d="M28 24L20 46L26 42L30 48L31 25Z" fill="#B71F30"/><path d="M32 24L40 46L34 42L30 48L29 25Z" fill="#D62839"/><circle cx="30" cy="22" r="5.5" fill="#E3A92B"/><path d="M12 16C16 12 22 13 26 18" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" fill="none"/></svg>';
    var list = [['.fact', 'tl'], ['.steps li', 'tr']];
    list.forEach(function(it){
      [].forEach.call(document.querySelectorAll(it[0]), function(el, k){
        if (it[0] === '.fact' && k % 2) return;          // uno sí, uno no, para que no recargue
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        var d = document.createElement('div'); d.className = 'xm-bow ' + it[1]; d.innerHTML = lazo; el.appendChild(d);
      });
    });
  }

  /* ---------- Barra de campaña arriba del todo ---------- */
  function barra(){
    var head = document.querySelector('header'); if (!head) return;
    var star = '<svg width="12" height="12" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8Z" fill="#E3A92B"/></svg>';
    var a = document.createElement('a'); a.className = 'xm-bar';
    a.href = document.getElementById('presupuesto') ? '#presupuesto' : '/#presupuesto';
    a.innerHTML = star + '<span><b>Felices fiestas</b> · Ya preparamos los pedidos de 2027: <u>pide tu presupuesto</u></span>' + star;
    head.parentNode.insertBefore(a, head);
  }

  /* ---------- Nieve acumulada encima de la franja dorada ---------- */
  function nieveFranja(){
    [].forEach.call(document.querySelectorAll('.strip'), function(el){
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var d = document.createElement('div'); d.className = 'xm-snowcap'; d.setAttribute('aria-hidden', 'true');
      // borde ondulado de nieve
      var dd = 'M0 0H1200V12', x = 1200, k = 0;
      while (x > 0) { var w2 = 36 + (k * 29 % 46), h2 = 7 + (k * 11 % 10); dd += ' Q' + (x - w2 / 2) + ' ' + (12 + h2) + ' ' + Math.max(0, x - w2) + ' 12'; x -= w2; k++; }
      dd += 'Z';
      d.innerHTML = '<svg viewBox="0 0 1200 30" preserveAspectRatio="none"><path d="' + dd + '" fill="#fff"/><path d="' + dd + '" fill="none" stroke="#dfe7f2" stroke-width="1.5"/></svg>';
      el.appendChild(d);
    });
  }

  /* ---------- Acebo en las tarjetas de opiniones ---------- */
  function acebo(){
    var hol = '<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M30 26C22 18 10 20 4 12C10 13 12 8 16 10C17 6 22 7 23 4C26 10 30 16 30 26Z" fill="#1f7a43"/><path d="M30 26C24 20 26 10 20 2" stroke="#145c31" stroke-width="1" fill="none"/><path d="M34 26C42 18 54 20 60 12C54 13 52 8 48 10C47 6 42 7 41 4C38 10 34 16 34 26Z" fill="#2c8a4b"/><path d="M34 26C40 20 38 10 44 2" stroke="#1f7a43" stroke-width="1" fill="none"/><circle cx="28" cy="30" r="5" fill="#D62839"/><circle cx="36" cy="30" r="5" fill="#C21F31"/><circle cx="32" cy="36" r="5" fill="#E0393E"/><circle cx="30.5" cy="34.5" r="1.4" fill="#fff" opacity=".6"/></svg>';
    [].forEach.call(document.querySelectorAll('#opiniones .car > li, .qs figure'), function(f, i){
      if (i % 2) return;
      if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
      var d = document.createElement('div'); d.className = 'xm-holly'; d.innerHTML = hol; f.appendChild(d);
    });
  }

  /* ---------- Pie de página: guirnalda de abeto, bolas y regalos ---------- */
  function pie(){
    var f = document.querySelector('footer'); if (!f) return;
    if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
    var W = 1200, g = '', k;
    for (k = 0; k <= 120; k++) {
      var x = k * 10, y = 10 + Math.sin(k / 6) * 4, l = 9 + (k % 3) * 2, c = k % 2 ? '#1f7a43' : '#2c8a4b';
      g += '<path d="M' + x + ' ' + y + 'l-' + (l * .4) + ' -' + (l * .8) + 'M' + x + ' ' + y + 'l' + (l * .4) + ' -' + (l * .8) + 'M' + x + ' ' + y + 'l-' + (l * .5) + ' ' + (l * .7) + 'M' + x + ' ' + y + 'l' + (l * .5) + ' ' + (l * .7) + '" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>';
    }
    var balls = '';
    for (k = 0; k < 12; k++) {
      var bx = 50 + k * 100, by = 10 + Math.sin(bx / 60) * 4, c2 = COLS[k % COLS.length];
      balls += '<circle cx="' + bx + '" cy="' + (by + 9) + '" r="7" fill="' + c2[0] + '"/><circle cx="' + (bx - 2.5) + '" cy="' + (by + 6.5) + '" r="2" fill="#fff" opacity=".55"/>';
    }
    var d = document.createElement('div'); d.className = 'xm-foot'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 1200 28" preserveAspectRatio="none">' + g + '</svg><svg class="b" viewBox="0 0 1200 28" preserveAspectRatio="none">' + balls + '</svg>';
    f.insertBefore(d, f.firstChild);
    var gifts = document.createElement('div'); gifts.className = 'xm-gifts'; gifts.setAttribute('aria-hidden', 'true');
    gifts.innerHTML = '<svg viewBox="0 0 150 80" aria-hidden="true">'
      + '<rect x="8" y="30" width="46" height="46" rx="3" fill="#D62839"/><rect x="27" y="30" width="8" height="46" fill="#E3A92B"/><rect x="8" y="48" width="46" height="8" fill="#E3A92B"/><path d="M31 30C22 18 12 22 18 28ZM31 30C40 18 50 22 44 28Z" fill="#E3A92B"/>'
      + '<rect x="58" y="44" width="36" height="32" rx="3" fill="#2a6fd6"/><rect x="72" y="44" width="7" height="32" fill="#F6F1E7"/><path d="M75.5 44C68 34 60 38 65 42ZM75.5 44C83 34 91 38 86 42Z" fill="#F6F1E7"/>'
      + '<rect x="98" y="22" width="44" height="54" rx="3" fill="#2BB673"/><rect x="116" y="22" width="8" height="54" fill="#D62839"/><rect x="98" y="44" width="44" height="7" fill="#D62839"/><path d="M120 22C111 10 101 14 107 20ZM120 22C129 10 139 14 133 20Z" fill="#D62839"/>'
      + '</svg>';
    f.appendChild(gifts);
  }

  /* ---------- Chispitas doradas siguiendo el ratón (solo ordenador) ---------- */
  function chispas(){
    if (!matchMedia('(pointer: fine)').matches) return;
    var last = 0;
    addEventListener('mousemove', function(e){
      var t = performance.now(); if (t - last < 60) return; last = t;
      var s = document.createElement('span'); s.className = 'xm-spark'; s.setAttribute('aria-hidden', 'true');
      s.style.left = (e.clientX + (Math.random() * 14 - 7)) + 'px'; s.style.top = (e.clientY + (Math.random() * 14 - 7)) + 'px';
      s.innerHTML = '<svg viewBox="0 0 20 20"><path d="M10 0L12 8L20 10L12 12L10 20L8 12L0 10L8 8Z" fill="#F2B33D"/></svg>';
      document.body.appendChild(s); setTimeout(function(){ s.remove(); }, 900);
    }, { passive: true });
  }

  /* ---------- Botón para activar / desactivar animaciones ---------- */
  function boton(){
    var b = document.createElement('button'); b.type = 'button'; b.className = 'xm-toggle';
    var txt = anim ? 'Desactivar animaciones navideñas' : 'Activar animaciones navideñas';
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' + txt;
    b.addEventListener('click', function(){ try { localStorage.setItem('pc-xm-anim', anim ? 'off' : 'on'); } catch (e) {} location.reload(); });
    var spot = document.querySelector('#menu .ct') || document.querySelector('footer .w') || document.querySelector('footer');
    if (spot) spot.appendChild(b);
  }
})();
