/**
 * TANK PRO & BANGBANG EDITION 2026
 * - Responsive 100% cho mọi màn hình điện thoại ngang (không tràn viền)
 * - Nút Tạm Dừng (Pause/Resume) + Màn hình chọn chế độ ngay khi mới vào
 * - Hai chế độ lớn:
 *   1. Thường (Xe tăng hoạt hình cổ điển + Lướt né đạn)
 *   2. BangBang (10 mẫu Tank BangBang huyền thoại + Hiệu ứng bắn & Chiêu cuối đặc trưng)
 * - 4 Địa hình: Tấm Sắt, Đất Đỏ, Băng Giá, Núi Lửa
 * - Đạn nổ ngay khi trúng vật cản (không dội tường) + Bot spawn không kẹt tường
 */

const CANVAS_W = 960;
const CANVAS_H = 540;

// ==========================================
// 1. CẤU HÌNH 4 BẢN ĐỒ THEO YÊU CẦU
// ==========================================
const MAPS = [
  {
    id: 'steel_factory',
    name: 'Nhà Máy Tấm Sắt',
    shortName: '⚙️ Tấm Sắt',
    sub: 'Sàn thép đinh tán',
    theme: 'steel',
    icon: '⚙️',
    thumbBg: 'linear-gradient(135deg, #94a3b8, #475569)',
    walls: [
      { x: 0, y: 0, w: 960, h: 16 },
      { x: 0, y: 524, w: 960, h: 16 },
      { x: 0, y: 0, w: 16, h: 540 },
      { x: 944, y: 0, w: 16, h: 540 },
      { x: 180, y: 95, w: 22, h: 150 },
      { x: 180, y: 295, w: 22, h: 150 },
      { x: 340, y: 155, w: 130, h: 22 },
      { x: 490, y: 363, w: 130, h: 22 },
      { x: 470, y: 215, w: 22, h: 110 },
      { x: 758, y: 95, w: 22, h: 150 },
      { x: 758, y: 295, w: 22, h: 150 }
    ],
    playerSpawn: { x: 85, y: 270, angle: 0 },
    flagSpawn: { x: 875, y: 270 },
    playerBase: { x: 85, y: 270, r: 44 },
    enemySpawns: [
      { x: 870, y: 90, angle: Math.PI },
      { x: 870, y: 450, angle: Math.PI },
      { x: 640, y: 90, angle: Math.PI },
      { x: 640, y: 450, angle: Math.PI },
      { x: 870, y: 270, angle: Math.PI },
      { x: 360, y: 75, angle: 0.5 }
    ]
  },
  {
    id: 'earth_canyon',
    name: 'Đồi Đất Hoang Dã',
    shortName: '🏜️ Đất Đỏ',
    sub: 'Đất cát & tường gạch',
    theme: 'earth',
    icon: '🏜️',
    thumbBg: 'linear-gradient(135deg, #e7c894, #b78548)',
    walls: [
      { x: 0, y: 0, w: 960, h: 16 },
      { x: 0, y: 524, w: 960, h: 16 },
      { x: 0, y: 0, w: 16, h: 540 },
      { x: 944, y: 0, w: 16, h: 540 },
      { x: 160, y: 90, w: 140, h: 20 },
      { x: 160, y: 430, w: 140, h: 20 },
      { x: 310, y: 185, w: 22, h: 170 },
      { x: 465, y: 80, w: 24, h: 140 },
      { x: 465, y: 320, w: 24, h: 140 },
      { x: 628, y: 185, w: 22, h: 170 },
      { x: 660, y: 90, w: 140, h: 20 },
      { x: 660, y: 430, w: 140, h: 20 }
    ],
    playerSpawn: { x: 80, y: 80, angle: 0 },
    flagSpawn: { x: 875, y: 455 },
    playerBase: { x: 80, y: 80, r: 44 },
    enemySpawns: [
      { x: 875, y: 455, angle: Math.PI },
      { x: 875, y: 85, angle: Math.PI },
      { x: 560, y: 270, angle: Math.PI },
      { x: 740, y: 270, angle: Math.PI },
      { x: 390, y: 460, angle: -Math.PI / 2 },
      { x: 560, y: 75, angle: Math.PI / 2 }
    ]
  },
  {
    id: 'frozen_glacier',
    name: 'Vùng Đất Băng Giá',
    shortName: '❄️ Băng Giá',
    sub: 'Sàn băng trơn trượt',
    theme: 'ice',
    icon: '❄️',
    thumbBg: 'linear-gradient(135deg, #cffafe, #38bdf8)',
    slippery: true,
    walls: [
      { x: 0, y: 0, w: 960, h: 16 },
      { x: 0, y: 524, w: 960, h: 16 },
      { x: 0, y: 0, w: 16, h: 540 },
      { x: 944, y: 0, w: 16, h: 540 },
      { x: 200, y: 120, w: 100, h: 24 },
      { x: 200, y: 396, w: 100, h: 24 },
      { x: 420, y: 258, w: 120, h: 24 },
      { x: 468, y: 160, w: 24, h: 220 },
      { x: 660, y: 120, w: 100, h: 24 },
      { x: 660, y: 396, w: 100, h: 24 }
    ],
    playerSpawn: { x: 85, y: 270, angle: 0 },
    flagSpawn: { x: 875, y: 270 },
    playerBase: { x: 85, y: 270, r: 44 },
    enemySpawns: [
      { x: 865, y: 95, angle: Math.PI },
      { x: 865, y: 445, angle: Math.PI },
      { x: 610, y: 80, angle: Math.PI / 2 },
      { x: 610, y: 460, angle: -Math.PI / 2 },
      { x: 865, y: 270, angle: Math.PI },
      { x: 350, y: 270, angle: 0 }
    ]
  },
  {
    id: 'volcano_caldera',
    name: 'Hố Núi Lửa',
    shortName: '🌋 Núi Lửa',
    sub: 'Đá đen & dung nham',
    theme: 'volcano',
    icon: '🌋',
    thumbBg: 'linear-gradient(135deg, #f97316, #292524)',
    walls: [
      { x: 0, y: 0, w: 960, h: 16 },
      { x: 0, y: 524, w: 960, h: 16 },
      { x: 0, y: 0, w: 16, h: 540 },
      { x: 944, y: 0, w: 16, h: 540 },
      { x: 185, y: 130, w: 24, h: 110 },
      { x: 185, y: 300, w: 24, h: 110 },
      { x: 360, y: 95, w: 240, h: 22 },
      { x: 360, y: 423, w: 240, h: 22 },
      { x: 468, y: 205, w: 24, h: 130 },
      { x: 751, y: 130, w: 24, h: 110 },
      { x: 751, y: 300, w: 24, h: 110 }
    ],
    playerSpawn: { x: 85, y: 455, angle: -0.4 },
    flagSpawn: { x: 875, y: 85 },
    playerBase: { x: 85, y: 455, r: 44 },
    enemySpawns: [
      { x: 870, y: 85, angle: Math.PI },
      { x: 870, y: 455, angle: Math.PI },
      { x: 640, y: 270, angle: Math.PI },
      { x: 320, y: 270, angle: 0 },
      { x: 480, y: 55, angle: Math.PI / 2 },
      { x: 480, y: 485, angle: -Math.PI / 2 }
    ]
  }
];

// ==========================================
// 2. BỘ SƯU TẬP TANK BANGBANG HUYỀN THOẠI
// ==========================================
const BANGBANG_TANKS = {
  gundam: {
    id: 'gundam', name: 'Gundam', skillName: 'Quạt Beam',
    hp: 2, speedMul: 1.05, shotStyle: 'beam', shotColor: '#f472b6', speed: 5.8
  },
  ironman: {
    id: 'ironman', name: 'Iron Man', skillName: 'Unibeam',
    hp: 2, speedMul: 1.08, shotStyle: 'plasma', shotColor: '#38bdf8', speed: 6.0
  },
  chopper: {
    id: 'chopper', name: 'Chopper', skillName: 'Hoa Anh Đào',
    hp: 2, speedMul: 1.12, shotStyle: 'sakura', shotColor: '#f9a8d4', speed: 5.2
  },
  spiderman: {
    id: 'spiderman', name: 'Spider-Man', skillName: 'Bẫy Tơ Nhện',
    hp: 2, speedMul: 1.15, shotStyle: 'web', shotColor: '#ffffff', speed: 5.6
  },
  pegasus: {
    id: 'pegasus', name: 'Pegasus', skillName: 'Sao Băng',
    hp: 2, speedMul: 1.12, shotStyle: 'star', shotColor: '#facc15', speed: 5.8
  },
  naruto: {
    id: 'naruto', name: 'Naruto', skillName: 'Rasengan',
    hp: 2, speedMul: 1.12, shotStyle: 'shuriken', shotColor: '#cbd5e1', speed: 5.9
  },
  goku: {
    id: 'goku', name: 'Songoku', skillName: 'Kamehameha',
    hp: 2, speedMul: 1.06, shotStyle: 'ki', shotColor: '#fde047', speed: 6.0
  },
  panda: {
    id: 'panda', name: 'Panda', skillName: 'Xoáy Trúc',
    hp: 2, speedMul: 1.0, shotStyle: 'bamboo', shotColor: '#4ade80', speed: 5.4
  },
  mammoth: {
    id: 'mammoth', name: 'Ma Mút', skillName: 'Đạn Khổng Lồ',
    hp: 3, speedMul: 0.88, shotStyle: 'heavy_ice', shotColor: '#93c5fd', speed: 4.9
  },
  ghostrider: {
    id: 'ghostrider', name: 'Ghost Rider', skillName: 'Vòng Lửa',
    hp: 2, speedMul: 1.1, shotStyle: 'hellfire', shotColor: '#fb923c', speed: 5.7
  },
  quancong: {
    id: 'quancong', name: 'Quan Công', skillName: 'Thanh Long Trảm',
    hp: 2, speedMul: 1.02, shotStyle: 'glaive', shotColor: '#22c55e', speed: 5.8
  },
  phoenix: {
    id: 'phoenix', name: 'Phượng Hoàng', skillName: 'Lửa Tái Sinh',
    hp: 2, speedMul: 1.12, shotStyle: 'phoenix_fire', shotColor: '#f97316', speed: 5.8
  },
  optimus: {
    id: 'optimus', name: 'Optimus', skillName: 'Ion Cannon',
    hp: 3, speedMul: 0.94, shotStyle: 'ion_blaster', shotColor: '#38bdf8', speed: 5.9
  },
  trieuvan: {
    id: 'trieuvan', name: 'Triệu Vân', skillName: 'Long Thương',
    hp: 2, speedMul: 1.16, shotStyle: 'spear', shotColor: '#e0f2fe', speed: 6.3
  }
};

const TANK_COLORS = {
  player: { body: '#38bdf8', bodyDark: '#0284c7', turret: '#0ea5e9', turretDark: '#0369a1', highlight: '#bae6fd', track: '#334155', trackWheel: '#64748b' },
  enemy1: { body: '#fb7185', bodyDark: '#e11d48', turret: '#f43f5e', turretDark: '#be123c', highlight: '#fecdd3', track: '#334155', trackWheel: '#64748b' },
  enemy2: { body: '#4ade80', bodyDark: '#16a34a', turret: '#22c55e', turretDark: '#15803d', highlight: '#bbf7d0', track: '#334155', trackWheel: '#64748b' },
  enemy3: { body: '#facc15', bodyDark: '#ca8a04', turret: '#eab308', turretDark: '#a16207', highlight: '#fef08a', track: '#334155', trackWheel: '#64748b' },
  enemy4: { body: '#c084fc', bodyDark: '#9333ea', turret: '#a855f7', turretDark: '#7e22ce', highlight: '#f3e8ff', track: '#334155', trackWheel: '#64748b' },
  enemy5: { body: '#fb923c', bodyDark: '#ea580c', turret: '#f97316', turretDark: '#c2410c', highlight: '#ffedd5', track: '#334155', trackWheel: '#64748b' }
};

const BOT_ARCHETYPES = {
  standard: { label: 'Thường', hp: 1, speedMul: 1.0, radius: 16, reloadMul: 1.0, bulletSpeed: 4.9, barrelLen: 22 },
  scout:    { label: 'Trinh sát', hp: 1, speedMul: 1.32, radius: 14, reloadMul: 0.78, bulletSpeed: 5.2, barrelLen: 20 },
  heavy:    { label: 'Giáp nặng', hp: 2, speedMul: 0.78, radius: 18, reloadMul: 1.18, bulletSpeed: 4.6, barrelLen: 24 },
  sniper:   { label: 'Bắn tỉa', hp: 1, speedMul: 0.92, radius: 16, reloadMul: 1.05, bulletSpeed: 6.4, barrelLen: 29 }
};

const WEAPON_TYPES = {
  CANNON:  { name: 'ĐẠN THƯỜNG', icon: '💣', ammo: Infinity },
  MISSILE: { name: 'TÊN LỬA ĐUỔI', icon: '🚀', ammo: 3 },
  LASER:   { name: 'LASER XUYÊN', icon: '⚡', ammo: 2 },
  SHOTGUN: { name: 'ĐẠN CHÙM', icon: '💥', ammo: 4 },
  TURBO:   { name: 'SIÊU TỐC', icon: '⏩', ammo: 12 },
  MINE:    { name: 'MÌN NỔ', icon: '🧨', ammo: 3 },
  SHIELD:  { name: 'KHIÊN', icon: '🛡️', ammo: 1 }
};

