// Dino: Donanım Peşinde
// Chrome Dino tarzı, eğitsel kelime avı mekanikli retro koşu oyunu.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;
const SCALE = 1.25; // tüm oyun ölçülerinin baz alındığı büyütme faktörü
const GROUND_Y = H - 40 * SCALE;

const questionEl = document.getElementById("question");
const blanksEl = document.getElementById("blanks");
const overlayEl = document.getElementById("overlay");
const overlayTitleEl = document.getElementById("overlay-title");
const overlayTextEl = document.getElementById("overlay-text");
const overlayHintEl = document.getElementById("overlay-hint");
const introEl = document.getElementById("intro");
const startBtnEl = document.getElementById("start-btn");
const endScreenEl = document.getElementById("end-screen");
const endTitleEl = document.getElementById("end-title");
const endSummaryEl = document.getElementById("end-summary");
const endListIcEl = document.getElementById("end-list-ic");
const endListDisEl = document.getElementById("end-list-dis");
const endRestartBtnEl = document.getElementById("end-restart-btn");
const endCardEl = document.getElementById("end-card");
const endCardTitleEl = document.getElementById("end-card-title");
const endCardTextEl = document.getElementById("end-card-text");
const endCardCloseEl = document.getElementById("end-card-close");

// ---------- Kelime / soru bankası ----------
const WORD_BANK = [
  { answer: "RAM", name: "RAM", category: "ic", question: "Bilgisayarın geçici belleğidir, kapanınca verileri silinir.", info: "RAM (Geçici Bellek): İşlemcinin anlık olarak kullandığı verileri tutar. Bilgisayar kapandığında içeriği silinir." },
  { answer: "ANAKART", name: "Anakart", category: "ic", question: "Tüm donanım birimlerinin üzerine takıldığı ana devre kartıdır.", info: "Anakart: İşlemci, bellek ve diğer tüm birimlerin birbirine bağlandığı temel devre kartıdır." },
  { answer: "İŞLEMCİ", name: "İşlemci", category: "ic", question: "Bilgisayarın 'beyni' olarak bilinen, işlemleri yürüten birimdir.", info: "İşlemci (CPU): Komutları işleyip hesaplamaları yürüten, bilgisayarın beyni sayılan birimdir." },
  { answer: "KLAVYE", name: "Klavye", category: "dis", question: "Yazı yazmak için kullanılan giriş birimidir.", info: "Klavye: Harf, sayı ve komutların bilgisayara girilmesini sağlayan giriş birimidir." },
  { answer: "FARE", name: "Fare", category: "dis", question: "İmleci hareket ettirmek için kullanılan giriş birimidir.", info: "Fare (Mouse): Ekrandaki imleci yönetmek ve tıklama yapmak için kullanılan giriş birimidir." },
  { answer: "YAZICI", name: "Yazıcı", category: "dis", question: "Dijital belgeleri kağıda basan çıkış birimidir.", info: "Yazıcı (Printer): Bilgisayardaki belgeleri kağıt üzerine basan bir çıkış birimidir." },
  { answer: "KASA", name: "Kasa", category: "ic", question: "Anakart, güç kaynağı gibi birimleri içinde barındıran kutudur.", info: "Kasa: Bilgisayarın iç bileşenlerini koruyan ve bir arada tutan dış gövdedir." },
  { answer: "MODEM", name: "Modem", category: "dis", question: "İnternete bağlanmayı sağlayan ağ donanımıdır.", info: "Modem: Bilgisayarı internet servis sağlayıcısına bağlayarak ağ erişimi sunan donanımdır." },
  { answer: "HOPARLÖR", name: "Hoparlör", category: "dis", question: "Sesi dışarı veren çıkış birimidir.", info: "Hoparlör: Bilgisayardan gelen ses sinyallerini duyulabilir sese çeviren çıkış birimidir." },
  { answer: "TARAYICI", name: "Tarayıcı", category: "dis", question: "Kağıt belgeleri dijital görüntüye çeviren giriş birimidir.", info: "Tarayıcı (Scanner): Basılı belgeleri veya görselleri dijital ortama aktaran giriş birimidir." },
  { answer: "SABİT DİSK", name: "Sabit Disk", category: "ic", question: "Bilgisayarda kalıcı veri depolamak için kullanılan donanımdır.", info: "Sabit Disk: Program ve dosyaların kalıcı olarak saklandığı, bilgisayar kapansa da içeriği silinmeyen depolama birimidir." },
  { answer: "EKRAN KARTI", name: "Ekran Kartı", category: "ic", question: "Görüntüleri işleyip ekrana aktarılmasını sağlayan donanımdır.", info: "Ekran Kartı (GPU): Görsel verileri işleyerek monitöre aktarılmasını sağlayan, özellikle oyun ve tasarımda performansı belirleyen birimdir." },
  { answer: "GÜÇ KAYNAĞI", name: "Güç Kaynağı", category: "ic", question: "Elektriği bilgisayar parçalarının kullanabileceği güce çeviren donanımdır.", info: "Güç Kaynağı (PSU): Prizden gelen elektriği bilgisayar bileşenlerinin ihtiyaç duyduğu güce dönüştüren birimdir." },
  { answer: "MONİTÖR", name: "Monitör", category: "dis", question: "Bilgisayarın ürettiği görüntüyü gösteren ekran birimidir.", info: "Monitör: Bilgisayarın ürettiği görüntüleri kullanıcıya gösteren çıkış birimidir." },
  { answer: "KULAKLIK", name: "Kulaklık", category: "dis", question: "Sesi yalnızca kullanıcının duyması için kullanılan çıkış birimidir.", info: "Kulaklık: Ses sinyallerini ortama yaymadan doğrudan kullanıcıya ileten çıkış birimidir." },
  { answer: "AĞ KARTI", name: "Ağ Kartı", category: "ic", question: "Bilgisayarı yerel ağa veya internete bağlamayı sağlayan donanımdır.", info: "Ağ Kartı: Bilgisayarın kablolu veya kablosuz ağa bağlanmasını sağlayan donanım birimidir." },
  { answer: "MİKROFON", name: "Mikrofon", category: "dis", question: "Sesi elektrik sinyaline çevirip bilgisayara aktaran giriş birimidir.", info: "Mikrofon: Ses dalgalarını elektrik sinyaline dönüştürüp bilgisayara ileten giriş birimidir." },
];

