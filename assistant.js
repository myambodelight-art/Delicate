/* Delicate & Co free quote assistant — no server, no API, no cost. Add <script src="assistant.js"></script> before </body>. */
(function () {
  var WA = (window.PROVIDERS && Object.values(window.PROVIDERS)[0] || {}).whatsapp || "263780197527";
  var S = [ // [name, price|null, keyword regex]
    ["Plagiarism Check & Paraphrasing", 10, /plagiar|paraphras|similarity|turnitin/i],
    ["AI Detection & Humanizing", 10, /\bai\b|humani[sz]|detect/i],
    ["Plagiarism + AI Combined", 15, null],
    ["Research Proposal", 10, /proposal/i],
    ["Dissertation Chapter 1", 15, /chapter ?(1|one)\b|introduction/i],
    ["Dissertation Chapter 2", 20, /chapter ?(2|two)\b|literature/i],
    ["Dissertation Chapter 3", 20, /chapter ?(3|three)\b|methodolog/i],
    ["Dissertation Chapter 4 (with SPSS)", 25, /chapter ?(4|four)\b|findings/i],
    ["Dissertation Chapter 5", 20, /chapter ?(5|five)\b|conclusion|recommendation/i],
    ["IBM SPSS Statistical Analysis", null, /spss|statistic/i],
    ["Data Collection Assistance", null, /data collection|questionnaire|google form|survey/i],
    ["Academic Editing & Proofreading", null, /edit|proofread|format/i],
    ["Website Creation", 30, /website|web site/i]
  ];
  var css = document.createElement("style");
  css.textContent = "#dcA-b{position:fixed;right:16px;bottom:16px;z-index:999;border:0;border-radius:99px;padding:13px 18px;background:#C9A24B;color:#14213D;font:700 14px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px #0004}" +
    "#dcA-p{position:fixed;right:16px;bottom:72px;z-index:999;width:min(370px,calc(100vw - 32px));max-height:80vh;background:#fff;border-radius:16px;box-shadow:0 16px 48px #0005;display:none;flex-direction:column;overflow:hidden;font:14px/1.45 Inter,system-ui,sans-serif;color:#1c2333}" +
    "#dcA-p.on{display:flex}#dcA-h{background:#14213D;color:#fff;padding:12px 14px;font-weight:700}#dcA-c{padding:12px;overflow:auto;background:#F7F4ED}" +
    "#dcA-c input[type=text]{width:100%;padding:10px;border:1px solid #e5e0d3;border-radius:10px;font:16px Inter,system-ui,sans-serif}" +
    "#dcA-g{width:100%;margin:8px 0;padding:10px;border:0;border-radius:10px;background:#14213D;color:#fff;font-weight:700;cursor:pointer}" +
    "#dcA-l label{display:flex;gap:8px;align-items:center;padding:6px 2px;font-size:13.5px;cursor:pointer}#dcA-l label span{margin-left:auto;font-weight:700}" +
    "#dcA-t{display:flex;justify-content:space-between;padding:12px;background:#fff;border-top:1px solid #e5e0d3;font-weight:700}" +
    ".dcA-a{display:block;text-align:center;padding:12px;font-weight:700;text-decoration:none;font-size:14px}#dcA-w{background:#25D366;color:#073}#dcA-o{background:#C9A24B;color:#14213D}";
  document.head.appendChild(css);
  var b = document.createElement("button"); b.id = "dcA-b"; b.textContent = "💬 Get a quote";
  var p = document.createElement("div"); p.id = "dcA-p";
  p.innerHTML = '<div id="dcA-h">Instant quote</div><div id="dcA-c"><input type="text" id="dcA-i" placeholder="e.g. chapter 3 and plagiarism check" maxlength="200"><button id="dcA-g">Work out my quote</button><div id="dcA-l"></div><small id="dcA-n" style="color:#6b7280"></small></div><div id="dcA-t"><span>Estimate</span><span id="dcA-s">$0</span></div><a class="dcA-a" id="dcA-w" target="_blank" rel="noopener">Send quote on WhatsApp</a><a class="dcA-a" id="dcA-o" href="portal.html">Order online →</a>';
  document.body.appendChild(p); document.body.appendChild(b);
  var L = p.querySelector("#dcA-l");
  S.forEach(function (s, i) {
    var l = document.createElement("label"), c = document.createElement("input"); c.type = "checkbox"; c.dataset.i = i;
    var n = document.createElement("div"); n.textContent = s[0];
    var pr = document.createElement("span"); pr.textContent = s[1] ? "$" + s[1] : "quote";
    l.appendChild(c); l.appendChild(n); l.appendChild(pr); L.appendChild(l);
  });
  var boxes = L.querySelectorAll("input");
  function total() {
    var t = 0, q = 0, names = [];
    boxes.forEach(function (c) { if (c.checked) { var s = S[c.dataset.i]; names.push(s[0]); s[1] ? t += s[1] : q++; } });
    p.querySelector("#dcA-s").textContent = "$" + t + (q ? " + quote" : "");
    p.querySelector("#dcA-n").textContent = "Estimate only — we confirm the final price after seeing your documents.";
    var msg = names.length ? "Hi Delicate & Co, I'd like a quote for: " + names.join(", ") + ". Estimate: $" + t + (q ? " + quoted items" : "") + "." : "Hi Delicate & Co, I'd like a quote.";
    p.querySelector("#dcA-w").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  }
  L.onchange = total; total();
  p.querySelector("#dcA-g").onclick = function () {
    var t = p.querySelector("#dcA-i").value;
    boxes.forEach(function (c) { c.checked = false; });
    var hit = [];
    S.forEach(function (s, i) { if (s[2] && s[2].test(t)) hit.push(i); });
    if (/full|whole|all chapters|complete dissertation/i.test(t)) [4, 5, 6, 7, 8].forEach(function (i) { if (hit.indexOf(i) < 0) hit.push(i); });
    if (hit.indexOf(0) >= 0 && hit.indexOf(1) >= 0) { hit = hit.filter(function (i) { return i > 1; }); hit.push(2); }
    hit.forEach(function (i) { boxes[i].checked = true; });
    total();
  };
  p.querySelector("#dcA-i").onkeydown = function (e) { if (e.key === "Enter") p.querySelector("#dcA-g").click(); };
  b.onclick = function () { p.classList.toggle("on"); };
})();
