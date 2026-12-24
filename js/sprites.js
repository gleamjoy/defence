/* Blueprint-faithful Canvas 2D Sprite & Stage Renderers + HUD SVG Icons */
window.Sprites = (() => {
  /* =========================================================
   * 1. HUD SVG ICONS (directly matching Blueprint 2 drawings)
   * ========================================================= */
  const ICONS = {
    // Curved sword/blade (Blueprint 2: 무기 middle-right)
    sword: `<svg viewBox="0 0 40 40" fill="none">
      <path d="M22 6 C29 10 29 19 25 25 L19 25 C21 19 22 13 22 6 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/>
      <rect x="13" y="24" width="16" height="3.2" rx="1.4" fill="#a78bfa" stroke="#4c1d95" stroke-width="1"/>
      <rect x="19" y="27" width="4" height="8" rx="1.2" fill="#475569"/>
      <circle cx="21" cy="35.5" r="2.2" fill="#cbd5e1"/>
    </svg>`,

    // Rune Kite Shield with center triangle & 4 diamonds (Blueprint 2: 무기 middle-left)
    shield: `<svg viewBox="0 0 40 40" fill="none">
      <path d="M9 7 L31 7 L29 22 L20 34 L11 22 Z" fill="#334155" stroke="#cbd5e1" stroke-width="2"/>
      <polygon points="20,14 24.5,21.5 15.5,21.5" fill="#a78bfa" stroke="#ede9fe" stroke-width="1"/>
      <polygon points="14,11 16,13.5 14,16 12,13.5" fill="#38bdf8"/>
      <polygon points="26,11 28,13.5 26,16 24,13.5" fill="#38bdf8"/>
      <polygon points="15.5,23.5 17.5,26 15.5,28.5 13.5,26" fill="#38bdf8"/>
      <polygon points="24.5,23.5 26.5,26 24.5,28.5 22.5,26" fill="#38bdf8"/>
    </svg>`,

    // Spear (Blueprint 2: 무기 bottom)
    spear: `<svg viewBox="0 0 40 40" fill="none">
      <line x1="9" y1="33" x2="26" y2="16" stroke="#b45309" stroke-width="3.6" stroke-linecap="round"/>
      <polygon points="33,7 29,19 21,11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
    </svg>`,

    // Bow & Quiver with 2 arrows (Blueprint 2: 무기 top-right)
    bow: `<svg viewBox="0 0 40 40" fill="none">
      <path d="M12 7 C24 10 24 30 12 33" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <line x1="12" y1="7" x2="12" y2="33" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="26" y="14" width="6" height="18" rx="1.5" fill="#92400e" stroke="#f59e0b" stroke-width="1.2"/>
      <line x1="27.5" y1="14" x2="25.5" y2="8" stroke="#e2e8f0" stroke-width="1.6"/>
      <polygon points="25,6 28,9.5 23.5,9.5" fill="#cbd5e1"/>
      <line x1="30.5" y1="14" x2="32.5" y2="8" stroke="#e2e8f0" stroke-width="1.6"/>
      <polygon points="33,6 34.5,9.5 30,9.5" fill="#cbd5e1"/>
    </svg>`,

    // Kunai with triangular blade, wrapped handle & ring pommel (Blueprint 2: 무기 top-left)
    kunai: `<svg viewBox="0 0 40 40" fill="none">
      <polygon points="20,4 28,20 12,20" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
      <rect x="17.5" y="20" width="5" height="9" fill="#475569" stroke="#e2e8f0" stroke-width="1"/>
      <line x1="17.5" y1="23" x2="22.5" y2="23" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="17.5" y1="26" x2="22.5" y2="26" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="20" cy="33" r="3.6" stroke="#cbd5e1" stroke-width="2.2"/>
    </svg>`,

    // Flamethrower with red fuel tank & roaring flame jet
    flamethrower: `<svg viewBox="0 0 40 40" fill="none">
      <rect x="5" y="22" width="10" height="7" rx="3" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/>
      <rect x="7" y="15" width="16" height="6.5" rx="2" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
      <rect x="22" y="16.2" width="5" height="4" rx="1" fill="#94a3b8"/>
      <path d="M27 18 C31 12 37 14 36 18 C37 22 31 24 27 18 Z" fill="#f97316"/>
      <path d="M28 18 C31 15 34 16 33.5 18 C34 20 31 21 28 18 Z" fill="#fef08a"/>
    </svg>`,

    // Heavy Medieval Warhammer
    hammer: `<svg viewBox="0 0 40 40" fill="none">
      <line x1="11" y1="34" x2="25" y2="14" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
      <g transform="rotate(-35 25 14)">
        <rect x="16" y="7" width="19" height="12" rx="2.2" fill="#64748b" stroke="#e2e8f0" stroke-width="1.6"/>
        <rect x="23" y="7" width="5" height="12" fill="#f59e0b" opacity="0.85"/>
        <line x1="19" y1="9" x2="19" y2="17" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="32" y1="9" x2="32" y2="17" stroke="#cbd5e1" stroke-width="1.2"/>
      </g>
    </svg>`,

    // Rotary Multi-Barrel Gatling Gun
    gatling: `<svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="16" width="11" height="10" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/>
      <rect x="7" y="25" width="7" height="7" rx="1.5" fill="#b45309" stroke="#f59e0b" stroke-width="1.1"/>
      <line x1="15" y1="17.5" x2="33" y2="17.5" stroke="#cbd5e1" stroke-width="2.2"/>
      <line x1="15" y1="21" x2="33" y2="21" stroke="#94a3b8" stroke-width="2.2"/>
      <line x1="15" y1="24.5" x2="33" y2="24.5" stroke="#cbd5e1" stroke-width="2.2"/>
      <rect x="21" y="15.5" width="2.8" height="11" rx="0.8" fill="#475569" stroke="#e2e8f0" stroke-width="0.9"/>
      <rect x="29" y="15.5" width="2.8" height="11" rx="0.8" fill="#475569" stroke="#e2e8f0" stroke-width="0.9"/>
      <polygon points="34,21 39,17 37,21 39,25" fill="#fde047"/>
    </svg>`,

    // Sci-Fi Piercing Laser Gun
    laser: `<svg viewBox="0 0 40 40" fill="none">
      <path d="M5 18 L24 16 L27 20 L24 24 L12 24 L9 30 L5 30 L7 23 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.4"/>
      <rect x="11" y="18.2" width="9" height="3.6" rx="1.5" fill="#22d3ee"/>
      <line x1="27" y1="20" x2="38" y2="20" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
      <line x1="27" y1="20" x2="38" y2="20" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="27" cy="20" r="2.4" fill="#67e8f9"/>
    </svg>`,

    // Heavy Armored Power Gauntlet Fist
    gauntlet: `<svg viewBox="0 0 40 40" fill="none">
      <rect x="11" y="24" width="18" height="10" rx="2.5" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
      <rect x="9" y="11" width="22" height="15" rx="4" fill="#d97706" stroke="#fde047" stroke-width="1.6"/>
      <line x1="15" y1="11" x2="15" y2="20" stroke="#78350f" stroke-width="1.5"/>
      <line x1="20" y1="11" x2="20" y2="20" stroke="#78350f" stroke-width="1.5"/>
      <line x1="25" y1="11" x2="25" y2="20" stroke="#78350f" stroke-width="1.5"/>
      <path d="M10 21 L18 21 L18 25 L10 25 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1"/>
      <circle cx="12.5" cy="14" r="1.4" fill="#fef08a"/>
      <circle cx="17.5" cy="14" r="1.4" fill="#fef08a"/>
      <circle cx="22.5" cy="14" r="1.4" fill="#fef08a"/>
      <circle cx="27.5" cy="14" r="1.4" fill="#fef08a"/>
    </svg>`,

    // Arrow Turret on 2 legs with quiver & front bow (Blueprint 2: 화살 터렛)
    arrowTurret: `<svg viewBox="0 0 40 40" fill="none">
      <polygon points="15,11 27,23 15,25" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>
      <path d="M27 11 C34 13 34 22 27 24" stroke="#f59e0b" stroke-width="2.4" fill="none"/>
      <line x1="27" y1="11" x2="27" y2="24" stroke="#e2e8f0" stroke-width="1.2"/>
      <rect x="9" y="15" width="5" height="9" rx="1.5" fill="#92400e"/>
      <line x1="10.5" y1="15" x2="9" y2="9" stroke="#e2e8f0" stroke-width="1.4"/>
      <line x1="13" y1="15" x2="13.5" y2="8" stroke="#e2e8f0" stroke-width="1.4"/>
      <path d="M16 25 L13 35 M23 24 L26 35" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    // Twin-barrel Cannon on round pedestal with top fuse (Blueprint 2: 대포)
    cannonTurret: `<svg viewBox="0 0 40 40" fill="none">
      <ellipse cx="18" cy="33" rx="10" ry="3.4" fill="#475569" stroke="#94a3b8" stroke-width="1.4"/>
      <rect x="12" y="14" width="11" height="17" rx="2" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="23" y="16" width="12" height="4.8" rx="1.2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
      <rect x="23" y="23" width="12" height="4.8" rx="1.2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
      <path d="M17 14 C16 9 13 7 11 6" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="10.5" cy="5.8" r="2.2" fill="#fde047"/>
    </svg>`,

    // Pineapple Grenade with pin ring (Blueprint 2: 폭탄 / 수류탄)
    grenade: `<svg viewBox="0 0 40 40" fill="none">
      <circle cx="25" cy="10" r="3" stroke="#cbd5e1" stroke-width="1.8"/>
      <rect x="17" y="9" width="6" height="4" rx="1" fill="#64748b"/>
      <path d="M20 13 C26 13 28 19 27 26 C26 31 23 35 20 36 C17 35 14 31 13 26 C12 19 14 13 20 13 Z" fill="#3f6212" stroke="#bef264" stroke-width="1.5"/>
      <line x1="20" y1="14" x2="20" y2="35" stroke="#1a2e05" stroke-width="1.3"/>
      <line x1="14" y1="20" x2="26" y2="20" stroke="#1a2e05" stroke-width="1.3"/>
      <line x1="13.5" y1="26" x2="26.5" y2="26" stroke="#1a2e05" stroke-width="1.3"/>
    </svg>`,

    // Round-bottom Healing Potion flask (Blueprint 2: 회복 포션)
    healPotion: `<svg viewBox="0 0 40 40" fill="none">
      <rect x="17" y="5" width="6" height="4" rx="1" fill="#b45309"/>
      <path d="M17.5 9 L22.5 9 L23.5 18 C28.5 20 30.5 25 29 30 C27.5 34.5 23.8 36 20 36 C16.2 36 12.5 34.5 11 30 C9.5 25 11.5 20 16.5 18 Z" fill="#dc2626" stroke="#fecaca" stroke-width="1.6"/>
      <circle cx="17" cy="26" r="2.2" fill="#fca5a5" opacity="0.8"/>
      <circle cx="20" cy="14" r="1.2" fill="#fecaca"/>
    </svg>`,

    // Tall cylindrical Strength Potion vial (Blueprint 2: 힘 포션)
    powerPotion: `<svg viewBox="0 0 40 40" fill="none">
      <rect x="15" y="5" width="10" height="4.5" rx="1.2" fill="#b45309"/>
      <rect x="15.5" y="9.5" width="9" height="26" rx="4.2" fill="#9333ea" stroke="#f5d0fe" stroke-width="1.6"/>
      <rect x="16.5" y="18" width="7" height="16.5" rx="3.2" fill="#f59e0b" opacity="0.72"/>
      <circle cx="20" cy="24" r="1.6" fill="#fef08a"/>
      <circle cx="19" cy="15" r="1.1" fill="#f5d0fe"/>
    </svg>`,

    // Ultimate Skill: Lightning Jump + Sky Missile Strike
    ultimate: `<svg viewBox="0 0 40 40" fill="none">
      <polygon points="15,5 6,21 14,21 10,35 23,17 15,17" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.3"/>
      <g transform="rotate(28 29 22)">
        <path d="M29 9 C32 13 33 17 33 25 L25 25 C25 17 26 13 29 9 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
        <path d="M29 9 C30.8 11.5 31.8 13.5 32.2 15.5 L25.8 15.5 C26.2 13.5 27.2 11.5 29 9 Z" fill="#ef4444"/>
        <polygon points="25,22 22,27 25,26" fill="#dc2626"/>
        <polygon points="33,22 36,27 33,26" fill="#dc2626"/>
        <polygon points="26.5,25 29,33 31.5,25" fill="#f97316"/>
        <polygon points="27.5,25 29,30 30.5,25" fill="#fef08a"/>
      </g>
    </svg>`,

    // Dark Form (흑화): Godzilla Kaiju Transformation Icon
    darkForm: `<svg viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="17" fill="rgba(88, 28, 135, 0.35)" stroke="#a855f7" stroke-width="1.3" stroke-dasharray="4 3"/>
      <!-- Glowing dorsal spikes -->
      <polygon points="12,12 7,6 15,9" fill="#c084fc" stroke="#f5d0fe" stroke-width="0.9"/>
      <polygon points="10,19 4,14 13,15" fill="#a855f7" stroke="#f5d0fe" stroke-width="0.9"/>
      <polygon points="11,26 5,23 13,22" fill="#9333ea" stroke="#e9d5ff" stroke-width="0.9"/>
      <!-- Godzilla kaiju head & roaring jaw -->
      <path d="M12 13 C16 8 24 8 30 12 L34 15 L29 19 L22 19 L31 23 L27 28 C21 30 14 29 11 24 Z" fill="#1e1b2e" stroke="#e879f9" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Glowing atomic mouth beam core -->
      <path d="M23 19 L33 17 L32 22 Z" fill="#38bdf8"/>
      <path d="M25 19.2 L32 18.2 L31.5 21 Z" fill="#e0f2fe"/>
      <!-- Sharp fangs -->
      <polygon points="25,18.5 26.5,16 28,18.5" fill="#f8fafc"/>
      <polygon points="26,22.5 27.5,20 29,22.5" fill="#f8fafc"/>
      <!-- Fierce glowing crimson eye -->
      <polygon points="20,13.5 25,12.5 23.5,15.2 20,15" fill="#ff1e56"/>
    </svg>`
  };

  /* =========================================================
   * 2. STAGE TERRAIN (Blueprint 3: 스테이지 모양 & 좀비 오는 곳)
   * ========================================================= */
  function getRoadBounds(y, worldW, worldH) {
    // Organic wavy canyon walls matching Blueprint 3
    const center = worldW * 0.5 + Math.sin(y * 0.011) * 16 + Math.cos(y * 0.023) * 8;
    const baseHalf = Math.min(worldW * 0.29, 235);
    const waveL = Math.sin(y * 0.029 + 0.5) * 14 + Math.cos(y * 0.013) * 10;
    const waveR = Math.sin(y * 0.027 + 2.1) * 14 + Math.cos(y * 0.015 + 1.2) * 10;
    const widenBottom = y > worldH - 180 ? ((y - (worldH - 180)) / 180) * 28 : 0;
    return {
      left: center - baseHalf - widenBottom + waveL,
      right: center + baseHalf + widenBottom + waveR,
      center
    };
  }

  function drawStage(ctx, worldW, worldH, time) {
    // 1) Dark highland cliff background outside the canyon
    const bgGrad = ctx.createLinearGradient(0, 0, 0, worldH);
    bgGrad.addColorStop(0, '#0f141f');
    bgGrad.addColorStop(0.22, '#18212f');
    bgGrad.addColorStop(1, '#121923');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, worldW, worldH);

    // Subtle rocky highland texture dots
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i < 42; i++) {
      const rx = ((i * 197) % worldW);
      const ry = 90 + ((i * 131) % (worldH - 100));
      ctx.beginPath();
      ctx.arc(rx, ry, 2 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }

    // 2) Top horizon sky & jagged mountain ridge (Blueprint 3 top wavy horizon line)
    const horizonY = 82;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 20);
    skyGrad.addColorStop(0, '#080b14');
    skyGrad.addColorStop(0.65, '#191631');
    skyGrad.addColorStop(1, '#261d40');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, worldW, horizonY + 12);

    // Eerie full moon glow in top-left sky
    const moonGrad = ctx.createRadialGradient(worldW * 0.16, 36, 4, worldW * 0.16, 36, 56);
    moonGrad.addColorStop(0, 'rgba(224, 231, 255, 0.85)');
    moonGrad.addColorStop(0.25, 'rgba(167, 139, 250, 0.35)');
    moonGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(worldW * 0.16, 36, 56, 0, Math.PI * 2);
    ctx.fill();

    // 3) Winding vertical canyon road (Blueprint 3 center valley)
    const steps = 40;
    const topB = getRoadBounds(horizonY, worldW, worldH);

    // Build road path polygon
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(topB.left, horizonY);
    for (let i = 1; i <= steps; i++) {
      const y = horizonY + ((worldH - horizonY) * i) / steps;
      const b = getRoadBounds(y, worldW, worldH);
      ctx.lineTo(b.left, y);
    }
    for (let i = steps; i >= 0; i--) {
      const y = horizonY + ((worldH - horizonY) * i) / steps;
      const b = getRoadBounds(y, worldW, worldH);
      ctx.lineTo(b.right, y);
    }
    ctx.closePath();

    // Canyon road surface gradient
    const roadGrad = ctx.createLinearGradient(0, horizonY, 0, worldH);
    roadGrad.addColorStop(0, '#1e2430');
    roadGrad.addColorStop(0.18, '#2b2d38');
    roadGrad.addColorStop(0.85, '#33313b');
    roadGrad.addColorStop(1, '#26242e');
    ctx.fillStyle = roadGrad;
    ctx.fill();

    // Inner canyon shadow along cliff walls
    ctx.lineWidth = 18;
    ctx.strokeStyle = 'rgba(8, 10, 16, 0.55)';
    ctx.stroke();

    // Subtle cobblestone / path ruts inside road
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 2;
    for (let y = horizonY + 35; y < worldH - 40; y += 44) {
      const b = getRoadBounds(y, worldW, worldH);
      ctx.beginPath();
      ctx.moveTo(b.left + 26, y);
      ctx.quadraticCurveTo(b.center, y + 6, b.right - 26, y);
      ctx.stroke();
    }

    // Eerie necromantic mist pouring from "좀비 오는 곳"
    const mistGrad = ctx.createLinearGradient(0, horizonY, 0, horizonY + 110);
    const pulse = 0.24 + Math.sin(time * 2.2) * 0.06;
    mistGrad.addColorStop(0, `rgba(74, 222, 128, ${pulse})`);
    mistGrad.addColorStop(0.55, `rgba(139, 92, 246, ${pulse * 0.45})`);
    mistGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(topB.left - 20, horizonY, topB.right - topB.left + 40, 115);
    ctx.restore();

    // 4) Crisp cliff ridge strokes (Left horizon, Right horizon, Wavy canyon walls)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Left horizon mountain line -> connects to left canyon edge
    ctx.beginPath();
    ctx.moveTo(0, horizonY + 8);
    ctx.quadraticCurveTo(topB.left * 0.25, horizonY - 12, topB.left * 0.48, horizonY + 6);
    ctx.quadraticCurveTo(topB.left * 0.72, horizonY - 16, topB.left, horizonY);
    for (let i = 1; i <= steps; i++) {
      const y = horizonY + ((worldH - horizonY) * i) / steps;
      const b = getRoadBounds(y, worldW, worldH);
      ctx.lineTo(b.left, y);
    }
    ctx.stroke();

    // Right horizon mountain line -> connects to right canyon edge
    ctx.beginPath();
    ctx.moveTo(worldW, horizonY + 6);
    ctx.quadraticCurveTo(
      topB.right + (worldW - topB.right) * 0.72,
      horizonY - 14,
      topB.right + (worldW - topB.right) * 0.48,
      horizonY + 10
    );
    ctx.quadraticCurveTo(
      topB.right + (worldW - topB.right) * 0.22,
      horizonY - 16,
      topB.right,
      horizonY
    );
    for (let i = 1; i <= steps; i++) {
      const y = horizonY + ((worldH - horizonY) * i) / steps;
      const b = getRoadBounds(y, worldW, worldH);
      ctx.lineTo(b.right, y);
    }
    ctx.stroke();

    // Top canyon gap bar & "좀비 오는 곳" marker (Blueprint 3 exact text!)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.setLineDash([7, 7]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(topB.left, horizonY);
    ctx.lineTo(topB.right, horizonY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Glowing "좀비 오는 곳" banner + directional arrow
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '800 15px "Pretendard", "Malgun Gothic", sans-serif';
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    const tagW = 148;
    const tagH = 28;
    const tagX = topB.center - tagW / 2;
    const tagY = horizonY - 34;
    ctx.beginPath();
    ctx.roundRect(tagX, tagY, tagW, tagH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#86efac';
    ctx.fillText('▲  좀비 오는 곳  ▲', topB.center, tagY + 19);

    // Subtle animated march arrows pointing down the road
    const arrowOffset = (time * 28) % 24;
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.32)';
    ctx.lineWidth = 2.2;
    for (let k = 0; k < 2; k++) {
      const ay = horizonY + 16 + arrowOffset + k * 24;
      ctx.beginPath();
      ctx.moveTo(topB.center - 12, ay);
      ctx.lineTo(topB.center, ay + 9);
      ctx.lineTo(topB.center + 12, ay);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* =========================================================
   * 3. MAIN STONE TOWER (Blueprint 2 & 3: 포탑)
   *    Brick stonework, 3 crenellations on top, flared base,
   *    central square window/gate.
   * ========================================================= */
  function drawMainTower(ctx, tower, time) {
    const { x, y, hp, maxHp, hitFlash } = tower;
    const ratio = Math.max(0, hp / maxHp);

    ctx.save();
    ctx.translate(x, y);

    // Soft sanctuary aura under the tower
    const aura = ctx.createRadialGradient(0, 12, 12, 0, 12, 76);
    aura.addColorStop(0, 'rgba(96, 165, 250, 0.25)');
    aura.addColorStop(1, 'rgba(96, 165, 250, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 12, 76, 0, Math.PI * 2);
    ctx.fill();

    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 36, 48, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tower body (slightly flared base just like Blueprint 2!)
    ctx.beginPath();
    ctx.moveTo(-34, -36);
    // 3 crenellations (merlons) on top
    ctx.lineTo(-34, -48);
    ctx.lineTo(-18, -48);
    ctx.lineTo(-18, -38);
    ctx.lineTo(-8, -38);
    ctx.lineTo(-8, -48);
    ctx.lineTo(8, -48);
    ctx.lineTo(8, -38);
    ctx.lineTo(18, -38);
    ctx.lineTo(18, -48);
    ctx.lineTo(34, -48);
    ctx.lineTo(34, -36);
    // Right wall flaring out at base
    ctx.lineTo(36, 18);
    ctx.lineTo(44, 34);
    ctx.lineTo(-44, 34);
    ctx.lineTo(-36, 18);
    ctx.closePath();

    const stoneGrad = ctx.createLinearGradient(-38, -48, 38, 34);
    if (hitFlash > 0) {
      stoneGrad.addColorStop(0, '#fecaca');
      stoneGrad.addColorStop(1, '#ef4444');
    } else {
      stoneGrad.addColorStop(0, '#94a3b8');
      stoneGrad.addColorStop(0.5, '#64748b');
      stoneGrad.addColorStop(1, '#475569');
    }
    ctx.fillStyle = stoneGrad;
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Stone brick course grid lines (matching Blueprint 2 grid lines!)
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
    ctx.lineWidth = 1.3;
    for (let row = -34; row <= 30; row += 10) {
      ctx.beginPath();
      ctx.moveTo(-46, row);
      ctx.lineTo(46, row);
      ctx.stroke();

      const offset = ((row / 10) % 2 === 0) ? 0 : 8;
      for (let col = -40 + offset; col <= 40; col += 16) {
        ctx.beginPath();
        ctx.moveTo(col, row);
        ctx.lineTo(col, row + 10);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Central square window (exact feature from Blueprint 2 & 3!)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-10, -16, 20, 20);
    // Warm flickering crystal/torch glow inside window
    const flicker = 0.72 + Math.sin(time * 9) * 0.14;
    ctx.fillStyle = `rgba(96, 165, 250, ${flicker})`;
    ctx.fillRect(-7, -13, 14, 14);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(-10, -16, 20, 20);

    // Damage cracks when tower HP drops
    if (ratio < 0.7) {
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-22, -20);
      ctx.lineTo(-14, -8);
      ctx.lineTo(-20, 6);
      ctx.stroke();
    }
    if (ratio < 0.35) {
      ctx.beginPath();
      ctx.moveTo(20, -24);
      ctx.lineTo(13, -6);
      ctx.lineTo(24, 14);
      ctx.stroke();
    }

    // Label below tower
    ctx.font = '800 11px "Pretendard", "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.88)';
    ctx.fillText('포탑', 0, 48);

    ctx.restore();
  }

  /* =========================================================
   * 4A-2. PLAYABLE HERO DARK FORM: 흑화 고질라 (Dark Godzilla!)
   *     Colossal obsidian kaiju with glowing jagged dorsal plates,
   *     spiked swaying tail, clawed limbs & roaring atomic jaws!
   * ========================================================= */
  function drawGodzillaHero(ctx, hero, time) {
    const {
      x, y, angle = -Math.PI / 2, swingTimer = 0, laserActive = false,
      powerBuff = 0, hitFlash = 0, walkPhase = 0, dead = false, jumpZ = 0, ultActiveTimer = 0
    } = hero;

    ctx.save();
    ctx.translate(x, y);
    if (dead) ctx.globalAlpha = 0.35;

    const attacking = swingTimer > 0 || laserActive;
    const facingLeft = Math.cos(angle) < -0.15;
    const facingX = facingLeft ? -1 : 1;

    // Massive Kaiju Ground Shadow
    const shadowScale = Math.max(0.38, 1 - jumpZ / 130);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.54)';
    ctx.beginPath();
    ctx.ellipse(0, 29, 30 * shadowScale, 10 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lift vertically during Jump Ultimate
    if (jumpZ > 0) {
      ctx.translate(0, -jumpZ);
      ctx.save();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.92)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 44 + Math.sin(time * 34) * 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Dark Corruption Aura (흑화 오라: dark purple-crimson kaiju energy!)
    ctx.save();
    const auraR = (powerBuff > 0 ? 54 : 46) + Math.sin(time * 7) * 3;
    const auraGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, auraR + 12);
    auraGrad.addColorStop(0, attacking ? 'rgba(168, 85, 247, 0.5)' : 'rgba(88, 28, 135, 0.42)');
    auraGrad.addColorStop(0.55, powerBuff > 0 ? 'rgba(239, 68, 68, 0.28)' : 'rgba(147, 51, 234, 0.22)');
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, 0, auraR + 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(-time * (powerBuff > 0 ? 1.8 : 0.9));
    ctx.strokeStyle = powerBuff > 0 ? 'rgba(250, 204, 21, 0.8)' : 'rgba(192, 132, 252, 0.72)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, auraR * 0.86, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const bob = jumpZ > 0 ? 0 : Math.sin(walkPhase) * 2.5;
    ctx.translate(0, bob);

    // Flip horizontally based on aim direction so Godzilla faces left/right cleanly
    ctx.save();
    ctx.scale(facingX, 1);

    const scaleCol = hitFlash > 0 ? '#fecaca' : '#18181b';
    const scaleMid = hitFlash > 0 ? '#fca5a5' : '#27272a';
    const bellyCol = hitFlash > 0 ? '#fee2e2' : '#3f3f46';
    const plateMain = attacking ? '#38bdf8' : (powerBuff > 0 ? '#f43f5e' : '#a855f7');
    const plateGlow = attacking ? '#e0f2fe' : (powerBuff > 0 ? '#fde047' : '#f0abfc');

    // 1) Long Muscular Spiked Kaiju Tail (sweeping behind Godzilla)
    const tailWag = Math.sin(time * 5.2 + walkPhase * 0.6) * 6;
    ctx.save();
    ctx.fillStyle = scaleCol;
    ctx.strokeStyle = '#52525b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-10, 10);
    ctx.quadraticCurveTo(-28, 16 + tailWag * 0.4, -44, 6 + tailWag);
    ctx.quadraticCurveTo(-30, 26 + tailWag * 0.5, -6, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing dorsal spikes running down the tail
    ctx.fillStyle = plateMain;
    ctx.strokeStyle = plateGlow;
    ctx.lineWidth = 1;
    const tailSpikes = [
      { x: -20, y: 12 + tailWag * 0.25, s: 6.5 },
      { x: -30, y: 11 + tailWag * 0.55, s: 5.2 },
      { x: -39, y: 8 + tailWag * 0.85, s: 4 }
    ];
    for (const sp of tailSpikes) {
      ctx.beginPath();
      ctx.moveTo(sp.x - sp.s * 0.5, sp.y + 1);
      ctx.lineTo(sp.x - sp.s * 0.7, sp.y - sp.s * 1.15);
      ctx.lineTo(sp.x + sp.s * 0.5, sp.y - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 2) Iconic Jagged Godzilla Dorsal Plates (배갑 / 등지느러미) along back!
    const dorsalPulse = 1 + Math.sin(time * (attacking ? 34 : 10)) * (attacking ? 0.16 : 0.06);
    ctx.save();
    ctx.shadowColor = plateMain;
    ctx.shadowBlur = attacking ? 16 : 9;
    ctx.fillStyle = plateMain;
    ctx.strokeStyle = plateGlow;
    ctx.lineWidth = 1.3;
    const dorsalPlates = [
      { x: -13, y: -22, w: 10, h: 11, rot: -0.45 },
      { x: -17, y: -11, w: 14, h: 16, rot: -0.62 },
      { x: -18, y: 2, w: 13, h: 14, rot: -0.78 },
      { x: -15, y: 12, w: 9, h: 10, rot: -0.92 }
    ];
    for (const dp of dorsalPlates) {
      ctx.save();
      ctx.translate(dp.x, dp.y);
      ctx.rotate(dp.rot);
      ctx.scale(dorsalPulse, dorsalPulse);
      ctx.beginPath();
      ctx.moveTo(-dp.w * 0.5, 4);
      ctx.lineTo(-dp.w * 0.35, -dp.h * 0.55);
      ctx.lineTo(0, -dp.h);
      ctx.lineTo(dp.w * 0.38, -dp.h * 0.45);
      ctx.lineTo(dp.w * 0.5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // 3) Massive Stomping Kaiju Legs & Sharp Claws
    const legL = jumpZ > 0 ? -3 : Math.sin(walkPhase) * 4;
    const legR = jumpZ > 0 ? 3 : -Math.sin(walkPhase) * 4;
    for (const leg of [
      { lx: -9, ly: 13 + legL * 0.45 },
      { lx: 6, ly: 13 + legR * 0.45 }
    ]) {
      ctx.fillStyle = scaleMid;
      ctx.strokeStyle = '#52525b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(leg.lx - 6, leg.ly - 4, 13, 17, 5);
      ctx.fill();
      ctx.stroke();
      // 3 razor-sharp ivory claws on each foot
      ctx.fillStyle = '#e2e8f0';
      for (const cx of [-3.5, 0.5, 4.5]) {
        ctx.beginPath();
        ctx.moveTo(leg.lx + cx - 1.4, leg.ly + 12);
        ctx.lineTo(leg.lx + cx + 1.5, leg.ly + 16.5);
        ctx.lineTo(leg.lx + cx + 1.6, leg.ly + 12);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 4) Hulking Scaled Kaiju Body & Armored Belly Plates
    ctx.fillStyle = scaleCol;
    ctx.strokeStyle = '#6b21a8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-14, -18);
    ctx.quadraticCurveTo(14, -20, 17, 2);
    ctx.quadraticCurveTo(18, 20, 2, 22);
    ctx.quadraticCurveTo(-17, 22, -18, 4);
    ctx.quadraticCurveTo(-18, -10, -14, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Segmented armored chest/belly scales
    ctx.fillStyle = bellyCol;
    ctx.beginPath();
    ctx.ellipse(4, 3, 10, 14, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 1.2;
    for (let sy = -6; sy <= 11; sy += 4.5) {
      ctx.beginPath();
      ctx.moveTo(-4, sy);
      ctx.quadraticCurveTo(4, sy + 2.2, 12, sy);
      ctx.stroke();
    }

    // Glowing nuclear/dark energy veins pulsing across Godzilla's chest!
    ctx.strokeStyle = attacking ? '#38bdf8' : '#c084fc';
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = 0.72 + Math.sin(time * 16) * 0.25;
    ctx.beginPath();
    ctx.moveTo(-5, -9);
    ctx.lineTo(2, -3);
    ctx.lineTo(8, -7);
    ctx.moveTo(-3, 2);
    ctx.lineTo(4, 6);
    ctx.lineTo(10, 2);
    ctx.stroke();
    ctx.globalAlpha = dead ? 0.35 : 1;

    // 5) Powerful Clawed Kaiju Arms
    const armSwipe = swingTimer > 0 ? Math.sin((swingTimer / 0.16) * Math.PI) * 8 : 0;
    ctx.save();
    ctx.translate(12, -4);
    ctx.rotate(-0.2 + armSwipe * 0.06);
    ctx.fillStyle = scaleMid;
    ctx.strokeStyle = '#52525b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-3, -4, 15, 8.5, 4);
    ctx.fill();
    ctx.stroke();
    // 3 sharp hand claws
    ctx.fillStyle = '#f8fafc';
    for (const cy of [-2.8, 0.2, 3.2]) {
      ctx.beginPath();
      ctx.moveTo(11, cy - 1.1);
      ctx.lineTo(17, cy);
      ctx.lineTo(11, cy + 1.2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 6) Fierce Roaring Godzilla Head & Atomic Jaws!
    ctx.save();
    ctx.translate(3, -24);
    const jawOpen = attacking ? 5.5 : (1.8 + Math.sin(time * 6) * 0.9);

    // Lower jaw
    ctx.fillStyle = scaleMid;
    ctx.strokeStyle = '#52525b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-7, 2);
    ctx.lineTo(16, 2 + jawOpen);
    ctx.lineTo(13, 8 + jawOpen);
    ctx.lineTo(-7, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing Atomic Radiation inside roaring mouth!
    ctx.fillStyle = attacking ? '#38bdf8' : '#a855f7';
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.lineTo(15, -1);
    ctx.lineTo(14, 3 + jawOpen);
    ctx.lineTo(1, 3 + jawOpen * 0.5);
    ctx.closePath();
    ctx.fill();
    if (attacking) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(12, 1 + jawOpen * 0.35, 3.6 + Math.sin(time * 40) * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Upper skull & rugged reptilian snout
    ctx.fillStyle = scaleCol;
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-11, 2);
    ctx.lineTo(-10, -8);
    ctx.lineTo(-2, -12);
    ctx.lineTo(9, -8);
    ctx.lineTo(18, -4);
    ctx.lineTo(17, 1);
    ctx.lineTo(-7, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sharp white kaiju fangs
    ctx.fillStyle = '#f8fafc';
    for (const fx of [6, 10, 14]) {
      ctx.beginPath();
      ctx.moveTo(fx - 1.2, 0.8);
      ctx.lineTo(fx, 4.2);
      ctx.lineTo(fx + 1.2, 0.8);
      ctx.closePath();
      ctx.fill();
    }

    // Fierce glowing crimson-violet kaiju eye & heavy brow ridge
    ctx.fillStyle = attacking ? '#67e8f9' : '#ff1e56';
    ctx.beginPath();
    ctx.moveTo(2, -6.5);
    ctx.lineTo(8, -7.8);
    ctx.lineTo(6.8, -4.4);
    ctx.lineTo(2.5, -4.8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(5.2, -6.5, 1.5, 1.4);

    // Crown horns / head crest ridges
    ctx.fillStyle = plateMain;
    ctx.beginPath();
    ctx.moveTo(-9, -7);
    ctx.lineTo(-15, -13);
    ctx.lineTo(-5, -10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore(); // end facingX mirror

    // Electric Shield Dome during Ultimate Skill (Kaiju-sized!)
    if (ultActiveTimer > 0 && !dead) {
      ctx.save();
      const shieldR = 50 + Math.sin(time * 24) * 2.5;
      const dome = ctx.createRadialGradient(0, -2, 12, 0, -2, shieldR);
      dome.addColorStop(0, 'rgba(56, 189, 248, 0.06)');
      dome.addColorStop(0.7, 'rgba(168, 85, 247, 0.22)');
      dome.addColorStop(1, 'rgba(125, 211, 252, 0.58)');
      ctx.fillStyle = dome;
      ctx.beginPath();
      ctx.arc(0, -2, shieldR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, -2, shieldR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let arc = 0; arc < 4; arc++) {
        const baseA = time * 4.5 + (arc * Math.PI) / 2;
        ctx.strokeStyle = arc % 2 === 0 ? '#f0abfc' : '#e0f2fe';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let step = 0; step <= 4; step++) {
          const a = baseA + step * 0.28;
          const jitter = step === 0 || step === 4 ? 0 : Math.sin(time * 60 + arc * 7 + step * 3) * 5;
          const rx = Math.cos(a) * (shieldR + jitter);
          const ry = -2 + Math.sin(a) * (shieldR + jitter);
          if (step === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Label beneath Godzilla
    ctx.font = '800 10px "Pretendard", "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e879f9';
    ctx.fillText('🦖 흑화 고질라', 0, 41);

    ctx.restore();
  }

  /* =========================================================
   * 4A. PLAYABLE HERO: 암흑기사 (Blueprint 1: Dark Knight!)
   *     Wields all 8 weapons + radial circular emblem aura
   * ========================================================= */
  function drawDefenderHero(ctx, hero, time) {
    if (hero.darkForm) {
      drawGodzillaHero(ctx, hero, time);
      return;
    }
    const {
      x, y, angle = 0, weapon = 'sword', swingTimer = 0,
      powerBuff = 0, hitFlash = 0, walkPhase = 0, dead = false, jumpZ = 0, ultActiveTimer = 0
    } = hero;

    ctx.save();
    ctx.translate(x, y);
    if (dead) ctx.globalAlpha = 0.35;

    // Ground shadow (shrinks while jumping high into the air!)
    const shadowScale = Math.max(0.35, 1 - jumpZ / 130);
    ctx.fillStyle = 'rgba(0,0,0,0.44)';
    ctx.beginPath();
    ctx.ellipse(0, 20, 16 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lift character vertically during Jump Ultimate!
    if (jumpZ > 0) {
      ctx.translate(0, -jumpZ);
      // Electric shock ring around jumping hero
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 30 + Math.sin(time * 36) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Iconic Blueprint 1 Radial Circular Emblem Aura!
    const auraRadius = powerBuff > 0 ? 34 : 25;
    ctx.save();
    ctx.rotate(time * (powerBuff > 0 ? 1.6 : 0.4));
    ctx.strokeStyle = jumpZ > 0
      ? 'rgba(56, 189, 248, 0.92)'
      : (powerBuff > 0 ? 'rgba(250, 204, 21, 0.78)' : 'rgba(139, 92, 246, 0.38)');
    ctx.lineWidth = (powerBuff > 0 || jumpZ > 0) ? 1.8 : 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, auraRadius * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (auraRadius * 0.34), Math.sin(a) * (auraRadius * 0.34));
      ctx.lineTo(Math.cos(a) * auraRadius, Math.sin(a) * auraRadius);
      ctx.stroke();
    }
    ctx.restore();

    const bob = jumpZ > 0 ? 0 : Math.sin(walkPhase) * 2.2;
    ctx.translate(0, bob);

    // Flowing Dark Knight black cloak (Blueprint 1)
    const capeSway = Math.sin(time * 6 + walkPhase) * 2.5;
    ctx.fillStyle = hitFlash > 0 ? '#fca5a5' : '#111827';
    ctx.strokeStyle = powerBuff > 0 ? '#fde047' : '#64748b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.quadraticCurveTo(-21, 2, -18 + capeSway, 18);
    ctx.lineTo(18 + capeSway, 18);
    ctx.quadraticCurveTo(21, 2, 10, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Armored legs with zigzag knee guards & boots (Blueprint 1)
    const legL = Math.sin(walkPhase) * 3;
    const legR = -Math.sin(walkPhase) * 3;
    ctx.fillStyle = '#334155';
    ctx.fillRect(-6.5, 7 + legL * 0.4, 5, 11);
    ctx.fillRect(1.5, 7 + legR * 0.4, 5, 11);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-6.5, 12.5 + legL * 0.4);
    ctx.lineTo(-4, 10.5 + legL * 0.4);
    ctx.lineTo(-1.5, 12.5 + legL * 0.4);
    ctx.moveTo(1.5, 12.5 + legR * 0.4);
    ctx.lineTo(4, 10.5 + legR * 0.4);
    ctx.lineTo(6.5, 12.5 + legR * 0.4);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(-4.5, 18.5 + legL * 0.4, 4, 2.3, 0, 0, Math.PI * 2);
    ctx.ellipse(4.5, 18.5 + legR * 0.4, 4, 2.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Torso armor with 4-point star emblem & collar clasp (Blueprint 1)
    ctx.fillStyle = hitFlash > 0 ? '#fecaca' : '#64748b';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-8, -8, 16, 16, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.moveTo(-3.5, -7);
    ctx.lineTo(0, -5);
    ctx.lineTo(3.5, -7);
    ctx.lineTo(3.5, -4);
    ctx.lineTo(0, -5.5);
    ctx.lineTo(-3.5, -4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#c4b5fd';
    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(1.6, -0.5);
    ctx.lineTo(4.5, 1.2);
    ctx.lineTo(1.6, 2.8);
    ctx.lineTo(0, 5.8);
    ctx.lineTo(-1.6, 2.8);
    ctx.lineTo(-4.5, 1.2);
    ctx.lineTo(-1.6, -0.5);
    ctx.closePath();
    ctx.fill();

    // Crowned Helmet with Vertical Visor Grille (Blueprint 1)
    ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#94a3b8';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-8, -20.5);
    ctx.lineTo(-3.2, -20);
    ctx.lineTo(0, -25.8);
    ctx.lineTo(3.2, -20);
    ctx.lineTo(8, -20.5);
    ctx.lineTo(7.5, -11);
    ctx.lineTo(0, -7.8);
    ctx.lineTo(-7.5, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-6, -18);
    ctx.lineTo(6, -18);
    ctx.lineTo(5.4, -12.5);
    ctx.lineTo(0, -10.5);
    ctx.lineTo(-5.4, -12.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#a78bfa';
    ctx.fillRect(-3.8, -16, 2.4, 1.5);
    ctx.fillRect(1.4, -16, 2.4, 1.5);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 0.9;
    for (let gx = -3.6; gx <= 3.6; gx += 1.8) {
      ctx.beginPath();
      ctx.moveTo(gx, -18);
      ctx.lineTo(gx, -11.5);
      ctx.stroke();
    }

    // Quiver on back when Bow is equipped
    if (weapon === 'bow') {
      ctx.fillStyle = '#92400e';
      ctx.fillRect(6, -12, 4.5, 11);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(7.5, -12);
      ctx.lineTo(6.5, -18);
      ctx.moveTo(9.5, -12);
      ctx.lineTo(11, -18);
      ctx.stroke();
    }

    // Left-hand Rune Shield (Blueprint 2 shield!)
    ctx.save();
    const shieldScale = weapon === 'shield' ? 1.35 : 0.86;
    ctx.translate(-12.5, 3);
    ctx.scale(shieldScale, shieldScale);
    ctx.fillStyle = weapon === 'shield' ? '#1e3a8a' : '#334155';
    ctx.strokeStyle = weapon === 'shield' ? '#93c5fd' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.lineTo(6, -7);
    ctx.lineTo(5.2, 3);
    ctx.lineTo(0, 9.5);
    ctx.lineTo(-5.2, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(3, 2);
    ctx.lineTo(-3, 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Equipped weapon aimed toward cursor
    ctx.save();
    const swingOffset = swingTimer > 0 ? Math.sin((swingTimer / 0.16) * Math.PI) * 1.15 : 0;
    ctx.rotate(angle + swingOffset * (weapon === 'sword' ? 1 : (weapon === 'hammer' ? 1.35 : 0.25)));
    ctx.translate(16, 2);

    if (weapon === 'sword') {
      ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#f8fafc';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -2.5);
      ctx.quadraticCurveTo(15, -5, 22, -1);
      ctx.quadraticCurveTo(15, 3.5, 0, 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(-2, -6, 3.5, 12);
    } else if (weapon === 'spear') {
      const thrust = swingTimer > 0 ? Math.sin((swingTimer / 0.18) * Math.PI) * 16 : 0;
      ctx.translate(thrust, 0);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
      ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(36, 0);
      ctx.lineTo(22, -5.5);
      ctx.lineTo(22, 5.5);
      ctx.closePath();
      ctx.fill();
    } else if (weapon === 'bow') {
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(2, 0, 13, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(5, -12.5);
      ctx.lineTo(5, 12.5);
      ctx.stroke();
    } else if (weapon === 'kunai') {
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(17, 0);
      ctx.lineTo(4, -4.5);
      ctx.lineTo(4, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(-1, 0, 2.8, 0, Math.PI * 2);
      ctx.stroke();
    } else if (weapon === 'flamethrower') {
      // Red fuel tank under barrel
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-2, 3, 11, 5.5, 2.5);
      ctx.fill();
      ctx.stroke();
      // Heavy flamethrower barrel & nozzle
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-4, -3.5, 21, 6.5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(16, -2.2, 5, 4);
      // Flickering pilot flame at nozzle
      const fSize = 3.2 + Math.sin(time * 28) * 1.2;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(23, 0, fSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(22.5, 0, fSize * 0.55, 0, Math.PI * 2);
      ctx.fill();
    } else if (weapon === 'hammer') {
      // Heavy Warhammer shaft + wide steel hammerhead with golden band
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(19, 0);
      ctx.stroke();
      ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#64748b';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(14, -10.5, 11, 21, 2.2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(14.5, -2.5, 10, 5);
    } else if (weapon === 'gatling') {
      // Heavy rotary Gatling gun receiver + spinning multi-barrel cluster
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-5, -5, 13, 10, 2);
      ctx.fill();
      ctx.stroke();
      // Ammo box underneath
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-2, 4, 7, 5);
      // 3 rotary barrels with spin shimmer
      const spinShift = swingTimer > 0 ? Math.sin(time * 55) * 1.1 : 0;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.8;
      for (const by of [-3.2, 0, 3.2]) {
        ctx.beginPath();
        ctx.moveTo(8, by + spinShift * 0.4);
        ctx.lineTo(26, by + spinShift * 0.4);
        ctx.stroke();
      }
      // Barrel clamp rings
      ctx.fillStyle = '#64748b';
      ctx.fillRect(14, -4.8, 2.5, 9.6);
      ctx.fillRect(22, -4.8, 2.5, 9.6);
      // Muzzle flash when firing
      if (swingTimer > 0.08) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(26, 0);
        ctx.lineTo(34, -4.5);
        ctx.lineTo(31, 0);
        ctx.lineTo(34, 4.5);
        ctx.closePath();
        ctx.fill();
      }
    } else if (weapon === 'laser') {
      // Sleek sci-fi laser rifle with glowing cyan core
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-4, -4, 24, 8, 2.5);
      ctx.fill();
      ctx.stroke();
      // Glowing plasma core strip
      ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#22d3ee';
      ctx.fillRect(2, -1.8, 12, 3.6);
      // Emitter lens glow
      const pulse = 2.6 + Math.sin(time * 24) * 0.8;
      ctx.fillStyle = '#67e8f9';
      ctx.beginPath();
      ctx.arc(21.5, 0, pulse, 0, Math.PI * 2);
      ctx.fill();
    } else if (weapon === 'gauntlet') {
      // Oversized golden-armored power gauntlet fist
      const slamExtend = swingTimer > 0 ? Math.sin((swingTimer / 0.16) * Math.PI) * 10 : 0;
      ctx.translate(slamExtend, 0);
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-2, -5.5, 9, 11, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = powerBuff > 0 ? '#fde047' : '#d97706';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(6, -7.5, 13, 15, 3.5);
      ctx.fill();
      ctx.stroke();
      // Glowing knuckle studs
      ctx.fillStyle = '#fef08a';
      for (const ky of [-4.5, -1.5, 1.5, 4.5]) {
        ctx.beginPath();
        ctx.arc(17, ky, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (weapon === 'shield' && swingTimer > 0) {
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.9)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 26, -0.9, 0.9);
      ctx.stroke();
    }
    ctx.restore();

    // Electric Shield Dome during Ultimate Skill!
    if (ultActiveTimer > 0 && !dead) {
      ctx.save();
      const shieldR = 35 + Math.sin(time * 24) * 2;
      // Glowing electric dome interior
      const dome = ctx.createRadialGradient(0, -2, 8, 0, -2, shieldR);
      dome.addColorStop(0, 'rgba(56, 189, 248, 0.06)');
      dome.addColorStop(0.7, 'rgba(56, 189, 248, 0.22)');
      dome.addColorStop(1, 'rgba(125, 211, 252, 0.55)');
      ctx.fillStyle = dome;
      ctx.beginPath();
      ctx.arc(0, -2, shieldR, 0, Math.PI * 2);
      ctx.fill();

      // Bright pulsing outer barrier ring
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, -2, shieldR, 0, Math.PI * 2);
      ctx.stroke();

      // Crackling jagged lightning arcs orbiting around the barrier!
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let arc = 0; arc < 4; arc++) {
        const baseA = time * 4.5 + (arc * Math.PI) / 2;
        ctx.strokeStyle = arc % 2 === 0 ? '#fef08a' : '#e0f2fe';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let step = 0; step <= 4; step++) {
          const a = baseA + step * 0.28;
          const jitter = step === 0 || step === 4 ? 0 : Math.sin(time * 60 + arc * 7 + step * 3) * 4.5;
          const rx = Math.cos(a) * (shieldR + jitter);
          const ry = -2 + Math.sin(a) * (shieldR + jitter);
          if (step === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  /* =========================================================
   * 4B. FINAL BOSS: 암흑기사 (Blueprint 1: Dark Knight!)
   *    - Giant Circular 8-spoke Radial Emblem Aura
   *    - Pointed crowned helmet with vertical visor bars
   *    - Flowing dark black cloak
   *    - 4-point star emblem on chest + dark collar clasp
   *    - Zigzag leg armor + D-crest shield + dark blade
   * ========================================================= */
  function drawDarkKnight(ctx, unit, time, isEmblemMode = false) {
    const {
      x, y, hitFlash = 0, walkOffset = 0, phase2 = false, shieldGuard = 0, stunTimer = 0
    } = unit;

    ctx.save();
    ctx.translate(x, y);

    const scale = isEmblemMode ? 1.55 : 1.72;
    ctx.scale(scale, scale);

    // 1) Iconic Blueprint 1 Radial Circular Emblem Aura!
    const auraRadius = isEmblemMode ? 44 : (phase2 ? 46 : 40);
    ctx.save();
    ctx.rotate(time * (phase2 ? 1.35 : 0.45));
    if (!isEmblemMode) {
      const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, auraRadius + 10);
      glow.addColorStop(0, phase2 ? 'rgba(220, 38, 38, 0.36)' : 'rgba(139, 92, 246, 0.28)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, auraRadius + 10, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = phase2
      ? 'rgba(248, 113, 113, 0.85)'
      : (isEmblemMode ? 'rgba(167, 139, 250, 0.72)' : 'rgba(167, 139, 250, 0.75)');
    ctx.lineWidth = isEmblemMode ? 1.8 : 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Inner ring
    ctx.beginPath();
    ctx.arc(0, 0, auraRadius * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    // 8 radial lines matching Blueprint 1's circular emblem!
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (auraRadius * 0.32), Math.sin(a) * (auraRadius * 0.32));
      ctx.lineTo(Math.cos(a) * auraRadius, Math.sin(a) * auraRadius);
      ctx.stroke();
    }
    ctx.restore();

    // Ground shadow
    if (!isEmblemMode) {
      ctx.fillStyle = 'rgba(0,0,0,0.52)';
      ctx.beginPath();
      ctx.ellipse(0, 22, 20, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const walk = isEmblemMode ? time * 2.5 : time * (phase2 ? 7 : 5) + walkOffset;
    const bob = Math.sin(walk) * 1.6;
    ctx.translate(0, bob);

    // 2) Flowing dark cape (Blueprint 1 shaded black cloak)
    const capeSway = Math.sin(time * 5 + walkOffset) * 2.6;
    ctx.fillStyle = hitFlash > 0 ? '#fca5a5' : '#0b0f19';
    ctx.strokeStyle = phase2 ? '#ef4444' : '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-11, -8);
    ctx.quadraticCurveTo(-23, 2, -20 + capeSway, 19);
    ctx.lineTo(20 + capeSway, 19);
    ctx.quadraticCurveTo(23, 2, 11, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3) Armored legs with zigzag knee guards & boots (Blueprint 1)
    const legL = isEmblemMode ? 0 : Math.sin(walk) * 2.5;
    const legR = isEmblemMode ? 0 : -Math.sin(walk) * 2.5;
    ctx.fillStyle = '#334155';
    ctx.fillRect(-7, 7 + legL * 0.35, 5.5, 12);
    ctx.fillRect(1.5, 7 + legR * 0.35, 5.5, 12);
    // Zigzag knee trim
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-7, 13 + legL * 0.35);
    ctx.lineTo(-4.5, 11 + legL * 0.35);
    ctx.lineTo(-1.5, 13 + legL * 0.35);
    ctx.moveTo(1.5, 13 + legR * 0.35);
    ctx.lineTo(4.5, 11 + legR * 0.35);
    ctx.lineTo(7, 13 + legR * 0.35);
    ctx.stroke();
    // Boots
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.ellipse(-5, 19.5 + legL * 0.35, 4.3, 2.4, 0, 0, Math.PI * 2);
    ctx.ellipse(5, 19.5 + legR * 0.35, 4.3, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4) Torso armor with 4-point star emblem & dark collar clasp (Blueprint 1)
    ctx.fillStyle = hitFlash > 0 ? '#fecaca' : '#475569';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-8.5, -8, 17, 17, 3);
    ctx.fill();
    ctx.stroke();

    // Collar clasp (bowtie-like dark clasp in Blueprint 1)
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.moveTo(-4, -7);
    ctx.lineTo(0, -5);
    ctx.lineTo(4, -7);
    ctx.lineTo(4, -4);
    ctx.lineTo(0, -5.5);
    ctx.lineTo(-4, -4);
    ctx.closePath();
    ctx.fill();

    // 4-point star emblem on chest (Blueprint 1)
    ctx.fillStyle = phase2 ? '#f87171' : '#c4b5fd';
    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(1.7, -0.5);
    ctx.lineTo(4.8, 1.2);
    ctx.lineTo(1.7, 2.9);
    ctx.lineTo(0, 6);
    ctx.lineTo(-1.7, 2.9);
    ctx.lineTo(-4.8, 1.2);
    ctx.lineTo(-1.7, -0.5);
    ctx.closePath();
    ctx.fill();

    // 5) Crowned Helmet with Vertical Visor Grille (Blueprint 1!)
    ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#64748b';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-8.5, -21);
    ctx.lineTo(-3.5, -20.5);
    ctx.lineTo(0, -27);
    ctx.lineTo(3.5, -20.5);
    ctx.lineTo(8.5, -21);
    ctx.lineTo(8, -11);
    ctx.lineTo(0, -7.5);
    ctx.lineTo(-8, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dark visor slot with vertical grille bars
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.moveTo(-6.5, -18.5);
    ctx.lineTo(6.5, -18.5);
    ctx.lineTo(5.8, -12.5);
    ctx.lineTo(0, -10.2);
    ctx.lineTo(-5.8, -12.5);
    ctx.closePath();
    ctx.fill();

    // Menacing glowing Dark Knight eyes
    ctx.fillStyle = phase2 ? '#ff1e56' : '#c084fc';
    ctx.fillRect(-4.2, -16.4, 2.8, 1.7);
    ctx.fillRect(1.4, -16.4, 2.8, 1.7);

    // Vertical helmet grille bars
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    for (let gx = -4; gx <= 4; gx += 2) {
      ctx.beginPath();
      ctx.moveTo(gx, -18.5);
      ctx.lineTo(gx, -11.5);
      ctx.stroke();
    }

    // 6) Left-hand Shield with D-crest (Blueprint 1!)
    ctx.save();
    ctx.translate(-13, 4);
    ctx.fillStyle = shieldGuard > 0 ? '#581c87' : '#1e293b';
    ctx.strokeStyle = shieldGuard > 0 ? '#f0abfc' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.lineTo(6, -7);
    ctx.lineTo(5.2, 3);
    ctx.lineTo(0, 9.5);
    ctx.lineTo(-5.2, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // D-shaped inner crest from Blueprint 1
    ctx.strokeStyle = phase2 ? '#f87171' : '#c4b5fd';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-2, -3);
    ctx.lineTo(-2, 4);
    ctx.quadraticCurveTo(3.5, 4, 3.5, 0.5);
    ctx.quadraticCurveTo(3.5, -3, -2, -3);
    ctx.stroke();
    ctx.restore();

    // 7) Right-hand Dark Blade (Blueprint 1!)
    ctx.save();
    ctx.translate(13, 3);
    ctx.fillStyle = phase2 ? '#fca5a5' : '#cbd5e1';
    ctx.strokeStyle = phase2 ? '#dc2626' : '#475569';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2.5, 0);
    ctx.lineTo(2.5, 0);
    ctx.lineTo(0, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-5, -2.5, 10, 3);
    ctx.restore();

    // Shield-guard barrier arc
    if (shieldGuard > 0) {
      ctx.strokeStyle = 'rgba(216, 180, 254, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 2, 26, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (stunTimer > 0) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -30, 14, 5, time * 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (unit.burnTimer > 0) {
      const f = Math.sin(time * 22) * 2.5;
      ctx.fillStyle = 'rgba(249, 115, 22, 0.72)';
      ctx.beginPath();
      ctx.moveTo(-12, 8);
      ctx.quadraticCurveTo(-5, -18 + f, 0, -6);
      ctx.quadraticCurveTo(6, -20 - f, 12, 8);
      ctx.closePath();
      ctx.fill();
    }

    if (!isEmblemMode) {
      ctx.font = '800 8px "Pretendard", "Malgun Gothic", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = phase2 ? '#fca5a5' : '#e9d5ff';
      ctx.fillText('👑 암흑기사', 0, 31);
    }

    ctx.restore();
  }

  /* =========================================================
   * 4C. FINAL BOSS: 프랑켄슈타인 좀비 (Frankenstein Zombie — WAVE 20 FINAL BOSS!)
   *     Hulking stitched musclebound undead monster with sparking neck bolts,
   *     iron wrist shackles, glowing chest reactor & MEGA ELECTRIC BEAM!
   * ========================================================= */
  function drawFrankensteinBoss(ctx, unit, time) {
    const {
      x, y, hitFlash = 0, walkOffset = 0, phase2 = false, shieldGuard = 0,
      stunTimer = 0, beamState = 'idle', beamAngle = Math.PI / 2, beamTimer = 0
    } = unit;

    ctx.save();
    ctx.translate(x, y);

    const scale = 1.82;
    ctx.scale(scale, scale);

    // Crackling bio-electric aura ring under feet
    ctx.save();
    ctx.rotate(time * (phase2 ? 1.6 : 0.6));
    const glow = ctx.createRadialGradient(0, 2, 10, 0, 2, 50);
    glow.addColorStop(0, phase2 ? 'rgba(239, 68, 68, 0.38)' : 'rgba(74, 222, 128, 0.32)');
    glow.addColorStop(0.6, phase2 ? 'rgba(168, 85, 247, 0.2)' : 'rgba(34, 211, 238, 0.18)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 2, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = phase2 ? 'rgba(248, 113, 113, 0.85)' : 'rgba(74, 222, 128, 0.78)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([7, 4]);
    ctx.beginPath();
    ctx.arc(0, 2, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Heavy ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.56)';
    ctx.beginPath();
    ctx.ellipse(0, 25, 27, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    const walk = time * (phase2 ? 3.8 : 2.6) + walkOffset;
    const bob = beamState !== 'idle' ? Math.sin(time * 32) * 1.1 : Math.sin(walk) * 2.1;
    ctx.translate(0, bob);

    const skin = hitFlash > 0 ? '#ffffff' : (phase2 ? '#6b7280' : '#9ca3af');
    const skinDark = hitFlash > 0 ? '#fecaca' : '#64748b';

    // Thick stomp legs & heavy bolted iron boots
    const legL = beamState !== 'idle' ? 0 : Math.sin(walk) * 2.8;
    const legR = beamState !== 'idle' ? 0 : -Math.sin(walk) * 2.8;
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-13, 14 + legL * 0.35, 9, 9);
    ctx.fillRect(4, 14 + legR * 0.35, 9, 9);
    ctx.fillStyle = '#52525b';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.fillRect(-14.5, 21 + legL * 0.35, 11.5, 4.5);
    ctx.strokeRect(-14.5, 21 + legL * 0.35, 11.5, 4.5);
    ctx.fillRect(3, 21 + legR * 0.35, 11.5, 4.5);
    ctx.strokeRect(3, 21 + legR * 0.35, 11.5, 4.5);

    // Massive muscular arms with iron wrist shackles & huge fists!
    const armSwing = beamState !== 'idle' ? -4 : Math.sin(walk) * 3.5;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 19, -2);
      ctx.rotate(side * (beamState !== 'idle' ? -0.22 : 0.14) + side * armSwing * 0.04);
      // Huge bicep/forearm
      ctx.fillStyle = skin;
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-5.5, -5, 11, 21, 5);
      ctx.fill();
      ctx.stroke();
      // Stitch scar on arm
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-3.5, 3);
      ctx.lineTo(3.5, 5);
      ctx.stroke();
      // Iron shackle cuff
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#cbd5e1';
      ctx.fillRect(-6, 10, 12, 4);
      ctx.strokeRect(-6, 10, 12, 4);
      // Enormous fist
      ctx.fillStyle = skinDark;
      ctx.beginPath();
      ctx.arc(0, 17, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Broad muscular torso + torn dark armored vest
    ctx.fillStyle = hitFlash > 0 ? '#fecaca' : '#1f2937';
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-19, -9);
    ctx.lineTo(19, -9);
    ctx.lineTo(15, 16);
    ctx.lineTo(-15, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Exposed muscular stitched chest core
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(-11, -8);
    ctx.lineTo(11, -8);
    ctx.lineTo(8, 10);
    ctx.lineTo(-8, 10);
    ctx.closePath();
    ctx.fill();

    // Glowing Bio-Electric Beam Reactor Core on chest!
    const corePulse = beamState === 'charging'
      ? 6.5 + Math.sin(time * 40) * 2
      : (beamState === 'firing' ? 7.5 : 4.2 + Math.sin(time * 8) * 0.8);
    ctx.fillStyle = beamState !== 'idle'
      ? (phase2 ? '#f87171' : '#67e8f9')
      : (phase2 ? '#ef4444' : '#4ade80');
    ctx.beginPath();
    ctx.arc(0, 1, corePulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 1, corePulse * 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Heavy iron chest straps & shoulder plates
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-16, -8);
    ctx.lineTo(14, 14);
    ctx.moveTo(16, -8);
    ctx.lineTo(-14, 14);
    ctx.stroke();

    // Twin iconic sparking STEEL NECK BOLTS!
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.1;
      ctx.fillRect(side === -1 ? -19 : 10, -14.5, 9, 4.2);
      ctx.strokeRect(side === -1 ? -19 : 10, -14.5, 9, 4.2);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(side === -1 ? -21 : 17.5, -16, 3.5, 7.2);

      // Electric sparks jumping off the neck bolts!
      const boltSpark = beamState !== 'idle' || Math.sin(time * 18 + side * 3) > 0.2;
      if (boltSpark) {
        ctx.strokeStyle = phase2 ? '#fca5a5' : '#67e8f9';
        ctx.lineWidth = 1.5;
        const bx = side * 20;
        ctx.beginPath();
        ctx.moveTo(bx, -12.5);
        ctx.lineTo(bx + side * 5, -18 + Math.sin(time * 45 + side) * 3);
        ctx.lineTo(bx + side * 2, -23);
        ctx.stroke();
      }
    }

    // Iconic flat-topped square Frankenstein Monster Head!
    ctx.fillStyle = skin;
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-11.5, -28, 23, 18.5, 3);
    ctx.fill();
    ctx.stroke();

    // Flat dark jagged hair cap
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.moveTo(-11.8, -28.5);
    ctx.lineTo(11.8, -28.5);
    ctx.lineTo(11.5, -23.5);
    ctx.lineTo(7, -25.5);
    ctx.lineTo(3, -23);
    ctx.lineTo(-1, -25.5);
    ctx.lineTo(-6, -23);
    ctx.lineTo(-11.5, -24.5);
    ctx.closePath();
    ctx.fill();

    // Forehead surgical stitch scar!
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-8, -21.5);
    ctx.lineTo(7, -20.5);
    for (let sx = -6; sx <= 5; sx += 3.5) {
      ctx.moveTo(sx, -23.2);
      ctx.lineTo(sx, -19.2);
    }
    ctx.stroke();

    // Heavy angry brow & blazing eyes
    ctx.fillStyle = beamState !== 'idle' ? '#67e8f9' : (phase2 ? '#ff1e56' : '#fef08a');
    ctx.fillRect(-7.5, -18, 5, 2.8);
    ctx.fillRect(2.5, -18, 5, 2.8);
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-9, -19);
    ctx.lineTo(-1.5, -17.2);
    ctx.moveTo(9, -19);
    ctx.lineTo(1.5, -17.2);
    ctx.stroke();

    // Grim stitched monster jaw
    ctx.fillStyle = '#18181b';
    ctx.fillRect(-7, -12.8, 14, 3);
    ctx.fillStyle = '#e2e8f0';
    for (let tx = -5.5; tx <= 4.5; tx += 3.2) {
      ctx.fillRect(tx, -12.6, 1.8, 2.4);
    }

    // Bio-Electric Guard Aura
    if (shieldGuard > 0) {
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.92)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (stunTimer > 0) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -34, 15, 5, time * 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (unit.burnTimer > 0) {
      const f = Math.sin(time * 22) * 2.5;
      ctx.fillStyle = 'rgba(249, 115, 22, 0.72)';
      ctx.beginPath();
      ctx.moveTo(-15, 10);
      ctx.quadraticCurveTo(-5, -22 + f, 0, -6);
      ctx.quadraticCurveTo(6, -24 - f, 15, 10);
      ctx.closePath();
      ctx.fill();
    }

    if (unit.shockTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      for (let b = 0; b < 3; b++) {
        const a = time * 14 + b * 2.1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 20, Math.sin(a) * 20);
        ctx.lineTo(Math.cos(a + 0.5) * 7, Math.sin(a + 0.5) * 7);
        ctx.lineTo(Math.cos(a + 1.1) * 22, Math.sin(a + 1.1) * 22);
        ctx.stroke();
      }
    }

    ctx.font = '800 8px "Pretendard", "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = phase2 ? '#fca5a5' : '#86efac';
    ctx.fillText('⚡ 프랑켄슈타인 좀비', 0, 35);

    ctx.restore();

    // Draw Charging Warning Sight Line OR Blazing Mega Electric Beam in World Space!
    if (beamState === 'charging' || beamState === 'firing') {
      const len = 760;
      const sx = x;
      const sy = y + 2;
      const ex = sx + Math.cos(beamAngle) * len;
      const ey = sy + Math.sin(beamAngle) * len;

      ctx.save();
      ctx.lineCap = 'round';
      if (beamState === 'charging') {
        const flash = 0.45 + Math.sin(time * 36) * 0.35;
        ctx.strokeStyle = phase2
          ? `rgba(239, 68, 68, ${flash})`
          : `rgba(74, 222, 128, ${flash})`;
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.setLineDash([]);

        // Charging energy orb gathering on chest
        const chargeR = 14 + Math.sin(time * 30) * 5;
        ctx.fillStyle = phase2 ? 'rgba(239, 68, 68, 0.55)' : 'rgba(56, 189, 248, 0.55)';
        ctx.beginPath();
        ctx.arc(sx, sy, chargeR, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // MEGA BIO-ELECTRIC BEAM FIRING!!
        const pulse = Math.sin(time * 50) * 5;
        const outerW = (phase2 ? 46 : 36) + pulse;
        // Outer glow
        ctx.strokeStyle = phase2 ? 'rgba(239, 68, 68, 0.42)' : 'rgba(34, 197, 94, 0.42)';
        ctx.lineWidth = outerW;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Electric mid core
        ctx.strokeStyle = phase2 ? '#f97316' : '#22d3ee';
        ctx.lineWidth = outerW * 0.48;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Blinding white beam heart
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = outerW * 0.2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Crackling lightning zigzag spiraling along the beam!
        const nx = -Math.sin(beamAngle);
        const ny = Math.cos(beamAngle);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let s = 0; s <= 18; s++) {
          const t = s / 18;
          const jitter = Math.sin(time * 65 + s * 2.4) * (phase2 ? 18 : 13);
          const px = sx + (ex - sx) * t + nx * jitter;
          const py = sy + (ey - sy) * t + ny * jitter;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Origin blast flare
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(sx, sy, 18 + pulse * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  /* =========================================================
   * 5. TURRETS (Blueprint 2: 화살 터렛 & 대포)
   * ========================================================= */
  function drawTurret(ctx, turret, time, selected = false) {
    const { x, y, type, level, angle, recoil = 0, range } = turret;

    ctx.save();
    ctx.translate(x, y);

    // Selection range circle
    if (selected) {
      ctx.fillStyle = 'rgba(139, 92, 246, 0.1)';
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, range, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (type === 'arrow') {
      // Blueprint 2: 화살 터렛 — 2 sturdy legs + triangular turret body + back quiver + front bow!
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.lineTo(-11, 15);
      ctx.moveTo(6, 4);
      ctx.lineTo(11, 15);
      ctx.stroke();

      ctx.save();
      ctx.rotate(angle);
      const kick = -recoil * 5;
      ctx.translate(kick, 0);

      // Rear quiver with 2 arrows sticking out
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-15, -6, 6, 12);
      ctx.strokeRect(-15, -6, 6, 12);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-15, -3);
      ctx.lineTo(-21, -6);
      ctx.moveTo(-15, 3);
      ctx.lineTo(-21, 5);
      ctx.stroke();

      // Triangular body
      ctx.fillStyle = level >= 3 ? '#4338ca' : (level === 2 ? '#3b82f6' : '#64748b');
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-9, -9);
      ctx.lineTo(10, 0);
      ctx.lineTo(-9, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Front bow arc & string
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(8, 0, 11, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(10, -10.5);
      ctx.lineTo(10, 10.5);
      ctx.stroke();
      ctx.restore();
    } else {
      // Blueprint 2: 대포 — Round pedestal base + body + TWIN BARRELS + top sparkling fuse!
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 11, 17, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.rotate(angle);
      const kick = -recoil * 7;
      ctx.translate(kick, 0);

      // Twin barrels!
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.fillRect(4, -9, 17, 6.5);
      ctx.strokeRect(4, -9, 17, 6.5);
      ctx.fillRect(4, 2.5, 17, 6.5);
      ctx.strokeRect(4, 2.5, 17, 6.5);

      // Cannon turret housing
      ctx.fillStyle = level >= 3 ? '#991b1b' : (level === 2 ? '#b45309' : '#334155');
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-11, -11, 18, 22, 5);
      ctx.fill();
      ctx.stroke();

      // Sparkling top fuse
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, -10);
      ctx.quadraticCurveTo(-10, -16, -14, -13);
      ctx.stroke();
      const sparkR = 2.2 + Math.sin(time * 24) * 1.1;
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(-14.5, -13, sparkR, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // Level stars badge below turret
    const stars = '★'.repeat(level);
    ctx.font = '800 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    ctx.fillText(stars, 0, 26);

    ctx.restore();
  }

  /* =========================================================
   * 6. ZOMBIES (Normal, Runner, Armored, Venom, Giant Boss)
   * ========================================================= */
  function drawZombie(ctx, z, time) {
    const { x, y, r, type, hp, maxHp, hitFlash, stunTimer, walkOffset } = z;
    const wobble = Math.sin(time * (type === 'runner' ? 14 : 8) + walkOffset) * 2.2;

    ctx.save();
    ctx.translate(x, y);

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.85, r * 0.85, r * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Palette per zombie type
    let skin = '#65a30d';
    let cloth = '#3f3f46';
    let eye = '#ef4444';
    if (type === 'runner') {
      skin = '#84cc16';
      cloth = '#7f1d1d';
      eye = '#fde047';
    } else if (type === 'armored') {
      skin = '#4d7c0f';
      cloth = '#475569';
      eye = '#f97316';
    } else if (type === 'venom') {
      skin = '#22c55e';
      cloth = '#14532d';
      eye = '#a3e635';
    } else if (type === 'boss') {
      skin = '#3f6212';
      cloth = '#3b0764';
      eye = '#ff004c';
    }

    if (hitFlash > 0) {
      skin = '#ffffff';
      cloth = '#fecaca';
    }

    ctx.translate(0, wobble * 0.5);

    // Outstretched zombie arms reaching downward toward tower
    ctx.strokeStyle = skin;
    ctx.lineWidth = Math.max(3.5, r * 0.28);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, -2);
    ctx.lineTo(-r * 0.85, r * 0.65 + wobble);
    ctx.moveTo(r * 0.65, -2);
    ctx.lineTo(r * 0.85, r * 0.65 - wobble);
    ctx.stroke();

    // Torso
    ctx.fillStyle = cloth;
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-r * 0.68, -r * 0.35, r * 1.36, r * 1.05, r * 0.35);
    ctx.fill();
    ctx.stroke();

    // Armored shoulder plates or Boss horns
    if (type === 'armored' || type === 'boss') {
      ctx.fillStyle = type === 'boss' ? '#581c87' : '#94a3b8';
      ctx.beginPath();
      ctx.arc(-r * 0.62, -r * 0.15, r * 0.32, 0, Math.PI * 2);
      ctx.arc(r * 0.62, -r * 0.15, r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.arc(0, -r * 0.42, r * 0.58, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Boss crown/horns
    if (type === 'boss') {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, -r * 0.82);
      ctx.lineTo(-r * 0.72, -r * 1.35);
      ctx.lineTo(-r * 0.18, -r * 0.92);
      ctx.moveTo(r * 0.45, -r * 0.82);
      ctx.lineTo(r * 0.72, -r * 1.35);
      ctx.lineTo(r * 0.18, -r * 0.92);
      ctx.fill();
    }

    // Glowing zombie eyes
    ctx.fillStyle = eye;
    ctx.beginPath();
    ctx.arc(-r * 0.2, -r * 0.4, Math.max(1.8, r * 0.12), 0, Math.PI * 2);
    ctx.arc(r * 0.2, -r * 0.4, Math.max(1.8, r * 0.12), 0, Math.PI * 2);
    ctx.fill();

    // Stunned ring indicator (from Shield Bash)
    if (stunTimer > 0) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -r * 1.12, r * 0.55, r * 0.22, time * 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Burning flame overlay (from Flamethrower!)
    if (z.burnTimer > 0) {
      const f1 = Math.sin(time * 22 + walkOffset) * 2.5;
      ctx.fillStyle = 'rgba(249, 115, 22, 0.78)';
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, 2);
      ctx.quadraticCurveTo(-r * 0.2, -r * 1.1 + f1, 0, -r * 0.65);
      ctx.quadraticCurveTo(r * 0.25, -r * 1.2 - f1, r * 0.55, 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.beginPath();
      ctx.arc(0, -r * 0.2, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }

    // Electrocuted lightning arcs crackling on zombie!
    if (z.shockTimer > 0) {
      ctx.strokeStyle = Math.sin(time * 40 + walkOffset) > 0 ? '#38bdf8' : '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-r * 0.8, -r * 0.7);
      ctx.lineTo(-r * 0.2, -r * 0.1);
      ctx.lineTo(r * 0.35, -r * 0.6);
      ctx.lineTo(r * 0.8, r * 0.4);
      ctx.stroke();
    }

    // HP Bar above zombie (when injured or boss)
    if (hp < maxHp || type === 'boss') {
      const bw = Math.max(24, r * 1.8);
      const bh = type === 'boss' ? 6 : 4;
      const bx = -bw / 2;
      const by = -r * 1.25 - 4;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = type === 'boss' ? '#ef4444' : '#22c55e';
      ctx.fillRect(bx, by, bw * Math.max(0, hp / maxHp), bh);
    }

    ctx.restore();
  }

  /* =========================================================
   * 7. PROJECTILES, GRENADE, DROPS
   * ========================================================= */
  function drawProjectile(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);

    if (p.kind === 'arrow') {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(9, 0);
      ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(6, -3.5);
      ctx.lineTo(6, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(-14, -3);
      ctx.moveTo(-11, 0);
      ctx.lineTo(-14, 3);
      ctx.stroke();
    } else if (p.kind === 'kunai') {
      ctx.rotate(p.spin || 0);
      ctx.fillStyle = p.boosted ? '#fde047' : '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(-3, -4);
      ctx.lineTo(-3, 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(-6.5, 0, 2.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.kind === 'cannonball') {
      const grad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 7);
      grad.addColorStop(0, '#94a3b8');
      grad.addColorStop(0.5, '#1e293b');
      grad.addColorStop(1, '#020617');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(251, 146, 60, 0.75)';
      ctx.beginPath();
      ctx.arc(-6, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'bullet') {
      // High-velocity golden Gatling tracer round
      ctx.strokeStyle = p.boosted ? '#fef08a' : '#fbbf24';
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(6, 0);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(6, 0, 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'towerBolt') {
      // Glowing sapphire-blue arcane bolt fired by the Main Stone Tower (포탑)!
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(7, 0);
      ctx.stroke();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(9, 0);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(8, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'darkSlash') {
      // Frankenstein Bio-Electric Shockwave Blast!
      ctx.strokeStyle = p.phase2 ? '#ef4444' : '#4ade80';
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-4, 0, 15, -1.1, 1.1);
      ctx.stroke();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-2, 0, 14, -0.8, 0.8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGrenade(ctx, g, time) {
    // Target blast danger ring
    ctx.save();
    const pulse = 0.45 + Math.sin(time * 20) * 0.25;
    ctx.strokeStyle = `rgba(239, 68, 68, ${pulse})`;
    ctx.fillStyle = 'rgba(239, 68, 68, 0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(g.tx, g.ty, g.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Arc height
    const arcZ = Math.sin(g.progress * Math.PI) * 58;
    // Shadow on ground
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(g.x, g.y + 4, 8, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pineapple grenade body (Blueprint 2)
    ctx.translate(g.x, g.y - arcZ);
    ctx.rotate(g.progress * 10);
    ctx.fillStyle = '#4d7c0f';
    ctx.strokeStyle = '#d9f99d';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 1, 6.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Grid lines on grenade
    ctx.strokeStyle = '#1a2e05';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(0, 9);
    ctx.moveTo(-6, 1);
    ctx.lineTo(6, 1);
    ctx.stroke();
    // Glowing fuse spark
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(3, -8, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSkyMissile(ctx, m, time) {
    // Ground target crosshair ring where missile will impact
    ctx.save();
    const pulse = 0.4 + Math.sin(time * 24) * 0.22;
    ctx.strokeStyle = `rgba(56, 189, 248, ${pulse})`;
    ctx.fillStyle = 'rgba(239, 68, 68, 0.11)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(m.tx, m.ty, m.radius * (0.35 + m.progress * 0.65), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (m.delay > 0) {
      ctx.restore();
      return;
    }

    // Missile streaking down from the sky!
    ctx.translate(m.x, m.y);
    ctx.rotate(m.angle);

    // Fiery exhaust trail behind missile
    const grad = ctx.createLinearGradient(-38, 0, -8, 0);
    grad.addColorStop(0, 'rgba(249, 115, 22, 0)');
    grad.addColorStop(0.5, 'rgba(249, 115, 22, 0.75)');
    grad.addColorStop(1, '#fef08a');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, 0);
    ctx.lineTo(-8, 0);
    ctx.stroke();

    // Red rear fins
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(-10, -4);
    ctx.lineTo(-16, -9);
    ctx.lineTo(-6, -4);
    ctx.moveTo(-10, 4);
    ctx.lineTo(-16, 9);
    ctx.lineTo(-6, 4);
    ctx.fill();

    // Metallic missile body
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-11, -4.5, 19, 9, 3);
    ctx.fill();
    ctx.stroke();

    // Red warhead nose cone
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(8, -4.5);
    ctx.lineTo(16, 0);
    ctx.lineTo(8, 4.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawPickup(ctx, item, time) {
    const bob = Math.sin(time * 6 + item.x) * 3;
    ctx.save();
    ctx.translate(item.x, item.y + bob);

    if (item.kind === 'gold') {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-2, -2, 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.kind === 'heal') {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 2, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(-2.5, -9, 5, 5);
    } else if (item.kind === 'power') {
      ctx.fillStyle = '#a855f7';
      ctx.strokeStyle = '#f5d0fe';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-4, -9, 8, 17, 3);
      ctx.fill();
      ctx.stroke();
    } else if (item.kind === 'grenade') {
      ctx.fillStyle = '#65a30d';
      ctx.strokeStyle = '#d9f99d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 1, 6, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  return {
    ICONS,
    getRoadBounds,
    drawStage,
    drawMainTower,
    drawDefenderHero,
    drawDarkKnight,
    drawFrankensteinBoss,
    drawTurret,
    drawZombie,
    drawProjectile,
    drawGrenade,
    drawSkyMissile,
    drawPickup
  };
})();
