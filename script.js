// ===== TES TEXTES : modifie ce qui est entre guillemets =====
const T = {
  titre: "Pour ma sexymimi",
  intro: "J’espère tu vas kiffer",
  n1: "Niveau 1 : touche la grenouille trois fois pour commencer.",
  n2: "Niveau 2 : trouve la bonne grenouille.",
  n4: "Niveau 4 : trois cœurs se cachent ici. Trouve-les.",
  n5: "Niveau 5 : Billy m'a chargée de te remettre ça.",
  question: "Tu veux être ma copine ?",
  oui: ["Oui", "Bien sûr que oui"],
  fin: "New adventure unlocked 💖"
};
// ============================================================

// Pixel art dessiné à partir de lettres
function pixel(rows, colors) {
  const c = document.createElement("canvas");
  c.width = rows[0].length; c.height = rows.length;
  const x = c.getContext("2d");
  rows.forEach((r, j) => [...r].forEach((p, i) => {
    if (colors[p]) { x.fillStyle = colors[p]; x.fillRect(i, j, 1, 1); }
  }));
  return c.toDataURL();
}
const FISH = [".www...www.",".wbw...wbw.","aaaaaaaaaaa","aaaaaaaaaaa","abaaaaaaaba","aabbbbbbbaa",".aaaaaaaaa.","aa.aa.aa.aa"];
const HEART = [".aa.aa.","aaaaaaa","aaaaaaa",".aaaaa.","..aaa..","...a..."];
const fish = col => pixel(FISH, {a: col, b: "#2a2a7c", w: "#fff"});
const heart = pixel(HEART, {a: "#ff2f92"});

const sea = document.getElementById("sea");
function add(tag, cls, css) {
  const e = document.createElement(tag);
  e.className = cls; e.style.cssText = css; sea.append(e); return e;
}
["#1f9d3a", "#3fbf4f", "#117a55", "#2fb344"].forEach((col, i) =>
  add("img", "fish", `top:${6 + i * 25}%;animation-duration:${11 + i * 3}s;animation-delay:-${i * 4}s`).src = fish(col));
for (let i = 0; i < 14; i++) {
  const s = 8 + Math.random() * 16;
  add("span", "bubble", `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 10}s`);
}

const screen = document.getElementById("screen");
function show(html) { screen.innerHTML = html; }
function button(label, action, cls = "", parent = screen) {
  const b = document.createElement("button");
  b.innerHTML = label; b.className = cls; b.onclick = () => action(b);
  parent.append(b); return b;
}
function row() { const d = document.createElement("div"); d.className = "row"; screen.append(d); return d; }

