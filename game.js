/* ===========================================
   GAME.JS - Main Game Controller
   Just Let Me Go Home
   =========================================== */

var state = { char: null, round: 0, sanity: 100, time: "5:00 PM", overtime: 0 };
var app = document.getElementById("app");
var _swipeCleanup = null;
var _currentTyper = null;

/* --- Time Utility --- */
function timeAdd(current, minutes) {
  var parts = current.replace(/ [AP]M/, "").split(":");
  var h = parseInt(parts[0]), m = parseInt(parts[1]);
  var isPM = current.indexOf("PM") > -1;
  var totalMin = (isPM && h !== 12 ? h + 12 : (!isPM && h === 12 ? 0 : h)) * 60 + m + minutes;
  var newH = Math.floor(totalMin / 60) % 24;
  var newM = totalMin % 60;
  var period = newH >= 12 ? "PM" : "AM";
  var displayH = newH > 12 ? newH - 12 : (newH === 0 ? 12 : newH);
  return displayH + ":" + (newM < 10 ? "0" : "") + newM + " " + period;
}

/* --- Stat change popup --- */
function showStatChange(text) {
  var el = document.createElement("div");
  el.className = "stat-change";
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(function() { el.remove(); }, 1500);
}

/* --- Character popup --- */
function showPopup(emoji, name, text, dur) {
  var existing = document.querySelector(".char-popup");
  if (existing) existing.remove();
  var el = document.createElement("div");
  el.className = "char-popup";
  el.innerHTML = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><span style="font-size:1.5rem">' + emoji + '</span><span style="font-weight:900;color:white;font-size:0.85rem">' + name + '</span></div><div class="popup-text">' + text + '</div>';
  document.body.appendChild(el);
  setTimeout(function() { el.classList.add("char-popup-exit"); setTimeout(function() { el.remove(); }, 300); }, dur || 3000);
}

/* --- Render stats bar --- */
function renderStats() {
  return '<div class="stats-bar">' +
    '<div class="stat stat-sanity"><div class="stat-label">Sanity</div><div class="stat-value">' + state.sanity + '%</div></div>' +
    '<div class="stat stat-time"><div class="stat-label">Time</div><div class="stat-value">' + state.time + '</div></div>' +
    '<div class="stat stat-overtime"><div class="stat-label">Overtime</div><div class="stat-value">' + state.overtime + 'h</div></div>' +
    '</div>';
}

/* --- Progress bar --- */
function renderProgress() {
  var pct = Math.min(100, (state.round / 12) * 100);
  return '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>';
}

/* ==========================
   TITLE SCREEN
   ========================== */
function showTitle() {
  state = { char: null, round: 0, sanity: 100, time: "5:00 PM", overtime: 0 };
  SlackSimulator.stop();
  cleanupSwipe();

  var html = '<div class="card">' +
    '<div class="game-title">Just Let Me Go Home</div>' +
    '<div class="game-subtitle">An office survival horror game. You will not survive.</div>' +
    '<div class="char-grid">';

  var keys = ["risheq", "amer", "nader", "kareem", "luay", "mayar"];
  for (var i = 0; i < keys.length; i++) {
    var ch = CHARACTERS[keys[i]];
    html += '<button class="char-btn" onclick="selectChar(\'' + keys[i] + '\')">' +
      '<span class="char-emoji">' + ch.emoji + '</span>' +
      '<span class="char-name">' + ch.name + '</span>' +
      '<span class="char-desc">' + ch.desc + '</span>' +
      '</button>';
  }

  html += '</div>';
  html += '<div class="credits">No developers were allowed to go home in the making of this game.</div>';
  html += Leaderboard.renderHTML();
  html += '</div>';

  app.innerHTML = html;
}

/* ==========================
   CHARACTER SELECT
   ========================== */
function selectChar(key) {
  SFX.initOnInteraction();
  SFX.ping();
  state.char = key;
  var ch = CHARACTERS[key];

  var html = '<div class="card" style="text-align:center">' +
    '<div style="font-size:5rem;margin-bottom:16px">' + ch.emoji + '</div>' +
    '<div style="font-size:2rem;font-weight:900;color:#fff;margin-bottom:4px">' + ch.name + '</div>' +
    '<div style="color:#8f96a3;font-weight:700;margin-bottom:8px">' + ch.tag + '</div>' +
    '<div style="color:#c4c9d4;margin-bottom:24px;font-size:0.95rem">' + ch.desc + '</div>' +
    '<button class="next-btn" onclick="startGame()" style="font-size:1.2rem;padding:16px 48px">\ud83d\ude31 Start Suffering</button>' +
    '</div>';

  app.innerHTML = html;
}

