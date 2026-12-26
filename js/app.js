(function () {
  "use strict";

  var STORE = "hanzi-garden-stars-v1";
  var LAST = "hanzi-garden-last-v1";
  var themes = window.THEMES;
  var chars = window.CHARS;

  var stars = loadStars();
  var activeTheme = "all";
  var index = 0;
  var writer = null;
  var mode = "quiz";
  var outlineOn = true;
  var strokeTotal = 0;
  var audioEl = new Audio();
  var audioUnlocked = false;

  var $ = function (id) { return document.getElementById(id); };

  function loadStars() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveStars() {
    try { localStorage.setItem(STORE, JSON.stringify(stars)); } catch (e) {}
  }
  function learnedCount() {
    return chars.filter(function (c) { return stars[c.c]; }).length;
  }
  function themeById(id) {
    return themes.find(function (t) { return t.id === id; });
  }

  function updateProgress() {
    var n = learnedCount();
    $("learnedCount").textContent = String(n);
    $("starPill").textContent = "⭐ " + n + " / 60";
    $("progressBar").style.width = Math.round(n / 60 * 100) + "%";
    $("btnContinue").textContent = n === 0 ? "开始学" : (n >= 60 ? "再复习" : "继续学");
  }

  function renderThemes() {
    var row = $("themeRow");
    row.innerHTML = "";
    var all = document.createElement("button");
    all.className = "theme-card" + (activeTheme === "all" ? " active" : "");
    all.style.background = "linear-gradient(180deg,#FFFDF8,#FFF4DC)";
    all.innerHTML = '<span class="ticon">🌼</span><span class="tname">全部</span><span class="tcount">' + learnedCount() + " / 60</span>";
    all.addEventListener("click", function () { activeTheme = "all"; renderHome(); });
    // six themes only in the row; "全部" is the grid title toggle via tapping active theme again.
    themes.forEach(function (t) {
      var got = chars.filter(function (c) { return c.t === t.id && stars[c.c]; }).length;
      var b = document.createElement("button");
      b.className = "theme-card" + (activeTheme === t.id ? " active" : "");
      b.style.background = t.soft;
      b.style.color = t.color;
      b.dataset.theme = t.id;
      b.innerHTML = '<span class="ticon">' + t.icon + '</span><span class="tname" style="color:#3E5C50">' + t.name + '</span><span class="tcount">' + got + " / 10</span>";
      b.addEventListener("click", function () {
        activeTheme = activeTheme === t.id ? "all" : t.id;
        renderHome();
      });
      row.appendChild(b);
    });
  }

  function renderGrid() {
    var grid = $("charGrid");
    grid.innerHTML = "";
    var list = chars.filter(function (c) { return activeTheme === "all" || c.t === activeTheme; });
    var t = themeById(activeTheme);
    $("gridTitle").textContent = t ? t.name : "全部汉字";
    list.forEach(function (item) {
      var i = chars.indexOf(item);
      var b = document.createElement("button");
      b.className = "char-tile";
      b.dataset.char = item.c;
      b.innerHTML =
        (stars[item.c] ? '<span class="badge">⭐</span>' : "") +
        '<img src="img/' + item.c + '.svg" alt="">' +
        '<div class="tc">' + item.c + '</div>' +
        '<div class="tp">' + item.py + "</div>";
      b.addEventListener("click", function () { openLearn(i); });
      grid.appendChild(b);
    });
  }

  function renderHome() {
    updateProgress();
    renderThemes();
    renderGrid();
  }

  function showHome() {
    $("learnView").classList.add("hidden");
    $("homeView").classList.remove("hidden");
    $("btnBack").classList.add("hidden");
    $("pageTitle").textContent = "汉字小花园";
    renderHome();
    window.scrollTo(0, 0);
  }

  function highlightSentence(item) {
    var s = item.s;
    var html = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      html += ch === item.c ? '<span class="hl">' + ch + "</span>" : ch;
    }
    return html;
  }

  function openLearn(i) {
    index = (i + chars.length) % chars.length;
    try { localStorage.setItem(LAST, String(index)); } catch (e) {}
    $("homeView").classList.add("hidden");
    $("learnView").classList.remove("hidden");
    $("btnBack").classList.remove("hidden");
    $("pageTitle").textContent = "认一认，写一写";
    renderLearn();
    window.scrollTo(0, 0);
  }

  function renderLearn() {
    var item = chars[index];
    var t = themeById(item.t);
    $("learnTheme").textContent = (t ? t.icon + " " + t.name : "");
    $("learnTheme").style.background = t ? t.soft : "#fff";
    $("charPic").src = "img/" + item.c + ".svg";
    $("charPic").alt = item.w + "的图画";
    $("charPinyin").textContent = item.py;
    $("charBig").textContent = item.c;
    $("charWord").textContent = item.w;
    $("charSentence").innerHTML = highlightSentence(item);
    $("pagerPos").textContent = (index + 1) + " / " + chars.length;
    $("celebrate").classList.add("hidden");
    outlineOn = true;
    $("btnOutline").classList.add("is-on");
    $("btnOutline").setAttribute("aria-pressed", "true");
    setupWriter(item);
  }

  function strokeLabel(done) {
    if (!strokeTotal) { $("strokePill").textContent = "准备好了"; return; }
    if (done >= strokeTotal) $("strokePill").textContent = "写完啦 · " + strokeTotal + " 笔";
    else $("strokePill").textContent = "第 " + (done + 1) + " / " + strokeTotal + " 笔";
  }

  function loadStrokeCount(ch, cb) {
    fetch("data/strokes/" + encodeURIComponent(ch) + ".json")
      .then(function (r) { return r.json(); })
      .then(function (d) { cb(d.strokes ? d.strokes.length : 0); })
      .catch(function () { cb(0); });
  }

  function setupWriter(item) {
    var box = $("writer");
    box.innerHTML = "";
    writer = null;
    strokeTotal = 0;
    strokeLabel(0);
    var size = box.clientWidth || 300;
    loadStrokeCount(item.c, function (n) {
      if (chars[index].c !== item.c) return;
      strokeTotal = n;
      strokeLabel(0);
    });
    writer = HanziWriter.create(box, item.c, {
      width: size,
      height: size,
      padding: Math.round(size * 0.08),
      showOutline: true,
      showCharacter: false,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 220,
      strokeColor: "#3AA88C",
      outlineColor: "#F3C7B4",
      drawingColor: "#F06F68",
      highlightColor: "#FFD56A",
      radicalColor: "#6BB8E8",
      charDataLoader: function (char, onComplete) {
        fetch("data/strokes/" + encodeURIComponent(char) + ".json")
          .then(function (r) {
            if (!r.ok) throw new Error("stroke");
            return r.json();
          })
          .then(function (data) { onComplete(data); })
          .catch(function (err) { console.warn("stroke load failed", err); });
      }
    });
    startQuiz();
  }

  function startQuiz() {
    if (!writer) return;
    mode = "quiz";
    $("btnQuiz").classList.add("is-on");
    $("btnAnim").classList.remove("is-on");
    $("celebrate").classList.add("hidden");
    $("writeTip").textContent = "用手指在格子里，一笔一笔跟着写。";
    strokeLabel(0);
    writer.showCharacter({ duration: 0 });
    writer.hideCharacter({ duration: 0 });
    if (outlineOn) writer.showOutline(); else writer.hideOutline();
    writer.quiz({
      showHintAfterMisses: 2,
      highlightOnComplete: false,
      leniency: 1.1,
      onCorrectStroke: function (data) {
        var done = (data.strokeNum || 0) + 1;
        strokeLabel(done);
        $("writeTip").textContent = "这一笔写对啦，继续下一笔。";
      },
      onMistake: function (data) {
        var misses = data.mistakesOnStroke || 0;
        $("writeTip").textContent = misses >= 2 ? "看看提示，再试一次这一笔。" : "这一笔再试一次，慢慢来。";
      },
      onComplete: function () {
        var item = chars[index];
        stars[item.c] = true;
        saveStars();
        updateProgress();
        strokeLabel(strokeTotal || 1);
        celebrate();
      }
    });
  }

  function playAnimation() {
    if (!writer) return;
    mode = "anim";
    $("btnAnim").classList.add("is-on");
    $("btnQuiz").classList.remove("is-on");
    $("celebrate").classList.add("hidden");
    writer.cancelQuiz();
    $("writeTip").textContent = "看一看，每一笔是怎么写的。";
    writer.showOutline();
    writer.animateCharacter({
      onComplete: function () {
        if (mode === "anim") $("writeTip").textContent = "看完啦，点「跟着写」自己试一试。";
      }
    });
  }

  function celebrate() {
    var box = $("celebrate");
    var conf = $("confetti");
    conf.innerHTML = "";
    var colors = ["#FF8E86", "#FFD56A", "#6BB8E8", "#5EC4A8", "#F49AB5", "#B5A6EE"];
    for (var i = 0; i < 22; i++) {
      var bit = document.createElement("i");
      bit.style.left = (4 + Math.random() * 92) + "%";
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = (Math.random() * 0.35) + "s";
      conf.appendChild(bit);
    }
    box.classList.remove("hidden");
    $("writeTip").textContent = "写得真棒！这个字得到一颗星星。";
  }

  function speakFallback(text) {
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.85;
      var voices = window.speechSynthesis.getVoices() || [];
      var zh = voices.find(function (v) { return /zh[-_]CN|Chinese/i.test(v.lang + " " + v.name); });
      if (zh) u.voice = zh;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      audioEl.muted = true;
      var p = audioEl.play();
      if (p && p.then) p.then(function () { audioEl.pause(); audioEl.muted = false; }).catch(function () { audioEl.muted = false; });
      else audioEl.muted = false;
    } catch (e) { audioEl.muted = false; }
  }

  function playClip(src, fallbackText) {
    unlockAudio();
    try { audioEl.pause(); } catch (e) {}
    audioEl = new Audio(src);
    audioEl.preload = "auto";
    var failed = false;
    function fail() {
      if (failed) return;
      failed = true;
      speakFallback(fallbackText);
    }
    audioEl.addEventListener("error", fail);
    var p = audioEl.play();
    if (p && p.catch) p.catch(fail);
  }

  $("btnBack").addEventListener("click", showHome);
  $("btnContinue").addEventListener("click", function () {
    var last = 0;
    try { last = parseInt(localStorage.getItem(LAST) || "0", 10) || 0; } catch (e) {}
    var next = chars.findIndex(function (c, i) { return i >= last && !stars[c.c]; });
    if (next < 0) next = chars.findIndex(function (c) { return !stars[c.c]; });
    if (next < 0) next = 0;
    openLearn(next);
  });
  $("btnPrev").addEventListener("click", function () { openLearn(index - 1); });
  $("btnNext").addEventListener("click", function () { openLearn(index + 1); });
  $("btnRead").addEventListener("click", function () {
    var item = chars[index];
    playClip("audio/" + item.id + "-char.mp3", item.c + "，" + item.w);
  });
  $("btnSent").addEventListener("click", function () {
    var item = chars[index];
    playClip("audio/" + item.id + "-sent.mp3", item.s);
  });
  $("btnAnim").addEventListener("click", playAnimation);
  $("btnQuiz").addEventListener("click", startQuiz);
  $("btnReset").addEventListener("click", function () { startQuiz(); });
  $("btnOutline").addEventListener("click", function () {
    outlineOn = !outlineOn;
    $("btnOutline").classList.toggle("is-on", outlineOn);
    $("btnOutline").setAttribute("aria-pressed", outlineOn ? "true" : "false");
    if (!writer) return;
    if (outlineOn) writer.showOutline(); else writer.hideOutline();
  });

  document.addEventListener("touchstart", unlockAudio, { passive: true });
  document.addEventListener("pointerdown", unlockAudio, { passive: true });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  renderHome();
})();
