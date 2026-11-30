// Les images du compte Instagram, dessinées par Chromium dans le style du site
// (plat, bordures épaisses, ombres décalées) : la photo de profil et le premier post,
// un carrousel de six images en 4:5 (1080 × 1350, le format le plus grand du fil).
//
//   node marketing/instagram/render.mjs     (Playwright et Chromium installés)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "images");
const assets = join(here, "..", "..", "site", "public", "assets");
const logo = readFileSync(join(assets, "logo.svg"), "utf8");

const css = `
  :root { --cream:#fff8ec; --ink:#1f1a3d; --ink-2:#4a4470; --tomato:#ff5a5f; --sun:#ffd23f;
          --mint:#2ec4a6; --sky:#4cc9f0; --peach:#ff9f6b; --grape:#7b61ff; }
  * { box-sizing:border-box; margin:0; }
  body { font-family:Inter, sans-serif; color:var(--ink); }
  .slide { position:relative; width:1080px; height:1350px; overflow:hidden; padding:96px 84px;
           background:var(--cream) radial-gradient(circle, rgba(31,26,61,.08) 2.5px, transparent 3px) 0 0/34px 34px; }
  .stripes { position:absolute; left:0; right:0; top:0; height:22px;
             background:linear-gradient(90deg,var(--tomato) 0 20%,var(--sun) 0 40%,var(--mint) 0 60%,var(--sky) 0 80%,var(--grape) 0); }
  .brand { display:flex; align-items:center; gap:22px; font-weight:900; font-size:44px; letter-spacing:-1.5px; }
  .brand svg { width:84px; height:84px; filter:drop-shadow(6px 6px 0 var(--ink)); }
  .page { position:absolute; right:84px; top:104px; font:800 30px "JetBrains Mono", monospace;
          background:#fff; border:5px solid var(--ink); border-radius:40px; padding:8px 24px; box-shadow:6px 6px 0 var(--ink); }
  h1 { font-weight:900; font-size:128px; line-height:.98; letter-spacing:-6px; }
  h2 { font-weight:900; font-size:92px; line-height:1; letter-spacing:-4px; }
  .tag { display:inline-block; background:var(--sun); border:7px solid var(--ink); border-radius:28px;
         box-shadow:10px 10px 0 var(--ink); padding:4px 34px 16px; transform:rotate(-2deg); color:var(--tomato); }
  .lead { font-size:44px; font-weight:600; line-height:1.3; color:var(--ink-2); }
  .card { background:#fff; border:6px solid var(--ink); border-radius:32px; box-shadow:10px 10px 0 var(--ink); }
  .chips .pill { font-size:46px; padding:18px 30px; }
  .pill { display:inline-flex; align-items:center; gap:16px; font-weight:800; font-size:46px; padding:18px 36px;
          border:6px solid var(--ink); border-radius:999px; box-shadow:7px 7px 0 var(--ink); }
  .swipe { position:absolute; right:84px; bottom:90px; font-weight:900; font-size:38px; display:flex; gap:14px; align-items:center; }
  .swipe b { display:inline-grid; place-items:center; width:70px; height:70px; border-radius:50%;
             background:var(--tomato); color:#fff; border:5px solid var(--ink); box-shadow:5px 5px 0 var(--ink); }
`;

const brand = `<div class="brand">${logo}<span>Frigo vide</span></div>`;
const top = (n) => `<div class="stripes"></div>${brand}<div class="page">${n}/6</div>`;
const swipe = `<div class="swipe">Glissez <b>→</b></div>`;

