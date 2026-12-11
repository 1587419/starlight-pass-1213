/* =====================================================================
   《冬月初四与十二月十三的归家观星票 · No.13》 v4 Tactile Keepsake Edition
   New in v4:
   - Clarified No.13 easter egg (alphabetical pinyin #13 × Dec 13)
   - Act 1: 3D hover tilt & live foil glare tracking
   - Act 2: Warm valley lights brighten on 4/4 completion
   - Act 3: Direct candle long-press in addition to button & mic
   - Act 4: Double-sided 3D flip card + interactive wooden postmark stamp
            + HTML5 Canvas brushed gold-foil scratch-off 19th fortune (5 cards)
   - Act 5: Exported 1080x1920 postcard reflects your stamped postmark & fortune!
   ===================================================================== */

/* ---------------------------------------------------------------------
   一、单处可配置数据层（后续只需改这里，10 秒微调全部文案与署名）
   --------------------------------------------------------------------- */
const CONFIG = {
  recipientName: "彭灵悦",
  passNo: "NO.13",
  ageNumber: "19",
  lunarDateText: "2026.12.12 · 农历冬月初四",
  solarDateText: "2026.12.13 · 公历十九岁",
  fromCity: { name: "武汉", coord: "30°31'N 114°21'E" },
  toCity:   { name: "萍乡", coord: "27°27'N 114°10'E" },
  starNotes: [
    {
      id: "metonic",
      num: "1",
      leftPct: 26.7, topPct: 26.7,
      shortLabel: "① 十九岁双夜",
      tag: "19TH · METONIC CYCLE",
      title: "十九岁的双夜巧合",
      body: "十九年刚好是一轮月相重逢。今年你的农历冬月初四（12 月 12 日）和公历 12 月 13 日紧挨在周末，刚好凑成一整个热热闹闹回家过生日的小假期。"
    },
    {
      id: "homecoming",
      num: "2",
      leftPct: 73.3, topPct: 26.7,
      shortLabel: "② 武汉→萍乡",
      tag: "30°31'N → 27°27'N",
      title: "回家过生日的这趟车",
      body: "从武汉坐高铁回萍乡，不过两小时的车程。趁着周末回家过十九岁，吃顿家里热乎的饭、见见想见的人，冬天的风都会暖和不少。"
    },
    {
      id: "geminids",
      num: "3",
      leftPct: 73.3, topPct: 73.3,
      shortLabel: "③ 双子座流星",
      tag: "GEMINIDS · 2026.12.12–13",
      title: "刚好赶上双子座流星雨",
      body: "冬月初四的月牙很淡，早早落下山去。这两晚在家里抬头看，十二月的夜空刚好有双子座流星雨经过。"
    },
    {
      id: "pinyin13",
      num: "4",
      leftPct: 26.7, topPct: 73.3,
      shortLabel: "④ 拼音第13位",
      tag: "P · 13TH & DEC 13",
      title: "名字和生日的小巧合",
      body: "班里按姓名拼音排序你刚好排在第 13 位，公历生日又刚好是 12 月 13 日。两个 13 凑在一起挺难得的，祝新的一岁多攒点小开心，少点小烦恼，按自己舒服的节奏慢慢来。"
    }
  ],
  letter: {
    salutation: "彭灵悦：",
    paragraphs: [
      "生日快乐！欢迎来到十九岁。",
      "刚好看到今年你的农历冬月初四（12 月 12 日）和公历 12 月 13 日挨在一起，周末又能从武汉回萍乡和家人一起过生日，这两晚夜空里还正好赶上双子座流星雨，觉得这个巧合挺难得的，就顺手做了这个小网页当一份小小的生日祝福。",
      "趁着回家这几天，好好吃顿家里热乎的饭、歇一歇、把电充饱。",
      "祝你十九岁这一年顺顺利利、健健康康，在大学里按自己舒服的节奏慢慢来，每天都能开开心心、顺心自在！"
    ],
    signature: "白翔",
    dateLine: "2026.12.12 冬月初四 — 12.13"
  },
  fortunes: [
    {
      badge: "上上签 · 暖冬满电",
      headline: "热乎饭管够，好运常相伴",
      desc: "回家这顿热乎饭管够，新的一岁逢考顺手、作息舒服、想做的事都有回音，每天都能攒到刚刚好的小开心。"
    },
    {
      badge: "吉签 · 逢考顺手",
      headline: "复习到的，刚好全都考到",
      desc: "十九岁这一年，画图顺手、刷题有思路，期末周也能睡个踏实觉，成绩单打开就是好心情。"
    },
    {
      badge: "大吉 · 松弛自在",
      headline: "按自己的节奏，慢慢来也很好",
      desc: "不用急着赶路，也不用迎合谁的热闹。想安静时有晴空，想出发时有顺风，自在轻盈过完十九岁。"
    },
    {
      badge: "上签 · 干饭开心",
      headline: "想吃的每一顿都合胃口",
      desc: "辣的过瘾、甜的不腻，想喝的奶茶总不用排队，回校想家时随时能吃到合心意的一口热饭。"
    },
    {
      badge: "彩蛋签 · 双 13 好运",
      headline: "今年的小幸运，直接发两份",
      desc: "按拼音排在班里第 13 位，又撞上 12 月 13 日和紧挨着的冬月初四——今年的好运气，默认给你翻倍。"
    }
  ],
  posterBlessing: "祝彭灵悦十九岁顺顺利利，常有暖光，自在开心"
};

/* ---------------------------------------------------------------------
   二、Web Audio 优先混音管理器（适配 iOS/微信首次触屏自动开声 + 真音量淡入淡出）
   --------------------------------------------------------------------- */
class WarmAudioManager {
  constructor() {
    this.userMuted = false;
    this.unlocked = false;
    this.mode = "ambient";
    this.lastFireworkMs = 0;

    this.ctx = null;
    this.masterGain = null;
    this.useWebAudio = !!(window.AudioContext || window.webkitAudioContext) && location.protocol !== "file:";
    this.buffers = new Map();
    this.loading = new Map();
    this.activeLoops = { ambient: null, birthday: null };
    this.fallbackReady = false;
    this.fadeTimers = new WeakMap();

    this.sources = {
      ambient: "./assets/audio/ambient_piano.mp3",
      birthday: "./assets/audio/happy_birthday_box.mp3",
      paperTear: "./assets/audio/paper_tear.mp3",
      envelopeOpen: "./assets/audio/envelope_open.mp3",
      starChime: "./assets/audio/star_chime.mp3",
      constellationGlow: "./assets/audio/constellation_glow.mp3",
      candleBlow: "./assets/audio/candle_blow.mp3",
      stampThud: "./assets/audio/stamp_thud.mp3",
      cardFlip: "./assets/audio/card_flip.mp3",
      fireworkSoft1: "./assets/audio/firework_soft_1.mp3",
      fireworkSoft2: "./assets/audio/firework_soft_2.mp3"
    };

    this.loopTargets = { ambient: 0.42, birthday: 0.70 };

    if (navigator.audioSession) {
      try { navigator.audioSession.type = "playback"; } catch (_) {}
    }

    if (this.useWebAudio) {
      this._preloadWebAudio();
    } else {
      this._initHtmlFallback();
    }
    this._bindUnlockHooks();
    this._updateButton();
  }

  get muted() {
    return this.userMuted;
  }

  _ensureCtx() {
    if (!this.useWebAudio) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.userMuted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  _loadBuffer(key) {
    if (!this.useWebAudio) return Promise.resolve(null);
    if (this.buffers.has(key)) return Promise.resolve(this.buffers.get(key));
    if (this.loading.has(key)) return this.loading.get(key);
    const src = this.sources[key];
    if (!src) return Promise.resolve(null);

    const p = fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((raw) => {
        const ctx = this._ensureCtx();
        return new Promise((resolve, reject) => {
          const decoded = ctx.decodeAudioData(raw.slice(0), resolve, reject);
          if (decoded && typeof decoded.then === "function") decoded.then(resolve, reject);
        });
      })
      .then((buf) => {
        this.buffers.set(key, buf);
        return buf;
      })
      .catch(() => {
        if (key === "ambient") {
          this.useWebAudio = false;
          this._initHtmlFallback();
        }
        return null;
      });

    this.loading.set(key, p);
    return p;
  }

  _preloadWebAudio() {
    // Load ambient & birthday loops first, then short SFX in background
    this._loadBuffer("ambient").then(() => {
      if (this.unlocked && !this.userMuted && this.mode === "ambient") {
        this._syncWebAudioLoops(1.4);
      } else {
        this.tryAutoplay();
      }
    });
    const rest = [
      "paperTear", "starChime", "birthday", "candleBlow",
      "fireworkSoft1", "fireworkSoft2", "constellationGlow",
      "envelopeOpen", "stampThud", "cardFlip"
    ];
    rest.forEach((k) => this._loadBuffer(k));
  }

  _initHtmlFallback() {
    if (this.fallbackReady) return;
    this.fallbackReady = true;
    this.ambient = this._makeLoop(this.sources.ambient, this.loopTargets.ambient);
    this.birthdayBox = this._makeLoop(this.sources.birthday, this.loopTargets.birthday);
    this.pools = {};
    this.poolIdx = {};
    ["paperTear", "envelopeOpen", "starChime", "constellationGlow", "candleBlow", "stampThud", "cardFlip", "fireworkSoft1", "fireworkSoft2"]
      .forEach((k) => { this.pools[k] = this._makePool(this.sources[k], 3); });
  }

  _makeLoop(src, targetVol) {
    const a = new Audio(src);
    a.loop = true;
    a.preload = "auto";
    a.volume = 0;
    a._targetVol = targetVol;
    return a;
  }

  _makePool(src, count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const a = new Audio(src);
      a.preload = "auto";
      arr.push(a);
    }
    return arr;
  }

