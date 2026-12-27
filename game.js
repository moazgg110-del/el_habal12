const PUZZLES = [
  // الجزء 1
  { part: "الجزء 1", q: "أيهما أثقل: كيلو حديد أم كيلو قطن؟", hint: "فكر بهدوء ولا تتسرع", visual: "⚖️ 🧲 ☁️", options: ["كيلو حديد", "كيلو قطن", "متساويان", "حسب الجاذبية"], ans: 2, bonus: "نفس الوزن بالضبط!" },
  { part: "الجزء 1", q: "اضغط على أكبر دائرة في المسرح", hint: "ركز على الأحجام", visual: "circles", options: ["اليسرى", "الوسطى", "اليمنى", "لا توجد"], ans: 1, bonus: "خدعة بصرية كلاسيكية" },
  { part: "الجزء 1", q: "كم شهرًا يحتوي على 28 يومًا؟", hint: "خدعة شهيرة", visual: "📅", options: ["شهر واحد", "شهران", "6 أشهر", "كل الشهور"], ans: 3, bonus: "كل الشهور فيها 28 يومًا على الأقل" },
  { part: "الجزء 1", q: "ما الشيء الذي يمشي بلا أرجل ويبكي بلا عيون؟", hint: "ارفع رأسك للسماء", visual: "🌦️", options: ["الساعة", "السحاب", "النهر", "الظل"], ans: 1, bonus: "السحاب!" },
  { part: "الجزء 1", q: "اختر اللون المختلف عن الباقي في المعنى", hint: "ليس لونًا في الحقيقة", visual: "🎨", options: ["أحمر", "أزرق", "أخضر", "ذهب"], ans: 3, bonus: "الذهب معدن/قيمة" },
  // الجزء 2
  { part: "الجزء 2", q: "أين يقع البحر الذي لا ماء فيه؟", hint: "ستراه في الجغرافيا", visual: "🗺️", options: ["في الصحراء", "في الخريطة", "تحت الجليد", "في الفضاء"], ans: 1, bonus: "بحر الخريطة!" },
  { part: "الجزء 2", q: "ما الرقم الذي إذا ضربته في نفسه ثم أضفت 1 يصبح 10؟", hint: "جدول الضرب صديقك", visual: "🔢", options: ["2", "3", "4", "5"], ans: 1, bonus: "3 × 3 + 1 = 10" },
  { part: "الجزء 2", q: "اضغط على الزر الهارب ثم اختر الإجابة الصحيحة", hint: "الزر يحب الحركة", visual: "runner", options: ["تم الإمساك به", "هرب بعيدًا", "نام", "انفجر"], ans: 0, bonus: "سرعة بديهة!" },
  { part: "الجزء 2", q: "كم مرة يمكنك طرح 5 من 25؟", hint: "بعد أول مرة ماذا تصبح؟", visual: "➖", options: ["5 مرات", "4 مرات", "مرة واحدة", "إلى ما لا نهاية"], ans: 2, bonus: "بعدها تطرح من 20!" },
  { part: "الجزء 2", q: "أي كلمة تُنطق خطأ دائمًا؟", hint: "اسأل نفسك الآن", visual: "🗣️", options: ["كلمة خطأ", "كلمة سريع", "كلمة صعب", "كلمة مستحيل"], ans: 0, bonus: "خطأ!" },
  // الجزء 3
  { part: "الجزء 3", q: "إذا كان معك 3 تفاحات وأخذت منها 2، فكم معك؟", hint: "ركز في الضمير", visual: "🍎🍎🍎", options: ["تفاحة واحدة", "تفاحتان", "3 تفاحات", "صفر"], ans: 1, bonus: "أنت الذي أخذتهما!" },
  { part: "الجزء 3", q: "ما اليوم الذي يأتي قبل الخميس بيومين؟", hint: "عد للخلف", visual: "🗓️", options: ["الثلاثاء", "الأربعاء", "الاثنين", "الجمعة"], ans: 0, bonus: "الثلاثاء!" },
  { part: "الجزء 3", q: "أيهما يغلي أسرع: ماء ساخن أم ماء بارد؟", hint: "منطق سريع", visual: "☕🧊", options: ["الساخن", "البارد", "نفس السرعة", "حسب الغلاية"], ans: 0, bonus: "الساخن أقرب للغليان" },
  { part: "الجزء 3", q: "ما الشيء الذي كلما زاد نقص؟", hint: "لا أحد يوقفه", visual: "⏳", options: ["المال", "العمر", "الوقت", "الظل"], ans: 1, bonus: "العمر!" },
  { part: "الجزء 3", q: "اختر الإجابة التي لا تحتوي على حرف الألف", hint: "دقق في الحروف", visual: "🔤", options: ["تفاح", "موز", "رمان", "أناناس"], ans: 1, bonus: "موز!" },
  // الجزء 4
  { part: "الجزء 4", q: "لديك شمعة مشتعلة، دخلت غرفة فيها مصباح زيت وموقد؛ ماذا تشعل أولًا؟", hint: "الأهم قبل كل شيء", visual: "🕯️🪔🔥", options: ["المصباح", "الموقد", "عود الثقاب", "الشمعة"], ans: 2, bonus: "عود الثقاب أو القداحة!" },
  { part: "الجزء 4", q: "ما الرقم التالي في المتتالية: 2، 6، 12، 20، ؟", hint: "الفرق يزيد بمقدار 2", visual: "📈", options: ["28", "30", "32", "36"], ans: 1, bonus: "+4, +6, +8, +10 => 30" },
  { part: "الجزء 4", q: "كم عدد المثلثات الظاهرة في الرمز: 🔺🔻🔺", hint: "عدّها بدقة", visual: "🔺🔻🔺", options: ["2", "3", "4", "6"], ans: 1, bonus: "3 مثلثات" },
  { part: "الجزء 4", q: "ما الشيء الذي له رأس ولا عين له؟", hint: "ستجده في الخياطة أو المسامير", visual: "📌", options: ["الإبرة", "الدبوس", "القلم", "المفتاح"], ans: 1, bonus: "الدبوس!" },
  { part: "الجزء 4", q: "لماذا يرتدي الأخطبوط 3 قلوب؟", hint: "اختبار هبل نهائي", visual: "🐙", options: ["للتفاخر", "لضخ الدم للخياشيم", "لتوفير الكهرباء", "لأنه يحب الرقم 3"], ans: 1, bonus: "معلومة حقيقية وسط الهبل!" }
];

