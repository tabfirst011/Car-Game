(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // Offline Icon Fallbacks (swapped in only if Font Awesome CDN cannot load)
  // -------------------------------------------------------------------------
  const FALLBACK_SVGS = {
    road: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 20 8 4m12 16L16 4M12 5v3m0 3v3m0 3v3"/></svg>',
    gauge: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 14l4-4"/><path d="M3.5 17a9 9 0 1 1 17 0"/></svg>',
    trophy: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 21h8m-4-4v4m-5-16h10v4a5 5 0 0 1-10 0V5z"/></svg>',
    pause: '<svg class="svg-fb" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>',
    play: '<svg class="svg-fb" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l15 8-15 8V4z"/></svg>',
    restart: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    left: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
    right: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    gas: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m7 11 5-5 5 5M7 18l5-5 5 5"/></svg>',
    brake: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="5" width="14" height="14" rx="4"/><path d="M9 12h6" stroke-width="2.6" stroke-linecap="round"/></svg>',
    fire: '<svg class="svg-fb" viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 2c1 3.2 4 5.2 4 9a4.5 4.5 0 0 1-9 0c0-1.6.7-3 1.8-4.2C9 9.2 10 10.6 11 10.6c-.4-3.3 0-6.2 1.5-8.6zM7 13.5C7 17.6 9.5 22 12 22s5-4.4 5-8.5c0-.6-.1-1.2-.2-1.8C18.2 13 19 14.8 19 16.5a7 7 0 0 1-14 0c0-1.6.6-3.1 2-4.6-.1.5 0 1.1 0 1.6z"/></svg>',
    car: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 17h14l1-5-3-5H7L4 12l1 5z"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/></svg>',
    handle: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>',
    down: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14m0 0-5-5m5 5 5-5"/></svg>',
    up: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 19V5m0 0-5 5m5-5 5 5"/></svg>',
    volume: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>',
    mute: '<svg class="svg-fb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>'
  };

  let iconsReady = true;

  function applySoundIcon() {
    if (iconsReady) {
      soundIconSlot.innerHTML = soundMuted
        ? '<i class="fa-solid fa-volume-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-volume-high" aria-hidden="true"></i>';
    } else {
      soundIconSlot.innerHTML = soundMuted ? FALLBACK_SVGS.mute : FALLBACK_SVGS.volume;
    }
  }

  function ensureIconsLoaded() {
    setTimeout(() => {
      const probe = document.createElement("i");
      probe.className = "fa-solid fa-play";
      probe.style.position = "fixed";
      probe.style.opacity = "0";
      probe.style.pointerEvents = "none";
      document.body.appendChild(probe);
      const fam = getComputedStyle(probe).fontFamily || "";
      probe.remove();

      if (!fam.toLowerCase().includes("font awesome")) {
        iconsReady = false;
        document.querySelectorAll("[data-fallback]").forEach((el) => {
          const key = el.getAttribute("data-fallback");
          if (FALLBACK_SVGS[key]) el.innerHTML = FALLBACK_SVGS[key];
        });
        applySoundIcon();
      }
    }, 650);
  }

  // Register Service Worker safely on http/https only
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // -------------------------------------------------------------------------
  // Web Audio Synthesizer (Engine Rev, Brake Screech, Crash Explosion)
  // -------------------------------------------------------------------------
  let audioCtx = null;
  let engineOsc = null;
  let engineSub = null;
  let engineGain = null;
  let brakeGain = null;
  let soundMuted = false;

  function initAudio() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      audioCtx = new AudioContextClass();

      // Engine harmonic drone
      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;

      engineGain = audioCtx.createGain();
      engineGain.gain.value = 0;

      engineOsc = audioCtx.createOscillator();
      engineOsc.type = "sawtooth";
      engineOsc.frequency.value = 54;

      engineSub = audioCtx.createOscillator();
      engineSub.type = "triangle";
      engineSub.frequency.value = 27;

      engineOsc.connect(filter);
      engineSub.connect(filter);
      filter.connect(engineGain);
      engineGain.connect(audioCtx.destination);

      engineOsc.start();
      engineSub.start();

      // White noise loop for tire brake screech
      const bufSize = audioCtx.sampleRate;
      const noiseBuf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const noiseSrc = audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      const band = audioCtx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 1850;
      band.Q.value = 4.5;

      brakeGain = audioCtx.createGain();
      brakeGain.gain.value = 0;

      noiseSrc.connect(band);
      band.connect(brakeGain);
      brakeGain.connect(audioCtx.destination);
      noiseSrc.start();
    } catch {
      audioCtx = null;
    }
  }

  function updateAudio() {
    if (!audioCtx || !engineGain || !engineOsc || !engineSub || !brakeGain) return;
    const now = audioCtx.currentTime;

    if (soundMuted || gameState !== STATES.PLAYING) {
      engineGain.gain.setTargetAtTime(0, now, 0.08);
      brakeGain.gain.setTargetAtTime(0, now, 0.05);
      return;
    }

    const ratio = player.speed / SPEED_MAX;
    const revBoost = input.gas ? 18 : 0;
    const freq = 52 + ratio * 155 + revBoost;
    const vol = 0.032 + ratio * 0.048 + (input.gas ? 0.025 : 0);

    engineOsc.frequency.setTargetAtTime(freq, now, 0.05);
    engineSub.frequency.setTargetAtTime(freq * 0.5, now, 0.05);
    engineGain.gain.setTargetAtTime(vol, now, 0.06);

    const screech = input.brake && player.speed > 140 ? 0.045 * ratio : 0;
    brakeGain.gain.setTargetAtTime(screech, now, 0.04);
  }

  function playCrashSound() {
    if (!audioCtx || soundMuted) return;
    try {
      const now = audioCtx.currentTime;
      const dur = 0.9;
      const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * dur), audioCtx.sampleRate);
      const out = buf.getChannelData(0);
      for (let i = 0; i < out.length; i++) {
        out[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.24));
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;

      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(950, now);
      lp.frequency.exponentialRampToValueAtTime(95, now + dur);

      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(lp);
      lp.connect(g);
      g.connect(audioCtx.destination);
      src.start();
    } catch {
      // Ignore audio failures
    }
  }

  // -------------------------------------------------------------------------
  // DOM References
  // -------------------------------------------------------------------------
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const hudScore = document.getElementById("hud-score");
  const hudSpeed = document.getElementById("hud-speed");
  const hudGear = document.getElementById("hud-gear");
  const hudBest = document.getElementById("hud-best");
  const rpmFill = document.getElementById("rpm-fill");
  const gasPrompt = document.getElementById("gas-prompt");
  const soundIconSlot = document.getElementById("sound-icon-slot");

  const overlayStart = document.getElementById("overlay-start");
  const overlayPause = document.getElementById("overlay-pause");
  const overlayGameOver = document.getElementById("overlay-gameover");

  const finalScoreEl = document.getElementById("final-score");
  const finalBestEl = document.getElementById("final-best");
  const finalDistanceEl = document.getElementById("final-distance");
  const finalTopSpeedEl = document.getElementById("final-top-speed");
  const crashReasonEl = document.getElementById("crash-reason");

  const btnStart = document.getElementById("btn-start");
  const btnPause = document.getElementById("btn-pause");
  const btnSound = document.getElementById("btn-sound");
  const btnResume = document.getElementById("btn-resume");
  const btnRestartPause = document.getElementById("btn-restart-pause");
  const btnRetry = document.getElementById("btn-retry");

  const btnLeft = document.getElementById("btn-left");
  const btnRight = document.getElementById("btn-right");
  const btnBrake = document.getElementById("btn-brake");
  const btnGas = document.getElementById("btn-gas");

  // -------------------------------------------------------------------------
  // Constants & Game State
  // -------------------------------------------------------------------------
  const BEST_KEY = "neon_rush_4lane_best_v2";
  let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  if (!Number.isFinite(bestScore) || bestScore < 0) bestScore = 0;
  hudBest.textContent = String(bestScore);

  const STATES = {
    MENU: "menu",
    PLAYING: "playing",
    PAUSED: "paused",
    BURNING: "burning",
    GAMEOVER: "gameover"
  };

  let gameState = STATES.MENU;
  let width = 0;
  let height = 0;
  let dpr = 1;

  // Responsive road geometry
  const road = {
    width: 340,
    left: 0,
    right: 340,
    laneWidth: 85
  };

  // Separated input layers (touch/mouse buttons vs keyboard) so holds never conflict
  const btnState = { left: false, right: false, gas: false, brake: false };
  const keyState = { left: false, right: false, gas: false, brake: false };
  const input = { left: false, right: false, gas: false, brake: false };

  function syncInput() {
    input.left = btnState.left || keyState.left;
    input.right = btnState.right || keyState.right;
    input.gas = btnState.gas || keyState.gas;
    input.brake = btnState.brake || keyState.brake;

    btnLeft.classList.toggle("active", input.left);
    btnRight.classList.toggle("active", input.right);
    btnBrake.classList.toggle("active", input.brake);
    btnGas.classList.toggle("active", input.gas);
  }

  // Tuned physics: crisp acceleration feel + generous forward reaction time!
  const MAX_DISPLAY_KMH = 320;
  const SPEED_MAX = 680;         // Full turbo overdrive (~320 km/h on HUD)
  const BRAKE_DECEL = 620;       // Crisp brake stopping force
  const COAST_DECEL = 165;       // Smooth roll-down when Gas is released
  const GAS_TAP_KICK = 58;       // Instant launch kick on quick tap/click of Gas

  const PLAYER_COLORS = {
    top: "#45faff",
    mid: "#0095f6",
    bot: "#0046a8",
    stripe: "#ecfeff",
    glow: "#00f0ff"
  };

  const TRAFFIC_PALETTES = [
    { name: "crimson", top: "#ff5c7a", mid: "#d91a44", bot: "#780b25", stripe: "#ffd1dc", glow: "#ff2d55" },
    { name: "amber", top: "#ffd452", mid: "#e08e00", bot: "#854d0e", stripe: "#fff3c4", glow: "#fbbf24" },
    { name: "violet", top: "#c084fc", mid: "#7e22ce", bot: "#3b0764", stripe: "#f3e8ff", glow: "#a855f7" },
    { name: "emerald", top: "#4ade80", mid: "#15803d", bot: "#052e16", stripe: "#dcfce7", glow: "#22c55e" },
    { name: "pearl", top: "#f1f5f9", mid: "#94a3b8", bot: "#475569", stripe: "#38bdf8", glow: "#e2e8f0" },
    { name: "cobalt", top: "#60a5fa", mid: "#2563eb", bot: "#1e3a8a", stripe: "#dbeafe", glow: "#3b82f6" }
  ];

  const player = {
    x: 0,
    y: 0,
    baseY: 0,
    vx: 0,
    w: 44,
    h: 84,
    angle: 0,
    wheelAngle: 0,
    wheelSpin: 0,
    speed: 0,
    charLevel: 0,
    burning: false
  };

  let traffic = [];
  let crashedCar = null;
  let particles = [];
  let skidMarks = [];
  let floatTexts = [];
  let lamps = [];
  let speedLines = [];
  let roadSpecks = [];
  let shockwaves = [];

  let roadScroll = 0;
  let score = 0;
  let distance = 0;
  let topSpeedKmh = 0;
  let spawnTimer = 0;
  let burnTimer = 0;
  let shakeAmount = 0;
  let impactFlash = 0;
  let gasHoldDuration = 0;
  let hasPressedGas = false;
  let lastTime = 0;

  // -------------------------------------------------------------------------
  // Layout & Resize
  // -------------------------------------------------------------------------
  function laneCenter(index) {
    return road.left + road.laneWidth * (index + 0.5);
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(300, Math.floor(rect.width));
    height = Math.max(280, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prevLeft = road.left;
    const prevWidth = road.width;

    road.width = Math.min(Math.max(width * 0.9, 276), 540);
    road.left = (width - road.width) / 2;
    road.right = road.left + road.width;
    road.laneWidth = road.width / 4;

    // Pulled-back camera scale: smaller sleek cars = MUCH longer sightline & wider dodge room!
    const newW = road.laneWidth * 0.44;
    const newH = newW * 1.84;
    player.w = newW;
    player.h = newH;
    // Anchor player right above the slim floating bottom controls so ~80% of screen is open road ahead
    player.baseY = height - Math.max(player.h * 0.8 + 70, 118);
    if (gameState !== STATES.BURNING && gameState !== STATES.GAMEOVER) {
      player.y = player.baseY;
    }

    if (prevWidth > 0 && player.x > 0) {
      const ratio = (player.x - prevLeft) / prevWidth;
      player.x = road.left + ratio * road.width;
    } else {
      player.x = laneCenter(2);
    }

    traffic.forEach((car) => {
      car.w = newW * (car.isSuv ? 1.05 : 0.98);
      car.h = newH * (car.isSuv ? 1.08 : 0.98);
      car.x = laneCenter(car.lane);
    });

    if (lamps.length === 0) {
      for (let i = 0; i < 6; i++) lamps.push({ y: (height / 5) * i });
    }

    if (speedLines.length === 0) {
      for (let i = 0; i < 28; i++) {
        speedLines.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: 32 + Math.random() * 68,
          side: i % 2 === 0 ? -1 : 1
        });
      }
    }

    if (roadSpecks.length === 0) {
      for (let i = 0; i < 42; i++) {
        roadSpecks.push({
          rx: Math.random(),
          y: Math.random() * height,
          len: 8 + Math.random() * 14,
          alpha: 0.06 + Math.random() * 0.1
        });
      }
    }
  }

  window.addEventListener("resize", resize);

  // -------------------------------------------------------------------------
  // State Transitions
  // -------------------------------------------------------------------------
  function resetGame() {
    traffic = [];
    particles = [];
    skidMarks = [];
    floatTexts = [];
    shockwaves = [];
    crashedCar = null;

    score = 0;
    distance = 0;
    topSpeedKmh = 0;
    spawnTimer = 0.65;
    burnTimer = 0;
    shakeAmount = 0;
    impactFlash = 0;
    roadScroll = 0;
    gasHoldDuration = 0;
    hasPressedGas = false;

    player.x = laneCenter(2);
    player.y = player.baseY;
    player.vx = 0;
    player.angle = 0;
    player.wheelAngle = 0;
    player.wheelSpin = 0;
    player.speed = 0; // Start stopped so Gas launch feels unmistakably real!
    player.charLevel = 0;
    player.burning = false;

    btnState.left = btnState.right = btnState.gas = btnState.brake = false;
    keyState.left = keyState.right = keyState.gas = keyState.brake = false;
    syncInput();

    updateHud();
  }

  function startGame() {
    initAudio();
    resetGame();
    gameState = STATES.PLAYING;
    overlayStart.classList.add("hidden");
    overlayPause.classList.add("hidden");
    overlayGameOver.classList.add("hidden");
    gasPrompt.classList.remove("hidden");
  }

  function togglePause() {
    if (gameState === STATES.PLAYING) {
      gameState = STATES.PAUSED;
      overlayPause.classList.remove("hidden");
    } else if (gameState === STATES.PAUSED) {
      gameState = STATES.PLAYING;
      overlayPause.classList.add("hidden");
      lastTime = performance.now();
    }
  }

  function triggerCrash(otherCar) {
    gameState = STATES.BURNING;
    burnTimer = 0;
    crashedCar = otherCar;
    player.burning = true;
    otherCar.burning = true;
    shakeAmount = 20;
    impactFlash = 1.0;
    gasPrompt.classList.add("hidden");

    playCrashSound();

    // Push slightly apart so both cars remain clearly visible locked together
    const dx = player.x - otherCar.x;
    const dy = player.y - otherCar.y;
    const dist = Math.hypot(dx, dy) || 1;
    const push = 11;
    player.x = Math.min(road.right - player.w * 0.52, Math.max(road.left + player.w * 0.52, player.x + (dx / dist) * push));
    otherCar.x = Math.min(road.right - otherCar.w * 0.52, Math.max(road.left + otherCar.w * 0.52, otherCar.x - (dx / dist) * push));

    const ix = (player.x + otherCar.x) / 2;
    const iy = (player.y + otherCar.y) / 2;
    shockwaves.push({ x: ix, y: iy, r: 8, maxR: 185, alpha: 1 });
    shockwaves.push({ x: ix, y: iy, r: 4, maxR: 115, alpha: 0.9 });

    for (let i = 0; i < 48; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 95 + Math.random() * 310;
      particles.push({
        type: i % 3 === 0 ? "ember" : "spark",
        x: ix + (Math.random() - 0.5) * 20,
        y: iy + (Math.random() - 0.5) * 20,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        size: i % 3 === 0 ? 4 + Math.random() * 5 : 2.2 + Math.random() * 3,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.78,
        color: i % 2 === 0 ? "#ffe066" : "#ff6a00"
      });
    }

    for (let i = 0; i < 18; i++) {
      particles.push({
        type: "smoke",
        x: ix + (Math.random() - 0.5) * 34,
        y: iy + (Math.random() - 0.5) * 28,
        vx: (Math.random() - 0.5) * 35,
        vy: -30 - Math.random() * 68,
        size: 16 + Math.random() * 18,
        life: 0,
        maxLife: 1.2 + Math.random() * 1.1
      });
    }

    crashReasonEl.textContent = otherCar.oncoming
      ? "Head-on crash in oncoming traffic — both cars caught fire!"
      : "High-speed collision on the highway — your car burned!";

    const roundedScore = Math.floor(score);
    if (roundedScore > bestScore) {
      bestScore = roundedScore;
      try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch {}
      hudBest.textContent = String(bestScore);
    }

    finalScoreEl.textContent = String(roundedScore);
    finalBestEl.textContent = String(bestScore);
    finalDistanceEl.textContent = `${Math.floor(distance)} m`;
    finalTopSpeedEl.textContent = `${Math.round(topSpeedKmh)} km/h`;
  }

  // -------------------------------------------------------------------------
  // Fair Two-Way Traffic Spawning
  // -------------------------------------------------------------------------
  function canSpawnInLane(lane, spawnY, minGap) {
    for (const car of traffic) {
      if (car.lane === lane && Math.abs(car.y - spawnY) < minGap) return false;
    }
    return true;
  }

  function spawnTraffic() {
    const difficulty = Math.min(1, distance / 1800);
    const topBandCount = traffic.filter((c) => c.y < player.h * 1.8).length;
    if (topBandCount >= 2) return;

    // While player is parked/slow, keep oncoming left lanes active & avoid spawning unfair cars on top of player
    const candidateLanes = player.speed < 140
      ? [0, 1].sort(() => Math.random() - 0.5)
      : [0, 1, 2, 3].sort(() => Math.random() - 0.5);

    const minGap = player.h * (3.2 - difficulty * 0.5);
    const spawnY = -player.h * 2.2;
    const toSpawn = Math.random() < 0.28 + difficulty * 0.22 ? 2 : 1;
    let spawned = 0;

    for (const lane of candidateLanes) {
      if (spawned >= toSpawn) break;
      if (!canSpawnInLane(lane, spawnY, minGap)) continue;

      const oncoming = lane < 2;
      const isSuv = Math.random() < 0.28;
      const palette = TRAFFIC_PALETTES[Math.floor(Math.random() * TRAFFIC_PALETTES.length)];
      const baseSpeed = oncoming
        ? 125 + Math.random() * 65 + difficulty * 45
        : 95 + Math.random() * 65 + difficulty * 30;

      // Same-way cars only spawn ahead when player moves faster, so we smoothly overtake them
      if (!oncoming && player.speed < baseSpeed + 35) continue;

      traffic.push({
        lane,
        oncoming,
        isSuv,
        palette,
        x: laneCenter(lane),
        y: spawnY - spawned * player.h * 0.7,
        w: player.w * (isSuv ? 1.05 : 0.98),
        h: player.h * (isSuv ? 1.08 : 0.98),
        speed: baseSpeed,
        burning: false,
        charLevel: 0,
        nearMissAwarded: false
      });
      spawned++;
    }
  }

  // -------------------------------------------------------------------------
  // Particles & Burning VFX
  // -------------------------------------------------------------------------
  function emitCarFire(car, dt) {
    car.charLevel = Math.min(1, car.charLevel + dt * 0.9);

    for (let i = 0; i < 3; i++) {
      if (Math.random() > 0.78) continue;
      particles.push({
        type: "flame",
        x: car.x + (Math.random() - 0.5) * car.w * 0.8,
        y: car.y + (Math.random() - 0.5) * car.h * 0.65,
        vx: (Math.random() - 0.5) * 32,
        vy: -58 - Math.random() * 98,
        size: 11 + Math.random() * 15,
        life: 0,
        maxLife: 0.28 + Math.random() * 0.34
      });
    }

    if (Math.random() < 0.48) {
      particles.push({
        type: "smoke",
        x: car.x + (Math.random() - 0.5) * car.w * 0.68,
        y: car.y - car.h * 0.1 + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 26 + 8,
        vy: -42 - Math.random() * 48,
        size: 14 + Math.random() * 16,
        life: 0,
        maxLife: 1.05 + Math.random() * 0.95
      });
    }

    if (Math.random() < 0.36) {
      particles.push({
        type: "ember",
        x: car.x + (Math.random() - 0.5) * car.w * 0.8,
        y: car.y + (Math.random() - 0.5) * car.h * 0.5,
        vx: (Math.random() - 0.5) * 75,
        vy: -115 - Math.random() * 95,
        size: 2.2 + Math.random() * 2.8,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.65,
        color: Math.random() < 0.5 ? "#ffe066" : "#ff6a00"
      });
    }
  }

  function emitExhaustPlume(isHighBoost) {
    const offsets = [-player.w * 0.24, player.w * 0.24];
    offsets.forEach((ox) => {
      // Twin tailpipe flame jet when accelerating
      particles.push({
        type: "exhaust",
        x: player.x + ox + (Math.random() - 0.5) * 3,
        y: player.y + player.h * 0.5,
        vx: (Math.random() - 0.5) * 20,
        vy: 140 + player.speed * 0.35 + Math.random() * 80,
        size: (isHighBoost ? 6.5 : 4.2) + Math.random() * 3.5,
        life: 0,
        maxLife: isHighBoost ? 0.22 : 0.16,
        color: isHighBoost
          ? (Math.random() < 0.45 ? "#ff9f1c" : "#00f0ff")
          : "#38f9ff"
      });
    });
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.type === "spark") {
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.vy += 120 * dt;
      } else if (p.type === "smoke") {
        p.size += dt * 20;
        p.vx += Math.sin(p.life * 4) * 10 * dt;
      } else if (p.type === "flame" || p.type === "exhaust") {
        p.size *= 0.95;
      }
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.r += (s.maxR - s.r) * Math.min(1, dt * 8.5);
      s.alpha -= dt * 1.85;
      if (s.alpha <= 0) shockwaves.splice(i, 1);
    }

    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life += dt;
      ft.y -= 56 * dt;
      if (ft.life >= ft.maxLife) floatTexts.splice(i, 1);
    }
  }

  // -------------------------------------------------------------------------
  // HUD & Main Update
  // -------------------------------------------------------------------------
  function computeGear(kmh) {
    if (kmh < 2) return "N";
    if (kmh < 45) return "1";
    if (kmh < 95) return "2";
    if (kmh < 150) return "3";
    if (kmh < 210) return "4";
    if (kmh < 270) return "5";
    return "6";
  }

  function updateHud() {
    const kmh = Math.round((player.speed / SPEED_MAX) * MAX_DISPLAY_KMH);
    hudScore.textContent = String(Math.floor(score));
    hudSpeed.textContent = String(kmh);
    hudGear.textContent = computeGear(kmh);
    rpmFill.style.width = `${Math.min(100, (player.speed / SPEED_MAX) * 100)}%`;
    if (kmh > topSpeedKmh) topSpeedKmh = kmh;
  }

  function update(dt) {
    if (gameState === STATES.PAUSED) {
      updateAudio();
      return;
    }

    // Subtle alive attract animation on start menu
    if (gameState === STATES.MENU) {
      roadScroll = (roadScroll + 135 * dt) % 10000;
      lamps.forEach((l) => {
        l.y += 135 * dt;
        if (l.y > height + 60) l.y -= height + 120;
      });
      roadSpecks.forEach((rs) => {
        rs.y += 135 * dt;
        if (rs.y > height + 20) rs.y -= height + 40;
      });
      updateAudio();
      return;
    }

    // Dramatic crash & fire sequence
    if (gameState === STATES.BURNING || gameState === STATES.GAMEOVER) {
      burnTimer += dt;
      player.speed = Math.max(0, player.speed - 480 * dt);
      roadScroll = (roadScroll + player.speed * dt) % 10000;
      shakeAmount = Math.max(0, shakeAmount - dt * 28);
      impactFlash = Math.max(0, impactFlash - dt * 2.8);

      emitCarFire(player, dt);
      if (crashedCar) emitCarFire(crashedCar, dt);

      traffic.forEach((car) => {
        if (car === crashedCar) return;
        const dy = car.oncoming ? car.speed * 0.72 : -car.speed * 0.48;
        car.y += dy * dt;
      });

      updateParticles(dt);
      updateHud();
      updateAudio();

      if (gameState === STATES.BURNING && burnTimer >= 1.6) {
        gameState = STATES.GAMEOVER;
        overlayGameOver.classList.remove("hidden");
      }
      return;
    }

    // ---- PLAYING ----
    // 1. Gas Accelerator & Brake Physics
    if (input.gas && !input.brake) {
      if (!hasPressedGas) {
        hasPressedGas = true;
        gasPrompt.classList.add("hidden");
      }
      gasHoldDuration += dt;
      // Snappy launch torque that ramps faster the longer you hold Gas!
      const speedRatio = player.speed / SPEED_MAX;
      const accelPower = 310 + (1 - speedRatio) * 140 + Math.min(165, gasHoldDuration * 70);
      player.speed = Math.min(SPEED_MAX, player.speed + accelPower * dt);

      // Visible roaring exhaust flames while Gas is held
      emitExhaustPlume(speedRatio > 0.58);
      if (speedRatio > 0.75) {
        shakeAmount = Math.max(shakeAmount, 1.45 * (speedRatio - 0.65));
      }
    } else if (input.brake) {
      gasHoldDuration = 0;
      player.speed = Math.max(0, player.speed - BRAKE_DECEL * dt);
      if (player.speed > 130) {
        skidMarks.push({ x: player.x - player.w * 0.34, y: player.y + player.h * 0.32, alpha: 0.44 });
        skidMarks.push({ x: player.x + player.w * 0.34, y: player.y + player.h * 0.32, alpha: 0.44 });
        if (Math.random() < 0.55) {
          particles.push({
            type: "smoke",
            x: player.x + (Math.random() < 0.5 ? -player.w * 0.34 : player.w * 0.34),
            y: player.y + player.h * 0.44,
            vx: (Math.random() - 0.5) * 20,
            vy: 60 + Math.random() * 50,
            size: 6 + Math.random() * 6,
            life: 0,
            maxLife: 0.45
          });
        }
      }
    } else {
      gasHoldDuration = 0;
      // Smoothly coast back down toward 0 when Gas is released
      player.speed = Math.max(0, player.speed - COAST_DECEL * dt);
    }

    // Compact forward surge keeps long sightline ahead even at top speed
    const surgeOffset = input.gas && !input.brake
      ? -10 - (player.speed / SPEED_MAX) * 18
      : input.brake && player.speed > 20
        ? 10
        : 0;
    player.y += (player.baseY + surgeOffset - player.y) * Math.min(1, dt * 8);

    // Wheel spin visually mirrors real road velocity
    player.wheelSpin = (player.wheelSpin + player.speed * dt * 0.14) % 10;

    // 2. Steering Handle (Left / Right)
    const steerDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const speedFactor = 0.48 + (player.speed / SPEED_MAX) * 0.72;
    const maxSteerSpeed = road.laneWidth * 3.75 * speedFactor;
    const targetVx = steerDir * maxSteerSpeed;
    player.vx += (targetVx - player.vx) * Math.min(1, dt * 15);
    player.x += player.vx * dt;

    const targetAngle = (player.vx / (road.laneWidth * 3.75)) * 0.18;
    player.angle += (targetAngle - player.angle) * Math.min(1, dt * 16);
    player.wheelAngle += (steerDir * 0.42 - player.wheelAngle) * Math.min(1, dt * 18);

    // Skid trails when carving hard at speed
    if (steerDir !== 0 && player.speed > 440 && Math.random() < 0.55) {
      skidMarks.push({ x: player.x - player.w * 0.3, y: player.y + player.h * 0.35, alpha: 0.25 });
      skidMarks.push({ x: player.x + player.w * 0.3, y: player.y + player.h * 0.35, alpha: 0.25 });
    }

    // Guardrail collision sparks
    const minX = road.left + player.w * 0.52 + 4;
    const maxX = road.right - player.w * 0.52 - 4;
    if (player.x < minX) {
      player.x = minX;
      player.vx = 0;
      if (player.speed > 40) {
        particles.push({
          type: "spark",
          x: road.left + 3,
          y: player.y + (Math.random() - 0.5) * player.h * 0.4,
          vx: 45 + Math.random() * 65,
          vy: 85 + Math.random() * 90,
          size: 2.6,
          life: 0,
          maxLife: 0.24,
          color: "#00f0ff"
        });
      }
    } else if (player.x > maxX) {
      player.x = maxX;
      player.vx = 0;
      if (player.speed > 40) {
        particles.push({
          type: "spark",
          x: road.right - 3,
          y: player.y + (Math.random() - 0.5) * player.h * 0.4,
          vx: -45 - Math.random() * 65,
          vy: 85 + Math.random() * 90,
          size: 2.6,
          life: 0,
          maxLife: 0.24,
          color: "#ff2d78"
        });
      }
    }

    // Decay subtle high-speed vibration
    if (!input.gas) shakeAmount = Math.max(0, shakeAmount - dt * 12);
    else shakeAmount = Math.max(0, shakeAmount - dt * 6);

    // 3. Scroll Road, Specks, Lamps, Skids & Speed Lines
    roadScroll = (roadScroll + player.speed * dt) % 10000;
    const metersDelta = (player.speed * dt) / 14;
    if (metersDelta > 0) {
      distance += metersDelta;
      const riskMult = player.x < road.left + road.width / 2 ? 1.65 : 1.0;
      score += metersDelta * 1.5 * riskMult;
    }

    lamps.forEach((l) => {
      l.y += player.speed * dt;
      if (l.y > height + 80) l.y -= height + 160;
    });

    roadSpecks.forEach((rs) => {
      rs.y += player.speed * dt;
      if (rs.y > height + 24) {
        rs.y = -24;
        rs.rx = Math.random();
      }
    });

    for (let i = skidMarks.length - 1; i >= 0; i--) {
      skidMarks[i].y += player.speed * dt;
      skidMarks[i].alpha -= dt * 0.44;
      if (skidMarks[i].alpha <= 0 || skidMarks[i].y > height + 40) {
        skidMarks.splice(i, 1);
      }
    }

    speedLines.forEach((sl) => {
      sl.y += (player.speed * 1.95 + 40) * dt;
      if (sl.y > height + sl.len) {
        sl.y = -sl.len - Math.random() * 120;
        sl.x = sl.side < 0
          ? Math.random() * Math.max(24, road.left + 20)
          : Math.min(width - 4, road.right - 20 + Math.random() * Math.max(24, width - road.right + 20));
      }
    });

    // 4. Spawn & Update Traffic
    const difficulty = Math.min(1, distance / 1800);
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnTraffic();
      const speedPace = (player.speed / SPEED_MAX) * 0.42;
      spawnTimer = Math.max(0.46, 1.32 - difficulty * 0.45 - speedPace);
    }

    // Prevent same-lane traffic cars from overlapping each other
    for (let i = 0; i < traffic.length; i++) {
      const a = traffic[i];
      for (let j = i + 1; j < traffic.length; j++) {
        const b = traffic[j];
        if (a.lane !== b.lane) continue;
        const gap = Math.abs(a.y - b.y);
        const minSpacing = (a.h + b.h) * 0.72;
        if (gap < minSpacing) {
          if (a.oncoming) {
            if (a.y < b.y) a.speed = Math.min(a.speed, b.speed);
            else b.speed = Math.min(b.speed, a.speed);
          } else {
            if (a.y > b.y) a.speed = Math.min(a.speed, b.speed);
            else b.speed = Math.min(b.speed, a.speed);
          }
        }
      }
    }

    for (let i = traffic.length - 1; i >= 0; i--) {
      const car = traffic[i];
      const relSpeed = car.oncoming
        ? player.speed + car.speed
        : player.speed - car.speed;

      car.y += relSpeed * dt;

      if (car.y > height + car.h * 2.2 || car.y < -car.h * 3.5) {
        traffic.splice(i, 1);
        continue;
      }

      // Collision hitbox
      const hitW = (player.w + car.w) * 0.41;
      const hitH = (player.h + car.h) * 0.43;
      const dx = Math.abs(player.x - car.x);
      const dy = Math.abs(player.y - car.y);

      if (dx < hitW && dy < hitH) {
        triggerCrash(car);
        return;
      }

      // Near-miss bonus while moving
      if (player.speed > 90 && !car.nearMissAwarded && dy < hitH * 1.15 && dx < hitW * 1.6) {
        car.nearMissAwarded = true;
        const bonus = car.oncoming ? 75 : 40;
        score += bonus;
        floatTexts.push({
          text: `+${bonus} ${car.oncoming ? "CLOSE!" : "PASS"}`,
          x: player.x,
          y: player.y - player.h * 0.65,
          life: 0,
          maxLife: 0.78,
          color: car.oncoming ? "#00f0ff" : "#fbbf24"
        });
      }
    }

    updateParticles(dt);
    updateHud();
    updateAudio();
  }

  // -------------------------------------------------------------------------
  // Rendering Helpers (2D Neon Night Highway)
  // -------------------------------------------------------------------------
  function roundRectPath(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawRoad() {
    // Deep midnight shoulder background
    const bgGrad = ctx.createLinearGradient(0, 0, width, 0);
    bgGrad.addColorStop(0, "#040610");
    bgGrad.addColorStop(0.5, "#090f22");
    bgGrad.addColorStop(1, "#040610");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Passing neon city shoulder blocks so speed is unmistakably felt
    const blockSpacing = 96;
    const blockOff = roadScroll % blockSpacing;
    for (let y = -blockSpacing + blockOff; y < height + blockSpacing; y += blockSpacing) {
      if (road.left > 16) {
        ctx.fillStyle = "rgba(0, 240, 255, 0.08)";
        ctx.fillRect(6, y, Math.max(4, road.left - 18), 34);
      }
      if (width - road.right > 16) {
        ctx.fillStyle = "rgba(255, 45, 120, 0.08)";
        ctx.fillRect(road.right + 12, y, Math.max(4, width - road.right - 18), 34);
      }
    }

    // Main asphalt road surface
    const asphaltGrad = ctx.createLinearGradient(road.left, 0, road.right, 0);
    asphaltGrad.addColorStop(0, "#0e1528");
    asphaltGrad.addColorStop(0.5, "#162038");
    asphaltGrad.addColorStop(1, "#0e1528");
    ctx.fillStyle = asphaltGrad;
    ctx.fillRect(road.left, 0, road.width, height);

    // Motion asphalt texture streaks that stretch longer as speed increases
    const stretch = 1 + (player.speed / SPEED_MAX) * 3.1;
    roadSpecks.forEach((rs) => {
      const sx = road.left + rs.rx * road.width;
      ctx.fillStyle = `rgba(148, 163, 184, ${rs.alpha})`;
      ctx.fillRect(sx, rs.y, 2, rs.len * stretch);
    });

    // Subtle wheel wear tracks in each lane
    for (let i = 0; i < 4; i++) {
      const cx = laneCenter(i);
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(cx - road.laneWidth * 0.24, 0, road.laneWidth * 0.11, height);
      ctx.fillRect(cx + road.laneWidth * 0.13, 0, road.laneWidth * 0.11, height);
    }

    // Ambient light pools from roadside lamps
    lamps.forEach((lamp) => {
      const leftPool = ctx.createRadialGradient(road.left + 8, lamp.y, 4, road.left + 44, lamp.y, 130);
      leftPool.addColorStop(0, "rgba(0, 240, 255, 0.15)");
      leftPool.addColorStop(1, "rgba(0, 240, 255, 0)");
      ctx.fillStyle = leftPool;
      ctx.fillRect(road.left, lamp.y - 130, 174, 260);

      const rightPool = ctx.createRadialGradient(road.right - 8, lamp.y, 4, road.right - 44, lamp.y, 130);
      rightPool.addColorStop(0, "rgba(255, 45, 120, 0.14)");
      rightPool.addColorStop(1, "rgba(255, 45, 120, 0)");
      ctx.fillStyle = rightPool;
      ctx.fillRect(road.right - 174, lamp.y - 130, 174, 260);
    });

    // Skid marks on asphalt
    skidMarks.forEach((s) => {
      ctx.fillStyle = `rgba(5, 7, 14, ${s.alpha})`;
      ctx.fillRect(s.x - 2.5, s.y - 8, 5, 18);
    });

    // Crisp scrolling lane dividers (Lane 0↔1 and Lane 2↔3)
    const dashLen = 44;
    const dashGap = 42;
    const period = dashLen + dashGap;
    const dashOffset = roadScroll % period;
    ctx.fillStyle = "rgba(226, 232, 240, 0.56)";
    [road.left + road.laneWidth, road.left + road.laneWidth * 3].forEach((x) => {
      for (let y = -period + dashOffset; y < height + period; y += period) {
        ctx.fillRect(x - 2.2, y, 4.4, dashLen);
      }
    });

    // Double neon amber median separating oncoming (left 2) & same-way (right 2)
    const center = road.left + road.width / 2;
    ctx.save();
    ctx.shadowColor = "rgba(251, 191, 36, 0.72)";
    ctx.shadowBlur = 10;
    ctx.fillStyle = "rgba(251, 191, 36, 0.94)";
    ctx.fillRect(center - 5.5, 0, 3.5, height);
    ctx.fillRect(center + 2, 0, 3.5, height);
    ctx.restore();

    // Glowing side guardrails
    ctx.save();
    ctx.shadowColor = "#00f0ff";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#00f0ff";
    ctx.fillRect(road.left - 4, 0, 4, height);
    ctx.shadowColor = "#ff2d78";
    ctx.fillStyle = "#ff2d78";
    ctx.fillRect(road.right, 0, 4, height);
    ctx.restore();

    // Scrolling guardrail reflector posts
    const postSpacing = 82;
    const postOff = roadScroll % postSpacing;
    for (let y = -postSpacing + postOff; y < height + postSpacing; y += postSpacing) {
      ctx.fillStyle = "#cffafe";
      ctx.fillRect(road.left - 11, y, 6, 16);
      ctx.fillStyle = "#fecdd3";
      ctx.fillRect(road.right + 5, y, 6, 16);
    }

    // Passing streetlamp bulbs
    lamps.forEach((lamp) => {
      ctx.fillStyle = "#00f0ff";
      ctx.beginPath();
      ctx.arc(road.left - 9, lamp.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ff2d78";
      ctx.beginPath();
      ctx.arc(road.right + 9, lamp.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawWheel(x, y, tw, th, steerAngle, spinOffset) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(steerAngle);
    ctx.fillStyle = "#07090e";
    roundRectPath(-tw / 2, -th / 2, tw, th, 2);
    ctx.fill();
    // Moving tire tread stripes so wheels visibly roll as speed rises
    ctx.fillStyle = "#334155";
    for (let ty = -th / 2 + (spinOffset % 5); ty < th / 2 - 1; ty += 5) {
      ctx.fillRect(-tw / 2 + 1, ty, tw - 2, 1.6);
    }
    ctx.restore();
  }

  function drawCar(car, opts) {
    const { isPlayer = false, angle = 0, braking = false, boosting = false, wheelAngle = 0, wheelSpin = 0 } = opts || {};
    const { x, y, w, h, palette, oncoming = false, charLevel = 0 } = car;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + (oncoming ? Math.PI : 0));

    if (car.burning) {
      const flick = 0.78 + Math.sin(performance.now() * 0.02 + x) * 0.22;
      const fireGlow = ctx.createRadialGradient(0, 0, 8, 0, 0, h * 1.2);
      fireGlow.addColorStop(0, `rgba(255, 110, 0, ${0.46 * flick})`);
      fireGlow.addColorStop(0.55, `rgba(255, 45, 0, ${0.2 * flick})`);
      fireGlow.addColorStop(1, "rgba(255, 45, 0, 0)");
      ctx.fillStyle = fireGlow;
      ctx.beginPath();
      ctx.arc(0, 0, h * 1.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Dynamic headlight beam cones (longer when accelerating!)
      const beamLen = oncoming
        ? h * 1.9
        : isPlayer
          ? h * (1.85 + (boosting ? 0.85 : 0) + (player.speed / SPEED_MAX) * 0.55)
          : h * 1.25;
      const beamColor = oncoming ? "rgba(255, 248, 220, 0.28)" : "rgba(125, 249, 255, 0.26)";
      [-w * 0.28, w * 0.28].forEach((hx) => {
        const g = ctx.createLinearGradient(hx, -h * 0.45, hx, -h * 0.45 - beamLen);
        g.addColorStop(0, beamColor);
        g.addColorStop(1, "rgba(125, 249, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(hx - 4, -h * 0.44);
        ctx.lineTo(hx + 4, -h * 0.44);
        ctx.lineTo(hx + w * 0.46, -h * 0.45 - beamLen);
        ctx.lineTo(hx - w * 0.46, -h * 0.45 - beamLen);
        ctx.closePath();
        ctx.fill();
      });

      if (isPlayer) {
        ctx.save();
        ctx.shadowColor = boosting ? "#4ade80" : "#00f0ff";
        ctx.shadowBlur = boosting ? 28 : 16;
        roundRectPath(-w / 2, -h / 2, w, h, w * 0.28);
        ctx.fillStyle = boosting ? "rgba(56, 249, 255, 0.28)" : "rgba(0, 240, 255, 0.18)";
        ctx.fill();
        ctx.restore();
      }
    }

    // Drop shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
    roundRectPath(-w / 2 + 3, -h / 2 + 6, w, h, w * 0.28);
    ctx.fill();

    // Animated wheels (front pair pivots visually with Handle steering!)
    const tw = w * 0.16;
    const th = h * 0.2;
    drawWheel(-w / 2 - 1, -h * 0.26, tw, th, isPlayer ? wheelAngle : 0, wheelSpin);
    drawWheel(w / 2 + 1, -h * 0.26, tw, th, isPlayer ? wheelAngle : 0, wheelSpin);
    drawWheel(-w / 2 - 1, h * 0.24, tw, th, 0, wheelSpin);
    drawWheel(w / 2 + 1, h * 0.24, tw, th, 0, wheelSpin);

    // Side mirrors
    ctx.fillStyle = charLevel > 0.3 ? "#1f1818" : palette.mid;
    ctx.fillRect(-w / 2 - 4, -h * 0.16, 5, 7);
    ctx.fillRect(w / 2 - 1, -h * 0.16, 5, 7);

    // Main metallic chassis
    const bodyGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
    if (charLevel > 0.15) {
      bodyGrad.addColorStop(0, "#241b1a");
      bodyGrad.addColorStop(0.55, "#151112");
      bodyGrad.addColorStop(1, "#0d090a");
    } else {
      bodyGrad.addColorStop(0, palette.top);
      bodyGrad.addColorStop(0.52, palette.mid);
      bodyGrad.addColorStop(1, palette.bot);
    }
    roundRectPath(-w / 2, -h / 2, w, h, w * 0.28);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.strokeStyle = charLevel > 0.3 ? "rgba(255, 110, 0, 0.52)" : "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Racing stripe or scorched ember cracks
    if (charLevel < 0.7) {
      ctx.globalAlpha = 1 - charLevel;
      ctx.fillStyle = palette.stripe;
      ctx.fillRect(-w * 0.08, -h * 0.48, w * 0.16, h * 0.96);
      ctx.globalAlpha = 1;
    } else {
      ctx.strokeStyle = "#ff6a00";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h * 0.28);
      ctx.lineTo(0, -h * 0.12);
      ctx.lineTo(w * 0.22, -h * 0.22);
      ctx.moveTo(-w * 0.14, h * 0.06);
      ctx.lineTo(w * 0.16, h * 0.22);
      ctx.stroke();
    }

    // Cabin, windshield, rear glass
    roundRectPath(-w * 0.37, -h * 0.16, w * 0.74, h * 0.48, w * 0.14);
    ctx.fillStyle = charLevel > 0.3 ? "#110d0d" : "rgba(15, 23, 42, 0.92)";
    ctx.fill();

    roundRectPath(-w * 0.34, -h * 0.24, w * 0.68, h * 0.2, w * 0.09);
    const wsGrad = ctx.createLinearGradient(-w * 0.3, -h * 0.25, w * 0.3, -h * 0.05);
    if (charLevel > 0.4) {
      wsGrad.addColorStop(0, "#2c1b18");
      wsGrad.addColorStop(1, "#0f0a0a");
    } else {
      wsGrad.addColorStop(0, "#38bdf8");
      wsGrad.addColorStop(0.42, "#0f172a");
      wsGrad.addColorStop(1, "#1e293b");
    }
    ctx.fillStyle = wsGrad;
    ctx.fill();

    roundRectPath(-w * 0.3, h * 0.18, w * 0.6, h * 0.14, w * 0.07);
    ctx.fillStyle = charLevel > 0.4 ? "#1c1414" : "#0b1428";
    ctx.fill();

    if (charLevel < 0.3) {
      roundRectPath(-w * 0.26, -h * 0.02, w * 0.52, h * 0.18, w * 0.08);
      ctx.fillStyle = palette.mid;
      ctx.fill();
    }

    // Lights
    if (!car.burning) {
      ctx.fillStyle = oncoming ? "#fffbeb" : "#e0ffff";
      roundRectPath(-w * 0.4, -h / 2 + 2, w * 0.24, 5.5, 2.5);
      ctx.fill();
      roundRectPath(w * 0.16, -h / 2 + 2, w * 0.24, 5.5, 2.5);
      ctx.fill();

      ctx.save();
      ctx.shadowColor = "#ff2d55";
      ctx.shadowBlur = braking ? 24 : 8;
      ctx.fillStyle = braking ? "#ff3b5c" : "rgba(255, 45, 85, 0.78)";
      roundRectPath(-w * 0.4, h / 2 - 7, w * 0.24, 5.5, 2.5);
      ctx.fill();
      roundRectPath(w * 0.16, h / 2 - 7, w * 0.24, 5.5, 2.5);
      ctx.fill();
      if (braking) {
        const brkGlow = ctx.createRadialGradient(0, h / 2 + 4, 2, 0, h / 2 + 12, w * 0.95);
        brkGlow.addColorStop(0, "rgba(255, 30, 60, 0.65)");
        brkGlow.addColorStop(1, "rgba(255, 30, 60, 0)");
        ctx.fillStyle = brkGlow;
        ctx.fillRect(-w, h / 2 - 4, w * 2, w);
      }
      ctx.restore();

      // Immediate tailpipe afterburner cone drawn right under car when holding Gas
      if (isPlayer && boosting) {
        const flick = 0.78 + Math.random() * 0.45;
        const flameLen = (14 + (player.speed / SPEED_MAX) * 26) * flick;
        [-w * 0.24, w * 0.24].forEach((ex) => {
          const eg = ctx.createLinearGradient(ex, h / 2 - 2, ex, h / 2 + flameLen);
          eg.addColorStop(0, "#ffffff");
          eg.addColorStop(0.35, player.speed > SPEED_MAX * 0.62 ? "#ff9f1c" : "#00f0ff");
          eg.addColorStop(1, "rgba(0, 240, 255, 0)");
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.moveTo(ex - 4, h / 2 - 2);
          ctx.lineTo(ex + 4, h / 2 - 2);
          ctx.lineTo(ex, h / 2 + flameLen);
          ctx.closePath();
          ctx.fill();
        });
      }
    }

    ctx.restore();
  }

  function drawParticles() {
    shockwaves.forEach((s) => {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 160, 40, ${s.alpha})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    particles.forEach((p) => {
      if (p.type !== "smoke") return;
      const t = p.life / p.maxLife;
      ctx.fillStyle = `rgba(24, 24, 28, ${(1 - t) * 0.58})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    particles.forEach((p) => {
      if (p.type !== "exhaust") return;
      const t = p.life / p.maxLife;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.5, p.size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    particles.forEach((p) => {
      if (p.type !== "spark" && p.type !== "ember") return;
      const t = p.life / p.maxLife;
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (1 - t * 0.4), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    particles.forEach((p) => {
      if (p.type !== "flame") return;
      const t = p.life / p.maxLife;
      const alpha = 1 - t;
      const color = t < 0.25
        ? `rgba(255, 246, 170, ${alpha})`
        : t < 0.55
          ? `rgba(255, 165, 20, ${alpha * 0.96})`
          : `rgba(239, 48, 24, ${alpha * 0.88})`;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(2, p.size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawSpeedLines() {
    if (player.speed < 190 || gameState !== STATES.PLAYING) return;
    const intensity = Math.min(1, (player.speed - 190) / (SPEED_MAX - 190));
    ctx.strokeStyle = input.gas
      ? `rgba(74, 222, 128, ${0.28 * intensity})`
      : `rgba(0, 240, 255, ${0.2 * intensity})`;
    ctx.lineWidth = 1.4 + intensity * 1.1;
    speedLines.forEach((sl) => {
      ctx.beginPath();
      ctx.moveTo(sl.x, sl.y);
      ctx.lineTo(sl.x, sl.y + sl.len * (0.5 + intensity * 1.35));
      ctx.stroke();
    });
  }

  function drawFloatTexts() {
    floatTexts.forEach((ft) => {
      const t = ft.life / ft.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.font = "800 13px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = ft.color;
      ctx.shadowColor = ft.color;
      ctx.shadowBlur = 10;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });
  }

  function drawIncomingWarnings() {
    if (gameState !== STATES.PLAYING) return;
    const pulse = 0.62 + Math.sin(performance.now() * 0.014) * 0.38;

    traffic.forEach((car) => {
      // Show glowing early-warning chevron at top edge while car is still approaching off-screen
      if (car.y > 16 || car.y < -player.h * 3.4) return;
      const cx = laneCenter(car.lane);
      const wy = 78; // Right below floating HUD & lane legend
      const prox = Math.max(0.2, Math.min(1, 1 - Math.abs(car.y) / (player.h * 3.4)));

      ctx.save();
      ctx.globalAlpha = prox * pulse;
      const color = car.oncoming ? "#38f9ff" : "#fbbf24";
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;

      // Soft warning glow strip down the lane edge
      const glowGrad = ctx.createLinearGradient(cx, 0, cx, 110);
      glowGrad.addColorStop(0, car.oncoming ? "rgba(255, 248, 220, 0.38)" : "rgba(251, 191, 36, 0.28)");
      glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(cx - road.laneWidth * 0.38, 0, road.laneWidth * 0.76, 110);

      // Crisp downward triangle indicator
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx, wy + 12);
      ctx.lineTo(cx - 9, wy - 2);
      ctx.lineTo(cx + 9, wy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  function render() {
    ctx.save();
    if (shakeAmount > 0.15) {
      const sx = (Math.random() - 0.5) * shakeAmount * 2;
      const sy = (Math.random() - 0.5) * shakeAmount * 2;
      ctx.translate(sx, sy);
    }

    drawRoad();
    drawIncomingWarnings();
    drawSpeedLines();

    traffic.forEach((car) => drawCar(car, { isPlayer: false }));

    drawCar(
      {
        x: player.x,
        y: player.y,
        w: player.w,
        h: player.h,
        palette: PLAYER_COLORS,
        oncoming: false,
        burning: player.burning,
        charLevel: player.charLevel
      },
      {
        isPlayer: true,
        angle: player.angle,
        wheelAngle: player.wheelAngle,
        wheelSpin: player.wheelSpin,
        braking: gameState === STATES.PLAYING && input.brake,
        boosting: gameState === STATES.PLAYING && input.gas && !input.brake
      }
    );

    drawParticles();
    drawFloatTexts();

    if (impactFlash > 0.01) {
      ctx.fillStyle = `rgba(255, 195, 110, ${impactFlash * 0.6})`;
      ctx.fillRect(-30, -30, width + 60, height + 60);
    }

    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // Main Animation Loop
  // -------------------------------------------------------------------------
  function loop(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // -------------------------------------------------------------------------
  // Bulletproof Controls Wiring (Multi-Touch + Mouse + Keyboard)
  // -------------------------------------------------------------------------
  function onPressStart(key) {
    initAudio();
    if (key === "gas" && gameState === STATES.PLAYING && !input.brake && player.speed < 180) {
      // Immediate crisp launch burst even on a quick tap/click!
      player.speed = Math.min(SPEED_MAX, player.speed + GAS_TAP_KICK);
      emitExhaustPlume(false);
    }
    btnState[key] = true;
    syncInput();
  }

  function onPressEnd(key) {
    btnState[key] = false;
    syncInput();
  }

  function bindHoldButton(btn, key) {
    const activeTouches = new Set();
    let mouseHeld = false;

    const refresh = () => {
      const held = activeTouches.size > 0 || mouseHeld;
      if (held && !btnState[key]) onPressStart(key);
      else if (!held && btnState[key]) onPressEnd(key);
    };

    // Touch events (best multi-touch support on Android WebViews & Chrome)
    btn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) activeTouches.add(t.identifier);
      refresh();
    }, { passive: false });

    const touchDone = (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) activeTouches.delete(t.identifier);
      refresh();
    };
    btn.addEventListener("touchend", touchDone, { passive: false });
    btn.addEventListener("touchcancel", touchDone, { passive: false });

    // Mouse events (for desktop click-and-hold)
    btn.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      mouseHeld = true;
      refresh();
    });
    window.addEventListener("mouseup", () => {
      if (mouseHeld) {
        mouseHeld = false;
        refresh();
      }
    });

    btn.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  bindHoldButton(btnLeft, "left");
  bindHoldButton(btnRight, "right");
  bindHoldButton(btnBrake, "brake");
  bindHoldButton(btnGas, "gas");

  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(code)) {
      e.preventDefault();
    }
    if (code === "ArrowLeft" || code === "KeyA") keyState.left = true;
    if (code === "ArrowRight" || code === "KeyD") keyState.right = true;
    if (code === "ArrowUp" || code === "KeyW") {
      if (!keyState.gas && gameState === STATES.PLAYING && player.speed < 180) {
        player.speed = Math.min(SPEED_MAX, player.speed + GAS_TAP_KICK);
      }
      keyState.gas = true;
      initAudio();
    }
    if (code === "ArrowDown" || code === "KeyS" || code === "Space") keyState.brake = true;
    if (code === "KeyP" || code === "Escape") togglePause();
    if (code === "Enter" && (gameState === STATES.MENU || gameState === STATES.GAMEOVER)) {
      startGame();
    }
    syncInput();
  });

  window.addEventListener("keyup", (e) => {
    const code = e.code;
    if (code === "ArrowLeft" || code === "KeyA") keyState.left = false;
    if (code === "ArrowRight" || code === "KeyD") keyState.right = false;
    if (code === "ArrowUp" || code === "KeyW") keyState.gas = false;
    if (code === "ArrowDown" || code === "KeyS" || code === "Space") keyState.brake = false;
    syncInput();
  });

  window.addEventListener("blur", () => {
    btnState.left = btnState.right = btnState.gas = btnState.brake = false;
    keyState.left = keyState.right = keyState.gas = keyState.brake = false;
    syncInput();
  });

  btnSound.addEventListener("click", () => {
    initAudio();
    soundMuted = !soundMuted;
    btnSound.setAttribute("aria-pressed", String(soundMuted));
    applySoundIcon();
    updateAudio();
  });

  btnStart.addEventListener("click", startGame);
  btnRetry.addEventListener("click", startGame);
  btnPause.addEventListener("click", togglePause);
  btnResume.addEventListener("click", togglePause);
  btnRestartPause.addEventListener("click", startGame);

  // Boot
  resize();
  ensureIconsLoaded();
  requestAnimationFrame(loop);
})();