const TR_ALPHABET = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ";

function trUpper(s) {
  return s.toLocaleUpperCase("tr-TR");
}

// ---------- Ses (Web Audio API) ----------
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}
function beep({ freq = 440, duration = 0.1, type = "square", slideTo = null, gain = 0.15 }) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  if (slideTo !== null) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + duration);
  }
  g.gain.setValueAtTime(gain, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(g);
  g.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}
const sounds = {
  jump: () => beep({ freq: 220, slideTo: 440, duration: 0.12, type: "square" }),
  ding: () => beep({ freq: 880, slideTo: 1320, duration: 0.12, type: "sine", gain: 0.18 }),
  hit: () => beep({ freq: 90, duration: 0.25, type: "sawtooth", gain: 0.25 }),
  heart: () => {
    beep({ freq: 520, slideTo: 780, duration: 0.1, type: "sine", gain: 0.2 });
    setTimeout(() => beep({ freq: 780, slideTo: 1040, duration: 0.12, type: "sine", gain: 0.2 }), 90);
  },
  milestone: () => {
    beep({ freq: 660, duration: 0.1, type: "square", gain: 0.2 });
    setTimeout(() => beep({ freq: 880, duration: 0.1, type: "square", gain: 0.2 }), 110);
    setTimeout(() => beep({ freq: 1320, duration: 0.18, type: "square", gain: 0.2 }), 220);
  },
};

// ---------- Oyun durumu ----------
const state = {
  mode: "intro", // intro | ready | playing | card | end
  wordPool: [], // henüz sorulmamış kavramlar (tekrarsız çekim)
  speed: 6,
  baseSpeed: 5.18 * SCALE,
  score: 0,
  wordsKnown: 0,
  learnedWords: [], // { name, category, info } - tamamlanan kavramlar
  lives: 3,
  maxLives: 5,
  invincibleTimer: 0,
  flashOn: true,
  night: false,
  groundOffset: 0,
  spawnTimer: 0,
  spawnInterval: 90,
  heartTimer: 480,
  obstacles: [],
  letters: [],
  hearts: [],
  word: null, // { answer, question, info, needed: Map<letter,count>, slots: [letter|null] }
};