  _fadeHtmlVolume(audio, toVol, durationMs = 750, pauseAtZero = false) {
    if (!audio) return;
    if (this.fadeTimers.has(audio)) cancelAnimationFrame(this.fadeTimers.get(audio));
    const fromVol = audio.volume;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      try { audio.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * t)); } catch (_) {}
      if (t < 1) {
        this.fadeTimers.set(audio, requestAnimationFrame(step));
      } else if (pauseAtZero && toVol <= 0.002) {
        audio.pause();
      }
    };
    this.fadeTimers.set(audio, requestAnimationFrame(step));
  }

  _wakeIosHardware(ctx) {
    try {
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
  }

  _startWebAudioLoop(key, initialVol, fadeSec = 1.2) {
    const ctx = this._ensureCtx();
    const buf = this.buffers.get(key);
    if (!ctx || !buf) return;
    let entry = this.activeLoops[key];
    if (!entry) {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      src.connect(gain);
      gain.connect(this.masterGain);
      src.start(0);
      entry = { src, gain };
      this.activeLoops[key] = entry;
    }
    const now = ctx.currentTime;
    entry.gain.gain.cancelScheduledValues(now);
    entry.gain.gain.setValueAtTime(Math.max(0.0001, entry.gain.gain.value), now);
    entry.gain.gain.linearRampToValueAtTime(Math.max(0.0001, initialVol), now + fadeSec);
  }

  _rampWebAudioLoop(key, toVol, fadeSec = 0.8, stopIfZero = false) {
    const entry = this.activeLoops[key];
    if (!entry || !this.ctx) return;
    const now = this.ctx.currentTime;
    entry.gain.gain.cancelScheduledValues(now);
    entry.gain.gain.setValueAtTime(Math.max(0.0001, entry.gain.gain.value), now);
    entry.gain.gain.linearRampToValueAtTime(Math.max(0.0001, toVol), now + fadeSec);
    if (stopIfZero && toVol <= 0.001) {
      const captured = entry;
      setTimeout(() => {
        if (this.activeLoops[key] === captured && captured.gain.gain.value <= 0.002) {
          try { captured.src.stop(); } catch (_) {}
          this.activeLoops[key] = null;
        }
      }, fadeSec * 1000 + 80);
    }
  }

  _syncWebAudioLoops(fadeSec = 1.2) {
    if (!this.unlocked || this.userMuted) return;
    if (this.mode === "birthday") {
      this._rampWebAudioLoop("ambient", 0.035, 1.0, false);
      if (this.buffers.has("birthday")) {
        // Restart birthday box cleanly from start if not already playing
        if (!this.activeLoops.birthday) {
          this._startWebAudioLoop("birthday", this.loopTargets.birthday, fadeSec);
        } else {
          this._rampWebAudioLoop("birthday", this.loopTargets.birthday, fadeSec, false);
        }
      } else {
        this._loadBuffer("birthday").then(() => {
          if (this.unlocked && !this.userMuted && this.mode === "birthday") {
            this._startWebAudioLoop("birthday", this.loopTargets.birthday, fadeSec);
          }
        });
      }
    } else {
      this._rampWebAudioLoop("birthday", 0.0001, 0.85, true);
      if (this.buffers.has("ambient")) {
        this._startWebAudioLoop("ambient", this.loopTargets.ambient, fadeSec);
      } else {
        this._loadBuffer("ambient").then(() => {
          if (this.unlocked && !this.userMuted && this.mode === "ambient") {
            this._startWebAudioLoop("ambient", this.loopTargets.ambient, fadeSec);
          }
        });
      }
    }
  }

  _bindUnlockHooks() {
    const onGesture = (e) => {
      if (this.unlocked) return;
      if (e.target && e.target.closest && e.target.closest("#sound-btn")) return;
      this.onFirstUserGesture();
    };
    window.addEventListener("touchstart", onGesture, { capture: true, passive: true });
    window.addEventListener("touchend", onGesture, { capture: true, passive: true });
    window.addEventListener("pointerdown", onGesture, { capture: true, passive: true });
    window.addEventListener("click", onGesture, { capture: true, passive: true });

    // WeChat built-in browser automatic unlock hook
    const onWeChatReady = () => { this.tryAutoplay(); };
    if (typeof window.WeixinJSBridge === "object" && typeof window.WeixinJSBridge.invoke === "function") {
      onWeChatReady();
    } else {
      document.addEventListener("WeixinJSBridgeReady", onWeChatReady, false);
    }
  }

  tryAutoplay() {
    if (this.userMuted || this.unlocked) return;
    if (this.useWebAudio) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      ctx.resume().then(() => {
        if (ctx.state === "running" && !this.userMuted) {
          this.unlocked = true;
          this._updateButton();
          this._syncWebAudioLoops(1.5);
        }
      }).catch(() => {});
    } else if (this.fallbackReady && this.ambient) {
      this.ambient.play().then(() => {
        if (!this.userMuted) {
          this.unlocked = true;
          this._updateButton();
          this._fadeHtmlVolume(this.ambient, this.ambient._targetVol, 1500, false);
        }
      }).catch(() => {});
    }
  }

  onFirstUserGesture() {
    if (this.userMuted) return;
    if (this.useWebAudio) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      this._wakeIosHardware(ctx);
      if (ctx.state === "suspended") {
        ctx.resume().then(() => {
          if (ctx.state === "running" && !this.userMuted) {
            this.unlocked = true;
            this._updateButton();
            this._syncWebAudioLoops(1.4);
          }
        }).catch(() => {});
      }
      if (ctx.state === "running") {
        this.unlocked = true;
        this._updateButton();
        this._syncWebAudioLoops(1.4);
      }
    } else {
      this._initHtmlFallback();
      this.unlocked = true;
      this._updateButton();
      const target = this.mode === "birthday" ? this.birthdayBox : this.ambient;
      if (target) {
        target.play().then(() => {
          this._fadeHtmlVolume(target, target._targetVol, 1200, false);
        }).catch(() => {});
      }
    }
  }

  unlockAndStartAmbient() {
    this.mode = "ambient";
    if (this.userMuted) return;
    this.onFirstUserGesture();
  }

  switchToBirthdayBox() {
    this.mode = "birthday";
    if (this.userMuted) return;
    if (!this.unlocked) this.onFirstUserGesture();
    if (this.useWebAudio) {
      if (this.activeLoops.birthday) {
        try { this.activeLoops.birthday.src.stop(); } catch (_) {}
        this.activeLoops.birthday = null;
      }
      this._syncWebAudioLoops(0.95);
    } else if (this.fallbackReady) {
      this._fadeHtmlVolume(this.ambient, 0.04, 1100, false);
      this.birthdayBox.currentTime = 0;
      this.birthdayBox.play().then(() => {
        this._fadeHtmlVolume(this.birthdayBox, this.birthdayBox._targetVol, 950, false);
      }).catch(() => {});
    }
  }

  returnToAmbient() {
    this.mode = "ambient";
    if (this.userMuted || !this.unlocked) return;
    if (this.useWebAudio) {
      this._syncWebAudioLoops(1.1);
    } else if (this.fallbackReady) {
      this._fadeHtmlVolume(this.birthdayBox, 0, 900, true);
      this.ambient.play().then(() => {
        this._fadeHtmlVolume(this.ambient, this.ambient._targetVol, 1200, false);
      }).catch(() => {});
    }
  }

  playSfx(key, vol = 0.55, rate = 1.0) {
    if (this.userMuted) return;
    if (this.useWebAudio) {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const playBuf = (buf) => {
        if (!buf || this.userMuted || ctx.state !== "running") return;
        try {
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.playbackRate.value = rate;
          const gain = ctx.createGain();
          gain.gain.value = Math.max(0, Math.min(1, vol));
          src.connect(gain);
          gain.connect(this.masterGain);
          src.start(0);
        } catch (_) {}
      };
      if (this.buffers.has(key)) {
        playBuf(this.buffers.get(key));
      } else {
        this._loadBuffer(key).then(playBuf);
      }
      return;
    }

    if (!this.fallbackReady) return;
    const pool = this.pools[key];
    if (!pool || !pool.length) return;
    const idx = (this.poolIdx[key] || 0) % pool.length;
    this.poolIdx[key] = idx + 1;
    const a = pool[idx];
    try {
      a.currentTime = 0;
      a.volume = Math.max(0, Math.min(1, vol));
      a.playbackRate = rate;
      a.play().catch(() => {});
    } catch (_) {}
  }

  playSoftFirework() {
    const now = performance.now();
    if (now - this.lastFireworkMs < 560) return;
    this.lastFireworkMs = now;
    const pick = Math.random() > 0.5 ? "fireworkSoft1" : "fireworkSoft2";
    const rate = 0.9 + Math.random() * 0.2;
    const vol = 0.17 + Math.random() * 0.06;
    this.playSfx(pick, vol, rate);
  }

  playStarChime(stepIdx = null) {
    const ratios = [0.94, 1.0, 1.08, 1.16];
    const rate = stepIdx !== null ? ratios[stepIdx % ratios.length] : (0.94 + Math.random() * 0.22);
    this.playSfx("starChime", 0.52, rate);
  }

  setMuted(mute) {
    this.userMuted = mute;
    if (this.useWebAudio) {
      const ctx = this._ensureCtx();
      if (mute) {
        if (this.masterGain && ctx) {
          const now = ctx.currentTime;
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
          this.masterGain.gain.linearRampToValueAtTime(0, now + 0.28);
        }
      } else {
        this._wakeIosHardware(ctx);
        ctx.resume().then(() => {
          this.unlocked = true;
          if (this.masterGain) {
            const now = ctx.currentTime;
            this.masterGain.gain.cancelScheduledValues(now);
            this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
            this.masterGain.gain.linearRampToValueAtTime(1, now + 0.35);
          }
          this._syncWebAudioLoops(0.65);
          this._updateButton();
        }).catch(() => {});
      }
    } else if (this.fallbackReady) {
      if (mute) {
        this._fadeHtmlVolume(this.ambient, 0, 350, true);
        this._fadeHtmlVolume(this.birthdayBox, 0, 350, true);
      } else {
        this.unlocked = true;
        const target = this.mode === "birthday" ? this.birthdayBox : this.ambient;
        if (target) {
          target.play().then(() => {
            this._fadeHtmlVolume(target, target._targetVol, 600, false);
          }).catch(() => {});
        }
      }
    }
    this._updateButton();
  }

  toggle() {
    if (!this.userMuted && !this.unlocked) {
      // Currently waiting for first gesture -> explicitly unlock & start!
      this.setMuted(false);
      this.playStarChime(1);
      return;
    }
    this.setMuted(!this.userMuted);
    if (!this.userMuted) this.playStarChime(1);
  }

  onVisibilityChange(hidden) {
    if (this.useWebAudio && this.ctx) {
      if (hidden) {
        this.ctx.suspend().catch(() => {});
      } else if (!this.userMuted && this.unlocked) {
        this.ctx.resume().catch(() => {});
      }
    } else if (this.fallbackReady) {
      if (hidden && !this.userMuted) {
        this.ambient.pause();
        this.birthdayBox.pause();
      } else if (!hidden && !this.userMuted && this.unlocked) {
        if (this.mode === "birthday") this.birthdayBox.play().catch(() => {});
        else if (this.mode === "ambient") this.ambient.play().catch(() => {});
      }
    }
  }

  _updateButton() {
    const btn = document.getElementById("sound-btn");
    const txt = document.getElementById("sound-text");
    if (!btn || !txt) return;
    const isPlaying = !this.userMuted && this.unlocked;
    const isStandby = !this.userMuted && !this.unlocked;
    btn.classList.toggle("muted", this.userMuted);
    btn.classList.toggle("playing", isPlaying);
    btn.classList.toggle("standby", isStandby);
    txt.textContent = this.userMuted ? "已静音" : (isPlaying ? "声音已开" : "轻触开声");
  }
}

const audio = new WarmAudioManager();

/* ---------------------------------------------------------------------
   三、Three.js 3D 暖星海与暖灯散景光斑（Warm Hearth Bokeh）
   --------------------------------------------------------------------- */
const threeWorld = {
  ok: false,
  renderer: null,
  scene: null,
  camera: null,
  starField: null,
  bokehField: null,
  bokehVel: null,
  targetCamZ: 120
};

