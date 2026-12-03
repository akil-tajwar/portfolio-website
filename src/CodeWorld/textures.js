import * as THREE from "three";

export const COL = {
  white: "#f5f3ff", lav: "#ddd6fe", soft: "#a78bfa", violet: "#8b5cf6", pink: "#c084fc",
  dim: "#6f6a8c", punct: "#b4aed6", ink: "#08080e",
};
export const MONO = '"JetBrains Mono","Fira Code",ui-monospace,Menlo,Consolas,monospace';

export function makeCanvasTex(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { canvas, ctx, tex };
}

let _glow;
export function glowTexture() {
  if (_glow) return _glow;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.4, "rgba(255,255,255,0.3)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  _glow = new THREE.CanvasTexture(c);
  return _glow;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ---------- tiny syntax highlighter ----------
const KEY = new Set(["const", "let", "var", "return", "import", "from", "export", "default", "async", "await", "function", "if", "else", "new", "true", "false", "null", "try", "catch", "throw", "for", "of", "in", "type", "interface"]);
export function tokenize(s) {
  const out = [];
  const re = /(\/\/.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(\()?|(\s+)|([\s\S])/g;
  let m;
  while ((m = re.exec(s))) {
    if (m[1]) out.push([m[1], COL.dim]);
    else if (m[2]) out.push([m[2], COL.lav]);
    else if (m[3]) out.push([m[3], COL.soft]);
    else if (m[4]) out.push([m[4], COL.pink]);
    else if (m[5]) {
      out.push([m[5], KEY.has(m[5]) ? COL.violet : m[6] ? COL.pink : COL.white]);
      if (m[6]) out.push(["(", COL.punct]);
    } else if (m[7]) out.push([m[7], COL.white]);
    else out.push([m[8], COL.punct]);
  }
  return out;
}

// ---------- code / terminal window ----------
export function drawPanel(ctx, W, H, o) {
  const { title = "", lines = [], chars = Infinity, cursor = false, mode = "editor", fontPx = 26 } = o;
  ctx.clearRect(0, 0, W, H);
  const r = 24, bar = 58, pad = 32;
  roundRect(ctx, 3, 3, W - 6, H - 6, r);
  ctx.fillStyle = "#08080e"; ctx.fill();
  ctx.save();
  roundRect(ctx, 3, 3, W - 6, H - 6, r); ctx.clip();
  ctx.fillStyle = "#100f1b"; ctx.fillRect(0, 0, W, bar);
  ctx.fillStyle = "rgba(139,92,246,.35)"; ctx.fillRect(0, bar - 1, W, 2);
  ["#3a3550", "#3a3550", "#8b5cf6"].forEach((c, i) => { ctx.beginPath(); ctx.arc(36 + i * 28, bar / 2, 8, 0, 7); ctx.fillStyle = c; ctx.fill(); });
  ctx.font = `${fontPx - 4}px ${MONO}`; ctx.textAlign = "center"; ctx.fillStyle = COL.dim;
  ctx.fillText(title, W / 2, bar / 2 + 7);
  ctx.textAlign = "left";

  ctx.font = `${fontPx}px ${MONO}`;
  const cw = ctx.measureText("M").width, lineH = fontPx * 1.6;
  const x0 = mode === "editor" ? pad + cw * 3 : pad;
  let remaining = chars, cx = x0, cy = 0, drawnAny = false;
  for (let i = 0; i < lines.length; i++) {
    const y = bar + 34 + fontPx + i * lineH;
    if (y > H - 18) break;
    if (remaining < 0) break;
    const line = lines[i];
    const n = Math.min(line.length, Math.max(0, Math.floor(remaining)));
    const text = line.slice(0, n);
    remaining -= line.length + 1;
    let x = x0;
    if (mode === "editor") {
      ctx.fillStyle = COL.dim; ctx.fillText(String(i + 1).padStart(2, " "), pad, y);
      for (const [t, c] of tokenize(text)) { ctx.fillStyle = c; ctx.fillText(t, x, y); x += ctx.measureText(t).width; }
    } else if (text.startsWith("$ ")) {
      ctx.fillStyle = COL.violet; ctx.fillText("$", x, y); x += cw * 2;
      ctx.fillStyle = COL.white; ctx.fillText(text.slice(2), x, y); x += ctx.measureText(text.slice(2)).width;
    } else {
      ctx.fillStyle = text.startsWith("> ") ? COL.soft : COL.lav; ctx.fillText(text, x, y); x += ctx.measureText(text).width;
    }
    cx = x; cy = y; drawnAny = true;
  }
  if (cursor && (drawnAny || chars === 0)) {
    ctx.fillStyle = COL.violet;
    ctx.fillRect(drawnAny ? cx + 3 : x0, (drawnAny ? cy : bar + 34 + fontPx) - fontPx + 4, cw * 0.6, fontPx);
  }
  ctx.restore();
  roundRect(ctx, 3, 3, W - 6, H - 6, r);
  ctx.lineWidth = 3; ctx.strokeStyle = "rgba(139,92,246,.9)"; ctx.stroke();
}

// ---------- pill labels ----------
const cache = new Map();
export function labelTex(text, { px = 44, fg = COL.white, border = COL.violet, bg = "rgba(10,9,20,.9)", sub } = {}) {
  const key = `${text}|${px}|${fg}|${border}|${sub || ""}`;
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement("canvas"), g = c.getContext("2d");
  g.font = `600 ${px}px ${MONO}`;
  const tw = g.measureText(text).width;
  g.font = `${px * 0.62}px ${MONO}`;
  const sw = sub ? g.measureText(sub).width : 0;
  const W = Math.ceil(Math.max(tw, sw) + px * 1.4), H = Math.ceil(px * (sub ? 2.7 : 1.9));
  c.width = W; c.height = H;
  roundRect(g, 3, 3, W - 6, H - 6, H / 2.4); g.fillStyle = bg; g.fill();
  g.lineWidth = 3; g.strokeStyle = border; g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `600 ${px}px ${MONO}`; g.fillStyle = fg;
  g.fillText(text, W / 2, sub ? H * 0.38 : H / 2 + 2);
  if (sub) { g.font = `${px * 0.62}px ${MONO}`; g.fillStyle = COL.soft; g.fillText(sub, W / 2, H * 0.74); }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const res = { tex, aspect: W / H };
  cache.set(key, res);
  return res;
}

export function glyphTex(text) {
  const key = `g|${text}`;
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d");
  g.font = `700 64px ${MONO}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#c4b5fd"; g.fillText(text, 64, 68);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}
