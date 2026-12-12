export const W = 960;
export const H = 600;
const SHELF_W = 170;
const SHELF_H = 46;
const CAT_R = 30;
const BOOK_R = 22;
const CAT_PULL = 9;
const CAT_MAX_SPEED = 620;
const CORNER = 75;
const COLORS = ["#F29FB5", "#9CC27E", "#B98557", "#86B4DC"];
const rand = (a, b) => a + Math.random() * (b - a);

function config(n) {
  const table = [[3, 2, 40, 0, 0, 2.4], [5, 3, 45, 2, 0, 2.2], [6, 3, 45, 4, 1, 2.0], [7, 4, 50, 5, 1, 1.5], [8, 4, 50, 6, 2, 1.5]];
  const [books, colors, time, mugs, roombas, damp] = n <= 5 ? table[n - 1] : [Math.min(3 + n, 12), 4, Math.max(30, 65 - 3 * n), 6, 2, 1.3];
  return { books, colors, time, mugs, roombas, damp };
}

function spot(taken, gap) {
  for (let i = 0; i < 60; i++) {
    const p = { x: rand(80, W - 80), y: rand(120, H - 120) };
    if (taken.every((t) => Math.hypot(t.x - p.x, t.y - p.y) > gap)) { taken.push(p); return p; }
  }
  const p = { x: rand(80, W - 80), y: rand(120, H - 120) };
  taken.push(p);
  return p;
}

function setup(g, n) {
  const c = config(n);
  const taken = [{ x: g.cat.x, y: g.cat.y }];
  g.level = n;
  g.time = c.time;
  g.damp = c.damp;
  g.shelves = Array.from({ length: c.colors }, (_, i) => {
    const top = c.colors < 4 || i < 2;
    const row = c.colors < 4 ? c.colors : 2;
    const k = c.colors < 4 ? i : i % 2;
    return { color: i, x: (W / (row + 1)) * (k + 1) - SHELF_W / 2, top };
  });
  g.books = Array.from({ length: c.books }, (_, i) => ({ ...spot(taken, 70), vx: 0, vy: 0, a: rand(0, 6), spin: 0, color: i % c.colors }));
  g.mugs = Array.from({ length: c.mugs }, () => spot(taken, 90));
  g.roombas = Array.from({ length: c.roombas }, () => ({ ...spot(taken, 110), vx: rand(-1, 1) > 0 ? 150 : -150, vy: rand(-1, 1) > 0 ? 120 : -120 }));
  g.puddles = [];
  g.banner = { text: n === 4 ? `Level ${n}: zoomies!` : `Level ${n}`, t: 1.6 };
}

export function newGame() {
  const g = { cat: { x: W / 2, y: H / 2, vx: 0, vy: 0 }, score: 0, combo: 0, comboT: 0, pops: [], status: "playing", clearT: 0 };
  setup(g, 1);
  return g;
}

const pop = (g, x, y, text, bad) => g.pops.push({ x, y, text, bad, t: 1.1 });

function push(mover, r, body, br, gain) {
  const dx = body.x - mover.x, dy = body.y - mover.y, d = Math.hypot(dx, dy) || 1;
  if (d >= r + br) return false;
  const nx = dx / d, ny = dy / d, along = mover.vx * nx + mover.vy * ny;
  body.x = mover.x + nx * (r + br);
  body.y = mover.y + ny * (r + br);
  if (along > 0) { body.vx += nx * along * gain; body.vy += ny * along * gain; }
  return true;
}

function walls(o, r, bounce) {
  if (o.x < r) { o.x = r; o.vx = Math.abs(o.vx) * bounce; }
  if (o.x > W - r) { o.x = W - r; o.vx = -Math.abs(o.vx) * bounce; }
  if (o.y < r) { o.y = r; o.vy = Math.abs(o.vy) * bounce; }
  if (o.y > H - r) { o.y = H - r; o.vy = -Math.abs(o.vy) * bounce; }
}

