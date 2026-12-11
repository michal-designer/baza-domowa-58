/* === PANEL TESTU GEOMETRII I WYGLĄDU === */
:root {
  --tune-panel-color: ;
  --tune-tile-border: ;
  --tune-tile-bar-bg: radial-gradient(circle at center, var(--crt-bg-center) 0%, var(--crt-bg-edge) 100%);
  --tune-subtile-color: ;
  --tune-subtile-bar-bg: ;
  --tune-header-shadow-strength: 1;
  --tune-credit-color: rgba(168, 194, 232, 0.55);
  --page-bg-color: ;
  --page-bg-image: none;
  --page-bg-size: 280px 280px;
  --page-bg-opacity: 0.35;
  --tune-tile-gap: var(--tune-frame-gap);
  --tune-tile-media-border: var(--border);
  --tune-tile-color: ;
  --tune-tile-shadow-color: rgba(14, 34, 64, 0.92);
  --tune-tile-shadow-strength: 1;
  --tune-tile-pos-y: 0px;

  --vt-blue: #183A6D;
  --vt-blue-official: #1A477A;
  --vt-blue-bright: #0066B1;
  --vt-navy-dark: #0E2240;
  --vt-gold: #F5C636;
  --vt-gold-dark: #D9A420;
  --vt-yellow-official: #F7D117;

  /* Domyślny styl startowy: Krypta granat + złoto */
  --bg: #0E2240;
  --surface: #183A6D;
  --tile-bg: #1A477A;
  --tile-bg-hover: #0066B1;
  --panel-bg: #132F5A;
  --border: #F5C636;
  --border-sub: #224B87;
  --text: #F4F7FF;
  --muted: #C8D8F8;
  --gear-blue: #183A6D;
  --accent: #F5C636;
  --accent-shadow: #D9A420;
  --accent-ink: #0E2240;

  --crt-bg-center: #0D2612;
  --crt-bg-edge: #061409;
  --vt-green: #28F078;
  --vt-green-dim: #22B85E;
  --vt-green-glow: rgba(40, 240, 120, 0.45);
  --crt-bezel: #5C635A;
  --crt-bezel-shadow: #2B302A;

  --exit-bg: #6b1d26;
  --exit-bg-hover: #83242f;
  --exit-border: #d95363;
  --siren-red: #ff2a3c;
  --ok-bg: #1b5e3a;
  --ok-border: #4ade80;

  --tile-aspect: 6 / 5;
  --tile-shadow: 0 8px 18px rgba(14, 34, 64, 0.72);
  --S: 112px;
  --A: var(--tune-frame-gap, 14px);
  --side-box: var(--S);
  --B: calc(var(--A) + var(--S) + var(--A));
  --H-dol: calc(0.6 * var(--B));
  --f-opis: max(12px, calc(var(--H-dol) - 2 * var(--A)));

  --font-display: 'Chakra Petch', 'Futura Condensed ExtraBold', 'Arial Narrow', Impact, sans-serif;
  --font-comic: 'Bangers', 'Comic Sans MS', 'Chakra Petch', cursive, sans-serif;
  --font-ui: 'Chakra Petch', 'Gill Sans', 'Trebuchet MS', system-ui, sans-serif;
  --font-vt: 'Share Tech Mono', 'VT323', 'Courier New', monospace;

  --tune-band-gap: 10px;
  --tune-frame-gap: 14px;
  --tune-s-size: 112px;
  --tune-band-ratio: 0.65;
  --tune-title-offset-y: 0px;
  --tune-band-font: var(--font-display);
  --tune-band-font-size: 34px;
  --tune-tile-pad: 8px;
  --tune-tile-media-top: 0px;
  --tune-tile-media-bottom: 0px;
  --tune-tile-font: var(--font-display);
  --tune-tile-scale: 1;

  --panel-bg-image: none;
  --panel-bg-opacity: 0.28;
  --panel-bg-repeat: repeat;
  --panel-bg-size: 240px 240px;

  --header-bg-url: none;
  --header-bg-repeat: no-repeat;
  --header-bg-size: cover;
  --header-bg-opacity: 0.62;

  --layout-breakpoint: 760px;
  --mobile-s-size: 76px;
  --mobile-logo-width-mult: 1.35;
  --mobile-tile-scale: 0.86;
  --active-s-size: var(--tune-s-size);
  --active-logo-width-mult: 2.85;
  --active-tile-scale: var(--tune-tile-scale);

  --level-border-width: 1.5px;
  --level-border-color: var(--border);
  --level-shadow-strength: 1;
}