/* ==========================
   START GAME
   ========================== */
function startGame() {
  SFX.slam();
  state.sanity = 100;
  state.overtime = 0;
  state.round = 0;
  state.time = "5:00 PM";

  SlackSimulator.startRandom();

  if (state.char === "nader") {
    naderEasterEgg();
  } else {
    nextRound();
  }
}

/* ==========================
   NADER EASTER EGG (Round 0)
   ========================== */
function naderEasterEgg() {
  var r = NADER_ROUND_ZERO;
  var dialogueText = pickRandom(r.dialogue);

  var html = '<div class="card">' +
    renderStats() +
    '<div class="round-badge">\ud83e\udd12 Round 0 \u2014 Before You Even Start</div>' +
    '<div class="scene-title">' + r.sceneTitle + '</div>' +
    '<div class="dialogue" id="dialogueBox"></div>' +
    '<div class="choices" id="choicesBox" style="display:none">';

  for (var i = 0; i < r.choices.length; i++) {
    html += '<button class="choice-btn" onclick="handleNaderChoice(' + i + ')">' +
      '<span class="choice-letter">' + r.choices[i].label + '</span>' +
      '<span>' + r.choices[i].text + '</span></button>';
  }

  html += '</div></div>';
  app.innerHTML = html;

  var dialogueBox = document.getElementById("dialogueBox");
  _currentTyper = typeText(dialogueBox, dialogueText, 30, function() {
    document.getElementById("choicesBox").style.display = "flex";
    setupChoiceSwipe("handleNaderChoice");
  });
}

function handleNaderChoice(idx) {
  cleanupSwipe();
  var outcome = NADER_ROUND_ZERO.outcomes[idx];
  state.sanity = Math.max(0, state.sanity - outcome.sc);
  state.time = timeAdd(state.time, outcome.ta);
  state.overtime += outcome.ot;
  SFX.slam();
  showStatChange("-" + outcome.sc + "% Sanity");

  /* Nader always arrives late */
  state.time = "5:30 PM";

  var html = '<div class="card">' +
    renderStats() +
    '<div class="outcome"><p>' + outcome.text + '</p></div>' +
    '<div style="text-align:center;color:#f59e0b;font-weight:700;margin-bottom:16px">You arrive at the office at 5:30 PM. Obviously.</div>' +
    '<button class="next-btn" onclick="nextRound()">Continue to Round 1 \u2192</button>' +
    '</div>';
  app.innerHTML = html;
}

/* ==========================
   NEXT ROUND
   ========================== */
function nextRound() {
  state.round++;

  if (state.round > 12) {
    gameOver();
    return;
  }

  /* Random Alaa jumpscare between rounds (30% chance, not on round 1 or 4 or 8) */
  if (state.round > 1 && state.round !== 4 && state.round !== 8 && Math.random() < 0.3) {
    showJumpscare("\ud83d\udcb8", "\u0648\u064a\u0646 \u0627\u0644\u0645\u0635\u0627\u0631\u064a \u064a\u0627 \u0632\u0644\u0645\u0629\u061f\u061f\u061f", 2000, function() {
      state.sanity = Math.max(0, state.sanity - 5);
      showStatChange("-5% Sanity (Alaa appeared!)");
      if (state.sanity <= 0) {
        breakdownEnding();
        return;
      }
      renderRound();
    });
    return;
  }

  /* Round 2: Stare minigame first */
  if (state.round === 2) {
    daliStareMinigame(function(result) {
      if (!result.won) {
        state.sanity = Math.max(0, state.sanity - 15);
        showStatChange("-15% Sanity (You moved!)");
        if (state.sanity <= 0) {
          breakdownEnding();
          return;
        }
      }
      renderRound();
    });
    return;
  }

  /* Round 12: Glitch effect */
  if (state.round === 12) {
    showGlitchEffect(2000);
    setTimeout(function() {
      renderRound();
    }, 1500);
    return;
  }

  renderRound();
}

/* ==========================
   RENDER A ROUND
   ========================== */
