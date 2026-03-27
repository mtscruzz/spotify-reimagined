// ── State ──
const state = {
  playing: true,
  liked: true,
  progress: 0,
  bpm: 72,
  accentColor: '#1db954',
  track: { icon: '🌿', name: 'Lo-Fi Dreaming', artist: 'ChillHop Music', bg: '#1a3a2a', accent: '#1db954', bpm: 72 },
  dockVisible: true,
};

// ── DOM refs ──
const orb1 = document.getElementById('orb1');
const orb2 = document.getElementById('orb2');
const moodSlider = document.getElementById('moodSlider');
const moodLabel = document.getElementById('moodLabel');
const moodSectionTitle = document.getElementById('moodSectionTitle');
const trackArt = document.getElementById('trackArt');
const trackName = document.getElementById('trackName');
const trackArtist = document.getElementById('trackArtist');
const heartBtn = document.getElementById('heartBtn');
const playBtn = document.getElementById('playBtn');
const progressFill = document.getElementById('progressFill');
const dockFill = document.getElementById('dockFill');
const currentTime = document.getElementById('currentTime');
const waveformEl = document.getElementById('waveform');
const floatingDock = document.getElementById('floatingDock');
const dockArt = document.getElementById('dockArt');
const dockName = document.getElementById('dockName');
const dockPlayBtn = document.getElementById('dockPlayBtn');
const dockClose = document.getElementById('dockClose');
const aiDrawer = document.getElementById('aiDrawer');
const aiOverlay = document.getElementById('aiOverlay');
const aiClose = document.getElementById('aiClose');
const aiToggleBtn = document.getElementById('aiToggleBtn');
const aiChatTrigger = document.getElementById('aiChatTrigger');
const aiMessages = document.getElementById('aiMessages');
const aiInput = document.getElementById('aiInput');
const aiSend = document.getElementById('aiSend');
const playerBar = document.getElementById('playerBar');
const vizLabel = document.getElementById('vizLabel');

// ── Waveform bars ──
const wvHeights = [5,10,15,8,18,12,7,20,13,9,16,11,8,15,6];
wvHeights.forEach((h, i) => {
  const bar = document.createElement('div');
  bar.className = 'wv-bar';
  bar.style.setProperty('--h', h + 'px');
  bar.style.setProperty('--dur', (0.45 + Math.random() * 0.9).toFixed(2) + 's');
  bar.style.animationDelay = (i * 0.04) + 's';
  waveformEl.appendChild(bar);
});

// ── Mood Dial ──
const moods = [
  { range: [0,20],  label: '😌 Meditativo',    color1: '#4a90d9', color2: '#2d5a8a', s1: '340px', s2: '200px' },
  { range: [21,40], label: '🌿 Relaxante',      color1: '#1db954', color2: '#0d6b32', s1: '370px', s2: '240px' },
  { range: [41,60], label: '— Equilibrado —',   color1: '#1db954', color2: '#444',    s1: '410px', s2: '300px' },
  { range: [61,80], label: '⚡ Animado',         color1: '#ff9500', color2: '#b36a00', s1: '440px', s2: '280px' },
  { range: [81,100],label: '🔥 Máxima Energia', color1: '#ff3b3b', color2: '#a00',    s1: '480px', s2: '320px' },
];

moodSlider.addEventListener('input', function () {
  const v = parseInt(this.value);
  this.style.setProperty('--pct', v + '%');
  const mood = moods.find(m => v >= m.range[0] && v <= m.range[1]) || moods[2];
  moodLabel.textContent = mood.label;
  moodSectionTitle.textContent = 'Mood Match — ' + mood.label.replace(/^[^ ]+ /, '');
  orb1.style.background = mood.color1;
  orb2.style.background = mood.color2;
  orb1.style.width = orb1.style.height = mood.s1;
  orb2.style.width = orb2.style.height = mood.s2;
});
// init slider display
moodSlider.style.setProperty('--pct', '50%');

// ── Track selection ──
document.querySelectorAll('.album-card').forEach(card => {
  card.addEventListener('click', () => {
    selectTrack({
      icon: card.dataset.icon,
      name: card.dataset.name,
      artist: card.dataset.artist,
      bg: card.dataset.bg,
      accent: card.dataset.accent,
      bpm: parseInt(card.dataset.bpm),
    });
  });
});