body.theme-bordeaux {
  --bg: #230911;
  --surface: #340e1a;
  --tile-bg: #5c192d;
  --tile-bg-hover: #732039;
  --panel-bg: #451323;
  --border: #9e3252;
  --border-sub: #6b2037;
  --text: #fff3f6;
  --muted: #f2c4d1;
  --gear-blue: #471222;
  --accent: #f7c948;
  --accent-shadow: #c99618;
  --accent-ink: #230911;
  --vt-green: #28F078;
  --font-display: 'Arial Narrow', 'Futura Condensed', Impact, sans-serif;
  --font-ui: 'Arial Narrow', 'Gill Sans', system-ui, sans-serif;
}

body.theme-christmas {
  --bg: #0c2419;
  --surface: #133626;
  --tile-bg: #1f543b;
  --tile-bg-hover: #27694a;
  --panel-bg: #18422f;
  --border: #3b8a64;
  --border-sub: #266146;
  --text: #f7fff9;
  --muted: #c9ebd7;
  --gear-blue: #123324;
  --accent: #ffd166;
  --accent-shadow: #d49b24;
  --accent-ink: #0c2419;
  --vt-green: #28F078;
  --exit-bg: #7a1c24;
  --exit-bg-hover: #94232d;
  --exit-border: #ff6b78;
}

body.theme-crimson_fest {
  --bg: #240810;
  --surface: #3c0c19;
  --tile-bg: #69142b;
  --tile-bg-hover: #851a37;
  --panel-bg: #4d1020;
  --border: #e03a52;
  --border-sub: #8f1d3b;
  --text: #fff5f7;
  --muted: #ffd0d8;
  --gear-blue: #521022;
  --accent: #ffd447;
  --accent-shadow: #d49b18;
  --accent-ink: #240810;
  --vt-green: #38f288;
  --exit-bg: #8a1524;
  --exit-bg-hover: #a81c2e;
  --exit-border: #ff6b7d;
}

* { box-sizing: border-box; }

@keyframes heroBandPan {
  0% { background-position: 0% 45%; }
  100% { background-position: 100% 55%; }
}

body {
  position: relative;
  margin: 0;
  padding: 16px;
  background-color: var(--page-bg-color, var(--bg));
  background-image: var(--bg-gradient, none);
  color: var(--text);
  font-family: var(--font-ui);
  min-height: 100vh;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--page-bg-image, none);
  background-repeat: repeat;
  background-size: var(--page-bg-size, 280px 280px);
  background-position: top left;
  opacity: var(--page-bg-opacity, 0.35);
}

.app-wrap {
  position: relative;
  z-index: 1;
  max-width: 1120px;
  margin: 0 auto;
}

.app-wrap--narrow {
  max-width: 980px;
}

.shell-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--tune-frame-gap);
  padding: var(--tune-frame-gap);
  background: var(--tune-panel-color, var(--surface));
  border-width: var(--level-border-width, 1.5px);
  border-style: solid;
  border-color: var(--level-border-color, var(--border));
  border-radius: 16px;
  box-shadow: 0 calc(14px * var(--level-shadow-strength, 1)) calc(32px * var(--level-shadow-strength, 1)) rgba(14, 34, 64, calc(0.78 * min(1, var(--level-shadow-strength, 1))));
  overflow: hidden;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
}

.shell-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--panel-bg-image);
  background-size: var(--panel-bg-size);
  background-position: top left;
  background-repeat: var(--panel-bg-repeat);
  opacity: var(--panel-bg-opacity);
}

.shell-card > * {
  position: relative;
  z-index: 1;
}

