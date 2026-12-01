/**
 * TANK TROUBLE CARTOON 2026 - ANDROID LANDSCAPE EDITION
 * - 4 Bản đồ địa hình hoạt hình: Tấm Sắt, Đất Hoang Dã, Băng Giá, Núi Lửa
 * - Màn hình ngang widescreen (960x540) tối ưu Android
 * - Đồ họa hoạt hình (Cartoon Chibi Tank, gạch, thép, băng, dung nham, chữ nổi)
 * - Fix triệt để lỗi bot kẹt tường lúc spawn & nâng cấp AI né tường + lướt né đạn
 * - Đa dạng chủng loại Bot (Thường, Trinh sát, Giáp nặng 2 HP, Bắn tỉa) & Thùng gỗ/TNT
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
      // Kết cấu nhà máy đối xứng thoáng rộng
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
      // Hẻm núi rộng rãi không kẹt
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
      // Khối băng pha lê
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
    sub: 'Đá đen & khe dung nham',
    theme: 'volcano',
    icon: '🌋',
    thumbBg: 'linear-gradient(135deg, #f97316, #292524)',
    walls: [
      { x: 0, y: 0, w: 960, h: 16 },
      { x: 0, y: 524, w: 960, h: 16 },
      { x: 0, y: 0, w: 16, h: 540 },
      { x: 944, y: 0, w: 16, h: 540 },
      // Pháo đài hắc diện thạch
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

const TANK_COLORS = {
  player: { body: '#38bdf8', bodyDark: '#0284c7', turret: '#0ea5e9', turretDark: '#0369a1', highlight: '#bae6fd', track: '#334155', trackWheel: '#64748b' },
  enemy1: { body: '#fb7185', bodyDark: '#e11d48', turret: '#f43f5e', turretDark: '#be123c', highlight: '#fecdd3', track: '#334155', trackWheel: '#64748b' },
  enemy2: { body: '#4ade80', bodyDark: '#16a34a', turret: '#22c55e', turretDark: '#15803d', highlight: '#bbf7d0', track: '#334155', trackWheel: '#64748b' },
  enemy3: { body: '#facc15', bodyDark: '#ca8a04', turret: '#eab308', turretDark: '#a16207', highlight: '#fef08a', track: '#334155', trackWheel: '#64748b' },
  enemy4: { body: '#c084fc', bodyDark: '#9333ea', turret: '#a855f7', turretDark: '#7e22ce', highlight: '#f3e8ff', track: '#334155', trackWheel: '#64748b' },
  enemy5: { body: '#fb923c', bodyDark: '#ea580c', turret: '#f97316', turretDark: '#c2410c', highlight: '#ffedd5', track: '#334155', trackWheel: '#64748b' }
};

// Đa dạng chủng loại xe tăng địch
const BOT_ARCHETYPES = {
  standard: { label: 'Thường', hp: 1, speedMul: 1.0, radius: 16, reloadMul: 1.0, bulletSpeed: 4.9, barrelLen: 22 },
  scout:    { label: 'Trinh sát', hp: 1, speedMul: 1.32, radius: 14, reloadMul: 0.78, bulletSpeed: 5.2, barrelLen: 20 },
  heavy:    { label: 'Giáp nặng', hp: 2, speedMul: 0.78, radius: 18, reloadMul: 1.18, bulletSpeed: 4.6, barrelLen: 24 },
  sniper:   { label: 'Bắn tỉa', hp: 1, speedMul: 0.92, radius: 16, reloadMul: 1.05, bulletSpeed: 6.4, barrelLen: 29 }
};

const WEAPON_TYPES = {
  CANNON:  { name: 'ĐẠN THƯỜNG', icon: '💣', ammo: Infinity },
  MISSILE: { name: 'TÊN LỬA ĐUỔI', icon: '🚀', ammo: 3 },
  LASER:   { name: 'LASER XUYÊN TƯỜNG', icon: '⚡', ammo: 2 },
  SHOTGUN: { name: 'ĐẠN CHÙM', icon: '💥', ammo: 4 },
  TURBO:   { name: 'SIÊU TỐC', icon: '⏩', ammo: 12 },
  MINE:    { name: 'MÌN NỔ', icon: '🧨', ammo: 3 },
  SHIELD:  { name: 'KHIÊN', icon: '🛡️', ammo: 1 }
};

// ==========================================
// 2. STATE GAME TỔNG QUAN
// ==========================================
const Game = {
  canvas: document.getElementById('gameCanvas'),
  ctx: null,
  groundCanvas: null,
  groundMapId: null,
  mode: 'deathmatch',
  selectedMap: MAPS[0],
  enemyCount: 3,
  botDifficulty: 'medium',
  enableCrates: true,
  score: 0,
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
  ambientParticles: [],
  floatingTexts: [],
  treadMarks: [],
  powerups: [],
  flag: null,

  keys: { up: false, down: false, left: false, right: false, fire: false, dash: false },
  joystick: { active: false, angle: 0, power: 0 },
  audioCtx: null
};

// ==========================================
// 3. ÂM THANH & RUNG PHẢN HỒI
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
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(); osc.stop(now + 0.14);
    } else if (type === 'missile') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(480, now + 0.24);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.24);
      osc.start(); osc.stop(now + 0.24);
    } else if (type === 'laser') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.2);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.start(); osc.stop(now + 0.2);
    } else if (type === 'bounce') {
      osc.type = Game.selectedMap.theme === 'steel' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(Game.selectedMap.theme === 'steel' ? 920 : 720, now);
      osc.frequency.exponentialRampToValueAtTime(360, now + 0.045);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.045);
      osc.start(); osc.stop(now + 0.045);
    } else if (type === 'explode') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(22, now + 0.42);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
      osc.start(); osc.stop(now + 0.42);
    } else if (type === 'armor') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(500, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.start(); osc.stop(now + 0.12);
    } else if (type === 'powerup' || type === 'dash') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(760, now + 0.09);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(); osc.stop(now + 0.22);
    }
  } catch (e) {}
}

// ==========================================
// 4. VẼ NỀN ĐẤT HOẠT HÌNH CHO 4 LOẠI MAP
// ==========================================
function getGroundCanvas(map) {
  if (Game.groundCanvas && Game.groundMapId === map.id) return Game.groundCanvas;

  const off = document.createElement('canvas');
  off.width = CANVAS_W;
  off.height = CANVAS_H;
  const g = off.getContext('2d');

  // Seed giả ngẫu nhiên cố định theo tên map để họa tiết luôn đẹp và đồng nhất
  let seed = map.id.split('').reduce((a, c) => a + c.charCodeAt(0) * 17, 13);
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  if (map.theme === 'steel') {
    // 1. NỀN TẤM SẮT CÔNG NGHIỆP HOẠT HÌNH
    g.fillStyle = '#94a3b8';
    g.fillRect(0, 0, CANVAS_W, CANVAS_H);

    const tileW = 80, tileH = 90;
    for (let y = 0; y < CANVAS_H; y += tileH) {
      for (let x = 0; x < CANVAS_W; x += tileW) {
        const shade = rand() > 0.5 ? '#9fb0c4' : '#8b9cb1';
        g.fillStyle = shade;
        g.fillRect(x + 2, y + 2, tileW - 4, tileH - 4);

        // Viền sáng cạnh trên trái + cạnh tối dưới phải tạo độ nổi 3D tấm thép
        g.strokeStyle = '#cbd5e1';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x + 2, y + tileH - 2);
        g.lineTo(x + 2, y + 2);
        g.lineTo(x + tileW - 2, y + 2);
        g.stroke();

        g.strokeStyle = '#475569';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x + tileW - 2, y + 2);
        g.lineTo(x + tileW - 2, y + tileH - 2);
        g.lineTo(x + 2, y + tileH - 2);
        g.stroke();

        // 4 Đinh tán (rivets) ở góc mỗi tấm sắt
        const rivets = [
          [x + 10, y + 10], [x + tileW - 10, y + 10],
          [x + 10, y + tileH - 10], [x + tileW - 10, y + tileH - 10]
        ];
        for (const [rx, ry] of rivets) {
          g.beginPath();
          g.arc(rx, ry, 3.2, 0, Math.PI * 2);
          g.fillStyle = '#64748b';
          g.fill();
          g.strokeStyle = '#334155';
          g.lineWidth = 1;
          g.stroke();
          g.beginPath();
          g.arc(rx - 0.8, ry - 0.8, 1.1, 0, Math.PI * 2);
          g.fillStyle = '#e2e8f0';
          g.fill();
        }

        // Gân nổi chống trượt (Diamond plate) nhẹ ở giữa vài tấm
        if (rand() > 0.55) {
          g.strokeStyle = 'rgba(255,255,255,0.18)';
          g.lineWidth = 2;
          for (let px = x + 22; px < x + tileW - 18; px += 16) {
            g.beginPath();
            g.moveTo(px, y + tileH / 2 - 6);
            g.lineTo(px + 6, y + tileH / 2 + 6);
            g.stroke();
          }
        }
      }
    }
    // Vạch cảnh báo vàng đen dọc lối giữa
    g.fillStyle = 'rgba(250, 204, 21, 0.22)';
    for (let sx = 40; sx < CANVAS_W - 40; sx += 48) {
      g.fillRect(sx, CANVAS_H / 2 - 4, 24, 8);
    }

  } else if (map.theme === 'earth') {
    // 2. NỀN ĐẤT HOANG DÃ HOẠT HÌNH (Đất cát, sỏi, bụi cỏ)
    g.fillStyle = '#e8cf9d';
    g.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Các mảng đất đắp organic
    for (let i = 0; i < 42; i++) {
      const px = rand() * CANVAS_W;
      const py = rand() * CANVAS_H;
      const rx = 25 + rand() * 55;
      const ry = 18 + rand() * 38;
      g.fillStyle = rand() > 0.45 ? 'rgba(210, 173, 114, 0.5)' : 'rgba(246, 226, 184, 0.55)';
      g.beginPath();
      g.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }

    // Vết nứt đất hoạt hình
    g.strokeStyle = '#b98b4f';
    g.lineWidth = 2;
    for (let i = 0; i < 20; i++) {
      let cx = 30 + rand() * (CANVAS_W - 60);
      let cy = 30 + rand() * (CANVAS_H - 60);
      g.beginPath();
      g.moveTo(cx, cy);
      for (let s = 0; s < 3; s++) {
        cx += (rand() - 0.5) * 32;
        cy += (rand() - 0.5) * 24;
        g.lineTo(cx, cy);
      }
      g.stroke();
    }

    // Sỏi đá & bụi cỏ xanh hoạt hình
    for (let i = 0; i < 36; i++) {
      const gx = 25 + rand() * (CANVAS_W - 50);
      const gy = 25 + rand() * (CANVAS_H - 50);
      if (rand() > 0.45) {
        // Sỏi tròn
        g.fillStyle = '#a88454';
        g.strokeStyle = '#785730';
        g.lineWidth = 1.5;
        g.beginPath();
        g.ellipse(gx, gy, 5 + rand() * 4, 3.5 + rand() * 3, rand(), 0, Math.PI * 2);
        g.fill();
        g.stroke();
      } else {
        // Khóm cỏ hoạt hình 3 lá
        g.strokeStyle = '#22c55e';
        g.lineWidth = 2.5;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(gx, gy); g.lineTo(gx - 5, gy - 8);
        g.moveTo(gx, gy); g.lineTo(gx + 1, gy - 10);
        g.moveTo(gx, gy); g.lineTo(gx + 6, gy - 7);
        g.stroke();
      }
    }

  } else if (map.theme === 'ice') {
    // 3. NỀN BĂNG GIÁ HOẠT HÌNH (Băng pha lê, vệt sáng, vết nứt băng)
    const grad = g.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    grad.addColorStop(0, '#dff7ff');
    grad.addColorStop(0.5, '#bae6fd');
    grad.addColorStop(1, '#cdeefd');
    g.fillStyle = grad;
    g.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Mảng băng lớn nhiều cạnh
    for (let i = 0; i < 24; i++) {
      const ix = rand() * CANVAS_W;
      const iy = rand() * CANVAS_H;
      const w = 60 + rand() * 90;
      const h = 45 + rand() * 70;
      g.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.35)' : 'rgba(125, 211, 252, 0.28)';
      g.beginPath();
      g.moveTo(ix, iy);
      g.lineTo(ix + w, iy + 10);
      g.lineTo(ix + w - 18, iy + h);
      g.lineTo(ix - 12, iy + h - 8);
      g.closePath();
      g.fill();
    }

    // Dải ánh sáng phản chiếu chéo trên mặt băng
    g.fillStyle = 'rgba(255, 255, 255, 0.32)';
    for (let sx = -100; sx < CANVAS_W + 200; sx += 210) {
      g.beginPath();
      g.moveTo(sx, 0);
      g.lineTo(sx + 55, 0);
      g.lineTo(sx - 150, CANVAS_H);
      g.lineTo(sx - 205, CANVAS_H);
      g.closePath();
      g.fill();
    }

    // Đường nứt băng sắc nét màu trắng xanh
    for (let i = 0; i < 16; i++) {
      let cx = 40 + rand() * (CANVAS_W - 80);
      let cy = 40 + rand() * (CANVAS_H - 80);
      g.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(cx, cy);
      for (let k = 0; k < 4; k++) {
        cx += (rand() - 0.5) * 48;
        cy += (rand() - 0.5) * 38;
        g.lineTo(cx, cy);
      }
      g.stroke();
    }

  } else if (map.theme === 'volcano') {
    // 4. NỀN NÚI LỬA HOẠT HÌNH (Đá bazan & mạch dung nham nóng chảy)
    g.fillStyle = '#2b2322';
    g.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Các mảng đá núi lửa tối màu
    for (let i = 0; i < 45; i++) {
      const rx = rand() * CANVAS_W;
      const ry = rand() * CANVAS_H;
      const rad = 20 + rand() * 45;
      g.fillStyle = rand() > 0.5 ? '#352b29' : '#211a19';
      g.beginPath();
      g.arc(rx, ry, rad, 0, Math.PI * 2);
      g.fill();
    }

    // Mạch khe dung nham phát sáng uốn lượn
    for (let i = 0; i < 14; i++) {
      let lx = 30 + rand() * (CANVAS_W - 60);
      let ly = 30 + rand() * (CANVAS_H - 60);
      const pts = [{ x: lx, y: ly }];
      for (let k = 0; k < 4; k++) {
        lx += (rand() - 0.5) * 75;
        ly += (rand() - 0.5) * 65;
        pts.push({ x: lx, y: ly });
      }

      // Viền cam đỏ rực
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.strokeStyle = 'rgba(239, 68, 68, 0.55)';
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      pts.slice(1).forEach(p => g.lineTo(p.x, p.y));
      g.stroke();

      // Lõi vàng nóng chảy
      g.strokeStyle = '#fb923c';
      g.lineWidth = 4;
      g.stroke();

      g.strokeStyle = '#fde047';
      g.lineWidth = 1.6;
      g.stroke();
    }

    // Đá cuội núi lửa
    for (let i = 0; i < 30; i++) {
      const sx = 25 + rand() * (CANVAS_W - 50);
      const sy = 25 + rand() * (CANVAS_H - 50);
      g.fillStyle = '#443836';
      g.strokeStyle = '#140f0e';
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(sx, sy, 3 + rand() * 5, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
  }

  Game.groundCanvas = off;
  Game.groundMapId = map.id;
  return off;
}

function drawThemedWall(ctx, w, theme) {
  // Đổ bóng hoạt hình
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.beginPath();
  ctx.roundRect(w.x + 4, w.y + 4, w.w, w.h, 4);
  ctx.fill();

  if (theme === 'steel') {
    // Tường Thép Bọc Giáp
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(w.x, w.y, w.w, w.h, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.fillRect(w.x + 2, w.y + 2, Math.max(0, w.w - 4), Math.min(w.h - 4, 5));

    // Đinh tán trên tường thép
    ctx.fillStyle = '#cbd5e1';
    if (w.w >= w.h) {
      for (let rx = w.x + 14; rx < w.x + w.w - 10; rx += 32) {
        ctx.beginPath(); ctx.arc(rx, w.y + w.h / 2, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      for (let ry = w.y + 14; ry < w.y + w.h - 10; ry += 32) {
        ctx.beginPath(); ctx.arc(w.x + w.w / 2, ry, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (theme === 'ice') {
    // Tường Băng Pha Lê
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#0c4a6e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(w.x, w.y, w.w, w.h, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.roundRect(w.x + 3, w.y + 3, Math.max(0, w.w - 6), Math.min(w.h - 6, 5), 3);
    ctx.fill();

    // Khứa pha lê bên trong
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2;
    if (w.w > w.h) {
      for (let ix = w.x + 20; ix < w.x + w.w - 15; ix += 36) {
        ctx.beginPath(); ctx.moveTo(ix, w.y + 4); ctx.lineTo(ix - 6, w.y + w.h - 4); ctx.stroke();
      }
    } else {
      for (let iy = w.y + 20; iy < w.y + w.h - 15; iy += 36) {
        ctx.beginPath(); ctx.moveTo(w.x + 4, iy); ctx.lineTo(w.x + w.w - 4, iy - 6); ctx.stroke();
      }
    }
  } else if (theme === 'volcano') {
    // Tường Đá Hắc Diện Thạch Núi Lửa
    ctx.fillStyle = '#44403c';
    ctx.strokeStyle = '#0c0a09';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(w.x, w.y, w.w, w.h, 4);
    ctx.fill();
    ctx.stroke();

    // Khe rãnh rực đỏ cam
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 2;
    if (w.w >= w.h) {
      ctx.beginPath();
      ctx.moveTo(w.x + 8, w.y + w.h / 2);
      ctx.lineTo(w.x + w.w - 8, w.y + w.h / 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(w.x + w.w / 2, w.y + 8);
      ctx.lineTo(w.x + w.w / 2, w.y + w.h - 8);
      ctx.stroke();
    }
  } else {
    // Tường Gạch Đất Nung (Earth)
    ctx.fillStyle = '#ea580c';
    ctx.strokeStyle = '#1e1b18';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(w.x, w.y, w.w, w.h, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.roundRect(w.x + 2, w.y + 2, Math.max(0, w.w - 4), Math.min(w.h - 4, 4), 2);
    ctx.fill();

    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 1.5;
    if (w.w > w.h) {
      for (let gx = w.x + 24; gx < w.x + w.w - 10; gx += 28) {
        ctx.beginPath(); ctx.moveTo(gx, w.y + 3); ctx.lineTo(gx, w.y + w.h - 3); ctx.stroke();
      }
    } else {
      for (let gy = w.y + 24; gy < w.y + w.h - 10; gy += 28) {
        ctx.beginPath(); ctx.moveTo(w.x + 3, gy); ctx.lineTo(w.x + w.w - 3, gy); ctx.stroke();
      }
    }
  }
}

// ==========================================
// 5. KIỂM TRA VỊ TRÍ AN TOÀN (CHỐNG KẸT TƯỜNG)
// ==========================================
function circleIntersectsRect(cx, cy, r, rect) {
  const nx = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const ny = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  return Math.hypot(cx - nx, cy - ny) < r;
}

function isPositionSafe(x, y, radius, walls, crates = [], otherTanks = [], minTankDist = 52, playerTank = null, minPlayerDist = 175) {
  if (x - radius < 18 || x + radius > CANVAS_W - 18 || y - radius < 18 || y + radius > CANVAS_H - 18) {
    return false;
  }
  for (const w of walls) {
    if (circleIntersectsRect(x, y, radius + 6, w)) return false;
  }
  for (const c of crates) {
    if (c.hp > 0 && circleIntersectsRect(x, y, radius + 6, { x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size })) {
      return false;
    }
  }
  if (playerTank && Math.hypot(x - playerTank.x, y - playerTank.y) < minPlayerDist) {
    return false;
  }
  for (const t of otherTanks) {
    if (t && Math.hypot(x - t.x, y - t.y) < minTankDist) return false;
  }
  return true;
}

function findSafeSpawn(preferredPoints, radius, walls, crates, existingTanks, playerTank) {
  // 1. Ưu tiên thử các điểm spawn đẹp của map
  for (const sp of preferredPoints) {
    if (isPositionSafe(sp.x, sp.y, radius, walls, crates, existingTanks, 56, playerTank, 190)) {
      return { x: sp.x, y: sp.y, angle: sp.angle };
    }
  }

  // 2. Quét lưới tìm vị trí hoàn toàn thoáng nếu các điểm ưu tiên đã có xe đứng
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
    // Chọn điểm cách xa người chơi vừa phải để công bằng
    candidates.sort((a, b) => b.distP - a.distP);
    const pick = candidates[Math.floor(Math.random() * Math.min(8, candidates.length))];
    const ang = playerTank ? Math.atan2(playerTank.y - pick.y, playerTank.x - pick.x) : Math.PI;
    return { x: pick.x, y: pick.y, angle: ang };
  }

  // Fallback cuối nới lỏng khoảng cách người chơi
  for (let gx = 55; gx <= CANVAS_W - 55; gx += 40) {
    for (let gy = 55; gy <= CANVAS_H - 55; gy += 40) {
      if (isPositionSafe(gx, gy, radius, walls, crates, existingTanks, 42, playerTank, 90)) {
        return { x: gx, y: gy, angle: Math.PI };
      }
    }
  }
  return { x: CANVAS_W - 85, y: CANVAS_H / 2, angle: Math.PI };
}

// ==========================================
// 6. LỚP XE TANK (VẬT LÝ TRƯỢT TƯỜNG & BOT AI THÔNG MINH)
// ==========================================
class Tank {
  constructor(x, y, angle, isEnemy = false, colorScheme = TANK_COLORS.player, archetypeKey = 'standard') {
    this.x = x;
    this.y = y;
    this.angle = angle;
    this.isEnemy = isEnemy;
    this.color = colorScheme;
    this.archetypeKey = archetypeKey;
    const arch = BOT_ARCHETYPES[archetypeKey] || BOT_ARCHETYPES.standard;

    this.radius = isEnemy ? arch.radius : 16;
    this.width = this.radius * 2.1;
    this.height = this.radius * 1.6;
    this.barrelLen = isEnemy ? arch.barrelLen : 23;

    this.hp = isEnemy ? arch.hp : 1;
    this.maxHp = this.hp;

    this.vx = 0;
    this.vy = 0;
    this.speed = 0;
    this.baseMaxSpeed = isEnemy ? 2.15 * arch.speedMul : 2.75;
    this.turnSpeed = isEnemy && archetypeKey === 'scout' ? 0.068 : 0.058;
    this.reloadTimer = isEnemy ? 35 + Math.floor(Math.random() * 35) : 0; // Cho bot đợi 0.6s lúc mới vào game rồi mới bắn
    this.baseReloadCooldown = isEnemy ? Math.round(72 * arch.reloadMul) : 28;
    this.bulletSpeed = isEnemy ? arch.bulletSpeed : 5.1;

    this.weapon = WEAPON_TYPES.CANNON;
    this.ammoLeft = Infinity;
    this.hasShield = false;
    this.turboTimer = 0;
    this.dashCooldown = 0;
    this.dashTimer = 0;

    this.alive = true;
    this.hasFlag = false;

    // AI navigation & anti-stuck state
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
    return m;
  }

  get reloadCooldown() {
    return this.turboTimer > 0 ? Math.max(10, Math.round(this.baseReloadCooldown * 0.45)) : this.baseReloadCooldown;
  }

  triggerDash() {
    if (this.dashCooldown > 0 || !this.alive) return;
    this.dashTimer = 14;
    this.dashCooldown = 190; // ~3.2s
    playSound('dash');
    triggerHaptic(30);
    createSparks(this.x, this.y, 10);
    addFloatingText(this.x, this.y - 22, '⚡ LƯỚT!', '#facc15');
  }

  equipWeapon(weaponType) {
    if (weaponType === WEAPON_TYPES.SHIELD) {
      this.hasShield = true;
      if (!this.isEnemy) addFloatingText(this.x, this.y - 24, '🛡️ KHIÊN!', '#38bdf8');
    } else if (weaponType === WEAPON_TYPES.TURBO) {
      this.turboTimer = 420; // 7 giây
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
      if (c.hp > 0) {
        rects.push({ x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size });
      }
    }
    return rects;
  }

  checkCollisionAt(x, y, blockingRects) {
    for (const r of blockingRects) {
      if (circleIntersectsRect(x, y, this.radius + 1.5, r)) return true;
    }
    return false;
  }

  resolveWallOverlap(blockingRects) {
    for (const r of blockingRects) {
      const nx = Math.max(r.x, Math.min(this.x, r.x + r.w));
      const ny = Math.max(r.y, Math.min(this.y, r.y + r.h));
      const dx = this.x - nx;
      const dy = this.y - ny;
      const dist = Math.hypot(dx, dy);
      const minD = this.radius + 2;
      if (dist < minD) {
        if (dist > 0.001) {
          this.x += (dx / dist) * (minD - dist);
          this.y += (dy / dist) * (minD - dist);
        } else {
          // Trường hợp hiếm ở đúng tâm rect: đẩy ra mép gần nhất
          const dL = Math.abs(this.x - r.x);
          const dR = Math.abs(r.x + r.w - this.x);
          const dT = Math.abs(this.y - r.y);
          const dB = Math.abs(r.y + r.h - this.y);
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
    if (this.dashTimer > 0) this.dashTimer--;
    if (this.dashCooldown > 0) this.dashCooldown--;

    const blockingRects = this.getBlockingRects(walls, crates);

    if (this.isEnemy) {
      this.updateAI(walls, blockingRects);
    }

    // Vật lý trượt băng nhẹ trên map Băng giá
    const targetVx = Math.cos(this.angle) * this.speed;
    const targetVy = Math.sin(this.angle) * this.speed;
    const isIce = Game.selectedMap.slippery;
    const accel = isIce ? 0.14 : 0.65;
    this.vx += (targetVx - this.vx) * accel;
    this.vy += (targetVy - this.vy) * accel;

    if (Math.hypot(this.vx, this.vy) > 0.08) {
      // Tách X và Y để xe trượt mượt dọc theo tường khi chạm góc!
      const nextX = this.x + this.vx;
      if (!this.checkCollisionAt(nextX, this.y, blockingRects)) {
        this.x = nextX;
      } else {
        this.vx = 0;
      }

      const nextY = this.y + this.vy;
      if (!this.checkCollisionAt(this.x, nextY, blockingRects)) {
        this.y = nextY;
      } else {
        this.vy = 0;
      }
    }

    // Đảm bảo không bao giờ kẹt vào mép tường
    this.resolveWallOverlap(blockingRects);

    // Lưu vết bánh xích
    if (Math.hypot(this.vx, this.vy) > 0.6 && Math.random() < 0.35) {
      const ox = Math.cos(this.angle + Math.PI / 2) * (this.height * 0.36);
      const oy = Math.sin(this.angle + Math.PI / 2) * (this.height * 0.36);
      const markColor = Game.selectedMap.theme === 'ice' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(15, 23, 42, 0.22)';
      Game.treadMarks.push({ x: this.x + ox, y: this.y + oy, angle: this.angle, color: markColor, life: 200 });
      Game.treadMarks.push({ x: this.x - ox, y: this.y - oy, angle: this.angle, color: markColor, life: 200 });
      if (Game.treadMarks.length > 220) Game.treadMarks.splice(0, 2);
    }
  }

  castRayDistance(angle, maxDist, blockingRects) {
    const step = 12;
    for (let d = step; d <= maxDist; d += step) {
      const rx = this.x + Math.cos(angle) * d;
      const ry = this.y + Math.sin(angle) * d;
      for (const r of blockingRects) {
        if (rx >= r.x - 4 && rx <= r.x + r.w + 4 && ry >= r.y - 4 && ry <= r.y + r.h + 4) {
          return d;
        }
      }
    }
    return maxDist;
  }

  findClearestAngle(blockingRects, preferredAngle) {
    let bestAngle = preferredAngle;
    let bestScore = -1;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const dist = this.castRayDistance(a, 130, blockingRects);
      // Ưu tiên hướng thoáng và gần với hướng mục tiêu
      let diff = Math.abs(a - preferredAngle);
      while (diff > Math.PI) diff = Math.PI * 2 - diff;
      const score = dist - diff * 18;
      if (score > bestScore) {
        bestScore = score;
        bestAngle = a;
      }
    }
    return bestAngle;
  }

  updateAI(walls, blockingRects) {
    const target = Game.player;
    if (!target || !target.alive) {
      this.speed = 0;
      return;
    }

    // Kiểm tra chống kẹt thông minh (Anti-Stuck Monitor)
    this.stuckFrames++;
    if (this.stuckFrames >= 24) {
      const moved = Math.hypot(this.x - this.lastCheckX, this.y - this.lastCheckY);
      this.lastCheckX = this.x;
      this.lastCheckY = this.y;
      this.stuckFrames = 0;
      if (moved < 6 && this.aiReverseTimer <= 0) {
        this.aiReverseTimer = 18;
        const aimToPlayer = Math.atan2(target.y - this.y, target.x - this.x);
        this.aiTargetAngle = this.findClearestAngle(blockingRects, aimToPlayer + (Math.random() > 0.5 ? 1.4 : -1.4));
      }
    }

    if (this.aiReverseTimer > 0) {
      this.aiReverseTimer--;
      this.speed = -this.maxSpeed * 0.7;
      this.angle += this.turnSpeed * 1.1;
      return;
    }

    this.aiTimer--;

    // Chọn mục tiêu di chuyển (Flag / Powerup / Player)
    let goalX = target.x;
    let goalY = target.y;
    if (Game.mode === 'capture_flag' && Game.flag && Game.flag.carrier === target) {
      goalX = target.x;
      goalY = target.y;
    } else if (Game.powerups.length > 0 && Math.hypot(Game.powerups[0].x - this.x, Game.powerups[0].y - this.y) < 220) {
      goalX = Game.powerups[0].x;
      goalY = Game.powerups[0].y;
    }

    const dx = goalX - this.x;
    const dy = goalY - this.y;
    const distToPlayer = Math.hypot(target.x - this.x, target.y - this.y);
    const angleToPlayer = Math.atan2(target.y - this.y, target.x - this.x);
    const hasClear = this.hasLineOfSight(this.x, this.y, target.x, target.y, walls);

    // 3 tia cảm biến né tường phía trước (Whisker Sensors)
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
        if (frontClear < 50) {
          this.aiTargetAngle = leftClear > rightClear ? this.angle - 1.15 : this.angle + 1.15;
        } else {
          this.aiTargetAngle = this.findClearestAngle(blockingRects, desired);
        }
      }
    }

    // Né vật cản khẩn cấp nếu tường ngay trước mũi
    if (frontClear < 36 && !this.aiShootReady) {
      this.aiTargetAngle = leftClear > rightClear ? this.angle - 1.2 : this.angle + 1.2;
    }

    let angleDiff = this.aiTargetAngle - this.angle;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;

    if (Math.abs(angleDiff) > 0.08) {
      this.angle += Math.sign(angleDiff) * this.turnSpeed;
    }

    if (this.aiShootReady && distToPlayer < 210) {
      this.speed = this.maxSpeed * 0.35; // Giữ khoảng cách đứng ngắm
    } else if (frontClear < 32) {
      this.speed = this.maxSpeed * 0.25;
    } else {
      this.speed = this.maxSpeed * (Math.abs(angleDiff) < 0.7 ? 0.9 : 0.45);
    }

    // Bắn khi ngắm chuẩn hoặc ở độ khó cao bắn đạn nảy thử
    const fireTolerance = Game.botDifficulty === 'hard' ? 0.18 : 0.28;
    if (this.aiShootReady && Math.abs(angleDiff) < fireTolerance && this.reloadTimer <= 0) {
      this.shoot();
    }
  }

  hasLineOfSight(x1, y1, x2, y2, walls) {
    const steps = 16;
    for (let i = 1; i < steps; i++) {
      const cx = x1 + (x2 - x1) * (i / steps);
      const cy = y1 + (y2 - y1) * (i / steps);
      for (const w of walls) {
        if (cx >= w.x && cx <= w.x + w.w && cy >= w.y && cy <= w.y + w.h) return false;
      }
    }
    return true;
  }

  shoot() {
    if (this.reloadTimer > 0 || !this.alive) return;
    this.reloadTimer = this.reloadCooldown;
    const bx = this.x + Math.cos(this.angle) * (this.barrelLen + 2);
    const by = this.y + Math.sin(this.angle) * (this.barrelLen + 2);

    if (this.weapon === WEAPON_TYPES.MISSILE) {
      Game.missiles.push(new HomingMissile(bx, by, this.angle, this));
      playSound('missile');
      triggerHaptic(55);
      Game.screenShake = 5;
      this.consumeAmmo();
    } else if (this.weapon === WEAPON_TYPES.LASER) {
      Game.lasers.push(new LaserBeam(bx, by, this.angle, this));
      playSound('laser');
      triggerHaptic(75);
      Game.screenShake = 8;
      this.consumeAmmo();
    } else if (this.weapon === WEAPON_TYPES.SHOTGUN) {
      for (let i = -2; i <= 2; i++) {
        Game.bullets.push(new Bullet(bx, by, this.angle + i * 0.14, this, this.bulletSpeed));
      }
      playSound('fire');
      triggerHaptic(45);
      Game.screenShake = 6;
      this.consumeAmmo();
    } else if (this.weapon === WEAPON_TYPES.MINE) {
      const mx = this.x - Math.cos(this.angle) * (this.radius + 8);
      const my = this.y - Math.sin(this.angle) * (this.radius + 8);
      Game.mines.push(new ProximityMine(mx, my, this));
      playSound('powerup');
      triggerHaptic(35);
      this.consumeAmmo();
      return;
    } else {
      Game.bullets.push(new Bullet(bx, by, this.angle, this, this.bulletSpeed));
      playSound('fire');
      triggerHaptic(28);
      if (this.weapon === WEAPON_TYPES.TURBO) this.consumeAmmo();
    }

    createMuzzleFlash(bx, by, this.angle);
  }

  consumeAmmo() {
    this.ammoLeft--;
    if (this.ammoLeft <= 0) {
      this.weapon = WEAPON_TYPES.CANNON;
      this.ammoLeft = Infinity;
    }
    if (!this.isEnemy) updateWeaponHUD();
  }

  draw(ctx) {
    if (!this.alive) return;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Đổ bóng hoạt hình
    ctx.save();
    ctx.rotate(this.angle);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.roundRect(-this.width / 2 + 2, -this.height / 2 + 5, this.width, this.height, 8);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.rotate(this.angle);

    // Khiên bong bóng
    if (this.hasShield) {
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 10, 0, Math.PI * 2);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.5;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-8, -8, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.fill();
    }

    // Hào quang Siêu Tốc
    if (this.turboTimer > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Xích xe tăng hoạt hình
    const trackH = 7.5;
    const drawTrack = (oy) => {
      ctx.fillStyle = this.color.track;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.roundRect(-this.width / 2 - 1, oy, this.width + 2, trackH, 3.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = this.color.trackWheel;
      for (let wx = -this.width / 2 + 5; wx <= this.width / 2 - 5; wx += 8) {
        ctx.beginPath();
        ctx.arc(wx, oy + trackH / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawTrack(-this.height / 2 - 1);
    drawTrack(this.height / 2 - trackH + 1);

    // Thân xe tăng bo tròn
    ctx.fillStyle = this.color.body;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(-this.width / 2 + 3, -this.height / 2 + 4, this.width - 6, this.height - 8, 6);
    ctx.fill();
    ctx.stroke();

    // Shading & Highlight
    ctx.fillStyle = this.color.bodyDark;
    ctx.beginPath();
    ctx.roundRect(-this.width / 2 + 3, 1.5, this.width - 6, this.height / 2 - 5.5, [0, 0, 6, 6]);
    ctx.fill();

    ctx.fillStyle = this.color.highlight;
    ctx.beginPath();
    ctx.roundRect(-this.width / 2 + 6, -this.height / 2 + 6, this.width - 12, 3.5, 2);
    ctx.fill();

    // Hoa văn đặc trưng theo chủng loại Bot
    if (this.isEnemy && this.archetypeKey === 'scout') {
      // Vạch sọc tốc độ trắng
      ctx.fillStyle = '#fff';
      ctx.fillRect(-10, -2, 6, 4);
    } else if (this.isEnemy && this.archetypeKey === 'heavy') {
      // Tấm giáp vai dày ở mũi xe
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(this.width / 2 - 8, -this.height / 2 + 5, 5, this.height - 10);
    }

    // Nòng pháo hoạt hình
    const barrelW = this.archetypeKey === 'sniper' ? 7 : 9;
    ctx.fillStyle = this.color.turret;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(0, -barrelW / 2, this.barrelLen, barrelW, 3);
    ctx.fill();
    ctx.stroke();

    // Đầu nòng pháo
    ctx.fillStyle = this.color.turretDark;
    ctx.beginPath();
    ctx.roundRect(this.barrelLen - 4, -barrelW / 2 - 1.5, 5, barrelW + 3, 2);
    ctx.fill();
    ctx.stroke();

    // Tháp pháo tròn
    const domeR = this.archetypeKey === 'heavy' ? 12.5 : 10.5;
    ctx.beginPath();
    ctx.arc(-2, 0, domeR, 0, Math.PI * 2);
    ctx.fillStyle = this.color.turret;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.2;
    ctx.fill();
    ctx.stroke();

    // Nắp cửa hầm
    ctx.beginPath();
    ctx.arc(-2, 0, domeR * 0.52, 0, Math.PI * 2);
    ctx.fillStyle = this.color.turretDark;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.fill();
    ctx.stroke();

    // Mắt sáng hoạt hình
    ctx.beginPath();
    ctx.arc(-4.5, -2.5, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();

    ctx.restore();

    // Hiển thị thanh máu mini cho Bot Giáp Nặng (2 HP) hoặc Cờ CTF không xoay theo xe
    if (this.isEnemy && this.maxHp > 1) {
      const barW = 28;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-barW / 2 - 1, -this.radius - 13, barW + 2, 6);
      for (let h = 0; h < this.maxHp; h++) {
        ctx.fillStyle = h < this.hp ? '#facc15' : '#475569';
        ctx.fillRect(-barW / 2 + h * (barW / this.maxHp), -this.radius - 12, barW / this.maxHp - 1, 4);
      }
    }

    if (this.hasFlag) {
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🚩', 0, -this.radius - 10);
    }

    ctx.restore();
  }
}

// ==========================================
// 7. VẬT THỂ TƯƠNG TÁC: THÙNG GỖ & THÙNG NỔ TNT
// ==========================================
class DestructibleCrate {
  constructor(x, y, isExplosive = false) {
    this.x = x;
    this.y = y;
    this.size = 28;
    this.isExplosive = isExplosive;
    this.hp = isExplosive ? 1 : 2;
  }

  takeDamage() {
    this.hp--;
    createSparks(this.x, this.y, 8);
    if (this.hp <= 0) {
      if (this.isExplosive) {
        // Nổ TNT gây sát thương diện rộng!
        createExplosion(this.x, this.y, 42);
        playSound('explode');
        triggerHaptic(110);
        Game.screenShake = 14;
        addFloatingText(this.x, this.y - 12, '💥 BÙM!', '#f97316');

        const allTanks = [Game.player, ...Game.enemies];
        for (const t of allTanks) {
          if (t && t.alive && Math.hypot(t.x - this.x, t.y - this.y) < 88) {
            damageTank(t);
          }
        }
      } else {
        // Thùng gỗ vỡ -> có cơ hội rơi ra hòm vũ khí
        createSparks(this.x, this.y, 14);
        playSound('bounce');
        if (Math.random() < 0.65) {
          const types = [WEAPON_TYPES.MISSILE, WEAPON_TYPES.LASER, WEAPON_TYPES.SHOTGUN, WEAPON_TYPES.SHIELD, WEAPON_TYPES.TURBO, WEAPON_TYPES.MINE];
          const type = types[Math.floor(Math.random() * types.length)];
          Game.powerups.push(new PowerupBox(this.x, this.y, type));
        }
      }
      return true;
    }
    return false;
  }

  draw(ctx) {
    if (this.hp <= 0) return;
    ctx.save();
    ctx.translate(this.x, this.y);

    // Đổ bóng
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(-this.size / 2 + 3, -this.size / 2 + 4, this.size, this.size);

    if (this.isExplosive) {
      // Thùng TNT Đỏ hoạt hình
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-this.size / 2 + 2, -6, this.size - 4, 12);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TNT', 0, 0.5);
    } else {
      // Thùng gỗ hoạt hình
      ctx.fillStyle = this.hp === 2 ? '#d97706' : '#b45309';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, 4);
      ctx.fill();
      ctx.stroke();

      // Thanh chéo thùng gỗ
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-this.size / 2 + 4, -this.size / 2 + 4);
      ctx.lineTo(this.size / 2 - 4, this.size / 2 - 4);
      ctx.moveTo(this.size / 2 - 4, -this.size / 2 + 4);
      ctx.lineTo(-this.size / 2 + 4, this.size / 2 - 4);
      ctx.stroke();
    }
    ctx.restore();
  }
}

// ==========================================
// 8. ĐẠN, TÊN LỬA, LASER & MÌN
// ==========================================
class Bullet {
  constructor(x, y, angle, owner, speed = 5.0) {
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.radius = 4.5;
    this.owner = owner;
    this.bounces = 5;
    this.life = 340;
    this.safeFrames = 5; // Tránh tự bắn dính chính xe vừa bắn ở frame đầu
  }

  update(walls, crates) {
    this.life--;
    if (this.safeFrames > 0) this.safeFrames--;
    if (this.life <= 0) return false;

    this.x += this.vx;
    this.y += this.vy;

    // Kiểm tra bắn trúng thùng gỗ / TNT
    for (const c of crates) {
      if (c.hp > 0 && circleIntersectsRect(this.x, this.y, this.radius, { x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size })) {
        c.takeDamage();
        return false;
      }
    }

    // Nảy tường
    for (const w of walls) {
      if (this.x + this.radius > w.x && this.x - this.radius < w.x + w.w &&
          this.y + this.radius > w.y && this.y - this.radius < w.y + w.h) {
        const oL = Math.abs(this.x + this.radius - w.x);
        const oR = Math.abs(w.x + w.w - (this.x - this.radius));
        const oT = Math.abs(this.y + this.radius - w.y);
        const oB = Math.abs(w.y + w.h - (this.y - this.radius));
        const minO = Math.min(oL, oR, oT, oB);

        if (minO === oL || minO === oR) this.vx = -this.vx;
        else this.vy = -this.vy;

        this.bounces--;
        playSound('bounce');
        createSparks(this.x, this.y, 4);
        if (this.bounces <= 0) return false;
        break;
      }
    }

    return checkHitTank(this.x, this.y, this.radius, this.safeFrames > 0 ? this.owner : null);
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
  }
}

class HomingMissile {
  constructor(x, y, angle, owner) {
    this.x = x; this.y = y; this.angle = angle;
    this.speed = 3.8; this.owner = owner; this.life = 240;
  }

  update(walls, crates) {
    this.life--;
    if (this.life <= 0) { createExplosion(this.x, this.y); return false; }

    const targets = (this.owner.isEnemy ? [Game.player] : Game.enemies).filter(t => t && t.alive);
    if (targets.length > 0) {
      let nearest = targets[0];
      let minD = Math.hypot(nearest.x - this.x, nearest.y - this.y);
      for (const t of targets) {
        const d = Math.hypot(t.x - this.x, t.y - this.y);
        if (d < minD) { minD = d; nearest = t; }
      }
      const targetAngle = Math.atan2(nearest.y - this.y, nearest.x - this.x);
      let diff = targetAngle - this.angle;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      this.angle += Math.sign(diff) * 0.06;
    }

    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;

    if (Math.random() < 0.7) {
      Game.particles.push({
        x: this.x - Math.cos(this.angle) * 10,
        y: this.y - Math.sin(this.angle) * 10,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
        size: 3.5 + Math.random() * 2, color: '#fb923c', life: 16
      });
    }

    for (const c of crates) {
      if (c.hp > 0 && circleIntersectsRect(this.x, this.y, 6, { x: c.x - c.size / 2, y: c.y - c.size / 2, w: c.size, h: c.size })) {
        c.takeDamage();
        createExplosion(this.x, this.y);
        return false;
      }
    }
    for (const w of walls) {
      if (this.x >= w.x && this.x <= w.x + w.w && this.y >= w.y && this.y <= w.y + w.h) {
        createExplosion(this.x, this.y); playSound('explode'); Game.screenShake = 6;
        return false;
      }
    }
    return checkHitTank(this.x, this.y, 6, this.owner);
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillStyle = '#f43f5e';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-8, -4, 16, 8, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(8, -4); ctx.lineTo(14, 0); ctx.lineTo(8, 4); ctx.fill();
    ctx.restore();
  }
}

class LaserBeam {
  constructor(x, y, angle, owner) {
    this.startX = x; this.startY = y;
    this.endX = x + Math.cos(angle) * 1200;
    this.endY = y + Math.sin(angle) * 1200;
    this.owner = owner; this.life = 16;

    for (const c of Game.crates) {
      if (c.hp > 0 && distToSegment({ x: c.x, y: c.y }, { x: this.startX, y: this.startY }, { x: this.endX, y: this.endY }) < c.size * 0.6) {
        c.takeDamage();
      }
    }
    const allTanks = [Game.player, ...Game.enemies];
    for (const tank of allTanks) {
      if (!tank || !tank.alive || tank === this.owner) continue;
      if (distToSegment({ x: tank.x, y: tank.y }, { x: this.startX, y: this.startY }, { x: this.endX, y: this.endY }) < tank.radius + 7) {
        damageTank(tank);
      }
    }
  }
  update() { this.life--; return this.life > 0; }
  draw(ctx) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.startX, this.startY);
    ctx.lineTo(this.endX, this.endY);
    ctx.strokeStyle = `rgba(56, 189, 248, ${this.life / 16})`;
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
}

class ProximityMine {
  constructor(x, y, owner) {
    this.x = x; this.y = y; this.owner = owner; this.armTimer = 45;
  }
  update() {
    if (this.armTimer > 0) { this.armTimer--; return true; }
    const allTanks = [Game.player, ...Game.enemies];
    for (const t of allTanks) {
      if (!t || !t.alive) continue;
      if (t === this.owner && this.armTimer > -30) continue;
      if (Math.hypot(t.x - this.x, t.y - this.y) < t.radius + 12) {
        createExplosion(this.x, this.y, 34);
        playSound('explode');
        Game.screenShake = 10;
        damageTank(t);
        return false;
      }
    }
    if (this.armTimer > -40) this.armTimer--;
    return true;
  }
  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Đèn chớp báo mìn
    const blink = Math.floor(Date.now() / 180) % 2 === 0;
    ctx.fillStyle = this.armTimer > 0 ? '#facc15' : (blink ? '#ef4444' : '#7f1d1d');
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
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
  const allTanks = [Game.player, ...Game.enemies];
  for (const t of allTanks) {
    if (!t || !t.alive || t === ignoreOwner) continue;
    if (Math.hypot(x - t.x, y - t.y) < t.radius + radius) {
      damageTank(t);
      return false;
    }
  }
  return true;
}

function damageTank(tank) {
  if (!tank.alive) return;
  if (tank.hasShield) {
    tank.hasShield = false;
    createSparks(tank.x, tank.y, 16);
    playSound('bounce');
    addFloatingText(tank.x, tank.y - 20, '🛡️ VỠ KHIÊN!', '#38bdf8');
    return;
  }

  tank.hp--;
  if (tank.hp > 0) {
    createSparks(tank.x, tank.y, 14);
    playSound('armor');
    Game.screenShake = 5;
    addFloatingText(tank.x, tank.y - 20, '💥 GIÁP NỨT!', '#facc15');
    return;
  }

  destroyTank(tank);
}

function destroyTank(tank) {
  tank.alive = false;
  createExplosion(tank.x, tank.y);
  playSound('explode');
  triggerHaptic(110);
  Game.screenShake = 12;

  if (tank.hasFlag && Game.flag) {
    Game.flag.carrier = null;
    Game.flag.x = Game.selectedMap.flagSpawn.x;
    Game.flag.y = Game.selectedMap.flagSpawn.y;
    updateFlagHUD();
  }

  if (tank === Game.player) {
    addFloatingText(tank.x, tank.y - 16, '💥 TOANG RỒI!', '#f43f5e');
    endGame(false, 'Xe tăng của bạn đã bị hạ gục!');
  } else {
    const pts = tank.archetypeKey === 'heavy' ? 200 : 100;
    Game.score += pts;
    document.getElementById('scorePlayer').textContent = Game.score;
    addFloatingText(tank.x, tank.y - 18, `+${pts} 💥`, '#22c55e');
    checkGameStatus();
  }
}

// ==========================================
// 9. THÙNG VŨ KHÍ, CỜ & HIỆU ỨNG HOẠT HÌNH
// ==========================================
class PowerupBox {
  constructor(x, y, type) {
    this.x = x; this.y = y; this.type = type; this.size = 24;
  }
  update() {
    const allTanks = [Game.player, ...Game.enemies];
    for (const t of allTanks) {
      if (!t || !t.alive) continue;
      if (Math.hypot(this.x - t.x, this.y - t.y) < t.radius + this.size / 2) {
        t.equipWeapon(this.type);
        return false;
      }
    }
    return true;
  }
  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    const pulse = 1 + Math.sin(Date.now() / 160) * 0.1;
    ctx.scale(pulse, pulse);

    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.type.icon, 0, 1);
    ctx.restore();
  }
}

function spawnRandomPowerup(walls, crates) {
  if (Game.powerups.length >= 3) return;
  const types = [WEAPON_TYPES.MISSILE, WEAPON_TYPES.LASER, WEAPON_TYPES.SHOTGUN, WEAPON_TYPES.SHIELD, WEAPON_TYPES.TURBO, WEAPON_TYPES.MINE];
  const type = types[Math.floor(Math.random() * types.length)];

  for (let attempt = 0; attempt < 25; attempt++) {
    const rx = 50 + Math.random() * (CANVAS_W - 100);
    const ry = 50 + Math.random() * (CANVAS_H - 100);
    if (isPositionSafe(rx, ry, 18, walls, crates, [], 0, null, 0)) {
      Game.powerups.push(new PowerupBox(rx, ry, type));
      break;
    }
  }
}

class Flag {
  constructor(x, y) { this.x = x; this.y = y; this.radius = 16; this.carrier = null; }
  update() {
    if (this.carrier) {
      this.x = this.carrier.x; this.y = this.carrier.y;
      if (this.carrier === Game.player) {
        const base = Game.selectedMap.playerBase;
        if (Math.hypot(this.x - base.x, this.y - base.y) < base.r) {
          endGame(true, 'XUẤT SẮC! BẠN ĐÃ CƯỚP CỜ THÀNH CÔNG!');
        }
      }
    } else {
      const all = [Game.player, ...Game.enemies];
      for (const t of all) {
        if (!t || !t.alive) continue;
        if (Math.hypot(this.x - t.x, this.y - t.y) < this.radius + t.radius) {
          this.carrier = t; t.hasFlag = true;
          playSound('powerup');
          addFloatingText(t.x, t.y - 22, '🚩 CƯỚP CỜ!', '#facc15');
          updateFlagHUD();
          break;
        }
      }
    }
  }
  draw(ctx) {
    if (this.carrier) return;
    ctx.save();
    const bob = Math.sin(Date.now() / 220) * 3;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 20, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
    ctx.fill();
    ctx.font = '26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🚩', this.x, this.y + bob);
    ctx.restore();
  }
}

function addFloatingText(x, y, text, color = '#fff') {
  Game.floatingTexts.push({ x, y, text, color, life: 45 });
}

function createExplosion(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 5;
    Game.particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      size: 4 + Math.random() * 6,
      color: ['#f43f5e', '#f97316', '#facc15', '#334155'][Math.floor(Math.random() * 4)],
      life: 28 + Math.random() * 18
    });
  }
}

function createSparks(x, y, count = 4) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3;
    Game.particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      size: 2.5, color: '#fde047', life: 13
    });
  }
}

function createMuzzleFlash(x, y, angle) {
  for (let i = 0; i < 6; i++) {
    const sp = (Math.random() - 0.5) * 0.5;
    Game.particles.push({
      x, y, vx: Math.cos(angle + sp) * 3, vy: Math.sin(angle + sp) * 3,
      size: 3.5, color: '#fb923c', life: 8
    });
  }
}

function initAmbientParticles(theme) {
  Game.ambientParticles = [];
  if (theme === 'ice') {
    for (let i = 0; i < 28; i++) {
      Game.ambientParticles.push({
        x: Math.random() * CANVAS_W, y: Math.random() * CANVAS_H,
        vx: -0.3 + Math.random() * 0.6, vy: 0.5 + Math.random() * 0.9,
        size: 2 + Math.random() * 2.5, color: 'rgba(255,255,255,0.85)'
      });
    }
  } else if (theme === 'volcano') {
    for (let i = 0; i < 24; i++) {
      Game.ambientParticles.push({
        x: Math.random() * CANVAS_W, y: Math.random() * CANVAS_H,
        vx: -0.4 + Math.random() * 0.8, vy: -0.6 - Math.random() * 0.9,
        size: 1.8 + Math.random() * 2.5, color: Math.random() > 0.4 ? 'rgba(251, 146, 60, 0.85)' : 'rgba(250, 204, 21, 0.8)'
      });
    }
  }
}

// ==========================================
// 10. KHỞI TẠO TRẬN ĐẤU (SAFE SPAWNS!)
// ==========================================
function startMatch() {
  Game.over = false;
  Game.bullets = [];
  Game.missiles = [];
  Game.lasers = [];
  Game.mines = [];
  Game.crates = [];
  Game.particles = [];
  Game.floatingTexts = [];
  Game.powerups = [];
  Game.treadMarks = [];
  document.getElementById('gameResultBanner').style.display = 'none';

  const map = Game.selectedMap;
  getGroundCanvas(map);
  initAmbientParticles(map.theme);

  // 1. Spawn Người chơi ở vị trí an toàn
  const pSpawn = findSafeSpawn([map.playerSpawn], 16, map.walls, [], [], null);
  Game.player = new Tank(pSpawn.x, pSpawn.y, map.playerSpawn.angle, false, TANK_COLORS.player);

  // 2. Spawn Đội quân Bot đa dạng & ĐẢM BẢO KHÔNG KẸT TƯỜNG
  Game.enemies = [];
  const enemyColorKeys = ['enemy1', 'enemy2', 'enemy3', 'enemy4', 'enemy5'];
  const archPool = Game.botDifficulty === 'easy'
    ? ['standard', 'standard', 'scout']
    : (Game.botDifficulty === 'hard'
      ? ['heavy', 'sniper', 'scout', 'heavy', 'sniper', 'standard']
      : ['standard', 'scout', 'heavy', 'sniper', 'standard', 'scout']);

  for (let i = 0; i < Game.enemyCount; i++) {
    const archKey = archPool[i % archPool.length];
    const archRadius = BOT_ARCHETYPES[archKey].radius;
    const sp = findSafeSpawn(map.enemySpawns, archRadius, map.walls, Game.crates, Game.enemies, Game.player);
    const color = TANK_COLORS[enemyColorKeys[i % enemyColorKeys.length]];
    const bot = new Tank(sp.x, sp.y, sp.angle, true, color, archKey);

    if (Game.botDifficulty === 'easy') bot.baseMaxSpeed *= 0.82;
    if (Game.botDifficulty === 'hard') bot.baseMaxSpeed *= 1.12;
    Game.enemies.push(bot);
  }

  // 3. Spawn Thùng gỗ phá hủy & Thùng TNT tương tác ở vùng trống an toàn
  if (Game.enableCrates) {
    const allTanks = [Game.player, ...Game.enemies];
    const targetCrates = 6;
    for (let i = 0; i < targetCrates; i++) {
      for (let tries = 0; tries < 25; tries++) {
        const cx = 80 + Math.random() * (CANVAS_W - 160);
        const cy = 65 + Math.random() * (CANVAS_H - 130);
        if (isPositionSafe(cx, cy, 20, map.walls, Game.crates, allTanks, 68, null, 0)) {
          const isTNT = map.theme === 'volcano' ? (i % 2 === 0) : (i % 3 === 0);
          Game.crates.push(new DestructibleCrate(cx, cy, isTNT));
          break;
        }
      }
    }
  }

  // 4. Cờ CTF
  if (Game.mode === 'capture_flag') {
    Game.flag = new Flag(map.flagSpawn.x, map.flagSpawn.y);
    document.getElementById('flagStatusBox').style.display = 'flex';
    document.getElementById('hudGameMode').textContent = 'CƯỚP CỜ';
  } else {
    Game.flag = null;
    document.getElementById('flagStatusBox').style.display = 'none';
    document.getElementById('hudGameMode').textContent = 'SINH TỒN';
  }

  document.getElementById('hudMapName').textContent = map.shortName;
  updateEnemyCountHUD();
  updateWeaponHUD();
  updateFlagHUD();
}

function updateWeaponHUD() {
  const p = Game.player;
  const icon = document.getElementById('hudWeaponIcon');
  const name = document.getElementById('hudWeaponName');
  if (!p) return;
  icon.textContent = p.weapon.icon;
  name.textContent = p.weapon === WEAPON_TYPES.CANNON ? 'ĐẠN THƯỜNG' : `${p.weapon.name} (${p.ammoLeft})`;
}

function updateEnemyCountHUD() {
  document.getElementById('enemyCountDisplay').textContent = Game.enemies.filter(e => e.alive).length;
}

function updateFlagHUD() {
  const box = document.getElementById('flagStatusText');
  if (!Game.flag) return;
  if (!Game.flag.carrier) box.textContent = 'Cờ: Căn cứ địch';
  else if (Game.flag.carrier === Game.player) box.textContent = 'Bạn giữ cờ!';
  else box.textContent = 'Địch giữ cờ!';
}

function checkGameStatus() {
  updateEnemyCountHUD();
  const alive = Game.enemies.filter(e => e.alive).length;
  if (alive === 0 && Game.mode === 'deathmatch') {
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
// 11. GAME LOOP 60FPS
// ==========================================
let lastPowerupSpawnTime = 0;

function gameLoop(time) {
  requestAnimationFrame(gameLoop);

  if (time - lastPowerupSpawnTime > 8500) {
    lastPowerupSpawnTime = time;
    spawnRandomPowerup(Game.selectedMap.walls, Game.crates);
  }

  const ctx = Game.ctx;
  const map = Game.selectedMap;
  const walls = map.walls;

  ctx.save();
  if (Game.screenShake > 0) {
    ctx.translate((Math.random() - 0.5) * Game.screenShake, (Math.random() - 0.5) * Game.screenShake);
    Game.screenShake *= 0.86;
    if (Game.screenShake < 0.5) Game.screenShake = 0;
  }

  // 0. Vẽ nền đất hoạt hình theo Map (Sắt / Đất / Băng / Núi lửa)
  ctx.drawImage(getGroundCanvas(map), 0, 0);

  // Vết bánh xích
  for (let i = Game.treadMarks.length - 1; i >= 0; i--) {
    const t = Game.treadMarks[i];
    t.life--;
    if (t.life <= 0) { Game.treadMarks.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.rotate(t.angle);
    ctx.fillStyle = t.color;
    ctx.fillRect(-2, -3, 4, 6);
    ctx.restore();
  }

  // Căn cứ CTF
  if (Game.mode === 'capture_flag') {
    const b = map.playerBase;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
  }

  // Thùng gỗ & TNT
  for (const c of Game.crates) c.draw(ctx);

  // Mìn nổ
  for (let i = Game.mines.length - 1; i >= 0; i--) {
    if (!Game.mines[i].update()) Game.mines.splice(i, 1);
    else Game.mines[i].draw(ctx);
  }

  // Người chơi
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
    p.draw(ctx);
  }

  // Bot địch
  for (const e of Game.enemies) {
    e.update(walls, Game.crates);
    e.draw(ctx);
  }

  // Hòm vũ khí
  for (let i = Game.powerups.length - 1; i >= 0; i--) {
    if (!Game.powerups[i].update()) Game.powerups.splice(i, 1);
    else Game.powerups[i].draw(ctx);
  }

  // Cờ CTF
  if (Game.flag) { Game.flag.update(); Game.flag.draw(ctx); }

  // Đạn & Tên lửa & Laser
  for (let i = Game.bullets.length - 1; i >= 0; i--) {
    if (!Game.bullets[i].update(walls, Game.crates)) Game.bullets.splice(i, 1);
    else Game.bullets[i].draw(ctx);
  }
  for (let i = Game.missiles.length - 1; i >= 0; i--) {
    if (!Game.missiles[i].update(walls, Game.crates)) Game.missiles.splice(i, 1);
    else Game.missiles[i].draw(ctx);
  }
  for (let i = Game.lasers.length - 1; i >= 0; i--) {
    if (!Game.lasers[i].update()) Game.lasers.splice(i, 1);
    else Game.lasers[i].draw(ctx);
  }

  // Hạt nổ
  for (let i = Game.particles.length - 1; i >= 0; i--) {
    const pt = Game.particles[i];
    pt.x += pt.vx; pt.y += pt.vy; pt.life--;
    if (pt.life <= 0) Game.particles.splice(i, 1);
    else {
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fillStyle = pt.color; ctx.fill();
    }
  }

  // Tường theo chủ đề địa hình
  for (const w of walls) drawThemedWall(ctx, w, map.theme);

  // Hạt môi trường (Tuyết rơi / Tàn lửa núi lửa)
  for (const ap of Game.ambientParticles) {
    ap.x += ap.vx; ap.y += ap.vy;
    if (ap.y > CANVAS_H) ap.y = 0;
    if (ap.y < 0) ap.y = CANVAS_H;
    if (ap.x > CANVAS_W) ap.x = 0;
    if (ap.x < 0) ap.x = CANVAS_W;
    ctx.beginPath();
    ctx.arc(ap.x, ap.y, ap.size, 0, Math.PI * 2);
    ctx.fillStyle = ap.color;
    ctx.fill();
  }

  // Chữ nổi hoạt hình (+100, GIÁP NỨT, CƯỚP CỜ)
  for (let i = Game.floatingTexts.length - 1; i >= 0; i--) {
    const ft = Game.floatingTexts[i];
    ft.y -= 0.7; ft.life--;
    if (ft.life <= 0) { Game.floatingTexts.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = Math.min(1, ft.life / 15);
    ctx.font = '800 14px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#0f172a';
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  ctx.restore();
}

// ==========================================
// 12. ĐIỀU KHIỂN ANDROID JOYSTICK & BÀN PHÍM
// ==========================================
function setupControls() {
  const zone = document.getElementById('joystickZone');
  const base = document.getElementById('joystickBase');
  const stick = document.getElementById('joystickStick');
  const fireBtn = document.getElementById('touchFireBtn');
  const dashBtn = document.getElementById('touchDashBtn');

  let touchId = null;
  const maxRadius = 40;

  const handleTouch = (touch) => {
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = touch.clientX - cx;
    const dy = touch.clientY - cy;
    const dist = Math.hypot(dx, dy);

    Game.joystick.active = true;
    Game.joystick.angle = Math.atan2(dy, dx);
    Game.joystick.power = Math.min(1, dist / maxRadius);

    const clamped = Math.min(dist, maxRadius);
    stick.style.transform = `translate(${Math.cos(Game.joystick.angle) * clamped}px, ${Math.sin(Game.joystick.angle) * clamped}px)`;
  };

  zone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (touchId === null) {
      touchId = e.changedTouches[0].identifier;
      handleTouch(e.changedTouches[0]);
    }
  }, { passive: false });

  zone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchId) {
        handleTouch(e.changedTouches[i]);
        break;
      }
    }
  }, { passive: false });

  const resetStick = (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchId) {
        touchId = null;
        Game.joystick.active = false;
        Game.joystick.power = 0;
        stick.style.transform = 'translate(0px, 0px)';
        break;
      }
    }
  };
  zone.addEventListener('touchend', resetStick);
  zone.addEventListener('touchcancel', resetStick);

  fireBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    Game.keys.fire = true;
    if (Game.player) Game.player.shoot();
  }, { passive: false });
  fireBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    Game.keys.fire = false;
  }, { passive: false });
  fireBtn.addEventListener('mousedown', () => { if (Game.player) Game.player.shoot(); });

  dashBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (Game.player) Game.player.triggerDash();
  }, { passive: false });
  dashBtn.addEventListener('click', () => { if (Game.player) Game.player.triggerDash(); });

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') Game.keys.up = true;
    if (k === 'arrowdown' || k === 's') Game.keys.down = true;
    if (k === 'arrowleft' || k === 'a') Game.keys.left = true;
    if (k === 'arrowright' || k === 'd') Game.keys.right = true;
    if (k === ' ' || k === 'j') { Game.keys.fire = true; e.preventDefault(); }
    if (k === 'shift' || k === 'k') { if (Game.player) Game.player.triggerDash(); }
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

function setupModals() {
  const modal = document.getElementById('settingsModal');
  document.getElementById('btnSettings').addEventListener('click', () => modal.classList.add('active'));
  document.getElementById('btnCloseSettings').addEventListener('click', () => modal.classList.remove('active'));
  document.getElementById('btnRestartQuick').addEventListener('click', startMatch);
  document.getElementById('btnPlayAgain').addEventListener('click', startMatch);
  document.getElementById('btnChangeSettings').addEventListener('click', () => {
    document.getElementById('gameResultBanner').style.display = 'none';
    modal.classList.add('active');
  });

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
  setupControls();
  setupModals();
  startMatch();
  requestAnimationFrame(gameLoop);
});
