/* Christmas scrapbook layer: string of lights, faint snow, wobble filter and doodle drawings.
   Options on the <script> tag:
     data-snow="#ffffff"    snow color
     data-snow-count="0"    turn the snow off (any number sets the maximum)
     data-lights="off"      hide the string of lights                                    */
(function () {
  var script = document.currentScript;
  var o = (script && script.dataset) || {};
  var snowColor = o.snow || '#fffdf6';
  var maxFlakes = o.snowCount !== undefined ? parseInt(o.snowCount, 10) : 28;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- drawings (pen strokes, a little uneven on purpose) ---- */
  var D = {
    star:    'M32 5 L39 23 L58 26 L43 38 L47 57 L31 46 L15 58 L22 39 L6 25 L25 23 Z',
    heart:   'M32 57 C10 41 5 25 15 15 C24 8 32 15 33 21 C36 13 46 8 54 16 C62 27 52 43 32 57Z',
    bell:    'M32 9 C20 11 19 28 16 38 L9 49 L55 49 L48 38 C45 28 44 11 32 9Z M25 53 C27 60 37 60 39 53 M32 4 L32 9',
    tree:    'M32 5 L19 23 L27 23 L12 41 L24 41 L9 57 L55 57 L40 41 L52 41 L37 23 L45 23 Z M31 57 L32 63',
    gift:    'M10 27 L54 26 L55 57 L9 56 Z M7 18 L57 18 L56 27 L8 27 Z M32 18 L32 56 M32 18 C24 5 13 10 20 16 C24 19 30 18 32 18 C34 18 41 19 45 16 C51 10 40 5 32 18',
    cane:    'M40 61 L40 22 C40 7 22 8 22 21 M35 52 L45 47 M35 42 L45 37 M35 32 L45 27',
    sock:    'M22 6 L43 7 L42 35 L55 46 C59 52 52 59 45 56 L24 44 C19 41 22 38 22 33 Z M22 14 L42 15',
    snowman: 'M32 31 m-11 0 a11 12 0 1 0 22 0 a11 12 0 1 0 -22 0 M32 55 m-15 0 a15 14 0 1 0 30 0 a15 14 0 1 0 -30 0 M23 20 L41 19 M26 19 L28 7 L37 7 L38 19 M28 28 L28.2 28 M36 28 L36.2 28 M31 33 L38 34 M32 46 L32.2 46 M32 52 L32.2 52',
    paw:     'M32 38 C21 38 17 49 23 54 C28 58 37 58 41 54 C47 49 43 38 32 38Z M13 30 m-4.5 0 a4.5 6 0 1 0 9 0 a4.5 6 0 1 0 -9 0 M26 18 m-4.5 0 a4.5 6 0 1 0 9 0 a4.5 6 0 1 0 -9 0 M40 18 m-4.5 0 a4.5 6 0 1 0 9 0 a4.5 6 0 1 0 -9 0 M53 30 m-4.5 0 a4.5 6 0 1 0 9 0 a4.5 6 0 1 0 -9 0',
    note:    'M23 47 L24 14 L49 8 L48 41 M23 47 C23 53 13 54 13 48 C13 43 23 41 23 47Z M48 41 C48 47 38 48 38 42 C38 37 48 35 48 41Z',
    holly:   'M32 37 C20 30 11 34 7 43 C18 47 26 45 32 37Z M32 37 C44 30 53 34 57 43 C46 47 38 45 32 37Z M32 37 C28 26 30 18 36 12 C40 22 38 30 32 37Z',
    flake:   'M32 6 L32 58 M9 19 L55 45 M55 19 L9 45 M26 10 L32 16 L38 10 M26 54 L32 48 L38 54'
  };
  var sym = '<filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>';
  Object.keys(D).forEach(function (k) {
    sym += '<symbol id="d-' + k + '" viewBox="0 0 64 64"><path d="' + D[k] + '"/>' + (k === 'heart' || k === 'star' ? '<path class="fill" d="' + D[k] + '" opacity=".18"/>' : '') + '</symbol>';
  });
  sym += '<symbol id="d-arrow" viewBox="0 0 90 56"><path d="M5 46 C22 8 58 4 82 26 M82 26 L66 24 M82 26 L75 40"/></symbol>';
  sym += '<symbol id="d-squig" viewBox="0 0 120 16"><path d="M3 9 C15 2 22 14 34 7 S54 3 66 9 S88 14 100 6 S114 8 117 7"/></symbol>';
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' + sym + '</defs></svg>';

  /* ---- string of lights: bulbs hanging from a sagging wire ---- */
  function lights() {
    var w = Math.max(320, innerWidth);
    var colors = ['#FF4B4B', '#FFC93C', '#4DB2FF', '#FFF1C1', '#FF8A3D', '#7DE08A'];
    var box = document.createElement('div'); box.className = 'k-lights'; box.setAttribute('aria-hidden', 'true');
    var swags = Math.max(2, Math.round(w / 230));
    var sw = (w + 20) / swags, sag = Math.min(26, sw * 0.12);
    var path = '', bulbs = '', k = 0;
    for (var s = 0; s < swags; s++) {
      var x0 = -10 + s * sw, x1 = x0 + sw, y0 = 8, cx = (x0 + x1) / 2, cy = 8 + sag * 2;
      path += 'M' + x0 + ' ' + y0 + ' Q' + cx + ' ' + cy + ' ' + x1 + ' ' + y0 + ' ';
      var count = Math.max(4, Math.round(sw / 36));
      for (var i = 1; i <= count; i++) {
        var t = i / (count + 1), u = 1 - t;
        var px = u * u * x0 + 2 * u * t * cx + t * t * x1;
        var py = u * u * y0 + 2 * u * t * cy + t * t * y0;
        var dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y0 - cy);
        var rot = Math.atan2(dy, dx) * 180 / Math.PI * 0.6 + Math.sin(k * 2.1) * 4;
        var c = colors[k % colors.length];
        bulbs += '<div class="k-bulb" style="left:' + (px - 8) + 'px;top:' + (py - 1) + 'px;transform:rotate(' + rot + 'deg);--c:' + c + ';--d:' + ((k * 0.37) % 2.8).toFixed(2) + 's">' +
          '<svg viewBox="0 0 16 30"><rect x="4.5" y="0" width="7" height="7" rx="1.2" fill="#16241b"/><path d="M8 6 C16.5 10 15 22 8 29 C1 22 -.5 10 8 6Z" fill="' + c + '"/><ellipse cx="5.6" cy="14" rx="1.6" ry="3.6" fill="#fff" opacity=".55"/></svg></div>';
        k++;
      }
    }
    box.innerHTML = '<svg class="line" viewBox="0 0 ' + w + ' 112" preserveAspectRatio="none"><path d="' + path + '" fill="none" stroke="#10241a" stroke-width="2.2" stroke-linecap="round"/></svg>' + bulbs;
    document.body.appendChild(box);
  }

  function snow() {
    if (reduce || maxFlakes <= 0) return;
    var c = document.createElement('canvas'); c.className = 'xmas-snow'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), w, h, flakes = [], dpr = Math.min(devicePixelRatio || 1, 2);
    function make(any) { return { x: Math.random() * w, y: any ? Math.random() * h : -8, r: 0.9 + Math.random() * 1.6, s: 0.25 + Math.random() * 0.45, p: Math.random() * 6.28, d: 0.15 + Math.random() * 0.35 }; }
    function size() {
      w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(maxFlakes, Math.max(14, w / 16)));
      while (flakes.length < count) flakes.push(make(true));
      flakes.length = count;
    }
    var run = true;
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) tick(); });
    function tick() {
      if (!run) return;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = snowColor;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i]; f.y += f.s; f.p += 0.01; f.x += Math.sin(f.p) * f.d;
        if (f.y > h + 6) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = 0.3 + f.r / 6; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    addEventListener('resize', size); size(); tick();
  }

  function start() {
    document.body.insertAdjacentHTML('afterbegin', sprite);
    if (o.bunting !== 'off' && o.lights !== 'off') lights();
    snow();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
