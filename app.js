// Shared behavior: theme toggle, reading progress, scroll-triggered code error, and the home-page infographics.
(function () {
  var root = document.documentElement;
  var bar = document.getElementById("progress");

  // 1. Reading progress bar
  function progress() {
    var max = root.scrollHeight - root.clientHeight;
    bar.style.width = (max > 0 ? (root.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", progress, { passive: true });
  progress();

  // 2. Theme toggle (kept in memory only)
  document.getElementById("theme").addEventListener("click", function () {
    var light = getComputedStyle(root).getPropertyValue("--bg").trim() === "#fff";
    root.setAttribute("data-theme", light ? "dark" : "light");
  });

  // 3. Reveal the code error when the block scrolls into view
  var bug = document.querySelector(".bug");
  if (bug) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es, o) {
        if (es[0].isIntersecting) { bug.classList.add("seen"); o.disconnect(); }
      }, { threshold: 0.6 }).observe(bug);
    } else { bug.classList.add("seen"); }
  }

  // 4. Home page infographics: timeline + bar chart share one selection
  var tl = document.getElementById("tl");
  if (!tl || typeof JOURNEY === "undefined") return;
  var chart = document.getElementById("chart"), labels = document.getElementById("labels");
  var panel = document.getElementById("panel"), seg = document.querySelectorAll(".seg button");
  var metric = "difficulty", picked = 0;

  JOURNEY.forEach(function (j, i) {
    var li = document.createElement("li");
    li.innerHTML = '<button type="button" aria-label="' + j.title + '"></button><span>' + j.short + "</span>";
    li.firstChild.style.setProperty("--c", j.color);
    li.firstChild.onclick = function () { pick(i); };
    tl.appendChild(li);

    var c = document.createElement("button");
    c.type = "button"; c.className = "col"; c.setAttribute("aria-label", j.title);
    c.innerHTML = '<b></b><div class="bar" style="height:0"></div>';
    c.style.setProperty("--c", j.color);
    c.onclick = function () { pick(i); };
    chart.appendChild(c);

    var l = document.createElement("span"); l.textContent = j.short; labels.appendChild(l);
  });

  function draw() {
    JOURNEY.forEach(function (j, i) {
      var col = chart.children[i];
      col.firstChild.textContent = j[metric];
      col.lastChild.style.height = (j[metric] / 5) * 85 + "%";
      col.setAttribute("aria-pressed", i === picked);
      tl.children[i].firstChild.setAttribute("aria-pressed", i === picked);
    });
    var j = JOURNEY[picked];
    panel.style.setProperty("--c", j.color);
    panel.innerHTML = "<h3>" + j.title + "</h3><p>" + j.summary + "</p><p class='hint'>difficulty " + j.difficulty +
      "/5, confidence " + j.confidence + '/5</p><a href="' + j.file + '">Read this post</a>';
  }
  function pick(i) { picked = i; draw(); }

  seg.forEach(function (b) {
    b.onclick = function () {
      metric = b.dataset.m;
      seg.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      draw();
    };
  });
  draw();
})();