function selectTrack(track) {
  state.track = track;
  state.bpm = track.bpm;
  state.progress = 0;
  state.playing = true;

  // Update player
  trackArt.textContent = track.icon;
  trackArt.style.background = `linear-gradient(135deg, ${track.bg}, #050505)`;
  trackName.textContent = track.name;
  trackArtist.textContent = track.artist;

  // Update dock
  dockArt.textContent = track.icon;
  dockName.textContent = track.name;

  // Update orb accent
  orb1.style.background = track.accent;
  state.accentColor = track.accent;

  // Update visualizer label
  vizLabel.textContent = `${track.name} · ${track.bpm} BPM`;

  // Update waveform color + speed
  const wvBars = waveformEl.querySelectorAll('.wv-bar');
  const speedFactor = 72 / track.bpm;
  wvBars.forEach(bar => {
    bar.style.background = hexToRgba(track.accent, 0.75);
    const base = parseFloat(bar.style.getPropertyValue('--dur'));
    bar.style.setProperty('--dur', (base * speedFactor).toFixed(2) + 's');
  });

  playBtn.textContent = '⏸';
  dockPlayBtn.textContent = '⏸';

  // Beat sync restart
  restartBeat();

  // Highlight active card
  document.querySelectorAll('.album-card').forEach(c => c.classList.remove('playing'));
  document.querySelectorAll('.album-card').forEach(c => {
    if (c.dataset.name === track.name) c.classList.add('playing');
  });
}

// ── Progress ──
let progressInterval;
function startProgress() {
  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    if (!state.playing) return;
    state.progress = Math.min(state.progress + 0.06, 100);
    progressFill.style.width = state.progress + '%';
    dockFill.style.width = state.progress + '%';
    const totalSecs = 224;
    const elapsed = Math.floor((state.progress / 100) * totalSecs);
    const m = Math.floor(elapsed / 60);
    const s = elapsed % 60;
    currentTime.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    if (state.progress >= 100) clearInterval(progressInterval);
  }, 150);
}
startProgress();

// ── Play / Pause ──
function togglePlay() {
  state.playing = !state.playing;
  const icon = state.playing ? '⏸' : '▶';
  playBtn.textContent = icon;
  dockPlayBtn.textContent = icon;
  if (state.playing) restartBeat();
  else clearInterval(beatInterval);
}
playBtn.addEventListener('click', togglePlay);
dockPlayBtn.addEventListener('click', togglePlay);

// ── Heart ──
heartBtn.addEventListener('click', () => {
  state.liked = !state.liked;
  heartBtn.classList.toggle('liked', state.liked);
  heartBtn.textContent = state.liked ? '♥' : '♡';
});

// ── Floating Dock ──
dockClose.addEventListener('click', () => {
  state.dockVisible = false;
  floatingDock.classList.add('hidden');
});

// ── Beat-Sync UI ──
let beatInterval;
function restartBeat() {
  clearInterval(beatInterval);
  if (!state.playing) return;
  const intervalMs = (60 / state.bpm) * 1000;
  beatInterval = setInterval(() => {
    if (!state.playing) return;
    // Pulse player bar
    playerBar.classList.remove('beat-pulse');
    void playerBar.offsetWidth; // reflow
    playerBar.classList.add('beat-pulse');
    // Pulse track art
    trackArt.classList.remove('beat');
    void trackArt.offsetWidth;
    trackArt.classList.add('beat');
  }, intervalMs);
}
restartBeat();

// ── AI Curator Drawer ──
function openAI() {
  aiDrawer.classList.add('open');
  aiOverlay.classList.add('open');
  aiInput.focus();
}
function closeAI() {
  aiDrawer.classList.remove('open');
  aiOverlay.classList.remove('open');
}
aiChatTrigger.addEventListener('click', openAI);
aiToggleBtn.addEventListener('click', openAI);
aiClose.addEventListener('click', closeAI);
aiOverlay.addEventListener('click', closeAI);

// Keyboard shortcut ⌘K / Ctrl+K
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openAI(); }
  if (e.key === 'Escape') closeAI();
  if (e.key === ' ' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); togglePlay(); }
});

