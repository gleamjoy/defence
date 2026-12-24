/* 암흑기사 디펜스 (Dark Knight Defense) — Core Game Engine */
(() => {
  const WORLD_W = 900;
  const WORLD_H = 720;
  const HORIZON_Y = 82;
  const MAX_WAVES = 20;
  const NORMAL_HERO_HP = 240;
  const DARK_FORM_HP = 10000000;
  const DARK_FORM_DURATION = 50.0;
  const FRANKENSTEIN_HP = 10000000;
  const FRANKENSTEIN_SPEED = 8;

  /* =========================================================
   * DATA DEFINITIONS (Weapons, Turrets, Shop Supplies)
   * ========================================================= */
  const WEAPON_DEFS = [
    {
      id: 'sword',
      key: '1',
      name: '검',
      icon: 'sword',
      desc: '넓은 부채꼴 참격 + 넉백',
      baseDmg: 34,
      dmgPerLv: 11,
      cooldown: 0.34,
      range: 84
    },
    {
      id: 'shield',
      key: '2',
      name: '방패',
      icon: 'shield',
      desc: '피해 55% 감소 + 충격파 기절',
      baseDmg: 28,
      dmgPerLv: 9,
      cooldown: 0.62,
      range: 92
    },
    {
      id: 'spear',
      key: '3',
      name: '창',
      icon: 'spear',
      desc: '긴 직선 관통 찌르기',
      baseDmg: 44,
      dmgPerLv: 14,
      cooldown: 0.48,
      range: 142
    },
    {
      id: 'bow',
      key: '4',
      name: '활',
      icon: 'bow',
      desc: '장거리 고속 화살 사격',
      baseDmg: 30,
      dmgPerLv: 10,
      cooldown: 0.28,
      range: 460
    },
    {
      id: 'kunai',
      key: '5',
      name: '쿠나이',
      icon: 'kunai',
      desc: '부채꼴 다중 표창 투척',
      baseDmg: 19,
      dmgPerLv: 6,
      cooldown: 0.32,
      range: 340
    },
    {
      id: 'flamethrower',
      key: '6',
      name: '화염방사기',
      icon: 'flamethrower',
      desc: '전방 화염 방사 + 지속 화상 피해',
      baseDmg: 14,
      dmgPerLv: 5,
      cooldown: 0.11,
      range: 175
    },
    {
      id: 'hammer',
      key: '7',
      name: '해머',
      icon: 'hammer',
      desc: '강력한 지면 강타 + 광역 충격파 기절',
      baseDmg: 72,
      dmgPerLv: 22,
      cooldown: 0.78,
      range: 110
    },
    {
      id: 'gatling',
      key: '8',
      name: '개틀링건',
      icon: 'gatling',
      desc: '초고속 다연발 탄막 (3~5발 동시 연사, Lv.5+ 관통)',
      baseDmg: 12,
      dmgPerLv: 4,
      cooldown: 0.085,
      range: 400,
      unlockKills: 10
    },
    {
      id: 'laser',
      key: '9',
      name: '레이저건',
      icon: 'laser',
      desc: '끊기지 않는 지속 관통 플라즈마 광선',
      baseDmg: 18,
      dmgPerLv: 6,
      cooldown: 0.09,
      range: 460
    },
    {
      id: 'gauntlet',
      key: '0',
      name: '건틀렛',
      icon: 'gauntlet',
      desc: '땅을 강타해 10초간 유지되는 균열 생성 (둔화 + 진동 피해)',
      baseDmg: 68,
      dmgPerLv: 20,
      cooldown: 0.85,
      range: 120
    }
  ];

  const TURRET_DEFS = {
    arrow: {
      id: 'arrow',
      key: 'Q',
      name: '화살 터렛',
      icon: 'arrowTurret',
      cost: 60,
      levels: [
        { dmg: 22, range: 245, cooldown: 0.52, upgCost: 75 },
        { dmg: 36, range: 270, cooldown: 0.43, upgCost: 120 },
        { dmg: 54, range: 295, cooldown: 0.36, upgCost: 190 },
        { dmg: 78, range: 320, cooldown: 0.31, upgCost: 280 },
        { dmg: 112, range: 350, cooldown: 0.26, upgCost: null }
      ]
    },
    cannon: {
      id: 'cannon',
      key: 'E',
      name: '대포',
      icon: 'cannonTurret',
      cost: 110,
      levels: [
        { dmg: 52, range: 260, cooldown: 1.48, splash: 70, upgCost: 115 },
        { dmg: 86, range: 285, cooldown: 1.28, splash: 82, upgCost: 180 },
        { dmg: 130, range: 310, cooldown: 1.12, splash: 94, upgCost: 270 },
        { dmg: 190, range: 335, cooldown: 0.98, splash: 108, upgCost: 390 },
        { dmg: 275, range: 360, cooldown: 0.86, splash: 124, upgCost: null }
      ]
    }
  };

  /* =========================================================
   * DOM ELEMENTS
   * ========================================================= */
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const emblemCanvas = document.getElementById('emblem-canvas');
  const emblemCtx = emblemCanvas.getContext('2d');

  const ui = {
    towerHpText: document.getElementById('tower-hp-text'),
    towerHpBar: document.getElementById('tower-hp-bar'),
    heroStatPill: document.getElementById('hero-stat-pill'),
    heroIcon: document.getElementById('hero-icon'),
    heroName: document.getElementById('hero-name'),
    heroHpText: document.getElementById('hero-hp-text'),
    heroHpBar: document.getElementById('hero-hp-bar'),
    waveNum: document.getElementById('wave-num'),
    waveStatus: document.getElementById('wave-status'),
    btnNextWave: document.getElementById('btn-next-wave'),
    goldText: document.getElementById('gold-text'),
    killText: document.getElementById('kill-text'),
    bossHud: document.getElementById('boss-hud'),
    bossName: document.getElementById('boss-name'),
    bossHpBar: document.getElementById('boss-hp-bar'),
    buffBanner: document.getElementById('buff-banner'),
    buffTimer: document.getElementById('buff-timer'),
    ultBanner: document.getElementById('ult-banner'),
    ultTimer: document.getElementById('ult-timer'),
    darkBanner: document.getElementById('dark-banner'),
    darkTimer: document.getElementById('dark-timer'),
    modeBanner: document.getElementById('mode-banner'),
    modeBannerText: document.getElementById('mode-banner-text'),
    btnCancelMode: document.getElementById('btn-cancel-mode'),
    turretPanel: document.getElementById('turret-panel'),
    tpTitle: document.getElementById('tp-title'),
    tpStats: document.getElementById('tp-stats'),
    tpUpgrade: document.getElementById('tp-upgrade'),
    tpSell: document.getElementById('tp-sell'),
    tpClose: document.getElementById('tp-close'),
    overlayTitle: document.getElementById('overlay-title'),
    overlayUpgrade: document.getElementById('overlay-upgrade'),
    overlayPause: document.getElementById('overlay-pause'),
    overlayEnd: document.getElementById('overlay-end'),
    shopGold: document.getElementById('shop-gold'),
    weaponUpgradeList: document.getElementById('weapon-upgrade-list'),
    supplyList: document.getElementById('supply-list'),
    endBadge: document.getElementById('end-badge'),
    endTitle: document.getElementById('end-title'),
    endDesc: document.getElementById('end-desc'),
    endWave: document.getElementById('end-wave'),
    endKills: document.getElementById('end-kills'),
    endGold: document.getElementById('end-gold'),
    btnEndless: document.getElementById('btn-endless'),
    weaponSlots: document.getElementById('weapon-slots'),
    turretSlots: document.getElementById('turret-slots'),
    itemSlots: document.getElementById('item-slots'),
    btnMute: document.getElementById('btn-mute'),
    btnSpeed: document.getElementById('btn-speed'),
    btnTouchToggle: document.getElementById('btn-touch-toggle'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnTitleFullscreen: document.getElementById('btn-title-fullscreen'),
    toastBanner: document.getElementById('toast-banner'),
    mobileControls: document.getElementById('mobile-controls'),
    joystickZone: document.getElementById('joystick-zone'),
    joystickKnob: document.getElementById('joystick-knob'),
    mBtnDark: document.getElementById('m-btn-dark'),
    mDarkLabel: document.getElementById('m-dark-label'),
    mBtnUlt: document.getElementById('m-btn-ult'),
    mUltLabel: document.getElementById('m-ult-label'),
    mBtnGrenade: document.getElementById('m-btn-grenade'),
    mCntGrenade: document.getElementById('m-cnt-grenade'),
    mBtnHeal: document.getElementById('m-btn-heal'),
    mCntHeal: document.getElementById('m-cnt-heal'),
    mBtnPower: document.getElementById('m-btn-power'),
    mCntPower: document.getElementById('m-cnt-power')
  };

  /* =========================================================
   * GAME STATE & VIEWPORT TRANSFORM
   * ========================================================= */
  let state = null;
  let view = { scale: 1, offsetX: 0, offsetY: 0, width: 900, height: 720 };
  const keys = new Set();
  const mouse = { x: WORLD_W / 2, y: WORLD_H / 2, down: false, screenX: 0, screenY: 0 };
  const joy = { active: false, pointerId: null, dx: 0, dy: 0, maxR: 38 };
  let touchUiVisible = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || window.innerWidth <= 760;

  function createFreshState() {
    const weaponLevels = {};
    WEAPON_DEFS.forEach((w) => { weaponLevels[w.id] = 1; });

    return {
      phase: 'title', // title | playing | paused | shop | victory | gameover
      time: 0,
      gameSpeed: 1,
      endless: false,
      wave: 0,
      waveActive: false,
      waveCountdown: 0,
      spawnQueue: [],
      spawnTimer: 0,
      gold: 160,
      totalGoldEarned: 160,
      kills: 0,
      gatlingUnlocked: false,
      shake: 0,
      mode: 'combat', // combat | build_arrow | build_cannon | throw_grenade
      selectedTurretId: null,
      nextId: 1,

      tower: {
        x: WORLD_W * 0.5,
        y: WORLD_H - 64,
        r: 44,
        hp: 2000,
        maxHp: 2000,
        armorLv: 1,
        fireTimer: 0,
        range: 310,
        hitFlash: 0
      },

      hero: {
        x: WORLD_W * 0.5,
        y: WORLD_H - 165,
        r: 17,
        hp: NORMAL_HERO_HP,
        maxHp: NORMAL_HERO_HP,
        speed: 240,
        angle: -Math.PI / 2,
        weapon: 'sword',
        attackCd: 0,
        swingTimer: 0,
        walkPhase: 0,
        powerBuff: 0,
        darkForm: false,
        darkFormTimer: 0,
        breathCd: 0,
        hitFlash: 0,
        dead: false,
        respawnTimer: 0,
        targetId: null,
        laserActive: false,
        laserSoundCd: 0,
        jumpTimer: 0,
        jumpDuration: 0.85,
        jumpZ: 0,
        ultCd: 0,
        ultMaxCd: 20,
        ultActiveTimer: 0,
        ultShockTick: 0,
        ultMissileTick: 0
      },

      weaponLevels,
      items: {
        grenade: 3,
        heal: 2,
        power: 2
      },

      turrets: [],
      zombies: [],
      projectiles: [],
      enemyProjectiles: [],
      grenades: [],
      missiles: [],
      cracks: [],
      pickups: [],
      effects: [],
      floatTexts: []
    };
  }

  /* =========================================================
   * HUD BUILDERS & UPDATES
   * ========================================================= */
  function buildBottomDock() {
    ui.weaponSlots.innerHTML = WEAPON_DEFS.map((w) => `
      <button class="slot-btn" data-weapon="${w.id}" title="${w.name}: ${w.desc}">
        <span class="slot-key">${w.key}</span>
        <span class="slot-badge" id="wlv-${w.id}">Lv.1</span>
        <div class="slot-icon">${Sprites.ICONS[w.icon]}</div>
        <span class="slot-name">${w.name}</span>
      </button>
    `).join('');

    ui.turretSlots.innerHTML = ['arrow', 'cannon'].map((id) => {
      const t = TURRET_DEFS[id];
      return `
        <button class="slot-btn" data-turret="${id}" title="${t.name} 설치 (${t.cost}G)">
          <span class="slot-key">${t.key}</span>
          <span class="slot-badge">${t.cost}G</span>
          <div class="slot-icon">${Sprites.ICONS[t.icon]}</div>
          <span class="slot-name">${t.name}</span>
        </button>
      `;
    }).join('');

    const itemSpecs = [
      { id: 'darkForm', key: 'Z', name: '흑화', icon: 'darkForm', title: '흑화 능력: 50초간 고질라로 변신! 체력 10,000,000 + 괴수 방사능 열선 (Z)' },
      { id: 'ultimate', key: 'X', name: '필살기', icon: 'ultimate', title: '점프 시 모든 좀비 감전 + 하늘에서 미사일 폭격! (Space/X)' },
      { id: 'grenade', key: 'F', name: '수류탄', icon: 'grenade', title: '가장 가까운 적에게 수류탄 투척 (광역 폭발)' },
      { id: 'heal', key: 'R', name: '회복 포션', icon: 'healPotion', title: '플레이어 및 포탑(+180) 체력 회복' },
      { id: 'power', key: 'T', name: '힘 포션', icon: 'powerPotion', title: '10초간 공격력 2배 · 공속/이속 대폭 증가' }
    ];
    ui.itemSlots.innerHTML = itemSpecs.map((it) => `
      <button class="slot-btn ${it.id === 'ultimate' ? 'ult-slot' : (it.id === 'darkForm' ? 'dark-slot' : '')}" data-item="${it.id}" title="${it.title}">
        <span class="slot-key">${it.key}</span>
        <span class="slot-badge count" id="cnt-${it.id}">${(it.id === 'ultimate' || it.id === 'darkForm') ? 'READY' : 'x0'}</span>
        <div class="slot-icon">${Sprites.ICONS[it.icon]}</div>
        <span class="slot-name">${it.name}</span>
      </button>
    `).join('');

    // Slot click handlers
    ui.weaponSlots.querySelectorAll('.slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectWeapon(btn.dataset.weapon));
    });
    ui.turretSlots.querySelectorAll('.slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => toggleBuildMode(btn.dataset.turret));
    });
    ui.itemSlots.querySelectorAll('.slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.item;
        if (id === 'darkForm') {
          toggleDarkForm();
        } else if (id === 'ultimate') {
          useJumpUltimate();
        } else if (id === 'grenade') {
          toggleGrenadeAimMode();
        } else if (id === 'heal') {
          useHealPotion();
        } else if (id === 'power') {
          usePowerPotion();
        }
      });
    });
  }

  function syncHud() {
    if (!state) return;

    // Tower & Hero bars
    const tRatio = Math.max(0, state.tower.hp / state.tower.maxHp) * 100;
    ui.towerHpText.textContent = `${Math.ceil(state.tower.hp).toLocaleString()} / ${state.tower.maxHp.toLocaleString()}`;
    ui.towerHpBar.style.width = `${tRatio}%`;

    const hRatio = Math.max(0, state.hero.hp / state.hero.maxHp) * 100;
    ui.heroHpText.textContent = state.hero.dead
      ? `부활 ${state.hero.respawnTimer.toFixed(1)}s`
      : `${Math.ceil(state.hero.hp).toLocaleString()} / ${state.hero.maxHp.toLocaleString()}`;
    ui.heroHpBar.style.width = `${hRatio}%`;
    if (ui.heroStatPill) ui.heroStatPill.classList.toggle('dark-mode', state.hero.darkForm);
    if (ui.heroIcon) ui.heroIcon.textContent = state.hero.darkForm ? '🦖' : '⚔️';
    if (ui.heroName) ui.heroName.textContent = state.hero.darkForm ? '흑화 고질라' : '암흑기사';

    // Wave info
    ui.waveNum.textContent = state.endless
      ? `${state.wave} (무한)`
      : `${Math.max(1, state.wave)} / ${MAX_WAVES}`;

    if (state.waveActive) {
      const remaining = state.zombies.length + state.spawnQueue.length;
      ui.waveStatus.textContent = `남은 좀비 ${remaining}마리`;
      ui.btnNextWave.classList.add('hidden');
    } else if (state.phase === 'playing') {
      ui.waveStatus.textContent = `다음 웨이브 ${Math.ceil(state.waveCountdown)}초`;
      ui.btnNextWave.classList.remove('hidden');
    }

    ui.goldText.textContent = Math.floor(state.gold);
    ui.killText.textContent = state.kills;

    // Boss HP bar (Final Boss 프랑켄슈타인 좀비 or Mid-Boss 거대 좀비 군주)
    const finalBoss = state.zombies.find((z) => z.type === 'frankenstein');
    const midBoss = state.zombies.find((z) => z.type === 'boss');
    const activeBoss = finalBoss || midBoss;
    if (activeBoss) {
      ui.bossHud.classList.remove('hidden');
      if (activeBoss.type === 'frankenstein') {
        const curHpStr = Math.ceil(activeBoss.hp).toLocaleString();
        const maxHpStr = activeBoss.maxHp.toLocaleString();
        ui.bossName.textContent = activeBoss.phase2
          ? `🔥 최종 보스: 프랑켄슈타인 좀비 [과전류 폭주! PHASE 2] (${curHpStr} / ${maxHpStr})`
          : `⚡ 최종 보스: 프랑켄슈타인 좀비 (FINAL WAVE ${state.wave} · ${curHpStr} / ${maxHpStr})`;
      } else {
        ui.bossName.textContent = `중간 보스: 거대 좀비 군주 (WAVE ${state.wave})`;
      }
      ui.bossHpBar.style.width = `${Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100)}%`;
    } else {
      ui.bossHud.classList.add('hidden');
    }

    if (ui.btnSpeed) {
      ui.btnSpeed.textContent = state.gameSpeed > 1 ? '⏩ 2x' : '⏩ 1x';
    }

    // Power potion banner
    if (state.hero.powerBuff > 0) {
      ui.buffBanner.classList.remove('hidden');
      ui.buffTimer.textContent = state.hero.powerBuff.toFixed(1);
    } else {
      ui.buffBanner.classList.add('hidden');
    }

    // Ultimate 20s storm banner
    if (state.hero.ultActiveTimer > 0) {
      ui.ultBanner.classList.remove('hidden');
      ui.ultTimer.textContent = state.hero.ultActiveTimer.toFixed(1);
    } else {
      ui.ultBanner.classList.add('hidden');
    }

    // Dark Form (흑화 고질라) 50s active banner
    if (ui.darkBanner) {
      if (state.hero.darkForm && state.hero.darkFormTimer > 0) {
        ui.darkBanner.classList.remove('hidden');
        if (ui.darkTimer) ui.darkTimer.textContent = state.hero.darkFormTimer.toFixed(1);
      } else {
        ui.darkBanner.classList.add('hidden');
      }
    }

    // Mode banner
    if (state.mode === 'build_arrow') {
      ui.modeBanner.classList.remove('hidden');
      ui.modeBannerText.textContent = '🏹 화살 터렛 배치 — 원하는 위치를 클릭하세요 (60G)';
    } else if (state.mode === 'build_cannon') {
      ui.modeBanner.classList.remove('hidden');
      ui.modeBannerText.textContent = '💣 쌍열 대포 배치 — 원하는 위치를 클릭하세요 (110G)';
    } else if (state.mode === 'throw_grenade') {
      ui.modeBanner.classList.remove('hidden');
      ui.modeBannerText.textContent = '💥 수류탄 투척 — 던질 위치를 클릭하세요';
    } else {
      ui.modeBanner.classList.add('hidden');
    }

    // Active states & counts on bottom dock
    ui.weaponSlots.querySelectorAll('.slot-btn').forEach((btn) => {
      const wid = btn.dataset.weapon;
      const unlocked = isWeaponUnlocked(wid);
      const wDef = WEAPON_DEFS.find((w) => w.id === wid);
      btn.classList.toggle('active', unlocked && state.mode === 'combat' && state.hero.weapon === wid);
      btn.classList.toggle('locked', !unlocked);
      const lvEl = document.getElementById(`wlv-${wid}`);
      if (lvEl) {
        if (!unlocked && wDef && wDef.unlockKills) {
          lvEl.textContent = `🔒${state.kills}/${wDef.unlockKills}`;
        } else {
          lvEl.textContent = `Lv.${state.weaponLevels[wid]}`;
        }
      }
    });

    ui.turretSlots.querySelectorAll('.slot-btn').forEach((btn) => {
      const tid = btn.dataset.turret;
      const cost = TURRET_DEFS[tid].cost;
      btn.classList.toggle('active', state.mode === `build_${tid}`);
      btn.classList.toggle('cant-afford', state.gold < cost);
    });

    ['grenade', 'heal', 'power'].forEach((id) => {
      const cntEl = document.getElementById(`cnt-${id}`);
      if (cntEl) cntEl.textContent = `x${state.items[id]}`;
      const btn = ui.itemSlots.querySelector(`[data-item="${id}"]`);
      if (btn) {
        btn.classList.toggle('cant-afford', state.items[id] <= 0);
        btn.classList.toggle('active', id === 'grenade' && state.mode === 'throw_grenade');
      }
    });

    // Dark Form (흑화) slot live status
    const darkCnt = document.getElementById('cnt-darkForm');
    const darkBtn = ui.itemSlots.querySelector('[data-item="darkForm"]');
    if (darkCnt && darkBtn) {
      darkCnt.textContent = state.hero.darkForm
        ? `${Math.ceil(state.hero.darkFormTimer)}s`
        : 'READY';
      darkBtn.classList.toggle('dark-active', state.hero.darkForm);
      darkBtn.classList.toggle('cant-afford', state.hero.dead);
    }

    // Ultimate Skill slot live status
    const ultCnt = document.getElementById('cnt-ultimate');
    const ultBtn = ui.itemSlots.querySelector('[data-item="ultimate"]');
    const ultActive = state.hero.ultActiveTimer > 0;
    const ultReady = !ultActive && state.hero.ultCd <= 0 && !state.hero.dead;
    if (ultCnt && ultBtn) {
      if (ultActive) {
        ultCnt.textContent = `⚡${Math.ceil(state.hero.ultActiveTimer)}s`;
      } else {
        ultCnt.textContent = ultReady ? 'READY' : `${Math.ceil(state.hero.ultCd)}s`;
      }
      ultBtn.classList.toggle('ult-ready', ultReady || ultActive);
      ultBtn.classList.toggle('cant-afford', !ultReady && !ultActive);
    }

    // Sync Mobile Quick Action Pad & Visibility
    if (ui.mobileControls) {
      const showMob = touchUiVisible && state.phase === 'playing';
      ui.mobileControls.classList.toggle('hidden', !showMob);
      if (ui.mDarkLabel && ui.mBtnDark) {
        ui.mDarkLabel.textContent = state.hero.darkForm
          ? `${Math.ceil(state.hero.darkFormTimer)}s`
          : '흑화';
        ui.mBtnDark.classList.toggle('active', state.hero.darkForm);
        ui.mBtnDark.classList.toggle('disabled', state.hero.dead);
      }
      if (ui.mUltLabel && ui.mBtnUlt) {
        ui.mUltLabel.textContent = ultActive
          ? `${Math.ceil(state.hero.ultActiveTimer)}s`
          : (ultReady ? '필살기' : `${Math.ceil(state.hero.ultCd)}s`);
        ui.mBtnUlt.classList.toggle('disabled', !ultReady && !ultActive);
      }
      if (ui.mCntGrenade) {
        ui.mCntGrenade.textContent = state.items.grenade;
        ui.mBtnGrenade.classList.toggle('disabled', state.items.grenade <= 0);
      }
      if (ui.mCntHeal) {
        ui.mCntHeal.textContent = state.items.heal;
        ui.mBtnHeal.classList.toggle('disabled', state.items.heal <= 0);
      }
      if (ui.mCntPower) {
        ui.mCntPower.textContent = state.items.power;
        ui.mBtnPower.classList.toggle('disabled', state.items.power <= 0);
      }
    }

    updateSelectedTurretPanel();
  }

  /* =========================================================
   * SHOP / UPGRADE MODAL
   * ========================================================= */
  function openShop() {
    if (!state || (state.phase !== 'playing' && state.phase !== 'shop')) return;
    state.phase = 'shop';
    ui.overlayUpgrade.classList.remove('hidden');
    renderShop();
  }

  function closeShop() {
    if (!state || state.phase !== 'shop') return;
    state.phase = 'playing';
    ui.overlayUpgrade.classList.add('hidden');
  }

  function renderShop() {
    ui.shopGold.textContent = Math.floor(state.gold);

    // Weapons column (up to Lv.10 for 50 waves!)
    ui.weaponUpgradeList.innerHTML = WEAPON_DEFS.map((w) => {
      const unlocked = isWeaponUnlocked(w.id);
      const lv = state.weaponLevels[w.id];
      const maxLv = 10;
      const cost = Math.round(55 + (lv - 1) * 50 + Math.pow(lv - 1, 1.55) * 18);
      const curDmg = Math.round(w.baseDmg + (lv - 1) * w.dmgPerLv * (1 + (lv - 1) * 0.14));
      const nextDmg = Math.round(w.baseDmg + lv * w.dmgPerLv * (1 + lv * 0.14));
      const maxed = lv >= maxLv;
      if (!unlocked) {
        return `
          <div class="shop-item locked-item">
            <div class="shop-item-info">
              <span class="shop-item-title">🔒 ${w.name} (잠김)</span>
              <span class="shop-item-desc">좀비 ${w.unlockKills}마리 처치 시 해금 (현재 ${state.kills}/${w.unlockKills})</span>
            </div>
            <button class="shop-buy-btn" disabled>잠김</button>
          </div>
        `;
      }
      return `
        <div class="shop-item">
          <div class="shop-item-info">
            <span class="shop-item-title">${w.name} (Lv.${lv}${maxed ? ' MAX' : ''})</span>
            <span class="shop-item-desc">${w.desc} · 공격력 ${curDmg}${maxed ? '' : ` → ${nextDmg}`}</span>
          </div>
          <button class="shop-buy-btn" data-upg-weapon="${w.id}" ${maxed || state.gold < cost ? 'disabled' : ''}>
            ${maxed ? 'MAX' : `강화 ${cost}G`}
          </button>
        </div>
      `;
    }).join('');

    // Supplies & Tower column (up to Lv.10!)
    const repairCost = 45;
    const towerUpgCost = 90 + (state.tower.armorLv - 1) * 85;
    const towerMaxed = state.tower.armorLv >= 10;
    const supplies = [
      {
        id: 'grenade',
        title: `수류탄 보급 (보유 ${state.items.grenade}개)`,
        desc: '광역 폭발 수류탄 +2개 획득',
        cost: 40,
        disabled: state.gold < 40
      },
      {
        id: 'heal',
        title: `회복 포션 구매 (보유 ${state.items.heal}개)`,
        desc: '암흑기사 + 포탑 체력 회복 포션 +1개',
        cost: 35,
        disabled: state.gold < 35
      },
      {
        id: 'power',
        title: `힘 포션 구매 (보유 ${state.items.power}개)`,
        desc: '10초 광폭화 힘 포션 +1개',
        cost: 45,
        disabled: state.gold < 45
      },
      {
        id: 'repair',
        title: `포탑 긴급 수리 (${Math.ceil(state.tower.hp)}/${state.tower.maxHp})`,
        desc: '포탑 체력 +450 즉시 복구',
        cost: repairCost,
        disabled: state.gold < repairCost || state.tower.hp >= state.tower.maxHp
      },
      {
        id: 'towerMax',
        title: `포탑 성벽 & 화력 강화 (Lv.${state.tower.armorLv}${towerMaxed ? ' MAX' : ''})`,
        desc: '포탑 최대 체력 +400 · 포탑 자동 방어탄 공격력/연사력 증가',
        cost: towerUpgCost,
        disabled: towerMaxed || state.gold < towerUpgCost,
        maxed: towerMaxed
      }
    ];

    ui.supplyList.innerHTML = supplies.map((s) => `
      <div class="shop-item">
        <div class="shop-item-info">
          <span class="shop-item-title">${s.title}</span>
          <span class="shop-item-desc">${s.desc}</span>
        </div>
        <button class="shop-buy-btn" data-buy-supply="${s.id}" ${s.disabled ? 'disabled' : ''}>
          ${s.maxed ? 'MAX' : `${s.cost}G`}
        </button>
      </div>
    `).join('');

    ui.weaponUpgradeList.querySelectorAll('[data-upg-weapon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wid = btn.dataset.upgWeapon;
        const lv = state.weaponLevels[wid];
        const cost = Math.round(55 + (lv - 1) * 50 + Math.pow(lv - 1, 1.55) * 18);
        if (lv < 10 && state.gold >= cost) {
          state.gold -= cost;
          state.weaponLevels[wid]++;
          SFX.build();
          addFloatText(state.hero.x, state.hero.y - 34, `${WEAPON_DEFS.find((w) => w.id === wid).name} Lv.${lv + 1}!`, '#fde047');
          renderShop();
          syncHud();
        }
      });
    });

    ui.supplyList.querySelectorAll('[data-buy-supply]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.buySupply;
        if (id === 'grenade' && state.gold >= 40) {
          state.gold -= 40;
          state.items.grenade += 2;
          SFX.coin();
        } else if (id === 'heal' && state.gold >= 35) {
          state.gold -= 35;
          state.items.heal += 1;
          SFX.coin();
        } else if (id === 'power' && state.gold >= 45) {
          state.gold -= 45;
          state.items.power += 1;
          SFX.coin();
        } else if (id === 'repair' && state.gold >= 45 && state.tower.hp < state.tower.maxHp) {
          state.gold -= 45;
          state.tower.hp = Math.min(state.tower.maxHp, state.tower.hp + 450);
          SFX.heal();
        } else if (id === 'towerMax' && state.tower.armorLv < 10) {
          const cost = 90 + (state.tower.armorLv - 1) * 85;
          if (state.gold >= cost) {
            state.gold -= cost;
            state.tower.armorLv++;
            state.tower.maxHp += 400;
            state.tower.hp = Math.min(state.tower.maxHp, state.tower.hp + 400);
            SFX.build();
          }
        }
        renderShop();
        syncHud();
      });
    });
  }

  /* =========================================================
   * ACTIONS: WEAPONS, TURRETS, GRENADE, POTIONS
   * ========================================================= */
  function isWeaponUnlocked(id) {
    if (!state) return false;
    const w = WEAPON_DEFS.find((item) => item.id === id);
    if (!w || !w.unlockKills) return true;
    return state.gatlingUnlocked || state.kills >= w.unlockKills;
  }

  function selectWeapon(id) {
    if (!state) return;
    if (!isWeaponUnlocked(id)) {
      const w = WEAPON_DEFS.find((item) => item.id === id);
      addFloatText(
        state.hero.x,
        state.hero.y - 34,
        `🔒 ${w.name} 잠김! 좀비 ${w.unlockKills}마리 처치 (${state.kills}/${w.unlockKills})`,
        '#fca5a5'
      );
      return;
    }
    state.hero.weapon = id;
    state.mode = 'combat';
    state.selectedTurretId = null;
    syncHud();
  }

  function toggleBuildMode(type) {
    if (!state || state.phase !== 'playing') return;
    const targetMode = `build_${type}`;
    if (state.mode === targetMode) {
      state.mode = 'combat';
    } else {
      if (state.gold < TURRET_DEFS[type].cost) {
        addFloatText(state.hero.x, state.hero.y - 30, '골드가 부족합니다!', '#fca5a5');
        return;
      }
      state.mode = targetMode;
      state.selectedTurretId = null;
    }
    syncHud();
  }

  function toggleGrenadeAimMode() {
    if (!state || state.phase !== 'playing') return;
    if (state.items.grenade <= 0) {
      addFloatText(state.hero.x, state.hero.y - 30, '수류탄이 없습니다! [U] 상점에서 구매', '#fca5a5');
      return;
    }
    state.mode = state.mode === 'throw_grenade' ? 'combat' : 'throw_grenade';
    state.selectedTurretId = null;
    syncHud();
  }

  function throwNearestGrenade() {
    if (!state || state.phase !== 'playing' || state.hero.dead) return;
    let gx = mouse.x;
    let gy = mouse.y;
    let bestD = Infinity;
    for (const z of state.zombies) {
      if (z.hp <= 0) continue;
      const d = Math.hypot(z.x - state.hero.x, z.y - state.hero.y);
      if (d < bestD) {
        bestD = d;
        gx = z.x;
        gy = z.y;
      }
    }
    throwGrenadeAt(gx, gy);
  }

  function throwGrenadeAt(tx, ty) {
    if (!state || state.phase !== 'playing' || state.hero.dead) return;
    if (state.items.grenade <= 0) {
      addFloatText(state.hero.x, state.hero.y - 30, '수류탄이 없습니다!', '#fca5a5');
      return;
    }
    state.items.grenade--;
    const clampedX = Math.max(40, Math.min(WORLD_W - 40, tx));
    const clampedY = Math.max(HORIZON_Y + 12, Math.min(WORLD_H - 30, ty));
    state.grenades.push({
      sx: state.hero.x,
      sy: state.hero.y,
      x: state.hero.x,
      y: state.hero.y,
      tx: clampedX,
      ty: clampedY,
      progress: 0,
      duration: 0.52,
      radius: 110,
      dmg: 145 + state.wave * 12
    });
    SFX.grenadeThrow();
    state.mode = 'combat';
    syncHud();
  }

  function useHealPotion() {
    if (!state || state.phase !== 'playing') return;
    if (state.items.heal <= 0) {
      addFloatText(state.hero.x, state.hero.y - 30, '회복 포션이 없습니다!', '#fca5a5');
      return;
    }
    if (!state.hero.dead && state.hero.hp >= state.hero.maxHp && state.tower.hp >= state.tower.maxHp) {
      addFloatText(state.hero.x, state.hero.y - 30, '체력이 이미 가득 찼습니다!', '#86efac');
      return;
    }
    state.items.heal--;
    const heroHeal = state.hero.darkForm ? Math.round(state.hero.maxHp * 0.2) : 130;
    if (state.hero.dead) {
      state.hero.dead = false;
      state.hero.respawnTimer = 0;
      state.hero.hp = Math.round(state.hero.maxHp * 0.65);
    } else {
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + heroHeal);
    }
    state.tower.hp = Math.min(state.tower.maxHp, state.tower.hp + 180);
    SFX.heal();
    spawnRing(state.hero.x, state.hero.y, 46, '#4ade80');
    spawnRing(state.tower.x, state.tower.y, 70, '#60a5fa');
    addFloatText(state.hero.x, state.hero.y - 30, `+${heroHeal.toLocaleString()} HP`, '#4ade80');
    addFloatText(state.tower.x, state.tower.y - 52, '포탑 +180 HP', '#60a5fa');
    syncHud();
  }

  function endDarkForm(expired = false) {
    const h = state.hero;
    h.darkForm = false;
    h.darkFormTimer = 0;
    h.maxHp = NORMAL_HERO_HP;
    h.hp = NORMAL_HERO_HP;
    h.r = 17;
    SFX.darkRevert();
    spawnRing(h.x, h.y, 74, '#a78bfa');
    spawnBurst(h.x, h.y, '#a78bfa', 14);
    addFloatText(
      h.x,
      h.y - 38,
      expired ? '⚔️ 흑화 시간 종료 — 암흑기사 복귀' : '⚔️ 흑화 해제 — 암흑기사 복귀',
      '#c4b5fd'
    );
  }

  function toggleDarkForm() {
    if (!state || state.phase !== 'playing' || state.hero.dead) return;
    const h = state.hero;
    if (!h.darkForm) {
      h.darkForm = true;
      h.darkFormTimer = DARK_FORM_DURATION;
      h.maxHp = DARK_FORM_HP;
      h.hp = DARK_FORM_HP;
      h.r = 28;
      state.shake = Math.max(state.shake, 18);
      SFX.godzillaRoar();
      spawnRing(h.x, h.y, 165, '#a855f7');
      spawnRing(h.x, h.y, 115, '#38bdf8');
      spawnBurst(h.x, h.y, '#c084fc', 28);
      spawnBurst(h.x, h.y, '#38bdf8', 18);
      addFloatText(h.x, h.y - 54, '🦖 흑화 각성! 50초간 고질라 변신!! (HP 10,000,000)', '#f0abfc');
    } else {
      addFloatText(h.x, h.y - 44, `🦖 흑화 고질라 유지 중 (${Math.ceil(h.darkFormTimer)}초 남음)`, '#e879f9');
    }
    syncHud();
  }

  function usePowerPotion() {
    if (!state || state.phase !== 'playing' || state.hero.dead) return;
    if (state.items.power <= 0) {
      addFloatText(state.hero.x, state.hero.y - 30, '힘 포션이 없습니다!', '#fca5a5');
      return;
    }
    state.items.power--;
    state.hero.powerBuff = 10.0;
    state.shake = Math.max(state.shake, 6);
    SFX.power();
    spawnRing(state.hero.x, state.hero.y, 72, '#f59e0b');
    addFloatText(state.hero.x, state.hero.y - 36, '⚡ 힘 포션 각성! (공격력 2배)', '#fde047');
    syncHud();
  }

  function spawnUltLightningWave() {
    const darkScale = state.hero.darkForm ? 850 : 1;
    const shockDmg = (65 + state.wave * 9) * darkScale;
    const aliveList = state.zombies.filter((z) => z.hp > 0);
    for (const z of aliveList) {
      z.shockTimer = Math.max(z.shockTimer || 0, 1.8);
      state.effects.push({
        kind: 'lightning',
        x: z.x,
        y: Math.max(0, z.y - 260),
        x2: z.x,
        y2: z.y,
        life: 0.28,
        maxLife: 0.28
      });
      damageZombie(z, shockDmg, 0, 0, 1.5);
      spawnBurst(z.x, z.y, '#38bdf8', 5);
    }
  }

  function spawnUltSkyMissile(delay = 0) {
    const aliveList = state.zombies.filter((z) => z.hp > 0);
    let tx;
    let ty;
    if (aliveList.length > 0) {
      const pick = aliveList[Math.floor(Math.random() * aliveList.length)];
      tx = pick.x + (Math.random() - 0.5) * 38;
      ty = pick.y + (Math.random() - 0.5) * 38;
    } else {
      ty = HORIZON_Y + 70 + Math.random() * (WORLD_H - HORIZON_Y - 210);
      const b = Sprites.getRoadBounds(ty, WORLD_W, WORLD_H);
      tx = b.left + 30 + Math.random() * Math.max(20, b.right - b.left - 60);
    }
    tx = Math.max(45, Math.min(WORLD_W - 45, tx));
    ty = Math.max(HORIZON_Y + 25, Math.min(WORLD_H - 95, ty));
    const sx = tx + (Math.random() - 0.5) * 140;
    const sy = -70;
    state.missiles.push({
      sx,
      sy,
      x: sx,
      y: sy,
      tx,
      ty,
      angle: Math.atan2(ty - sy, tx - sx),
      delay,
      progress: 0,
      duration: 0.42,
      radius: 102,
      dmg: (185 + state.wave * 18) * (state.hero.darkForm ? 850 : 1),
      launched: false
    });
  }

  function useJumpUltimate() {
    if (!state || state.phase !== 'playing' || state.hero.dead) return;
    const h = state.hero;
    if (h.ultActiveTimer > 0) {
      // Allow jumping again while storm is active for flair!
      if (h.jumpTimer <= 0) {
        h.jumpTimer = h.jumpDuration;
        SFX.ultimate();
        spawnUltLightningWave();
      }
      return;
    }
    if (h.ultCd > 0) {
      addFloatText(h.x, h.y - 32, `⚡ 필살기 재충전 중 (${Math.ceil(h.ultCd)}초)`, '#94a3b8');
      return;
    }

    h.ultActiveTimer = 20.0;
    h.ultShockTick = 1.35;
    h.ultMissileTick = 0.4;
    h.jumpTimer = h.jumpDuration;
    state.shake = Math.max(state.shake, 14);
    SFX.ultimate();
    spawnRing(h.x, h.y, 130, '#38bdf8');
    spawnRing(h.x, h.y, 85, '#fde047');
    addFloatText(h.x, h.y - 48, '⚡ 20초 필살기 발동! 전기 보호막 & 미사일 폭격!!', '#38bdf8');

    // Immediate opening lightning strike + initial 4-missile salvo!
    spawnUltLightningWave();
    for (let m = 0; m < 4; m++) {
      spawnUltSkyMissile(0.08 + m * 0.09);
    }
    syncHud();
  }

  /* =========================================================
   * TURRET PLACEMENT & SELECTION
   * ========================================================= */
  function canPlaceTurret(x, y) {
    if (x < 44 || x > WORLD_W - 44 || y < HORIZON_Y + 34 || y > WORLD_H - 36) return false;
    // Do not overlap main tower
    if (Math.hypot(x - state.tower.x, y - state.tower.y) < 78) return false;
    // Do not overlap existing turrets
    for (const t of state.turrets) {
      if (Math.hypot(x - t.x, y - t.y) < 48) return false;
    }
    return true;
  }

  function placeTurret(type, x, y) {
    const def = TURRET_DEFS[type];
    if (state.gold < def.cost) {
      addFloatText(x, y - 20, '골드 부족!', '#fca5a5');
      return false;
    }
    if (!canPlaceTurret(x, y)) {
      addFloatText(x, y - 20, '여기에는 설치할 수 없습니다', '#fca5a5');
      return false;
    }
    state.gold -= def.cost;
    const lv0 = def.levels[0];
    state.turrets.push({
      id: state.nextId++,
      type,
      x,
      y,
      level: 1,
      totalSpent: def.cost,
      dmg: lv0.dmg,
      range: lv0.range,
      cooldown: lv0.cooldown,
      splash: lv0.splash || 0,
      fireTimer: 0.1,
      angle: -Math.PI / 2,
      recoil: 0
    });
    SFX.build();
    spawnRing(x, y, 36, '#a78bfa');
    addFloatText(x, y - 24, `${def.name} 설치!`, '#ddd6fe');
    state.mode = 'combat';
    syncHud();
    return true;
  }

  function updateSelectedTurretPanel() {
    if (!state || !state.selectedTurretId || state.phase !== 'playing') {
      ui.turretPanel.classList.add('hidden');
      return;
    }
    const t = state.turrets.find((tr) => tr.id === state.selectedTurretId);
    if (!t) {
      state.selectedTurretId = null;
      ui.turretPanel.classList.add('hidden');
      return;
    }
    const def = TURRET_DEFS[t.type];
    const lvInfo = def.levels[t.level - 1];
    const sellValue = Math.round(t.totalSpent * 0.65);

    ui.tpTitle.textContent = `${def.name} Lv.${t.level}`;
    ui.tpStats.textContent = t.type === 'cannon'
      ? `공격력 ${t.dmg} · 폭발 반경 ${t.splash} · 사거리 ${t.range}`
      : `공격력 ${t.dmg}${t.level >= 5 ? ' x3' : (t.level >= 3 ? ' x2' : '')} · 사거리 ${t.range}`;

    if (lvInfo.upgCost == null) {
      ui.tpUpgrade.textContent = '최대 레벨';
      ui.tpUpgrade.disabled = true;
    } else {
      ui.tpUpgrade.textContent = `강화 (${lvInfo.upgCost}G)`;
      ui.tpUpgrade.disabled = state.gold < lvInfo.upgCost;
    }
    ui.tpSell.textContent = `판매 (+${sellValue}G)`;

    // Position floating card near turret in stage coordinates
    const sx = view.offsetX + t.x * view.scale;
    const sy = view.offsetY + t.y * view.scale;
    const stageRect = canvas.getBoundingClientRect();
    const px = Math.max(12, Math.min(stageRect.width - 230, sx + 22));
    const py = Math.max(12, Math.min(stageRect.height - 120, sy - 42));
    ui.turretPanel.style.left = `${px}px`;
    ui.turretPanel.style.top = `${py}px`;
    ui.turretPanel.classList.remove('hidden');
  }

  function upgradeSelectedTurret() {
    const t = state.turrets.find((tr) => tr.id === state.selectedTurretId);
    if (!t) return;
    const def = TURRET_DEFS[t.type];
    const curLv = def.levels[t.level - 1];
    if (curLv.upgCost == null || state.gold < curLv.upgCost) return;
    state.gold -= curLv.upgCost;
    t.totalSpent += curLv.upgCost;
    t.level++;
    const nextLv = def.levels[t.level - 1];
    t.dmg = nextLv.dmg;
    t.range = nextLv.range;
    t.cooldown = nextLv.cooldown;
    t.splash = nextLv.splash || 0;
    SFX.build();
    spawnRing(t.x, t.y, 44, '#fde047');
    addFloatText(t.x, t.y - 26, `Lv.${t.level} 강화!`, '#fde047');
    syncHud();
  }

  function sellSelectedTurret() {
    const idx = state.turrets.findIndex((tr) => tr.id === state.selectedTurretId);
    if (idx === -1) return;
    const t = state.turrets[idx];
    const refund = Math.round(t.totalSpent * 0.65);
    state.gold += refund;
    state.turrets.splice(idx, 1);
    state.selectedTurretId = null;
    SFX.coin();
    addFloatText(t.x, t.y - 20, `+${refund}G`, '#fde047');
    syncHud();
  }

  /* =========================================================
   * WAVE SPAWNER ("좀비 오는 곳") — 20 WAVES + FINAL BOSS 프랑켄슈타인 좀비
   * ========================================================= */
  function buildWaveQueue(waveNum) {
    const q = [];
    // Wave 20 (or every 20th wave in Endless): FINAL BOSS 프랑켄슈타인 좀비!
    if (waveNum % MAX_WAVES === 0) {
      q.push('armored', 'venom', 'armored', 'frankenstein', 'runner', 'venom', 'armored', 'runner', 'venom', 'armored');
      return q;
    }

    const total = Math.min(44, 7 + Math.floor(waveNum * 1.65));
    for (let i = 0; i < total; i++) {
      const r = Math.random();
      if (waveNum >= 7 && r < 0.24) q.push('venom');
      else if (waveNum >= 4 && r < 0.46) q.push('armored');
      else if (waveNum >= 2 && r < 0.72) q.push('runner');
      else q.push('walker');
    }
    if (waveNum % 5 === 0) {
      q.splice(Math.floor(q.length * 0.5), 0, 'boss');
    }
    return q;
  }

  function startNextWave(earlyBonus = false) {
    if (!state || state.waveActive || state.phase !== 'playing') return;
    if (earlyBonus && state.wave > 0) {
      const bonus = 18 + Math.floor(state.wave * 2);
      state.gold += bonus;
      state.totalGoldEarned += bonus;
      addFloatText(state.hero.x, state.hero.y - 34, `조기 시작 보너스 +${bonus}G!`, '#fde047');
    }
    state.wave++;
    state.waveActive = true;
    state.spawnQueue = buildWaveQueue(state.wave);
    state.spawnTimer = 0.25;
    SFX.waveStart();
    if (state.wave % MAX_WAVES === 0) {
      state.shake = Math.max(state.shake, 14);
      addFloatText(WORLD_W / 2, HORIZON_Y + 56, `⚠️ FINAL WAVE ${state.wave} — 최종 보스 「프랑켄슈타인 좀비」 강림!`, '#86efac');
    } else {
      addFloatText(WORLD_W / 2, HORIZON_Y + 46, `WAVE ${state.wave} / ${MAX_WAVES} 시작!`, '#86efac');
    }
    syncHud();
  }

  function spawnZombie(type, overrideX = null, overrideY = null) {
    const topB = Sprites.getRoadBounds(HORIZON_Y + 12, WORLD_W, WORLD_H);
    const margin = 34;
    const x = overrideX != null
      ? overrideX
      : (type === 'frankenstein'
        ? topB.center
        : topB.left + margin + Math.random() * Math.max(20, (topB.right - topB.left) - margin * 2));
    const y = overrideY != null ? overrideY : (HORIZON_Y + (type === 'frankenstein' ? 26 : 4));

    // Smooth 20-wave scaling curve
    const scale = 1 + (state.wave - 1) * 0.14 + Math.pow(Math.max(0, state.wave - 1), 1.38) * 0.02;

    const presets = {
      walker:       { r: 15, hp: 56,     speed: 48, dmg: 12,  gold: 11 },
      runner:       { r: 13, hp: 38,     speed: 86, dmg: 10,  gold: 13 },
      armored:      { r: 18, hp: 145,    speed: 35, dmg: 20,  gold: 22 },
      venom:        { r: 15, hp: 80,     speed: 62, dmg: 16,  gold: 19 },
      boss:         { r: 32, hp: 380,             speed: 26,                 dmg: 22,  gold: 150 },
      frankenstein: { r: 44, hp: FRANKENSTEIN_HP, speed: FRANKENSTEIN_SPEED, dmg: 189, gold: 2000 }
    };
    const p = presets[type] || presets.walker;
    // Frankenstein Zombie Final Boss: 10,000,000 HP, slower heavy march & 189 brute-force damage + Mega Electric Beam!
    const hp = type === 'frankenstein' ? FRANKENSTEIN_HP : Math.round(p.hp * scale);
    const dmg = type === 'frankenstein' ? 189 : Math.round(p.dmg * (1 + (state.wave - 1) * 0.055));

    state.zombies.push({
      id: state.nextId++,
      type,
      x,
      y,
      r: p.r,
      hp,
      maxHp: hp,
      speed: type === 'frankenstein' ? p.speed : p.speed + Math.min(26, state.wave * 0.5),
      dmg,
      gold: Math.round(p.gold * (1 + Math.floor(state.wave / 10) * 0.25)),
      atkCd: 0,
      skillCd: type === 'frankenstein' ? 3.2 : 0,
      beamCd: type === 'frankenstein' ? 4.8 : 0,
      beamState: 'idle', // idle | charging | firing
      beamTimer: 0,
      beamAngle: Math.PI / 2,
      beamTickCd: 0,
      summonCd: type === 'frankenstein' ? 7.2 : 0,
      guardCd: type === 'frankenstein' ? 9.5 : 0,
      shieldGuard: 0,
      phase2: false,
      hitFlash: 0,
      stunTimer: 0,
      shockTimer: 0,
      burnTimer: 0,
      burnTick: 0,
      burnDmg: 0,
      vx: 0,
      vy: 0,
      walkOffset: Math.random() * Math.PI * 2
    });

    if (type === 'frankenstein') {
      spawnRing(x, y, 145, '#4ade80');
      SFX.power();
    }
  }

  /* =========================================================
   * COMBAT & DAMAGE HELPERS
   * ========================================================= */
  function damageZombie(z, rawDmg, knockX = 0, knockY = 0, stun = 0) {
    if (z.hp <= 0) return;
    const guardMult = z.shieldGuard > 0 ? 0.45 : 1.0;
    const dmg = Math.max(1, Math.round(rawDmg * guardMult));
    z.hp -= dmg;
    z.hitFlash = 0.12;
    const resist = z.type === 'frankenstein' ? 0.06 : (z.type === 'boss' ? 0.15 : (z.type === 'armored' ? 0.45 : 1));
    z.vx += knockX * resist;
    z.vy += knockY * resist;
    if (stun > 0) {
      z.stunTimer = Math.max(z.stunTimer, stun * (z.type === 'frankenstein' ? 0.2 : (z.type === 'boss' ? 0.35 : 1)));
    }

    // Trigger Frankenstein Zombie Phase 2 Overdrive below 50% HP!
    if (z.type === 'frankenstein' && !z.phase2 && z.hp > 0 && z.hp <= z.maxHp * 0.5) {
      z.phase2 = true;
      z.speed *= 1.12;
      state.shake = Math.max(state.shake, 16);
      SFX.power();
      spawnRing(z.x, z.y, 165, '#ef4444');
      addFloatText(z.x, z.y - 56, '🔥 프랑켄슈타인 좀비 과전류 폭주! (PHASE 2)', '#f87171');
    }

    const dmgLabel = dmg.toLocaleString();
    addFloatText(
      z.x + (Math.random() - 0.5) * 14,
      z.y - z.r - 4,
      z.shieldGuard > 0 ? `🛡️-${dmgLabel}` : `-${dmgLabel}`,
      dmg >= 10000 ? '#f0abfc' : (dmg >= 120 ? '#fde047' : '#f8fafc')
    );
    spawnBurst(z.x, z.y, z.type === 'frankenstein' ? '#4ade80' : (z.type === 'venom' ? '#4ade80' : '#84cc16'), 4);

    if (z.hp <= 0) {
      state.kills++;
      if (!state.gatlingUnlocked && state.kills >= 10) {
        state.gatlingUnlocked = true;
        SFX.power();
        spawnRing(state.hero.x, state.hero.y, 90, '#fde047');
        addFloatText(state.hero.x, state.hero.y - 44, '🎉 개틀링건 해금! [8]번 키로 사용 가능!', '#fde047');
      }
      SFX.zombieDie();
      spawnBurst(
        z.x,
        z.y,
        z.type === 'frankenstein' ? '#4ade80' : (z.type === 'boss' ? '#c084fc' : '#65a30d'),
        z.type === 'frankenstein' ? 54 : (z.type === 'boss' ? 28 : 10)
      );
      if (z.type === 'frankenstein') {
        state.shake = Math.max(state.shake, 20);
        spawnRing(z.x, z.y, 200, '#4ade80');
        addFloatText(z.x, z.y - 44, '⚡ 최종 보스 프랑켄슈타인 좀비 격파!!', '#86efac');
      }

      // Gold coin drop
      state.pickups.push({
        kind: 'gold',
        x: z.x,
        y: z.y,
        value: z.gold,
        age: 0
      });

      // Occasional supply drop (Potion or Grenade!)
      const dropRoll = Math.random();
      if (z.type === 'boss' || z.type === 'frankenstein') {
        state.pickups.push({ kind: 'grenade', x: z.x - 16, y: z.y, value: 2, age: 0 });
        state.pickups.push({ kind: 'heal', x: z.x + 16, y: z.y, value: 1, age: 0 });
        state.pickups.push({ kind: 'power', x: z.x, y: z.y - 16, value: 1, age: 0 });
      } else if (dropRoll < 0.045) {
        const kinds = ['grenade', 'heal', 'power'];
        state.pickups.push({
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          x: z.x + 10,
          y: z.y,
          value: 1,
          age: 0
        });
      }
    } else {
      SFX.hit();
    }
  }

  function heroAttack() {
    const h = state.hero;
    if (h.dead || h.attackCd > 0) return;

    const wDef = WEAPON_DEFS.find((w) => w.id === h.weapon);
    const lv = state.weaponLevels[h.weapon];
    const buffMult = h.powerBuff > 0 ? 2.0 : 1.0;
    const darkMult = h.darkForm ? 1600 : 1.0;
    const spdMult = (h.powerBuff > 0 ? 0.72 : 1.0) * (h.darkForm ? 0.9 : 1.0);
    const dmg = Math.round(wDef.baseDmg + (lv - 1) * wDef.dmgPerLv * (1 + (lv - 1) * 0.14)) * buffMult * darkMult;

    h.attackCd = wDef.cooldown * spdMult;
    h.swingTimer = 0.16;

    const ax = Math.cos(h.angle);
    const ay = Math.sin(h.angle);

    // Godzilla Atomic Breath (흑화 고질라 방사능 열선!) triggers alongside attacks!
    if (h.darkForm && h.breathCd <= 0) {
      h.breathCd = 0.45;
      const breathLen = 360;
      const sx = h.x + ax * 22;
      const sy = h.y - 14 + ay * 16;
      const ex = sx + ax * breathLen;
      const ey = sy + ay * breathLen;
      const breathDmg = Math.round((45 + lv * 14) * 1400 * buffMult);
      SFX.atomicBreath();
      state.shake = Math.max(state.shake, 5);
      state.effects.push({
        kind: 'atomicBreath',
        x: sx,
        y: sy,
        x2: ex,
        y2: ey,
        life: 0.24,
        maxLife: 0.24
      });
      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const distLine = pointToSegmentDist(z.x, z.y, sx, sy, ex, ey);
        if (distLine <= z.r + 22) {
          damageZombie(z, breathDmg, ax * 120, ay * 120);
          spawnBurst(z.x, z.y, '#c084fc', 4);
          spawnBurst(z.x, z.y, '#38bdf8', 3);
        }
      }
    }

    if (h.weapon === 'sword') {
      // Sweeping arc slash
      SFX.sword();
      state.effects.push({
        kind: 'slash',
        x: h.x,
        y: h.y,
        angle: h.angle,
        radius: wDef.range,
        life: 0.18,
        maxLife: 0.18,
        color: h.powerBuff > 0 ? '#fde047' : '#c4b5fd'
      });
      for (const z of state.zombies) {
        const dx = z.x - h.x;
        const dy = z.y - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= wDef.range + z.r) {
          const diff = normalizeAngle(Math.atan2(dy, dx) - h.angle);
          if (Math.abs(diff) <= 1.05) {
            damageZombie(z, dmg, ax * 190, ay * 190);
          }
        }
      }
    } else if (h.weapon === 'shield') {
      // Rune Shield Bash shockwave (stuns & knocks back!)
      SFX.shield();
      state.shake = Math.max(state.shake, 4);
      state.effects.push({
        kind: 'cone',
        x: h.x,
        y: h.y,
        angle: h.angle,
        radius: wDef.range + 16,
        life: 0.24,
        maxLife: 0.24,
        color: '#a78bfa'
      });
      for (const z of state.zombies) {
        const dx = z.x - h.x;
        const dy = z.y - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= wDef.range + 16 + z.r) {
          const diff = normalizeAngle(Math.atan2(dy, dx) - h.angle);
          if (Math.abs(diff) <= 1.2) {
            damageZombie(z, dmg, ax * 320, ay * 320, 1.35);
          }
        }
      }
    } else if (h.weapon === 'spear') {
      // Long piercing thrust line
      SFX.spear();
      const len = wDef.range;
      state.effects.push({
        kind: 'thrust',
        x: h.x,
        y: h.y,
        x2: h.x + ax * len,
        y2: h.y + ay * len,
        life: 0.16,
        maxLife: 0.16,
        color: h.powerBuff > 0 ? '#fde047' : '#e2e8f0'
      });
      for (const z of state.zombies) {
        const distLine = pointToSegmentDist(z.x, z.y, h.x, h.y, h.x + ax * len, h.y + ay * len);
        if (distLine <= z.r + 14) {
          damageZombie(z, dmg, ax * 150, ay * 150);
        }
      }
    } else if (h.weapon === 'bow') {
      // Fast arrow projectile
      SFX.bow();
      state.projectiles.push({
        kind: 'arrow',
        x: h.x + ax * 18,
        y: h.y + ay * 18,
        vx: ax * 640,
        vy: ay * 640,
        angle: h.angle,
        dmg,
        life: 0.9,
        pierce: lv >= 4 ? 1 : 0,
        hitIds: new Set(),
        boosted: h.powerBuff > 0
      });
    } else if (h.weapon === 'kunai') {
      // 3-way (or 5-way at Lv.4+) fan of spinning kunai
      SFX.kunai();
      const count = lv >= 4 ? 5 : 3;
      const spread = 0.2;
      for (let i = 0; i < count; i++) {
        const offset = (i - (count - 1) / 2) * spread;
        const a = h.angle + offset;
        state.projectiles.push({
          kind: 'kunai',
          x: h.x + Math.cos(a) * 16,
          y: h.y + Math.sin(a) * 16,
          vx: Math.cos(a) * 560,
          vy: Math.sin(a) * 560,
          angle: a,
          spin: 0,
          dmg,
          life: 0.65,
          pierce: 0,
          hitIds: new Set(),
          boosted: h.powerBuff > 0
        });
      }
    } else if (h.weapon === 'flamethrower') {
      // Roaring cone of fire + Burn DoT!
      SFX.flame();
      const range = wDef.range;
      // Spawn vivid roaring flame particles streaming from the nozzle
      const nozzleX = h.x + ax * 24;
      const nozzleY = h.y + ay * 24;
      const colors = ['#fef08a', '#fb923c', '#f97316', '#ef4444'];
      for (let i = 0; i < 6; i++) {
        const spreadA = h.angle + (Math.random() - 0.5) * 0.62;
        const spd = 250 + Math.random() * 210;
        state.effects.push({
          kind: 'particle',
          x: nozzleX + (Math.random() - 0.5) * 4,
          y: nozzleY + (Math.random() - 0.5) * 4,
          vx: Math.cos(spreadA) * spd,
          vy: Math.sin(spreadA) * spd,
          r: 5 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 0.22 + Math.random() * 0.18,
          maxLife: 0.4
        });
      }

      // Hit all enemies in the flame cone and ignite them!
      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const dx = z.x - h.x;
        const dy = z.y - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= range + z.r) {
          const diff = normalizeAngle(Math.atan2(dy, dx) - h.angle);
          if (Math.abs(diff) <= 0.48) {
            damageZombie(z, dmg, ax * 26, ay * 26);
            z.burnTimer = 2.6;
            z.burnDmg = Math.max(z.burnDmg || 0, Math.round(dmg * 0.85));
            if (z.burnTick <= 0) z.burnTick = 0.42;
          }
        }
      }
    } else if (h.weapon === 'hammer') {
      // Thunderous Ground Slam shockwave around the impact point!
      SFX.hammer();
      state.shake = Math.max(state.shake, 7);
      const slamX = h.x + ax * 54;
      const slamY = h.y + ay * 54;
      const slamRadius = 92;
      spawnRing(slamX, slamY, slamRadius, h.powerBuff > 0 ? '#fde047' : '#f59e0b');
      spawnRing(slamX, slamY, slamRadius * 0.58, '#fef3c7');
      spawnBurst(slamX, slamY, '#f59e0b', 14);
      spawnBurst(slamX, slamY, '#cbd5e1', 8);

      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const dx = z.x - slamX;
        const dy = z.y - slamY;
        const dist = Math.hypot(dx, dy);
        if (dist <= slamRadius + z.r) {
          const nx = dist > 0.1 ? dx / dist : ax;
          const ny = dist > 0.1 ? dy / dist : ay;
          damageZombie(z, dmg, nx * 270, ny * 270, 0.9);
        }
      }
    } else if (h.weapon === 'gatling') {
      // Ultra-rapid multi-bullet rotary Gatling gun storm! (3 -> 4 -> 5 bullets per volley)
      SFX.gatling();
      const bulletCount = lv >= 7 ? 5 : (lv >= 4 ? 4 : 3);
      const fanStep = 0.065;
      for (let i = 0; i < bulletCount; i++) {
        const fanOffset = (i - (bulletCount - 1) / 2) * fanStep;
        const jitter = (Math.random() - 0.5) * 0.06;
        const a = h.angle + fanOffset + jitter;
        const bx = Math.cos(a);
        const by = Math.sin(a);
        const sideOffset = (i - (bulletCount - 1) / 2) * 2.5;
        const px = -ay * sideOffset;
        const py = ax * sideOffset;
        state.projectiles.push({
          kind: 'bullet',
          x: h.x + bx * 26 + px,
          y: h.y + by * 26 + py,
          vx: bx * (760 + Math.random() * 80),
          vy: by * (760 + Math.random() * 80),
          angle: a,
          dmg,
          life: 0.64,
          pierce: lv >= 5 ? 1 : 0,
          hitIds: new Set(),
          boosted: h.powerBuff > 0
        });
      }
      // Muzzle sparks
      for (let s = 0; s < 2; s++) {
        const sa = h.angle + (Math.random() - 0.5) * 0.35;
        state.effects.push({
          kind: 'particle',
          x: h.x + ax * 28,
          y: h.y + ay * 28,
          vx: Math.cos(sa) * 180,
          vy: Math.sin(sa) * 180,
          r: 2.8,
          color: '#fef08a',
          life: 0.09,
          maxLife: 0.09
        });
      }
    } else if (h.weapon === 'laser') {
      // Continuous beam damage tick (beam stays solidly rendered every frame while laserActive!)
      const len = wDef.range;
      const sx = h.x + ax * 24;
      const sy = h.y + ay * 24;
      const ex = h.x + ax * len;
      const ey = h.y + ay * len;

      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const distLine = pointToSegmentDist(z.x, z.y, sx, sy, ex, ey);
        if (distLine <= z.r + 14) {
          damageZombie(z, dmg, ax * 28, ay * 28);
          spawnBurst(z.x, z.y, '#67e8f9', 2);
        }
      }
    } else if (h.weapon === 'gauntlet') {
      // Giant armored fist ground slam -> creates persistent 10-second ground cracks!
      SFX.gauntlet();
      state.shake = Math.max(state.shake, 9);
      const slamX = Math.max(42, Math.min(WORLD_W - 42, h.x + ax * 46));
      const slamY = Math.max(HORIZON_Y + 24, Math.min(WORLD_H - 28, h.y + ay * 46));
      const slamR = 102;

      spawnRing(slamX, slamY, slamR, '#f59e0b');
      spawnRing(slamX, slamY, slamR * 0.6, '#fde047');
      spawnBurst(slamX, slamY, '#a8a29e', 14);
      spawnBurst(slamX, slamY, '#f59e0b', 10);

      // Generate jagged branching ground crack rays (lasts exactly 10 seconds!)
      const branches = [];
      const rayCount = 7 + Math.floor(Math.random() * 3);
      for (let b = 0; b < rayCount; b++) {
        const baseAngle = (b / rayCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        const pts = [{ x: 0, y: 0 }];
        const segs = 3 + Math.floor(Math.random() * 2);
        let cx = 0;
        let cy = 0;
        let curA = baseAngle;
        for (let s = 1; s <= segs; s++) {
          const stepLen = 16 + Math.random() * 14;
          curA += (Math.random() - 0.5) * 0.65;
          cx += Math.cos(curA) * stepLen;
          cy += Math.sin(curA) * stepLen;
          pts.push({ x: cx, y: cy });
        }
        // Optional secondary side splinter
        let fork = null;
        if (pts.length >= 3 && Math.random() < 0.65) {
          const mid = pts[1];
          const fa = baseAngle + (Math.random() < 0.5 ? 0.75 : -0.75);
          fork = [
            { x: mid.x, y: mid.y },
            { x: mid.x + Math.cos(fa) * 20, y: mid.y + Math.sin(fa) * 20 }
          ];
        }
        branches.push({ pts, fork });
      }

      state.cracks.push({
        x: slamX,
        y: slamY,
        radius: slamR * 0.82,
        life: 10.0,
        maxLife: 10.0,
        tickCd: 0.45,
        tickDmg: Math.max(6, Math.round(dmg * 0.16)),
        branches
      });

      // Immediate ground slam AoE hit + brief stun + knockback
      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const dx = z.x - slamX;
        const dy = z.y - slamY;
        const dist = Math.hypot(dx, dy);
        if (dist <= slamR + z.r) {
          const nx = dist > 0.1 ? dx / dist : ax;
          const ny = dist > 0.1 ? dy / dist : ay;
          damageZombie(z, dmg, nx * 240, ny * 240, 0.55);
        }
      }
    }
  }

  function detonateExplosion(x, y, radius, dmg, isBig = false) {
    SFX.explosion();
    state.shake = Math.max(state.shake, isBig ? 12 : 6);
    spawnRing(x, y, radius, isBig ? '#f97316' : '#fb923c');
    spawnBurst(x, y, '#fde047', isBig ? 24 : 12);
    spawnBurst(x, y, '#ef4444', isBig ? 18 : 8);

    for (const z of state.zombies) {
      const dx = z.x - x;
      const dy = z.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist <= radius + z.r) {
        const falloff = 1 - (dist / (radius + z.r)) * 0.35;
        const nx = dist > 0.1 ? dx / dist : 0;
        const ny = dist > 0.1 ? dy / dist : -1;
        damageZombie(z, dmg * falloff, nx * (isBig ? 280 : 160), ny * (isBig ? 280 : 160), isBig ? 0.5 : 0);
      }
    }
  }

  /* =========================================================
   * VISUAL EFFECTS HELPERS
   * ========================================================= */
  function spawnBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 145;
      state.effects.push({
        kind: 'particle',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 2.2 + Math.random() * 3.5,
        color,
        life: 0.25 + Math.random() * 0.25,
        maxLife: 0.5
      });
    }
  }

  function spawnRing(x, y, maxR, color) {
    state.effects.push({
      kind: 'ring',
      x,
      y,
      maxR,
      color,
      life: 0.34,
      maxLife: 0.34
    });
  }

  function addFloatText(x, y, text, color = '#ffffff') {
    state.floatTexts.push({ x, y, text, color, life: 0.85, maxLife: 0.85 });
  }

  function normalizeAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  /* =========================================================
   * MAIN UPDATE TICK
   * ========================================================= */
  function update(dt) {
    if (!state) return;
    state.time += dt;

    if (state.phase !== 'playing') return;

    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);
    if (state.tower.hitFlash > 0) state.tower.hitFlash = Math.max(0, state.tower.hitFlash - dt);

    // 0. Main Tower (포탑) Passive Self-Repair & Auto Arcane Defense Bolts!
    if (state.tower.hp < state.tower.maxHp) {
      state.tower.hp = Math.min(state.tower.maxHp, state.tower.hp + (4 + state.tower.armorLv * 1.2) * dt);
    }
    state.tower.fireTimer = Math.max(0, state.tower.fireTimer - dt);
    if (state.tower.fireTimer <= 0 && state.zombies.length > 0) {
      let bestTarget = null;
      let bestScore = -Infinity;
      const tRange = state.tower.range + (state.tower.armorLv - 1) * 14;
      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const d = Math.hypot(z.x - state.tower.x, z.y - state.tower.y);
        if (d <= tRange) {
          const score = z.y + (z.type === 'frankenstein' ? 100 : 0);
          if (score > bestScore) {
            bestScore = score;
            bestTarget = z;
          }
        }
      }
      if (bestTarget) {
        const a = Math.atan2(bestTarget.y - (state.tower.y - 8), bestTarget.x - state.tower.x);
        const boltDmg = 32 + (state.tower.armorLv - 1) * 18;
        state.tower.fireTimer = Math.max(0.28, 0.68 - (state.tower.armorLv - 1) * 0.045);
        SFX.bow();
        state.projectiles.push({
          kind: 'towerBolt',
          x: state.tower.x,
          y: state.tower.y - 8,
          vx: Math.cos(a) * 650,
          vy: Math.sin(a) * 650,
          angle: a,
          dmg: boltDmg,
          life: 0.85,
          pierce: state.tower.armorLv >= 4 ? 1 : 0,
          hitIds: new Set()
        });
      }
    }

    // 1. Wave Spawner & Intermission
    if (state.waveActive) {
      if (state.spawnQueue.length > 0) {
        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
          const nextType = state.spawnQueue.shift();
          spawnZombie(nextType);
          const baseInterval = Math.max(0.22, 1.05 - state.wave * 0.017);
          state.spawnTimer = (nextType === 'boss' || nextType === 'frankenstein')
            ? 1.5
            : baseInterval * (0.7 + Math.random() * 0.5);
        }
      } else if (state.zombies.length === 0) {
        // Wave cleared!
        state.waveActive = false;
        const clearBonus = 32 + state.wave * 8;
        state.gold += clearBonus;
        state.totalGoldEarned += clearBonus;
        if (state.wave % 10 === 0 && state.wave < MAX_WAVES) {
          state.items.grenade += 2;
          state.items.heal += 1;
          state.items.power += 1;
          addFloatText(WORLD_W / 2, WORLD_H * 0.42, '🎁 10웨이브 돌파 보급품 획득!', '#86efac');
        }
        SFX.coin();
        addFloatText(WORLD_W / 2, WORLD_H * 0.36, `WAVE ${state.wave} 클리어! (+${clearBonus}G)`, '#fde047');

        if (!state.endless && state.wave >= MAX_WAVES) {
          triggerEnd('victory');
          return;
        }
        state.waveCountdown = 5.5;
      }
    } else {
      state.waveCountdown -= dt;
      if (state.waveCountdown <= 0) {
        startNextWave(false);
      }
    }

    // 2. Hero Movement & Combat
    const h = state.hero;
    if (h.hitFlash > 0) h.hitFlash = Math.max(0, h.hitFlash - dt);
    if (h.attackCd > 0) h.attackCd = Math.max(0, h.attackCd - dt);
    if (h.swingTimer > 0) h.swingTimer = Math.max(0, h.swingTimer - dt);
    if (h.powerBuff > 0) h.powerBuff = Math.max(0, h.powerBuff - dt);
    if (h.breathCd > 0) h.breathCd = Math.max(0, h.breathCd - dt);
    if (h.darkForm) {
      h.darkFormTimer = Math.max(0, h.darkFormTimer - dt);
      if (h.darkFormTimer <= 0) {
        endDarkForm(true);
      }
    }
    if (h.ultActiveTimer > 0) {
      h.ultActiveTimer = Math.max(0, h.ultActiveTimer - dt);
      h.ultShockTick -= dt;
      h.ultMissileTick -= dt;
      if (h.ultShockTick <= 0) {
        h.ultShockTick = 1.4;
        if (state.zombies.length > 0) {
          spawnUltLightningWave();
        }
      }
      if (h.ultMissileTick <= 0) {
        h.ultMissileTick = 0.45;
        if (state.zombies.length > 0) {
          spawnUltSkyMissile(0);
        }
      }
      if (h.ultActiveTimer <= 0) {
        h.ultCd = h.ultMaxCd;
        addFloatText(h.x, h.y - 34, '⚡ 필살기 폭격 종료!', '#94a3b8');
      }
    } else if (h.ultCd > 0) {
      h.ultCd = Math.max(0, h.ultCd - dt);
    }
    if (h.jumpTimer > 0) {
      h.jumpTimer = Math.max(0, h.jumpTimer - dt);
      const jp = 1 - h.jumpTimer / h.jumpDuration;
      h.jumpZ = Math.sin(jp * Math.PI) * 96;
    } else {
      h.jumpZ = 0;
    }

    if (h.dead) {
      h.laserActive = false;
      h.respawnTimer -= dt;
      if (h.respawnTimer <= 0) {
        h.dead = false;
        h.hp = h.maxHp;
        h.x = state.tower.x;
        h.y = state.tower.y - 78;
        spawnRing(h.x, h.y, 48, h.darkForm ? '#c084fc' : '#a78bfa');
        addFloatText(h.x, h.y - 30, h.darkForm ? '🦖 흑화 고질라 부활!' : '암흑기사 부활!', '#c4b5fd');
      }
    } else {
      let mx = joy.active ? joy.dx : 0;
      let my = joy.active ? joy.dy : 0;
      if (keys.has('KeyW') || keys.has('ArrowUp')) my -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) my += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) mx -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) mx += 1;
      if (mx !== 0 || my !== 0) {
        const len = Math.hypot(mx, my);
        const mag = len > 1 ? 1 : len;
        const spd = h.speed * (h.powerBuff > 0 ? 1.3 : 1.0) * (h.darkForm ? 1.08 : 1.0) * mag;
        h.x += (mx / len) * spd * dt;
        h.y += (my / len) * spd * dt;
        h.walkPhase += dt * 13 * Math.max(0.5, mag);
      }
      // Keep hero inside visible battlefield bounds (works great on zoomed portrait mobile too!)
      const visMinX = Math.max(32, (-view.offsetX) / view.scale + 18);
      const visMaxX = Math.min(WORLD_W - 32, (view.width - view.offsetX) / view.scale - 18);
      h.x = Math.max(visMinX, Math.min(visMaxX, h.x));
      h.y = Math.max(HORIZON_Y + 26, Math.min(WORLD_H - 28, h.y));

      // Gentle push out of main tower collision
      const tdx = h.x - state.tower.x;
      const tdy = h.y - state.tower.y;
      const tdist = Math.hypot(tdx, tdy);
      const minHeroTower = state.tower.r + h.r + 2;
      if (tdist < minHeroTower && tdist > 0.01) {
        h.x = state.tower.x + (tdx / tdist) * minHeroTower;
        h.y = state.tower.y + (tdy / tdist) * minHeroTower;
      }

      // Passive slight HP regeneration near the main tower
      if (tdist < 125 && h.hp < h.maxHp) {
        const regen = h.darkForm ? 80000 : 7;
        h.hp = Math.min(h.maxHp, h.hp + regen * dt);
      }

      // Auto-targeting & auto-attacking the nearest monster in weapon range!
      const curWeapon = WEAPON_DEFS.find((w) => w.id === h.weapon);
      const engagePad = (h.weapon === 'shield' ? 16 : (h.weapon === 'sword' ? 10 : 0)) + (h.darkForm ? 24 : 0);
      const effectiveRange = h.darkForm ? Math.max(curWeapon.range + engagePad, 360) : (curWeapon.range + engagePad);
      let nearest = null;
      let nearestDist = Infinity;
      let nearestInRange = null;
      let nearestInRangeDist = Infinity;

      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const d = Math.hypot(z.x - h.x, z.y - h.y);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = z;
        }
        if (d <= effectiveRange + z.r && d < nearestInRangeDist) {
          nearestInRangeDist = d;
          nearestInRange = z;
        }
      }

      if (h.laserSoundCd > 0) h.laserSoundCd = Math.max(0, h.laserSoundCd - dt);

      if (mouse.down && state.mode === 'combat') {
        // Optional manual override when holding left-click
        h.targetId = null;
        h.angle = Math.atan2(mouse.y - h.y, mouse.x - h.x);
        h.laserActive = h.weapon === 'laser';
        heroAttack();
      } else if (nearestInRange) {
        h.targetId = nearestInRange.id;
        h.angle = Math.atan2(nearestInRange.y - h.y, nearestInRange.x - h.x);
        h.laserActive = h.weapon === 'laser';
        heroAttack();
      } else {
        h.targetId = null;
        h.laserActive = false;
        if (nearest) {
          h.angle = Math.atan2(nearest.y - h.y, nearest.x - h.x);
        } else if (mx !== 0 || my !== 0) {
          h.angle = Math.atan2(my, mx);
        }
      }

      if (h.laserActive && h.laserSoundCd <= 0) {
        h.laserSoundCd = 0.14;
        SFX.laserBeam();
      }
    }

    // 3. Turrets AI & Shooting
    for (const t of state.turrets) {
      if (t.recoil > 0) t.recoil = Math.max(0, t.recoil - dt * 5);
      t.fireTimer -= dt;

      // Target zombie closest to the tower (highest y) within range
      let best = null;
      let bestScore = -Infinity;
      for (const z of state.zombies) {
        if (z.hp <= 0) continue;
        const d = Math.hypot(z.x - t.x, z.y - t.y);
        if (d <= t.range) {
          const score = z.y + (z.type === 'frankenstein' ? 140 : (z.type === 'boss' ? 80 : 0));
          if (score > bestScore) {
            bestScore = score;
            best = z;
          }
        }
      }

      if (best) {
        t.angle = Math.atan2(best.y - t.y, best.x - t.x);
        if (t.fireTimer <= 0) {
          t.fireTimer = t.cooldown;
          t.recoil = 1;
          const ax = Math.cos(t.angle);
          const ay = Math.sin(t.angle);

          if (t.type === 'arrow') {
            SFX.bow();
            const shots = t.level >= 5 ? [-0.11, 0, 0.11] : (t.level >= 3 ? [-0.07, 0.07] : [0]);
            for (const off of shots) {
              const a = t.angle + off;
              state.projectiles.push({
                kind: 'arrow',
                x: t.x + Math.cos(a) * 16,
                y: t.y + Math.sin(a) * 16,
                vx: Math.cos(a) * 600,
                vy: Math.sin(a) * 600,
                angle: a,
                dmg: t.dmg,
                life: 0.75,
                pierce: 0,
                hitIds: new Set()
              });
            }
          } else {
            // Twin-barrel Cannon fires two parallel heavy cannonballs!
            SFX.cannon();
            const px = -ay * 5.5;
            const py = ax * 5.5;
            for (const side of [-1, 1]) {
              state.projectiles.push({
                kind: 'cannonball',
                x: t.x + ax * 20 + px * side,
                y: t.y + ay * 20 + py * side,
                vx: ax * 420,
                vy: ay * 420,
                angle: t.angle,
                dmg: Math.round(t.dmg * 0.58),
                splash: t.splash,
                life: 1.0,
                pierce: 0,
                hitIds: new Set()
              });
            }
          }
        }
      }
    }

    // 4. Projectiles Update
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.kind === 'kunai') p.spin += dt * 18;

      let remove = p.life <= 0 || p.x < -30 || p.x > WORLD_W + 30 || p.y < -30 || p.y > WORLD_H + 30;
      if (!remove) {
        for (const z of state.zombies) {
          if (z.hp <= 0 || p.hitIds.has(z.id)) continue;
          if (Math.hypot(z.x - p.x, z.y - p.y) <= z.r + (p.kind === 'cannonball' ? 9 : 6)) {
            p.hitIds.add(z.id);
            if (p.kind === 'cannonball') {
              detonateExplosion(p.x, p.y, p.splash, p.dmg, false);
              remove = true;
              break;
            } else {
              damageZombie(z, p.dmg, p.vx * 0.08, p.vy * 0.08);
              if (p.pierce > 0) {
                p.pierce--;
              } else {
                remove = true;
                break;
              }
            }
          }
        }
      }
      if (remove) state.projectiles.splice(i, 1);
    }

    // 4B. Enemy Boss Projectiles (Dark Knight Dark Slash Waves!)
    for (let i = state.enemyProjectiles.length - 1; i >= 0; i--) {
      const ep = state.enemyProjectiles[i];
      ep.x += ep.vx * dt;
      ep.y += ep.vy * dt;
      ep.life -= dt;
      let remove = ep.life <= 0 || ep.x < -30 || ep.x > WORLD_W + 30 || ep.y < -30 || ep.y > WORLD_H + 30;

      if (!remove && !h.dead && h.jumpZ <= 12 && Math.hypot(h.x - ep.x, h.y - ep.y) <= h.r + 14) {
        if (h.ultActiveTimer > 0) {
          // Electric Shield completely blocks incoming boss shockwaves!
          spawnRing(h.x, h.y, 44, '#38bdf8');
          spawnBurst(ep.x, ep.y, '#38bdf8', 8);
          addFloatText(h.x, h.y - 30, '⚡ 전기 보호막 방어!', '#7dd3fc');
          remove = true;
        } else {
          const mult = h.weapon === 'shield' ? 0.45 : 1.0;
          const taken = Math.max(1, Math.round(ep.dmg * mult));
          h.hp = Math.max(0, h.hp - taken);
          h.hitFlash = 0.16;
          addFloatText(h.x, h.y - 26, `-${taken}`, '#fca5a5');
          spawnBurst(ep.x, ep.y, '#c084fc', 8);
          if (h.hp <= 0) {
            h.dead = true;
            h.respawnTimer = 4.5;
            h.powerBuff = 0;
            addFloatText(h.x, h.y - 28, '암흑기사 쓰러짐! (4.5초 후 부활)', '#f87171');
          }
          remove = true;
        }
      }

      if (!remove && Math.hypot(state.tower.x - ep.x, state.tower.y - ep.y) <= state.tower.r + 12) {
        state.tower.hp = Math.max(0, state.tower.hp - ep.dmg);
        state.tower.hitFlash = 0.16;
        state.shake = Math.max(state.shake, 5);
        SFX.towerHit();
        addFloatText(state.tower.x, state.tower.y - 45, `-${ep.dmg}`, '#ef4444');
        spawnBurst(ep.x, ep.y, '#c084fc', 10);
        remove = true;
        if (state.tower.hp <= 0) {
          triggerEnd('gameover');
          return;
        }
      }

      if (remove) state.enemyProjectiles.splice(i, 1);
    }

    // 5. Grenades Update
    for (let i = state.grenades.length - 1; i >= 0; i--) {
      const g = state.grenades[i];
      g.progress += dt / g.duration;
      g.x = g.sx + (g.tx - g.sx) * Math.min(1, g.progress);
      g.y = g.sy + (g.ty - g.sy) * Math.min(1, g.progress);
      if (g.progress >= 1) {
        detonateExplosion(g.tx, g.ty, g.radius, g.dmg, true);
        state.grenades.splice(i, 1);
      }
    }

    // 5A. Sky Missiles from Jump Ultimate (harmless to player & tower!)
    for (let i = state.missiles.length - 1; i >= 0; i--) {
      const m = state.missiles[i];
      if (m.delay > 0) {
        m.delay -= dt;
        continue;
      }
      if (!m.launched) {
        m.launched = true;
        SFX.missileFall();
      }
      m.progress += dt / m.duration;
      const p = Math.min(1, m.progress);
      m.x = m.sx + (m.tx - m.sx) * p;
      m.y = m.sy + (m.ty - m.sy) * p;
      if (m.progress >= 1) {
        // Detonates ONLY on zombies — player & tower take zero damage!
        detonateExplosion(m.tx, m.ty, m.radius, m.dmg, true);
        state.missiles.splice(i, 1);
      }
    }

    // 5B. Ground Cracks (from Gauntlet — lasts 10s, slows & rattles zombies stepping on them!)
    for (let i = state.cracks.length - 1; i >= 0; i--) {
      const c = state.cracks[i];
      c.life -= dt;
      c.tickCd -= dt;
      if (c.tickCd <= 0) {
        c.tickCd = 0.55;
        for (const z of state.zombies) {
          if (z.hp <= 0) continue;
          if (Math.hypot(z.x - c.x, z.y - c.y) <= c.radius + z.r * 0.5) {
            damageZombie(z, c.tickDmg, 0, 0);
          }
        }
      }
      if (c.life <= 0) state.cracks.splice(i, 1);
    }

    // 6. Zombies AI & Movement
    for (let i = state.zombies.length - 1; i >= 0; i--) {
      const z = state.zombies[i];
      if (z.hp <= 0) {
        state.zombies.splice(i, 1);
        continue;
      }
      if (z.hitFlash > 0) z.hitFlash = Math.max(0, z.hitFlash - dt);
      if (z.atkCd > 0) z.atkCd = Math.max(0, z.atkCd - dt);
      if (z.shieldGuard > 0) z.shieldGuard = Math.max(0, z.shieldGuard - dt);
      if (z.shockTimer > 0) z.shockTimer = Math.max(0, z.shockTimer - dt);

      // Flamethrower Burn DoT tick
      if (z.burnTimer > 0) {
        z.burnTimer = Math.max(0, z.burnTimer - dt);
        z.burnTick -= dt;
        if (z.burnTick <= 0) {
          z.burnTick = 0.45;
          damageZombie(z, z.burnDmg || 10, 0, 0);
          spawnBurst(z.x, z.y - 6, '#f97316', 2);
          if (z.hp <= 0) {
            state.zombies.splice(i, 1);
            continue;
          }
        }
      }

      // Final Boss: 프랑켄슈타인 좀비 Special Abilities! (Mega Bio-Electric Beam + Brute Smash!)
      if (z.type === 'frankenstein') {
        // 0) Mega Electric Beam State Machine (charge -> fire giant piercing beam!)
        if (z.beamState === 'charging') {
          z.beamTimer -= dt;
          // Gently track target early in the charge, then lock aim so player can dodge!
          if (z.beamTimer > 0.35) {
            const aimX = (!h.dead && Math.hypot(h.x - z.x, h.y - z.y) < 420) ? h.x : state.tower.x;
            const aimY = (!h.dead && Math.hypot(h.x - z.x, h.y - z.y) < 420) ? h.y : state.tower.y;
            z.beamAngle = Math.atan2(aimY - z.y, aimX - z.x);
          }
          if (z.beamTimer <= 0) {
            z.beamState = 'firing';
            z.beamTimer = z.phase2 ? 1.35 : 1.05;
            z.beamTickCd = 0;
            state.shake = Math.max(state.shake, 12);
            SFX.bossBeam();
            addFloatText(z.x, z.y - 60, '⚡ 메가 일렉트릭 빔 발사!!', z.phase2 ? '#f87171' : '#67e8f9');
          }
        } else if (z.beamState === 'firing') {
          z.beamTimer -= dt;
          z.beamTickCd -= dt;
          state.shake = Math.max(state.shake, 4.5);
          // Slight sweep during Phase 2 Overdrive Beam!
          if (z.phase2) {
            z.beamAngle += Math.sin(state.time * 4) * 0.24 * dt;
          }
          if (z.beamTickCd <= 0) {
            z.beamTickCd = 0.22;
            const bx2 = z.x + Math.cos(z.beamAngle) * 760;
            const by2 = z.y + Math.sin(z.beamAngle) * 760;
            const beamHalfW = z.phase2 ? 26 : 20;
            const tickDmg = Math.round(z.dmg * 0.25);

            // Check Hero hit by Mega Beam
            if (!h.dead && h.jumpZ <= 12) {
              const dHero = pointToSegmentDist(h.x, h.y, z.x, z.y, bx2, by2);
              if (dHero <= h.r + beamHalfW) {
                if (h.ultActiveTimer > 0) {
                  spawnRing(h.x, h.y, 44, '#38bdf8');
                  addFloatText(h.x, h.y - 30, '⚡ 전기 보호막 방어!', '#7dd3fc');
                } else {
                  const mult = h.weapon === 'shield' ? 0.45 : 1.0;
                  const taken = Math.max(1, Math.round(tickDmg * mult));
                  h.hp = Math.max(0, h.hp - taken);
                  h.hitFlash = 0.14;
                  addFloatText(h.x, h.y - 26, `⚡-${taken}`, '#67e8f9');
                  spawnBurst(h.x, h.y, '#67e8f9', 5);
                  if (h.hp <= 0) {
                    h.dead = true;
                    h.respawnTimer = 4.5;
                    h.powerBuff = 0;
                    addFloatText(h.x, h.y - 28, '암흑기사 쓰러짐! (4.5초 후 부활)', '#f87171');
                  }
                }
              }
            }

            // Check Tower hit by Mega Beam
            const dTower = pointToSegmentDist(state.tower.x, state.tower.y, z.x, z.y, bx2, by2);
            if (dTower <= state.tower.r + beamHalfW) {
              state.tower.hp = Math.max(0, state.tower.hp - tickDmg);
              state.tower.hitFlash = 0.14;
              SFX.towerHit();
              addFloatText(state.tower.x + (Math.random() - 0.5) * 28, state.tower.y - 46, `⚡-${tickDmg}`, '#ef4444');
              spawnBurst(state.tower.x, state.tower.y - 10, '#67e8f9', 5);
              if (state.tower.hp <= 0) {
                triggerEnd('gameover');
                return;
              }
            }
          }
          if (z.beamTimer <= 0) {
            z.beamState = 'idle';
            z.beamCd = z.phase2 ? 5.2 : 6.8;
          }
        } else if (z.stunTimer <= 0) {
          // Trigger Mega Electric Beam when ready!
          z.beamCd -= dt;
          if (z.beamCd <= 0) {
            z.beamState = 'charging';
            z.beamTimer = z.phase2 ? 1.15 : 1.35;
            const aimX = (!h.dead && Math.hypot(h.x - z.x, h.y - z.y) < 420) ? h.x : state.tower.x;
            const aimY = (!h.dead && Math.hypot(h.x - z.x, h.y - z.y) < 420) ? h.y : state.tower.y;
            z.beamAngle = Math.atan2(aimY - z.y, aimX - z.x);
            SFX.bossCharge();
            spawnRing(z.x, z.y, 78, z.phase2 ? '#ef4444' : '#67e8f9');
            addFloatText(z.x, z.y - 56, '⚠️ 프랑켄슈타인 빔 충전 중!', '#fef08a');
          }

          // 1) Brute Electric Shockwave Volley
          z.skillCd -= dt;
          if (z.skillCd <= 0 && z.beamState === 'idle') {
            z.skillCd = z.phase2 ? 3.5 : 4.8;
            const aimX = (!h.dead && Math.hypot(h.x - z.x, h.y - z.y) < 340) ? h.x : state.tower.x;
            const aimY = (!h.dead && Math.hypot(h.x - z.x, h.y - z.y) < 340) ? h.y : state.tower.y;
            const baseA = Math.atan2(aimY - z.y, aimX - z.x);
            const offsets = z.phase2 ? [-0.26, 0, 0.26] : [0];
            SFX.hammer();
            for (const off of offsets) {
              const a = baseA + off;
              state.enemyProjectiles.push({
                kind: 'darkSlash',
                phase2: z.phase2,
                x: z.x + Math.cos(a) * 32,
                y: z.y + Math.sin(a) * 32,
                vx: Math.cos(a) * (z.phase2 ? 230 : 190),
                vy: Math.sin(a) * (z.phase2 ? 230 : 190),
                angle: a,
                dmg: z.dmg,
                life: 2.5
              });
            }
          }

          // 2) Bio-Electric Armor Guard
          z.guardCd -= dt;
          if (z.guardCd <= 0) {
            z.guardCd = z.phase2 ? 8.2 : 11.0;
            z.shieldGuard = 2.2;
            SFX.shield();
            spawnRing(z.x, z.y, 68, '#4ade80');
            addFloatText(z.x, z.y - 52, '⚡ 생체 전류 방어막!', '#86efac');
          }

          // 3) Summon Zombie Vanguard
          z.summonCd -= dt;
          if (z.summonCd <= 0 && state.zombies.length < 18) {
            z.summonCd = z.phase2 ? 6.5 : 9.0;
            spawnRing(z.x, z.y, 90, '#4ade80');
            addFloatText(z.x, z.y - 66, '⚡ 일어서라, 좀비 군단!', '#86efac');
            spawnZombie('runner', z.x - 46, Math.max(HORIZON_Y + 14, z.y - 12));
            spawnZombie(z.phase2 ? 'armored' : 'venom', z.x + 46, Math.max(HORIZON_Y + 14, z.y - 12));
          }
        }
      }

      // Apply knockback velocity decay
      z.x += z.vx * dt;
      z.y += z.vy * dt;
      z.vx *= Math.pow(0.015, dt);
      z.vy *= Math.pow(0.015, dt);

      if (z.stunTimer > 0) {
        z.stunTimer = Math.max(0, z.stunTimer - dt);
      } else if (z.type === 'frankenstein' && z.beamState !== 'idle') {
        // Hold firm stance while charging or firing Mega Bio-Electric Beam!
      } else {
        // Choose target: aggro hero if hero is alive & close, otherwise march to 포탑!
        let targetX = state.tower.x;
        let targetY = state.tower.y;
        let targetKind = 'tower';

        if (!h.dead) {
          const distHero = Math.hypot(h.x - z.x, h.y - z.y);
          const distTower = Math.hypot(state.tower.x - z.x, state.tower.y - z.y);
          if (distHero < 145 && distHero < distTower) {
            targetX = h.x;
            targetY = h.y;
            targetKind = 'hero';
          }
        }

        const dx = targetX - z.x;
        const dy = targetY - z.y;
        const dist = Math.hypot(dx, dy);
        const stopRange = targetKind === 'tower' ? (state.tower.r + z.r + 4) : (h.r + z.r + 4);

        if (dist > stopRange) {
          // Slow zombies walking over Gauntlet ground cracks!
          let slowMult = 1.0;
          for (const c of state.cracks) {
            if (Math.hypot(z.x - c.x, z.y - c.y) <= c.radius) {
              slowMult = 0.65;
              break;
            }
          }
          z.x += (dx / dist) * z.speed * slowMult * dt;
          z.y += (dy / dist) * z.speed * slowMult * dt;
        } else if (z.atkCd <= 0) {
          z.atkCd = 0.95;
          if (targetKind === 'tower') {
            state.tower.hp = Math.max(0, state.tower.hp - z.dmg);
            state.tower.hitFlash = 0.16;
            state.shake = Math.max(state.shake, 4);
            SFX.towerHit();
            addFloatText(state.tower.x + (Math.random() - 0.5) * 30, state.tower.y - 45, `-${z.dmg}`, '#ef4444');
            if (state.tower.hp <= 0) {
              triggerEnd('gameover');
              return;
            }
          } else {
            if (h.jumpZ > 12) continue; // Airborne during Jump Ultimate!
            if (h.ultActiveTimer > 0) {
              // Electric Shield blocks melee damage & zaps attacking zombie back!
              const kx = dist > 0.1 ? -dx / dist : 0;
              const ky = dist > 0.1 ? -dy / dist : -1;
              z.shockTimer = Math.max(z.shockTimer || 0, 1.2);
              damageZombie(z, 35 + state.wave * 5, kx * 260, ky * 260, 0.8);
              spawnRing(h.x, h.y, 46, '#38bdf8');
              addFloatText(h.x, h.y - 30, '⚡ 전기 보호막 반격!', '#7dd3fc');
              continue;
            }
            const mult = h.weapon === 'shield' ? 0.45 : 1.0;
            const taken = Math.max(1, Math.round(z.dmg * mult));
            h.hp = Math.max(0, h.hp - taken);
            h.hitFlash = 0.15;
            addFloatText(h.x, h.y - 26, `-${taken}`, '#fca5a5');
            if (h.hp <= 0) {
              h.dead = true;
              h.respawnTimer = 4.5;
              h.powerBuff = 0;
              spawnBurst(h.x, h.y, '#a78bfa', 16);
              addFloatText(h.x, h.y - 28, '암흑기사 쓰러짐! (4.5초 후 부활)', '#f87171');
            }
          }
        }
      }

      // Gently keep zombies within the wavy canyon walls (Blueprint 3!)
      const bounds = Sprites.getRoadBounds(z.y, WORLD_W, WORLD_H);
      z.x = Math.max(bounds.left + z.r + 4, Math.min(bounds.right - z.r - 4, z.x));
      z.y = Math.max(HORIZON_Y + 4, Math.min(WORLD_H - 18, z.y));
    }

    // Soft zombie-zombie separation so packs look rich & natural
    for (let i = 0; i < state.zombies.length; i++) {
      const a = state.zombies[i];
      for (let j = i + 1; j < state.zombies.length; j++) {
        const b = state.zombies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        const minD = a.r + b.r - 2;
        if (d > 0.01 && d < minD) {
          const push = (minD - d) * 0.35;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
        }
      }
    }

    // 7. Pickups (Gold & Bonus Items)
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const p = state.pickups[i];
      p.age += dt;
      const dx = h.x - p.x;
      const dy = h.y - p.y;
      const dist = Math.hypot(dx, dy);
      const magnetRange = p.age > 2.6 ? 9999 : 135;

      if (!h.dead && dist < magnetRange && dist > 1) {
        const pull = p.age > 2.6 ? 480 : 300;
        p.x += (dx / dist) * pull * dt;
        p.y += (dy / dist) * pull * dt;
      }

      if (dist < 24 || p.age > 6.5) {
        if (p.kind === 'gold') {
          state.gold += p.value;
          state.totalGoldEarned += p.value;
          SFX.coin();
        } else if (p.kind === 'grenade') {
          state.items.grenade += p.value;
          SFX.coin();
          addFloatText(h.x, h.y - 30, `수류탄 +${p.value}!`, '#bef264');
        } else if (p.kind === 'heal') {
          state.items.heal += p.value;
          SFX.heal();
          addFloatText(h.x, h.y - 30, `회복 포션 +${p.value}!`, '#fca5a5');
        } else if (p.kind === 'power') {
          state.items.power += p.value;
          SFX.power();
          addFloatText(h.x, h.y - 30, `힘 포션 +${p.value}!`, '#f5d0fe');
        }
        state.pickups.splice(i, 1);
      }
    }

    // 8. Effects & Floating Texts
    for (let i = state.effects.length - 1; i >= 0; i--) {
      const e = state.effects[i];
      e.life -= dt;
      if (e.kind === 'particle') {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vx *= 0.92;
        e.vy *= 0.92;
      }
      if (e.life <= 0) state.effects.splice(i, 1);
    }

    for (let i = state.floatTexts.length - 1; i >= 0; i--) {
      const f = state.floatTexts[i];
      f.life -= dt;
      f.y -= 28 * dt;
      if (f.life <= 0) state.floatTexts.splice(i, 1);
    }

    syncHud();
  }

  /* =========================================================
   * RENDER LOOP
   * ========================================================= */
  function render() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.floor(rect.width));
    const ch = Math.max(1, Math.floor(rect.height));

    if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
    }

    // Fit battlefield cleanly: on portrait smartphones, zoom tightly into the 540px canyon
    // so characters, tower & zombies appear ~1.65x bigger and fill the phone screen!
    const isPortrait = cw < ch;
    const targetW = isPortrait ? 540 : WORLD_W;
    const scale = Math.min(cw / targetW, ch / WORLD_H);
    const offsetX = (cw - WORLD_W * scale) * 0.5;
    const spareY = ch - WORLD_H * scale;
    // On tall portrait phones, anchor battlefield slightly higher so bottom thumb controls stay clear of the tower
    const offsetY = isPortrait && spareY > 40 ? Math.min(spareY * 0.18, 20) : spareY * 0.5;
    view = { scale, offsetX, offsetY, width: cw, height: ch };

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#090b10';
    ctx.fillRect(0, 0, cw, ch);

    if (!state) return;

    ctx.save();
    const shakeX = state.shake > 0 ? (Math.random() - 0.5) * state.shake * 2 : 0;
    const shakeY = state.shake > 0 ? (Math.random() - 0.5) * state.shake * 2 : 0;
    ctx.translate(offsetX + shakeX, offsetY + shakeY);
    ctx.scale(scale, scale);

    // Clip to logical stage
    ctx.beginPath();
    ctx.rect(0, 0, WORLD_W, WORLD_H);
    ctx.clip();

    // 1) Stage canyon + "좀비 오는 곳"
    Sprites.drawStage(ctx, WORLD_W, WORLD_H, state.time);

    // 1B) Persistent Ground Cracks from Gauntlet slams (10s duration, fades smoothly near end)
    for (const c of state.cracks) {
      const alpha = c.life < 1.5 ? Math.max(0, c.life / 1.5) : 1;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.globalAlpha = alpha;

      // Subtle sunken crater shadow
      const crater = ctx.createRadialGradient(0, 0, 3, 0, 0, c.radius * 0.8);
      crater.addColorStop(0, 'rgba(9, 9, 11, 0.58)');
      crater.addColorStop(0.6, 'rgba(15, 23, 42, 0.24)');
      crater.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = crater;
      ctx.beginPath();
      ctx.arc(0, 0, c.radius * 0.8, 0, Math.PI * 2);
      ctx.fill();

      // Faint glowing fissure rim beneath deep black cracks
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const pass of [
        { color: 'rgba(245, 158, 11, 0.35)', width: 5.5 },
        { color: '#09090b', width: 2.8 },
        { color: 'rgba(148, 163, 184, 0.25)', width: 1.0 }
      ]) {
        ctx.strokeStyle = pass.color;
        ctx.lineWidth = pass.width;
        for (const br of c.branches) {
          ctx.beginPath();
          ctx.moveTo(br.pts[0].x, br.pts[0].y);
          for (let k = 1; k < br.pts.length; k++) {
            ctx.lineTo(br.pts[k].x, br.pts[k].y);
          }
          ctx.stroke();
          if (br.fork) {
            ctx.beginPath();
            ctx.moveTo(br.fork[0].x, br.fork[0].y);
            ctx.lineTo(br.fork[1].x, br.fork[1].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // 2) Pickups
    for (const p of state.pickups) {
      Sprites.drawPickup(ctx, p, state.time);
    }

    // 3) Turrets
    for (const t of state.turrets) {
      Sprites.drawTurret(ctx, t, state.time, t.id === state.selectedTurretId);
    }

    // 4) Main Stone Tower (포탑)
    Sprites.drawMainTower(ctx, state.tower, state.time);

    // 4B) Subtle auto-attack weapon range ring & locked target marker
    if (state.phase === 'playing' && !state.hero.dead && state.mode === 'combat') {
      const curW = WEAPON_DEFS.find((w) => w.id === state.hero.weapon);
      if (curW) {
        const drawRange = state.hero.darkForm ? Math.max(curW.range, 360) : curW.range;
        ctx.save();
        ctx.strokeStyle = state.hero.darkForm
          ? 'rgba(192, 132, 252, 0.36)'
          : (state.hero.targetId ? 'rgba(96, 165, 250, 0.34)' : 'rgba(148, 163, 184, 0.16)');
        ctx.lineWidth = 1.4;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(state.hero.x, state.hero.y, drawRange, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        if (state.hero.targetId) {
          const locked = state.zombies.find((z) => z.id === state.hero.targetId && z.hp > 0);
          if (locked) {
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(locked.x, locked.y, locked.r + 6 + Math.sin(state.time * 12) * 1.8, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    // 5) Depth-sorted Zombies & Dark Knight
    const actors = [
      ...state.zombies.map((z) => ({ kind: 'zombie', y: z.y, ref: z })),
      { kind: 'hero', y: state.hero.y, ref: state.hero }
    ].sort((a, b) => a.y - b.y);

    for (const a of actors) {
      if (a.kind === 'zombie') {
        if (a.ref.type === 'frankenstein') {
          Sprites.drawFrankensteinBoss(ctx, a.ref, state.time);
        } else {
          Sprites.drawZombie(ctx, a.ref, state.time);
        }
      } else {
        Sprites.drawDefenderHero(ctx, a.ref, state.time);
      }
    }

    // 6) Projectiles, Enemy Boss Slashes, Continuous Laser Beam, Grenades & Sky Missiles
    for (const p of state.projectiles) Sprites.drawProjectile(ctx, p);
    for (const ep of state.enemyProjectiles) Sprites.drawProjectile(ctx, ep);
    for (const g of state.grenades) Sprites.drawGrenade(ctx, g, state.time);
    for (const m of state.missiles) Sprites.drawSkyMissile(ctx, m, state.time);

    // Continuous unbroken Laser Beam when 레이저건 is firing!
    if (state.phase === 'playing' && !state.hero.dead && state.hero.weapon === 'laser' && state.hero.laserActive) {
      const h = state.hero;
      const lDef = WEAPON_DEFS.find((w) => w.id === 'laser');
      const ax = Math.cos(h.angle);
      const ay = Math.sin(h.angle);
      const sx = h.x + ax * 26;
      const sy = h.y + ay * 26;
      const ex = h.x + ax * lDef.range;
      const ey = h.y + ay * lDef.range;
      const pulse = Math.sin(state.time * 42) * 2.2;
      const beamColor = h.powerBuff > 0 ? '#fde047' : '#22d3ee';

      ctx.save();
      ctx.lineCap = 'round';
      // Wide outer glow
      ctx.strokeStyle = beamColor;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 22 + pulse;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Mid plasma sheath
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 9 + pulse * 0.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Blinding white continuous core
      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = 1;
      ctx.lineWidth = 3.6 + pulse * 0.25;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Glowing muzzle flare & beam tip orb
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(sx, sy, 6.5 + pulse * 0.4, 0, Math.PI * 2);
      ctx.arc(ex, ey, 5 + pulse * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7) Combat Visual Effects (Slash arcs, Spear thrusts, Shockwaves, Particles)
    for (const e of state.effects) {
      const alpha = Math.max(0, e.life / e.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (e.kind === 'particle') {
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * alpha, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.kind === 'ring') {
        const r = e.maxR * (1 - alpha * 0.72);
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 4 * alpha + 1;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (e.kind === 'slash') {
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 10 * alpha;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 0.85, e.angle - 1.0, e.angle + 1.0);
        ctx.stroke();
      } else if (e.kind === 'cone') {
        ctx.fillStyle = e.color;
        ctx.globalAlpha = alpha * 0.35;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.arc(e.x, e.y, e.radius, e.angle - 1.15, e.angle + 1.15);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#ede9fe';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * (1.1 - alpha * 0.3), e.angle - 1.15, e.angle + 1.15);
        ctx.stroke();
      } else if (e.kind === 'thrust') {
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 7 * alpha;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();
      } else if (e.kind === 'laser') {
        // Outer neon glow beam + bright white core!
        ctx.lineCap = 'round';
        ctx.strokeStyle = e.color;
        ctx.globalAlpha = alpha * 0.45;
        ctx.lineWidth = 18 * alpha + 4;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.9;
        ctx.lineWidth = 7 * alpha + 2;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 3 * alpha + 1;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();
      } else if (e.kind === 'atomicBreath') {
        // Godzilla Dark Atomic Breath Beam!
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#9333ea';
        ctx.globalAlpha = alpha * 0.45;
        ctx.lineWidth = 34 * alpha + 10;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();

        ctx.strokeStyle = '#38bdf8';
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineWidth = 16 * alpha + 5;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 6 * alpha + 2;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x2, e.y2);
        ctx.stroke();

        // Swirling purple-cyan radiation spiral along the Atomic Breath
        const dx = e.x2 - e.x;
        const dy = e.y2 - e.y;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / len;
        const ny = dx / len;
        ctx.strokeStyle = '#f0abfc';
        ctx.lineWidth = 2.4 * alpha;
        ctx.beginPath();
        for (let s = 0; s <= 14; s++) {
          const t = s / 14;
          const wave = Math.sin(state.time * 55 + s * 1.6) * 14 * alpha;
          const px = e.x + dx * t + nx * wave;
          const py = e.y + dy * t + ny * wave;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      } else if (e.kind === 'lightning') {
        // Jagged electric lightning bolt from sky onto electrocuted zombie!
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const pts = [{ x: e.x, y: e.y }];
        const segs = 6;
        for (let s = 1; s < segs; s++) {
          const t = s / segs;
          pts.push({
            x: e.x + (e.x2 - e.x) * t + (Math.random() - 0.5) * 32,
            y: e.y + (e.y2 - e.y) * t
          });
        }
        pts.push({ x: e.x2, y: e.y2 });
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 7 * alpha;
        ctx.beginPath();
        pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.5 * alpha;
        ctx.beginPath();
        pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();
      }
      ctx.restore();
    }

    // 8) Placement / Grenade Aim Preview
    if (state.phase === 'playing' && (state.mode === 'build_arrow' || state.mode === 'build_cannon')) {
      const type = state.mode === 'build_arrow' ? 'arrow' : 'cannon';
      const valid = canPlaceTurret(mouse.x, mouse.y);
      const range = TURRET_DEFS[type].levels[0].range;
      ctx.save();
      ctx.fillStyle = valid ? 'rgba(34, 197, 94, 0.14)' : 'rgba(239, 68, 68, 0.18)';
      ctx.strokeStyle = valid ? 'rgba(74, 222, 128, 0.85)' : 'rgba(248, 113, 113, 0.9)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, range, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.globalAlpha = 0.78;
      Sprites.drawTurret(ctx, {
        x: mouse.x,
        y: mouse.y,
        type,
        level: 1,
        angle: -Math.PI / 2,
        recoil: 0,
        range
      }, state.time, false);
      ctx.restore();
    } else if (state.phase === 'playing' && state.mode === 'throw_grenade') {
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 110, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 9) Floating Combat Numbers
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '800 13px "Pretendard", "Malgun Gothic", sans-serif';
    for (const f of state.floatTexts) {
      ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.restore();

    // Border frame around stage
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, WORLD_W - 2, WORLD_H - 2);

    ctx.restore();

    // Render Title Screen Dark Knight Emblem (Blueprint 1!)
    if (state.phase === 'title') {
      emblemCtx.clearRect(0, 0, emblemCanvas.width, emblemCanvas.height);
      Sprites.drawDarkKnight(emblemCtx, { x: 80, y: 84, powerBuff: 0 }, state.time, true);
    }
  }

  /* =========================================================
   * GAME FLOW (Start, Pause, Victory, Game Over, Restart)
   * ========================================================= */
  function startNewGame() {
    SFX.unlock();
    state = createFreshState();
    state.phase = 'playing';
    ui.overlayTitle.classList.add('hidden');
    ui.overlayPause.classList.add('hidden');
    ui.overlayUpgrade.classList.add('hidden');
    ui.overlayEnd.classList.add('hidden');
    syncHud();
    startNextWave(false);
  }

  function triggerEnd(result) {
    state.phase = result;
    ui.overlayEnd.classList.remove('hidden');
    ui.endWave.textContent = state.wave;
    ui.endKills.textContent = state.kills;
    ui.endGold.textContent = `${state.totalGoldEarned} G`;

    if (result === 'victory') {
      SFX.victory();
      ui.endBadge.textContent = 'VICTORY';
      ui.endBadge.classList.remove('defeat');
      ui.endTitle.textContent = '최종 보스 프랑켄슈타인 좀비를 격파했습니다!';
      ui.endDesc.textContent = '20개의 웨이브와 거대한 프랑켄슈타인 좀비를 모두 물리치고 포탑을 지켜냈습니다. 무한 모드에 도전해보세요!';
      ui.btnEndless.classList.remove('hidden');
    } else {
      SFX.defeat();
      ui.endBadge.textContent = 'DEFEAT';
      ui.endBadge.classList.add('defeat');
      ui.endTitle.textContent = '포탑이 무너졌습니다...';
      ui.endDesc.textContent = '터렛 배치와 무기 강화를 활용해 다시 한 번 좀비 군단을 막아보세요!';
      ui.btnEndless.classList.add('hidden');
    }
  }

  function togglePause() {
    if (!state) return;
    if (state.phase === 'playing') {
      state.phase = 'paused';
      ui.overlayPause.classList.remove('hidden');
    } else if (state.phase === 'paused') {
      state.phase = 'playing';
      ui.overlayPause.classList.add('hidden');
    }
  }

  /* =========================================================
   * INPUT HANDLERS (Desktop Mouse/Keyboard + Mobile Touch & Joystick)
   * ========================================================= */
  function updatePointerCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    mouse.screenX = clientX - rect.left;
    mouse.screenY = clientY - rect.top;
    mouse.x = (mouse.screenX - view.offsetX) / view.scale;
    mouse.y = (mouse.screenY - view.offsetY) / view.scale;
  }

  function handleCanvasPrimaryDown(clientX, clientY, isTouch = false) {
    updatePointerCoords(clientX, clientY);
    if (!state || state.phase !== 'playing') return;

    if (state.mode === 'build_arrow') {
      placeTurret('arrow', mouse.x, mouse.y);
      return;
    }
    if (state.mode === 'build_cannon') {
      placeTurret('cannon', mouse.x, mouse.y);
      return;
    }
    if (state.mode === 'throw_grenade') {
      throwGrenadeAt(mouse.x, mouse.y);
      return;
    }

    // Check if tapping/clicking an existing turret to inspect/upgrade
    const tapRadius = isTouch ? 34 : 24;
    const clickedTurret = state.turrets.find((t) => Math.hypot(t.x - mouse.x, t.y - mouse.y) <= tapRadius);
    if (clickedTurret) {
      state.selectedTurretId = state.selectedTurretId === clickedTurret.id ? null : clickedTurret.id;
      syncHud();
      return;
    }

    state.selectedTurretId = null;
    if (!isTouch) {
      mouse.down = true;
      heroAttack();
    }
    syncHud();
  }

  canvas.addEventListener('mousemove', (e) => updatePointerCoords(e.clientX, e.clientY));

  canvas.addEventListener('mousedown', (e) => {
    if (!state || state.phase !== 'playing') return;
    if (e.button === 2) {
      state.mode = 'combat';
      state.selectedTurretId = null;
      syncHud();
      return;
    }
    if (e.button !== 0) return;
    handleCanvasPrimaryDown(e.clientX, e.clientY, false);
  });

  canvas.addEventListener('touchstart', (e) => {
    if (!state || state.phase !== 'playing') return;
    const t = e.changedTouches[0];
    if (!t) return;
    e.preventDefault();
    handleCanvasPrimaryDown(t.clientX, t.clientY, true);
  }, { passive: false });

  canvas.addEventListener('touchmove', (e) => {
    const t = e.changedTouches[0];
    if (!t) return;
    updatePointerCoords(t.clientX, t.clientY);
  }, { passive: true });

  // Virtual Joystick (multi-touch Pointer Events)
  function updateJoystickFromClient(clientX, clientY) {
    const rect = ui.joystickZone.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > joy.maxR) {
      dx = (dx / dist) * joy.maxR;
      dy = (dy / dist) * joy.maxR;
    }
    joy.dx = dx / joy.maxR;
    joy.dy = dy / joy.maxR;
    if (ui.joystickKnob) {
      ui.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  }

  function resetJoystick() {
    joy.active = false;
    joy.pointerId = null;
    joy.dx = 0;
    joy.dy = 0;
    if (ui.joystickKnob) {
      ui.joystickKnob.style.transform = 'translate(0px, 0px)';
    }
  }

  if (ui.joystickZone) {
    ui.joystickZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      joy.active = true;
      joy.pointerId = e.pointerId;
      ui.joystickZone.setPointerCapture(e.pointerId);
      updateJoystickFromClient(e.clientX, e.clientY);
    });
    ui.joystickZone.addEventListener('pointermove', (e) => {
      if (!joy.active || e.pointerId !== joy.pointerId) return;
      e.preventDefault();
      updateJoystickFromClient(e.clientX, e.clientY);
    });
    ui.joystickZone.addEventListener('pointerup', (e) => {
      if (e.pointerId === joy.pointerId) resetJoystick();
    });
    ui.joystickZone.addEventListener('pointercancel', (e) => {
      if (e.pointerId === joy.pointerId) resetJoystick();
    });
  }

  window.addEventListener('mouseup', () => {
    mouse.down = false;
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
      e.preventDefault();
    }
    keys.add(e.code);
    if (!state) return;

    if (e.code === 'Escape') {
      if (state.phase === 'shop') closeShop();
      else if (state.mode !== 'combat' || state.selectedTurretId) {
        state.mode = 'combat';
        state.selectedTurretId = null;
        syncHud();
      } else if (state.phase === 'playing' || state.phase === 'paused') {
        togglePause();
      }
      return;
    }

    if (e.code === 'KeyM') {
      const m = SFX.toggleMute();
      ui.btnMute.textContent = m ? '🔇' : '🔊';
      return;
    }

    if (e.code === 'KeyP' && (state.phase === 'playing' || state.phase === 'paused')) {
      togglePause();
      return;
    }

    if (e.code === 'KeyU') {
      if (state.phase === 'playing') openShop();
      else if (state.phase === 'shop') closeShop();
      return;
    }

    if (state.phase !== 'playing') return;

    if (e.code === 'Digit1') selectWeapon('sword');
    else if (e.code === 'Digit2') selectWeapon('shield');
    else if (e.code === 'Digit3') selectWeapon('spear');
    else if (e.code === 'Digit4') selectWeapon('bow');
    else if (e.code === 'Digit5') selectWeapon('kunai');
    else if (e.code === 'Digit6') selectWeapon('flamethrower');
    else if (e.code === 'Digit7') selectWeapon('hammer');
    else if (e.code === 'Digit8') selectWeapon('gatling');
    else if (e.code === 'Digit9') selectWeapon('laser');
    else if (e.code === 'Digit0') selectWeapon('gauntlet');
    else if (e.code === 'KeyQ') toggleBuildMode('arrow');
    else if (e.code === 'KeyE') toggleBuildMode('cannon');
    else if (e.code === 'KeyF') throwNearestGrenade();
    else if (e.code === 'KeyR') useHealPotion();
    else if (e.code === 'KeyT') usePowerPotion();
    else if (e.code === 'KeyZ') toggleDarkForm();
    else if (e.code === 'KeyX') useJumpUltimate();
    else if (e.code === 'Space') {
      e.preventDefault();
      if (!state.waveActive) {
        startNextWave(true);
      } else {
        useJumpUltimate();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  /* =========================================================
   * BUTTON EVENT BINDINGS
   * ========================================================= */
  document.getElementById('btn-start').addEventListener('click', startNewGame);
  document.getElementById('btn-restart').addEventListener('click', startNewGame);
  document.getElementById('btn-restart-pause').addEventListener('click', startNewGame);
  document.getElementById('btn-resume').addEventListener('click', togglePause);
  document.getElementById('btn-pause').addEventListener('click', togglePause);
  document.getElementById('btn-upgrade').addEventListener('click', () => {
    if (state.phase === 'shop') closeShop();
    else openShop();
  });
  document.getElementById('btn-close-upgrade').addEventListener('click', closeShop);
  document.getElementById('btn-next-wave').addEventListener('click', () => startNextWave(true));
  ui.btnCancelMode.addEventListener('click', () => {
    state.mode = 'combat';
    syncHud();
  });
  ui.tpUpgrade.addEventListener('click', upgradeSelectedTurret);
  ui.tpSell.addEventListener('click', sellSelectedTurret);
  ui.tpClose.addEventListener('click', () => {
    state.selectedTurretId = null;
    syncHud();
  });
  ui.btnMute.addEventListener('click', () => {
    const m = SFX.toggleMute();
    ui.btnMute.textContent = m ? '🔇' : '🔊';
  });
  ui.btnSpeed.addEventListener('click', () => {
    if (!state) return;
    state.gameSpeed = state.gameSpeed === 1 ? 2 : 1;
    syncHud();
  });
  if (ui.btnTouchToggle) {
    ui.btnTouchToggle.addEventListener('click', () => {
      touchUiVisible = !touchUiVisible;
      if (!touchUiVisible) resetJoystick();
      syncHud();
    });
  }

  let toastTimeout = null;
  function showToast(msg, ms = 4200) {
    if (!ui.toastBanner) return;
    ui.toastBanner.textContent = msg;
    ui.toastBanner.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => ui.toastBanner.classList.add('hidden'), ms);
  }

  function isFullscreenActive() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement
    );
  }

  function syncFullscreenButtons() {
    const active = isFullscreenActive();
    if (ui.btnFullscreen) {
      ui.btnFullscreen.textContent = active ? '⤫' : '⛶';
      ui.btnFullscreen.title = active ? '전체화면 종료' : '전체화면 켜기';
    }
    if (ui.btnTitleFullscreen) {
      ui.btnTitleFullscreen.textContent = active ? '⤫ 전체화면 종료' : '⛶ 전체화면';
    }
  }

  async function toggleFullscreen() {
    const doc = document;
    const root = document.documentElement;
    try {
      if (!isFullscreenActive()) {
        const req = root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen;
        if (req) {
          await req.call(root);
        } else {
          showToast('📱 아이폰(Safari)은 하단 공유(□↑) → "홈 화면에 추가"를 누르면 전체화면 앱으로 실행됩니다!');
        }
      } else {
        const exit = doc.exitFullscreen || doc.webkitExitFullscreen || doc.msExitFullscreen;
        if (exit) await exit.call(doc);
      }
    } catch {
      showToast('📱 이 브라우저에서는 공유(□↑) → "홈 화면에 추가"로 전체화면 실행을 권장합니다!');
    }
    syncFullscreenButtons();
  }

  if (ui.btnFullscreen) ui.btnFullscreen.addEventListener('click', toggleFullscreen);
  if (ui.btnTitleFullscreen) ui.btnTitleFullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', syncFullscreenButtons);
  document.addEventListener('webkitfullscreenchange', syncFullscreenButtons);
  if (ui.mBtnDark) ui.mBtnDark.addEventListener('click', toggleDarkForm);
  if (ui.mBtnUlt) ui.mBtnUlt.addEventListener('click', useJumpUltimate);
  if (ui.mBtnGrenade) ui.mBtnGrenade.addEventListener('click', throwNearestGrenade);
  if (ui.mBtnHeal) ui.mBtnHeal.addEventListener('click', useHealPotion);
  if (ui.mBtnPower) ui.mBtnPower.addEventListener('click', usePowerPotion);
  ui.btnEndless.addEventListener('click', () => {
    state.endless = true;
    state.phase = 'playing';
    ui.overlayEnd.classList.add('hidden');
    state.waveCountdown = 4;
    syncHud();
  });

  /* =========================================================
   * BOOTSTRAP & RAF LOOP
   * ========================================================= */
  buildBottomDock();
  state = createFreshState();
  syncHud();

  // Expose debug helper on window for quick testing if ever needed
  window.__defenceState = () => state;

  let lastTs = performance.now();
  function frame(ts) {
    const rawDt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const steps = state && state.phase === 'playing' ? state.gameSpeed : 1;
    for (let s = 0; s < steps; s++) {
      update(rawDt);
    }
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