// Le frigo du site, ouvert : une étagère d'ingrédients en ronds de couleur.
const fridge = `
<svg viewBox="-60 -50 400 520" width="520" height="676">
  <circle cx="250" cy="20" r="56" fill="#ffd23f" stroke="#1f1a3d" stroke-width="6"/>
  <circle cx="-20" cy="420" r="42" fill="#c8f3e8" stroke="#1f1a3d" stroke-width="6"/>
  <rect x="22" y="22" width="250" height="400" rx="40" fill="#1f1a3d"/>
  <rect x="10" y="10" width="250" height="400" rx="40" fill="#d2f1fc" stroke="#1f1a3d" stroke-width="8"/>
  <line x1="10" y1="140" x2="260" y2="140" stroke="#1f1a3d" stroke-width="8"/>
  <rect x="212" y="60" width="16" height="52" rx="8" fill="#fff" stroke="#1f1a3d" stroke-width="5"/>
  <rect x="212" y="170" width="16" height="100" rx="8" fill="#fff" stroke="#1f1a3d" stroke-width="5"/>
  <circle cx="70" cy="76" r="22" fill="#ff5a5f" stroke="#1f1a3d" stroke-width="5"/>
  <circle cx="128" cy="76" r="22" fill="#ffd23f" stroke="#1f1a3d" stroke-width="5"/>
  <circle cx="80" cy="220" r="26" fill="#2ec4a6" stroke="#1f1a3d" stroke-width="5"/>
  <circle cx="146" cy="226" r="20" fill="#ff9f6b" stroke="#1f1a3d" stroke-width="5"/>
  <rect x="50" y="300" width="56" height="56" rx="14" fill="#7b61ff" stroke="#1f1a3d" stroke-width="5"/>
  <rect x="124" y="306" width="50" height="50" rx="25" fill="#fff" stroke="#1f1a3d" stroke-width="5"/>
</svg>`;

// Un bol de congee dessiné à plat : le riz, le poulet, la ciboule, la cuillère.
const bowl = `
<svg viewBox="0 0 600 420" width="600" height="420">
  <path d="M140 60 q-20 -30 0 -55 M210 50 q-22 -30 0 -50 M280 60 q-20 -30 0 -55" fill="none" stroke="#1f1a3d" stroke-width="8" stroke-linecap="round" opacity=".35"/>
  <rect x="430" y="30" width="34" height="230" rx="17" transform="rotate(28 447 145)" fill="#ffd23f" stroke="#1f1a3d" stroke-width="7"/>
  <path d="M60 170 h480 a240 230 0 0 1 -480 0z" fill="#1f1a3d" transform="translate(12 12)"/>
  <ellipse cx="300" cy="170" rx="240" ry="62" fill="#fff3dc" stroke="#1f1a3d" stroke-width="8"/>
  <circle cx="225" cy="160" r="30" fill="#ff9f6b" stroke="#1f1a3d" stroke-width="6"/>
  <circle cx="290" cy="185" r="26" fill="#ffd6d7" stroke="#1f1a3d" stroke-width="6"/>
  <circle cx="360" cy="158" r="28" fill="#ff9f6b" stroke="#1f1a3d" stroke-width="6"/>
  <g fill="#2ec4a6" stroke="#1f1a3d" stroke-width="4">
    <circle cx="180" cy="190" r="10"/><circle cx="410" cy="190" r="10"/><circle cx="320" cy="140" r="9"/>
    <circle cx="260" cy="140" r="8"/><circle cx="440" cy="160" r="8"/><circle cx="150" cy="160" r="8"/>
  </g>
  <path d="M60 170 h480 a240 230 0 0 1 -480 0z" fill="#ff5a5f" stroke="#1f1a3d" stroke-width="8"/>
  <path d="M60 170 a240 62 0 0 0 480 0" fill="none" stroke="#1f1a3d" stroke-width="8"/>
  <path d="M130 270 h340" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".55"/>
  <rect x="200" y="380" width="200" height="34" rx="12" fill="#ff5a5f" stroke="#1f1a3d" stroke-width="7"/>
</svg>`;

// Une liste d'ingrédients : la quantité en gras, alignée en colonne.
const ingredients = (rows) =>
  `<div style="display:grid;grid-template-columns:auto 1fr;gap:12px 26px;margin-top:18px;font-size:38px;line-height:1.25">
    ${rows.map(([q, what]) => `<b style="font-weight:900">${q}</b><span style="font-weight:600">${what}</span>`).join("")}</div>`;

const chip = (word, color, rot) =>
  `<span class="pill" style="background:${color};transform:rotate(${rot}deg)">${word}</span>`;