function home() {
  setStep(0);
  show(`<img class="icon" src="${heart}" alt=""><h1>${T.titre}</h1><p>${T.intro}</p>`);
  button("START GAME", level1);
}
function level1() {
  setStep(1);
  let n = 0;
  show(`<p>${T.n1}</p>`);
  button(`<img class="icon" src="${fish("#2fb344")}" alt="Grenouille">`, b => {
    n++; b.style.transform = `rotate(${n * 120}deg)`;
    if (n === 3) setTimeout(() => win(2, level2), 600);
  });
}
function level2() {
  // Trois grenouilles : une seule se transforme en couronne
  const good = Math.floor(Math.random() * 3);
  const rates = ["Elle a kiffé, mais c'est pas la bonne.", "Elle a kiffé, mais c'est pas la bonne."];
  let miss = 0;
  show(`<p>${T.n2}</p>`);
  const r = row(), msg = document.createElement("p");
  screen.append(msg);
  for (let i = 0; i < 3; i++) button(`<img class="icon" style="width:52px" src="${fish("#2fb344")}" alt="Grenouille">`, b => {
    b.disabled = true;
    if (i !== good) { b.style.opacity = .4; msg.textContent = rates[miss++]; return; }
    r.querySelectorAll("button").forEach(x => x.disabled = true);
    b.innerHTML = '<span style="font-size:44px">💋</span>';
    msg.textContent = "Bravo tu as trouvé la cunty grenouille";
    button("Continuer", () => win(3, () => quiz(0)));
  }, "", r);
}
function quiz() {
  // Roue des compliments : 3 tours, jamais deux fois le même
  const mots = ["Ton bigcavu", "Ta gentillesse, ta douceur, ton humour", "Ton style iconic"];
  const reste = [0, 1, 2];
  let tours = 0, angle = 0;
  show(`<p>Niveau 3 : fais tourner 3 fois la roue.</p>
    <div style="font-size:24px;line-height:1">▼</div>
    <div id="roue" style="width:170px;height:170px;border-radius:50%;border:5px solid #2a2a7c;transition:transform 2s cubic-bezier(.2,.8,.2,1);background:conic-gradient(#ff5fb0 0 60deg,#fff 0 120deg,#39ff14 0 180deg,#ff5fb0 0 240deg,#fff 0 300deg,#39ff14 0)"></div>
    <p id="mot"></p>`);
  const roue = document.getElementById("roue"), mot = document.getElementById("mot");
  button("Tourner 💋", b => {
    b.disabled = true; mot.textContent = "…";
    const k = reste.splice(Math.floor(Math.random() * reste.length), 1)[0];
    angle += 1440 + (360 - (k * 60 + 30) - angle % 360 + 360) % 360;
    roue.style.transform = `rotate(${angle}deg)`;
    setTimeout(() => {
      mot.textContent = "Ce que j’aime chez toi : " + mots[k]; beep();
      if (++tours < 3) { b.disabled = false; return; }
      b.remove();
      button("Continuer", () => win(4, level4));
    }, 2100);
  });
}
function level4() {
  let found = 0;
  show(`<p>${T.n4}</p><div class="area"></div><p id="count">0 / 3</p>`);
  const area = screen.querySelector(".area");
  // 9 cachettes, dont 3 avec un cœur
  const winners = [...Array(9).keys()].sort(() => Math.random() - .5).slice(0, 3);
  for (let i = 0; i < 9; i++) {
    const b = button("🐚", b => {
      b.disabled = true;
      if (!winners.includes(i)) { b.textContent = "🫧"; return; }
      b.innerHTML = `<img src="${heart}" alt="Cœur">`;
      document.getElementById("count").textContent = `${++found} / 3`;
      if (found === 3) setTimeout(() => win(5, level5), 800);
    }, "spot", area);
    b.style.left = `${5 + (i % 3) * 33}%`; b.style.top = `${12 + Math.floor(i / 3) * 70}px`;
  }
}
function level5() {
  show(`<p>${T.n5}</p>`);
  button("💌", () => {
    show(`<div class="letter"><p>Je suis trop bien avec toi.</p><h1>${T.question}</h1></div>`);
    const r = row();
    T.oui.forEach(o => button(o, finale, "", r));
    button("Non (dégouté wlh)", () => {
      for (let i = 0; i < 30; i++) {
        const s = document.createElement("span");
        s.className = "rain"; s.textContent = ["😢", "😭", "💔", "🥺"][i % 4];
        s.style.left = `${Math.random() * 90}%`; s.style.animationDelay = `${Math.random()}s`;
        document.body.append(s); setTimeout(() => s.remove(), 4500);
      }
    }, "", r);
  }, "env");
}
function finale() {
  beep();
  show(`<p>BIEN OUEJ!!</p><img class="icon" src="${heart}" alt=""><h1>${T.fin}</h1>`);
  button("Rejouer", home);
  for (let i = 0; i < 50; i++) {
    const s = document.createElement("span");
    s.className = "rain"; s.textContent = ["💖", "⭐", "✨", "💙"][i % 4];
    s.style.left = `${Math.random() * 95}%`; s.style.animationDelay = `${Math.random() * 2}s`;
    document.body.append(s); setTimeout(() => s.remove(), 5500);
  }
}
// ===== Barre de progression, son, victoires, poissons =====
const steps = document.createElement("div");
steps.className = "steps";
steps.innerHTML = "<i></i>".repeat(5);
screen.before(steps);
function setStep(n) {
  [...steps.children].forEach((e, i) => e.className = i < n ? "on" : "");
  steps.setAttribute("aria-label", `Niveau ${n} sur 5`);
}
const pond = document.createElement("div");
pond.className = "pond";
["#ff5fb0", "#53c7ff", "#ffb020"].forEach((col, i) => {
  const f = document.createElement("img");
  f.src = pixel(["a....aaaa..","aa..aaaaaa.","aaaaaaaabaa","aaaaaaaaaaa","aa..aaaaaa.","a....aaaa.."], {a: col, b: "#2a2a7c"});
  f.alt = ""; f.style.animationDelay = `-${i * 2.4}s`; f.style.top = `${3 + i * 7}px`;
  pond.append(f);
});
screen.after(pond);

let audio = null, sound = false;
const toggle = document.createElement("button");
toggle.className = "sound"; toggle.textContent = "🔇 Son : off";
toggle.onclick = () => {
  sound = !sound;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  toggle.textContent = sound ? "🔊 Son : on" : "🔇 Son : off";
  beep();
};
pond.after(toggle);
function beep() {
  if (!sound) return;
  [523, 659, 784, 1047].forEach((freq, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .09;
    o.type = "square"; o.frequency.value = freq; g.gain.value = .05;
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .09);
  });
}
function win(n, next) {
  beep();
  show(`<div class="letter"><p>Je suis trop bien avec toi.</p><h1>BIEN OUEJ!!</h1><p>LEVEL ${n} UNLOCKED ⭐</p></div>`);
  setTimeout(() => { setStep(n); next(); }, 1500);
}
home();