function initWordPool() {
  state.wordPool = [...WORD_BANK];
  for (let i = state.wordPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.wordPool[i], state.wordPool[j]] = [state.wordPool[j], state.wordPool[i]];
  }
}

function pickWord() {
  const w = state.wordPool.shift();
  const answer = trUpper(w.answer);
  const needed = new Map();
  const slots = new Array(answer.length).fill(null);
  for (let i = 0; i < answer.length; i++) {
    const ch = answer[i];
    if (ch === " ") {
      slots[i] = " "; // kelime arası boşluk, toplanacak harf değil
    } else {
      needed.set(ch, (needed.get(ch) || 0) + 1);
    }
  }
  state.word = {
    answer,
    name: w.name,
    category: w.category,
    question: w.question,
    info: w.info,
    needed,
    slots,
  };
  questionEl.textContent = w.question;
  renderBlanks();
}

function renderBlanks() {
  const { answer, slots } = state.word;
  blanksEl.textContent = slots.map((s, i) => (s ? s : "_")).join(" ");
}

function dismissIntro() {
  if (state.mode !== "intro") return;
  introEl.classList.add("hidden");
  initWordPool();
  pickWord();
  startReady();
}

function startReady() {
  state.mode = "ready";
  state.obstacles = [];
  state.letters = [];
  state.hearts = [];
  state.spawnTimer = state.spawnInterval;
  dino.isJumping = false;
  dino.isDucking = false;
  dino.vy = 0;
  dino.y = GROUND_Y;
  overlayTitleEl.textContent = "Hazır ol!";
  overlayTextEl.textContent = `${state.word.answer.length} harfli bir kelime. Soruyu oku.`;
  overlayHintEl.textContent = "Başlamak için BOŞLUK'a bas";
  overlayEl.classList.remove("hidden");
}

function wordComplete() {
  return state.word.slots.every((s) => s !== null);
}

// ---------- Dino ----------
const dino = {
  x: 50 * SCALE,
  y: GROUND_Y,
  width: 32 * SCALE,
  height: 42 * SCALE,
  duckHeight: 22 * SCALE,
  vy: 0,
  gravity: 0.4 * SCALE,
  jumpStrength: -7.5 * SCALE,
  isJumping: false,
  isDucking: false,
  legPhase: 0,
};

function dinoHeight() {
  return dino.isDucking ? dino.duckHeight : dino.height;
}
function dinoTop() {
  return dino.y - dinoHeight();
}
const HITBOX_MARGIN = 5 * SCALE; // görsel boyuttan biraz küçük, oyuncuya tolerans payı
function dinoRect() {
  return {
    x: dino.x + HITBOX_MARGIN,
    y: dinoTop() + HITBOX_MARGIN,
    w: dino.width - HITBOX_MARGIN * 2,
    h: dinoHeight() - HITBOX_MARGIN * 2,
  };
}

function startJump() {
  if (!dino.isJumping) {
    dino.isJumping = true;
    dino.vy = dino.jumpStrength;
    sounds.jump();
  }
}
function holdJump() {
  // Tuş basılı tutulursa biraz daha yükseğe çıkmasını sağlayan ekstra itki
  if (dino.isJumping && dino.vy < -2 * SCALE) {
    dino.vy -= 0.2 * SCALE;
  }
}

function updateDino(dt) {
  if (dino.isJumping) {
    dino.vy += dino.gravity;
    dino.y += dino.vy;
    if (dino.y >= GROUND_Y) {
      dino.y = GROUND_Y;
      dino.isJumping = false;
      dino.vy = 0;
    }
  }
  dino.legPhase += state.speed * (0.05 / SCALE);
}

// ---------- Engeller ----------
const GROUND_OBSTACLE_TYPES = [
  { label: "RAM", w: 24 * SCALE, h: 28 * SCALE },
  { label: "CPU", w: 26 * SCALE, h: 24 * SCALE },
  { label: "KABLO", w: 26 * SCALE, h: 14 * SCALE },
];
const AIR_OBSTACLE_TYPES = [{ label: "VİRÜS", w: 30 * SCALE, h: 22 * SCALE }];