// ==========================================
// 3. STATE GAME TỔNG QUAN
// ==========================================
const Game = {
  canvas: document.getElementById('gameCanvas'),
  ctx: null,
  groundCanvas: null,
  groundMapId: null,
  gameStyle: 'normal', // 'normal' hoặc 'bangbang'
  playerModel: 'gundam',
  enemyModel: 'random',
  mode: 'deathmatch',
  selectedMap: MAPS[0],
  enemyCount: 3,
  botDifficulty: 'medium',
  enableCrates: true,
  score: 0,
  paused: true, // Chờ người chơi chọn chế độ ngay lúc mới vào
  over: false,
  screenShake: 0,

  player: null,
  enemies: [],
  bullets: [],
  missiles: [],
  lasers: [],
  mines: [],
  crates: [],
  particles: [],
  shockwaves: [],
  scorchMarks: [],
  ambientParticles: [],
  floatingTexts: [],
  treadMarks: [],
  powerups: [],
  flag: null,

  keys: { up: false, down: false, left: false, right: false, fire: false },
  joystick: { active: false, angle: 0, power: 0 },
  audioCtx: null
};

// ==========================================
// 4. RESPONSIVE CANVAS FITTER (CHỐNG TRÀN MÀN HÌNH)
// ==========================================
function fitCanvas() {
  const container = document.getElementById('canvasContainer');
  const canvas = Game.canvas;
  if (!container || !canvas) return;
  const cw = container.clientWidth;
  const ch = container.clientHeight;
  if (cw <= 0 || ch <= 0) return;

  const targetRatio = CANVAS_W / CANVAS_H;
  const containerRatio = cw / ch;
  if (containerRatio > targetRatio) {
    canvas.style.height = `${ch}px`;
    canvas.style.width = `${Math.floor(ch * targetRatio)}px`;
  } else {
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${Math.floor(cw / targetRatio)}px`;
  }
}

// ==========================================
// 5. ÂM THANH & RUNG PHẢN HỒI
// ==========================================
function triggerHaptic(duration = 35) {
  try {
    if (navigator.vibrate) navigator.vibrate(duration);
  } catch (e) {}
}

function playSound(type) {
  try {
    if (!Game.audioCtx) Game.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = Game.audioCtx;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'fire') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.14);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(); osc.stop(now + 0.14);
    } else if (type === 'beam') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(780, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.14);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(); osc.stop(now + 0.14);
    } else if (type === 'missile' || type === 'skill') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(620, now + 0.24);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.24);
      osc.start(); osc.stop(now + 0.24);
    } else if (type === 'laser') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.22);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(); osc.stop(now + 0.22);
    } else if (type === 'impact' || type === 'bounce') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.08);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.start(); osc.stop(now + 0.08);
    } else if (type === 'explode') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(22, now + 0.42);
      gain.gain.setValueAtTime(0.42, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
      osc.start(); osc.stop(now + 0.42);
    } else if (type === 'armor') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(500, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.start(); osc.stop(now + 0.12);
    } else if (type === 'powerup' || type === 'dash') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(760, now + 0.09);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(); osc.stop(now + 0.22);
    }
  } catch (e) {}
}

// ==========================================
// 6. VẼ NỀN ĐẤT & TƯỜNG HOẠT HÌNH 4 MAP
// ==========================================
function getGroundCanvas(map) {
  if (Game.groundCanvas && Game.groundMapId === map.id) return Game.groundCanvas;

  const off = document.createElement('canvas');
  off.width = CANVAS_W;
  off.height = CANVAS_H;
  const g = off.getContext('2d');

  let seed = map.id.split('').reduce((a, c) => a + c.charCodeAt(0) * 17, 13);
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  if (map.theme === 'steel') {
    g.fillStyle = '#94a3b8';
    g.fillRect(0, 0, CANVAS_W, CANVAS_H);
    const tileW = 80, tileH = 90;
    for (let y = 0; y < CANVAS_H; y += tileH) {
      for (let x = 0; x < CANVAS_W; x += tileW) {
        g.fillStyle = rand() > 0.5 ? '#9fb0c4' : '#8b9cb1';
        g.fillRect(x + 2, y + 2, tileW - 4, tileH - 4);
        g.strokeStyle = '#cbd5e1'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x + 2, y + tileH - 2); g.lineTo(x + 2, y + 2); g.lineTo(x + tileW - 2, y + 2); g.stroke();
        g.strokeStyle = '#475569';
        g.beginPath(); g.moveTo(x + tileW - 2, y + 2); g.lineTo(x + tileW - 2, y + tileH - 2); g.lineTo(x + 2, y + tileH - 2); g.stroke();

        const rivets = [[x + 10, y + 10], [x + tileW - 10, y + 10], [x + 10, y + tileH - 10], [x + tileW - 10, y + tileH - 10]];
        for (const [rx, ry] of rivets) {
          g.beginPath(); g.arc(rx, ry, 3.2, 0, Math.PI * 2); g.fillStyle = '#64748b'; g.fill();
          g.strokeStyle = '#334155'; g.lineWidth = 1; g.stroke();
          g.beginPath(); g.arc(rx - 0.8, ry - 0.8, 1.1, 0, Math.PI * 2); g.fillStyle = '#e2e8f0'; g.fill();
        }
        if (rand() > 0.55) {
          g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2;
          for (let px = x + 22; px < x + tileW - 18; px += 16) {
            g.beginPath(); g.moveTo(px, y + tileH / 2 - 6); g.lineTo(px + 6, y + tileH / 2 + 6); g.stroke();
          }
        }
      }
    }
    g.fillStyle = 'rgba(250, 204, 21, 0.22)';
    for (let sx = 40; sx < CANVAS_W - 40; sx += 48) g.fillRect(sx, CANVAS_H / 2 - 4, 24, 8);
  } else if (map.theme === 'earth') {
    g.fillStyle = '#e8cf9d';
    g.fillRect(0, 0, CANVAS_W, CANVAS_H);
    for (let i = 0; i < 42; i++) {
      g.fillStyle = rand() > 0.45 ? 'rgba(210, 173, 114, 0.5)' : 'rgba(246, 226, 184, 0.55)';
      g.beginPath();
      g.ellipse(rand() * CANVAS_W, rand() * CANVAS_H, 25 + rand() * 55, 18 + rand() * 38, rand() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#b98b4f'; g.lineWidth = 2;
    for (let i = 0; i < 20; i++) {
      let cx = 30 + rand() * (CANVAS_W - 60), cy = 30 + rand() * (CANVAS_H - 60);
      g.beginPath(); g.moveTo(cx, cy);
      for (let s = 0; s < 3; s++) { cx += (rand() - 0.5) * 32; cy += (rand() - 0.5) * 24; g.lineTo(cx, cy); }
      g.stroke();
    }
    for (let i = 0; i < 36; i++) {
      const gx = 25 + rand() * (CANVAS_W - 50), gy = 25 + rand() * (CANVAS_H - 50);
      if (rand() > 0.45) {
        g.fillStyle = '#a88454'; g.strokeStyle = '#785730'; g.lineWidth = 1.5;
        g.beginPath(); g.ellipse(gx, gy, 5 + rand() * 4, 3.5 + rand() * 3, rand(), 0, Math.PI * 2); g.fill(); g.stroke();
      } else {
        g.strokeStyle = '#22c55e'; g.lineWidth = 2.5; g.lineCap = 'round';
        g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx - 5, gy - 8); g.moveTo(gx, gy); g.lineTo(gx + 1, gy - 10); g.moveTo(gx, gy); g.lineTo(gx + 6, gy - 7); g.stroke();
      }
    }
  } else if (map.theme === 'ice') {
    const grad = g.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    grad.addColorStop(0, '#dff7ff'); grad.addColorStop(0.5, '#bae6fd'); grad.addColorStop(1, '#cdeefd');
    g.fillStyle = grad; g.fillRect(0, 0, CANVAS_W, CANVAS_H);
    for (let i = 0; i < 24; i++) {
      const ix = rand() * CANVAS_W, iy = rand() * CANVAS_H, w = 60 + rand() * 90, h = 45 + rand() * 70;
      g.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.35)' : 'rgba(125, 211, 252, 0.28)';
      g.beginPath(); g.moveTo(ix, iy); g.lineTo(ix + w, iy + 10); g.lineTo(ix + w - 18, iy + h); g.lineTo(ix - 12, iy + h - 8); g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(255, 255, 255, 0.32)';
    for (let sx = -100; sx < CANVAS_W + 200; sx += 210) {
      g.beginPath(); g.moveTo(sx, 0); g.lineTo(sx + 55, 0); g.lineTo(sx - 150, CANVAS_H); g.lineTo(sx - 205, CANVAS_H); g.closePath(); g.fill();
    }
    for (let i = 0; i < 16; i++) {
      let cx = 40 + rand() * (CANVAS_W - 80), cy = 40 + rand() * (CANVAS_H - 80);
      g.strokeStyle = 'rgba(255, 255, 255, 0.85)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx, cy);
      for (let k = 0; k < 4; k++) { cx += (rand() - 0.5) * 48; cy += (rand() - 0.5) * 38; g.lineTo(cx, cy); }
      g.stroke();
    }
  } else if (map.theme === 'volcano') {
    g.fillStyle = '#2b2322'; g.fillRect(0, 0, CANVAS_W, CANVAS_H);
    for (let i = 0; i < 45; i++) {
      g.fillStyle = rand() > 0.5 ? '#352b29' : '#211a19';
      g.beginPath(); g.arc(rand() * CANVAS_W, rand() * CANVAS_H, 20 + rand() * 45, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 14; i++) {
      let lx = 30 + rand() * (CANVAS_W - 60), ly = 30 + rand() * (CANVAS_H - 60);
      const pts = [{ x: lx, y: ly }];
      for (let k = 0; k < 4; k++) { lx += (rand() - 0.5) * 75; ly += (rand() - 0.5) * 65; pts.push({ x: lx, y: ly }); }
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = 'rgba(239, 68, 68, 0.55)'; g.lineWidth = 9;
      g.beginPath(); g.moveTo(pts[0].x, pts[0].y); pts.slice(1).forEach(p => g.lineTo(p.x, p.y)); g.stroke();
      g.strokeStyle = '#fb923c'; g.lineWidth = 4; g.stroke();
      g.strokeStyle = '#fde047'; g.lineWidth = 1.6; g.stroke();
    }
    for (let i = 0; i < 30; i++) {
      g.fillStyle = '#443836'; g.strokeStyle = '#140f0e'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(25 + rand() * (CANVAS_W - 50), 25 + rand() * (CANVAS_H - 50), 3 + rand() * 5, 0, Math.PI * 2); g.fill(); g.stroke();
    }
  }

  Game.groundCanvas = off;
  Game.groundMapId = map.id;
  return off;
}

function drawThemedWall(ctx, w, theme) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.beginPath(); ctx.roundRect(w.x + 4, w.y + 4, w.w, w.h, 4); ctx.fill();

  if (theme === 'steel') {
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(w.x, w.y, w.w, w.h, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748b'; ctx.fillRect(w.x + 2, w.y + 2, Math.max(0, w.w - 4), Math.min(w.h - 4, 5));
    ctx.fillStyle = '#cbd5e1';
    if (w.w >= w.h) {
      for (let rx = w.x + 14; rx < w.x + w.w - 10; rx += 32) { ctx.beginPath(); ctx.arc(rx, w.y + w.h / 2, 2.5, 0, Math.PI * 2); ctx.fill(); }
    } else {
      for (let ry = w.y + 14; ry < w.y + w.h - 10; ry += 32) { ctx.beginPath(); ctx.arc(w.x + w.w / 2, ry, 2.5, 0, Math.PI * 2); ctx.fill(); }
    }
  } else if (theme === 'ice') {
    ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(w.x, w.y, w.w, w.h, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.roundRect(w.x + 3, w.y + 3, Math.max(0, w.w - 6), Math.min(w.h - 6, 5), 3); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)'; ctx.lineWidth = 2;
    if (w.w > w.h) {
      for (let ix = w.x + 20; ix < w.x + w.w - 15; ix += 36) { ctx.beginPath(); ctx.moveTo(ix, w.y + 4); ctx.lineTo(ix - 6, w.y + w.h - 4); ctx.stroke(); }
    } else {
      for (let iy = w.y + 20; iy < w.y + w.h - 15; iy += 36) { ctx.beginPath(); ctx.moveTo(w.x + 4, iy); ctx.lineTo(w.x + w.w - 4, iy - 6); ctx.stroke(); }
    }
  } else if (theme === 'volcano') {
    ctx.fillStyle = '#44403c'; ctx.strokeStyle = '#0c0a09'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(w.x, w.y, w.w, w.h, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2;
    ctx.beginPath();
    if (w.w >= w.h) { ctx.moveTo(w.x + 8, w.y + w.h / 2); ctx.lineTo(w.x + w.w - 8, w.y + w.h / 2); }
    else { ctx.moveTo(w.x + w.w / 2, w.y + 8); ctx.lineTo(w.x + w.w / 2, w.y + w.h - 8); }
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#1e1b18'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(w.x, w.y, w.w, w.h, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.roundRect(w.x + 2, w.y + 2, Math.max(0, w.w - 4), Math.min(w.h - 4, 4), 2); ctx.fill();
    ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 1.5;
    if (w.w > w.h) {
      for (let gx = w.x + 24; gx < w.x + w.w - 10; gx += 28) { ctx.beginPath(); ctx.moveTo(gx, w.y + 3); ctx.lineTo(gx, w.y + w.h - 3); ctx.stroke(); }
    } else {
      for (let gy = w.y + 24; gy < w.y + w.h - 10; gy += 28) { ctx.beginPath(); ctx.moveTo(w.x + 3, gy); ctx.lineTo(w.x + w.w - 3, gy); ctx.stroke(); }
    }
  }
}

// ==========================================
// 7. VẼ CÁC MẪU TANK BANGBANG HOẠT HÌNH CHI TIẾT
// ==========================================
function drawBangBangModel(ctx, modelId, w = 36, h = 28, barrelLen = 24) {
  const hw = w / 2, hh = h / 2;

  // Khung xích chuẩn (đổi tông theo nhân vật)
  const drawTracks = (trackColor = '#1e293b', rimColor = '#64748b') => {
    for (const oy of [-hh - 1, hh - 6.5]) {
      ctx.fillStyle = trackColor; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-hw - 1, oy, w + 2, 7.5, 3.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = rimColor;
      for (let wx = -hw + 5; wx <= hw - 5; wx += 8) {
        ctx.beginPath(); ctx.arc(wx, oy + 3.7, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  };

  if (modelId === 'gundam') {
    drawTracks('#334155', '#94a3b8');
    // Cánh phản lực sau lưng Gundam
    ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.fillRect(-hw - 3, -hh + 3, 7, h - 6); ctx.strokeRect(-hw - 3, -hh + 3, 7, h - 6);
    // Thân giáp trắng xanh
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 2, -hh + 4, w - 4, h - 8, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2563eb'; ctx.fillRect(-hw + 4, -hh + 5, 10, h - 10);
    ctx.fillStyle = '#ef4444'; ctx.fillRect(hw - 9, -6, 6, 12);
    // Súng Beam Rifle
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4, barrelLen, 8, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f472b6'; ctx.fillRect(barrelLen - 5, -3, 5, 6);
    // Đầu Gundam + Sừng chữ V vàng đặc trưng
    ctx.beginPath(); ctx.arc(-2, 0, 10, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.fillRect(-5, -3, 6, 6);
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-9, -11); ctx.moveTo(-2, 0); ctx.lineTo(-9, 11); ctx.stroke();

  } else if (modelId === 'ironman') {
    drawTracks('#7f1d1d', '#facc15');
    // Thân giáp Đỏ - Vàng Gold
    ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 2, -hh + 4, w - 4, h - 8, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-hw + 5, -hh + 5, w - 10, 4); ctx.fillRect(-hw + 5, hh - 9, w - 10, 4);
    // Nòng Repulsor vàng đỏ
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4.5, barrelLen - 1, 9, 3); ctx.fill(); ctx.stroke();
    // Tháp pháo + Lò phản ứng Arc Reactor phát sáng xanh
    ctx.beginPath(); ctx.arc(-2, 0, 11, 0, Math.PI * 2); ctx.fillStyle = '#dc2626'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-2, 0, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill();
    ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5; ctx.stroke();

  } else if (modelId === 'chopper') {
    drawTracks('#78350f', '#d97706');
    // Thân nâu ấm dễ thương
    ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 8); ctx.fill(); ctx.stroke();
    // Hai sừng tuần lộc hai bên
    ctx.strokeStyle = '#451a03'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-2, -10); ctx.lineTo(-5, -17); ctx.moveTo(-2, 10); ctx.lineTo(-5, 17); ctx.stroke();
    // Nòng bắn hoa anh đào hồng
    ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4, barrelLen - 2, 8, 4); ctx.fill(); ctx.stroke();
    // Mũ hồng tròn đặc trưng của Chopper có chữ X trắng!
    ctx.beginPath(); ctx.arc(-2, 0, 12, 0, Math.PI * 2); ctx.fillStyle = '#f472b6'; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(2, 4); ctx.moveTo(2, -4); ctx.lineTo(-6, 4); ctx.stroke();

  } else if (modelId === 'spiderman') {
    drawTracks('#1e3a8a', '#ef4444');
    // Thân xanh đỏ
    ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.fillRect(-hw + 4, -hh + 6, w - 8, h - 12);
    // Họa tiết mạng nhện trên thân
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-hw + 4, 0); ctx.lineTo(hw - 4, 0); ctx.moveTo(-4, -hh + 6); ctx.lineTo(-4, hh - 6); ctx.stroke();
    // Nòng phóng tơ trắng đỏ
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4, barrelLen - 2, 8, 3); ctx.fill(); ctx.stroke();
    // Đầu Người Nhện + 2 mắt trắng sắc lẹm!
    ctx.beginPath(); ctx.arc(-2, 0, 11, 0, Math.PI * 2); ctx.fillStyle = '#ef4444'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(2, -4.5, 4, 2.2, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(2, 4.5, 4, 2.2, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  } else if (modelId === 'pegasus') {
    // Đôi cánh thiên thần hai bên thân xe
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-8, -hh); ctx.lineTo(-14, -hh - 10); ctx.lineTo(4, -hh - 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, hh); ctx.lineTo(-14, hh + 10); ctx.lineTo(4, hh + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTracks('#475569', '#facc15');
    // Thân trắng bạc viền vàng
    ctx.fillStyle = '#f1f5f9'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(-hw + 6, -3, w - 12, 6);
    // Nòng vàng ánh kim
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4, barrelLen, 8, 3); ctx.fill(); ctx.stroke();
    // Mũ kỵ sĩ bạc vàng
    ctx.beginPath(); ctx.arc(-2, 0, 10.5, 0, Math.PI * 2); ctx.fillStyle = '#e2e8f0'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-2, 0, 5, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill();

  } else if (modelId === 'naruto') {
    drawTracks('#1e293b', '#f97316');
    // Thân cam đen Làng Lá
    ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b'; ctx.fillRect(-hw + 4, -hh + 5, 9, h - 10);
    // Nòng cam đen
    ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4, barrelLen - 1, 8, 3); ctx.fill(); ctx.stroke();
    // Tóc vàng + Băng trán thép Konoha
    ctx.beginPath(); ctx.arc(-2, 0, 11, 0, Math.PI * 2); ctx.fillStyle = '#facc15'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(-1, -8, 6, 16);
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5; ctx.strokeRect(-1, -8, 6, 16);

  } else if (modelId === 'goku') {
    drawTracks('#1e3a8a', '#f97316');
    // Giáp võ phục cam xanh
    ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e40af'; ctx.fillRect(-4, -hh + 5, 7, h - 10);
    // Nòng xanh năng lượng
    ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4.5, barrelLen, 9, 3); ctx.fill(); ctx.stroke();
    // Tóc vàng Super Saiyan dựng gai nhọn!
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const rOuter = i % 2 === 0 ? 15 : 12;
      const px = -2 + Math.cos(a) * rOuter, py = Math.sin(a) * rOuter;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      const aMid = ((i + 0.5) / 7) * Math.PI * 2;
      ctx.lineTo(-2 + Math.cos(aMid) * 8, Math.sin(aMid) * 8);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

  } else if (modelId === 'panda') {
    drawTracks('#1e293b', '#22c55e');
    // Thân trắng xanh tre
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#16a34a'; ctx.fillRect(-hw + 4, -3, w - 8, 6);
    // Nòng ống tre xanh!
    ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4.5, barrelLen - 1, 9, 3); ctx.fill(); ctx.stroke();
    // Hai tai đen gấu trúc + đầu trắng khoang mắt đen
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-6, -10, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-6, 10, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-2, 0, 10.5, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.ellipse(2, -4, 3, 2.2, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(2, 4, 3, 2.2, -0.3, 0, Math.PI * 2); ctx.fill();

  } else if (modelId === 'mammoth') {
    drawTracks('#334155', '#93c5fd');
    // Hai chiếc ngà voi trắng cong vút phía trước mũi!
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(hw - 3, -9); ctx.quadraticCurveTo(hw + 14, -14, hw + 16, -4); ctx.lineTo(hw - 3, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hw - 3, 9); ctx.quadraticCurveTo(hw + 14, 14, hw + 16, 4); ctx.lineTo(hw - 3, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Thân giáp nặng màu xám băng
    ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.roundRect(-hw + 2, -hh + 3, w - 4, h - 6, 6); ctx.fill(); ctx.stroke();
    // Nòng trọng pháo to
    ctx.fillStyle = '#93c5fd'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(0, -5.5, barrelLen + 1, 11, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-2, 0, 12, 0, Math.PI * 2); ctx.fillStyle = '#475569'; ctx.fill(); ctx.stroke();

  } else if (modelId === 'ghostrider') {
    // Ngọn lửa bập bùng quanh đuôi xe
    const fl = 4 + Math.sin(Date.now() / 80) * 3;
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(-hw - 3, 0, 8 + fl * 0.4, 0, Math.PI * 2); ctx.fill();
    drawTracks('#18181b', '#f97316');
    // Thân đen viền lửa cam
    ctx.fillStyle = '#18181b'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    // Nòng lửa rực
    ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4.5, barrelLen, 9, 3); ctx.fill(); ctx.stroke();
    // Đầu lâu trắng trên tháp pháo!
    ctx.beginPath(); ctx.arc(-2, 0, 10.5, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(2, -3.5, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(2, 3.5, 2.4, 0, Math.PI * 2); ctx.fill();

  } else if (modelId === 'quancong') {
    drawTracks('#14532d', '#facc15');
    // Thanh Long Yển Nguyệt Đao bên hông xe!
    ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.fillRect(-hw, hh + 1, w + 10, 3);
    ctx.beginPath(); ctx.moveTo(hw + 8, hh + 2); ctx.quadraticCurveTo(hw + 18, hh + 6, hw + 10, hh + 11); ctx.lineTo(hw + 4, hh + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Giáp xanh lục bảo viền vàng
    ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 5); ctx.fill(); ctx.stroke();
    // Nòng xanh vàng
    ctx.fillStyle = '#16a34a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4.5, barrelLen, 9, 3); ctx.fill(); ctx.stroke();
    // Mũ mão Quan Công xanh + râu đen dài
    ctx.beginPath(); ctx.arc(-2, 0, 10.5, 0, Math.PI * 2); ctx.fillStyle = '#166534'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a'; ctx.fillRect(4, -4, 6, 8);

  } else if (modelId === 'phoenix') {
    // Đôi cánh phượng hoàng lửa xòe hai bên!
    ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-6, -hh); ctx.lineTo(-16, -hh - 12); ctx.lineTo(6, -hh - 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, hh); ctx.lineTo(-16, hh + 12); ctx.lineTo(6, hh + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTracks('#7c2d12', '#facc15');
    // Thân đỏ cam rực lửa
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    // Nòng vàng lửa
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -4, barrelLen, 8, 3); ctx.fill(); ctx.stroke();
    // Mào phượng hoàng vàng trên tháp pháo
    ctx.beginPath(); ctx.arc(-2, 0, 10.5, 0, Math.PI * 2); ctx.fillStyle = '#dc2626'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-14, -6); ctx.lineTo(-10, 0); ctx.lineTo(-14, 6); ctx.closePath(); ctx.fill();

  } else if (modelId === 'optimus') {
    drawTracks('#1e293b', '#94a3b8');
    // Hai ống khói bạc đầu xe tải hai bên!
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.fillRect(-hw + 2, -hh - 2, 12, 4); ctx.strokeRect(-hw + 2, -hh - 2, 12, 4);
    ctx.fillRect(-hw + 2, hh - 2, 12, 4); ctx.strokeRect(-hw + 2, hh - 2, 12, 4);
    // Thân Đỏ - Xanh dương Optimus Prime
    ctx.fillStyle = '#2563eb'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 2, -hh + 4, w - 4, h - 8, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.fillRect(0, -hh + 5, hw - 3, h - 10);
    // Súng Ion Blaster
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(0, -5, barrelLen, 10, 2); ctx.fill(); ctx.stroke();
    // Đầu chiến binh xanh bạc
    ctx.beginPath(); ctx.arc(-2, 0, 11, 0, Math.PI * 2); ctx.fillStyle = '#1d4ed8'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0'; ctx.fillRect(-2, -6, 6, 12);

  } else if (modelId === 'trieuvan') {
    drawTracks('#334155', '#38bdf8');
    // Thân giáp bạc viền xanh dương
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-hw + 3, -hh + 4, w - 6, h - 8, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0ea5e9'; ctx.fillRect(-hw + 5, -3, w - 10, 6);
    // Mũi Thương Long Đởm bạc dài nhọn!
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, -3.5); ctx.lineTo(barrelLen - 4, -3.5); ctx.lineTo(barrelLen + 6, 0); ctx.lineTo(barrelLen - 4, 3.5); ctx.lineTo(0, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Mũ giáp bạc lông trắng
    ctx.beginPath(); ctx.arc(-2, 0, 10.5, 0, Math.PI * 2); ctx.fillStyle = '#0ea5e9'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-5, 0, 4, 0, Math.PI * 2); ctx.fill();
  }
}

// ==========================================
// 8. KIỂM TRA VỊ TRÍ AN TOÀN (CHỐNG KẸT TƯỜNG)
// ==========================================
function circleIntersectsRect(cx, cy, r, rect) {
  const nx = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const ny = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  return Math.hypot(cx - nx, cy - ny) < r;
}

function isPositionSafe(x, y, radius, walls, crates = [], otherTanks = [], minTankDist = 52, playerTank = null, minPlayerDist = 175) {
  if (x - radius < 18 || x + radius > CANVAS_W - 18 || y - radius < 18 || y + radius > CANVAS_H - 18) return false;
  for (const w of walls) if (circleIntersectsRect(x, y, radius + 6, w)) return false;
  for (const c of crates) {
    if (c.hp > 0 && circleIntersectsRect(x, y, radius + 6, { x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size })) return false;
  }
  if (playerTank && Math.hypot(x - playerTank.x, y - playerTank.y) < minPlayerDist) return false;
  for (const t of otherTanks) if (t && Math.hypot(x - t.x, y - t.y) < minTankDist) return false;
  return true;
}

function findSafeSpawn(preferredPoints, radius, walls, crates, existingTanks, playerTank) {
  for (const sp of preferredPoints) {
    if (isPositionSafe(sp.x, sp.y, radius, walls, crates, existingTanks, 56, playerTank, 190)) {
      return { x: sp.x, y: sp.y, angle: sp.angle };
    }
  }
  const candidates = [];
  for (let gx = 55; gx <= CANVAS_W - 55; gx += 45) {
    for (let gy = 55; gy <= CANVAS_H - 55; gy += 45) {
      if (isPositionSafe(gx, gy, radius, walls, crates, existingTanks, 52, playerTank, 175)) {
        const distP = playerTank ? Math.hypot(gx - playerTank.x, gy - playerTank.y) : 300;
        candidates.push({ x: gx, y: gy, distP });
      }
    }
  }
  if (candidates.length > 0) {
    candidates.sort((a, b) => b.distP - a.distP);
    const pick = candidates[Math.floor(Math.random() * Math.min(8, candidates.length))];
    const ang = playerTank ? Math.atan2(playerTank.y - pick.y, playerTank.x - pick.x) : Math.PI;
    return { x: pick.x, y: pick.y, angle: ang };
  }
  for (let gx = 55; gx <= CANVAS_W - 55; gx += 40) {
    for (let gy = 55; gy <= CANVAS_H - 55; gy += 40) {
      if (isPositionSafe(gx, gy, radius, walls, crates, existingTanks, 42, playerTank, 90)) return { x: gx, y: gy, angle: Math.PI };
    }
  }
  return { x: CANVAS_W - 85, y: CANVAS_H / 2, angle: Math.PI };
}

// ==========================================
// 9. LỚP XE TANK (THƯỜNG & BANGBANG)
// ==========================================
class Tank {
  constructor(x, y, angle, isEnemy = false, colorScheme = TANK_COLORS.player, archetypeKey = 'standard', bangbangId = null) {
    this.x = x; this.y = y; this.angle = angle;
    this.isEnemy = isEnemy;
    this.color = colorScheme;
    this.bangbangId = bangbangId; // Nếu có -> render theo mẫu BangBang!
    this.archetypeKey = archetypeKey;

    if (bangbangId && BANGBANG_TANKS[bangbangId]) {
      const bb = BANGBANG_TANKS[bangbangId];
      this.radius = bangbangId === 'mammoth' ? 18 : 16;
      this.width = this.radius * 2.15;
      this.height = this.radius * 1.65;
      this.barrelLen = 24;
      this.hp = bb.hp;
      this.maxHp = bb.hp;
      this.baseMaxSpeed = (isEnemy ? 2.15 : 2.7) * bb.speedMul;
      this.bulletSpeed = bb.speed;
      this.baseReloadCooldown = isEnemy ? 68 : 26;
    } else {
      const arch = BOT_ARCHETYPES[archetypeKey] || BOT_ARCHETYPES.standard;
      this.radius = isEnemy ? arch.radius : 16;
      this.width = this.radius * 2.1;
      this.height = this.radius * 1.6;
      this.barrelLen = isEnemy ? arch.barrelLen : 23;
      this.hp = isEnemy ? arch.hp : 1;
      this.maxHp = this.hp;
      this.baseMaxSpeed = isEnemy ? 2.15 * arch.speedMul : 2.75;
      this.bulletSpeed = isEnemy ? arch.bulletSpeed : 5.1;
      this.baseReloadCooldown = isEnemy ? Math.round(72 * arch.reloadMul) : 28;
    }

    this.vx = 0; this.vy = 0; this.speed = 0;
    this.turnSpeed = isEnemy && archetypeKey === 'scout' ? 0.068 : 0.058;
    this.reloadTimer = isEnemy ? 35 + Math.floor(Math.random() * 35) : 0;

    this.weapon = WEAPON_TYPES.CANNON;
    this.ammoLeft = Infinity;
    this.hasShield = false;
    this.turboTimer = 0;
    this.slowTimer = 0; // Bị làm chậm bởi tơ nhện Spider-Man
    this.dashCooldown = 0;
    this.dashMaxCooldown = 190;
    this.dashTimer = 0;
    this.mana = 30;
    this.maxMana = 100;

    this.alive = true;
    this.hasFlag = false;
    this.recoilOffset = 0;
    this.hitFlash = 0;

    this.aiTargetAngle = angle;
    this.aiTimer = 0;
    this.aiShootReady = false;
    this.aiReverseTimer = 0;
    this.lastCheckX = x;
    this.lastCheckY = y;
    this.stuckFrames = 0;
  }

  get maxSpeed() {
    let m = this.baseMaxSpeed;
    if (this.turboTimer > 0) m *= 1.45;
    if (this.dashTimer > 0) m *= 2.2;
    if (this.slowTimer > 0) m *= 0.55;
    return m;
  }

  get reloadCooldown() {
    return this.turboTimer > 0 ? Math.max(10, Math.round(this.baseReloadCooldown * 0.45)) : this.baseReloadCooldown;
  }

  triggerSecondaryAction() {
    if (!this.alive) return;
    if (this.bangbangId) {
      this.triggerBangBangSkill();
    } else {
      this.triggerDash();
    }
  }

  triggerDash() {
    if (this.dashCooldown > 0 || !this.alive) return;
    this.dashTimer = 14;
    this.dashCooldown = this.dashMaxCooldown;
    playSound('dash');
    triggerHaptic(30);
    createSparks(this.x, this.y, 10);
    if (!this.isEnemy) addFloatingText(this.x, this.y - 22, '⚡ LƯỚT!', '#facc15');
  }

  triggerBangBangSkill() {
    if (this.mana < this.maxMana || !this.alive || !this.bangbangId) {
      if (!this.isEnemy && this.bangbangId && this.mana < this.maxMana) {
        addFloatingText(this.x, this.y - 22, `💧 ${Math.floor(this.mana)}/100`, '#38bdf8');
      }
      return;
    }
    const bb = BANGBANG_TANKS[this.bangbangId];
    this.mana = 0;
    playSound('skill');
    triggerHaptic(65);
    Game.screenShake = Math.max(Game.screenShake, 6);
    addFloatingText(this.x, this.y - 26, `✨ ${bb.skillName.toUpperCase()}!`, '#facc15');

    const bx = this.x + Math.cos(this.angle) * (this.barrelLen + 4);
    const by = this.y + Math.sin(this.angle) * (this.barrelLen + 4);

    if (this.bangbangId === 'gundam') {
      for (let i = -2; i <= 2; i++) {
        Game.bullets.push(new Bullet(bx, by, this.angle + i * 0.16, this, 6.4, 'beam_wave'));
      }
    } else if (this.bangbangId === 'ironman') {
      Game.lasers.push(new LaserBeam(bx, by, this.angle, this, '#38bdf8'));
    } else if (this.bangbangId === 'chopper') {
      this.hasShield = true;
      for (let i = 0; i < 8; i++) {
        Game.bullets.push(new Bullet(this.x, this.y, this.angle + (i * Math.PI) / 4, this, 5.2, 'sakura'));
      }
    } else if (this.bangbangId === 'spiderman') {
      for (let i = -1; i <= 1; i++) {
        Game.bullets.push(new Bullet(bx, by, this.angle + i * 0.22, this, 6.2, 'web_big'));
      }
    } else if (this.bangbangId === 'pegasus') {
      for (let i = -1; i <= 1; i++) {
        Game.missiles.push(new HomingMissile(bx, by, this.angle + i * 0.25, this, '#facc15'));
      }
    } else if (this.bangbangId === 'naruto') {
      Game.bullets.push(new Bullet(bx, by, this.angle, this, 6.2, 'rasengan'));
    } else if (this.bangbangId === 'goku') {
      Game.lasers.push(new LaserBeam(bx, by, this.angle, this, '#facc15'));
    } else if (this.bangbangId === 'panda') {
      this.turboTimer = 240;
      for (let i = 0; i < 6; i++) {
        Game.bullets.push(new Bullet(this.x, this.y, this.angle + (i * Math.PI) / 3, this, 5.6, 'bamboo'));
      }
    } else if (this.bangbangId === 'mammoth') {
      this.dashTimer = 14;
      Game.bullets.push(new Bullet(bx, by, this.angle, this, 5.6, 'mammoth_mega'));
    } else if (this.bangbangId === 'ghostrider') {
      this.turboTimer = 220;
      for (let i = 0; i < 6; i++) {
        Game.bullets.push(new Bullet(this.x, this.y, this.angle + (i * Math.PI) / 3, this, 5.8, 'hellfire'));
      }
    } else if (this.bangbangId === 'quancong') {
      for (let i = -1; i <= 1; i++) {
        Game.bullets.push(new Bullet(bx, by, this.angle + i * 0.22, this, 6.2, 'glaive_wave'));
      }
    } else if (this.bangbangId === 'phoenix') {
      this.hasShield = true;
      for (let i = 0; i < 6; i++) {
        Game.bullets.push(new Bullet(this.x, this.y, this.angle + (i * Math.PI) / 3, this, 5.8, 'phoenix_fire'));
      }
    } else if (this.bangbangId === 'optimus') {
      Game.lasers.push(new LaserBeam(bx, by, this.angle, this, '#0ea5e9'));
    } else if (this.bangbangId === 'trieuvan') {
      this.dashTimer = 14;
      for (let i = -1; i <= 1; i++) {
        Game.bullets.push(new Bullet(bx, by, this.angle + i * 0.1, this, 6.8, 'spear'));
      }
    }
  }

  equipWeapon(weaponType) {
    if (weaponType === WEAPON_TYPES.SHIELD) {
      this.hasShield = true;
      if (!this.isEnemy) addFloatingText(this.x, this.y - 24, '🛡️ KHIÊN!', '#38bdf8');
    } else if (weaponType === WEAPON_TYPES.TURBO) {
      this.turboTimer = 420;
      if (!this.isEnemy) addFloatingText(this.x, this.y - 24, '⏩ SIÊU TỐC!', '#facc15');
    } else {
      this.weapon = weaponType;
      this.ammoLeft = weaponType.ammo;
      if (!this.isEnemy) addFloatingText(this.x, this.y - 24, `${weaponType.icon} ${weaponType.name}`, '#f472b6');
    }
    if (!this.isEnemy) updateWeaponHUD();
    playSound('powerup');
  }

  getBlockingRects(walls, crates) {
    const rects = [...walls];
    for (const c of crates) {
      if (c.hp > 0) rects.push({ x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size });
    }
    return rects;
  }

  checkCollisionAt(x, y, blockingRects) {
    for (const r of blockingRects) if (circleIntersectsRect(x, y, this.radius + 1.5, r)) return true;
    return false;
  }

  resolveWallOverlap(blockingRects) {
    for (const r of blockingRects) {
      const nx = Math.max(r.x, Math.min(this.x, r.x + r.w));
      const ny = Math.max(r.y, Math.min(this.y, r.y + r.h));
      const dx = this.x - nx, dy = this.y - ny;
      const dist = Math.hypot(dx, dy);
      const minD = this.radius + 2;
      if (dist < minD) {
        if (dist > 0.001) {
          this.x += (dx / dist) * (minD - dist);
          this.y += (dy / dist) * (minD - dist);
        } else {
          const dL = Math.abs(this.x - r.x), dR = Math.abs(r.x + r.w - this.x);
          const dT = Math.abs(this.y - r.y), dB = Math.abs(r.y + r.h - this.y);
          const m = Math.min(dL, dR, dT, dB);
          if (m === dL) this.x = r.x - minD;
          else if (m === dR) this.x = r.x + r.w + minD;
          else if (m === dT) this.y = r.y - minD;
          else this.y = r.y + r.h + minD;
        }
      }
    }
  }

  update(walls, crates) {
    if (!this.alive) return;
    if (this.reloadTimer > 0) this.reloadTimer--;
    if (this.turboTimer > 0) this.turboTimer--;
    if (this.slowTimer > 0) this.slowTimer--;
    if (this.dashTimer > 0) this.dashTimer--;
    if (this.dashCooldown > 0) this.dashCooldown--;
    if (this.bangbangId && this.mana < this.maxMana) {
      this.mana = Math.min(this.maxMana, this.mana + 0.16);
    }
    if (this.recoilOffset > 0) this.recoilOffset = Math.max(0, this.recoilOffset - 0.55);
    if (this.hitFlash > 0) this.hitFlash--;

    const blockingRects = this.getBlockingRects(walls, crates);
    if (this.isEnemy) this.updateAI(walls, blockingRects);

    const targetVx = Math.cos(this.angle) * this.speed;
    const targetVy = Math.sin(this.angle) * this.speed;
    const accel = Game.selectedMap.slippery ? 0.14 : 0.65;
    this.vx += (targetVx - this.vx) * accel;
    this.vy += (targetVy - this.vy) * accel;

    if (Math.hypot(this.vx, this.vy) > 0.08) {
      const nextX = this.x + this.vx;
      if (!this.checkCollisionAt(nextX, this.y, blockingRects)) this.x = nextX;
      else this.vx = 0;

      const nextY = this.y + this.vy;
      if (!this.checkCollisionAt(this.x, nextY, blockingRects)) this.y = nextY;
      else this.vy = 0;
    }

    this.resolveWallOverlap(blockingRects);

    if (Math.hypot(this.vx, this.vy) > 0.6 && Math.random() < 0.35) {
      const ox = Math.cos(this.angle + Math.PI / 2) * (this.height * 0.36);
      const oy = Math.sin(this.angle + Math.PI / 2) * (this.height * 0.36);
      const markColor = Game.selectedMap.theme === 'ice' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(15, 23, 42, 0.22)';
      Game.treadMarks.push({ x: this.x + ox, y: this.y + oy, angle: this.angle, color: markColor, life: 200 });
      Game.treadMarks.push({ x: this.x - ox, y: this.y - oy, angle: this.angle, color: markColor, life: 200 });
      if (Game.treadMarks.length > 220) Game.treadMarks.splice(0, 2);
    }

    // Khói ống xả nhẹ khi xe chạy
    if (Math.hypot(this.vx, this.vy) > 1.0 && Math.random() < 0.25) {
      const ex = this.x - Math.cos(this.angle) * (this.width * 0.55);
      const ey = this.y - Math.sin(this.angle) * (this.width * 0.55);
      Game.particles.push({
        x: ex, y: ey,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
        size: 3 + Math.random() * 2.5,
        color: 'rgba(203, 213, 225, 0.45)',
        life: 16
      });
    }
  }

  castRayDistance(angle, maxDist, blockingRects) {
    const step = 12;
    for (let d = step; d <= maxDist; d += step) {
      const rx = this.x + Math.cos(angle) * d, ry = this.y + Math.sin(angle) * d;
      for (const r of blockingRects) {
        if (rx >= r.x - 4 && rx <= r.x + r.w + 4 && ry >= r.y - 4 && ry <= r.y + r.h + 4) return d;
      }
    }
    return maxDist;
  }

  findClearestAngle(blockingRects, preferredAngle) {
    let bestAngle = preferredAngle, bestScore = -1;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const dist = this.castRayDistance(a, 130, blockingRects);
      let diff = Math.abs(a - preferredAngle);
      while (diff > Math.PI) diff = Math.PI * 2 - diff;
      const score = dist - diff * 18;
      if (score > bestScore) { bestScore = score; bestAngle = a; }
    }
    return bestAngle;
  }

  updateAI(walls, blockingRects) {
    const target = Game.player;
    if (!target || !target.alive) { this.speed = 0; return; }

    this.stuckFrames++;
    if (this.stuckFrames >= 24) {
      const moved = Math.hypot(this.x - this.lastCheckX, this.y - this.lastCheckY);
      this.lastCheckX = this.x; this.lastCheckY = this.y; this.stuckFrames = 0;
      if (moved < 6 && this.aiReverseTimer <= 0) {
        this.aiReverseTimer = 18;
        const aimToPlayer = Math.atan2(target.y - this.y, target.x - this.x);
        this.aiTargetAngle = this.findClearestAngle(blockingRects, aimToPlayer + (Math.random() > 0.5 ? 1.4 : -1.4));
      }
    }
    if (this.aiReverseTimer > 0) {
      this.aiReverseTimer--; this.speed = -this.maxSpeed * 0.7; this.angle += this.turnSpeed * 1.1; return;
    }

    this.aiTimer--;
    let goalX = target.x, goalY = target.y;
    if (Game.powerups.length > 0 && Math.hypot(Game.powerups[0].x - this.x, Game.powerups[0].y - this.y) < 220) {
      goalX = Game.powerups[0].x; goalY = Game.powerups[0].y;
    }

    const dx = goalX - this.x, dy = goalY - this.y;
    const distToPlayer = Math.hypot(target.x - this.x, target.y - this.y);
    const angleToPlayer = Math.atan2(target.y - this.y, target.x - this.x);
    const hasClear = this.hasLineOfSight(this.x, this.y, target.x, target.y, walls);

    const frontClear = this.castRayDistance(this.angle, 56, blockingRects);
    const leftClear = this.castRayDistance(this.angle - 0.55, 68, blockingRects);
    const rightClear = this.castRayDistance(this.angle + 0.55, 68, blockingRects);

    if (this.aiTimer <= 0) {
      this.aiTimer = Game.botDifficulty === 'hard' ? 14 : 24;
      if (hasClear && distToPlayer < 480) {
        this.aiTargetAngle = angleToPlayer;
        this.aiShootReady = true;
      } else {
        this.aiShootReady = false;
        const desired = Math.atan2(dy, dx);
        if (frontClear < 50) this.aiTargetAngle = leftClear > rightClear ? this.angle - 1.15 : this.angle + 1.15;
        else this.aiTargetAngle = this.findClearestAngle(blockingRects, desired);
      }
    }
    if (frontClear < 36 && !this.aiShootReady) {
      this.aiTargetAngle = leftClear > rightClear ? this.angle - 1.2 : this.angle + 1.2;
    }

    let angleDiff = this.aiTargetAngle - this.angle;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    if (Math.abs(angleDiff) > 0.08) this.angle += Math.sign(angleDiff) * this.turnSpeed;

    if (this.aiShootReady && distToPlayer < 210) this.speed = this.maxSpeed * 0.35;
    else if (frontClear < 32) this.speed = this.maxSpeed * 0.25;
    else this.speed = this.maxSpeed * (Math.abs(angleDiff) < 0.7 ? 0.9 : 0.45);

    const fireTol = Game.botDifficulty === 'hard' ? 0.18 : 0.28;
    if (this.aiShootReady && Math.abs(angleDiff) < fireTol) {
      if (this.bangbangId && this.mana >= this.maxMana && Math.random() < 0.25) {
        this.triggerBangBangSkill();
      } else if (this.reloadTimer <= 0) {
        this.shoot();
      }
    }
  }

  hasLineOfSight(x1, y1, x2, y2, walls) {
    const steps = 16;
    for (let i = 1; i < steps; i++) {
      const cx = x1 + (x2 - x1) * (i / steps), cy = y1 + (y2 - y1) * (i / steps);
      for (const w of walls) if (cx >= w.x && cx <= w.x + w.w && cy >= w.y && cy <= w.y + w.h) return false;
    }
    return true;
  }

  shoot() {
    if (this.reloadTimer > 0 || !this.alive) return;
    this.reloadTimer = this.reloadCooldown;
    this.recoilOffset = 5;
    const bx = this.x + Math.cos(this.angle) * (this.barrelLen + 2);
    const by = this.y + Math.sin(this.angle) * (this.barrelLen + 2);

    const bbStyle = this.bangbangId ? BANGBANG_TANKS[this.bangbangId]?.shotStyle : 'normal';

    if (this.weapon === WEAPON_TYPES.MISSILE) {
      Game.missiles.push(new HomingMissile(bx, by, this.angle, this));
      playSound('missile'); triggerHaptic(55); Game.screenShake = 5; this.consumeAmmo();
    } else if (this.weapon === WEAPON_TYPES.LASER) {
      Game.lasers.push(new LaserBeam(bx, by, this.angle, this));
      playSound('laser'); triggerHaptic(75); Game.screenShake = 8; this.consumeAmmo();
    } else if (this.weapon === WEAPON_TYPES.SHOTGUN) {
      for (let i = -2; i <= 2; i++) {
        Game.bullets.push(new Bullet(bx, by, this.angle + i * 0.14, this, this.bulletSpeed, bbStyle));
      }
      playSound('fire'); triggerHaptic(45); Game.screenShake = 6; this.consumeAmmo();
    } else if (this.weapon === WEAPON_TYPES.MINE) {
      const mx = this.x - Math.cos(this.angle) * (this.radius + 8);
      const my = this.y - Math.sin(this.angle) * (this.radius + 8);
      Game.mines.push(new ProximityMine(mx, my, this));
      playSound('powerup'); triggerHaptic(35); this.consumeAmmo(); return;
    } else {
      Game.bullets.push(new Bullet(bx, by, this.angle, this, this.bulletSpeed, bbStyle));
      playSound(bbStyle === 'beam' || bbStyle === 'plasma' ? 'beam' : 'fire');
      triggerHaptic(28);
      if (this.weapon === WEAPON_TYPES.TURBO) this.consumeAmmo();
    }
    createMuzzleFlash(bx, by, this.angle, this.bangbangId ? BANGBANG_TANKS[this.bangbangId].shotColor : '#fb923c');
  }

  consumeAmmo() {
    this.ammoLeft--;
    if (this.ammoLeft <= 0) { this.weapon = WEAPON_TYPES.CANNON; this.ammoLeft = Infinity; }
    if (!this.isEnemy) updateWeaponHUD();
  }

  draw(ctx) {
    if (!this.alive) return;
    ctx.save();
    ctx.translate(this.x, this.y);

    // Đổ bóng hoạt hình
    ctx.save();
    ctx.rotate(this.angle);
    if (this.recoilOffset > 0) ctx.translate(-this.recoilOffset, 0);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath(); ctx.roundRect(-this.width / 2 + 2, -this.height / 2 + 5, this.width, this.height, 8); ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.rotate(this.angle);
    if (this.recoilOffset > 0) ctx.translate(-this.recoilOffset, 0);

    if (this.hasShield) {
      ctx.beginPath(); ctx.arc(0, 0, this.radius + 10, 0, Math.PI * 2);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5; ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.fill(); ctx.stroke();
    }
    if (this.slowTimer > 0) {
      ctx.beginPath(); ctx.arc(0, 0, this.radius + 6, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    }
    if (this.turboTimer > 0) {
      ctx.beginPath(); ctx.arc(0, 0, this.radius + 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
    }

    if (this.bangbangId) {
      drawBangBangModel(ctx, this.bangbangId, this.width, this.height, this.barrelLen);
    } else {
      const trackH = 7.5;
      for (const oy of [-this.height / 2 - 1, this.height / 2 - trackH + 1]) {
        ctx.fillStyle = this.color.track; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.roundRect(-this.width / 2 - 1, oy, this.width + 2, trackH, 3.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = this.color.trackWheel;
        for (let wx = -this.width / 2 + 5; wx <= this.width / 2 - 5; wx += 8) {
          ctx.beginPath(); ctx.arc(wx, oy + trackH / 2, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.fillStyle = this.color.body; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.roundRect(-this.width / 2 + 3, -this.height / 2 + 4, this.width - 6, this.height - 8, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = this.color.bodyDark;
      ctx.beginPath(); ctx.roundRect(-this.width / 2 + 3, 1.5, this.width - 6, this.height / 2 - 5.5, [0, 0, 6, 6]); ctx.fill();
      ctx.fillStyle = this.color.highlight;
      ctx.beginPath(); ctx.roundRect(-this.width / 2 + 6, -this.height / 2 + 6, this.width - 12, 3.5, 2); ctx.fill();

      const barrelW = this.archetypeKey === 'sniper' ? 7 : 9;
      ctx.fillStyle = this.color.turret; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(0, -barrelW / 2, this.barrelLen, barrelW, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = this.color.turretDark;
      ctx.beginPath(); ctx.roundRect(this.barrelLen - 4, -barrelW / 2 - 1.5, 5, barrelW + 3, 2); ctx.fill(); ctx.stroke();

      const domeR = this.archetypeKey === 'heavy' ? 12.5 : 10.5;
      ctx.beginPath(); ctx.arc(-2, 0, domeR, 0, Math.PI * 2); ctx.fillStyle = this.color.turret; ctx.lineWidth = 3.2; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-2, 0, domeR * 0.52, 0, Math.PI * 2); ctx.fillStyle = this.color.turretDark; ctx.lineWidth = 1.8; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-4.5, -2.5, 2.2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
    }
    ctx.restore();

    // Thanh máu cho cả Người (BangBang 2HP+) & Bot (2HP+)
    if (this.maxHp > 1) {
      const barW = 30;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-barW / 2 - 1, -this.radius - 13, barW + 2, 6);
      for (let h = 0; h < this.maxHp; h++) {
        ctx.fillStyle = h < this.hp ? (this.isEnemy ? '#facc15' : '#38bdf8') : '#475569';
        ctx.fillRect(-barW / 2 + h * (barW / this.maxHp), -this.radius - 12, barW / this.maxHp - 1, 4);
      }
    }

    // Thanh Mana cho người chơi trong chế độ BangBang
    if (!this.isEnemy && this.bangbangId) {
      const mBarW = 30;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-mBarW / 2 - 1, -this.radius - 6.5, mBarW + 2, 4.5);
      ctx.fillStyle = this.mana >= this.maxMana ? '#facc15' : '#38bdf8';
      ctx.fillRect(-mBarW / 2, -this.radius - 5.5, mBarW * (this.mana / this.maxMana), 2.5);
    }

    if (this.hasFlag) {
      ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🚩', 0, -this.radius - 16);
    }
    ctx.restore();
  }
}

// ==========================================
// 10. THÙNG GỖ & THÙNG THUỐC NỔ TNT
// ==========================================
class DestructibleCrate {
  constructor(x, y, isExplosive = false) {
    this.x = x; this.y = y; this.size = 28; this.isExplosive = isExplosive; this.hp = isExplosive ? 1 : 2;
  }
  takeDamage() {
    this.hp--; createSparks(this.x, this.y, 8);
    if (this.hp <= 0) {
      if (this.isExplosive) {
        createExplosion(this.x, this.y, 42); playSound('explode'); triggerHaptic(110); Game.screenShake = 14;
        addFloatingText(this.x, this.y - 12, '💥 BÙM!', '#f97316');
        for (const t of [Game.player, ...Game.enemies]) {
          if (t && t.alive && Math.hypot(t.x - this.x, t.y - this.y) < 88) damageTank(t);
        }
      } else {
        createSparks(this.x, this.y, 14); playSound('impact');
        if (Math.random() < 0.65) {
          const types = [WEAPON_TYPES.MISSILE, WEAPON_TYPES.LASER, WEAPON_TYPES.SHOTGUN, WEAPON_TYPES.SHIELD, WEAPON_TYPES.TURBO, WEAPON_TYPES.MINE];
          Game.powerups.push(new PowerupBox(this.x, this.y, types[Math.floor(Math.random() * types.length)]));
        }
      }
      return true;
    }
    return false;
  }
  draw(ctx) {
    if (this.hp <= 0) return;
    ctx.save(); ctx.translate(this.x, this.y);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-this.size / 2 + 3, -this.size / 2 + 4, this.size, this.size);
    if (this.isExplosive) {
      ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef08a'; ctx.fillRect(-this.size / 2 + 2, -6, this.size - 4, 12);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TNT', 0, 0.5);
    } else {
      ctx.fillStyle = this.hp === 2 ? '#d97706' : '#b45309'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, 4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-this.size / 2 + 4, -this.size / 2 + 4); ctx.lineTo(this.size / 2 - 4, this.size / 2 - 4);
      ctx.moveTo(this.size / 2 - 4, -this.size / 2 + 4); ctx.lineTo(-this.size / 2 + 4, this.size / 2 - 4); ctx.stroke();
    }
    ctx.restore();
  }
}

// ==========================================
// 11. ĐẠN & HIỆU ỨNG BẮN BANGBANG (NỔ NGAY KHI TRÚNG)
// ==========================================
class Bullet {
  constructor(x, y, angle, owner, speed = 5.0, style = 'normal') {
    this.x = x; this.y = y; this.angle = angle;
    this.vx = Math.cos(angle) * speed; this.vy = Math.sin(angle) * speed;
    this.style = style;
    this.radius = (style === 'rasengan' || style === 'mammoth_mega') ? 9.5 : (style === 'heavy_ice' ? 6.5 : 4.8);
    this.owner = owner;
    this.life = 340;
    this.spin = 0;
  }

  onImpactEffects(hitTank = null) {
    if (this.style === 'sakura') {
      createExplosion(this.x, this.y, 14, ['#f472b6', '#fbcfe8', '#ffffff']);
    } else if (this.style === 'web' || this.style === 'web_big') {
      createExplosion(this.x, this.y, 12, ['#ffffff', '#e2e8f0', '#94a3b8']);
      if (hitTank) hitTank.slowTimer = 95;
    } else if (this.style === 'bamboo') {
      createExplosion(this.x, this.y, 12, ['#22c55e', '#86efac', '#ffffff']);
    } else if (this.style === 'rasengan') {
      createExplosion(this.x, this.y, 26, ['#38bdf8', '#bae6fd', '#ffffff']);
      Game.screenShake = Math.max(Game.screenShake, 7);
    } else if (this.style === 'mammoth_mega') {
      createExplosion(this.x, this.y, 28, ['#93c5fd', '#e0f2fe', '#38bdf8']);
      Game.screenShake = Math.max(Game.screenShake, 9);
    } else if (this.style === 'hellfire' || this.style === 'phoenix_fire') {
      createExplosion(this.x, this.y, 14, ['#f97316', '#facc15', '#ef4444']);
    } else if (this.style === 'glaive' || this.style === 'glaive_wave') {
      createExplosion(this.x, this.y, 14, ['#22c55e', '#86efac', '#facc15']);
    } else if (this.style === 'ion_blaster' || this.style === 'spear') {
      createExplosion(this.x, this.y, 13, ['#38bdf8', '#e0f2fe', '#ffffff']);
    } else if (this.style === 'beam' || this.style === 'beam_wave') {
      createExplosion(this.x, this.y, 12, ['#f472b6', '#ffffff']);
    } else {
      createExplosion(this.x, this.y, 12);
    }
  }

  update(walls, crates) {
    this.life--;
    this.spin += 0.35;
    if (this.life <= 0) return false;

    const steps = 2;
    for (let s = 0; s < steps; s++) {
      this.x += this.vx / steps;
      this.y += this.vy / steps;

      for (const c of crates) {
        if (c.hp > 0 && circleIntersectsRect(this.x, this.y, this.radius, { x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size })) {
          this.onImpactEffects();
          c.takeDamage();
          return false;
        }
      }

      for (const w of walls) {
        if (circleIntersectsRect(this.x, this.y, this.radius, w)) {
          this.onImpactEffects();
          playSound('impact');
          Game.screenShake = Math.max(Game.screenShake, 2.5);
          return false;
        }
      }

      for (const t of [Game.player, ...Game.enemies]) {
        if (!t || !t.alive || t === this.owner) continue;
        if (Math.hypot(this.x - t.x, this.y - t.y) < t.radius + this.radius) {
          if (this.owner && this.owner.bangbangId) {
            this.owner.mana = Math.min(this.owner.maxMana, this.owner.mana + (t.hp <= 1 ? 35 : 20));
          }
          this.onImpactEffects(t);
          damageTank(t);
          return false;
        }
      }
    }
    return true;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    if (this.style === 'beam' || this.style === 'beam_wave') {
      ctx.rotate(this.angle);
      ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      if (this.style === 'beam_wave') {
        ctx.beginPath(); ctx.arc(0, 0, 10, -1.1, 1.1); ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 5; ctx.stroke();
      } else {
        ctx.beginPath(); ctx.roundRect(-8, -3, 16, 6, 3); ctx.fill(); ctx.stroke();
      }
    } else if (this.style === 'plasma' || this.style === 'ki') {
      ctx.fillStyle = this.style === 'plasma' ? '#38bdf8' : '#fde047';
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (this.style === 'sakura') {
      ctx.rotate(this.spin);
      ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#9d174d'; ctx.lineWidth = 1.5;
      for (let i = 0; i < 5; i++) {
        ctx.rotate((Math.PI * 2) / 5);
        ctx.beginPath(); ctx.ellipse(4, 0, 3.5, 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (this.style === 'web' || this.style === 'web_big') {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, this.style === 'web_big' ? 7 : 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (this.style === 'star') {
      ctx.rotate(this.spin);
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = (i * 2 * Math.PI) / 5, a2 = a1 + Math.PI / 5;
        ctx.lineTo(Math.cos(a1) * 7, Math.sin(a1) * 7);
        ctx.lineTo(Math.cos(a2) * 3.2, Math.sin(a2) * 3.2);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (this.style === 'shuriken') {
      ctx.rotate(this.spin);
      ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.moveTo(0, -2); ctx.lineTo(8, 0); ctx.lineTo(0, 2);
      }
      ctx.fill(); ctx.stroke();
    } else if (this.style === 'rasengan') {
      ctx.rotate(this.spin);
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 1.3); ctx.stroke();
    } else if (this.style === 'bamboo') {
      ctx.rotate(this.angle);
      ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-7, -3, 14, 6, 2); ctx.fill(); ctx.stroke();
    } else if (this.style === 'heavy_ice' || this.style === 'mammoth_mega') {
      ctx.fillStyle = '#93c5fd'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, this.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (this.style === 'hellfire' || this.style === 'phoenix_fire') {
      ctx.fillStyle = this.style === 'phoenix_fire' ? '#ef4444' : '#f97316';
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (this.style === 'glaive' || this.style === 'glaive_wave') {
      ctx.rotate(this.angle);
      ctx.beginPath(); ctx.arc(0, 0, this.style === 'glaive_wave' ? 11 : 7, -1.1, 1.1);
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = this.style === 'glaive_wave' ? 5 : 3.5; ctx.stroke();
    } else if (this.style === 'ion_blaster') {
      ctx.rotate(this.angle);
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-7, -3.5, 14, 7, 3); ctx.fill(); ctx.stroke();
    } else if (this.style === 'spear') {
      ctx.rotate(this.angle);
      ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-8, -3); ctx.lineTo(10, 0); ctx.lineTo(-8, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }
}

class HomingMissile {
  constructor(x, y, angle, owner, color = '#f43f5e') {
    this.x = x; this.y = y; this.angle = angle; this.speed = 4.0; this.owner = owner; this.color = color; this.life = 240;
  }
  update(walls, crates) {
    this.life--;
    if (this.life <= 0) { createExplosion(this.x, this.y); return false; }
    const targets = (this.owner.isEnemy ? [Game.player] : Game.enemies).filter(t => t && t.alive);
    if (targets.length > 0) {
      let nearest = targets[0], minD = Math.hypot(nearest.x - this.x, nearest.y - this.y);
      for (const t of targets) { const d = Math.hypot(t.x - this.x, t.y - this.y); if (d < minD) { minD = d; nearest = t; } }
      const targetAngle = Math.atan2(nearest.y - this.y, nearest.x - this.x);
      let diff = targetAngle - this.angle;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      this.angle += Math.sign(diff) * 0.06;
    }
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    if (Math.random() < 0.7) {
      Game.particles.push({ x: this.x - Math.cos(this.angle) * 10, y: this.y - Math.sin(this.angle) * 10, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, size: 3.5, color: this.color, life: 15 });
    }
    for (const c of crates) {
      if (c.hp > 0 && circleIntersectsRect(this.x, this.y, 6, { x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size })) {
        c.takeDamage(); createExplosion(this.x, this.y); return false;
      }
    }
    for (const w of walls) {
      if (circleIntersectsRect(this.x, this.y, 5, w)) { createExplosion(this.x, this.y); playSound('explode'); Game.screenShake = 6; return false; }
    }
    return checkHitTank(this.x, this.y, 6, this.owner);
  }
  draw(ctx) {
    ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
    ctx.fillStyle = this.color; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-8, -4, 16, 8, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(14, 0); ctx.lineTo(8, 4); ctx.fill();
    ctx.restore();
  }
}

class LaserBeam {
  constructor(x, y, angle, owner, color = '#38bdf8') {
    this.startX = x; this.startY = y;
    this.endX = x + Math.cos(angle) * 1200; this.endY = y + Math.sin(angle) * 1200;
    this.owner = owner; this.color = color; this.life = 18;
    for (const c of Game.crates) {
      if (c.hp > 0 && distToSegment({ x: c.x, y: c.y }, { x: this.startX, y: this.startY }, { x: this.endX, y: this.endY }) < c.size * 0.6) c.takeDamage();
    }
    for (const tank of [Game.player, ...Game.enemies]) {
      if (!tank || !tank.alive || tank === this.owner) continue;
      if (distToSegment({ x: tank.x, y: tank.y }, { x: this.startX, y: this.startY }, { x: this.endX, y: this.endY }) < tank.radius + 9) damageTank(tank);
    }
  }
  update() { this.life--; return this.life > 0; }
  draw(ctx) {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(this.startX, this.startY); ctx.lineTo(this.endX, this.endY);
    ctx.strokeStyle = this.color; ctx.globalAlpha = this.life / 18; ctx.lineWidth = 12; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  }
}

class ProximityMine {
  constructor(x, y, owner) { this.x = x; this.y = y; this.owner = owner; this.armTimer = 45; }
  update() {
    if (this.armTimer > 0) { this.armTimer--; return true; }
    for (const t of [Game.player, ...Game.enemies]) {
      if (!t || !t.alive) continue;
      if (t === this.owner && this.armTimer > -30) continue;
      if (Math.hypot(t.x - this.x, t.y - this.y) < t.radius + 12) {
        createExplosion(this.x, this.y, 34); playSound('explode'); Game.screenShake = 10; damageTank(t); return false;
      }
    }
    if (this.armTimer > -40) this.armTimer--;
    return true;
  }
  draw(ctx) {
    ctx.save(); ctx.translate(this.x, this.y);
    ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const blink = Math.floor(Date.now() / 180) % 2 === 0;
    ctx.fillStyle = this.armTimer > 0 ? '#facc15' : (blink ? '#ef4444' : '#7f1d1d');
    ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function distToSegment(p, v, w) {
  const l2 = (w.x - v.x) ** 2 + (w.y - v.y) ** 2;
  if (l2 === 0) return Math.hypot(p.x - v.x, p.y - v.y);
  let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
}

function checkHitTank(x, y, radius, ignoreOwner) {
  for (const t of [Game.player, ...Game.enemies]) {
    if (!t || !t.alive || t === ignoreOwner) continue;
    if (Math.hypot(x - t.x, y - t.y) < t.radius + radius) { damageTank(t); return false; }
  }
  return true;
}

function damageTank(tank) {
  if (!tank.alive) return;
  if (tank.hasShield) {
    tank.hasShield = false; createSparks(tank.x, tank.y, 16); playSound('bounce');
    addFloatingText(tank.x, tank.y - 20, '🛡️ VỠ KHIÊN!', '#38bdf8'); return;
  }
  tank.hp--;
  if (tank.hp > 0) {
    createSparks(tank.x, tank.y, 14); playSound('armor'); Game.screenShake = 5;
    addFloatingText(tank.x, tank.y - 20, '💥 GIÁP NỨT!', '#facc15'); return;
  }
  destroyTank(tank);
}

function destroyTank(tank) {
  tank.alive = false; createExplosion(tank.x, tank.y); playSound('explode'); triggerHaptic(110); Game.screenShake = 12;
  if (tank.hasFlag && Game.flag) {
    Game.flag.carrier = null; Game.flag.x = Game.selectedMap.flagSpawn.x; Game.flag.y = Game.selectedMap.flagSpawn.y; updateFlagHUD();
  }
  if (tank === Game.player) {
    addFloatingText(tank.x, tank.y - 16, '💥 TOANG RỒI!', '#f43f5e');
    endGame(false, 'Xe tăng của bạn đã bị hạ gục!');
  } else {
    const pts = tank.maxHp > 1 ? 200 : 100;
    Game.score += pts; document.getElementById('scorePlayer').textContent = Game.score;
    addFloatingText(tank.x, tank.y - 18, `+${pts} 💥`, '#22c55e');
    checkGameStatus();
  }
}

// ==========================================
// 12. THÙNG VŨ KHÍ, CỜ & HIỆU ỨNG
// ==========================================
class PowerupBox {
  constructor(x, y, type) { this.x = x; this.y = y; this.type = type; this.size = 24; }
  update() {
    for (const t of [Game.player, ...Game.enemies]) {
      if (!t || !t.alive) continue;
      if (Math.hypot(this.x - t.x, this.y - t.y) < t.radius + this.size / 2) { t.equipWeapon(this.type); return false; }
    }
    return true;
  }
  draw(ctx) {
    ctx.save(); ctx.translate(this.x, this.y);
    const pulse = 1 + Math.sin(Date.now() / 160) * 0.1; ctx.scale(pulse, pulse);
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, 6); ctx.fill(); ctx.stroke();
    ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(this.type.icon, 0, 1);
    ctx.restore();
  }
}

function spawnRandomPowerup(walls, crates) {
  if (Game.powerups.length >= 3) return;
  const types = [WEAPON_TYPES.MISSILE, WEAPON_TYPES.LASER, WEAPON_TYPES.SHOTGUN, WEAPON_TYPES.SHIELD, WEAPON_TYPES.TURBO, WEAPON_TYPES.MINE];
  const type = types[Math.floor(Math.random() * types.length)];
  for (let attempt = 0; attempt < 25; attempt++) {
    const rx = 50 + Math.random() * (CANVAS_W - 100), ry = 50 + Math.random() * (CANVAS_H - 100);
    if (isPositionSafe(rx, ry, 18, walls, crates, [], 0, null, 0)) { Game.powerups.push(new PowerupBox(rx, ry, type)); break; }
  }
}

class Flag {
  constructor(x, y) { this.x = x; this.y = y; this.radius = 16; this.carrier = null; }
  update() {
    if (this.carrier) {
      this.x = this.carrier.x; this.y = this.carrier.y;
      if (this.carrier === Game.player && Math.hypot(this.x - Game.selectedMap.playerBase.x, this.y - Game.selectedMap.playerBase.y) < Game.selectedMap.playerBase.r) {
        endGame(true, 'XUẤT SẮC! BẠN ĐÃ CƯỚP CỜ THÀNH CÔNG!');
      }
    } else {
      for (const t of [Game.player, ...Game.enemies]) {
        if (!t || !t.alive) continue;
        if (Math.hypot(this.x - t.x, this.y - t.y) < this.radius + t.radius) {
          this.carrier = t; t.hasFlag = true; playSound('powerup');
          addFloatingText(t.x, t.y - 22, '🚩 CƯỚP CỜ!', '#facc15'); updateFlagHUD(); break;
        }
      }
    }
  }
  draw(ctx) {
    if (this.carrier) return;
    ctx.save(); const bob = Math.sin(Date.now() / 220) * 3;
    ctx.beginPath(); ctx.arc(this.x, this.y, 20, 0, Math.PI * 2); ctx.fillStyle = 'rgba(250, 204, 21, 0.28)'; ctx.fill();
    ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🚩', this.x, this.y + bob);
    ctx.restore();
  }
}

function addFloatingText(x, y, text, color = '#fff') { Game.floatingTexts.push({ x, y, text, color, life: 45 }); }

function createExplosion(x, y, count = 28, palette = ['#f43f5e', '#f97316', '#facc15', '#334155']) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2, speed = 1.5 + Math.random() * 5;
    Game.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: 3.5 + Math.random() * 5.5, color: palette[Math.floor(Math.random() * palette.length)], life: 24 + Math.random() * 18 });
  }
  Game.shockwaves.push({ x, y, r: 6, maxR: count > 20 ? 52 : 24, life: 16, maxLife: 16, color: palette[0] || '#facc15' });
  if (count > 20) {
    Game.scorchMarks.push({ x, y, r: 16 + Math.random() * 8, life: 420 });
    if (Game.scorchMarks.length > 30) Game.scorchMarks.shift();
  }
}

function createSparks(x, y, count = 4) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2, speed = 1 + Math.random() * 3;
    Game.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: 2.5, color: '#fde047', life: 13 });
  }
}

function createMuzzleFlash(x, y, angle, color = '#fb923c') {
  for (let i = 0; i < 6; i++) {
    const sp = (Math.random() - 0.5) * 0.5;
    Game.particles.push({ x, y, vx: Math.cos(angle + sp) * 3, vy: Math.sin(angle + sp) * 3, size: 3.5, color, life: 8 });
  }
}

function initAmbientParticles(theme) {
  Game.ambientParticles = [];
  if (theme === 'ice') {
    for (let i = 0; i < 28; i++) Game.ambientParticles.push({ x: Math.random() * CANVAS_W, y: Math.random() * CANVAS_H, vx: -0.3 + Math.random() * 0.6, vy: 0.5 + Math.random() * 0.9, size: 2 + Math.random() * 2.5, color: 'rgba(255,255,255,0.85)' });
  } else if (theme === 'volcano') {
    for (let i = 0; i < 24; i++) Game.ambientParticles.push({ x: Math.random() * CANVAS_W, y: Math.random() * CANVAS_H, vx: -0.4 + Math.random() * 0.8, vy: -0.6 - Math.random() * 0.9, size: 1.8 + Math.random() * 2.5, color: Math.random() > 0.4 ? 'rgba(251, 146, 60, 0.85)' : 'rgba(250, 204, 21, 0.8)' });
  }
}

// ==========================================
// 13. KHỞI TẠO TRẬN ĐẤU & PAUSE
// ==========================================
function setPaused(val) {
  Game.paused = val;
  document.getElementById('pauseModal').style.display = (val && !Game.over && !document.getElementById('settingsModal').classList.contains('active')) ? 'flex' : 'none';
  document.getElementById('btnPause').textContent = val ? '▶️' : '⏸';
}

function togglePause() {
  if (Game.over || document.getElementById('settingsModal').classList.contains('active')) return;
  setPaused(!Game.paused);
}

function startMatch() {
  Game.over = false;
  Game.paused = false;
  document.getElementById('pauseModal').style.display = 'none';
  document.getElementById('btnPause').textContent = '⏸';
  document.getElementById('gameResultBanner').style.display = 'none';

  Game.bullets = []; Game.missiles = []; Game.lasers = []; Game.mines = [];
  Game.crates = []; Game.particles = []; Game.shockwaves = []; Game.scorchMarks = []; Game.floatingTexts = []; Game.powerups = []; Game.treadMarks = [];

  const map = Game.selectedMap;
  getGroundCanvas(map);
  initAmbientParticles(map.theme);

  const isBangBang = Game.gameStyle === 'bangbang';
  const bbIds = Object.keys(BANGBANG_TANKS);

  // 1. Spawn Người chơi
  const pSpawn = findSafeSpawn([map.playerSpawn], 16, map.walls, [], [], null);
  Game.player = new Tank(
    pSpawn.x, pSpawn.y, map.playerSpawn.angle, false, TANK_COLORS.player, 'standard',
    isBangBang ? Game.playerModel : null
  );

  // 2. Spawn Đội quân Bot
  Game.enemies = [];
  const enemyColorKeys = ['enemy1', 'enemy2', 'enemy3', 'enemy4', 'enemy5'];
  const archPool = Game.botDifficulty === 'easy'
    ? ['standard', 'standard', 'scout']
    : (Game.botDifficulty === 'hard' ? ['heavy', 'sniper', 'scout', 'heavy', 'sniper', 'standard'] : ['standard', 'scout', 'heavy', 'sniper', 'standard', 'scout']);

  for (let i = 0; i < Game.enemyCount; i++) {
    const archKey = archPool[i % archPool.length];
    let botModel = null;
    if (isBangBang) {
      botModel = Game.enemyModel === 'random' ? bbIds[i % bbIds.length] : Game.enemyModel;
    }
    const radius = botModel === 'mammoth' ? 18 : (isBangBang ? 16 : BOT_ARCHETYPES[archKey].radius);
    const sp = findSafeSpawn(map.enemySpawns, radius, map.walls, Game.crates, Game.enemies, Game.player);
    const bot = new Tank(sp.x, sp.y, sp.angle, true, TANK_COLORS[enemyColorKeys[i % enemyColorKeys.length]], archKey, botModel);
    if (Game.botDifficulty === 'easy') bot.baseMaxSpeed *= 0.82;
    if (Game.botDifficulty === 'hard') bot.baseMaxSpeed *= 1.12;
    Game.enemies.push(bot);
  }

  // 3. Thùng gỗ & TNT
  if (Game.enableCrates) {
    const allTanks = [Game.player, ...Game.enemies];
    for (let i = 0; i < 6; i++) {
      for (let tries = 0; tries < 25; tries++) {
        const cx = 80 + Math.random() * (CANVAS_W - 160), cy = 65 + Math.random() * (CANVAS_H - 130);
        if (isPositionSafe(cx, cy, 20, map.walls, Game.crates, allTanks, 68, null, 0)) {
          const isTNT = map.theme === 'volcano' ? (i % 2 === 0) : (i % 3 === 0);
          Game.crates.push(new DestructibleCrate(cx, cy, isTNT));
          break;
        }
      }
    }
  }

  // 4. Cờ & HUD
  if (Game.mode === 'capture_flag') {
    Game.flag = new Flag(map.flagSpawn.x, map.flagSpawn.y);
    document.getElementById('flagStatusBox').style.display = 'flex';
  } else {
    Game.flag = null;
    document.getElementById('flagStatusBox').style.display = 'none';
  }

  const modeBadge = document.getElementById('hudGameMode');
  modeBadge.textContent = isBangBang ? '⚡ BANGBANG' : (Game.mode === 'capture_flag' ? '🚩 CƯỚP CỜ' : '🚜 THƯỜNG');
  document.getElementById('hudMapName').textContent = map.shortName;

  // Cập nhật nút phụ bên phải theo chế độ
  const secBtn = document.getElementById('touchSecondaryBtn');
  const secIcon = document.getElementById('secondaryBtnIcon');
  const secLabel = document.getElementById('secondaryBtnLabel');
  if (isBangBang) {
    secBtn.classList.add('bangbang-skill');
    secIcon.textContent = '🌟';
    secLabel.textContent = 'SKILL';
  } else {
    secBtn.classList.remove('bangbang-skill');
    secIcon.textContent = '⚡';
    secLabel.textContent = 'LƯỚT';
  }

  updateEnemyCountHUD();
  updateWeaponHUD();
  updateFlagHUD();
}

function updateWeaponHUD() {
  const p = Game.player;
  if (!p) return;
  const icon = document.getElementById('hudWeaponIcon');
  const name = document.getElementById('hudWeaponName');
  if (p.weapon === WEAPON_TYPES.CANNON && p.bangbangId) {
    icon.textContent = '⚡';
    name.textContent = BANGBANG_TANKS[p.bangbangId].name.toUpperCase();
  } else {
    icon.textContent = p.weapon.icon;
    name.textContent = p.weapon === WEAPON_TYPES.CANNON ? 'ĐẠN THƯỜNG' : `${p.weapon.name} (${p.ammoLeft})`;
  }
}

function updateEnemyCountHUD() { document.getElementById('enemyCountDisplay').textContent = Game.enemies.filter(e => e.alive).length; }

function updateFlagHUD() {
  const box = document.getElementById('flagStatusText');
  if (!Game.flag) return;
  if (!Game.flag.carrier) box.textContent = 'Cờ: Địch';
  else if (Game.flag.carrier === Game.player) box.textContent = 'Bạn giữ!';
  else box.textContent = 'Địch giữ!';
}

function checkGameStatus() {
  updateEnemyCountHUD();
  if (Game.enemies.filter(e => e.alive).length === 0 && Game.mode === 'deathmatch') {
    endGame(true, 'CHIẾN THẮNG! BẠN ĐÃ QUÉT SẠCH ĐỘI HÌNH ĐỊCH!');
  }
}

function endGame(isWin, message) {
  Game.over = true;
  const banner = document.getElementById('gameResultBanner');
  document.getElementById('bannerIcon').textContent = isWin ? '🏆' : '💥';
  const title = document.getElementById('bannerTitle');
  title.textContent = isWin ? 'CHIẾN THẮNG!' : 'THẤT BẠI!';
  title.style.color = isWin ? '#facc15' : '#f43f5e';
  document.getElementById('bannerDesc').textContent = message;
  banner.style.display = 'flex';
}

// ==========================================
// 14. GAME LOOP 60FPS
// ==========================================
let lastPowerupSpawnTime = 0;

function gameLoop(time) {
  requestAnimationFrame(gameLoop);

  const ctx = Game.ctx;
  const map = Game.selectedMap;
  const walls = map.walls;

  if (!Game.paused) {
    if (time - lastPowerupSpawnTime > 8500) {
      lastPowerupSpawnTime = time;
      spawnRandomPowerup(walls, Game.crates);
    }

    const p = Game.player;
    if (p && p.alive) {
      if (Game.joystick.active && Game.joystick.power > 0.15) {
        let diff = Game.joystick.angle - p.angle;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        p.angle += Math.sign(diff) * Math.min(Math.abs(diff), p.turnSpeed * 1.7);
        p.speed = p.maxSpeed * Game.joystick.power;
      } else {
        if (Game.keys.left) p.angle -= p.turnSpeed;
        if (Game.keys.right) p.angle += p.turnSpeed;
        if (Game.keys.up) p.speed = p.maxSpeed;
        else if (Game.keys.down) p.speed = -p.maxSpeed * 0.65;
        else p.speed = 0;
      }
      if (Game.keys.fire) p.shoot();
      p.update(walls, Game.crates);

      // Cập nhật hiển thị hồi chiêu / tích Mana nút phụ
      const cdEl = document.getElementById('secondaryCdOverlay');
      const secBtn = document.getElementById('touchSecondaryBtn');
      if (cdEl && secBtn) {
        if (p.bangbangId) {
          const missingPct = ((p.maxMana - p.mana) / p.maxMana) * 100;
          cdEl.style.height = `${Math.max(0, Math.min(100, missingPct))}%`;
          if (p.mana >= p.maxMana) secBtn.classList.add('mana-ready');
          else secBtn.classList.remove('mana-ready');
        } else {
          const pct = (p.dashCooldown / p.dashMaxCooldown) * 100;
          cdEl.style.height = `${Math.max(0, Math.min(100, pct))}%`;
          secBtn.classList.remove('mana-ready');
        }
      }
    }

    for (const e of Game.enemies) e.update(walls, Game.crates);
    for (let i = Game.mines.length - 1; i >= 0; i--) if (!Game.mines[i].update()) Game.mines.splice(i, 1);
    for (let i = Game.powerups.length - 1; i >= 0; i--) if (!Game.powerups[i].update()) Game.powerups.splice(i, 1);
    if (Game.flag) Game.flag.update();
    for (let i = Game.bullets.length - 1; i >= 0; i--) if (!Game.bullets[i].update(walls, Game.crates)) Game.bullets.splice(i, 1);
    for (let i = Game.missiles.length - 1; i >= 0; i--) if (!Game.missiles[i].update(walls, Game.crates)) Game.missiles.splice(i, 1);
    for (let i = Game.lasers.length - 1; i >= 0; i--) if (!Game.lasers[i].update()) Game.lasers.splice(i, 1);
  }

  // --- RENDER ---
  ctx.save();
  if (Game.screenShake > 0 && !Game.paused) {
    ctx.translate((Math.random() - 0.5) * Game.screenShake, (Math.random() - 0.5) * Game.screenShake);
    Game.screenShake *= 0.86;
    if (Game.screenShake < 0.5) Game.screenShake = 0;
  }

  ctx.drawImage(getGroundCanvas(map), 0, 0);

  for (let i = Game.scorchMarks.length - 1; i >= 0; i--) {
    const sm = Game.scorchMarks[i];
    if (!Game.paused) sm.life--;
    if (sm.life <= 0) { Game.scorchMarks.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(15, 23, 42, ${Math.min(0.32, sm.life / 800)})`;
    ctx.fill();
  }

  for (let i = Game.treadMarks.length - 1; i >= 0; i--) {
    const t = Game.treadMarks[i];
    if (!Game.paused) t.life--;
    if (t.life <= 0) { Game.treadMarks.splice(i, 1); continue; }
    ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(t.angle);
    ctx.fillStyle = t.color; ctx.fillRect(-2, -3, 4, 6); ctx.restore();
  }

  if (Game.mode === 'capture_flag') {
    const b = map.playerBase;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
  }

  for (const c of Game.crates) c.draw(ctx);
  for (const m of Game.mines) m.draw(ctx);
  for (const box of Game.powerups) box.draw(ctx);
  if (Game.flag) Game.flag.draw(ctx);
  if (Game.player) Game.player.draw(ctx);
  for (const e of Game.enemies) e.draw(ctx);
  for (const b of Game.bullets) b.draw(ctx);
  for (const ms of Game.missiles) ms.draw(ctx);
  for (const ls of Game.lasers) ls.draw(ctx);

  for (let i = Game.particles.length - 1; i >= 0; i--) {
    const pt = Game.particles[i];
    if (!Game.paused) { pt.x += pt.vx; pt.y += pt.vy; pt.life--; }
    if (pt.life <= 0) Game.particles.splice(i, 1);
    else { ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fillStyle = pt.color; ctx.fill(); }
  }

  for (let i = Game.shockwaves.length - 1; i >= 0; i--) {
    const sw = Game.shockwaves[i];
    if (!Game.paused) { sw.life--; sw.r += (sw.maxR - sw.r) * 0.25; }
    if (sw.life <= 0) { Game.shockwaves.splice(i, 1); continue; }
    ctx.save();
    ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.strokeStyle = sw.color; ctx.globalAlpha = sw.life / sw.maxLife;
    ctx.lineWidth = 3.5; ctx.stroke();
    ctx.restore();
  }

  for (const w of walls) drawThemedWall(ctx, w, map.theme);

  for (const ap of Game.ambientParticles) {
    if (!Game.paused) {
      ap.x += ap.vx; ap.y += ap.vy;
      if (ap.y > CANVAS_H) ap.y = 0; if (ap.y < 0) ap.y = CANVAS_H;
      if (ap.x > CANVAS_W) ap.x = 0; if (ap.x < 0) ap.x = CANVAS_W;
    }
    ctx.beginPath(); ctx.arc(ap.x, ap.y, ap.size, 0, Math.PI * 2); ctx.fillStyle = ap.color; ctx.fill();
  }

  for (let i = Game.floatingTexts.length - 1; i >= 0; i--) {
    const ft = Game.floatingTexts[i];
    if (!Game.paused) { ft.y -= 0.7; ft.life--; }
    if (ft.life <= 0) { Game.floatingTexts.splice(i, 1); continue; }
    ctx.save(); ctx.globalAlpha = Math.min(1, ft.life / 15);
    ctx.font = '800 14px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.lineWidth = 3.5; ctx.strokeStyle = '#0f172a'; ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore();
  }

  ctx.restore();
}