function shelve(g, b) {
  const s = g.shelves.find((s) => b.x > s.x && b.x < s.x + SHELF_W && (s.top ? b.y < SHELF_H : b.y > H - SHELF_H));
  if (!s) return false;
  if (s.color === b.color) {
    g.combo = g.comboT > 0 ? g.combo + 1 : 1;
    g.comboT = 4;
    g.score += 100 * g.combo;
    pop(g, b.x, s.top ? 70 : H - 70, `+${100 * g.combo}${g.combo > 1 ? ` x${g.combo}` : ""}`);
    return true;
  }
  b.vy = s.top ? 260 : -260;
  b.y = s.top ? SHELF_H + 2 : H - SHELF_H - 2;
  g.time -= 3;
  g.combo = 0;
  pop(g, b.x, s.top ? 70 : H - 70, "wrong shelf, 3s lost", true);
  return false;
}

export function step(g, laser, dt) {
  g.pops.forEach((p) => { p.t -= dt; p.y -= 30 * dt; });
  g.pops = g.pops.filter((p) => p.t > 0);
  if (g.banner) { g.banner.t -= dt; if (g.banner.t <= 0) g.banner = null; }
  if (g.status === "cleared") {
    g.clearT -= dt;
    if (g.clearT <= 0) { g.status = "playing"; setup(g, g.level + 1); }
    return;
  }
  g.time -= dt;
  g.comboT -= dt;
  if (g.time <= 0) { g.time = 0; g.status = "over"; return; }

  const cat = g.cat;
  const slick = g.puddles.some((p) => Math.hypot(p.x - cat.x, p.y - cat.y) < 46);
  if (laser.on) { cat.vx += (laser.x - cat.x) * CAT_PULL * dt; cat.vy += (laser.y - cat.y) * CAT_PULL * dt; }
  const drag = Math.exp(-(slick ? 0.2 : g.damp) * dt);
  cat.vx *= drag; cat.vy *= drag;
  const sp = Math.hypot(cat.vx, cat.vy);
  if (sp > CAT_MAX_SPEED) { cat.vx *= CAT_MAX_SPEED / sp; cat.vy *= CAT_MAX_SPEED / sp; }
  cat.x += cat.vx * dt; cat.y += cat.vy * dt;
  walls(cat, CAT_R, 0.4);

  g.mugs = g.mugs.filter((m) => {
    if (Math.hypot(m.x - cat.x, m.y - cat.y) > CAT_R + 16) return true;
    if (sp < 220) { cat.vx *= -0.3; cat.vy *= -0.3; return true; }
    g.time -= 4; g.combo = 0; g.puddles.push(m);
    pop(g, m.x, m.y - 20, "spilled, 4s lost", true);
    return false;
  });

  g.roombas.forEach((r) => {
    r.x += r.vx * dt; r.y += r.vy * dt;
    walls(r, 26, 1);
    const dx = cat.x - r.x, dy = cat.y - r.y, d = Math.hypot(dx, dy) || 1;
    if (d < CAT_R + 26) { cat.vx = (dx / d) * 420; cat.vy = (dy / d) * 420; }
    g.books.forEach((b) => push(r, 26, b, BOOK_R, 1.6));
  });

  g.books.forEach((b) => { if (push(cat, CAT_R, b, BOOK_R, 0.9)) { cat.vx *= 0.8; cat.vy *= 0.8; b.spin = rand(-6, 6); } });
  for (let i = 0; i < g.books.length; i++) for (let j = i + 1; j < g.books.length; j++) push(g.books[i], BOOK_R, g.books[j], BOOK_R, 0.6);
  g.books = g.books.filter((b) => {
    const f = Math.exp(-1.6 * dt);
    b.vx *= f; b.vy *= f; b.spin *= f;
    b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.spin * dt;
    if (shelve(g, b)) return false;
    walls(b, BOOK_R, 0.6);
    const left = b.x < CORNER, top = b.y < CORNER;
    const cornered = (left || b.x > W - CORNER) && (top || b.y > H - CORNER);
    b.stuck = cornered && Math.hypot(b.vx, b.vy) < 40 ? (b.stuck || 0) + dt : 0;
    if (b.stuck > 1.2) {
      b.x = left ? W - 130 : 130; b.y = top ? H - 130 : 130;
      b.vx = 0; b.vy = 0; b.stuck = 0;
      pop(g, b.x, b.y - 30, "unstuck!");
    }
    return true;
  });

  if (g.time <= 0) { g.time = 0; g.status = "over"; return; }
  if (!g.books.length) {
    const bonus = Math.ceil(g.time) * 10;
    g.score += bonus;
    g.status = "cleared";
    g.clearT = 1.8;
    g.banner = { text: `Shelved! +${bonus} time bonus`, t: 1.8 };
  }
}

