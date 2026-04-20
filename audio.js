/* ===========================================
   AUDIO.JS - Web Audio API Sound Effects
   Just Let Me Go Home
   =========================================== */

var SFX = (function() {
  var ctx = null;
  var masterGain = null;
  var _volume = 0.5;
  var _initialized = false;

  function init() {
    if (_initialized) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = ctx.createGain();
      masterGain.gain.value = _volume;
      masterGain.connect(ctx.destination);
      _initialized = true;
    } catch(e) {
      console.warn("Web Audio API not supported");
    }
  }

  function ensureCtx() {
    if (!_initialized) init();
    if (ctx && ctx.state === "suspended") {
      ctx.resume();
    }
    return _initialized;
  }

  function createNoise(duration) {
    var sampleRate = ctx.sampleRate;
    var length = sampleRate * duration;
    var buffer = ctx.createBuffer(1, length, sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    var source = ctx.createBufferSource();
    source.buffer = buffer;
    return source;
  }

  return {
    setVolume: function(v) {
      _volume = Math.max(0, Math.min(1, v));
      if (masterGain) masterGain.gain.value = _volume;
    },

    getVolume: function() { return _volume; },

    initOnInteraction: function() { init(); },

    ping: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.15);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    },

    sigh: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var noise = createNoise(0.6);
      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + 0.6);
      filter.Q.value = 2;
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
      noise.stop(now + 0.6);
    },

    slam: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var noise = createNoise(0.15);
      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(300, now);
      filter.frequency.exponentialRampToValueAtTime(80, now + 0.15);
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
      noise.stop(now + 0.15);
    },

    type: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var noise = createNoise(0.03);
      var filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 4000;
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.03);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
      noise.stop(now + 0.03);
    },

    alarm: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(600, now);
      for (var i = 0; i < 6; i++) {
        osc.frequency.setValueAtTime(600, now + i * 0.1);
        osc.frequency.setValueAtTime(900, now + i * 0.1 + 0.05);
      }
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.setValueAtTime(0.15, now + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.6);
    },

    glitch: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      for (var i = 0; i < 5; i++) {
        var noise = createNoise(0.04);
        var gain = ctx.createGain();
        gain.gain.setValueAtTime(0.3, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.04);
        noise.connect(gain);
        gain.connect(masterGain);
        noise.start(now + i * 0.08);
        noise.stop(now + i * 0.08 + 0.04);
      }
    },

    scream: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var osc2 = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.5);
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(6, now);
      var modGain = ctx.createGain();
      modGain.gain.value = 50;
      osc2.connect(modGain);
      modGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.setValueAtTime(0.2, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.5);
      osc2.stop(now + 0.5);
    },

    money: function() {
      if (!ensureCtx()) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1500, now);
      osc.frequency.setValueAtTime(2000, now + 0.08);
      osc.frequency.setValueAtTime(2500, now + 0.16);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.setValueAtTime(0.25, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.35);
    }
  };
})();

/* Auto-init on first interaction */
document.addEventListener("click", function() { SFX.initOnInteraction(); }, { once: true });
document.addEventListener("touchstart", function() { SFX.initOnInteraction(); }, { once: true });
