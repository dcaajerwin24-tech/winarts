// Who Am I? Reveal: Bible characters, their clues, and original cartoon portraits drawn in SVG (no outside images).
(function () {
  // ---------- drawing helpers ----------
  const SKIN = ["#e0ac7e", "#c98e5f", "#a86d43", "#8a5534"];
  const HAND = {
    down: (x, s) => [x + s * 60, 262],
    up: (x, s) => [x + s * 84, 118],
    out: (x, s) => [x + s * 102, 205],
    front: (x, s) => [x + s * 20, 236],
  };
  function arm(x, side, pose, col, skin) {
    const s = side === "L" ? -1 : 1, sx = x + s * 46, sy = 188;
    const [hx, hy] = HAND[pose](x, s);
    const ctrl = pose === "front" ? `Q${x + s * 72} 250 ${hx} ${hy}` : `L${hx} ${hy}`;
    return `<path d="M${sx} ${sy} ${ctrl}" stroke="${col}" stroke-width="24" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="12" fill="${skin}"/>`;
  }
  // A person, centred on x (head at y=130). Options: skin, robe, sleeve, stripes[], sash, hair, long, bald,
  // beard ('short'|'long'), bc (beard colour), head ('band'|'crown'|'veil'|'turban'|'wrap'), hc (headwear colour), fem, L/R arm poses.
  function fig(o, id) {
    const x = 200, sk = o.skin || SKIN[1], hr = o.hair || "#3b2414", bc = o.bc || hr, hc = o.hc || "#c9a227";
    const robeD = `M${x - 72} 300 Q${x - 64} 205 ${x - 48} 182 Q${x} 166 ${x + 48} 182 Q${x + 64} 205 ${x + 72} 300 Z`;
    let g = "";
    if (o.long) g += `<path d="M${x - 37} 122 Q${x - 50} 200 ${x - 30} 222 L${x + 30} 222 Q${x + 50} 200 ${x + 37} 122 Z" fill="${hr}"/>`;
    if (o.head === "veil") g += `<path d="M${x - 52} 220 Q${x - 54} 120 ${x} 84 Q${x + 54} 120 ${x + 52} 220 Z" fill="${hc}"/>`;
    g += `<path d="${robeD}" fill="${o.robe}"/>`;
    if (o.stripes) {
      g += `<clipPath id="cp-${id}"><path d="${robeD}"/></clipPath><g clip-path="url(#cp-${id})">` +
        o.stripes.map((c, i) => `<rect x="${x - 80}" y="${166 + i * 22}" width="160" height="22" fill="${c}"/>`).join("") + `</g>`;
    }
    if (o.sash) g += `<path d="M${x - 44} 186 L${x + 52} 262" stroke="${o.sash}" stroke-width="13" stroke-linecap="round"/>`;
    if (o.wrapLines) g += [0, 1, 2, 3, 4].map((i) => `<path d="M${x - 64} ${200 + i * 22} Q${x} ${190 + i * 22} ${x + 66} ${206 + i * 22}" stroke="#cfc6b3" stroke-width="3" fill="none"/>`).join("");
    if (o.fur) g += Array.from({ length: 28 }, (_, i) => `<circle cx="${x - 55 + ((i * 37) % 110)}" cy="${195 + ((i * 53) % 100)}" r="2.5" fill="#00000030"/>`).join("");
    g += `<rect x="${x - 11}" y="156" width="22" height="22" fill="${sk}"/>`;
    const sl = o.sleeve || o.robe;
    g += arm(x, "L", o.L || "down", sl, sk) + arm(x, "R", o.R || "down", sl, sk);
    g += `<circle cx="${x - 33}" cy="132" r="8" fill="${sk}"/><circle cx="${x + 33}" cy="132" r="8" fill="${sk}"/>`;
    g += `<circle cx="${x}" cy="130" r="34" fill="${sk}"/>`;
    if (o.bald) g += `<path d="M${x - 35} 140 Q${x - 38} 112 ${x - 26} 106 L${x - 24} 128 Z M${x + 35} 140 Q${x + 38} 112 ${x + 26} 106 L${x + 24} 128 Z" fill="${hr}"/>`;
    else if (o.head !== "veil" && o.head !== "wrap") g += `<path d="M${x - 36} 132 Q${x - 38} 90 ${x} 92 Q${x + 38} 90 ${x + 36} 132 Q${x + 26} 106 ${x} 108 Q${x - 26} 106 ${x - 36} 132 Z" fill="${hr}"/>`;
    if (o.head === "veil" || o.head === "wrap") g += `<path d="M${x - 40} 170 Q${x - 46} 96 ${x} 88 Q${x + 46} 96 ${x + 40} 170 Q${x + 36} 128 ${x + 30} 114 Q${x} 98 ${x - 30} 114 Q${x - 36} 128 ${x - 40} 170 Z" fill="${hc}"/>`;
    if (o.fem && o.head === "veil") g += `<path d="M${x - 30} 114 Q${x} 104 ${x + 30} 114 Q${x + 20} 108 ${x} 110 Q${x - 20} 108 ${x - 30} 114 Z" fill="${hr}"/>`;
    g += `<circle cx="${x - 12}" cy="128" r="4" fill="#1b1640"/><circle cx="${x + 12}" cy="128" r="4" fill="#1b1640"/>`;
    g += `<path d="M${x - 19} 117 q7 -5 13 0 M${x + 6} 117 q7 -5 13 0" stroke="${o.fem ? "#1b1640" : hr}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    if (o.fem) g += `<circle cx="${x - 20}" cy="141" r="6" fill="#ff6f6f55"/><circle cx="${x + 20}" cy="141" r="6" fill="#ff6f6f55"/>`;
    if (o.beard === "short") g += `<path d="M${x - 33} 134 Q${x - 30} 174 ${x} 177 Q${x + 30} 174 ${x + 33} 134 Q${x + 22} 152 ${x} 152 Q${x - 22} 152 ${x - 33} 134 Z" fill="${bc}"/>`;
    if (o.beard === "long") g += `<path d="M${x - 33} 134 Q${x - 34} 196 ${x} 212 Q${x + 34} 196 ${x + 33} 134 Q${x + 22} 152 ${x} 152 Q${x - 22} 152 ${x - 33} 134 Z" fill="${bc}"/>`;
    g += `<path d="M${x - 9} 146 Q${x} 154 ${x + 9} 146" stroke="${o.fem ? "#c0392b" : "#1b1640"}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    if (o.head === "band") g += `<path d="M${x - 35} 114 Q${x} 100 ${x + 35} 114" stroke="${hc}" stroke-width="7" fill="none"/>`;
    if (o.head === "turban") g += `<path d="M${x - 37} 118 Q${x - 42} 78 ${x} 76 Q${x + 42} 78 ${x + 37} 118 Q${x} 104 ${x - 37} 118 Z" fill="${hc}"/><path d="M${x - 30} 100 Q${x} 86 ${x + 32} 104" stroke="#0002" stroke-width="5" fill="none"/>`;
    if (o.head === "crown") g += `<path d="M${x - 28} 104 L${x - 31} 70 L${x - 15} 86 L${x} 62 L${x + 15} 86 L${x + 31} 70 L${x + 28} 104 Z" fill="#ffc845" stroke="#b8860b" stroke-width="2"/><circle cx="${x}" cy="92" r="4.5" fill="#e84a5f"/><circle cx="${x - 16}" cy="96" r="3.5" fill="#5ec8ff"/><circle cx="${x + 16}" cy="96" r="3.5" fill="#5ec8ff"/>`;
    const s = o.s || 1, tx = (o.x || 200) - 200 * s, ty = (o.y || 0) + 300 * (1 - s);
    return `<g transform="translate(${tx} ${ty}) scale(${s})">${g}</g>`;
  }
  const sky = (a, b, id) => `<defs><linearGradient id="sk-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#sk-${id})"/>`;
  const ground = (c, y = 250) => `<path d="M0 ${y} Q100 ${y - 14} 200 ${y} T400 ${y} V300 H0 Z" fill="${c}"/>`;
  const sun = (x, y, r, c = "#ffe28a") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  function rnd(seed) { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }
  const stars = (n, seed, maxY = 200) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${(r() * 400).toFixed(0)}" cy="${(r() * maxY).toFixed(0)}" r="${(1 + r() * 2.2).toFixed(1)}" fill="#fff8d6"/>`).join(""); };
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-14 -18 0 -42 Q14 -18 0 0 Z" fill="#ff8c42"/><path d="M0 0 Q-7 -12 0 -26 Q7 -12 0 0 Z" fill="#ffe066"/></g>`;
  const waves = (y, c, c2) => `<path d="M0 ${y} Q25 ${y - 12} 50 ${y} T100 ${y} T150 ${y} T200 ${y} T250 ${y} T300 ${y} T350 ${y} T400 ${y} V300 H0 Z" fill="${c}"/>` + (c2 ? `<path d="M0 ${y + 22} Q25 ${y + 10} 50 ${y + 22} T100 ${y + 22} T150 ${y + 22} T200 ${y + 22} T250 ${y + 22} T300 ${y + 22} T350 ${y + 22} T400 ${y + 22} V300 H0 Z" fill="${c2}"/>` : "");
  const dove = (x, y, s = 1, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><ellipse cx="0" cy="0" rx="20" ry="10" fill="#fff"/><circle cx="17" cy="-6" r="7" fill="#fff"/><path d="M23 -6 l8 2 l-8 2z" fill="#ffb347"/><circle cx="18" cy="-8" r="1.5" fill="#1b1640"/><path d="M-4 -4 Q-10 -30 10 -34 Q6 -16 6 -4 Z" fill="#eef3ff"/><path d="M-18 0 l-14 -6 l2 12z" fill="#fff"/></g>`;
  const lion = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M60 28 Q92 22 88 -12" stroke="#d9a03f" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="88" cy="-16" r="8" fill="#8a4b14"/>
    <ellipse cx="34" cy="28" rx="48" ry="26" fill="#d9a03f"/><rect x="10" y="40" width="14" height="30" rx="6" fill="#d9a03f"/><rect x="58" y="40" width="14" height="30" rx="6" fill="#d9a03f"/>
    <circle r="38" fill="#8a4b14"/><circle cx="-16" cy="-22" r="8" fill="#e8b04a"/><circle cx="16" cy="-22" r="8" fill="#e8b04a"/><circle cy="3" r="25" fill="#e8b04a"/>
    <circle cx="-9" cy="-3" r="3.5" fill="#1b1640"/><circle cx="9" cy="-3" r="3.5" fill="#1b1640"/><path d="M-6 8 L6 8 L0 14 Z" fill="#1b1640"/>
    <path d="M0 14 q-6 7 -11 2 M0 14 q6 7 11 2" stroke="#1b1640" stroke-width="2.5" fill="none"/></g>`;
  const column = (x, w = 40, top = 40, c = "#e8dcc0") => `<rect x="${x}" y="${top + 16}" width="${w}" height="${300 - top}" fill="${c}"/><rect x="${x - 8}" y="${top}" width="${w + 16}" height="18" rx="4" fill="${c}"/>` + [0.25, 0.5, 0.75].map((f) => `<line x1="${x + w * f}" y1="${top + 22}" x2="${x + w * f}" y2="300" stroke="#0002" stroke-width="3"/>`).join("");
  const wheat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + [-14, -7, 0, 7, 14].map((dx) => `<path d="M0 50 Q${dx * 0.6} 10 ${dx} -30" stroke="#c9952b" stroke-width="3" fill="none"/>` + [0, 1, 2, 3].map((k) => `<ellipse cx="${dx}" cy="${-30 + k * 8}" rx="3.5" ry="6" fill="#f0c04a"/>`).join("")).join("") + `<rect x="-12" y="14" width="24" height="7" fill="#8a5a2b"/></g>`;
  const scroll = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-18" width="52" height="36" fill="#f5e6c4"/><rect x="-32" y="-22" width="10" height="44" rx="5" fill="#a0743c"/><rect x="22" y="-22" width="10" height="44" rx="5" fill="#a0743c"/><path d="M-16 -8 H16 M-16 0 H14 M-16 8 H10" stroke="#8a6d3b" stroke-width="2"/></g>`;
  const brick = (x0, y0, w, h, c = "#c98b5a") => { let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${c}"/>`; for (let y = y0; y < y0 + h; y += 18) { s += `<line x1="${x0}" y1="${y}" x2="${x0 + w}" y2="${y}" stroke="#0003" stroke-width="2"/>`; for (let x = x0 + (((y - y0) / 18) % 2 ? 18 : 0); x < x0 + w; x += 36) s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 18}" stroke="#0003" stroke-width="2"/>`; } return s; };

  // ---------- characters ----------
  // clues go from hardest to easiest; the TV shows one more every few seconds.
  const C = [
    { id: "noah", name: "Noah", ref: "Genesis 6–9", clues: ["I lived to be 950 years old.", "I had three sons: Shem, Ham and Japheth.", "I sent out a raven and a dove.", "God told me to build a huge boat before the flood."],
      art: (id) => sky("#8fd3ff", "#d6f0ff", id) + [190, 172, 154, 136, 118].map((r, i) => `<circle cx="300" cy="230" r="${r}" fill="none" stroke="${["#ff6b6b", "#ffb347", "#ffe066", "#7bd88f", "#5ec8ff"][i]}" stroke-width="16" opacity=".8"/>`).join("") +
        `<path d="M220 205 L398 205 L376 258 L240 258 Z" fill="#8a5a2b"/><rect x="250" y="160" width="110" height="46" fill="#a86b35"/><path d="M240 162 L305 128 L370 162 Z" fill="#6e4421"/><rect x="282" y="174" width="18" height="18" fill="#3b2414"/>` +
        dove(330, 70, 1.1) + `<path d="M352 64 q10 4 14 12" stroke="#3a8a3a" stroke-width="3" fill="none"/>` +
        fig({ x: 120, s: 0.95, robe: "#7a5c3e", hair: "#eeeeee", beard: "long", skin: SKIN[1], R: "up", sash: "#c9a227" }, id) + waves(262, "#3d7fa8", "#2f6a93") },
    { id: "moses", name: "Moses", ref: "Exodus", clues: ["As a baby I floated in a basket on the Nile.", "I saw a bush that burned but did not burn up.", "My brother Aaron spoke for me.", "I led Israel out of Egypt and received the Ten Commandments."],
      art: (id) => sky("#ff9f68", "#ffd29a", id) + `<path d="M40 260 L170 70 L300 260 Z" fill="#8c7a6b"/><path d="M140 115 L170 70 L200 115 L185 108 L170 120 L155 108 Z" fill="#fff"/>` + ground("#c9a26b") +
        Array.from({ length: 10 }, (_, i) => `<line x1="200" y1="130" x2="${200 + 120 * Math.cos((i / 10) * Math.PI * 2)}" y2="${130 + 120 * Math.sin((i / 10) * Math.PI * 2)}" stroke="#fff6b0" stroke-width="6" opacity=".6"/>`).join("") +
        `<path d="M136 300 L142 120 q2 -24 22 -18" stroke="#6e4421" stroke-width="8" fill="none" stroke-linecap="round"/>` +
        fig({ robe: "#b5452f", hair: "#f2f2f2", beard: "long", sash: "#e8c15a", L: "down", R: "up", skin: SKIN[1] }, id) +
        `<g transform="translate(286 70) rotate(8)"><path d="M-40 70 V0 Q-40 -18 -22 -18 Q-4 -18 -4 0 V70 Z M2 70 V0 Q2 -18 20 -18 Q38 -18 38 0 V70 Z" fill="#b8b8b8" stroke="#777" stroke-width="3"/>${[8, 22, 36, 50].map((y) => `<path d="M-32 ${y} H-12 M10 ${y} H30" stroke="#666" stroke-width="3"/>`).join("")}</g>` },
    { id: "david", name: "David", ref: "1 Samuel 16–17", clues: ["I was the youngest of Jesse's sons.", "I played the harp for King Saul.", "I looked after my father's sheep.", "I beat a giant with a sling and a stone."],
      art: (id) => sky("#7cc6ff", "#dff3ff", id) + `<path d="M0 220 Q120 150 240 210 T400 190 V300 H0 Z" fill="#6fbf6a"/>` + ground("#5aa557", 262) +
        `<g opacity=".85"><rect x="318" y="40" width="70" height="260" rx="30" fill="#3b3b52"/><circle cx="353" cy="30" r="30" fill="#3b3b52"/><path d="M322 24 Q353 -14 384 24 Z" fill="#5c5c78"/><line x1="312" y1="10" x2="312" y2="300" stroke="#5c5c78" stroke-width="8"/></g>` +
        [[60, 270], [95, 280], [30, 285]].map(([x, y]) => `<g><circle cx="${x}" cy="${y}" r="13" fill="#fff"/><circle cx="${x + 12}" cy="${y - 6}" r="11" fill="#fff"/><circle cx="${x - 12}" cy="${y - 4}" r="11" fill="#fff"/><circle cx="${x + 20}" cy="${y - 4}" r="6" fill="#333"/></g>`).join("") +
        fig({ x: 190, robe: "#5b8c3a", hair: "#7a3e12", head: "band", hc: "#e84a5f", R: "up", skin: SKIN[0] }, id) +
        `<path d="M274 108 Q300 60 330 72 Q312 100 278 112" stroke="#8a5a2b" stroke-width="4" fill="none"/><circle cx="326" cy="74" r="8" fill="#888"/>` },
    { id: "daniel", name: "Daniel", ref: "Daniel 6", clues: ["I was taken to Babylon as a young man.", "I explained the king's dreams and the writing on the wall.", "I prayed three times a day, even when it was against the law.", "God shut the lions' mouths when I was thrown in their den."],
      art: (id) => `<rect width="400" height="300" fill="#4a3b5c"/><path d="M0 0 H400 V40 Q200 -10 0 40 Z" fill="#2c2238"/><path d="M150 0 L250 0 L320 300 L80 300 Z" fill="#fff6b0" opacity=".25"/>` + ground("#6b5a4a", 265) +
        lion(70, 210, 0.9, false) + lion(330, 210, 0.9, true) + fig({ robe: "#6b3fa0", hair: "#2b1a0e", beard: "short", sash: "#ffc845", L: "out", R: "out", skin: SKIN[2] }, id) },
    { id: "jonah", name: "Jonah", ref: "Jonah 1–3", clues: ["God sent me to the city of Nineveh.", "I ran away on a ship going to Tarshish.", "The sailors threw me into a stormy sea.", "I spent three days inside a huge fish."],
      art: (id) => sky("#5f7d99", "#a9c1d6", id) + `<path d="M40 60 q30 -30 60 0 q30 -20 50 10 H40 Z" fill="#7e93a8"/>` + waves(200, "#2f6a93") +
        `<path d="M-20 200 Q60 105 230 150 Q262 165 268 196 L222 202 L266 214 Q258 240 228 250 Q60 292 -20 200 Z" fill="#3d7fa8" stroke="#1f4f73" stroke-width="4"/><path d="M40 225 Q140 262 228 246" stroke="#9fd0ee" stroke-width="10" fill="none"/><circle cx="205" cy="170" r="11" fill="#fff"/><circle cx="208" cy="170" r="5" fill="#1b1640"/><path d="M110 150 q20 -40 40 -6" fill="#2f6a93"/>` +
        fig({ x: 318, s: 0.8, robe: "#d9b36b", hair: "#3b2414", beard: "short", R: "up", L: "up", skin: SKIN[1] }, id) + waves(262, "#3d7fa8", "#2f6a93") },
    { id: "joseph", name: "Joseph (son of Jacob)", ref: "Genesis 37–50", clues: ["I had eleven brothers.", "I dreamed that sheaves of grain bowed down to mine.", "My brothers sold me as a slave, and I became a ruler in Egypt.", "My father gave me a coat of many colors."],
      art: (id) => sky("#ffcf7a", "#fff0c8", id) + sun(320, 70, 34) + `<path d="M210 250 L280 140 L350 250 Z" fill="#e0b25a"/><path d="M280 140 L350 250 L300 250 Z" fill="#c9952b"/><path d="M40 250 L90 175 L140 250 Z" fill="#d9a646"/>` + ground("#f0cf7f") +
        fig({ x: 180, robe: "#e84a5f", sleeve: "#e84a5f", stripes: ["#e84a5f", "#ffc845", "#3fb6a8", "#5a6cf0", "#ff8c42", "#9b5de5", "#7bd88f"], hair: "#2b1a0e", head: "band", hc: "#5a6cf0", skin: SKIN[1], R: "out" }, id) },
    { id: "samson", name: "Samson", ref: "Judges 13–16", clues: ["I was a Nazirite from birth.", "I tore apart a lion with my bare hands.", "Delilah tricked me into telling my secret.", "My great strength was tied to my long, uncut hair."],
      art: (id) => `<rect width="400" height="300" fill="#a3825a"/><rect y="0" width="400" height="34" fill="#7c5f3e"/>` + column(32, 50, 30) + column(318, 50, 30) +
        `<path d="M60 90 l12 30 l-10 20 l14 30 M340 80 l-10 28 l12 22 l-14 34" stroke="#5a4630" stroke-width="3" fill="none"/>` +
        fig({ robe: "#c9a26b", hair: "#1e130b", long: true, beard: "short", L: "out", R: "out", skin: SKIN[2], sash: "#7a3e12" }, id) },
    { id: "esther", name: "Esther", ref: "Book of Esther", clues: ["My cousin Mordecai raised me.", "I became queen of Persia.", "I said, \"If I perish, I perish.\"", "I bravely saved the Jewish people from Haman's plot."],
      art: (id) => `<rect width="400" height="300" fill="#7a1f3d"/><path d="M0 0 Q40 150 0 300 Z M400 0 Q360 150 400 300 Z" fill="#b8324f"/><path d="M120 40 H280 V300 H120 Z" fill="#ffc845"/><path d="M135 55 H265 V300 H135 Z" fill="#d4a017"/>` +
        fig({ robe: "#7b3fa0", hair: "#1e130b", long: true, fem: true, head: "crown", sash: "#ffc845", R: "up", skin: SKIN[1] }, id) +
        `<line x1="284" y1="140" x2="284" y2="60" stroke="#ffc845" stroke-width="6"/><circle cx="284" cy="56" r="10" fill="#ffc845" stroke="#b8860b" stroke-width="2"/>` },
    { id: "ruth", name: "Ruth", ref: "Book of Ruth", clues: ["I came from the land of Moab.", "I told Naomi, \"Where you go, I will go.\"", "I married Boaz and became King David's great-grandmother.", "I gathered leftover grain in the fields."],
      art: (id) => sky("#8fd3ff", "#e6f6ff", id) + sun(70, 60, 28) + ground("#e7b84a", 230) + Array.from({ length: 12 }, (_, i) => wheat(20 + i * 34, 250, 0.6)).join("") +
        fig({ robe: "#8a6d3b", hair: "#3b2414", fem: true, head: "veil", hc: "#e9d8a6", L: "front", skin: SKIN[1] }, id) + wheat(222, 222, 1.1) + Array.from({ length: 8 }, (_, i) => wheat(30 + i * 50, 290, 0.7)).join("") },
    { id: "peter", name: "Peter", ref: "Gospels; Acts", clues: ["My name used to be Simon.", "I walked on water, until I got scared.", "I denied Jesus three times before the rooster crowed.", "I was a fisherman, and Jesus made me a fisher of people."],
      art: (id) => sky("#ffb88a", "#ffe2c4", id) + sun(330, 90, 30) + waves(210, "#4a8fbf") +
        fig({ x: 170, robe: "#4a6fa5", hair: "#5a4632", beard: "short", bc: "#7a6a5a", R: "out", skin: SKIN[1] }, id) +
        `<g transform="translate(272 205)"><path d="M0 0 Q30 -10 60 0 L52 60 Q30 70 8 60 Z" fill="#c9b48a" opacity=".85"/>${[10, 20, 30, 40, 50].map((x) => `<line x1="${x}" y1="-4" x2="${x - 2}" y2="64" stroke="#8a7650" stroke-width="2"/>`).join("")}${[12, 26, 40, 54].map((y) => `<line x1="4" y1="${y}" x2="56" y2="${y}" stroke="#8a7650" stroke-width="2"/>`).join("")}<ellipse cx="22" cy="40" rx="10" ry="5" fill="#ff8c42"/><ellipse cx="40" cy="28" rx="10" ry="5" fill="#ffc845"/></g>` +
        `<path d="M20 240 H360 L330 300 H50 Z" fill="#8a5a2b"/><path d="M20 240 H360" stroke="#6e4421" stroke-width="8"/>` },
    { id: "zacchaeus", name: "Zacchaeus", ref: "Luke 19:1–10", clues: ["I lived in Jericho.", "I was a chief tax collector and very rich.", "I promised to pay back four times what I had cheated.", "I was short, so I climbed a sycamore tree to see Jesus."],
      art: (id) => sky("#8fd3ff", "#e6f6ff", id) + ground("#9bc56b", 262) + `<path d="M180 300 L190 160 Q150 130 110 130 M195 170 Q250 120 300 128 M190 160 L215 300 Z" stroke="#6e4421" stroke-width="22" fill="#6e4421" stroke-linecap="round"/>` +
        [[90, 90, 60], [170, 60, 70], [260, 70, 70], [330, 110, 50], [210, 110, 55]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3f8a3a"/>`).join("") +
        fig({ x: 255, y: -80, s: 0.55, robe: "#c0392b", sash: "#ffc845", hair: "#2b1a0e", beard: "short", R: "up", L: "out", skin: SKIN[1] }, id) +
        [[60, 290], [110, 295], [300, 292], [350, 288]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="#5c4a7a"/>`).join("") },
    { id: "elijah", name: "Elijah", ref: "1 Kings 17 – 2 Kings 2", clues: ["Ravens brought me bread and meat.", "I called down fire from heaven on Mount Carmel.", "I passed my cloak to Elisha.", "I was taken up to heaven in a whirlwind by a chariot of fire."],
      art: (id) => sky("#1f2a5c", "#5a4a9a", id) + `<path d="M40 60 Q200 -20 360 60 Q200 20 80 80 Q200 50 320 100" stroke="#ffffff40" stroke-width="6" fill="none"/>` +
        fig({ y: -20, robe: "#7a5230", hair: "#f2f2f2", beard: "long", R: "up", skin: SKIN[1] }, id) +
        `<path d="M110 220 H300 L285 280 H125 Z" fill="#d14b2b" stroke="#ffc845" stroke-width="4"/><circle cx="150" cy="282" r="22" fill="none" stroke="#ffc845" stroke-width="6"/><circle cx="260" cy="282" r="22" fill="none" stroke="#ffc845" stroke-width="6"/>` +
        [[100, 240], [130, 222], [300, 230], [330, 250], [90, 270], [320, 285], [200, 222], [160, 220], [250, 222]].map(([x, y], i) => flame(x, y, 0.8 + (i % 3) * 0.25)).join("") },
    { id: "abraham", name: "Abraham", ref: "Genesis 12–25", clues: ["God called me to leave my home in Ur.", "My wife Sarah laughed when she heard she'd have a baby.", "God changed my name from Abram.", "God promised my descendants would be as many as the stars."],
      art: (id) => sky("#0d1440", "#2c2f7a", id) + stars(70, 7) + `<path d="M330 50 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40 Z" fill="#fff3b0"/>` + ground("#3b2d4a", 258) +
        `<path d="M10 258 L70 170 L130 258 Z" fill="#c9a26b"/><path d="M60 258 L70 200 L80 258 Z" fill="#3b2414"/>` +
        fig({ x: 220, robe: "#6b4f9e", sash: "#c9a227", hair: "#e0e0e0", beard: "long", head: "turban", hc: "#e9d8a6", R: "up", skin: SKIN[2] }, id) },
    { id: "mary", name: "Mary (mother of Jesus)", ref: "Luke 1–2", clues: ["I was engaged to a carpenter from Nazareth.", "The angel Gabriel visited me.", "I sang a song of praise called the Magnificat.", "I gave birth to Jesus in Bethlehem and laid him in a manger."],
      art: (id) => sky("#14204f", "#34407f", id) + stars(40, 3, 120) + `<path d="M300 40 l6 18 l18 0 l-14 11 l5 18 l-15 -11 l-15 11 l5 -18 l-14 -11 l18 0 Z" fill="#fff3b0"/><path d="M306 70 L240 300 L380 300 Z" fill="#fff3b0" opacity=".12"/>` +
        `<path d="M20 120 L200 70 L380 120" stroke="#6e4421" stroke-width="14" fill="none"/><rect x="40" y="120" width="12" height="180" fill="#6e4421"/><rect x="348" y="120" width="12" height="180" fill="#6e4421"/>` + ground("#5a4632", 262) +
        fig({ x: 170, robe: "#efe6d2", hair: "#3b2414", fem: true, head: "veil", hc: "#3f6fc4", R: "out", skin: SKIN[1] }, id) +
        `<path d="M240 250 L330 250 L318 290 L252 290 Z" fill="#8a5a2b"/><path d="M236 252 Q285 222 334 252 Z" fill="#f0c04a"/><circle cx="285" cy="238" r="40" fill="#fff6b0" opacity=".3"/>` },
    { id: "solomon", name: "Solomon", ref: "1 Kings 1–11", clues: ["My father was King David.", "The Queen of Sheba visited me.", "I built the first temple in Jerusalem.", "When God offered me anything, I asked for wisdom."],
      art: (id) => sky("#8fd3ff", "#e6f6ff", id) + `<path d="M40 80 L200 30 L360 80 Z" fill="#e8dcc0"/>` + column(56, 34, 80) + column(130, 34, 80) + column(236, 34, 80) + column(310, 34, 80) +
        fig({ robe: "#5a2a82", sash: "#ffc845", hair: "#3b2414", beard: "short", head: "crown", R: "out", skin: SKIN[2] }, id) + scroll(310, 200, 1) },
    { id: "joshua", name: "Joshua", ref: "Joshua 1–6", clues: ["I was Moses' helper.", "I was one of only two spies who gave a good report.", "I led Israel across the Jordan into the Promised Land.", "The walls of Jericho fell after we marched around them."],
      art: (id) => sky("#ffb347", "#ffe0a8", id) + brick(0, 120, 400, 140) + `<path d="M150 120 L190 160 L170 200 L210 260 M300 120 L280 170 L310 220" stroke="#3b2414" stroke-width="4" fill="none"/>` +
        `<g fill="#c98b5a" stroke="#0003" stroke-width="2"><rect x="60" y="80" width="40" height="20" transform="rotate(-20 80 90)"/><rect x="300" y="70" width="40" height="20" transform="rotate(25 320 80)"/><rect x="230" y="96" width="36" height="18" transform="rotate(12 248 105)"/></g>` + ground("#b08a5a", 270) +
        fig({ robe: "#556b2f", sash: "#8a5a2b", hair: "#3b2414", beard: "short", head: "band", hc: "#c0392b", R: "up", skin: SKIN[1] }, id) +
        `<path d="M282 118 Q320 120 340 70 L352 76 Q336 128 284 132 Z" fill="#f0e0b0" stroke="#a08050" stroke-width="3"/>` },
    { id: "gideon", name: "Gideon", ref: "Judges 6–7", clues: ["An angel found me threshing wheat in a winepress.", "I tested God with a fleece, wet and then dry.", "God cut my army down to just 300 men.", "We won with trumpets, jars and torches."],
      art: (id) => sky("#101836", "#2a3466", id) + stars(30, 11, 120) + ground("#2b2b3f", 250) + [[40, 245], [80, 248], [330, 246], [370, 250]].map(([x, y]) => flame(x, y, 0.6)).join("") +
        fig({ robe: "#8a3b2f", hair: "#3b2414", beard: "short", head: "band", hc: "#ffc845", R: "up", L: "front", skin: SKIN[1] }, id) +
        `<rect x="280" y="112" width="8" height="70" fill="#6e4421"/>` + flame(284, 116, 1.4) + `<path d="M206 222 q-22 0 -22 24 q0 30 22 34 q22 -4 22 -34 q0 -24 -22 -24 Z" fill="#b5652d"/>` },
    { id: "paul", name: "Paul", ref: "Acts 9–28; letters", clues: ["I used to be called Saul of Tarsus.", "I was shipwrecked and bitten by a snake on Malta.", "I wrote many letters that are now books of the Bible.", "A bright light blinded me on the road to Damascus."],
      art: (id) => sky("#ffd27a", "#fff3d6", id) + `<path d="M260 0 L400 0 L300 300 L170 300 Z" fill="#fff" opacity=".55"/>` + ground("#d9b36b", 250) + `<path d="M160 300 L200 250 L230 250 L300 300 Z" fill="#c09050"/>` +
        fig({ robe: "#3f6f6a", sash: "#c9a227", hair: "#2b1a0e", bald: true, beard: "short", R: "out", L: "up", skin: SKIN[1] }, id) + scroll(306, 205, 0.9) },
    { id: "john", name: "John the Baptist", ref: "Matthew 3; Luke 1", clues: ["My father Zechariah couldn't speak until I was named.", "I ate locusts and wild honey.", "I wore clothes made of camel's hair.", "I baptized Jesus in the Jordan River."],
      art: (id) => sky("#8fd3ff", "#e6f6ff", id) + `<path d="M150 0 L250 0 L230 300 L170 300 Z" fill="#fff6b0" opacity=".35"/>` + dove(200, 40, 1.2) + `<path d="M0 200 Q80 180 140 200 L140 300 H0 Z M260 200 Q330 180 400 200 V300 H260 Z" fill="#9bc56b"/>` +
        fig({ robe: "#a0743c", fur: true, hair: "#3b2414", long: true, beard: "long", L: "out", R: "out", skin: SKIN[2], sash: "#6e4421" }, id) + waves(250, "#4aa3d6", "#3a8fc0") },
    { id: "eve", name: "Eve", ref: "Genesis 2–4", clues: ["I was the first woman.", "God made me from one of Adam's ribs.", "My sons were Cain and Abel.", "A serpent tricked me into eating the forbidden fruit."],
      art: (id) => sky("#a8e6ff", "#e8fbff", id) + ground("#6fbf6a", 250) + `<rect x="300" y="110" width="26" height="160" fill="#6e4421"/><circle cx="312" cy="90" r="72" fill="#3f8a3a"/>` +
        [[280, 70], [340, 60], [300, 120], [350, 110], [265, 105]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e23b3b"/>`).join("") +
        `<path d="M330 150 q-30 10 -10 30 q20 20 -8 34" stroke="#5aa832" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="332" cy="148" r="8" fill="#5aa832"/><circle cx="334" cy="146" r="2" fill="#1b1640"/>` +
        fig({ x: 170, robe: "#4f8a3c", hair: "#7a3e12", long: true, fem: true, R: "up", skin: SKIN[1] }, id) + `<circle cx="256" cy="114" r="12" fill="#e23b3b"/><path d="M256 102 l3 -8" stroke="#3a8a3a" stroke-width="3"/>` +
        `<g fill="#3f8a3a">${[[30, 260], [70, 270], [110, 262]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="12"/>`).join("")}</g>` },
    { id: "jacob", name: "Jacob", ref: "Genesis 25–35", clues: ["I was born holding my twin brother's heel.", "I traded a bowl of stew for Esau's birthright.", "God renamed me Israel after I wrestled all night.", "I dreamed of a stairway to heaven with angels going up and down."],
      art: (id) => sky("#1a2456", "#4a4f9a", id) + stars(40, 21, 140) + `<g stroke="#c9a26b" stroke-width="8"><line x1="250" y1="300" x2="330" y2="0"/><line x1="300" y1="300" x2="380" y2="0"/>${Array.from({ length: 11 }, (_, i) => { const y = 290 - i * 28; return `<line x1="${250 + (300 - y) * 0.267}" y1="${y}" x2="${300 + (300 - y) * 0.267}" y2="${y}"/>`; }).join("")}</g>` +
        [[318, 150], [345, 60]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-6 0 Q-30 -20 -24 10 Z M6 0 Q30 -20 24 10 Z" fill="#fff"/><path d="M-9 30 L0 2 L9 30 Z" fill="#fff"/><circle cy="-4" r="7" fill="#ffe0b0"/></g>`).join("") + ground("#3b3550", 262) +
        fig({ x: 150, robe: "#8b5e3c", sash: "#c9a227", hair: "#3b2414", beard: "short", R: "up", skin: SKIN[1] }, id) + `<ellipse cx="60" cy="282" rx="30" ry="14" fill="#888"/>` },
    { id: "lazarus", name: "Lazarus", ref: "John 11–12", clues: ["I lived in Bethany.", "My sisters were Mary and Martha.", "Jesus wept when he came to my tomb.", "Jesus called me out of the tomb after I'd been dead four days."],
      art: (id) => sky("#ffd27a", "#fff3d6", id) + `<path d="M0 300 V90 Q120 30 260 70 Q330 90 340 300 Z" fill="#a89a86"/><path d="M80 300 V170 Q160 110 240 170 V300 Z" fill="#2b2420"/>` + `<circle cx="350" cy="230" r="62" fill="#8c7e6b" stroke="#6b5f50" stroke-width="5"/>` + ground("#c9b48a", 270) +
        fig({ x: 160, robe: "#f4f0e6", wrapLines: true, hair: "#3b2414", head: "wrap", hc: "#f4f0e6", L: "out", R: "out", skin: SKIN[1] }, id) },
    { id: "miriam", name: "Miriam", ref: "Exodus 2; 15", clues: ["I watched my baby brother float in a basket.", "My brothers were Moses and Aaron.", "I was called a prophetess.", "I led the women in dancing with a tambourine after crossing the Red Sea."],
      art: (id) => sky("#8fd3ff", "#e6f6ff", id) + `<path d="M0 60 Q40 50 70 70 L90 300 H0 Z" fill="#3d7fa8"/><path d="M400 60 Q360 50 330 70 L310 300 H400 Z" fill="#3d7fa8"/><path d="M10 90 Q40 80 64 96 M330 96 Q360 80 392 90" stroke="#9fd0ee" stroke-width="6" fill="none"/>` + ground("#d9c08a", 240) +
        fig({ robe: "#e8a33d", hair: "#2b1a0e", fem: true, head: "veil", hc: "#c94f4f", R: "up", L: "out", skin: SKIN[2] }, id) +
        `<circle cx="292" cy="112" r="26" fill="#f5e6c4" stroke="#a0743c" stroke-width="7"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${292 + 26 * Math.cos(i * 1.047)}" cy="${112 + 26 * Math.sin(i * 1.047)}" r="5" fill="#ffc845"/>`).join("")}<path d="M300 136 q10 30 -6 50 M306 134 q20 24 10 52" stroke="#e84a5f" stroke-width="4" fill="none"/>` },
    { id: "rahab", name: "Rahab", ref: "Joshua 2; 6", clues: ["I lived in a house built into a city wall.", "I hid two spies on my roof under stalks of flax.", "I helped the spies escape down the wall.", "I hung a scarlet cord in my window to save my family in Jericho."],
      art: (id) => sky("#ff9f68", "#ffd29a", id) + brick(0, 40, 400, 260, "#d9a06a") + `<rect x="250" y="60" width="70" height="60" fill="#3b2414"/><rect x="250" y="60" width="70" height="60" fill="none" stroke="#8a5a2b" stroke-width="6"/>` +
        `<path d="M285 116 Q300 200 272 300" stroke="#d1202f" stroke-width="7" fill="none"/>` +
        fig({ x: 160, robe: "#c46a1f", hair: "#2b1a0e", fem: true, head: "veil", hc: "#7b3fa0", R: "out", skin: SKIN[2] }, id) },
    { id: "matthew", name: "Matthew", ref: "Matthew 9:9", clues: ["My other name was Levi.", "I held a big dinner for Jesus with my friends.", "I wrote the first Gospel in the New Testament.", "I was sitting at my tax booth when Jesus said, \"Follow me.\""],
      art: (id) => sky("#8fd3ff", "#e6f6ff", id) + `<rect x="0" y="80" width="400" height="190" fill="#e8cfa0"/><path d="M0 80 L200 40 L400 80 Z" fill="#c0392b"/><path d="M0 80 L200 40 L400 80" stroke="#fff" stroke-width="6" stroke-dasharray="30 30" fill="none"/>` +
        fig({ robe: "#2e8b57", sash: "#ffc845", hair: "#2b1a0e", beard: "short", head: "turban", hc: "#fff", R: "up", skin: SKIN[1] }, id) +
        `<circle cx="284" cy="104" r="12" fill="#ffc845" stroke="#b8860b" stroke-width="3"/><rect x="40" y="232" width="320" height="68" fill="#8a5a2b"/><rect x="30" y="224" width="340" height="14" fill="#6e4421"/>` +
        [[90, 210], [110, 214], [100, 202], [300, 212], [320, 210]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="5" fill="#ffc845" stroke="#b8860b" stroke-width="2"/>`).join("") + `<path d="M240 224 q-6 -30 20 -34 q26 4 20 34 Z" fill="#a0743c"/>` },
  ];

  // Realistic public-domain paintings (Wikimedia Commons), saved in img/<id>.jpg.
  const BY = { noah: "Charles Willson Peale, 1819", moses: "Rembrandt, 1659", david: "Guido Reni, c. 1605", daniel: "Peter Paul Rubens, c. 1615",
    jonah: "Pieter Lastman, 1621", joseph: "Ford Madox Brown, 1866", samson: "Luca Giordano, c. 1695", esther: "Edwin Long, 1878",
    ruth: "Julius Schnorr von Carolsfeld, 1828", peter: "Rembrandt, 1631", zacchaeus: "James Tissot, c. 1890", elijah: "Giuseppe Angeli, c. 1750",
    abraham: "Rembrandt, 1646", mary: "Sassoferrato, c. 1650", solomon: "Gaetano Gandolfi, c. 1775", joshua: "Ferdinand Bol, c. 1660",
    gideon: "Maarten van Heemskerck, 1550", paul: "Rembrandt, c. 1657", john: "Verrocchio and Leonardo da Vinci, c. 1475", jacob: "Bartolomé Esteban Murillo, c. 1665",
    lazarus: "Rembrandt, c. 1630", miriam: "Wilhelm Hensel, 1836", rahab: "James Tissot, c. 1900", matthew: "Caravaggio, 1600" };
  const list = C.filter((c) => BY[c.id]);
  list.forEach((c) => (c.by = BY[c.id]));
  window.WHO_CHARS = list;
  // The painting fills its box: a dim blurred copy behind, the whole painting on top.
  window.whoPic = (c) => {
    const src = "img/" + c.id + ".jpg";
    return `<div class="art" style="position:relative;width:100%;height:100%;overflow:hidden;background:#111">` +
      `<img src="${src}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(16px) brightness(.5);transform:scale(1.12)">` +
      `<img src="${src}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"></div>`;
  };
  window.whoSVG = (c, extra) => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" ${extra || ""}>${c.art(c.id)}</svg>`;
})();
