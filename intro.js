/* Game title screen shown on the TV before the lobby.
   Usage, right after <body>:  <script src="../intro.js" data-style="glass" data-title="Draw the Story" data-tag="..."></script>
   Colors come from the game's theme.css and the glass look from glass.css. It stays until the Space bar is pressed (or the screen is clicked/tapped).
   Add ?nointro to the URL to skip it (handy for testing). */
(function () {
  var me = document.currentScript;
  if (!me || /[?&]nointro\b/.test(location.search)) return;
  var style = me.getAttribute("data-style") || "blitz";
  var title = me.getAttribute("data-title") || document.title;
  var tag = me.getAttribute("data-tag") || "";
  var base = me.src.replace(/intro\.js.*$/, "");

  var css = `
#intro{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;overflow:hidden;cursor:pointer;background:var(--mesh,#16123d);color:var(--ink);
  transition:opacity .6s ease;font-family:var(--fb,system-ui,sans-serif);text-align:center;user-select:none;isolation:isolate}
#intro.out{opacity:0;pointer-events:none}
#intro{--x1:34vw;--y1:50vh;--d1:88vh;--r1:30deg;--x2:82vw;--y2:84vh;--d2:46vh;--r2:190deg}
#intro .in{display:grid;justify-items:center;align-content:space-between;gap:3vh;padding:6vh 6vw 5.5vh;width:min(76vw,135vh);min-height:66vh;border-radius:40px;
  background:var(--bg2);border:1px solid var(--edge);box-shadow:inset 0 1px 0 var(--hi),0 6vh 12vh -4vh var(--drop);
  -webkit-backdrop-filter:blur(30px) saturate(1.35);backdrop-filter:blur(30px) saturate(1.35);animation:iRise .8s cubic-bezier(.2,.8,.3,1) both}
#intro .crownI{height:11vh}
#intro .kick{font-weight:500;font-size:2.2vh;color:var(--dim);margin-top:1.4vh}
#intro h1{font:600 min(13vh,8.4vw)/1 var(--fd,sans-serif);letter-spacing:-.045em;margin:0;color:var(--ink);text-wrap:balance}
#intro .tag{font-weight:500;font-size:2.8vh;color:var(--dim);margin-top:2.4vh}
#intro .go{font-weight:500;font-size:2.2vh;min-height:0;width:auto;max-width:none;border:1px solid var(--edge);border-radius:99px;padding:1.3vh 3vh;background:var(--bg2)}
#intro .go b{font-weight:600;color:var(--accent)}
@keyframes iRise{from{opacity:0;transform:translateY(3vh)}}
@media (prefers-reduced-motion:reduce){#intro .in{animation:none!important}}
`;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var el = document.createElement("div");
  el.id = "intro";
  el.className = style;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", title);
  el.innerHTML =
    '<i class="s2"></i><i class="s1"></i><i class="s3"></i><i class="s4"></i><div class="in"><div><img class="crownI" src="' + base + 'logo.png" alt=""><div class="kick">VKMI</div></div>' +
    "<div><h1>" + esc(title) + "</h1>" + (tag ? '<div class="tag">' + esc(tag) + "</div>" : "") + "</div>" +
    '<div class="go">Press <b>Space</b> to start</div></div>';
  document.body.appendChild(el);

  var done = false;
  function close() {
    if (done) return;
    done = true;
    window.removeEventListener("keydown", onKey, true);
    el.classList.add("out");
    setTimeout(function () { el.remove(); }, 800);
  }
  // While the title shows, keys do not reach the game's own shortcuts; only Space moves on to the home screen.
  function onKey(e) { e.preventDefault(); e.stopImmediatePropagation(); if (e.code === "Space" || e.key === " ") close(); }
  window.addEventListener("keydown", onKey, true);
  el.addEventListener("click", close);
})();