function spawnGroundObstacle() {
  const t = GROUND_OBSTACLE_TYPES[Math.floor(Math.random() * GROUND_OBSTACLE_TYPES.length)];
  return {
    type: "ground",
    label: t.label,
    x: W + 10 * SCALE,
    y: GROUND_Y - t.h,
    w: t.w,
    h: t.h,
  };
}
function spawnAirObstacle() {
  const t = AIR_OBSTACLE_TYPES[0];
  // Ayakta duran dino'nun baş hizasına yakın durur (çarpar), eğilince ise
  // rahat bir payla temizlenir. Eski konum duck sınırına tam değiyordu;
  // yukarı kaldırıldı ki hem eğilme zorunluluğu netleşsin hem pay artsın.
  const h = 16 * SCALE;
  const y = GROUND_Y - dino.duckHeight - h - 6 * SCALE;
  return {
    type: "air",
    label: t.label,
    x: W + 10 * SCALE,
    y,
    w: t.w,
    h,
  };
}

// ---------- Harfler ----------
function neededLetters() {
  const letters = [];
  for (const [ch, count] of state.word.needed.entries()) {
    if (count > 0) letters.push(ch);
  }
  return letters;
}

function decideLetterChar() {
  const needLetters = neededLetters();
  const wantsCorrect = needLetters.length > 0 && Math.random() < 0.6;
  let ch;
  if (wantsCorrect) {
    ch = needLetters[Math.floor(Math.random() * needLetters.length)];
  } else {
    do {
      ch = TR_ALPHABET[Math.floor(Math.random() * TR_ALPHABET.length)];
    } while (needLetters.includes(ch) && needLetters.length < TR_ALPHABET.length);
  }
  return { ch, isCorrect: needLetters.includes(ch) };
}

function spawnLetter(ch, isCorrect, nearObstacle) {
  // Varsayılan: standartta (zıplamadan) çarpışmayan, nötr bir yükseklik.
  let y = GROUND_Y - 90 * SCALE;
  // Sadece DOĞRU harfler, engeli geçmek için gereken hareketin (zıplama/eğilme)
  // tam içine ödül olarak yerleştirilir. Yanlış harfler asla bu zorunlu
  // yörüngeye konmaz; aksi halde oyuncu engelden kaçarken harfe çarpmak
  // zorunda kalır (haksız, kaçınılmaz çarpışma).
  if (isCorrect && nearObstacle && nearObstacle.type === "ground") {
    // Engelin tam üstünden zıplarken alınabilecek konum.
    y = nearObstacle.y - 55 * SCALE;
  } else if (isCorrect && nearObstacle && nearObstacle.type === "air") {
    // Eğilirken alınabilecek alçak konum.
    y = GROUND_Y - 18 * SCALE;
  }

  return {
    char: ch,
    isCorrect,
    x: W + 10 * SCALE,
    y,
    size: 26 * SCALE,
    collected: false,
  };
}

function trySpawn() {
  state.spawnTimer -= 1;
  if (state.spawnTimer > 0) return;
  state.spawnInterval = Math.max(55, 95 - state.speed * (5 / SCALE));
  state.spawnTimer = state.spawnInterval + Math.random() * 20;

  const spawnObstacle = Math.random() < 0.35;
  if (spawnObstacle) {
    const obs = Math.random() < 0.5 ? spawnGroundObstacle() : spawnAirObstacle();
    state.obstacles.push(obs);
  } else {
    const { ch, isCorrect } = decideLetterChar();
    // Aynı x'e yakın bir engel varsa, doğru harfi onun üstünden geçilebilir
    // konuma yerleştir (bkz. spawnLetter). Yanlış harfler hiçbir engele
    // eşlenmez, böylece her zaman güvenle (zıplamadan/eğilmeden) atlanabilir.
    const last = state.obstacles[state.obstacles.length - 1];
    const near = last && last.x > W - 40 * SCALE ? last : null;
    state.letters.push(spawnLetter(ch, isCorrect, near));
  }
}

