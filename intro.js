/* Game title screen shown on the TV before the lobby.
   Usage, right after <body>:  <script src="../intro.js" data-style="glass" data-title="Draw the Story" data-tag="..."></script>
   Styles: blitz | story | chalk | case | glass. Tap, click or any key skips it; it also leaves by itself after a few seconds.
   Add ?nointro to the URL to skip it (handy for testing). */
(function () {
  var me = document.currentScript;
  if (!me || /[?&]nointro\b/.test(location.search)) return;
  var style = me.getAttribute("data-style") || "blitz";
  var title = me.getAttribute("data-title") || document.title;
  var tag = me.getAttribute("data-tag") || "";
  var base = me.src.replace(/intro\.js.*$/, "");
  var HOLD = 5200;

  var css = `
#intro{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;overflow:hidden;cursor:pointer;
  transition:opacity .7s ease,transform .7s ease;font-family:var(--fb,Nunito,system-ui,sans-serif);text-align:center;user-select:none}
#intro.out{opacity:0;transform:scale(1.06);pointer-events:none}
#intro .in{position:relative;display:grid;justify-items:center;gap:2.2vh;padding:6vh 6vw;max-width:92vw}
#intro .crownI{height:15vh;animation:iDrop .9s cubic-bezier(.2,1.4,.4,1) both}
#intro .kick{font:900 3.2vh var(--fb,Nunito,sans-serif);letter-spacing:.5em;text-indent:.5em;opacity:.85;animation:iFade .8s .35s both}
#intro h1{font-family:var(--fd,"Lilita One",sans-serif);font-size:min(15vh,11vw);line-height:1;margin:0;animation:iPop .9s .5s cubic-bezier(.2,1.5,.4,1) both}
#intro .tag{font:800 3.4vh var(--fb,Nunito,sans-serif);opacity:.9;max-width:70vw;animation:iFade .8s 1.1s both}
#intro .go{position:absolute;bottom:5vh;left:0;right:0;font:900 2.4vh var(--fb,Nunito,sans-serif);letter-spacing:.2em;opacity:0;animation:iFade .6s 1.8s both,iBlink 1.6s 2.4s infinite}
#intro .bar{position:absolute;left:0;bottom:0;height:.8vh;width:100%;transform-origin:left;animation:iBar ${HOLD}ms linear both}
@keyframes iDrop{from{transform:translateY(-30vh) scale(.5);opacity:0}}
@keyframes iPop{from{transform:scale(.3);opacity:0}}
@keyframes iFade{from{opacity:0;transform:translateY(2vh)}}
@keyframes iBlink{50%{opacity:.35}}
@keyframes iBar{from{transform:scaleX(0)}}
@keyframes iSpin{to{transform:rotate(360deg)}}
@keyframes iFloat{50%{transform:translateY(-1.5vh)}}

/* Bible Buzzer Blitz: night purple, gold, spinning light rays */
#intro.blitz{background:radial-gradient(circle at 50% 45%,#3a2f96 0%,#16123d 65%);color:#fff8e7}
#intro.blitz::before{content:"";position:absolute;width:250vmax;height:250vmax;left:50%;top:45%;margin:-125vmax 0 0 -125vmax;
  background:repeating-conic-gradient(#ffc84522 0 6deg,transparent 6deg 18deg);animation:iSpin 40s linear infinite}
#intro.blitz h1{color:#ffc845;text-shadow:0 .06em 0 #b8860b,0 .12em 0 #0006,0 0 .5em #ffc84566}
#intro.blitz .kick,#intro.blitz .go{color:#b9b3e6}
#intro.blitz .bar{background:#ffc845}

/* Who Am I: sunny storybook sky, clouds, white card */
#intro.story{background:radial-gradient(30vw 9vw at 14% 20%,#fff 60%,transparent 62%),radial-gradient(34vw 10vw at 86% 14%,#fff 60%,transparent 62%),
  radial-gradient(28vw 8vw at 75% 88%,#ffffffcc 60%,transparent 62%),linear-gradient(#8fd3ff,#d7f0ff 60%,#fff6dc);color:#1d2a5b}
#intro.story .in{background:#fff;border-radius:6vh;box-shadow:0 1.2vh 0 #1d2a5b22,0 3vh 8vh #1d2a5b33;border:.5vh solid #1d2a5b14;animation:iFloat 4s 1.5s ease-in-out infinite}
#intro.story h1{color:#e0890a;font-weight:700;text-shadow:0 .06em 0 #ffd27a}
#intro.story h1 span{display:inline-block;animation:iPop .6s cubic-bezier(.2,1.6,.4,1) both}
#intro.story .kick{color:#2b7de9}#intro.story .tag{color:#5a6894}#intro.story .go{color:#1d2a5b}
#intro.story .bar{background:#ffb627}

/* Verse Race: chalkboard with wooden frame, chalk writing */
#intro.chalk{background:radial-gradient(70vw 40vw at 30% 20%,#ffffff12,transparent 60%),#21443a;color:#f6f3e8;
  box-shadow:inset 0 0 0 2.4vh #9c6b3f,inset 0 0 0 3vh #6e4726,inset 0 0 12vh #0008}
#intro.chalk h1{font-weight:400;color:#fff;text-shadow:0 0 .06em #fff,0 0 .2em #ffffff55;letter-spacing:.02em;
  clip-path:inset(0 100% 0 0);animation:iWrite 1.6s .5s steps(24) both}
#intro.chalk h1::after{content:"";display:block;height:.07em;margin:.15em auto 0;width:80%;background:#ffe066;border-radius:1em;opacity:.9}
#intro.chalk .kick{color:#ffe066}#intro.chalk .tag{color:#b8cfc4}#intro.chalk .go{color:#ffe066;bottom:6vh}
#intro.chalk .bar{background:#ffe066;bottom:3vh;left:3vh;width:calc(100% - 6vh)}
#intro.chalk .crownI{filter:drop-shadow(0 0 .6vh #fff8)}
@keyframes iWrite{to{clip-path:inset(0 0 0 0)}}

/* Fact or Fake: detective's desk, manila case file, rubber stamp */
#intro.case{background:repeating-linear-gradient(92deg,#ffffff05 0 2px,transparent 2px 9px),radial-gradient(90vw 60vw at 70% 0%,#5a4330 0%,transparent 60%),#2b2119;color:#2b2119}
#intro.case .in{background:#f3e2b8;border-radius:1vh 4vh 1vh 1vh;box-shadow:0 3vh 7vh #000a,inset 0 0 0 .3vh #c9b07a;margin-top:4vh;transform:rotate(-1.5deg)}
#intro.case .in::before{content:"CASE FILE";position:absolute;top:-4.6vh;left:4vw;background:#f3e2b8;color:#7a6440;font:900 2.4vh var(--fb,Nunito,sans-serif);
  letter-spacing:.2em;padding:1.2vh 3vw .6vh;border-radius:2vh 2vh 0 0;box-shadow:inset 0 .3vh 0 #c9b07a}
#intro.case h1{font-weight:400;color:#2b2119;overflow:hidden;white-space:nowrap;width:0;margin:0 auto;animation:iType 1.3s .5s steps(12) forwards}
#intro.case .kick{color:#7a6440}#intro.case .tag{color:#5b4a35}#intro.case .go{color:#f2c14e}
#intro.case .stampI{position:absolute;right:2.5vw;top:3vh;font:400 6vh var(--fd,monospace);color:#c8322b;border:.5vh double #c8322b;padding:.6vh 2vw;border-radius:1vh;
  transform:rotate(-12deg);mix-blend-mode:multiply;animation:iStamp .35s 2s cubic-bezier(.3,1.6,.5,1) both}
#intro.case .bar{background:#f2c14e}
@keyframes iType{to{width:var(--w,12ch)}}
@keyframes iStamp{from{transform:rotate(-12deg) scale(3);opacity:0}}

/* Draw the Story: stained-glass church window at night */
#intro.glass{background:linear-gradient(135deg,#c9a23a22 1px,transparent 1px) 0 0/90px 90px,linear-gradient(45deg,#c9a23a22 1px,transparent 1px) 0 0/90px 90px,
  radial-gradient(50vw 40vw at 12% 18%,#b3123c66,transparent 70%),radial-gradient(55vw 45vw at 88% 22%,#1450c866,transparent 70%),
  radial-gradient(55vw 45vw at 30% 100%,#0f8a5a55,transparent 70%),radial-gradient(45vw 40vw at 85% 95%,#7b2cbf66,transparent 70%),#0b1030;color:#fdf6e3}
#intro.glass .in{border:.6vh solid #c9a23a;border-radius:50% 50% 3vh 3vh/30% 30% 3vh 3vh;padding:12vh 7vw 7vh;background:#0b1030cc;
  box-shadow:inset 0 0 0 1vh #0b1030,inset 0 0 0 1.3vh #c9a23a88,inset 0 0 8vh #f5c54233,0 0 10vh #f5c54244}
#intro.glass h1{font-weight:900;letter-spacing:.04em;color:#f5c542;text-shadow:0 0 .3em #f5c54299;animation:iPop .9s .5s both,iGlow 2.6s 1.4s ease-in-out infinite}
#intro.glass .kick{color:#7fd1ff}#intro.glass .tag{color:#c3c8ea}#intro.glass .go{color:#f5c542}
#intro.glass .bar{background:linear-gradient(90deg,#b3123c,#f5c542,#1450c8,#0f8a5a,#7b2cbf)}
@keyframes iGlow{50%{text-shadow:0 0 .6em #f5c542,0 0 1.2em #f5c54266}}
@media (prefers-reduced-motion:reduce){#intro *{animation:none!important;clip-path:none!important;width:auto!important}}
`;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var h1 = esc(title);
  if (style === "story") h1 = Array.from(title).map(function (ch, i) {
    return ch === " " ? " " : '<span style="animation-delay:' + (0.5 + i * 0.06).toFixed(2) + 's">' + esc(ch) + "</span>";
  }).join("");

  var el = document.createElement("div");
  el.id = "intro";
  el.className = style;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", title);
  el.innerHTML =
    '<div class="in">' +
    '<img class="crownI" src="' + base + 'logo.png" alt="">' +
    '<div class="kick">VKMI</div>' +
    '<h1 style="--w:' + (title.length + 1) + 'ch">' + h1 + "</h1>" +
    (tag ? '<div class="tag">' + esc(tag) + "</div>" : "") +
    (style === "case" ? '<div class="stampI">OPEN</div>' : "") +
    "</div>" +
    '<div class="go">TAP OR PRESS ANY KEY</div><div class="bar"></div>';
  document.body.appendChild(el);

  var done = false, timer = setTimeout(close, HOLD);
  function close() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    window.removeEventListener("keydown", onKey, true);
    el.classList.add("out");
    setTimeout(function () { el.remove(); }, 800);
  }
  // While the title shows, a key only skips it; it does not reach the game's own shortcuts.
  function onKey(e) { e.preventDefault(); e.stopImmediatePropagation(); close(); }
  window.addEventListener("keydown", onKey, true);
  el.addEventListener("click", close);
})();