function createSoftGlowTexture() {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,252,244,1)");
  grad.addColorStop(0.32, "rgba(255,232,190,0.68)");
  grad.addColorStop(0.68, "rgba(246,195,140,0.16)");
  grad.addColorStop(1, "rgba(246,195,140,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function initThreeWorld() {
  if (!window.THREE) return;
  try {
    const canvas = document.getElementById("webgl-canvas");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 1, 900);
    camera.position.z = 120;

    const glowTex = createSoftGlowTexture();

    const starCount = window.innerWidth < 560 ? 600 : 1020;
    const starGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(starCount * 3);
    const sCol = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color("#FFF6E6"),
      new THREE.Color("#F8CF84"),
      new THREE.Color("#F5BBA2"),
      new THREE.Color("#FFFFFF")
    ];
    for (let i = 0; i < starCount; i++) {
      sPos[i * 3] = (Math.random() - 0.5) * 340;
      sPos[i * 3 + 1] = -24 + Math.random() * 190;
      sPos[i * 3 + 2] = -260 + Math.random() * 240;
      const r = Math.random();
      const col = r > 0.65 ? palette[1] : (r < 0.2 ? palette[2] : palette[0]);
      sCol[i * 3] = col.r; sCol[i * 3 + 1] = col.g; sCol[i * 3 + 2] = col.b;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(sCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 2.35,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.84,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const bokehCount = window.innerWidth < 560 ? 75 : 130;
    const bokehGeo = new THREE.BufferGeometry();
    const bPos = new Float32Array(bokehCount * 3);
    const bCol = new Float32Array(bokehCount * 3);
    const bokehVel = new Float32Array(bokehCount * 2);
    for (let i = 0; i < bokehCount; i++) {
      bPos[i * 3] = (Math.random() - 0.5) * 250;
      bPos[i * 3 + 1] = (Math.random() - 0.5) * 180;
      bPos[i * 3 + 2] = -70 + Math.random() * 155;
      bokehVel[i * 2] = (Math.random() - 0.5) * 2.2;
      bokehVel[i * 2 + 1] = 2.4 + Math.random() * 4.2;
      const col = Math.random() > 0.35 ? palette[1] : palette[2];
      bCol[i * 3] = col.r; bCol[i * 3 + 1] = col.g; bCol[i * 3 + 2] = col.b;
    }
    bokehGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
    bokehGeo.setAttribute("color", new THREE.BufferAttribute(bCol, 3));
    const bokehMat = new THREE.PointsMaterial({
      size: 4.8,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const bokehField = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehField);

    threeWorld.ok = true;
    threeWorld.renderer = renderer;
    threeWorld.scene = scene;
    threeWorld.camera = camera;
    threeWorld.starField = starField;
    threeWorld.bokehField = bokehField;
    threeWorld.bokehVel = bokehVel;
  } catch (_) {
    threeWorld.ok = false;
  }
}

/* ---------------------------------------------------------------------
   四、2D 暖月、双子座流星雨、暖金蜜桃礼花与刮金箔星尘引擎
   --------------------------------------------------------------------- */
const fxCanvas = document.getElementById("fx-canvas");
const fxCtx = fxCanvas.getContext("2d");
const cloudFlashEl = document.getElementById("cloud-flash-layer");
const panoramaImgEl = document.getElementById("panorama-img");

const worldState = {
  w: window.innerWidth,
  h: window.innerHeight,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  act: 1,
  time: 0,
  paused: false,
  pointerX: 0,
  pointerY: 0,
  smoothPX: 0,
  smoothPY: 0,
  moonYRatio: undefined,
  cloudFlash: 0,
  meteors: [],
  rockets: [],
  sparks: [],
  shockwaves: [],
  tapRings: [],
  wishDust: [],
  nextMeteorAt: 1.3
};

const FIREWORK_THEMES = [
  { type: "willow", colors: ["#FBE09F", "#F4BA63", "#FFF6DC"] },
  { type: "peony", colors: ["#F1A48E", "#F8D19A", "#FFE9C9"] },
  { type: "chrysanthemum", colors: ["#FFF7E6", "#F7CE86", "#F3B69D"] },
  { type: "crossette", colors: ["#FAD895", "#FFF5E2", "#EDAD94"] }
];

function resizeWorld() {
  const cw = fxCanvas.clientWidth || window.innerWidth;
  const ch = fxCanvas.clientHeight || window.innerHeight;
  worldState.w = cw;
  worldState.h = ch;
  worldState.dpr = Math.min(window.devicePixelRatio || 1, 2);
  fxCanvas.width = Math.floor(cw * worldState.dpr);
  fxCanvas.height = Math.floor(ch * worldState.dpr);
  fxCtx.setTransform(worldState.dpr, 0, 0, worldState.dpr, 0, 0);

  if (threeWorld.ok) {
    threeWorld.camera.aspect = cw / ch;
    threeWorld.camera.updateProjectionMatrix();
    threeWorld.renderer.setSize(cw, ch);
  }
}

function spawnMeteor(startX = null, startY = null, custom = false) {
  const { w, h } = worldState;
  const x = startX !== null ? startX : w * (0.32 + Math.random() * 0.66);
  const y = startY !== null ? startY : h * (0.04 + Math.random() * 0.25);
  const angle = Math.PI * (0.72 + (Math.random() - 0.5) * 0.11);
  const speed = (custom ? 540 : 450) + Math.random() * 240;
  worldState.meteors.push({
    x, y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    life: 0,
    maxLife: (custom ? 0.95 : 0.78) + Math.random() * 0.4,
    len: (custom ? 145 : 105) + Math.random() * 70
  });
}

function triggerGeminidsCascade() {
  const { w, h } = worldState;
  for (let i = 0; i < 11; i++) {
    setTimeout(() => {
      spawnMeteor(w * (0.28 + Math.random() * 0.68), h * (0.05 + Math.random() * 0.26), true);
    }, i * 165);
  }
}

function launchFirework(targetX = null, targetY = null, themeIdx = null, fromTap = false) {
  const { w, h } = worldState;
  const isMobile = w < 560;
  const maxRockets = isMobile ? 7 : 12;
  if (worldState.rockets.length >= maxRockets) {
    worldState.rockets.shift();
  }

  const rawX = targetX !== null ? targetX : w * (0.18 + Math.random() * 0.64);
  const rawY = targetY !== null ? targetY : h * (0.16 + Math.random() * 0.30);
  const marginX = isMobile ? Math.max(46, w * 0.12) : 64;
  const tx = Math.max(marginX, Math.min(w - marginX, rawX));
  const minY = Math.max(76, h * 0.11);
  const maxY = h * (isMobile ? 0.60 : 0.62);
  const ty = rawY > maxY ? h * (0.36 + Math.random() * 0.16) : Math.max(minY, rawY);

  if (fromTap) {
    worldState.tapRings.push({ x: rawX, y: rawY, life: 0, maxLife: 0.42 });
  }

  const sx = tx + (Math.random() - 0.5) * (isMobile ? 48 : 76);
  const sy = h * 0.90;
  const theme = FIREWORK_THEMES[
    themeIdx !== null ? themeIdx % FIREWORK_THEMES.length : Math.floor(Math.random() * FIREWORK_THEMES.length)
  ];
  worldState.rockets.push({
    x: sx, y: sy, sx, sy, tx, ty,
    t: 0,
    dur: (fromTap ? 0.44 : 0.56) + Math.random() * 0.16,
    theme,
    trail: []
  });
}

function explodeFirework(x, y, theme) {
  audio.playSoftFirework();
  worldState.cloudFlash = 0.8;
  worldState.shockwaves.push({ x, y, r: 6, maxR: 72, life: 0, maxLife: 0.44 });

  const isMobile = worldState.w < 560;
  const maxSparks = isMobile ? 380 : 760;
  const scale = isMobile ? 0.76 : 1.06;

  if (theme.type === "willow") {
    const count = isMobile ? 62 : 102;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.06;
      const spd = (95 + Math.random() * 145) * scale;
      worldState.sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 16,
        drag: 0.97, gravity: 82, life: 0, maxLife: 1.75 + Math.random() * 0.75,
        size: 1.65 + Math.random() * 1.1, color: theme.colors[i % theme.colors.length],
        trail: [], twinkle: true, split: false
      });
    }
  } else if (theme.type === "peony") {
    const outer = isMobile ? 46 : 76;
    for (let i = 0; i < outer; i++) {
      const ang = (Math.PI * 2 * i) / outer + (Math.random() - 0.5) * 0.05;
      const spd = (138 + Math.random() * 62) * scale;
      worldState.sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.962, gravity: 54, life: 0, maxLife: 1.35 + Math.random() * 0.48,
        size: 1.85 + Math.random() * 0.9, color: theme.colors[0],
        trail: [], twinkle: false, split: false
      });
    }
    const inner = isMobile ? 22 : 38;
    for (let i = 0; i < inner; i++) {
      const ang = (Math.PI * 2 * i) / inner;
      const spd = (58 + Math.random() * 44) * scale;
      worldState.sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.955, gravity: 40, life: 0, maxLife: 1.2 + Math.random() * 0.38,
        size: 1.5, color: i % 2 === 0 ? theme.colors[1] : theme.colors[2],
        trail: [], twinkle: true, split: false
      });
    }
  } else if (theme.type === "crossette") {
    const heads = isMobile ? 9 : 14;
    for (let i = 0; i < heads; i++) {
      const ang = (Math.PI * 2 * i) / heads + (Math.random() - 0.5) * 0.12;
      const spd = (128 + Math.random() * 52) * scale;
      worldState.sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.968, gravity: 48, life: 0, maxLife: 0.62 + Math.random() * 0.18,
        size: 2.3, color: theme.colors[i % theme.colors.length],
        trail: [], twinkle: false, split: true, splitColors: theme.colors
      });
    }
  } else {
    const count = isMobile ? 56 : 94;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08;
      const ring = i % 2 === 0 ? 1.0 : 0.64;
      const spd = (110 + Math.random() * 86) * ring * scale;
      worldState.sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.964, gravity: 56, life: 0, maxLife: 1.35 + Math.random() * 0.6,
        size: 1.5 + Math.random() * 1.1, color: theme.colors[i % theme.colors.length],
        trail: [], twinkle: true, split: false
      });
    }
  }

  if (worldState.sparks.length > maxSparks) {
    worldState.sparks.splice(0, worldState.sparks.length - maxSparks);
  }
}

function spawnWishStardust(originX, originY, count = 48, spreadX = 200) {
  for (let i = 0; i < count; i++) {
    worldState.wishDust.push({
      x: originX + (Math.random() - 0.5) * spreadX,
      y: originY + (Math.random() - 0.5) * 24,
      vx: (Math.random() - 0.5) * 34,
      vy: -42 - Math.random() * 76,
      r: 1.1 + Math.random() * 2.1,
      life: 0,
      maxLife: 1.4 + Math.random() * 1.2
    });
  }
}