/* Pokaż ramkę główną — gdy odznaczone, usuwamy ramkę/podkład panelu głównego, zachowując elementy wewnętrzne */
body.frameless-main-panel .shell-card,
body.no-outer-frame .shell-card {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
body.frameless-main-panel .shell-card::before,
body.no-outer-frame .shell-card::before {
  opacity: 0;
}

body.spill-bg-to-panel .shell-card {
  background: transparent;
  border-color: var(--level-border-color, var(--border));
}

/* Panel górny z regulowaną przezroczystością/przyciemnieniem mapy (zarówno standardowej, jak i własnej) */
.hero-header {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: var(--tune-frame-gap);
  gap: 0;
  border-radius: 12px;
  background-color: var(--bg);
  border-width: var(--level-border-width, 1.5px);
  border-style: solid;
  border-color: var(--level-border-color, var(--border));
  box-shadow: 0 calc(10px * var(--level-shadow-strength, 1) * var(--tune-header-shadow-strength, 1)) calc(24px * var(--level-shadow-strength, 1) * var(--tune-header-shadow-strength, 1)) rgba(6, 15, 30, calc(0.85 * min(1, var(--level-shadow-strength, 1) * var(--tune-header-shadow-strength, 1))));
  overflow: hidden;
}

.hero-header::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: var(--header-bg-url);
  background-repeat: var(--header-bg-repeat);
  background-size: var(--header-bg-size);
  background-position: 50% 50%;
  opacity: var(--header-bg-opacity, 0.62);
  animation: heroBandPan 20s ease-in-out infinite alternate;
}

.hero-header::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(14, 34, 64, 0.42) 0%, rgba(14, 34, 64, 0.25) 50%, rgba(14, 34, 64, 0.55) 100%);
}

.hero-header > * {
  position: relative;
  z-index: 1;
}

.hero-top-row {
  display: grid;
  grid-template-columns: var(--active-s-size) minmax(0, 1fr) var(--active-s-size);
  align-items: center;
  gap: var(--tune-frame-gap);
  min-height: var(--active-s-size);
  margin-bottom: var(--tune-frame-gap);
}

.gear-center-col {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.hero-divider {
  height: 2px;
  width: 100%;
  margin: 0;
  background: linear-gradient(90deg, var(--vt-gold-dark), var(--vt-gold), var(--vt-gold-dark));
  box-shadow: 0 2px 6px rgba(14, 34, 64, 0.65);
}

/* Dolna część panelu górnego: odstęp A nad napisem (od żółtej kreski) i odstęp A pod napisem (do ramki panelu górnego) */
.hero-title-band {
  position: relative;
  --A-band: var(--tune-frame-gap, 14px);
  --band-h: max(42px, calc(var(--tune-band-ratio) * (var(--A-band) + var(--active-s-size) + var(--A-band))));
  min-height: calc(var(--band-h) + 2 * var(--A-band));
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: var(--A-band);
  padding-bottom: var(--A-band);
  padding-left: 8px;
  padding-right: 8px;
  border: none;
  background: transparent;
}

.hero-title-text {
  font-family: var(--tune-band-font);
  font-size: var(--tune-band-font-size);
  font-weight: 700;
  font-style: italic;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--vt-gold);
  line-height: 1.05;
  transform: translateY(var(--tune-title-offset-y));
  -webkit-text-stroke: 1.5px #071429;
  paint-order: stroke fill;
  text-shadow:
    0 2px 0 #071429,
    2px 3px 0 #071429,
    -1px 2px 0 #071429,
    0 7px 14px rgba(4, 10, 22, 0.96);
}

.gear-emblem {
  position: relative;
  height: var(--active-s-size);
  min-height: var(--active-s-size);
  width: calc(var(--active-s-size) * var(--active-logo-width-mult));
  max-width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 5px 12px rgba(14, 34, 64, 0.85));
}