// ==========================================
// 15. ĐIỀU KHIỂN & GIAO DIỆN CHỌN BANGBANG
// ==========================================
function setupControls() {
  const zone = document.getElementById('joystickZone');
  const base = document.getElementById('joystickBase');
  const stick = document.getElementById('joystickStick');
  const fireBtn = document.getElementById('touchFireBtn');
  const secBtn = document.getElementById('touchSecondaryBtn');

  let touchId = null;

  const handleTouch = (touch) => {
    const rect = base.getBoundingClientRect();
    const maxRadius = rect.width * 0.38;
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const dx = touch.clientX - cx, dy = touch.clientY - cy;
    const dist = Math.hypot(dx, dy);

    Game.joystick.active = true;
    Game.joystick.angle = Math.atan2(dy, dx);
    Game.joystick.power = Math.min(1, dist / maxRadius);

    const clamped = Math.min(dist, maxRadius);
    stick.style.transform = `translate(${Math.cos(Game.joystick.angle) * clamped}px, ${Math.sin(Game.joystick.angle) * clamped}px)`;
  };

  zone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (touchId === null) { touchId = e.changedTouches[0].identifier; handleTouch(e.changedTouches[0]); }
  }, { passive: false });
  zone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === touchId) { handleTouch(e.changedTouches[i]); break; }
  }, { passive: false });

  const resetStick = (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchId) {
        touchId = null; Game.joystick.active = false; Game.joystick.power = 0;
        stick.style.transform = 'translate(0px, 0px)'; break;
      }
    }
  };
  zone.addEventListener('touchend', resetStick);
  zone.addEventListener('touchcancel', resetStick);

  fireBtn.addEventListener('touchstart', (e) => { e.preventDefault(); Game.keys.fire = true; if (Game.player && !Game.paused) Game.player.shoot(); }, { passive: false });
  fireBtn.addEventListener('touchend', (e) => { e.preventDefault(); Game.keys.fire = false; }, { passive: false });
  fireBtn.addEventListener('mousedown', () => { if (Game.player && !Game.paused) Game.player.shoot(); });

  secBtn.addEventListener('touchstart', (e) => { e.preventDefault(); if (Game.player && !Game.paused) Game.player.triggerSecondaryAction(); }, { passive: false });
  secBtn.addEventListener('click', () => { if (Game.player && !Game.paused) Game.player.triggerSecondaryAction(); });

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') Game.keys.up = true;
    if (k === 'arrowdown' || k === 's') Game.keys.down = true;
    if (k === 'arrowleft' || k === 'a') Game.keys.left = true;
    if (k === 'arrowright' || k === 'd') Game.keys.right = true;
    if (k === ' ' || k === 'j') { Game.keys.fire = true; e.preventDefault(); }
    if (k === 'shift' || k === 'k') { if (Game.player && !Game.paused) Game.player.triggerSecondaryAction(); }
    if (k === 'p' || k === 'escape') togglePause();
    if (k === 'r') startMatch();
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') Game.keys.up = false;
    if (k === 'arrowdown' || k === 's') Game.keys.down = false;
    if (k === 'arrowleft' || k === 'a') Game.keys.left = false;
    if (k === 'arrowright' || k === 'd') Game.keys.right = false;
    if (k === ' ' || k === 'j') Game.keys.fire = false;
  });
}