function renderRound() {
  var roundData = ROUNDS[state.round];
  if (!roundData) { gameOver(); return; }

  var dialogueText, choices, speaker;

  /* Handle character-specific round */
  if (roundData.isCharacterRound && roundData.characterVariants[state.char]) {
    var variant = roundData.characterVariants[state.char];
    dialogueText = pickRandom(variant.dialogue);
    choices = variant.choices;
    speaker = variant.speaker || null;
    roundData = { sceneTitle: variant.sceneTitle, speaker: speaker, dialogue: [dialogueText], choices: choices };
  } else {
    dialogueText = pickRandom(roundData.dialogue);
    choices = roundData.choices;
    speaker = roundData.speaker;
  }

  var html = '<div class="card">' +
    renderStats() +
    renderProgress() +
    '<div class="round-badge">\ud83d\udce2 Round ' + state.round + ' of 12</div>' +
    '<div class="scene-title">' + roundData.sceneTitle + '</div>';

  if (speaker && BOSSES[speaker]) {
    var boss = BOSSES[speaker];
    html += '<div class="speaker"><span class="speaker-emoji">' + boss.emoji + '</span>' +
      '<span class="speaker-name">' + boss.name + ' \u2014 ' + boss.title + '</span></div>';
  }

  html += '<div class="dialogue" id="dialogueBox"></div>' +
    '<div class="choices" id="choicesBox" style="display:none">';

  for (var i = 0; i < choices.length; i++) {
    html += '<button class="choice-btn" onclick="handleChoice(' + i + ')">' +
      '<span class="choice-letter">' + choices[i].label + '</span>' +
      '<span>' + choices[i].text + '</span></button>';
  }

  html += '</div>';
  html += '<div class="swipe-hint" id="swipeHint" style="display:none">\u2191 Swipe up for A \u00a0\u00a0|\u00a0\u00a0 Swipe down for B \u2193</div>';
  html += '</div>';

  app.innerHTML = html;

  var dialogueBox = document.getElementById("dialogueBox");
  _currentTyper = typeText(dialogueBox, dialogueText, 30, function() {
    document.getElementById("choicesBox").style.display = "flex";
    var hint = document.getElementById("swipeHint");
    if (hint && isMobile()) hint.style.display = "block";
    setupChoiceSwipe("handleChoice");
  });
}

/* ==========================
   HANDLE CHOICE
   ========================== */
function handleChoice(idx) {
  cleanupSwipe();
  SFX.slam();

  var roundNum = state.round;
  var outcomes;

  /* Character-specific outcomes for round 5 */
  if (roundNum === 5 && OUTCOMES[5][state.char]) {
    outcomes = OUTCOMES[5][state.char];
  } else {
    outcomes = OUTCOMES[roundNum];
  }

  if (!outcomes) { nextRound(); return; }

  var outcome = outcomes[idx] || outcomes[0];

  /* Apply outcome */
  state.sanity = Math.max(0, state.sanity - outcome.sc);
  state.time = timeAdd(state.time, outcome.ta);
  state.overtime += outcome.ot;

  showStatChange("-" + outcome.sc + "% Sanity");

  /* Show popup if any */
  if (outcome.pop) {
    setTimeout(function() {
      showPopup(outcome.pop[0], outcome.pop[1], outcome.pop[2]);
    }, 500);
  }

  /* Check for breakdown */
  if (state.sanity <= 0) {
    setTimeout(function() { breakdownEnding(); }, 800);
    return;
  }

  /* Show outcome */
  var isLastRound = (roundNum >= 12);
  var nextLabel = isLastRound ? "See Your Fate \u2192" : "Next Round \u2192";
  var nextAction = isLastRound ? "gameOver()" : "nextRound()";

  var html = '<div class="card">' +
    renderStats() +
    renderProgress() +
    '<div class="outcome"><p>' + outcome.text + '</p></div>' +
    '<button class="next-btn" onclick="' + nextAction + '">' + nextLabel + '</button>' +
    '</div>';

  app.innerHTML = html;
  document.querySelector(".game-container").classList.add("screen-shake");
  setTimeout(function() {
    document.querySelector(".game-container").classList.remove("screen-shake");
  }, 500);
}

/* ==========================
   BREAKDOWN ENDING (Sanity = 0)
   ========================== */
function breakdownEnding() {
  SlackSimulator.stop();
  cleanupSwipe();
  SFX.alarm();

  var bd = BREAKDOWNS[state.char];
  if (!bd) bd = { emoji: "\ud83d\udca5", title: "Mental Breakdown", text: "You've lost all sanity. The office has consumed you." };

  var overlay = document.createElement("div");
  overlay.className = "breakdown-overlay";
  overlay.innerHTML =
    '<div style="text-align:center;max-width:500px;padding:40px">' +
    '<div style="font-size:6rem;animation:spin 1s linear infinite">' + bd.emoji + '</div>' +
    '<div style="font-size:2rem;font-weight:900;color:#f43f5e;margin:16px 0">' + bd.title + '</div>' +
    '<div style="font-size:1rem;color:#c4c9d4;line-height:1.6;margin-bottom:24px">' + bd.text + '</div>' +
    '<div style="font-size:0.85rem;color:#8f96a3;margin-bottom:24px">Your sanity reached 0% at Round ' + state.round + '</div>' +
    '<button class="next-btn" onclick="this.parentNode.parentNode.remove();gameOver();" style="background:linear-gradient(135deg,#f43f5e,#f59e0b)">See Your Final Stats</button>' +
    '</div>';
  document.body.appendChild(overlay);
}