// Le frigo fermé de l'icône, en grand : la porte, le congélateur, la poignée tomate.
const closedFridge = `
  <rect x="384" y="214" width="360" height="680" rx="76" fill="#1f1a3d"/>
  <rect x="360" y="190" width="360" height="680" rx="76" fill="#fff" stroke="#1f1a3d" stroke-width="28"/>
  <line x1="360" y1="420" x2="720" y2="420" stroke="#1f1a3d" stroke-width="28"/>
  <rect x="624" y="478" width="34" height="150" rx="17" fill="#ff5a5f" stroke="#1f1a3d" stroke-width="12"/>
  <circle cx="462" cy="300" r="40" fill="#ffd23f" stroke="#1f1a3d" stroke-width="12"/>`;

// Le frigo ouvert du site : les ingrédients en ronds de couleur sur les étagères.
const openFridge = `
  <rect x="384" y="214" width="360" height="680" rx="76" fill="#1f1a3d"/>
  <rect x="360" y="190" width="360" height="680" rx="76" fill="#d2f1fc" stroke="#1f1a3d" stroke-width="28"/>
  <line x1="360" y1="420" x2="720" y2="420" stroke="#1f1a3d" stroke-width="28"/>
  <rect x="640" y="250" width="30" height="110" rx="15" fill="#fff" stroke="#1f1a3d" stroke-width="12"/>
  <rect x="640" y="478" width="30" height="170" rx="15" fill="#fff" stroke="#1f1a3d" stroke-width="12"/>
  <circle cx="450" cy="305" r="42" fill="#ff5a5f" stroke="#1f1a3d" stroke-width="12"/>
  <circle cx="560" cy="305" r="42" fill="#ffd23f" stroke="#1f1a3d" stroke-width="12"/>
  <circle cx="460" cy="540" r="50" fill="#2ec4a6" stroke="#1f1a3d" stroke-width="12"/>
  <circle cx="570" cy="550" r="38" fill="#ff9f6b" stroke="#1f1a3d" stroke-width="12"/>
  <rect x="414" y="680" width="100" height="100" rx="24" fill="#7b61ff" stroke="#1f1a3d" stroke-width="12"/>
  <circle cx="586" cy="730" r="48" fill="#fff" stroke="#1f1a3d" stroke-width="12"/>`;

function profile(background, fridge, a, b) {
  return `<div style="width:1080px;height:1080px;background:${background}">
    <svg viewBox="0 0 1080 1080" width="1080" height="1080">
      <circle cx="800" cy="250" r="70" fill="${a}" stroke="#1f1a3d" stroke-width="16"/>
      <circle cx="270" cy="800" r="54" fill="${b}" stroke="#1f1a3d" stroke-width="16"/>
      <g transform="translate(540 540) scale(.92) translate(-540 -530)">${fridge}</g>
    </svg></div>`;
}