function renderBangBangTankSelectors() {
  const playerGrid = document.getElementById('playerTankGrid');
  const enemyGrid = document.getElementById('enemyTankGrid');
  const tanks = Object.values(BANGBANG_TANKS);

  playerGrid.innerHTML = tanks.map(t => `
    <div class="tank-pick-card ${t.id === Game.playerModel ? 'selected' : ''}" data-tank-id="${t.id}">
      <canvas class="tank-preview-canvas" width="60" height="50" data-preview="${t.id}"></canvas>
      <div class="tank-pick-name">${t.name}</div>
      <div class="tank-pick-skill">${t.skillName}</div>
    </div>
  `).join('');

  enemyGrid.innerHTML = `
    <div class="tank-pick-card ${Game.enemyModel === 'random' ? 'selected' : ''}" data-tank-id="random">
      <div style="height:40px; display:flex; align-items:center; justify-content:center; font-size:24px;">🎲</div>
      <div class="tank-pick-name">Đa Dạng</div>
      <div class="tank-pick-skill">Ngẫu nhiên</div>
    </div>
  ` + tanks.map(t => `
    <div class="tank-pick-card ${t.id === Game.enemyModel ? 'selected' : ''}" data-tank-id="${t.id}">
      <canvas class="tank-preview-canvas" width="60" height="50" data-preview="${t.id}"></canvas>
      <div class="tank-pick-name">${t.name}</div>
      <div class="tank-pick-skill">${t.skillName}</div>
    </div>
  `).join('');

  // Vẽ hình mẫu từng xe tăng BangBang lên các ô chọn!
  document.querySelectorAll('canvas[data-preview]').forEach(cvs => {
    const modelId = cvs.getAttribute('data-preview');
    const c = cvs.getContext('2d');
    c.save();
    c.translate(28, 25);
    c.scale(0.82, 0.82);
    drawBangBangModel(c, modelId, 36, 28, 24);
    c.restore();
  });

  playerGrid.querySelectorAll('.tank-pick-card').forEach(card => {
    card.addEventListener('click', () => {
      playerGrid.querySelectorAll('.tank-pick-card').forEach(el => el.classList.remove('selected'));
      card.classList.add('selected');
      Game.playerModel = card.getAttribute('data-tank-id');
    });
  });

  enemyGrid.querySelectorAll('.tank-pick-card').forEach(card => {
    card.addEventListener('click', () => {
      enemyGrid.querySelectorAll('.tank-pick-card').forEach(el => el.classList.remove('selected'));
      card.classList.add('selected');
      Game.enemyModel = card.getAttribute('data-tank-id');
    });
  });
}