function drawCrescentMoon(ctx, w, h, px, py) {
  const isNarrow = w < 560;
  const targetYRatio = isNarrow ? (worldState.act === 1 ? 0.135 : 0.215) : 0.145;
  worldState.moonYRatio = worldState.moonYRatio === undefined
    ? targetYRatio
    : worldState.moonYRatio + (targetYRatio - worldState.moonYRatio) * 0.06;

  const mx = w * (isNarrow ? 0.86 : 0.85) - px * 8;
  const my = h * worldState.moonYRatio - py * 5;
  const r = isNarrow ? 17 : 23;

  ctx.save();
  const halo = ctx.createRadialGradient(mx, my, r * 0.4, mx, my, r * 4.5);
  halo.addColorStop(0, "rgba(255, 240, 214, 0.28)");
  halo.addColorStop(0.45, "rgba(246, 206, 158, 0.08)");
  halo.addColorStop(1, "rgba(246, 206, 158, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, r * 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(mx, my);
  ctx.rotate(-0.32);
  ctx.fillStyle = "rgba(255, 232, 202, 0.07)";
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
  ctx.ellipse(0, 0, r * 0.64, r, 0, Math.PI / 2, -Math.PI / 2, true);
  ctx.closePath();
  const mg = ctx.createLinearGradient(0, -r, r, r);
  mg.addColorStop(0, "#FFFDF6");
  mg.addColorStop(0.55, "#FFF2DA");
  mg.addColorStop(1, "#F3D7AC");
  ctx.fillStyle = mg;
  ctx.shadowColor = "rgba(255, 224, 168, 0.62)";
  ctx.shadowBlur = 14;
  ctx.fill();
  ctx.restore();
}

let lastWorldTs = performance.now();
function tickWorld(now) {
  requestAnimationFrame(tickWorld);
  const dt = Math.min(0.05, (now - lastWorldTs) / 1000);
  lastWorldTs = now;
  if (worldState.paused) return;

  worldState.time += dt;
  worldState.smoothPX += (worldState.pointerX - worldState.smoothPX) * Math.min(1, dt * 3.2);
  worldState.smoothPY += (worldState.pointerY - worldState.smoothPY) * Math.min(1, dt * 3.2);
  worldState.cloudFlash = Math.max(0, worldState.cloudFlash - dt * 1.1);

  const { w, h, time, smoothPX: px, smoothPY: py } = worldState;

  if (panoramaImgEl) {
    panoramaImgEl.style.transform = `translate3d(${(-px * 9).toFixed(1)}px, ${(-py * 5).toFixed(1)}px, 0)`;
  }
  if (cloudFlashEl) {
    cloudFlashEl.style.opacity = (worldState.cloudFlash * 0.72).toFixed(3);
  }

  if (threeWorld.ok) {
    threeWorld.starField.rotation.y = time * 0.005 - px * 0.04;
    threeWorld.starField.rotation.x = -py * 0.025;
    threeWorld.camera.position.z += (threeWorld.targetCamZ - threeWorld.camera.position.z) * Math.min(1, dt * 2.4);

    const posAttr = threeWorld.bokehField.geometry.attributes.position;
    const arr = posAttr.array;
    const vel = threeWorld.bokehVel;
    for (let i = 0; i < arr.length / 3; i++) {
      arr[i * 3] += (vel[i * 2] + Math.sin(time * 0.65 + i) * 1.8) * dt;
      arr[i * 3 + 1] += vel[i * 2 + 1] * dt;
      if (arr[i * 3 + 1] > 95) {
        arr[i * 3 + 1] = -95;
        arr[i * 3] = (Math.random() - 0.5) * 250;
      }
    }
    posAttr.needsUpdate = true;
    threeWorld.renderer.render(threeWorld.scene, threeWorld.camera);
  }

  fxCtx.clearRect(0, 0, w, h);
  drawCrescentMoon(fxCtx, w, h, px, py);

  if (time >= worldState.nextMeteorAt) {
    spawnMeteor();
    const gap = worldState.act === 2 ? (1.25 + Math.random() * 1.8) : (2.7 + Math.random() * 3.4);
    worldState.nextMeteorAt = time + gap;
  }

  for (let i = worldState.meteors.length - 1; i >= 0; i--) {
    const m = worldState.meteors[i];
    m.life += dt;
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    const p = m.life / m.maxLife;
    if (p >= 1) { worldState.meteors.splice(i, 1); continue; }
    const fade = p < 0.16 ? p / 0.16 : 1 - (p - 0.16) / 0.84;
    const mag = Math.hypot(m.vx, m.vy) || 1;
    const tx = m.x - (m.vx / mag) * m.len * (0.45 + 0.55 * fade);
    const ty = m.y - (m.vy / mag) * m.len * (0.45 + 0.55 * fade);

    const grad = fxCtx.createLinearGradient(m.x, m.y, tx, ty);
    grad.addColorStop(0, `rgba(255, 250, 236, ${(fade * 0.96).toFixed(3)})`);
    grad.addColorStop(0.28, `rgba(248, 206, 134, ${(fade * 0.65).toFixed(3)})`);
    grad.addColorStop(1, "rgba(248, 206, 134, 0)");
    fxCtx.strokeStyle = grad;
    fxCtx.lineWidth = 2.0;
    fxCtx.lineCap = "round";
    fxCtx.beginPath();
    fxCtx.moveTo(m.x, m.y);
    fxCtx.lineTo(tx, ty);
    fxCtx.stroke();

    fxCtx.fillStyle = `rgba(255, 252, 244, ${(fade * 0.96).toFixed(3)})`;
    fxCtx.beginPath();
    fxCtx.arc(m.x, m.y, 2.0, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = worldState.rockets.length - 1; i >= 0; i--) {
    const rk = worldState.rockets[i];
    rk.t += dt / rk.dur;
    if (rk.t >= 1) {
      explodeFirework(rk.tx, rk.ty, rk.theme);
      worldState.rockets.splice(i, 1);
      continue;
    }
    const ease = 1 - Math.pow(1 - rk.t, 2.25);
    rk.x = rk.sx + (rk.tx - rk.sx) * ease + Math.sin(rk.t * 11) * 1.5;
    rk.y = rk.sy + (rk.ty - rk.sy) * ease;
    rk.trail.push({ x: rk.x, y: rk.y });
    if (rk.trail.length > 12) rk.trail.shift();

    for (let k = 1; k < rk.trail.length; k++) {
      const a = (k / rk.trail.length) * 0.72;
      fxCtx.strokeStyle = `rgba(252, 218, 152, ${a.toFixed(3)})`;
      fxCtx.lineWidth = 1.8;
      fxCtx.beginPath();
      fxCtx.moveTo(rk.trail[k - 1].x, rk.trail[k - 1].y);
      fxCtx.lineTo(rk.trail[k].x, rk.trail[k].y);
      fxCtx.stroke();
    }
    fxCtx.fillStyle = "#FFF8E6";
    fxCtx.beginPath();
    fxCtx.arc(rk.x, rk.y, 2.2, 0, Math.PI * 2);
    fxCtx.fill();
  }

  fxCtx.save();
  fxCtx.globalCompositeOperation = "lighter";

  for (let i = worldState.tapRings.length - 1; i >= 0; i--) {
    const tr = worldState.tapRings[i];
    tr.life += dt;
    if (tr.life >= tr.maxLife) { worldState.tapRings.splice(i, 1); continue; }
    const p = tr.life / tr.maxLife;
    const rad = 6 + p * 26;
    fxCtx.strokeStyle = `rgba(255, 232, 180, ${((1 - p) * 0.65).toFixed(3)})`;
    fxCtx.lineWidth = 1.5 * (1 - p * 0.4);
    fxCtx.beginPath();
    fxCtx.arc(tr.x, tr.y, rad, 0, Math.PI * 2);
    fxCtx.stroke();
  }

  for (let i = worldState.shockwaves.length - 1; i >= 0; i--) {
    const sw = worldState.shockwaves[i];
    sw.life += dt;
    if (sw.life >= sw.maxLife) { worldState.shockwaves.splice(i, 1); continue; }
    const p = sw.life / sw.maxLife;
    const rad = sw.r + (sw.maxR - sw.r) * (1 - Math.pow(1 - p, 3));
    const glow = fxCtx.createRadialGradient(sw.x, sw.y, 2, sw.x, sw.y, rad);
    glow.addColorStop(0, `rgba(255, 242, 216, ${(1 - p) * 0.42})`);
    glow.addColorStop(1, "rgba(246, 203, 128, 0)");
    fxCtx.fillStyle = glow;
    fxCtx.beginPath();
    fxCtx.arc(sw.x, sw.y, rad, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = worldState.sparks.length - 1; i >= 0; i--) {
    const sp = worldState.sparks[i];
    sp.life += dt;
    if (sp.life >= sp.maxLife) {
      if (sp.split) {
        for (let m = 0; m < 10; m++) {
          const ang = (Math.PI * 2 * m) / 10 + Math.random() * 0.2;
          const spd = 42 + Math.random() * 48;
          worldState.sparks.push({
            x: sp.x, y: sp.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
            drag: 0.955, gravity: 52, life: 0, maxLife: 0.75 + Math.random() * 0.35,
            size: 1.35, color: sp.splitColors[m % sp.splitColors.length],
            trail: [], twinkle: true, split: false
          });
        }
      }
      worldState.sparks.splice(i, 1);
      continue;
    }

    const dragStep = Math.pow(sp.drag, dt * 60);
    sp.vx *= dragStep;
    sp.vy = sp.vy * dragStep + sp.gravity * dt;
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.trail.push({ x: sp.x, y: sp.y });
    if (sp.trail.length > 9) sp.trail.shift();

    const p = sp.life / sp.maxLife;
    let alpha = Math.pow(1 - p, 1.38);
    if (sp.twinkle && p > 0.4) alpha *= 0.42 + 0.58 * Math.abs(Math.sin(sp.life * 28 + i));

    if (sp.trail.length > 1) {
      fxCtx.strokeStyle = sp.color;
      fxCtx.globalAlpha = alpha * 0.56;
      fxCtx.lineWidth = sp.size * 0.9;
      fxCtx.lineCap = "round";
      fxCtx.beginPath();
      fxCtx.moveTo(sp.trail[0].x, sp.trail[0].y);
      for (let k = 1; k < sp.trail.length; k++) fxCtx.lineTo(sp.trail[k].x, sp.trail[k].y);
      fxCtx.stroke();
    }

    fxCtx.fillStyle = sp.color;
    fxCtx.globalAlpha = alpha;
    fxCtx.beginPath();
    fxCtx.arc(sp.x, sp.y, sp.size * (1 - p * 0.3), 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = worldState.wishDust.length - 1; i >= 0; i--) {
    const d = worldState.wishDust[i];
    d.life += dt;
    if (d.life >= d.maxLife) { worldState.wishDust.splice(i, 1); continue; }
    d.x += d.vx * dt + Math.sin(time * 2.8 + i) * 9 * dt;
    d.y += d.vy * dt;
    const p = d.life / d.maxLife;
    const a = p < 0.18 ? p / 0.18 : 1 - (p - 0.18) / 0.82;
    fxCtx.fillStyle = "#FAD892";
    fxCtx.globalAlpha = a * 0.92;
    fxCtx.beginPath();
    fxCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    fxCtx.fill();
  }
  fxCtx.restore();
}

window.addEventListener("pointermove", (e) => {
  worldState.pointerX = (e.clientX / worldState.w - 0.5) * 2;
  worldState.pointerY = (e.clientY / worldState.h - 0.5) * 2;
}, { passive: true });

let sanctuaryMode = false;
let candleBlown = false;

function syncSkyInteractionClass() {
  const skyActive = sanctuaryMode || (worldState.act === 3 && candleBlown);
  document.body.classList.toggle("sky-fireworks-active", skyActive);
}

document.addEventListener("pointerdown", (e) => {
  if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
  const target = e.target;
  if (target && target.closest && target.closest(
    "button, a, input, textarea, .top-bar, .sanctuary-hud, .poster-modal, .star-card-backdrop, .astro-node, .pass-wrapper, .envelope-stage, .letter-shell"
  )) {
    return;
  }
  if (worldState.act === 2) {
    spawnMeteor(e.clientX, e.clientY, true);
    audio.playStarChime();
  } else if ((worldState.act === 3 && candleBlown) || sanctuaryMode) {
    if (e.pointerType === "touch") e.preventDefault();
    launchFirework(e.clientX, e.clientY, null, true);
  }
}, { passive: false });

/* ---------------------------------------------------------------------
   五、Act 3 实绘蛋糕精准烛火与青烟 Canvas 引擎
   --------------------------------------------------------------------- */
const candleCanvas = document.getElementById("candle-fx-canvas");
const candleCtx = candleCanvas.getContext("2d");
const candleFX = { lit: true, blowStrength: 0, smoke: [], embers: [], t: 0 };

function spawnCandleSmoke() {
  for (let i = 0; i < 28; i++) {
    candleFX.smoke.push({
      x: 268 + (Math.random() - 0.5) * 6,
      y: 176 - i * 1.5,
      vx: (Math.random() - 0.5) * 14 + 6,
      vy: -28 - Math.random() * 26,
      r: 5 + Math.random() * 7,
      life: -i * 0.042,
      maxLife: 2.2 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2
    });
  }
}

let lastCandleTs = performance.now();
function tickCandle(now) {
  requestAnimationFrame(tickCandle);
  const dt = Math.min(0.05, (now - lastCandleTs) / 1000);
  lastCandleTs = now;
  if (worldState.paused || worldState.act !== 3) return;

  candleFX.t += dt;
  candleCtx.clearRect(0, 0, 536, 536);

  const bx = 268, by = 181;

  if (candleFX.lit) {
    const sway = Math.sin(candleFX.t * 6.4) * 2.8 + Math.sin(candleFX.t * 15.2) * 1.2;
    const lean = candleFX.blowStrength * 30 + sway * (1 + candleFX.blowStrength * 1.7);
    const hScale = Math.max(0.3, 1 - candleFX.blowStrength * 0.54) * (0.96 + 0.05 * Math.sin(candleFX.t * 11.4));
    const wScale = Math.max(0.54, 1 - candleFX.blowStrength * 0.36);

    candleCtx.save();
    candleCtx.translate(bx, by);

    const glowR = 104 * hScale;
    const rad = candleCtx.createRadialGradient(lean * 0.4, -26 * hScale, 5, lean * 0.4, -26 * hScale, glowR);
    rad.addColorStop(0, "rgba(255, 230, 158, 0.66)");
    rad.addColorStop(0.42, "rgba(246, 172, 86, 0.24)");
    rad.addColorStop(1, "rgba(246, 172, 86, 0)");
    candleCtx.fillStyle = rad;
    candleCtx.beginPath();
    candleCtx.arc(lean * 0.4, -26 * hScale, glowR, 0, Math.PI * 2);
    candleCtx.fill();

    const fh = 58 * hScale, fw = 18 * wScale;
    const fg = candleCtx.createLinearGradient(0, 4, lean, -fh);
    fg.addColorStop(0, "rgba(235, 128, 46, 0.94)");
    fg.addColorStop(0.52, "rgba(253, 206, 110, 0.96)");
    fg.addColorStop(1, "rgba(255, 248, 220, 0.88)");
    candleCtx.fillStyle = fg;
    candleCtx.beginPath();
    candleCtx.moveTo(0, 3);
    candleCtx.bezierCurveTo(-fw, -fh * 0.25, -fw * 0.72 + lean * 0.6, -fh * 0.72, lean, -fh);
    candleCtx.bezierCurveTo(fw * 0.72 + lean * 0.6, -fh * 0.72, fw, -fh * 0.25, 0, 3);
    candleCtx.fill();

    const ch = fh * 0.56, cw = fw * 0.46;
    candleCtx.fillStyle = "rgba(255, 254, 246, 0.95)";
    candleCtx.beginPath();
    candleCtx.moveTo(0, -1);
    candleCtx.bezierCurveTo(-cw, -ch * 0.3, -cw * 0.6 + lean * 0.35, -ch * 0.78, lean * 0.45, -ch);
    candleCtx.bezierCurveTo(cw * 0.6 + lean * 0.35, -ch * 0.78, cw, -ch * 0.3, 0, -1);
    candleCtx.fill();

    candleCtx.fillStyle = "rgba(130, 182, 248, 0.54)";
    candleCtx.beginPath();
    candleCtx.ellipse(0, -3, 4.5 * wScale, 5.5 * hScale, 0, 0, Math.PI * 2);
    candleCtx.fill();
    candleCtx.restore();

    if (Math.random() < 0.1) {
      candleFX.embers.push({
        x: bx + (Math.random() - 0.5) * 10,
        y: by - 44,
        vx: (Math.random() - 0.5) * 18 + lean * 0.5,
        vy: -36 - Math.random() * 26,
        life: 0, maxLife: 0.95 + Math.random() * 0.45
      });
    }
  }

  for (let i = candleFX.embers.length - 1; i >= 0; i--) {
    const em = candleFX.embers[i];
    em.life += dt;
    if (em.life >= em.maxLife) { candleFX.embers.splice(i, 1); continue; }
    em.x += em.vx * dt;
    em.y += em.vy * dt;
    const a = 1 - em.life / em.maxLife;
    candleCtx.fillStyle = `rgba(255, 228, 158, ${(a * 0.8).toFixed(3)})`;
    candleCtx.beginPath();
    candleCtx.arc(em.x, em.y, 1.9 * a + 0.5, 0, Math.PI * 2);
    candleCtx.fill();
  }

  for (let i = candleFX.smoke.length - 1; i >= 0; i--) {
    const sm = candleFX.smoke[i];
    sm.life += dt;
    if (sm.life < 0) continue;
    if (sm.life >= sm.maxLife) { candleFX.smoke.splice(i, 1); continue; }
    const p = sm.life / sm.maxLife;
    sm.x += (sm.vx + Math.sin(sm.life * 3.5 + sm.phase) * 18) * dt;
    sm.y += sm.vy * dt;
    const rad = sm.r + p * 24;
    const alpha = (p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8) * 0.28;
    const g = candleCtx.createRadialGradient(sm.x, sm.y, 1, sm.x, sm.y, rad);
    g.addColorStop(0, `rgba(244, 232, 220, ${alpha.toFixed(3)})`);
    g.addColorStop(1, "rgba(244, 232, 220, 0)");
    candleCtx.fillStyle = g;
    candleCtx.beginPath();
    candleCtx.arc(sm.x, sm.y, rad, 0, Math.PI * 2);
    candleCtx.fill();
  }
}

/* ---------------------------------------------------------------------
   六、Act 4 背面：金箔刮刮乐「十九岁好运签」引擎
   --------------------------------------------------------------------- */
const scratchCanvas = document.getElementById("scratch-canvas");
const scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });

const fortuneState = {
  index: 0,
  cleared: false,
  revealedFortune: null,
  scratching: false,
  lastPt: null,
  strokeTicks: 0
};

function loadFortuneContent(idx) {
  const f = CONFIG.fortunes[idx % CONFIG.fortunes.length];
  document.getElementById("fortune-badge").textContent = f.badge;
  document.getElementById("fortune-headline").textContent = f.headline;
  document.getElementById("fortune-desc").textContent = f.desc;
}

function paintGoldFoilSurface() {
  const w = scratchCanvas.width;
  const h = scratchCanvas.height;
  scratchCtx.globalCompositeOperation = "source-over";
  scratchCtx.clearRect(0, 0, w, h);

  // Rich brushed champagne-gold foil gradient
  const grad = scratchCtx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#E3B86A");
  grad.addColorStop(0.28, "#F5D799");
  grad.addColorStop(0.55, "#D9A858");
  grad.addColorStop(0.82, "#F4D594");
  grad.addColorStop(1, "#CFA052");
  scratchCtx.fillStyle = grad;
  scratchCtx.fillRect(0, 0, w, h);

  // Fine metallic brushed luster diagonals
  scratchCtx.save();
  scratchCtx.strokeStyle = "rgba(255, 250, 232, 0.16)";
  scratchCtx.lineWidth = 1.5;
  for (let x = -h; x < w + h; x += 14) {
    scratchCtx.beginPath();
    scratchCtx.moveTo(x, 0);
    scratchCtx.lineTo(x + h * 0.55, h);
    scratchCtx.stroke();
  }
  scratchCtx.restore();

  // Subtle decorative inner gold-foil hairline frame
  scratchCtx.strokeStyle = "rgba(122, 82, 26, 0.34)";
  scratchCtx.lineWidth = 2;
  scratchCtx.strokeRect(14, 14, w - 28, h - 28);

  // Delicate sparkle marks
  scratchCtx.fillStyle = "rgba(255, 252, 240, 0.55)";
  [[74, 62], [526, 68], [88, 252], [510, 246]].forEach(([sx, sy]) => {
    scratchCtx.font = "20px serif";
    scratchCtx.textAlign = "center";
    scratchCtx.fillText("✦", sx, sy);
  });

  // Embossed invitation prompt
  scratchCtx.fillStyle = "#5B3B12";
  scratchCtx.font = "600 28px 'Songti SC', 'STSong', 'Microsoft YaHei', serif";
  scratchCtx.textAlign = "center";
  scratchCtx.fillText("轻轻刮开 · 揭晓 19 岁好运签", w / 2, h / 2 - 4);

  scratchCtx.fillStyle = "rgba(91, 59, 18, 0.72)";
  scratchCtx.font = "500 18px Consolas, monospace";
  scratchCtx.fillText("SCRATCH GOLD FOIL HERE", w / 2, h / 2 + 34);

  scratchCanvas.classList.remove("cleared");
  fortuneState.cleared = false;
  fortuneState.strokeTicks = 0;
  document.getElementById("scratch-status").textContent = "在金箔上轻轻滑动，刮开你的 19 岁好运签";
  document.getElementById("reveal-scratch-btn").style.display = "inline-block";
  document.getElementById("next-fortune-btn").style.display = "none";
}

function getScratchPos(e) {
  const rect = scratchCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * scratchCanvas.width,
    y: ((e.clientY - rect.top) / rect.height) * scratchCanvas.height,
    screenX: e.clientX,
    screenY: e.clientY
  };
}

function eraseFoilStroke(fromPt, toPt) {
  scratchCtx.save();
  scratchCtx.globalCompositeOperation = "destination-out";
  scratchCtx.strokeStyle = "#000000";
  scratchCtx.lineCap = "round";
  scratchCtx.lineJoin = "round";
  scratchCtx.lineWidth = 68;
  scratchCtx.beginPath();
  scratchCtx.moveTo(fromPt.x, fromPt.y);
  scratchCtx.lineTo(toPt.x, toPt.y);
  scratchCtx.stroke();
  scratchCtx.restore();
}

function checkScratchCleared() {
  if (fortuneState.cleared) return;
  const img = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
  let cleared = 0, total = 0;
  // Fast strided alpha sampling
  for (let i = 3; i < img.length; i += 64) {
    total++;
    if (img[i] < 40) cleared++;
  }
  if (cleared / total >= 0.32) {
    completeScratchReveal();
  }
}

function completeScratchReveal() {
  if (fortuneState.cleared) return;
  fortuneState.cleared = true;
  fortuneState.revealedFortune = CONFIG.fortunes[fortuneState.index % CONFIG.fortunes.length];
  scratchCanvas.classList.add("cleared");
  audio.playStarChime(3);

  const rect = document.getElementById("scratch-zone").getBoundingClientRect();
  spawnWishStardust(rect.left + rect.width / 2, rect.top + rect.height / 2, 32, rect.width * 0.75);

  document.getElementById("scratch-status").textContent =
    `已收下「${fortuneState.revealedFortune.badge}」 · 保存纪念卡时会一并记录`;
  document.getElementById("reveal-scratch-btn").style.display = "none";
  document.getElementById("next-fortune-btn").style.display = "inline-block";
}

scratchCanvas.addEventListener("pointerdown", (e) => {
  if (fortuneState.cleared) return;
  e.preventDefault();
  fortuneState.scratching = true;
  const pt = getScratchPos(e);
  fortuneState.lastPt = pt;
  eraseFoilStroke(pt, { x: pt.x + 0.5, y: pt.y + 0.5 });
  try { scratchCanvas.setPointerCapture(e.pointerId); } catch (_) {}
});

scratchCanvas.addEventListener("pointermove", (e) => {
  if (!fortuneState.scratching || fortuneState.cleared) return;
  const pt = getScratchPos(e);
  eraseFoilStroke(fortuneState.lastPt || pt, pt);
  fortuneState.lastPt = pt;
  fortuneState.strokeTicks++;
  if (fortuneState.strokeTicks % 4 === 0) {
    spawnWishStardust(pt.screenX, pt.screenY, 2, 14);
  }
  if (fortuneState.strokeTicks % 7 === 0) {
    checkScratchCleared();
  }
});

const endScratch = () => {
  if (!fortuneState.scratching) return;
  fortuneState.scratching = false;
  fortuneState.lastPt = null;
  checkScratchCleared();
};
scratchCanvas.addEventListener("pointerup", endScratch);
scratchCanvas.addEventListener("pointercancel", endScratch);

document.getElementById("reveal-scratch-btn").addEventListener("click", completeScratchReveal);
document.getElementById("next-fortune-btn").addEventListener("click", () => {
  audio.playSfx("cardFlip", 0.52, 1.04);
  fortuneState.index = (fortuneState.index + 1) % CONFIG.fortunes.length;
  loadFortuneContent(fortuneState.index);
  paintGoldFoilSurface();
  showToast("换了一张新的 19 岁金箔好运签，继续刮开看看吧");
});

/* ---------------------------------------------------------------------
   七、五幕交互导演（3D 票面倾斜 + 星盘 + 蜡烛 + 双面贺卡盖戳翻面）
   --------------------------------------------------------------------- */
const ACT_META = {
  1: "01 · TICKET",
  2: "02 · ASTROLABE",
  3: "03 · FIREWORKS",
  4: "04 · CARD"
};

const visitedActs = new Set([1]);
const litStars = new Set();
let astrolabeCompleted = false;
let pendingCompletePayoff = false;
let cardStamped = false;
let cardFlipped = false;

function showToast(msg, dur = 2600) {
  const el = document.getElementById("soft-toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), dur);
}

// Act 1 Desktop 3D Tilt & Foil Glare Tracking (inspired by Awwwards physical cards)
const passWrap = document.getElementById("pass-wrapper");
const ticketMainEl = document.getElementById("ticket-main");
if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
  passWrap.addEventListener("pointermove", (e) => {
    if (ticketTorn || worldState.act !== 1) return;
    const rect = passWrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ticketMainEl.style.setProperty("--glare-x", `${Math.round((nx + 0.5) * 100)}%`);
    ticketMainEl.style.setProperty("--glare-y", `${Math.round((ny + 0.5) * 100)}%`);
    if (window.gsap) {
      gsap.to(passWrap, { rotateY: nx * 9, rotateX: -ny * 7, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    }
  });
  passWrap.addEventListener("pointerleave", () => {
    if (ticketTorn) return;
    if (window.gsap) {
      gsap.to(passWrap, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power3.out" });
    }
  });
}

function populateAstrolabeDial() {
  const g = document.getElementById("astro-outer-ticks");
  if (!g) return;
  const ns = "http://www.w3.org/2000/svg";
  for (let i = 0; i < 72; i++) {
    const rad = (i * 5 * Math.PI) / 180;
    const major = i % 6 === 0;
    const r1 = major ? 166 : 171;
    const r2 = 176;
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", (200 + Math.cos(rad) * r1).toFixed(1));
    line.setAttribute("y1", (200 + Math.sin(rad) * r1).toFixed(1));
    line.setAttribute("x2", (200 + Math.cos(rad) * r2).toFixed(1));
    line.setAttribute("y2", (200 + Math.sin(rad) * r2).toFixed(1));
    line.setAttribute("stroke", major ? "rgba(246,203,128,0.62)" : "rgba(255,235,206,0.25)");
    line.setAttribute("stroke-width", major ? "1.3" : "0.8");
    g.appendChild(line);
  }
}

function refreshAstrolabeUI() {
  const count = litStars.size;
  const total = CONFIG.starNotes.length;
  let nextIdx = -1;
  for (let i = 0; i < total; i++) {
    if (!litStars.has(CONFIG.starNotes[i].id)) { nextIdx = i; break; }
  }

  document.querySelectorAll(".astro-node").forEach((node) => {
    const idx = Number(node.dataset.idx);
    const id = CONFIG.starNotes[idx].id;
    const isLit = litStars.has(id);
    node.classList.toggle("lit", isLit);
    node.classList.toggle("next-target", !isLit && idx === nextIdx);
  });

  for (let i = 0; i < 4; i++) {
    const arc = document.getElementById(`orbit-arc-${i}`);
    if (arc) arc.classList.toggle("lit", i < count);
  }

  const coreStatus = document.getElementById("core-status");
  const coreSub = document.getElementById("core-sub");
  const coreNum = document.getElementById("core-num");

  if (count < total) {
    coreNum.textContent = "19th";
    coreStatus.textContent = `${count} / ${total} STARS`;
    coreSub.textContent = count === 0 ? "轻触发光星宿" : `还差 ${total - count} 颗连成星轨`;
  } else {
    coreNum.textContent = "12.12✦13";
    coreNum.style.fontSize = "19px";
    coreStatus.textContent = "4 / 4 COMPLETE";
    coreSub.textContent = "双夜星轨已连成";
  }
}

function triggerAstrolabeCompletionPayoff() {
  if (astrolabeCompleted) return;
  astrolabeCompleted = true;
  document.getElementById("astrolabe-stage").classList.add("completed");
  if (panoramaImgEl) panoramaImgEl.classList.add("warm-glow-up");
  audio.playSfx("constellationGlow", 0.58, 1.0);
  triggerGeminidsCascade();

  document.getElementById("act2-title").textContent = "十九岁的双夜星轨已连成";
  document.getElementById("act2-sub").textContent = "双子座流星雨划过回家的冬夜，祝你一路暖暖的";
  document.getElementById("act2-tip").textContent = "四颗星宿全部点亮 · 接下来去吹灭十九岁的蜡烛吧";

  const nextBtn = document.getElementById("to-act-3-btn");
  nextBtn.classList.remove("ghost-pill");
  nextBtn.classList.add("primary-pill");
  document.getElementById("to-act-3-label").textContent = "星轨已连成 · 点亮十九岁的烛光";

  if (window.gsap) {
    gsap.fromTo("#astrolabe-stage", { scale: 0.96 }, { scale: 1.03, duration: 0.55, yoyo: true, repeat: 1, ease: "power2.out" });
    gsap.fromTo(nextBtn, { y: 10, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" });
  }
}

function hydrateConfig() {
  document.getElementById("t-recipient").textContent = CONFIG.recipientName;
  document.getElementById("t-pass-no").textContent = CONFIG.passNo;
  document.getElementById("t-age-badge").textContent = `${CONFIG.ageNumber}TH EDITION`;
  document.getElementById("t-from-name").textContent = CONFIG.fromCity.name;
  document.getElementById("t-from-coord").textContent = CONFIG.fromCity.coord;
  document.getElementById("t-to-name").textContent = CONFIG.toCity.name;
  document.getElementById("t-to-coord").textContent = CONFIG.toCity.coord;
  document.getElementById("env-peek-name").textContent = `致 ${CONFIG.recipientName}`;
  document.getElementById("firework-caption").textContent =
    `${CONFIG.ageNumber} 岁生日快乐，${CONFIG.recipientName} · 轻点夜空可以继续放烟花`;

  document.getElementById("letter-salutation").textContent = CONFIG.letter.salutation;
  const bodyEl = document.getElementById("letter-body");
  bodyEl.innerHTML = "";
  CONFIG.letter.paragraphs.forEach((txt) => {
    const p = document.createElement("p");
    p.className = "letter-para";
    p.textContent = txt;
    bodyEl.appendChild(p);
  });
  document.getElementById("letter-author").textContent = `—— ${CONFIG.letter.signature}`;
  document.getElementById("letter-dateline").textContent = CONFIG.letter.dateLine;

  const host = document.getElementById("astro-nodes-host");
  host.innerHTML = "";
  CONFIG.starNotes.forEach((note, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "astro-node";
    btn.style.left = `${note.leftPct}%`;
    btn.style.top = `${note.topPct}%`;
    btn.dataset.idx = idx;
    btn.innerHTML = `
      <span class="astro-gem" aria-hidden="true">${note.num}</span>
      <span class="astro-tag">${note.shortLabel}</span>
    `;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openStarNote(idx);
    });
    host.appendChild(btn);
  });
  refreshAstrolabeUI();
  loadFortuneContent(0);
  paintGoldFoilSurface();
}

function openStarNote(idx) {
  const note = CONFIG.starNotes[idx];
  if (!note) return;

  const wasNew = !litStars.has(note.id);
  litStars.add(note.id);
  audio.playStarChime(idx);
  spawnMeteor(worldState.w * (0.45 + Math.random() * 0.45), worldState.h * 0.14, true);

  refreshAstrolabeUI();
  if (wasNew && litStars.size === CONFIG.starNotes.length && !astrolabeCompleted) {
    pendingCompletePayoff = true;
  }

  document.getElementById("star-card-tag").textContent = note.tag;
  document.getElementById("star-card-index").textContent = `0${idx + 1} / 0${CONFIG.starNotes.length}`;
  document.getElementById("star-card-title").textContent = note.title;
  document.getElementById("star-card-body").textContent = note.body;
  document.getElementById("star-card-close").textContent =
    litStars.size >= CONFIG.starNotes.length && !astrolabeCompleted
      ? "完成星轨 · 召唤双子座流星雨"
      : (litStars.size >= CONFIG.starNotes.length ? "收进星盘" : "点亮并继续下一颗");

  document.getElementById("star-card-backdrop").classList.add("open");
}

function closeStarNote() {
  document.getElementById("star-card-backdrop").classList.remove("open");
  if (pendingCompletePayoff) {
    pendingCompletePayoff = false;
    setTimeout(triggerAstrolabeCompletionPayoff, 260);
  }
}

document.getElementById("star-card-close").addEventListener("click", closeStarNote);
document.getElementById("star-card-backdrop").addEventListener("click", (e) => {
  if (e.target.id === "star-card-backdrop") closeStarNote();
});

function goToAct(num) {
  if (num < 1 || num > 4) return;
  if (sanctuaryMode) exitSanctuaryMode();
  if (worldState.act === 3 && num !== 3) stopMicBlowDetection();

  worldState.act = num;
  visitedActs.add(num);
  syncSkyInteractionClass();
  resizeWorld();
  threeWorld.targetCamZ = { 1: 120, 2: 96, 3: 108, 4: 116 }[num] || 115;

  document.querySelectorAll(".act").forEach((sec, idx) => {
    sec.classList.toggle("active", idx + 1 === num);
  });

  document.querySelectorAll(".act-dot").forEach((dot) => {
    const dNum = Number(dot.dataset.goto);
    dot.classList.toggle("active", dNum === num);
    dot.classList.toggle("visited", visitedActs.has(dNum) && dNum !== num);
  });
  document.getElementById("act-label").textContent = ACT_META[num];

  if (num === 2) {
    if (window.gsap) {
      gsap.fromTo("#astrolabe-stage", { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.0, ease: "power3.out" });
    }
    setTimeout(() => spawnMeteor(worldState.w * 0.72, worldState.h * 0.14, true), 450);
  }
  if (num === 3 && window.gsap) {
    gsap.fromTo("#wish-stage", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" });
  }
  if (num === 4 && !envelopeOpened) {
    document.getElementById("envelope-stage").classList.remove("hidden-envelope");
    document.getElementById("envelope-3d").classList.remove("opening");
    document.getElementById("letter-shell").classList.remove("open");
  }
}

/* --- ACT 1: Tear Ticket Stub --- */
let ticketTorn = false;
const stubEl = document.getElementById("ticket-stub");

function triggerTearTicket() {
  if (ticketTorn) return;
  ticketTorn = true;
  audio.unlockAndStartAmbient();
  audio.playSfx("paperTear", 0.65, 1.0);
  stubEl.classList.add("torn");
  document.getElementById("entry-whisper").style.opacity = "0";

  const rect = stubEl.getBoundingClientRect();
  spawnWishStardust(rect.left + rect.width * 0.5, rect.top);

  setTimeout(() => {
    audio.playStarChime(0);
    if (window.gsap) {
      gsap.to(passWrap, { y: -42, scale: 0.92, rotateX: 0, rotateY: 0, opacity: 0, duration: 0.72, ease: "power2.inOut" });
    } else {
      passWrap.style.opacity = "0";
    }
  }, 340);
  setTimeout(() => goToAct(2), 920);
}

let dragStartX = null, dragDeltaX = 0;
stubEl.addEventListener("pointerdown", (e) => {
  if (ticketTorn) return;
  dragStartX = e.clientX;
  dragDeltaX = 0;
  stubEl.classList.add("dragging");
  try { stubEl.setPointerCapture(e.pointerId); } catch (_) {}
});
stubEl.addEventListener("pointermove", (e) => {
  if (dragStartX === null || ticketTorn) return;
  dragDeltaX = Math.max(0, e.clientX - dragStartX);
  stubEl.style.transform = `translate(${dragDeltaX * 0.45}px, ${Math.min(28, dragDeltaX * 0.22)}px) rotate(${Math.min(9, dragDeltaX * 0.085)}deg)`;
});
stubEl.addEventListener("pointerup", () => {
  if (dragStartX === null || ticketTorn) return;
  stubEl.classList.remove("dragging");
  stubEl.style.transform = "";
  if (dragDeltaX < 14 || dragDeltaX > 44) triggerTearTicket();
  dragStartX = null;
});
stubEl.addEventListener("pointercancel", () => {
  stubEl.classList.remove("dragging");
  stubEl.style.transform = "";
  dragStartX = null;
});
stubEl.addEventListener("click", () => { if (!ticketTorn) triggerTearTicket(); });
stubEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerTearTicket(); }
});

document.getElementById("to-act-3-btn").addEventListener("click", () => {
  audio.playStarChime(2);
  goToAct(3);
});

/* --- ACT 3: Hold-to-Blow (Both Button AND Direct Cake Press!) + Mic --- */
const holdBtn = document.getElementById("hold-blow-btn");
const cakeSceneEl = document.getElementById("cake-scene");
const holdFill = document.getElementById("hold-fill");
const holdLabel = document.getElementById("hold-blow-label");
let holdAnim = null, holding = false, holdStart = 0;
const HOLD_DURATION = 1100;

function updateHoldProgress() {
  if (!holding || candleBlown) return;
  const pct = Math.min(1, (performance.now() - holdStart) / HOLD_DURATION);
  holdFill.style.width = `${(pct * 100).toFixed(1)}%`;
  candleFX.blowStrength = pct;
  if (pct >= 1) {
    holding = false;
    snuffCandleAndCelebrate();
  } else {
    holdAnim = requestAnimationFrame(updateHoldProgress);
  }
}

function beginHoldBlow(e) {
  if (candleBlown) return;
  e.preventDefault();
  holding = true;
  holdStart = performance.now();
  holdLabel.textContent = "轻轻吹气中……";
  holdAnim = requestAnimationFrame(updateHoldProgress);
}

function cancelHoldBlow() {
  if (!holding || candleBlown) return;
  holding = false;
  cancelAnimationFrame(holdAnim);
  holdFill.style.width = "0%";
  candleFX.blowStrength = 0;
  holdLabel.textContent = "长按这里 · 吹灭蜡烛";
}

[holdBtn, cakeSceneEl].forEach((el) => {
  el.addEventListener("pointerdown", beginHoldBlow);
  el.addEventListener("pointerup", cancelHoldBlow);
  el.addEventListener("pointerleave", cancelHoldBlow);
  el.addEventListener("pointercancel", cancelHoldBlow);
});

let micStream = null, micAudioCtx = null, micAnalyser = null, micRaf = null, micActive = false;

async function startMicBlowDetection() {
  if (candleBlown || micActive) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("当前浏览器不支持麦克风，直接长按蜡烛或按钮一样可以吹灭");
    return;
  }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      video: false
    });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    micAudioCtx = new AudioCtx();
    const src = micAudioCtx.createMediaStreamSource(micStream);
    micAnalyser = micAudioCtx.createAnalyser();
    micAnalyser.fftSize = 256;
    src.connect(micAnalyser);

    micActive = true;
    document.getElementById("mic-toggle-btn").style.display = "none";
    document.getElementById("mic-meter").classList.add("active");

    const data = new Uint8Array(micAnalyser.frequencyBinCount);
    let baseline = 0, samples = 0, blowEnergy = 0;

    const pollMic = () => {
      if (!micActive || candleBlown) return;
      micAnalyser.getByteFrequencyData(data);
      let sum = 0;
      const bins = Math.min(48, data.length);
      for (let i = 1; i < bins; i++) sum += data[i];
      const avg = sum / bins;
      if (samples < 16) {
        baseline = (baseline * samples + avg) / (samples + 1);
        samples++;
      } else {
        const delta = Math.max(0, avg - baseline - 14);
        const norm = Math.min(1, delta / 46);
        blowEnergy = norm > 0.25 ? Math.min(1, blowEnergy + 0.055 * norm + 0.018) : Math.max(0, blowEnergy - 0.03);
        candleFX.blowStrength = Math.max(candleFX.blowStrength, blowEnergy);
        document.getElementById("mic-bar-fill").style.width = `${Math.round(blowEnergy * 100)}%`;
        if (blowEnergy >= 0.98) {
          stopMicBlowDetection();
          snuffCandleAndCelebrate();
          return;
        }
      }
      micRaf = requestAnimationFrame(pollMic);
    };
    micRaf = requestAnimationFrame(pollMic);
  } catch (_) {
    stopMicBlowDetection();
    showToast("未开启麦克风权限，直接长按蜡烛或按钮吹灭也很棒");
  }
}

