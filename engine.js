/* ===========================================
   ENGINE.JS - Game Engine Utilities
   Just Let Me Go Home
   =========================================== */

/* --- typeText: Types out HTML content letter by letter --- */
function typeText(element, htmlContent, speed, callback) {
  speed = speed || 30;
  var _skipRequested = false;
  var _done = false;

  /* Parse HTML: separate text nodes from tags */
  var segments = [];
  var regex = /(<[^>]+>)|([^<]+)/g;
  var match;
  while ((match = regex.exec(htmlContent)) !== null) {
    if (match[1]) {
      segments.push({ type: "tag", value: match[1] });
    } else if (match[2]) {
      var chars = match[2].split("");
      for (var i = 0; i < chars.length; i++) {
        segments.push({ type: "char", value: chars[i] });
      }
    }
  }

  /* Add cursor */
  var cursor = document.createElement("span");
  cursor.className = "type-cursor";
  cursor.textContent = "\u2588";
  cursor.style.cssText = "animation:cursorBlink 0.6s infinite;color:#6366f1";

  var currentHTML = "";
  var segIndex = 0;
  element.innerHTML = "";
  element.appendChild(cursor);

  function skipToEnd() {
    if (_done) return;
    _skipRequested = true;
    element.innerHTML = htmlContent;
    _done = true;
    if (callback) callback();
  }

  var skipHandler = function() { skipToEnd(); };
  document.addEventListener("click", skipHandler);
  document.addEventListener("touchstart", skipHandler);

  function typeNext() {
    if (_skipRequested) return;
    if (segIndex >= segments.length) {
      _done = true;
      cursor.remove();
      document.removeEventListener("click", skipHandler);
      document.removeEventListener("touchstart", skipHandler);
      if (callback) callback();
      return;
    }

    var seg = segments[segIndex];
    segIndex++;

    if (seg.type === "tag") {
      currentHTML += seg.value;
      element.innerHTML = currentHTML;
      element.appendChild(cursor);
      typeNext();
    } else {
      currentHTML += seg.value;
      element.innerHTML = currentHTML;
      element.appendChild(cursor);
      if (typeof SFX !== "undefined" && Math.random() < 0.3) {
        SFX.type();
      }
      setTimeout(typeNext, speed);
    }
  }

  /* Small delay before starting */
  setTimeout(function() {
    if (!_skipRequested) typeNext();
  }, 200);

  return {
    skip: skipToEnd,
    cleanup: function() {
      document.removeEventListener("click", skipHandler);
      document.removeEventListener("touchstart", skipHandler);
    }
  };
}


/* --- showJumpscare: Fullscreen jumpscare overlay --- */
function showJumpscare(emoji, text, duration, callback) {
  duration = duration || 2000;
  if (typeof SFX !== "undefined") SFX.scream();

  var overlay = document.createElement("div");
  overlay.className = "jumpscare-overlay";
  overlay.innerHTML = '<div class="jumpscare-emoji">' + emoji + '</div>' +
    '<div class="jumpscare-text">' + text + '</div>';
  document.body.appendChild(overlay);

  setTimeout(function() {
    overlay.style.opacity = "0";
    overlay.style.transition = "opacity 0.3s";
    setTimeout(function() {
      overlay.remove();
      if (callback) callback();
    }, 300);
  }, duration);
}


/* --- showGlitchEffect: Screen-wide glitch overlay --- */
function showGlitchEffect(duration) {
  duration = duration || 2000;
  if (typeof SFX !== "undefined") SFX.glitch();

  var overlay = document.createElement("div");
  overlay.className = "glitch-overlay";
  document.body.appendChild(overlay);

  setTimeout(function() {
    overlay.remove();
  }, duration);
}