.gear-graphic {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.gear-number {
  position: relative;
  z-index: 2;
  font-family: var(--font-display);
  font-size: calc(var(--active-s-size) * 0.34);
  font-weight: 700;
  font-style: italic;
  letter-spacing: 0.04em;
  color: var(--vt-blue);
  text-shadow:
    0 1px 0 rgba(255, 255, 255, 0.35),
    0 2px 4px rgba(14, 34, 64, 0.45);
  line-height: 1;
}

.side-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.side-box {
  position: relative;
  width: var(--active-s-size);
  height: var(--active-s-size);
  border-radius: 12px;
  border-width: var(--level-border-width, 1.5px);
  border-style: solid;
  border-color: var(--level-border-color, var(--vt-gold));
  overflow: hidden;
  background: var(--tile-bg);
  box-shadow: 0 calc(8px * var(--level-shadow-strength, 1)) calc(18px * var(--level-shadow-strength, 1)) rgba(14, 34, 64, calc(0.72 * min(1, var(--level-shadow-strength, 1))));
  flex-shrink: 0;
}

.side-box--clickable {
  cursor: pointer;
  transition: transform 0.14s ease, box-shadow 0.14s ease;
}

.side-box--clickable:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 0 2px var(--vt-gold), 0 calc(8px * var(--level-shadow-strength, 1)) calc(18px * var(--level-shadow-strength, 1)) rgba(14, 34, 64, calc(0.72 * min(1, var(--level-shadow-strength, 1))));
}

.side-box img.side-main-img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.side-box--avatar img.side-main-img {
  object-position: 50% 22%;
}

.tiles-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
  gap: var(--tune-tile-gap, var(--tune-frame-gap));
  width: 100%;
}

body.fx-dim-others .tiles-grid:hover .fs-tile:not(:hover):not(.is-selected) {
  opacity: 0.58;
  filter: saturate(0.72);
}

/* Kafelki na tym samym poziomie co panel górny — podciągają wspólny cień poziomu oraz cień detalu kafelka */
.fs-tile,
.fs-dead-tile {
  --combined-tile-shadow: calc(var(--level-shadow-strength, 1) * var(--tune-tile-shadow-strength, 1));
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  width: 100%;
  aspect-ratio: var(--tile-aspect);
  padding: var(--tune-tile-pad);
  border-radius: 12px;
  background: linear-gradient(180deg, var(--tile-bg) 0%, var(--panel-bg) 100%);
  border-width: var(--level-border-width, 1.5px);
  border-style: solid;
  border-color: var(--tune-tile-border, var(--level-border-color, var(--border)));
  color: var(--text);
  cursor: pointer;
  box-shadow:
    0 calc(10px * var(--combined-tile-shadow)) calc(24px * var(--combined-tile-shadow)) var(--tune-tile-shadow-color, rgba(14, 34, 64, 0.92)),
    0 calc(3px * var(--combined-tile-shadow)) calc(8px * var(--combined-tile-shadow)) rgba(4, 10, 22, calc(0.75 * min(1, var(--combined-tile-shadow))));
  overflow: hidden;
  text-align: center;
  transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease, opacity 0.16s ease, box-shadow 0.16s ease;
}

.fs-tile:hover {
  border-color: var(--vt-gold);
  background: linear-gradient(180deg, var(--tile-bg-hover) 0%, var(--surface) 100%);
  transform: translateY(-2px);
}

.fs-tile.is-selected {
  border-width: 2.5px;
  border-color: var(--vt-gold);
  box-shadow:
    0 0 0 2px var(--vt-gold),
    0 calc(10px * var(--combined-tile-shadow)) calc(24px * var(--combined-tile-shadow)) var(--tune-tile-shadow-color, rgba(14, 34, 64, 0.92));
}

.fs-dead-tile {
  background: var(--panel-bg);
  border-style: dashed;
  border-color: var(--level-border-color, var(--border-sub));
  opacity: 0.72;
  cursor: default;
}

.fs-tile-media {
  position: relative;
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  margin-top: var(--tune-tile-media-top);
  margin-bottom: var(--tune-tile-media-bottom);
  border-radius: 9px;
  border-width: var(--level-border-width, 1.5px);
  border-style: solid;
  border-color: var(--tune-tile-media-border, var(--level-border-color, var(--border)));
  overflow: hidden;
  background: var(--bg);
}

.fs-tile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.fs-dead-tile .fs-tile-img {
  filter: grayscale(0.45) brightness(0.76) saturate(0.75);
}

.fs-tile-label--top,
.fs-tile-label--bottom,
.fs-tile-label--overlay {
  --label-shadow-m: calc(var(--level-shadow-strength, 1) * var(--tune-tile-shadow-strength, 1));
  font-size: calc(17px * var(--active-tile-scale));
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1.1;
  flex-shrink: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transform: translateY(var(--tune-tile-pos-y, 0px));
  text-shadow: 0 calc(2px * var(--label-shadow-m)) calc(6px * var(--label-shadow-m)) var(--tune-tile-shadow-color, rgba(14, 34, 64, 0.92));
}