function stopMicBlowDetection() {
  micActive = false;
  if (micRaf) { cancelAnimationFrame(micRaf); micRaf = null; }
  if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
  if (micAudioCtx) { micAudioCtx.close().catch(() => {}); micAudioCtx = null; }
  document.getElementById("mic-meter").classList.remove("active");
}

document.getElementById("mic-toggle-btn").addEventListener("click", startMicBlowDetection);

function snuffCandleAndCelebrate() {
  if (candleBlown) return;
  candleBlown = true;
  if (document.activeElement && typeof document.activeElement.blur === "function") {
    document.activeElement.blur();
  }
  stopMicBlowDetection();
  candleFX.lit = false;
  candleFX.blowStrength = 0;
  syncSkyInteractionClass();
  resizeWorld();

  audio.playSfx("candleBlow", 0.58, 1.0);
  spawnCandleSmoke();
  cakeSceneEl.classList.add("blown");

  const wishBox = document.getElementById("wish-input-box");
  const wishVal = document.getElementById("wish-input").value.trim();
  const rect = wishBox.getBoundingClientRect();
  spawnWishStardust(rect.left + rect.width / 2, rect.top + rect.height / 2);
  wishBox.classList.add("dissolved");
  document.getElementById("blow-controls").classList.add("hidden");
  document.getElementById("wish-stage").classList.add("celebrating");

  document.getElementById("act3-kicker").textContent = "HAPPY 19TH BIRTHDAY · 2026";
  document.getElementById("act3-title").textContent =
    wishVal ? "愿望已随星尘升空" : "十九岁生日快乐，愿所有心愿都成真";
  document.getElementById("act3-sub").textContent = "听着八音盒，轻点夜空任意处放烟花吧";

  setTimeout(() => {
    audio.switchToBirthdayBox();
    const { w, h } = worldState;
    const salvo = [
      [0,    w * 0.50, h * 0.23, 0],
      [580,  w * 0.25, h * 0.29, 1],
      [1150, w * 0.75, h * 0.26, 2],
      [1820, w * 0.36, h * 0.21, 3],
      [2520, w * 0.64, h * 0.30, 0],
      [3260, w * 0.50, h * 0.20, 1],
      [4020, w * 0.26, h * 0.27, 2],
      [4800, w * 0.74, h * 0.25, 3]
    ];
    salvo.forEach(([delay, tx, ty, theme]) => {
      setTimeout(() => {
        if (worldState.act === 3 || sanctuaryMode) launchFirework(tx, ty, theme);
      }, delay);
    });
  }, 420);

  const afterbar = document.getElementById("firework-afterbar");
  afterbar.classList.add("visible");
  setTimeout(() => afterbar.classList.add("shown"), 1800);
}