// ---------- Kalp (can) ----------
function spawnHeart() {
  return {
    x: W + 10 * SCALE,
    y: GROUND_Y - 50 * SCALE, // koşarken (zıplamadan) alınabilecek yükseklik
    size: 22 * SCALE,
    collected: false,
  };
}

function trySpawnHeart() {
  state.heartTimer -= 1;
  if (state.heartTimer > 0) return;
  state.heartTimer = 480 + Math.random() * 240; // 8-12 sn arası
  if (state.lives < state.maxLives) {
    state.hearts.push(spawnHeart());
  }
}

// ---------- Çarpışma ----------
function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function loseLife() {
  if (state.invincibleTimer > 0) return;
  state.lives -= 1;
  state.invincibleTimer = 60; // ~1 sn @60fps
  sounds.hit();
  if (state.lives <= 0) {
    showEndScreen();
  }
}

function collectCorrectLetter(letter) {
  const need = state.word.needed;
  need.set(letter.char, need.get(letter.char) - 1);
  const slotIndex = state.word.slots.findIndex((s, i) => s === null && state.word.answer[i] === letter.char);
  if (slotIndex !== -1) state.word.slots[slotIndex] = letter.char;
  state.score += 100;
  sounds.ding();
  renderBlanks();
  if (wordComplete()) {
    triggerWordComplete();
  }
}

function triggerWordComplete() {
  state.mode = "card";
  state.wordsKnown += 1;
  state.learnedWords.push({
    name: state.word.name,
    category: state.word.category,
    info: state.word.info,
  });
  sounds.milestone();
  overlayTitleEl.textContent = state.word.answer;
  overlayTextEl.textContent = state.word.info;
  overlayHintEl.textContent =
    state.wordPool.length > 0 ? "Devam etmek için BOŞLUK'a bas" : "Bitiş ekranı için BOŞLUK'a bas";
  overlayEl.classList.remove("hidden");
}

function showEndScreen() {
  state.mode = "end";
  overlayEl.classList.add("hidden");
  const success = state.lives > 0; // can bitmediyse, havuz tükendiği için buradayız
  endTitleEl.textContent = success ? "Tebrikler!" : "Oyun Bitti";
  endSummaryEl.textContent = success
    ? `Tüm donanım kavramlarını öğrendin! Skor: ${Math.floor(state.score)} — Bilinen kavram: ${state.wordsKnown}`
    : `Skor: ${Math.floor(state.score)} — Bilinen kavram: ${state.wordsKnown}`;

  endListIcEl.innerHTML = "";
  endListDisEl.innerHTML = "";
  for (const item of state.learnedWords) {
    const btn = document.createElement("button");
    btn.textContent = item.name;
    btn.addEventListener("click", () => showEndCard(item));
    (item.category === "ic" ? endListIcEl : endListDisEl).appendChild(btn);
  }
  if (state.learnedWords.length === 0) {
    endListIcEl.innerHTML = "<em>—</em>";
    endListDisEl.innerHTML = "<em>—</em>";
  }

  endScreenEl.classList.remove("hidden");
}

function showEndCard(item) {
  endCardTitleEl.textContent = item.name;
  endCardTextEl.textContent = item.info;
  endCardEl.classList.remove("hidden");
}

