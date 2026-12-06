// Contact page: copy button + a message form that checks the fields, then opens the visitor's email app.
(function () {
  var TO = "aisat.clapis233970@gmail.com";

  // Copy the email address
  var copy = document.getElementById("copy");
  copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Copied!"; setTimeout(function () { copy.textContent = "Copy"; }, 1500); };
    if (navigator.clipboard) { navigator.clipboard.writeText(TO).then(done, done); } else { done(); }
  });

  // Form with inline validation
  var f = document.getElementById("cf");
  var fields = [
    { el: f.name, err: document.getElementById("en"), msg: "Please enter your name.", ok: function (v) { return v.trim().length > 0; } },
    { el: f.email, err: document.getElementById("ee"), msg: "Please enter a valid email.", ok: function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); } },
    { el: f.message, err: document.getElementById("em"), msg: "Please write a message.", ok: function (v) { return v.trim().length > 0; } }
  ];
  function check(x) {
    var good = x.ok(x.el.value);
    x.err.textContent = good ? "" : x.msg;
    x.el.classList.toggle("bad", !good);
    return good;
  }
  fields.forEach(function (x) { x.el.addEventListener("input", function () { if (x.el.classList.contains("bad")) check(x); }); });

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var all = fields.map(check).every(Boolean);
    if (!all) return;
    // There is no server, so build an email and hand it to the visitor's mail app
    var subject = "Message from " + f.name.value.trim() + " via Hello World-Journey";
    var body = f.message.value.trim() + "\n\nFrom: " + f.name.value.trim() + " (" + f.email.value.trim() + ")";
    document.getElementById("st").textContent = "Opening your email app...";
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();