document.getElementById("to-act-4-btn").addEventListener("click", () => {
  audio.playStarChime(3);
  goToAct(4);
});

/* --- ACT 4: Envelope + Interactive Ink Postmark Stamp + 3D Flip --- */
let envelopeOpened = false;
let letterTimers = [];

function revealAllLetterImmediately() {
  letterTimers.forEach(clearTimeout);
  letterTimers = [];
  document.querySelectorAll(".letter-para").forEach((p) => p.classList.add("revealed"));
  document.getElementById("letter-signoff").classList.add("revealed");
  document.getElementById("final-actions").classList.add("visible");
}

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  audio.playSfx("envelopeOpen", 0.65, 1.0);
  document.getElementById("envelope-3d").classList.add("opening");

  setTimeout(() => {
    document.getElementById("envelope-stage").classList.add("hidden-envelope");
    document.getElementById("letter-shell").classList.add("open");
    const paras = document.querySelectorAll(".letter-para");
    paras.forEach((p, idx) => {
      letterTimers.push(setTimeout(() => p.classList.add("revealed"), 240 + idx * 580));
    });
    letterTimers.push(setTimeout(() => {
      document.getElementById("letter-signoff").classList.add("revealed");
      document.getElementById("final-actions").classList.add("visible");
    }, 340 + paras.length * 580));
  }, 900);
}