const state = {
  deck: [],
  idx: 0,
  score: 0,
  solved: 0,
  lives: 3,
  sound: true,
  best: Number(localStorage.getItem("habal_mega_best") || 0)
};

let audioCtx = null;
function playTone(freq, duration = 0.14, type = "sine") {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const el = {
  startScreen: document.getElementById("startScreen"),
  gameScreen: document.getElementById("gameScreen"),
  endScreen: document.getElementById("endScreen"),
  aboutModal: document.getElementById("aboutModal"),
  scorePill: document.querySelector("#scorePill span"),
  livesPill: document.querySelector("#livesPill span"),
  bestScoreText: document.getElementById("bestScoreText"),
  stageLabel: document.getElementById("stageLabel"),
  partTag: document.getElementById("partTag"),
  progressFill: document.getElementById("progressFill"),
  questionBox: document.getElementById("questionBox"),
  questionTitle: document.getElementById("questionTitle"),
  questionHint: document.getElementById("questionHint"),
  stageCanvas: document.getElementById("stageCanvas"),
  optionsGrid: document.getElementById("optionsGrid"),
  feedbackBar: document.getElementById("feedbackBar")
};

function updateHud() {
  el.scorePill.textContent = state.score;
  el.livesPill.textContent = "❤️".repeat(Math.max(0, state.lives)) || "💔";
  el.bestScoreText.textContent = state.best;
}

function startGame() {
  state.deck = shuffle(PUZZLES);
  state.idx = 0;
  state.score = 0;
  state.solved = 0;
  state.lives = 3;
  updateHud();
  el.startScreen.classList.add("hidden");
  el.endScreen.classList.add("hidden");
  el.gameScreen.classList.remove("hidden");
  playTone(620, 0.12, "triangle");
  renderStage();
}

function renderStage() {
  if (state.idx >= state.deck.length || state.lives <= 0) {
    finishGame();
    return;
  }
  const p = state.deck[state.idx];
  el.stageLabel.textContent = `المرحلة ${state.idx + 1} / ${state.deck.length}`;
  el.partTag.textContent = p.part;
  el.progressFill.style.width = `${((state.idx + 1) / state.deck.length) * 100}%`;
  el.questionTitle.textContent = p.q;
  el.questionHint.textContent = p.hint;
  el.feedbackBar.textContent = "";

  el.questionBox.classList.remove("pop-in");
  void el.questionBox.offsetWidth;
  el.questionBox.classList.add("pop-in");

  el.stageCanvas.innerHTML = "";
  if (p.visual === "circles") {
    [1, 2, 3].forEach((n) => {
      const d = document.createElement("div");
      d.style.borderRadius = "999px";
      d.style.background = n === 2 ? "#ff006e" : "#3a86ff";
      d.style.width = n === 2 ? "96px" : "48px";
      d.style.height = n === 2 ? "96px" : "48px";
      el.stageCanvas.appendChild(d);
    });
  } else if (p.visual === "runner") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tricky-btn";
    btn.textContent = "امسكني! 🏃";
    btn.addEventListener("mouseenter", () => {
      const dx = (Math.random() - 0.5) * 180;
      const dy = (Math.random() - 0.5) * 40;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("click", () => {
      state.score += 15;
      updateHud();
      playTone(880, 0.14, "sine");
      el.feedbackBar.textContent = "صدته! +15 نقطة إضافية";
    });
    el.stageCanvas.appendChild(btn);
  } else {
    el.stageCanvas.textContent = p.visual;
  }

  el.optionsGrid.innerHTML = "";
  p.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt-btn";
    b.textContent = opt;
    b.addEventListener("click", () => handleAnswer(i, b, p));
    el.optionsGrid.appendChild(b);
  });
}