/* ==========================
   GAME OVER
   ========================== */
function gameOver() {
  SlackSimulator.stop();
  cleanupSwipe();
  SFX.glitch();

  var ch = CHARACTERS[state.char];
  var ending = ENDINGS[state.char] || "You survived. Barely.";

  /* Add to leaderboard */
  Leaderboard.addScore(ch.name, state.sanity, state.overtime, state.time);

  var html = '<div class="card">' +
    '<div class="game-over-title">YOU NEVER LEFT</div>' +
    '<div style="text-align:center;color:#8f96a3;margin-bottom:24px">The office always wins.</div>' +
    '<div class="final-stats">' +
    '<div class="final-stat"><div class="final-stat-value" style="color:#f43f5e">' + state.sanity + '%</div><div class="final-stat-label">Sanity Remaining</div></div>' +
    '<div class="final-stat"><div class="final-stat-value" style="color:#f59e0b">' + state.time + '</div><div class="final-stat-label">Final Time</div></div>' +
    '<div class="final-stat"><div class="final-stat-value" style="color:#6366f1">' + state.overtime + 'h</div><div class="final-stat-label">Unpaid Overtime</div></div>' +
    '<div class="final-stat"><div class="final-stat-value" style="color:#22c55e">' + state.round + '</div><div class="final-stat-label">Rounds Survived</div></div>' +
    '</div>' +
    '<div style="text-align:center;margin:24px 0">' +
    '<span style="font-size:3rem">' + ch.emoji + '</span>' +
    '<div style="font-weight:900;font-size:1.3rem;color:#fff;margin-top:8px">' + ch.name + ' \u2014 ' + ch.tag + '</div>' +
    '</div>' +
    '<div style="background:rgba(30,30,60,0.6);border:1px solid rgba(99,102,241,0.15);border-radius:16px;padding:20px;margin-bottom:24px;text-align:center">' +
    '<div style="color:#f59e0b;font-weight:700;font-size:0.85rem;margin-bottom:8px">YOUR ENDING</div>' +
    '<div style="color:#c4c9d4;line-height:1.6">' + ending + '</div>' +
    '</div>';

  /* Result card */
  html += '<div class="result-card-wrap" id="resultCardWrap" style="text-align:center;margin-bottom:24px">' +
    '<canvas id="resultCanvas" width="600" height="800" style="max-width:100%;border-radius:12px;display:none"></canvas>' +
    '<div style="margin-top:12px">' +
    '<button class="share-btn" onclick="showResultCard()" style="margin-right:8px">\ud83c\udfa8 Generate Result Card</button>' +
    '<button class="share-btn" id="downloadBtn" onclick="downloadCard()" style="display:none">\ud83d\udcbe Download</button>' +
    '</div></div>';

  /* Leaderboard */
  html += Leaderboard.renderHTML();

  /* Play again */
  html += '<button class="play-again-btn" onclick="showTitle()">\ud83d\udd04 Try Another Character</button>' +
    '</div>';

  app.innerHTML = html;
}

/* --- Result card generation --- */
function showResultCard() {
  var ch = CHARACTERS[state.char];
  generateResultCard(state, ch);
  var canvas = document.getElementById("resultCanvas");
  if (canvas) canvas.style.display = "block";
  var dlBtn = document.getElementById("downloadBtn");
  if (dlBtn) dlBtn.style.display = "inline-block";
}

function downloadCard() {
  var canvas = document.getElementById("resultCanvas");
  if (!canvas) return;
  var link = document.createElement("a");
  link.download = "just-let-me-go-home-" + state.char + ".png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* ==========================
   SWIPE CONTROLS
   ========================== */
function setupChoiceSwipe(handlerName) {
  if (!isMobile()) return;
  cleanupSwipe();
  _swipeCleanup = setupSwipeControls(
    function() { window[handlerName](0); },
    function() { window[handlerName](1); }
  );
}

function cleanupSwipe() {
  if (_swipeCleanup) {
    _swipeCleanup();
    _swipeCleanup = null;
  }
}

function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
}

/* ==========================
   INITIALIZE
   ========================== */
showTitle();