document.getElementById("envelope-3d").addEventListener("click", openEnvelope);
document.getElementById("envelope-3d").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

document.getElementById("letter-paper").addEventListener("click", (e) => {
  if (e.target.closest("#stamp-pad") || e.target.closest("#flip-to-back-btn")) return;
  revealAllLetterImmediately();
});

// Interactive Wooden Postmark Ink Stamp
document.getElementById("stamp-pad").addEventListener("click", (e) => {
  e.stopPropagation();
  if (cardStamped) return;
  cardStamped = true;
  audio.playSfx("stampThud", 0.72, 1.0);
  const pad = document.getElementById("stamp-pad");
  pad.classList.add("stamped");
  if (window.gsap) {
    gsap.fromTo("#postmark-ink",
      { scale: 1.75, opacity: 0, rotation: -20 },
      { scale: 1, opacity: 0.92, rotation: -12, duration: 0.36, ease: "back.out(2.2)" }
    );
    gsap.fromTo("#letter-paper", { scale: 1 }, { scale: 0.988, duration: 0.08, yoyo: true, repeat: 1 });
  }
  showToast("已盖上 19 岁归家纪念邮戳");
});

// 3D Card Flip Front <-> Back
function setCardFlipped(flip) {
  cardFlipped = flip;
  audio.playSfx("cardFlip", 0.58, flip ? 1.0 : 0.94);
  document.getElementById("card-3d-inner").classList.toggle("flipped", flip);
}

document.getElementById("flip-to-back-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  revealAllLetterImmediately();
  setCardFlipped(true);
});

document.getElementById("flip-to-front-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  setCardFlipped(false);
});

/* --- ACT 5: Sanctuary Mode & Full Replay --- */
function enterSanctuaryMode() {
  sanctuaryMode = true;
  syncSkyInteractionClass();
  document.getElementById("top-bar").classList.add("hidden-chrome");
  document.getElementById("act-4").classList.remove("active");
  document.getElementById("sanctuary-hud").classList.add("active");
  resizeWorld();
  launchFirework(worldState.w * 0.5, worldState.h * 0.22, 0);
  setTimeout(() => launchFirework(worldState.w * 0.28, worldState.h * 0.27, 1), 650);
}

function exitSanctuaryMode() {
  sanctuaryMode = false;
  syncSkyInteractionClass();
  document.getElementById("top-bar").classList.remove("hidden-chrome");
  document.getElementById("sanctuary-hud").classList.remove("active");
  document.getElementById("act-4").classList.add("active");
}

document.getElementById("sanctuary-btn").addEventListener("click", enterSanctuaryMode);
document.getElementById("exit-sanctuary-btn").addEventListener("click", exitSanctuaryMode);

function resetFullExperience() {
  audio.returnToAmbient();
  stopMicBlowDetection();
  letterTimers.forEach(clearTimeout);
  letterTimers = [];

  ticketTorn = false;
  stubEl.classList.remove("torn");
  if (window.gsap) gsap.set(passWrap, { clearProps: "all" });
  else passWrap.style.opacity = "1";
  document.getElementById("entry-whisper").style.opacity = "1";

  litStars.clear();
  astrolabeCompleted = false;
  pendingCompletePayoff = false;
  document.getElementById("astrolabe-stage").classList.remove("completed");
  if (panoramaImgEl) panoramaImgEl.classList.remove("warm-glow-up");
  document.getElementById("core-num").style.fontSize = "";
  document.getElementById("act2-title").textContent = "点亮 4 颗星，连成十九岁星轨";
  document.getElementById("act2-sub").textContent = "依次轻触发光星宿，集齐后召唤双子座流星雨";
  document.getElementById("act2-tip").textContent = "提示：也可以轻点星盘外的夜空唤出流星";
  const nextBtn = document.getElementById("to-act-3-btn");
  nextBtn.classList.remove("primary-pill");
  nextBtn.classList.add("ghost-pill");
  document.getElementById("to-act-3-label").textContent = "先去点亮十九岁的烛光";
  refreshAstrolabeUI();

  candleBlown = false;
  candleFX.lit = true;
  candleFX.blowStrength = 0;
  candleFX.smoke = [];
  cakeSceneEl.classList.remove("blown");
  document.getElementById("wish-input").value = "";
  document.getElementById("wish-input-box").classList.remove("dissolved");
  document.getElementById("blow-controls").classList.remove("hidden");
  document.getElementById("mic-toggle-btn").style.display = "inline-block";
  document.getElementById("hold-fill").style.width = "0%";
  document.getElementById("hold-blow-label").textContent = "长按这里 · 吹灭蜡烛";
  document.getElementById("wish-stage").classList.remove("celebrating");
  document.getElementById("act3-kicker").textContent = "ACT III · MAKE A WARM WISH · 19TH";
  document.getElementById("act3-title").textContent = "许个愿，吹灭十九岁的蜡烛吧";
  document.getElementById("act3-sub").textContent = "长按蜡烛或下方按钮，也可以试试对着麦克风轻吹一口气";
  document.getElementById("firework-afterbar").classList.remove("shown", "visible");

  // Reset Act 4 envelope, stamp, 3D flip & scratch fortune
  envelopeOpened = false;
  cardStamped = false;
  cardFlipped = false;
  fortuneState.index = 0;
  fortuneState.revealedFortune = null;
  document.getElementById("card-3d-inner").classList.remove("flipped");
  document.getElementById("stamp-pad").classList.remove("stamped");
  if (window.gsap) gsap.set("#postmark-ink", { clearProps: "all" });
  loadFortuneContent(0);
  paintGoldFoilSurface();
  document.getElementById("envelope-stage").classList.remove("hidden-envelope");
  document.getElementById("envelope-3d").classList.remove("opening");
  document.getElementById("letter-shell").classList.remove("open");
  document.querySelectorAll(".letter-para").forEach((p) => p.classList.remove("revealed"));
  document.getElementById("letter-signoff").classList.remove("revealed");
  document.getElementById("final-actions").classList.remove("visible");

  goToAct(1);
}

document.getElementById("replay-btn").addEventListener("click", resetFullExperience);

document.querySelectorAll(".act-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    const target = Number(dot.dataset.goto);
    if (target === 1 && ticketTorn) {
      stubEl.classList.remove("torn");
      if (window.gsap) gsap.set(passWrap, { clearProps: "all" });
      document.getElementById("entry-whisper").style.opacity = "1";
      ticketTorn = false;
    }
    goToAct(target);
  });
});

document.getElementById("sound-btn").addEventListener("click", () => audio.toggle());

/* ---------------------------------------------------------------------
   八、1080 × 1920 暖冬归家纪念明信片生成器（同步带入已盖邮戳与已刮好运签！）
   --------------------------------------------------------------------- */
let cachedPosterUrl = "";