// AI responses
const aiResponses = [
  (msg) => {
    const lower = msg.toLowerCase();
    if (lower.includes('calmo') || lower.includes('relax') || lower.includes('lo-fi') || lower.includes('lofi'))
      return '🌿 Perfeito para relaxar! Recomendo: **Lo-Fi Dreaming** (ChillHop), **Glass** (Max Richter) e **Bloom** (Tycho). Quer que eu crie uma playlist "Slow Down" com essas e similares?';
    if (lower.includes('energ') || lower.includes('treino') || lower.includes('dança') || lower.includes('danca'))
      return '⚡ Hora de subir a energia! Olha isso: **Inferno** (Bicep · 140 BPM), **Surge** (ODESZA · 128 BPM) e algo do Four Tet. Ajusto o Mood Dial para máxima energia?';
    if (lower.includes('jazz') || lower.includes('piano'))
      return '🎹 Excelente escolha! Para jazz moderno: **Glass** (Max Richter), **Cosmos** (Jon Hopkins) ou explorar Nils Frahm. Gênero cerebral, perfeito para concentração.';
    if (lower.includes('playlist'))
      return '🎵 Vou montar uma playlist personalizada! Me conta: para qual momento é? Trabalho, treino, relaxar, festa ou viagem?';
    if (lower.includes('bpm') || lower.includes('ritmo'))
      return `🥁 A faixa atual tem **${state.bpm} BPM**. Para correr, o ideal é 160-180 BPM. Para relaxar, 60-90 BPM. Quer que eu filtre por BPM específico?`;
    if (lower.includes('parecido') || lower.includes('similar') || lower.includes('mais'))
      return `✨ Baseado em **${state.track.name}**, você vai curtir: Ocean Floor (Bonobo), Shimmer (Caribou) e algo do Floating Points. Tem tudo a ver com seu gosto!`;
    return `🎧 Entendido! Deixa eu pensar no melhor para "${msg}"… Que tal explorar **${state.track.name}** primeiro e depois eu sugiro artistas parecidos?`;
  }
];

function addMessage(text, role) {
  const div = document.createElement('div');
  div.className = `ai-msg ${role}`;
  div.innerHTML = `<div class="msg-bubble">${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>`;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return div;
}

function sendAIMessage() {
  const text = aiInput.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  aiInput.value = '';

  // Typing indicator
  const typing = addMessage('', 'assistant typing');

  setTimeout(() => {
    typing.remove();
    const reply = aiResponses[0](text);
    addMessage(reply, 'assistant');
  }, 900 + Math.random() * 600);
}

aiSend.addEventListener('click', sendAIMessage);
aiInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendAIMessage(); });

// ── Spatial Audio Visualizer (Canvas) ──
const canvas = document.getElementById('spatialCanvas');
const ctx = canvas.getContext('2d');
let animFrame;
let vizTime = 0;

function resizeCanvas() {
  const container = canvas.parentElement;
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function drawVisualizer() {
  animFrame = requestAnimationFrame(drawVisualizer);
  if (!state.playing) return;

  const W = canvas.width, H = canvas.height;
  const beatMs = (60 / state.bpm) * 1000;
  vizTime += 16;

  ctx.clearRect(0, 0, W, H);

  // Parse accent color
  const accent = state.accentColor || '#1db954';
  const r = parseInt(accent.slice(1,3),16);
  const g = parseInt(accent.slice(3,5),16);
  const b = parseInt(accent.slice(5,7),16);

  const cx = W / 2, cy = H / 2;
  const beat = (vizTime % beatMs) / beatMs; // 0→1 each beat
  const beatPulse = Math.pow(Math.sin(beat * Math.PI), 2);

  // Draw circular rings
  const rings = 5;
  for (let i = 0; i < rings; i++) {
    const phase = (vizTime / beatMs + i / rings) % 1;
    const radius = 20 + phase * (Math.min(cx, cy) - 20);
    const alpha = (1 - phase) * 0.6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Draw frequency bars around the circle
  const bars = 48;
  const baseRadius = 30 + beatPulse * 8;
  for (let i = 0; i < bars; i++) {
    const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
    const t = vizTime / 1000;
    const noise = Math.sin(i * 0.4 + t * (state.bpm / 60) * 2) * 0.5
                + Math.sin(i * 0.7 + t * (state.bpm / 60) * 3) * 0.3
                + Math.sin(i * 1.3 + t * (state.bpm / 60)) * 0.2;
    const barH = 10 + (noise + 1) * 20 + beatPulse * 12;

    const x1 = cx + Math.cos(angle) * baseRadius;
    const y1 = cy + Math.sin(angle) * baseRadius;
    const x2 = cx + Math.cos(angle) * (baseRadius + barH);
    const y2 = cy + Math.sin(angle) * (baseRadius + barH);

    const alpha = 0.5 + (noise + 1) * 0.25;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Center dot pulse
  ctx.beginPath();
  ctx.arc(cx, cy, 5 + beatPulse * 5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${r},${g},${b},${0.6 + beatPulse * 0.4})`;
  ctx.fill();

  // BPM text
  ctx.fillStyle = `rgba(${r},${g},${b},0.35)`;
  ctx.font = '500 11px DM Sans, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${state.bpm} BPM`, cx, cy + 3);
}
drawVisualizer();

// ── Utils ──
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ── Nav active state ──
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    this.classList.add('active');
  });
});
