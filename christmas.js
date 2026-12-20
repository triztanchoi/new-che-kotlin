/* Christmas layer: snowfall, string lights and a poinsettia drawing.
   Options go on the <script> tag:
     data-snow="#ffffff"   snow color (use something darker on light pages)
     data-lights="off"     hide the string lights                          */
(function () {
  var script = document.currentScript;
  var snowColor = (script && script.dataset.snow) || '#ffffff';
  var showLights = !(script && script.dataset.lights === 'off');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Poinsettia sprite, used on the hub as <use href="#poinsettia"> */
  var bract = 'M0 0 C-13 -13 -14 -38 0 -54 C14 -38 13 -13 0 0Z';
  var leaf = 'M0 0 C-10 -10 -12 -30 0 -48 C12 -30 10 -10 0 0Z';
  var g = '';
  [20, 140, 260].forEach(function (a) { g += '<path class="p-leaf" d="' + leaf + '" transform="rotate(' + a + ') scale(.95)"/>'; });
  for (var i = 0; i < 8; i++) g += '<path class="p-bract-a" d="' + bract + '" transform="rotate(' + (i * 45) + ')"/>';
  for (var j = 0; j < 8; j++) g += '<path class="p-bract-b" d="' + bract + '" transform="rotate(' + (j * 45 + 22.5) + ') scale(.72)"/>';
  g += '<circle class="p-eye" r="4"/><circle class="p-eye" cx="-5" cy="-3" r="2.6"/><circle class="p-eye" cx="5" cy="-3" r="2.6"/><circle class="p-eye" cx="0" cy="6" r="2.6"/>';
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><symbol id="poinsettia" viewBox="-60 -60 120 120">' + g + '</symbol></svg>';

  function lights() {
    var el = document.createElement('div');
    el.className = 'xmas-lights';
    el.setAttribute('aria-hidden', 'true');
    var colors = ['#E5484D', '#F2C14E', '#4CAF7A', '#F6F1E8', '#5B93D9'];
    var n = Math.max(10, Math.round(innerWidth / 38));
    for (var k = 0; k < n; k++) {
      var b = document.createElement('i');
      b.className = 'xmas-bulb';
      b.style.setProperty('--c', colors[k % colors.length]);
      b.style.setProperty('--d', ((k * 0.37) % 2.6).toFixed(2) + 's');
      el.appendChild(b);
    }
    document.body.appendChild(el);
  }

  function snow() {
    if (reduce) return;
    var c = document.createElement('canvas');
    c.className = 'xmas-snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), w, h, flakes = [], dpr = Math.min(devicePixelRatio || 1, 2);
    function size() {
      w = innerWidth; h = innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(90, Math.max(35, w / 14)));
      while (flakes.length < count) flakes.push(make(true));
      flakes.length = count;
    }
    function make(anywhere) {
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : -10,
               r: 1 + Math.random() * 2.6, s: 0.4 + Math.random() * 1.1,
               p: Math.random() * 6.28, d: 0.3 + Math.random() * 0.7 };
    }
    var run = true;
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) tick(); });
    function tick() {
      if (!run) return;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = snowColor;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s; f.p += 0.015; f.x += Math.sin(f.p) * f.d;
        if (f.y > h + 6) { flakes[i] = make(false); flakes[i].x = Math.random() * w; continue; }
        ctx.globalAlpha = 0.35 + f.r / 5;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    addEventListener('resize', size);
    size(); tick();
  }

  function start() {
    document.body.insertAdjacentHTML('afterbegin', sprite);
    if (showLights) lights();
    snow();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