const slides = {
  // 1. L'accroche : la phrase du site, le frigo dessiné.
  "post-1.png": `<div class="slide">${top(1)}
    <div style="position:absolute;right:40px;top:250px;transform:scale(.6);transform-origin:top right">${fridge}</div>
    <div style="margin-top:110px">
      <span class="pill" style="background:#c8f3e8;font-size:36px;padding:12px 28px">👋 Premier post !</span>
      <h1 style="margin-top:44px">Le frigo<br>est vide ?</h1>
      <h1 class="tag" style="margin-top:30px">Pas l'assiette.</h1>
      <p class="lead" style="margin-top:70px;width:760px">Chaque jour, une recette trouvée avec ce qui reste dans un vrai frigo.</p>
    </div>${swipe}</div>`,

  // 2. Le frigo du jour : les cinq ingrédients de frigo.txt.
  "post-2.png": `<div class="slide" style="background-color:#d2f1fc">${top(2)}
    <div style="margin-top:110px">
      <p class="lead" style="font-weight:800;color:var(--ink)">Lundi 30 novembre</p>
      <h2 style="margin-top:16px">Ce matin,<br>dans le frigo :</h2>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:34px 26px;margin-top:60px;width:930px;font-size:1.2em" class="chips">
      ${chip("🍗 poulet", "#ffd6d7", -3)}${chip("🍚 riz", "#fff", 2)}${chip("🧅 oignon", "#fff1bd", -1)}
      ${chip("🧄 ail", "#e3ddff", 3)}${chip("🍅 tomates", "#ffe1d0", -2)}
    </div>
    <div class="card" style="margin-top:70px;padding:40px 44px;font-size:42px;font-weight:700;line-height:1.35;width:820px">
      Pas de courses.<br><span style="color:var(--tomato)">On fait quoi avec ça ?</span>
    </div>${swipe}</div>`,

  // 3. La recette du jour : la première que l'app propose pour ce frigo.
  "post-3.png": `<div class="slide" style="background-color:#fff1bd">${top(3)}
    <div style="margin-top:90px">
      <p class="lead" style="font-weight:800;color:var(--ink)">La recette du jour</p>
      <h2 style="margin-top:12px">Congee au poulet</h2>
      <p class="lead" style="margin-top:14px;font-size:38px">Cuisine chinoise · trouvée par l'app</p>
    </div>
    <div style="display:flex;justify-content:center;height:300px;margin-top:16px"><div style="transform:scale(.72);transform-origin:top center">${bowl}</div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:20px">
      <div class="card" style="padding:34px 38px;background:#c8f3e8">
        <div style="font-size:72px;font-weight:900;letter-spacing:-3px">6 / 9</div>
        <div style="font-size:34px;font-weight:700;color:var(--ink-2)">ingrédients déjà là</div>
      </div>
      <div class="card" style="padding:34px 38px">
        <div style="font-size:72px;font-weight:900;letter-spacing:-3px">≈ 50 min</div>
        <div style="font-size:34px;font-weight:700;color:var(--ink-2)">dont 35 qui mijotent</div>
      </div>
      <div class="card" style="grid-column:1/3;padding:30px 38px;font-size:38px;font-weight:700;line-height:1.4">
        À trouver : <span style="color:var(--tomato)">gingembre, coriandre</span><br>
        <span style="color:var(--ink-2);font-size:32px">Un porridge de riz doux et réconfortant, parfait pour un lundi de novembre.</span>
      </div>
    </div></div>`,

  // 4. Les ingrédients, pour 2 bols : ce qui est déjà dans le frigo, puis ce qui manque.
  "post-4.png": `<div class="slide" style="background-color:#c8f3e8">${top(4)}
    <h2 style="margin-top:90px">Les ingrédients</h2>
    <p class="lead" style="margin-top:10px;font-size:38px">Pour 2 bols</p>
    <div class="card" style="margin-top:44px;padding:30px 40px">
      <p style="font-size:32px;font-weight:800;color:var(--mint);letter-spacing:1px">✓ DÉJÀ DANS LE FRIGO</p>
      ${ingredients([
        ["225 g", "de poulet en lamelles"],
        ["100 g", "de riz blanc"],
        ["1 c. à s.", "d'oignon finement émincé"],
        ["2 L", "d'eau"],
        ["1 pincée", "de sel et de poivre blanc"],
      ])}
    </div>
    <div class="card" style="margin-top:32px;padding:30px 40px;background:#ffd6d7">
      <p style="font-size:32px;font-weight:800;color:var(--tomato);letter-spacing:1px">+ À ACHETER</p>
      ${ingredients([
        ["1 morceau", "de gingembre frais (5 cm)"],
        ["1 bouquet", "de coriandre, facultatif"],
      ])}
    </div></div>`,

  // 5. Les étapes, d'après la recette de TheMealDB.
  "post-5.png": `<div class="slide" style="background-color:#e3ddff">${top(5)}
    <h2 style="margin-top:90px">La recette</h2>
    <div style="display:grid;gap:22px;margin-top:44px">
      ${[
        ["#ffd23f", "Mariner", "le poulet avec le sel, le poivre et 1 c. à café de jus de gingembre (râpé puis pressé)."],
        ["#4cc9f0", "Rincer", "le riz deux ou trois fois, puis l'égoutter."],
        ["#ff9f6b", "Cuire", "le riz dans les 2 L d'eau : à feu vif jusqu'à l'ébullition, puis 25 min à feu doux en remuant de temps en temps."],
        ["#2ec4a6", "Ajouter", "le poulet, 10 min à feu doux."],
        ["#ff5a5f", "Finir", "avec l'oignon, le gingembre en lamelles, sel, poivre. Coriandre sur le dessus."],
      ]
        .map(
          ([c, verb, rest], i) => `<div class="card" style="display:flex;gap:28px;align-items:center;padding:22px 30px">
          <span style="flex:none;display:grid;place-items:center;width:78px;height:78px;border-radius:50%;background:${c};border:6px solid var(--ink);font-size:42px;font-weight:900">${i + 1}</span>
          <span style="font-size:33px;font-weight:600;line-height:1.3"><b style="font-weight:900">${verb}</b> ${rest}</span></div>`,
        )
        .join("")}
    </div></div>`,

  // 6. Comment ça marche, et où trouver l'app.
  "post-6.png": `<div class="slide">${top(6)}
    <h2 style="margin-top:70px">À votre tour !</h2>
    <div style="display:grid;gap:24px;margin-top:48px">
      ${[
        ["1", "#ff5a5f", "Notez ce qu'il reste dans votre frigo"],
        ["2", "#ffd23f", "Frigo vide cherche parmi des centaines de recettes"],
        ["3", "#2ec4a6", "La meilleure : le moins de courses, le plus rapide"],
      ]
        .map(
          ([n, c, t]) => `<div class="card" style="display:flex;gap:34px;align-items:center;padding:24px 34px">
          <span style="flex:none;display:grid;place-items:center;width:96px;height:96px;border-radius:50%;background:${c};border:6px solid var(--ink);font-size:52px;font-weight:900">${n}</span>
          <span style="font-size:42px;font-weight:800;line-height:1.2">${t}</span></div>`,
        )
        .join("")}
    </div>
    <div style="margin-top:48px;display:flex;flex-direction:column;gap:34px;align-items:flex-start">
      <span class="pill" style="background:var(--sun);font-size:50px">📲 Lien en bio</span>
      <p class="lead" style="font-size:37px">Dites-nous en commentaire ce qu'il y a<br>dans <b style="color:var(--ink)">votre</b> frigo : la recette de demain,<br>c'est peut-être la vôtre.</p>
    </div></div>`,

  // Les photos de profil, dessinées pour le rond d'Instagram (tout tient dans un cercle de
  // 1080 px) et lisibles en tout petit (110 px dans le fil) : un trait épais, peu de détails.
  "profil-frigo.png": profile("#4cc9f0", closedFridge, "#ffd23f", "#ff5a5f"),
  "profil-ouvert.png": profile("#ffd23f", openFridge, "#ff5a5f", "#2ec4a6"),
  "profil-bandeaux.png": `<div style="width:1080px;height:1080px;background:#fff8ec;display:grid;place-items:center">
    <svg viewBox="0 0 1080 1080" width="1080" height="1080">
      ${[["#ff5a5f", 0], ["#ffd23f", 72], ["#2ec4a6", 144], ["#4cc9f0", 216], ["#7b61ff", 288]]
        .map(([c, a]) => `<path d="M540 540 L540 0 A540 540 0 0 1 ${540 + 540 * Math.sin((72 * Math.PI) / 180)} ${540 - 540 * Math.cos((72 * Math.PI) / 180)} Z" fill="${c}" transform="rotate(${a} 540 540)"/>`)
        .join("")}
      <circle cx="540" cy="540" r="430" fill="#fff8ec" stroke="#1f1a3d" stroke-width="18"/>
      <g transform="translate(540 560) scale(.8) translate(-540 -540)">${closedFridge}</g>
    </svg></div>`,
};

const browser = await chromium.launch();
for (const [file, body] of Object.entries(slides)) {
  const square = file.startsWith("profil");
  const page = await browser.newPage({ viewport: { width: 1080, height: square ? 1080 : 1350 } });
  await page.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => {
    const slide = document.querySelector(".slide");
    if (!slide) return 0;
    const limit = slide.getBoundingClientRect().bottom - 60;
    return Math.max(0, ...[...slide.querySelectorAll(".card, .lead, .swipe")].map((e) => e.getBoundingClientRect().bottom - limit));
  });
  if (overflow > 0) console.warn(`${file} : ${Math.round(overflow)} px de trop en bas`);
  await page.screenshot({ path: join(out, file) });
  await page.close();
  console.log(file);
}
await browser.close();