function drawCat(ctx, cat, laser) {
  const a = Math.atan2(laser.y - cat.y, laser.x - cat.x);
  ctx.save();
  ctx.translate(cat.x, cat.y);
  ctx.strokeStyle = "#17130E"; ctx.lineWidth = 3; ctx.fillStyle = "#9A9EA6";
  ctx.beginPath(); ctx.moveTo(-26, -14); ctx.lineTo(-22, -40); ctx.lineTo(-4, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -14); ctx.lineTo(22, -40); ctx.lineTo(4, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, CAT_R, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "#5E626B"; ctx.lineWidth = 3;
  [-8, 0, 8].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, -28); ctx.lineTo(x, -18); ctx.stroke(); });
  const ex = Math.cos(a) * 3, ey = Math.sin(a) * 3;
  [-11, 11].forEach((x) => {
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, -2, 7, 0, 7); ctx.fill();
    ctx.fillStyle = "#17130E"; ctx.beginPath(); ctx.arc(x + ex, -2 + ey, 3.5, 0, 7); ctx.fill();
  });
  ctx.fillStyle = "#F29FB5"; ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(4, 8); ctx.lineTo(0, 13); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function draw(ctx, g, laser) {
  ctx.fillStyle = "#F7F1EA"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(23,19,14,0.06)"; ctx.lineWidth = 1;
  for (let x = 60; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  g.shelves.forEach((s) => {
    const y = s.top ? 0 : H - SHELF_H;
    ctx.fillStyle = COLORS[s.color]; ctx.globalAlpha = 0.35; ctx.fillRect(s.x, y, SHELF_W, SHELF_H); ctx.globalAlpha = 1;
    ctx.strokeStyle = COLORS[s.color]; ctx.lineWidth = 5; ctx.strokeRect(s.x, y, SHELF_W, SHELF_H);
    ctx.fillStyle = "#17130E"; ctx.font = "12px monospace"; ctx.textAlign = "center";
    ctx.fillText("SHELF", s.x + SHELF_W / 2, y + SHELF_H / 2 + 4);
  });
  g.puddles.forEach((p) => { ctx.fillStyle = "rgba(150,100,60,0.35)"; ctx.beginPath(); ctx.ellipse(p.x, p.y, 46, 34, 0, 0, 7); ctx.fill(); });
  g.mugs.forEach((m) => {
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#17130E"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(m.x, m.y, 16, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(m.x + 19, m.y, 7, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = "#8A5A3A"; ctx.beginPath(); ctx.arc(m.x, m.y, 10, 0, 7); ctx.fill();
  });
  g.books.forEach((b) => {
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
    ctx.fillStyle = COLORS[b.color]; ctx.strokeStyle = "#17130E"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-24, -16, 48, 32, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(-14, 16); ctx.stroke();
    ctx.restore();
  });
  g.roombas.forEach((r) => {
    ctx.fillStyle = "#2B2620"; ctx.beginPath(); ctx.arc(r.x, r.y, 26, 0, 7); ctx.fill();
    ctx.fillStyle = "#7CE08A"; ctx.beginPath(); ctx.arc(r.x, r.y - 10, 4, 0, 7); ctx.fill();
  });
  drawCat(ctx, g.cat, laser);
  if (laser.on) {
    ctx.fillStyle = "rgba(255,40,60,0.25)"; ctx.beginPath(); ctx.arc(laser.x, laser.y, 14, 0, 7); ctx.fill();
    ctx.fillStyle = "#FF2840"; ctx.beginPath(); ctx.arc(laser.x, laser.y, 5, 0, 7); ctx.fill();
  }
  ctx.textAlign = "center";
  g.pops.forEach((p) => {
    ctx.globalAlpha = Math.min(1, p.t); ctx.font = "bold 22px monospace";
    ctx.fillStyle = p.bad ? "#C0392B" : "#17130E"; ctx.fillText(p.text, p.x, p.y);
  });
  ctx.globalAlpha = 1;
  if (g.banner) {
    ctx.font = "bold 44px sans-serif"; ctx.fillStyle = "#17130E";
    ctx.fillText(g.banner.text.toUpperCase(), W / 2, H / 2 - 60);
  }
}