function drawPosterToCanvas(useArtwork) {
  const W = 1080, H = 1920;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");

  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#131122");
  bg.addColorStop(0.55, "#231B30");
  bg.addColorStop(1, "#181220");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  const pan = document.getElementById("panorama-img");
  if (useArtwork && pan && pan.complete && pan.naturalWidth > 0) {
    const targetH = 1360;
    const scale = Math.max(W / pan.naturalWidth, targetH / pan.naturalHeight);
    const dw = pan.naturalWidth * scale;
    const dh = pan.naturalHeight * scale;
    g.drawImage(pan, (W - dw) * 0.5, targetH - dh, dw, dh);

    const fadeTop = g.createLinearGradient(0, 0, 0, 320);
    fadeTop.addColorStop(0, "rgba(19, 17, 34, 0.8)");
    fadeTop.addColorStop(1, "rgba(19, 17, 34, 0)");
    g.fillStyle = fadeTop;
    g.fillRect(0, 0, W, 320);

    const fadeBot = g.createLinearGradient(0, 1140, 0, 1380);
    fadeBot.addColorStop(0, "rgba(24, 18, 32, 0)");
    fadeBot.addColorStop(1, "#181220");
    g.fillStyle = fadeBot;
    g.fillRect(0, 1140, W, 240);
  }

  g.strokeStyle = "rgba(246, 203, 128, 0.36)";
  g.lineWidth = 2;
  g.strokeRect(40, 40, W - 80, H - 80);

  g.fillStyle = "#F6CB80";
  g.font = "500 22px Consolas, monospace";
  g.textAlign = "center";
  g.fillText("HOMECOMING KEEPSAKE  ·  GEMINIDS 2026  ·  NO.13", W / 2, 112);

  let seed = 20261213;
  const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  for (let i = 0; i < 150; i++) {
    const sx = 64 + rand() * (W - 128);
    const sy = 148 + rand() * 680;
    const sr = rand() < 0.14 ? 2.4 + rand() * 1.4 : 0.9 + rand() * 1.2;
    const sa = 0.25 + rand() * 0.72;
    g.fillStyle = rand() > 0.4 ? `rgba(248,214,148,${sa})` : `rgba(255,244,230,${sa})`;
    g.beginPath();
    g.arc(sx, sy, sr, 0, Math.PI * 2);
    g.fill();
  }

  // Warm crescent moon
  g.save();
  const mx = 860, my = 275, mr = 44;
  const mh = g.createRadialGradient(mx, my, 16, mx, my, mr * 4.2);
  mh.addColorStop(0, "rgba(255,236,204,0.28)");
  mh.addColorStop(1, "rgba(255,236,204,0)");
  g.fillStyle = mh;
  g.beginPath();
  g.arc(mx, my, mr * 4.2, 0, Math.PI * 2);
  g.fill();
  g.translate(mx, my);
  g.rotate(-0.32);
  g.beginPath();
  g.arc(0, 0, mr, -Math.PI / 2, Math.PI / 2, false);
  g.ellipse(0, 0, mr * 0.64, mr, 0, Math.PI / 2, -Math.PI / 2, true);
  g.closePath();
  g.fillStyle = "#FFF5E0";
  g.fill();
  g.restore();

  // Golden meteors
  const meteors = [
    [720, 235, 460, 395, 3.2],
    [435, 285, 225, 420, 2.4],
    [905, 445, 700, 580, 2.2]
  ];
  for (const [x1, y1, x2, y2, lw] of meteors) {
    const mg = g.createLinearGradient(x2, y2, x1, y1);
    mg.addColorStop(0, "rgba(255,250,236,0.96)");
    mg.addColorStop(0.35, "rgba(246,203,128,0.55)");
    mg.addColorStop(1, "rgba(246,203,128,0)");
    g.strokeStyle = mg;
    g.lineWidth = lw;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
    g.fillStyle = "#FFFDF6";
    g.beginPath();
    g.arc(x2, y2, lw + 0.8, 0, Math.PI * 2);
    g.fill();
  }

  // Warm champagne & peach fireworks
  const drawBloom = (cx, cy, radius, color, rays) => {
    const fh = g.createRadialGradient(cx, cy, 8, cx, cy, radius * 1.45);
    fh.addColorStop(0, "rgba(246,203,128,0.28)");
    fh.addColorStop(1, "rgba(246,203,128,0)");
    g.fillStyle = fh;
    g.beginPath();
    g.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
    g.fill();
    for (let i = 0; i < rays; i++) {
      const ang = (Math.PI * 2 * i) / rays;
      const len = radius * (0.68 + rand() * 0.42);
      const ex = cx + Math.cos(ang) * len;
      const ey = cy + Math.sin(ang) * len + 22;
      const rg = g.createLinearGradient(cx, cy, ex, ey);
      rg.addColorStop(0, "rgba(255,250,235,0.14)");
      rg.addColorStop(0.68, color);
      rg.addColorStop(1, "rgba(255,250,240,0.94)");
      g.strokeStyle = rg;
      g.lineWidth = 2.1;
      g.beginPath();
      g.moveTo(cx, cy);
      g.quadraticCurveTo(cx + Math.cos(ang) * len * 0.55, cy + Math.sin(ang) * len * 0.45, ex, ey);
      g.stroke();
      g.fillStyle = "#FFF9EA";
      g.beginPath();
      g.arc(ex, ey, 2.5, 0, Math.PI * 2);
      g.fill();
    }
  };
  drawBloom(345, 535, 170, "rgba(248, 206, 130, 0.9)", 46);
  drawBloom(735, 640, 128, "rgba(240, 168, 142, 0.85)", 34);

  // Bottom Warm Ivory Ticket Card
  const cardX = 92, cardY = 1235, cardW = W - 184, cardH = 565;
  g.save();
  g.fillStyle = "#F7F1E5";
  g.beginPath();
  g.roundRect(cardX, cardY, cardW, cardH, 24);
  g.fill();
  g.strokeStyle = "rgba(184, 136, 68, 0.56)";
  g.lineWidth = 2;
  g.stroke();

  g.strokeStyle = "rgba(166, 117, 50, 0.26)";
  g.lineWidth = 1.5;
  g.strokeRect(cardX + 22, cardY + 22, cardW - 44, cardH - 44);

  const cam = document.querySelector(".letter-camellia");
  if (useArtwork && cam && cam.complete && cam.naturalWidth > 0) {
    g.save();
    g.globalAlpha = 0.86;
    g.drawImage(cam, cardX + cardW - 188, cardY + 306, 128, 128);
    g.restore();
  }

  // If user stamped the wooden postmark on the card, stamp it onto the poster too!
  if (cardStamped) {
    g.save();
    g.translate(cardX + cardW - 220, cardY + 155);
    g.rotate(-0.2);
    g.strokeStyle = "rgba(178, 68, 52, 0.78)";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, 0, 56, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 1.4;
    g.beginPath();
    g.arc(0, 0, 48, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "rgba(172, 62, 46, 0.86)";
    g.textAlign = "center";
    g.font = "600 13px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    g.fillText("武汉 → 萍乡", 0, -20);
    g.font = "700 28px Georgia, serif";
    g.fillText("19TH", 0, 10);
    g.font = "500 12px Consolas, monospace";
    g.fillText("2026.12.12-13", 0, 29);
    g.restore();
  }

  g.textAlign = "left";
  g.fillStyle = "#A67532";
  g.font = "600 22px Consolas, monospace";
  g.fillText("HOMECOMING PASS · NO.13", cardX + 54, cardY + 80);
  g.textAlign = "right";
  g.fillText("19TH BIRTHDAY · 2007—2026", cardX + cardW - 54, cardY + 80);

  g.textAlign = "left";
  g.fillStyle = "#211915";
  g.font = "600 72px 'Songti SC', 'STSong', 'SimSun', serif";
  g.fillText(CONFIG.recipientName, cardX + 54, cardY + 184);

  g.textAlign = "right";
  g.fillStyle = "#A67532";
  g.font = "italic 52px Georgia, serif";
  g.fillText("19th", cardX + cardW - 54, cardY + 178);

  g.strokeStyle = "rgba(44, 35, 30, 0.14)";
  g.beginPath();
  g.moveTo(cardX + 54, cardY + 220);
  g.lineTo(cardX + cardW - 54, cardY + 220);
  g.stroke();

  g.textAlign = "left";
  g.fillStyle = "#726358";
  g.font = "500 20px Consolas, monospace";
  g.fillText("DUAL NIGHTS VALID", cardX + 54, cardY + 266);
  g.fillStyle = "#3A251B";
  g.font = "600 27px 'PingFang SC', 'Microsoft YaHei', sans-serif";
  g.fillText(`${CONFIG.lunarDateText}  /  ${CONFIG.solarDateText}`, cardX + 54, cardY + 308);

  g.fillStyle = "#726358";
  g.font = "500 20px Consolas, monospace";
  g.fillText("HOME ROUTE", cardX + 54, cardY + 360);
  g.fillStyle = "#2C231E";
  g.font = "500 25px 'PingFang SC', 'Microsoft YaHei', sans-serif";
  g.fillText(`${CONFIG.fromCity.name} (${CONFIG.fromCity.coord})   ✦   ${CONFIG.toCity.name} (${CONFIG.toCity.coord})`, cardX + 54, cardY + 400);

  g.save();
  g.setLineDash([8, 8]);
  g.strokeStyle = "rgba(114, 99, 88, 0.34)";
  g.beginPath();
  g.moveTo(cardX + 54, cardY + 438);
  g.lineTo(cardX + cardW - 54, cardY + 438);
  g.stroke();
  g.restore();

  // Show her revealed lucky fortune if she scratched one, otherwise default warm blessing
  const footerLine = fortuneState.revealedFortune
    ? `【${fortuneState.revealedFortune.badge}】${fortuneState.revealedFortune.headline}`
    : CONFIG.posterBlessing;
  g.fillStyle = "#3A2F28";
  g.font = "500 25px 'Songti SC', 'STSong', 'SimSun', serif";
  g.fillText(footerLine, cardX + 54, cardY + 486);

  g.textAlign = "right";
  g.fillStyle = "#9A6F36";
  g.font = "500 22px 'Songti SC', 'STSong', serif";
  g.fillText(`—— ${CONFIG.letter.signature}`, cardX + cardW - 54, cardY + 522);
  g.restore();

  g.textAlign = "center";
  g.fillStyle = "rgba(244, 224, 202, 0.62)";
  g.font = "400 20px Consolas, monospace";
  g.fillText("DEC 12–13, 2026  ·  WARM WINTER HOMECOMING", W / 2, 1848);

  return c.toDataURL("image/png");
}

function generateKeepsakePoster() {
  try {
    cachedPosterUrl = drawPosterToCanvas(true);
  } catch (_) {
    cachedPosterUrl = drawPosterToCanvas(false);
  }
  return cachedPosterUrl;
}

document.getElementById("open-poster-btn").addEventListener("click", () => {
  const url = generateKeepsakePoster();
  document.getElementById("poster-preview-img").src = url;
  document.getElementById("poster-modal").classList.add("open");
});
document.getElementById("close-poster-btn").addEventListener("click", () => {
  document.getElementById("poster-modal").classList.remove("open");
});
document.getElementById("poster-modal").addEventListener("click", (e) => {
  if (e.target.id === "poster-modal") document.getElementById("poster-modal").classList.remove("open");
});
document.getElementById("download-poster-btn").addEventListener("click", () => {
  if (!cachedPosterUrl) generateKeepsakePoster();
  const a = document.createElement("a");
  a.href = cachedPosterUrl;
  a.download = `${CONFIG.recipientName}_19岁归家观星纪念卡_2026.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast("纪念卡已开始保存（微信内也可直接长按图片保存）");
});

/* ---------------------------------------------------------------------
   九、生命周期与启动
   --------------------------------------------------------------------- */
document.addEventListener("visibilitychange", () => {
  worldState.paused = document.hidden;
  if (!document.hidden) {
    lastWorldTs = performance.now();
    lastCandleTs = performance.now();
  }
  audio.onVisibilityChange(document.hidden);
});

window.addEventListener("resize", resizeWorld);
window.addEventListener("orientationchange", () => setTimeout(resizeWorld, 200));
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", resizeWorld);
}

populateAstrolabeDial();
hydrateConfig();
initThreeWorld();
resizeWorld();
if (window.gsap) {
  gsap.from("#pass-wrapper", { y: 24, opacity: 0, scale: 0.96, duration: 1.05, ease: "power3.out" });
}
requestAnimationFrame(tickWorld);
requestAnimationFrame(tickCandle);
