(() => {
  const $ = (id) => document.getElementById(id);
  const balanceEl = $("balance");
  const bestEl = $("best");
  const multiplierEl = $("multiplier");
  const roundPointsEl = $("roundPoints");
  const statusEl = $("flightStatus");
  const messageEl = $("message");
  const startButton = $("startButton");
  const landButton = $("landButton");
  const historyEl = $("history");
  const soundToggle = $("soundToggle");
  const helpDialog = $("helpDialog");

  const STORAGE_KEY = "jetrushx-save-v1";
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (_) { return {}; }
  })();

  let balance = Number.isFinite(saved.balance) ? saved.balance : 100000;
  let best = Number.isFinite(saved.best) ? saved.best : 0;
  let history = Array.isArray(saved.history) ? saved.history.slice(0, 8) : [];
  let active = false;
  let elapsed = 0;
  let multiplier = 1;
  let roundPoints = 0;
  let flightLimit = 0;
  let soundOn = true;
  let audioContext = null;
  let plane;
  let clouds = [];
  let trail = [];
  let sceneRef;

  const format = (n) => Math.floor(n).toLocaleString("en-US");
  const persist = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({balance,best,history})); } catch (_) {}
  };
  const renderHistory = () => {
    historyEl.innerHTML = "";
    if (!history.length) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "Your completed flights will appear here.";
      historyEl.appendChild(li);
      return;
    }
    history.forEach((item) => {
      const li = document.createElement("li");
      const label = document.createElement("span");
      const score = document.createElement("strong");
      label.textContent = item.label;
      score.textContent = "+" + format(item.points) + " pts";
      li.append(label, score);
      historyEl.appendChild(li);
    });
  };
  const updateHud = () => {
    balanceEl.textContent = format(balance);
    bestEl.textContent = best.toFixed(2) + "×";
    multiplierEl.textContent = multiplier.toFixed(2) + "×";
    roundPointsEl.textContent = "FLIGHT SCORE · " + format(roundPoints) + " PTS";
  };
  const setMessage = (text) => { messageEl.textContent = text; };
  const beep = (frequency = 520, duration = 0.07) => {
    if (!soundOn) return;
    try {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = "sine";
      gain.gain.setValueAtTime(0.045, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(); oscillator.stop(audioContext.currentTime + duration);
    } catch (_) {}
  };

  class FlightScene extends Phaser.Scene {
    constructor() { super("FlightScene"); }
    create() {
      sceneRef = this;
      const { width, height } = this.scale;
      this.sky = this.add.graphics();
      this.drawSky(width, height);
      this.cloudLayer = this.add.graphics();
      for (let i = 0; i < 7; i++) {
        clouds.push({x: Phaser.Math.Between(0,width), y: Phaser.Math.Between(35,height-65), s: Phaser.Math.FloatBetween(.65,1.35), speed: Phaser.Math.FloatBetween(10,24)});
      }
      this.drawClouds();
      this.planeGraphic = this.add.graphics();
      plane = this.planeGraphic;
      this.drawPlane(width * .28, height * .57, 1);
      this.stars = this.add.graphics();
      this.input.on("pointerdown", () => {
        if (active) landFlight();
        else if (!active) startFlight();
      });
      this.scale.on("resize", (size) => {
        this.drawSky(size.width,size.height);
        this.drawClouds();
      });
    }
    drawSky(w,h) {
      this.sky.clear();
      this.sky.fillGradientStyle(0x66c8ed,0x66c8ed,0xd5f7ff,0xd5f7ff,1);
      this.sky.fillRect(0,0,w,h);
      this.sky.fillStyle(0xffe6a0,0.95); this.sky.fillCircle(w*.82,h*.19,28);
      this.sky.fillStyle(0x4fa7be,0.22); this.sky.fillEllipse(w*.5,h*.92,w*1.3,80);
      this.sky.fillStyle(0x338da9,0.18); this.sky.fillEllipse(w*.1,h*.96,w*.8,65);
    }
    drawClouds() {
      if (!this.cloudLayer) return;
      this.cloudLayer.clear();
      clouds.forEach(c => {
        this.cloudLayer.fillStyle(0xffffff,0.75);
        const x=c.x,y=c.y,s=c.s;
        this.cloudLayer.fillEllipse(x,y,48*s,18*s);
        this.cloudLayer.fillCircle(x-13*s,y-5*s,10*s);
        this.cloudLayer.fillCircle(x+2*s,y-9*s,13*s);
        this.cloudLayer.fillCircle(x+17*s,y-3*s,9*s);
      });
    }
    drawPlane(x,y,scale=1) {
      this.planeGraphic.clear();
      this.planeGraphic.fillStyle(0x087caa,1);
      this.planeGraphic.fillTriangle(x-34*scale,y+8*scale,x+23*scale,y+4*scale,x-10*scale,y-9*scale);
      this.planeGraphic.fillStyle(0x064d78,1);
      this.planeGraphic.fillTriangle(x-4*scale,y+2*scale,x-20*scale,y+20*scale,x+11*scale,y+5*scale);
      this.planeGraphic.fillStyle(0xffd166,1);
      this.planeGraphic.fillTriangle(x+23*scale,y+4*scale,x+37*scale,y+1*scale,x+24*scale,y+8*scale);
      this.planeGraphic.fillStyle(0xffffff,1);
      this.planeGraphic.fillTriangle(x-20*scale,y-4*scale,x-31*scale,y-12*scale,x-25*scale,y+1*scale);
      this.planeGraphic.fillStyle(0xeffcff,1);
      this.planeGraphic.fillEllipse(x+2*scale,y-1*scale,24*scale,5*scale);
    }
    update(time, delta) {
      const dt = delta / 1000;
      clouds.forEach(c => { c.x -= c.speed * dt; if (c.x < -45) c.x = this.scale.width + 45; });
      this.drawClouds();
      if (active) {
        elapsed += dt;
        multiplier = 1 + elapsed * 0.18 + elapsed * elapsed * 0.006;
        roundPoints = Math.floor(elapsed * 90 * multiplier);
        const x = this.scale.width * (0.28 + Math.min(elapsed * 0.018,0.32));
        const y = this.scale.height * (0.57 - Math.min(elapsed * 2.2,75));
        this.drawPlane(x,y,1);
        this.planeGraphic.rotation = Math.sin(time/190) * 0.035;
        updateHud();
        if (elapsed >= flightLimit) endFlight();
      } else {
        this.drawPlane(this.scale.width*.28,this.scale.height*.57 + Math.sin(time/450)*4,1);
      }
    }
  }

  const game = new Phaser.Game({
    type: Phaser.CANVAS,
    parent: "game",
    width: 900,
    height: 300,
    transparent: true,
    backgroundColor: "rgba(0,0,0,0)",
    scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH },
    render: { antialias: true, pixelArt: false },
    scene: [FlightScene]
  });

  function startFlight() {
    if (active) return;
    active = true; elapsed = 0; multiplier = 1; roundPoints = 0;
    flightLimit = Phaser.Math.FloatBetween(7, 22);
    statusEl.textContent = "IN FLIGHT · TAP TO LAND";
    startButton.disabled = true;
    startButton.textContent = "✈ Flying…";
    landButton.disabled = false;
    setMessage("You're airborne. Land whenever you want to save this flight score.");
    updateHud(); beep(660,.12);
  }
  function landFlight() {
    if (!active) return;
    active = false;
    const earned = roundPoints;
    balance += earned;
    best = Math.max(best,multiplier);
    history.unshift({label: multiplier.toFixed(2)+"× flight",points:earned});
    history = history.slice(0,8);
    statusEl.textContent = "SAFE LANDING!";
    startButton.disabled = false;
    startButton.textContent = "✈ Fly again";
    landButton.disabled = true;
    setMessage("Nice landing! " + format(earned) + " points added to your saved balance.");
    persist(); renderHistory(); updateHud(); beep(820,.14);
  }
  function endFlight() {
    if (!active) return;
    active = false;
    best = Math.max(best,multiplier);
    statusEl.textContent = "FLIGHT ENDED";
    startButton.disabled = false;
    startButton.textContent = "✈ Try again";
    landButton.disabled = true;
    roundPoints = 0;
    setMessage("That flight ended before landing. Your saved points are safe; this round's score was not banked.");
    persist(); updateHud(); beep(190,.22);
  }

  startButton.addEventListener("click",startFlight);
  landButton.addEventListener("click",landFlight);
  soundToggle.addEventListener("click",() => {
    soundOn = !soundOn;
    soundToggle.innerHTML = soundOn ? "♫ <span>Sound on</span>" : "♪ <span>Sound off</span>";
    if (soundOn) beep();
  });
  $("helpButton").addEventListener("click",() => helpDialog.showModal());
  $("closeHelp").addEventListener("click",() => helpDialog.close());
  helpDialog.addEventListener("click",(event) => { if(event.target === helpDialog) helpDialog.close(); });

  renderHistory(); updateHud();
})();