/* --- daliStareMinigame: Don't move for 5 seconds --- */
function daliStareMinigame(callback) {
  var container = document.createElement("div");
  container.className = "stare-game";
  container.innerHTML =
    '<div style="text-align:center;margin-bottom:16px;color:#8f96a3;font-weight:700;font-size:0.9rem">DON\'T MOVE. DON\'T CLICK. DON\'T BREATHE.</div>' +
    '<div class="stare-eyes">\ud83d\udc40</div>' +
    '<div class="stare-timer">5.0</div>' +
    '<div class="stare-bar"><div class="stare-bar-fill" id="stareBarFill"></div></div>' +
    '<div style="text-align:center;color:#8f96a3;font-size:0.75rem">Dali is staring into your soul...</div>';

  var app = document.getElementById("app");
  app.innerHTML = "";
  app.appendChild(container);

  var startTime = Date.now();
  var duration = 5000;
  var failed = false;
  var finished = false;
  var barFill = document.getElementById("stareBarFill");
  var timerEl = container.querySelector(".stare-timer");

  function fail() {
    if (finished || failed) return;
    failed = true;
    finished = true;
    if (typeof SFX !== "undefined") SFX.sigh();
    timerEl.textContent = "FAILED!";
    timerEl.style.color = "#f43f5e";
    container.querySelector(".stare-eyes").textContent = "\ud83d\ude24";
    setTimeout(function() {
      cleanup();
      if (callback) callback({ won: false });
    }, 1200);
  }

  function win() {
    if (finished) return;
    finished = true;
    timerEl.textContent = "SURVIVED!";
    timerEl.style.color = "#22c55e";
    setTimeout(function() {
      cleanup();
      if (callback) callback({ won: true });
    }, 1000);
  }

  var onMove = function() { fail(); };
  var onClick = function(e) { e.preventDefault(); e.stopPropagation(); fail(); };
  var onKey = function() { fail(); };

  /* Wait 500ms before registering event listeners to avoid accidental triggers */
  setTimeout(function() {
    if (finished) return;
    document.addEventListener("mousemove", onMove);
    document.addEventListener("click", onClick, true);
    document.addEventListener("touchstart", onClick, true);
    document.addEventListener("keydown", onKey);
  }, 500);

  var raf;
  function tick() {
    if (finished) return;
    var elapsed = Date.now() - startTime;
    var remaining = Math.max(0, duration - elapsed);
    var pct = Math.min(100, (elapsed / duration) * 100);

    timerEl.textContent = (remaining / 1000).toFixed(1);
    if (barFill) barFill.style.width = pct + "%";

    if (remaining <= 0) {
      win();
      return;
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  function cleanup() {
    cancelAnimationFrame(raf);
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("touchstart", onClick, true);
    document.removeEventListener("keydown", onKey);
  }
}


/* --- SlackSimulator: Fake Slack chat feed --- */
var SlackSimulator = (function() {
  var _interval = null;
  var _feed = null;
  var maxMsgs = 6;

  var messages = {
    bacem: {
      color: "#f43f5e",
      msgs: [
        "deploying...", "it works on my machine", "who broke staging?",
        "yalla test this", "LGTM \ud83d\udc4d", "force pushing to main rn",
        "just mass assign all tickets to Nader", "hotfix incoming \ud83d\ude80"
      ]
    },
    dali: {
      color: "#f59e0b",
      msgs: [
        "stay positive team \u2764\ufe0f", "no no no don't worry",
        "let's sync for 5 min (it's never 5 min)", "I believe in you all",
        "we're a family here \ud83e\udd17", "this is fine \ud83d\udd25"
      ]
    },
    alaa: {
      color: "#22c55e",
      msgs: [
        "\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a\u061f",
        "are you guys working or just sitting?",
        "this coffee costs money too",
        "I see a lot of typing but no revenue",
        "\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a \u064a\u0627 \u0632\u0644\u0645\u0629",
        "every pixel costs money"
      ]
    },
    nader: {
      color: "#a855f7",
      msgs: [
        "I'm sick today", "can someone mark me present?",
        "about my salary...", "my doctor says I need rest (forever)",
        "is it too late to call in sick?", "my elbow hurts again"
      ]
    },
    ashraf: {
      color: "#3b82f6",
      msgs: [
        "recording started \u23fa\ufe0f", "I documented everything",
        "quick sync in 2 min", "for the record...",
        "this meeting could have been an email", "let me share my screen"
      ]
    },
    risheq: {
      color: "#ec4899",
      msgs: [
        "guys look at this Porsche color", "only 999,997 more to go",
        "what if we all got Porsches?", "Porsche GT3 or 911 Turbo?",
        "I calculated... only 83,333 years of saving"
      ]
    },
    kareem: {
      color: "#14b8a6",
      msgs: [
        "actually I think my approach is better",
        "read my 47-paragraph response",
        "I'm not wrong, the code is wrong",
        "let me explain why everyone else is wrong",
        "I've already written a better version"
      ]
    },
    luay: {
      color: "#f97316",
      msgs: [
        "I just revoked Bacem's access lol",
        "who needs a password reset?",
        "I can see everyone's search history \ud83d\udc40",
        "just gave myself a raise in the DB",
        "I rm -rf'd something... not sure what"
      ]
    },
    mayar: {
      color: "#06b6d4",
      msgs: [
        "sorry just saw this", "my wifi is cutting out",
        "can you repeat that? I was on mute",
        "*camera off* I'm totally here",
        "I think you're on mute... wait no that's me"
      ]
    }
  };

  var userNames = ["bacem", "dali", "alaa", "nader", "ashraf", "risheq", "kareem", "luay", "mayar"];

  function getDisplayName(key) {
    var names = {
      bacem: "Bacem", dali: "Dali", alaa: "Alaa", nader: "Nader",
      ashraf: "Ashraf", risheq: "Risheq", kareem: "Kareem",
      luay: "Luay", mayar: "Mayar"
    };
    return names[key] || key;
  }

  function addMessage(username, text, color) {
    _feed = document.getElementById("slackFeed");
    if (!_feed) return;

    var msg = document.createElement("div");
    msg.className = "slack-msg";
    msg.innerHTML = '<span style="color:' + (color || "#6366f1") + ';font-weight:800;font-size:0.75rem">' +
      username + '</span><span style="font-size:0.8rem;color:#c4c9d4">' + text + '</span>';
    _feed.appendChild(msg);

    if (typeof SFX !== "undefined" && Math.random() < 0.5) SFX.ping();

    /* Remove old messages */
    var msgs = _feed.querySelectorAll(".slack-msg");
    while (msgs.length > maxMsgs) {
      msgs[0].classList.add("slack-msg-exit");
      (function(el) {
        setTimeout(function() { if (el.parentNode) el.remove(); }, 400);
      })(msgs[0]);
      msgs = _feed.querySelectorAll(".slack-msg:not(.slack-msg-exit)");
    }
  }

  function postRandom() {
    var userKey = userNames[Math.floor(Math.random() * userNames.length)];
    var userData = messages[userKey];
    var text = userData.msgs[Math.floor(Math.random() * userData.msgs.length)];
    addMessage(getDisplayName(userKey), text, userData.color);
  }

  function startRandom() {
    _feed = document.getElementById("slackFeed");
    if (!_feed) return;

    /* Post initial message */
    setTimeout(postRandom, 1000);

    _interval = setInterval(function() {
      var delay = (Math.random() * 4000) + 4000; /* 4-8 seconds */
      setTimeout(postRandom, Math.random() * 2000);
    }, 5000);
  }

  function stop() {
    if (_interval) {
      clearInterval(_interval);
      _interval = null;
    }
  }

  return {
    addMessage: addMessage,
    startRandom: startRandom,
    stop: stop
  };
})();


/* --- Leaderboard: localStorage-based scoring --- */
var Leaderboard = (function() {
  var KEY = "office-game-lb";

  function getAll() {
    try {
      var data = localStorage.getItem(KEY);
      return data ? JSON.parse(data) : [];
    } catch(e) { return []; }
  }

  function addScore(charName, sanity, overtime, time) {
    var scores = getAll();
    scores.push({
      name: charName,
      sanity: sanity,
      overtime: overtime,
      time: time,
      ts: Date.now()
    });
    /* Keep only top 20 */
    scores.sort(function(a, b) { return b.overtime - a.overtime; });
    scores = scores.slice(0, 20);
    try { localStorage.setItem(KEY, JSON.stringify(scores)); } catch(e) {}
  }

  function getScores() {
    var scores = getAll();
    scores.sort(function(a, b) { return b.overtime - a.overtime; });
    return scores.slice(0, 10);
  }

  function renderHTML() {
    var scores = getScores();
    if (scores.length === 0) return "";

    var html = '<div style="margin-top:24px"><div style="font-weight:900;font-size:1rem;color:#f59e0b;margin-bottom:12px;text-align:center">\ud83c\udfc6 Wall of Suffering</div>';
    for (var i = 0; i < scores.length; i++) {
      var s = scores[i];
      var rankEmoji = i === 0 ? "\ud83e\udd47" : (i === 1 ? "\ud83e\udd48" : (i === 2 ? "\ud83e\udd49" : (i + 1) + "."));
      html += '<div class="lb-entry">' +
        '<span class="lb-rank">' + rankEmoji + '</span>' +
        '<span class="lb-name">' + s.name + '</span>' +
        '<span class="lb-stats">' + s.overtime + 'h OT | ' + s.sanity + '% sane</span>' +
        '</div>';
    }
    html += '</div>';
    return html;
  }

  return {
    addScore: addScore,
    getScores: getScores,
    renderHTML: renderHTML
  };
})();


/* --- generateResultCard: Canvas-based shareable result card --- */
function generateResultCard(state, charData) {
  var canvas = document.getElementById("resultCanvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "resultCanvas";
    document.body.appendChild(canvas);
  }
  canvas.width = 600;
  canvas.height = 800;
  canvas.style.display = "block";

  var c = canvas.getContext("2d");

  /* Background */
  var grad = c.createLinearGradient(0, 0, 600, 800);
  grad.addColorStop(0, "#0a0a1a");
  grad.addColorStop(0.5, "#1a1040");
  grad.addColorStop(1, "#0a0a1a");
  c.fillStyle = grad;
  c.fillRect(0, 0, 600, 800);

  /* Decorative circles */
  c.globalAlpha = 0.08;
  c.fillStyle = "#6366f1";
  c.beginPath(); c.arc(100, 150, 200, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#f43f5e";
  c.beginPath(); c.arc(500, 600, 180, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;

  /* Border */
  c.strokeStyle = "rgba(99,102,241,0.3)";
  c.lineWidth = 2;
  c.strokeRect(20, 20, 560, 760);

  /* Title */
  c.font = "900 36px Outfit, sans-serif";
  c.textAlign = "center";
  var tGrad = c.createLinearGradient(150, 80, 450, 80);
  tGrad.addColorStop(0, "#6366f1");
  tGrad.addColorStop(0.5, "#f43f5e");
  tGrad.addColorStop(1, "#f59e0b");
  c.fillStyle = tGrad;
  c.fillText("Just Let Me Go Home", 300, 100);

  /* Subtitle */
  c.font = "600 16px Outfit, sans-serif";
  c.fillStyle = "#8f96a3";
  c.fillText("I survived the office... barely.", 300, 135);

  /* Character emoji */
  c.font = "80px serif";
  c.fillText(charData.emoji, 300, 260);

  /* Character name and tag */
  c.font = "900 32px Outfit, sans-serif";
  c.fillStyle = "#ffffff";
  c.fillText(charData.name, 300, 320);
  c.font = "600 16px Outfit, sans-serif";
  c.fillStyle = "#8f96a3";
  c.fillText(charData.tag, 300, 350);

  /* Stats boxes */
  var stats = [
    { label: "SANITY LEFT", value: state.sanity + "%", color: "#f43f5e" },
    { label: "FINAL TIME", value: state.time, color: "#f59e0b" },
    { label: "UNPAID OVERTIME", value: state.overtime + "h", color: "#6366f1" }
  ];

  for (var i = 0; i < stats.length; i++) {
    var y = 400 + i * 90;
    /* Box bg */
    c.fillStyle = "rgba(30,30,60,0.6)";
    c.beginPath();
    roundRect(c, 100, y, 400, 70, 16);
    c.fill();
    /* Border */
    c.strokeStyle = "rgba(99,102,241,0.2)";
    c.lineWidth = 1;
    c.beginPath();
    roundRect(c, 100, y, 400, 70, 16);
    c.stroke();
    /* Value */
    c.font = "900 28px Outfit, sans-serif";
    c.fillStyle = stats[i].color;
    c.fillText(stats[i].value, 300, y + 35);
    /* Label */
    c.font = "700 11px Outfit, sans-serif";
    c.fillStyle = "#8f96a3";
    c.fillText(stats[i].label, 300, y + 55);
  }

  /* Funny tagline */
  var taglines = [
    "HR has been notified. Again.",
    "Your resignation was denied.",
    "Another day, another unpaid hour.",
    "You can check out, but you can never leave.",
    "Dali is still watching."
  ];
  var tagline = taglines[Math.floor(Math.random() * taglines.length)];
  c.font = "700 18px Outfit, sans-serif";
  c.fillStyle = "#f59e0b";
  c.fillText('"' + tagline + '"', 300, 720);

  /* Footer */
  c.font = "600 12px Outfit, sans-serif";
  c.fillStyle = "#555";
  c.fillText("justletmegohome.game", 300, 770);

  return canvas;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
}


/* --- setupSwipeControls: Mobile swipe detection --- */
function setupSwipeControls(onSwipeUp, onSwipeDown) {
  var startY = null;
  var startX = null;
  var minSwipe = 50;

  function onTouchStart(e) {
    var touch = e.touches[0];
    startY = touch.clientY;
    startX = touch.clientX;
  }

  function onTouchEnd(e) {
    if (startY === null) return;
    var touch = e.changedTouches[0];
    var diffY = startY - touch.clientY;
    var diffX = Math.abs(startX - touch.clientX);

    /* Only trigger if vertical swipe is dominant */
    if (Math.abs(diffY) > minSwipe && Math.abs(diffY) > diffX) {
      if (diffY > 0 && onSwipeUp) {
        onSwipeUp();
      } else if (diffY < 0 && onSwipeDown) {
        onSwipeDown();
      }
    }
    startY = null;
    startX = null;
  }

  document.addEventListener("touchstart", onTouchStart, { passive: true });
  document.addEventListener("touchend", onTouchEnd, { passive: true });

  return function cleanup() {
    document.removeEventListener("touchstart", onTouchStart);
    document.removeEventListener("touchend", onTouchEnd);
  };
}