.fs-tile-label--top {
  font-family: var(--tune-tile-font, var(--font-comic));
  color: var(--tune-tile-color, var(--accent));
}

.fs-tile-label--bottom {
  font-family: var(--tune-tile-font, var(--font-vt));
  color: var(--tune-tile-color, var(--vt-green));
  background: var(--tune-tile-bar-bg, radial-gradient(circle at center, var(--crt-bg-center) 0%, var(--crt-bg-edge) 100%));
  border-radius: 5px;
  padding: 3px 5px;
}

.fs-tile-label--overlay {
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 6px;
  z-index: 3;
  padding: 4px 6px;
  border-radius: 6px;
  background: rgba(5, 10, 18, calc(0.72 * min(1.35, max(0.35, var(--label-shadow-m)))));
  box-shadow: 0 calc(4px * var(--label-shadow-m)) calc(12px * var(--label-shadow-m)) var(--tune-tile-shadow-color, rgba(14, 34, 64, 0.92));
  font-family: var(--tune-tile-font, var(--font-comic));
  color: var(--tune-tile-color, var(--accent));
}

.fs-subtile-label {
  color: var(--tune-subtile-color, var(--tune-tile-color, var(--vt-green)));
  background: var(--tune-subtile-bar-bg, var(--tune-tile-bar-bg));
}

.field-label { display: block; font-size: 11px; color: var(--muted); margin-bottom: 4px; }
.field-input {
  width: 100%; padding: 8px 10px; border-radius: 8px;
  border-width: var(--level-border-width, 1.5px); border-style: solid;
  border-color: var(--level-border-color, var(--border-sub));
  background: var(--bg); color: var(--text);
  font-family: var(--font-ui); font-size: 13px;
}
.ui-btn {
  padding: 7px 12px; border-radius: 8px;
  border-width: var(--level-border-width, 1.5px); border-style: solid;
  border-color: var(--level-border-color, var(--border));
  background: var(--tile-bg); color: var(--text); font-family: var(--font-ui);
  font-size: 12px; font-weight: 700; cursor: pointer;
}
.ui-btn:hover { border-color: var(--vt-gold); background: var(--tile-bg-hover); }
.ui-btn--accent {
  background: linear-gradient(180deg, var(--vt-gold) 0%, var(--vt-gold-dark) 100%);
  border-color: var(--vt-gold); color: var(--accent-ink);
  font-family: var(--font-display); font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;
}
.ui-btn--danger { background: var(--exit-bg); border-color: var(--exit-border); color: #fff; }
.avatar-choice {
  position: relative; padding: 0; border: 2px solid var(--border-sub); border-radius: 8px;
  overflow: hidden; aspect-ratio: 1 / 1; background: var(--bg); cursor: pointer;
}
.avatar-choice.is-selected { border-color: var(--vt-gold); box-shadow: 0 0 0 2px var(--vt-gold); }
.avatar-choice img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 22%; display: block; }
.saved-accounts-list { display: flex; flex-wrap: wrap; gap: 6px; }
.saved-account-chip {
  display: inline-flex; align-items: center; gap: 6px; padding: 4px 8px 4px 4px;
  border-radius: 8px; border-width: var(--level-border-width, 1.5px); border-style: solid;
  border-color: var(--level-border-color, var(--border)); background: var(--bg);
  color: var(--text); font-size: 11px; font-weight: 700; cursor: pointer;
}
.saved-account-chip img { width: 22px; height: 22px; border-radius: 5px; object-fit: cover; object-position: 50% 22%; }
.modal-backdrop {
  display: none; position: fixed; inset: 0; background: rgba(6, 11, 22, 0.8);
  z-index: 70; padding: 16px; align-items: center; justify-content: center;
}
.modal-backdrop.is-open { display: flex; }
.modal-card {
  width: 100%; max-width: 440px; max-height: 90vh; overflow-y: auto;
  background: var(--surface); border-width: var(--level-border-width, 1.5px); border-style: solid;
  border-color: var(--level-border-color, var(--vt-gold)); border-radius: 14px;
  padding: 16px; display: flex; flex-direction: column; gap: 10px;
}
.modal-title {
  font-family: var(--font-display); font-size: 17px; font-weight: 700;
  letter-spacing: 0.08em; text-transform: uppercase; color: var(--vt-gold);
}
.btn-row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; margin-top: 4px; }
.status-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; font-size: 11px; color: var(--muted); }