// ---------- Güncelleme ----------
function update() {
  if (state.mode !== "playing") return;

  state.speed = state.baseSpeed;
  state.score += state.speed * 0.05;

  if (Math.floor(state.score / 500) % 2 === 1) state.night = true;
  else state.night = false;

  updateDino();
  state.groundOffset = (state.groundOffset + state.speed) % (20 * SCALE);

  if (state.invincibleTimer > 0) {
    state.invincibleTimer -= 1;
    state.flashOn = Math.floor(state.invincibleTimer / 6) % 2 === 0;
  } else {
    state.flashOn = true;
  }

  trySpawn();
  trySpawnHeart();

  const dRect = dinoRect();

  for (const obs of state.obstacles) {
    obs.x -= state.speed;
    if (rectsOverlap(dRect, obs) && !obs.hit) {
      obs.hit = true;
      loseLife();
    }
  }
  state.obstacles = state.obstacles.filter((o) => o.x + o.w > -10);

  for (const letter of state.letters) {
    letter.x -= state.speed;
    if (!letter.collected) {
      const lRect = { x: letter.x, y: letter.y, w: letter.size, h: letter.size };
      if (rectsOverlap(dRect, lRect)) {
        letter.collected = true;
        if (letter.isCorrect) {
          collectCorrectLetter(letter);
        } else {
          loseLife();
        }
      }
    }
  }
  state.letters = state.letters.filter((l) => l.x + l.size > -10 && !l.collected);

  for (const heart of state.hearts) {
    heart.x -= state.speed;
    if (!heart.collected) {
      const hRect = { x: heart.x, y: heart.y, w: heart.size, h: heart.size };
      if (rectsOverlap(dRect, hRect)) {
        heart.collected = true;
        if (state.lives < state.maxLives) state.lives += 1;
        sounds.heart();
      }
    }
  }
  state.hearts = state.hearts.filter((h) => h.x + h.size > -10 && !h.collected);
}

// ---------- Çizim ----------
function draw() {
  const bg = state.night ? "#202020" : "#f7f7f7";
  const fg = state.night ? "#e8e8e8" : "#535353";
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = fg;
  ctx.strokeStyle = fg;

  // Zemin
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y + 2 * SCALE);
  ctx.lineTo(W, GROUND_Y + 2 * SCALE);
  ctx.stroke();
  for (let x = -state.groundOffset; x < W; x += 20 * SCALE) {
    ctx.fillRect(x, GROUND_Y + 4 * SCALE, 10 * SCALE, 2 * SCALE);
  }

  drawDino(fg);

  for (const obs of state.obstacles) drawObstacle(obs, fg);
  for (const letter of state.letters) drawLetter(letter, fg);
  for (const heart of state.hearts) drawHeart(heart);

  drawHud(fg);
}

function drawDino(fg) {
  if (state.invincibleTimer > 0 && !state.flashOn) return; // hayalet/yanıp sönme efekti
  const r = dinoRect();
  ctx.fillStyle = fg;
  // Gövde
  ctx.fillRect(r.x, r.y, r.w, r.h - 10 * SCALE);
  // Kafa
  ctx.fillRect(r.x + r.w - 10 * SCALE, r.y - 8 * SCALE, 16 * SCALE, 16 * SCALE);
  // Göz (zıt renk)
  ctx.fillStyle = state.night ? "#202020" : "#f7f7f7";
  ctx.fillRect(r.x + r.w - 4 * SCALE, r.y - 4 * SCALE, 3 * SCALE, 3 * SCALE);
  ctx.fillStyle = fg;
  // Bacaklar (koşu animasyonu)
  const legUp = Math.sin(dino.legPhase) > 0;
  const legY = r.y + r.h - 10 * SCALE;
  if (!dino.isDucking) {
    ctx.fillRect(r.x + 2 * SCALE, legY, 6 * SCALE, legUp ? 10 * SCALE : 6 * SCALE);
    ctx.fillRect(r.x + r.w - 12 * SCALE, legY, 6 * SCALE, legUp ? 6 * SCALE : 10 * SCALE);
  } else {
    ctx.fillRect(r.x + 2 * SCALE, legY, 6 * SCALE, 4 * SCALE);
    ctx.fillRect(r.x + r.w - 12 * SCALE, legY, 6 * SCALE, 4 * SCALE);
  }
  // Kuyruk
  ctx.fillRect(r.x - 8 * SCALE, r.y + 4 * SCALE, 10 * SCALE, 6 * SCALE);
}

function drawObstacle(obs, fg) {
  switch (obs.label) {
    case "RAM":
      drawRamObstacle(obs);
      break;
    case "CPU":
      drawCpuObstacle(obs);
      break;
    case "KABLO":
      drawCableObstacle(obs);
      break;
    case "VİRÜS":
      drawVirusObstacle(obs);
      break;
  }
  ctx.fillStyle = fg;
  ctx.font = `bold ${7 * SCALE}px 'Courier New'`;
  ctx.textAlign = "center";
  ctx.fillText(obs.label, obs.x + obs.w / 2, obs.y - 3 * SCALE);
  ctx.textAlign = "left";
}

