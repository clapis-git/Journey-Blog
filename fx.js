// Home page effects: a field of code symbols that drift and scatter away from the cursor,
// plus a spotlight that follows the mouse inside the info panel.
(function () {
  var cv = document.getElementById("field");
  if (!cv) return;
  var ctx = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var glyphs = ["{ }", ";", "</>", "=>", "[]", "0", "1", "()", "&&", "++", "#", "fn"];
  var colors = ["#4fa6e8", "#c586c0", "#4ec9b0", "#e5c07b", "#ce9178", "#6a9955"];
  var dots = [], w = 0, h = 0, mouse = { x: -999, y: -999 };

  function size() {
    var r = cv.getBoundingClientRect(), k = window.devicePixelRatio || 1;
    w = r.width; h = r.height; cv.width = w * k; cv.height = h * k; ctx.setTransform(k, 0, 0, k, 0, 0);
    var count = Math.round(w * h / 5500);
    while (dots.length < count) dots.push({
      x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
      g: glyphs[Math.floor(Math.random() * glyphs.length)], c: colors[Math.floor(Math.random() * colors.length)],
      s: 12 + Math.random() * 14
    });
    dots.length = count;
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach(function (d) {
      var dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130 && dist > 0) { d.vx += dx / dist * .25; d.vy += dy / dist * .25; }   // push away from cursor
      d.vx *= .97; d.vy *= .97;
      d.x += d.vx + (d.vx === 0 ? 0 : 0); d.y += d.vy;
      if (d.x < -20) d.x = w + 20; if (d.x > w + 20) d.x = -20;
      if (d.y < -20) d.y = h + 20; if (d.y > h + 20) d.y = -20;
      ctx.globalAlpha = dist < 130 ? .95 : .35;
      ctx.fillStyle = d.c; ctx.font = d.s + "px JetBrains Mono, monospace";
      ctx.fillText(d.g, d.x, d.y);
    });
    if (!still) requestAnimationFrame(frame);
  }
  // keep a slow drift even when nothing is touching the symbols
  setInterval(function () { dots.forEach(function (d) { if (Math.abs(d.vx) < .05) d.vx += (Math.random() - .5) * .1; if (Math.abs(d.vy) < .05) d.vy += (Math.random() - .5) * .1; }); }, 1200);
  cv.parentNode.addEventListener("pointermove", function (e) {
    var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  cv.parentNode.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
  window.addEventListener("resize", size);
  size(); frame();

  var panel = document.getElementById("panel");
  panel.addEventListener("pointermove", function (e) {
    var r = panel.getBoundingClientRect();
    panel.style.setProperty("--mx", (e.clientX - r.left) + "px");
    panel.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
})();