function setupModals() {
  const modal = document.getElementById('settingsModal');
  const bbSection = document.getElementById('bangbangSetupSection');

  const openSetup = () => {
    Game.paused = true;
    document.getElementById('pauseModal').style.display = 'none';
    document.getElementById('gameResultBanner').style.display = 'none';
    modal.classList.add('active');
  };

  document.getElementById('btnSettings').addEventListener('click', openSetup);
  document.getElementById('btnPauseSettings').addEventListener('click', openSetup);
  document.getElementById('btnChangeSettings').addEventListener('click', openSetup);

  document.getElementById('btnCloseSettings').addEventListener('click', () => {
    modal.classList.remove('active');
    if (Game.player) setPaused(false);
  });

  // Pause & Resume
  document.getElementById('btnPause').addEventListener('click', togglePause);
  document.getElementById('btnResumeGame').addEventListener('click', () => setPaused(false));
  document.getElementById('btnPauseRestart').addEventListener('click', startMatch);
  document.getElementById('btnRestartQuick').addEventListener('click', startMatch);
  document.getElementById('btnPlayAgain').addEventListener('click', startMatch);

  // Chuyển qua lại Thường <-> BangBang
  document.querySelectorAll('input[name="gameStyle"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      Game.gameStyle = e.target.value;
      bbSection.style.display = Game.gameStyle === 'bangbang' ? 'block' : 'none';
    });
  });

  renderBangBangTankSelectors();

  const slider = document.getElementById('enemyCountSlider');
  const disp = document.getElementById('sliderValDisplay');
  slider.addEventListener('input', (e) => disp.textContent = `${e.target.value} chiếc`);

  const mapGrid = document.getElementById('mapSelectorGrid');
  mapGrid.innerHTML = MAPS.map((m, idx) => `
    <div class="map-card ${idx === 0 ? 'selected' : ''}" data-map-id="${m.id}">
      <div class="map-thumb-preview" style="background: ${m.thumbBg};">${m.icon}</div>
      <div class="map-name">${m.name}</div>
      <div class="map-sub">${m.sub}</div>
    </div>
  `).join('');

  mapGrid.querySelectorAll('.map-card').forEach(c => {
    c.addEventListener('click', () => {
      mapGrid.querySelectorAll('.map-card').forEach(card => card.classList.remove('selected'));
      c.classList.add('selected');
    });
  });

  document.getElementById('btnSaveAndPlay').addEventListener('click', () => {
    const styleEl = document.querySelector('input[name="gameStyle"]:checked');
    if (styleEl) Game.gameStyle = styleEl.value;
    const modeEl = document.querySelector('input[name="gameMode"]:checked');
    if (modeEl) Game.mode = modeEl.value;
    const sel = mapGrid.querySelector('.map-card.selected');
    if (sel) {
      const id = sel.getAttribute('data-map-id');
      Game.selectedMap = MAPS.find(m => m.id === id) || MAPS[0];
    }
    Game.enemyCount = parseInt(slider.value, 10) || 3;
    Game.botDifficulty = document.getElementById('botDifficultySelect').value || 'medium';
    Game.enableCrates = document.getElementById('chkCrates').checked;
    modal.classList.remove('active');
    startMatch();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  Game.ctx = Game.canvas.getContext('2d');
  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  window.addEventListener('orientationchange', () => setTimeout(fitCanvas, 120));

  setupControls();
  setupModals();

  // Khởi tạo sẵn nền trận đầu tiên phía sau màn hình chọn chế độ
  startMatch();
  Game.paused = true; // Giữ màn hình chọn chế độ khi mới mở app
  requestAnimationFrame(gameLoop);
});