function drawRamObstacle(obs) {
  const { x, y, w, h } = obs;
  const pcbH = h * 0.78;
  // PCB gövdesi
  ctx.fillStyle = "#2f6b3a";
  ctx.fillRect(x, y, w, pcbH);
  // Üzerindeki bellek çipleri
  ctx.fillStyle = "#1c1c1c";
  const chipW = w * 0.32;
  const chipH = pcbH * 0.4;
  ctx.fillRect(x + w * 0.12, y + pcbH * 0.18, chipW, chipH);
  ctx.fillRect(x + w * 0.56, y + pcbH * 0.18, chipW, chipH);
  // Altın konnektör şeridi
  const pinY = y + pcbH;
  const pinH = h - pcbH;
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(x, pinY, w, pinH);
  // Bacak ayrımları
  ctx.fillStyle = "#7a5c12";
  const teeth = 6;
  for (let i = 1; i < teeth; i++) {
    const tx = x + (w / teeth) * i;
    ctx.fillRect(tx - 0.5, pinY, 1, pinH);
  }
}

function drawCpuObstacle(obs) {
  const { x, y, w, h } = obs;
  // Seramik/metal gövde
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(x, y, w, h);
  // Yön kertiği
  ctx.fillStyle = "#1f1f1f";
  ctx.fillRect(x, y, w * 0.18, h * 0.18);
  // Isı yayıcı/devre ızgarası
  ctx.strokeStyle = "#777";
  ctx.lineWidth = 1;
  for (let i = 1; i < 3; i++) {
    const gx = x + (w / 3) * i;
    ctx.beginPath();
    ctx.moveTo(gx, y + 2);
    ctx.lineTo(gx, y + h - 2);
    ctx.stroke();
    const gy = y + (h / 3) * i;
    ctx.beginPath();
    ctx.moveTo(x + 2, gy);
    ctx.lineTo(x + w - 2, gy);
    ctx.stroke();
  }
  // Altın pinler
  ctx.fillStyle = "#c9a227";
  const pins = 6;
  const pinW = Math.max(1, w / (pins * 2.2));
  for (let i = 0; i < pins; i++) {
    const px = x + (w / pins) * i + (w / pins - pinW) / 2;
    ctx.fillRect(px, y + h, pinW, h * 0.14);
  }
}

function drawCableObstacle(obs) {
  const { x, y, w, h } = obs;
  // Konnektör blokları
  ctx.fillStyle = "#2a2a2a";
  ctx.fillRect(x, y + h * 0.15, w * 0.12, h * 0.7);
  ctx.fillRect(x + w * 0.88, y + h * 0.15, w * 0.12, h * 0.7);
  // Dolanmış kablo hatları
  const strands = [
    { color: "#b5651d", dir: 1 },
    { color: "#3a3a8a", dir: -1 },
  ];
  for (const strand of strands) {
    ctx.strokeStyle = strand.color;
    ctx.lineWidth = Math.max(1, h * 0.14);
    ctx.beginPath();
    const yMid = y + h * 0.5;
    ctx.moveTo(x + w * 0.12, yMid);
    const segs = 4;
    for (let i = 1; i <= segs; i++) {
      const sx = x + w * 0.12 + (w * 0.76 / segs) * i;
      const wobble = (i % 2 === 0 ? 1 : -1) * strand.dir * h * 0.22;
      ctx.lineTo(sx, yMid + wobble);
    }
    ctx.lineTo(x + w * 0.88, yMid);
    ctx.stroke();
  }
}