/* Odstęp od ostatniej ramki równy A (--tune-frame-gap) */
.app-credit {
  margin-top: var(--tune-frame-gap, 14px);
  text-align: center;
  font-size: 10px;
  letter-spacing: 0.05em;
  color: var(--tune-credit-color);
}
.app-credit--clickable { cursor: pointer; text-decoration: underline; text-decoration-color: currentColor; }
.copy-feedback {
  margin-left: 8px; padding: 4px 8px; border-radius: 6px;
  font-size: 11px; font-weight: 700; color: #0e2240; background: var(--vt-gold);
}
.hidden { display: none !important; }

.tune-toggle-wrap { padding: 8px 12px; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.tune-drawer {
  position: fixed; top: 12px; right: 12px; width: 310px; max-width: calc(100vw - 24px);
  max-height: calc(100vh - 24px); overflow-y: auto; z-index: 9999; padding: 12px;
  border-radius: 10px; background: var(--surface); color: var(--text);
  border-width: var(--level-border-width, 1.5px); border-style: solid;
  border-color: var(--level-border-color, var(--vt-gold));
  display: flex; flex-direction: column; gap: 10px; font-family: system-ui, -apple-system, sans-serif; font-size: 13px;
}
.tune-drawer__head, .tune-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.tune-group { display: flex; flex-direction: column; gap: 8px; padding-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.16); }
.tune-label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; }
.tune-drawer input[type="range"] { width: 100%; cursor: pointer; }
.tune-drawer select, .tune-drawer button {
  padding: 6px 8px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.25);
  background: var(--bg); color: var(--text); cursor: pointer;
}
.tune-drawer button.is-active { background: var(--vt-gold); color: var(--accent-ink); font-weight: 700; }

body.layout-mobile {
  --active-s-size: var(--mobile-s-size);
  --active-logo-width-mult: var(--mobile-logo-width-mult);
  --active-tile-scale: calc(var(--tune-tile-scale) * var(--mobile-tile-scale));
  padding: 10px;
}
@media (orientation: landscape) {
  body.layout-mobile { --mobile-logo-width-mult: 2.35; }
}
body.preview-mobile .app-wrap, body.preview-mobile .shell-card, body.preview-mobile main {
  max-width: 412px; margin-left: auto; margin-right: auto;
}
.tune-acc { border-top: 1px solid rgba(255, 255, 255, 0.16); padding-top: 6px; }
.tune-acc__summary {
  cursor: pointer; font-weight: 700; font-size: 12px; color: var(--vt-gold);
  list-style: none; padding: 4px 2px; user-select: none;
}
.tune-acc__summary::-webkit-details-marker { display: none; }
.tune-acc__summary::before { content: "▾ "; display: inline-block; }
.tune-acc:not([open]) .tune-acc__summary::before { content: "▸ "; }

.fs-tile[data-tile-anchor="axis"] [data-tile-label="1"],
.fs-tile[data-tile-anchor="top"] [data-tile-label="1"],
.fs-tile[data-tile-anchor="bottom"] [data-tile-label="1"] {
  position: absolute; left: 6px; right: 6px; z-index: 4;
}
.fs-tile[data-tile-anchor="axis"] [data-tile-label="1"] {
  top: calc(50% + var(--tune-tile-pos-y, 0px)); bottom: auto; transform: translateY(-50%);
}
.fs-tile[data-tile-anchor="top"] [data-tile-label="1"] {
  top: calc(6px + var(--tune-tile-pos-y, 0px)); bottom: auto; transform: translateY(0);
}
.fs-tile[data-tile-anchor="bottom"] [data-tile-label="1"] {
  bottom: calc(6px - var(--tune-tile-pos-y, 0px)); top: auto; transform: translateY(0);
}