function handleAnswer(i, btn, p) {
  const all = el.optionsGrid.querySelectorAll(".opt-btn");
  all.forEach((x) => (x.disabled = true));
  if (i === p.ans) {
    btn.classList.add("ok");
    state.score += 25;
    state.solved += 1;
    playTone(760, 0.16, "triangle");
    el.feedbackBar.textContent = `صح! ${p.bonus}`;
  } else {
    btn.classList.add("bad");
    all[p.ans].classList.add("ok");
    state.lives -= 1;
    playTone(210, 0.22, "sawtooth");
    el.feedbackBar.textContent = `مقلب! ${p.bonus}`;
  }
  updateHud();
  setTimeout(() => {
    state.idx += 1;
    renderStage();
  }, 1050);
}

function finishGame() {
  el.gameScreen.classList.add("hidden");
  el.endScreen.classList.remove("hidden");
  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem("habal_mega_best", String(state.best));
  }
  document.getElementById("finalScore").textContent = state.score;
  document.getElementById("finalSolved").textContent = state.solved;
  document.getElementById("finalBest").textContent = state.best;
  document.getElementById("endEmoji").textContent = state.score >= 300 ? "🏆" : "🤪";
  document.getElementById("endTitle").textContent = state.lives > 0 ? "ختمت الهبل!" : "خلصت القلوب!";
  document.getElementById("endSummary").textContent = "المطور: معاذ محمد عبد النبي — جرّب ترتيبًا جديدًا لتحدي أصدقائك.";
  updateHud();
}

function openAbout() { el.aboutModal.classList.remove("hidden"); }
function closeAbout() { el.aboutModal.classList.add("hidden"); }

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("shuffleStartBtn").addEventListener("click", startGame);
document.getElementById("replayBtn").addEventListener("click", startGame);
document.getElementById("aboutBtn").addEventListener("click", openAbout);
document.getElementById("aboutFromEndBtn").addEventListener("click", openAbout);
document.getElementById("closeModalBtn").addEventListener("click", closeAbout);
document.getElementById("closeModalBackdrop").addEventListener("click", closeAbout);
document.getElementById("soundBtn").addEventListener("click", (e) => {
  state.sound = !state.sound;
  e.currentTarget.textContent = state.sound ? "🔊" : "🔇";
});

updateHud();