function drawVirusObstacle(obs) {
  const { x, y, w, h } = obs;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const r = (Math.min(w, h) / 2) * 0.8;
  // Dikenler
  ctx.strokeStyle = "#5a1f5a";
  ctx.lineWidth = Math.max(1, r * 0.18);
  const spikes = 8;
  for (let i = 0; i < spikes; i++) {
    const ang = ((Math.PI * 2) / spikes) * i;
    const x1 = cx + Math.cos(ang) * r * 0.95;
    const y1 = cy + Math.sin(ang) * r * 0.95;
    const x2 = cx + Math.cos(ang) * r * 1.5;
    const y2 = cy + Math.sin(ang) * r * 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  // Gövde
  ctx.fillStyle = "#7a2d7a";
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Kötücül gözler
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(cx - r * 0.35, cy - r * 0.1, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + r * 0.35, cy - r * 0.1, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.arc(cx - r * 0.35, cy - r * 0.1, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + r * 0.35, cy - r * 0.1, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
}

function drawLetter(letter, fg) {
  ctx.strokeStyle = fg;
  ctx.lineWidth = 2;
  ctx.strokeRect(letter.x, letter.y, letter.size, letter.size);
  ctx.fillStyle = fg;
  ctx.font = `bold ${16 * SCALE}px 'Courier New'`;
  ctx.textAlign = "center";
  ctx.fillText(letter.char, letter.x + letter.size / 2, letter.y + letter.size / 2 + 5 * SCALE);
  ctx.textAlign = "left";
  ctx.lineWidth = 1;
}

function drawHeart(heart) {
  ctx.fillStyle = "#c0392b";
  ctx.font = `bold ${heart.size}px 'Courier New'`;
  ctx.textAlign = "center";
  ctx.fillText("♥", heart.x + heart.size / 2, heart.y + heart.size - 4 * SCALE);
  ctx.textAlign = "left";
}

function drawHud(fg) {
  ctx.fillStyle = fg;
  ctx.font = `bold ${16 * SCALE}px 'Courier New'`;
  ctx.textAlign = "right";
  ctx.fillText(String(Math.floor(state.score)).padStart(5, "0"), W - 10 * SCALE, 24 * SCALE);
  ctx.font = `bold ${11 * SCALE}px 'Courier New'`;
  ctx.fillText(`Bilinen kavram: ${state.wordsKnown}`, W - 10 * SCALE, 40 * SCALE);
  ctx.textAlign = "left";
  ctx.font = `bold ${14 * SCALE}px 'Courier New'`;
  ctx.fillText("♥".repeat(Math.max(0, state.lives)), 10 * SCALE, 24 * SCALE);
}

// ---------- Oyun döngüsü ----------
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function resetGame() {
  state.speed = state.baseSpeed;
  state.score = 0;
  state.wordsKnown = 0;
  state.learnedWords = [];
  state.lives = 3;
  state.invincibleTimer = 0;
  state.night = false;
  state.heartTimer = 480;
  dino.isJumping = false;
  dino.isDucking = false;
  dino.y = GROUND_Y;
  endCardEl.classList.add("hidden");
  endScreenEl.classList.add("hidden");
  initWordPool();
  pickWord();
  startReady();
}

// ---------- Girdi ----------
const keys = { up: false, down: false };

window.addEventListener("keydown", (e) => {
  ensureAudio();
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    if (state.mode === "intro") {
      dismissIntro();
    } else if (state.mode === "playing") {
      startJump();
      keys.up = true;
    } else if (state.mode === "ready") {
      state.mode = "playing";
      overlayEl.classList.add("hidden");
    } else if (state.mode === "card") {
      if (state.wordPool.length > 0) {
        pickWord();
        startReady();
      } else {
        showEndScreen();
      }
    }
  } else if (e.code === "ArrowDown") {
    e.preventDefault();
    if (state.mode === "playing" && !dino.isJumping) {
      dino.isDucking = true;
    } else if (state.mode === "playing" && dino.isJumping) {
      dino.vy += 1.2 * SCALE; // hızlı iniş
    }
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    keys.up = false;
  } else if (e.code === "ArrowDown") {
    dino.isDucking = false;
  }
});

// Zıplama tuşu basılı tutulduğunda ekstra yükseklik
setInterval(() => {
  if (keys.up) holdJump();
}, 16);

endRestartBtnEl.addEventListener("click", () => {
  ensureAudio();
  resetGame();
});
endCardCloseEl.addEventListener("click", () => {
  endCardEl.classList.add("hidden");
});

// ---------- Başlangıç ----------
startBtnEl.addEventListener("click", () => {
  ensureAudio();
  dismissIntro();
});
requestAnimationFrame(loop);
