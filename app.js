// ============================================================
// APP.JS — Escape Game Management STMG
// Logique principale du jeu
// ============================================================

'use strict';

const app = (() => {

  // ============================================================
  // STATE
  // ============================================================
  let state = {
    player: { name: '', class: '' },
    started: false,
    paused: false,
    muted: false,
    timerInterval: null,
    timeLeft: 7200, // 2h in seconds
    totalScore: 0,
    currentLevel: 1,
    currentMission: null,

    level1: {
      completed: false,
      score: 0,
      missions: {
        '1-1': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 },
        '1-2': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 },
        '1-3': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 },
        '1-4': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 }
      }
    },
    level2: {
      unlocked: false,
      completed: false,
      score: 0,
      missions: {
        '2-1': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 },
        '2-2': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 },
        '2-3': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 },
        '2-4': { done: false, score: 0, hintsUsed: 0, hintsLeft: 3 }
      }
    },
    finale: {
      unlocked: false,
      completed: false,
      score: 0,
      hintsLeft: 5
    },
    badges: [],

    // Quiz 1.1
    quiz: {
      questions: [],
      currentIndex: 0,
      correctCount: 0,
      wrongAnswers: []
    },

    // Drag & drop 1.2
    dd: {
      placed: {},
      selectedItem: null
    },

    // SWOT 1.3
    swot: {
      placed: {},
      selectedElement: null
    },

    // Scenarios 1.4
    scenarios: {
      currentIndex: 0,
      correctCount: 0,
      answered: []
    },

    // Timeline 2.1
    timeline: {
      scenario: 'interne',
      slots: [],
      source: [],
      selectedItem: null
    },

    // Memory 2.2
    memory: {
      cards: [],
      flipped: [],
      matched: [],
      attempts: 0,
      locked: false
    },

    // Simulation 2.3
    simulation: {
      currentIndex: 0,
      correctCount: 0
    },

    // Cas 2.4
    casEtude: {
      answers: {},
      score: 0
    },

    // Mots croisés
    crossword: {
      grid: [],
      answers: [],
      revealed: []
    }
  };

  // ============================================================
  // INIT
  // ============================================================
  function init() {
    checkSavedGame();
    renderGlossaire();
    setupAutoSave();
  }

  function checkSavedGame() {
    const saved = localStorage.getItem('escape_stmg_save');
    if (saved) {
      document.getElementById('save-notice').style.display = 'block';
    }
  }

  function setupAutoSave() {
    setInterval(() => {
      if (state.started) saveGame();
    }, 30000);
  }

  // ============================================================
  // GAME FLOW
  // ============================================================
  function startGame() {
    const name = document.getElementById('player-name').value.trim() || 'Agent';
    const cls = document.getElementById('player-class').value.trim() || 'Première STMG';
    state.player = { name, class: cls };
    state.started = true;
    showScreen('game');
    showHUD();
    startTimer();
    updateHUD();
    show('intro-level1');
    toast('Mission commencée ! Bonne chance ' + name + ' ! 🚀', 'success', 4000);
  }

  function loadSave() {
    const saved = localStorage.getItem('escape_stmg_save');
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
      state.started = true;
      showScreen('game');
      showHUD();
      startTimer();
      updateHUD();
      resumeFromSave();
      toast('Partie chargée ! Bienvenue de retour ' + state.player.name + ' 👋', 'info', 3000);
    } catch (e) {
      toast('Erreur lors du chargement de la sauvegarde.', 'error');
    }
  }

  function clearSave() {
    localStorage.removeItem('escape_stmg_save');
    document.getElementById('save-notice').style.display = 'none';
    toast('Sauvegarde supprimée. Nouvelle partie !', 'info');
  }

  function saveGame() {
    const toSave = {
      player: state.player,
      timeLeft: state.timeLeft,
      totalScore: state.totalScore,
      currentLevel: state.currentLevel,
      currentMission: state.currentMission,
      level1: state.level1,
      level2: state.level2,
      finale: state.finale,
      badges: state.badges
    };
    localStorage.setItem('escape_stmg_save', JSON.stringify(toSave));
  }

  function resumeFromSave() {
    if (state.finale.completed) {
      showFinalScreen();
    } else if (state.finale.unlocked) {
      startFinalMission();
    } else if (state.level2.unlocked && state.level2.completed) {
      show('validation-level2');
    } else if (state.level2.unlocked) {
      startLevel2();
    } else if (state.level1.completed) {
      show('validation-level1');
      animateCode('code-niveau1', GAME_DATA.codes_secrets.niveau1);
    } else {
      startLevel1();
    }
  }

  // ============================================================
  // SCREENS
  // ============================================================
  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active');
      s.style.display = 'none';
    });
    const target = document.getElementById('screen-' + name);
    if (target) {
      target.classList.add('active');
      target.style.display = name === 'welcome' ? 'flex' : 'block';
    }
  }

  function show(id) {
    document.querySelectorAll('#game-content > div').forEach(d => d.classList.add('hidden'));
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function showHUD() { document.getElementById('game-hud').classList.remove('hidden'); }
  function hideHUD() { document.getElementById('game-hud').classList.add('hidden'); }

  // ============================================================
  // TIMER
  // ============================================================
  function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (state.paused) return;
      state.timeLeft--;
      updateTimerDisplay();
      checkTimeAlerts();
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        showFinalScreen(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const h = Math.floor(state.timeLeft / 3600);
    const m = Math.floor((state.timeLeft % 3600) / 60);
    const s = state.timeLeft % 60;
    const str = `${pad(h)}:${pad(m)}:${pad(s)}`;
    const el = document.getElementById('timer-display');
    if (!el) return;
    el.textContent = str;
    el.className = 'timer';
    if (state.timeLeft <= 600) el.classList.add('red');
    else if (state.timeLeft <= 1800) el.classList.add('orange');
    document.getElementById('pause-time-display').textContent = str;
  }

  function checkTimeAlerts() {
    const alerts = { 3600: '60', 1800: '30', 600: '10' };
    const key = Object.keys(alerts).find(k => parseInt(k) === state.timeLeft);
    if (key) {
      const msg = GAME_DATA.messages.temps_alerte[alerts[key]];
      toast(msg, 'warning', 5000);
    }
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  // ============================================================
  // PAUSE
  // ============================================================
  function togglePause() {
    state.paused = !state.paused;
    const modal = document.getElementById('modal-pause');
    const btn = document.getElementById('btn-pause');
    if (state.paused) {
      modal.classList.remove('hidden');
      btn.textContent = '▶';
    } else {
      modal.classList.add('hidden');
      btn.textContent = '⏸';
    }
  }

  // ============================================================
  // HUD
  // ============================================================
  function updateHUD(levelName, missionName) {
    document.getElementById('hud-score').textContent = state.totalScore;
    if (levelName) document.getElementById('hud-level-name').textContent = levelName;
    if (missionName) document.getElementById('hud-mission-name').textContent = missionName;
  }

  function updateHintsDisplay(missionId) {
    const mission = getMissionState(missionId);
    if (!mission) return;
    const hintsLeft = mission.hintsLeft;
    const hintBtn = document.getElementById('hint-btn-' + missionId);
    const hintsRem = document.getElementById('hints-remaining-' + missionId);
    const hintsDots = document.getElementById('hints-display');
    if (hintsRem) hintsRem.textContent = hintsLeft;
    if (hintsDots) hintsDots.textContent = '●'.repeat(hintsLeft) + '○'.repeat(3 - Math.min(hintsLeft, 3));
    if (hintBtn && hintsLeft === 0) hintBtn.disabled = true;
  }

  function getMissionState(missionId) {
    if (missionId === 'finale') return state.finale;
    const [lvl] = missionId.split('-');
    return state['level' + lvl]?.missions?.[missionId];
  }

  // ============================================================
  // SOUND (simple beeps via AudioContext)
  // ============================================================
  function playSound(type) {
    if (state.muted) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (type === 'correct') {
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'error') {
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.setValueAtTime(220, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'levelup') {
        [523, 659, 784, 1047].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g); g.connect(ctx.destination);
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.12);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.2);
          o.start(ctx.currentTime + i * 0.12);
          o.stop(ctx.currentTime + i * 0.12 + 0.2);
        });
      }
    } catch(e) {}
  }

  function toggleMute() {
    state.muted = !state.muted;
    document.getElementById('btn-mute').textContent = state.muted ? '🔇' : '🔊';
  }

  // ============================================================
  // CONFETTIS
  // ============================================================
  function launchConfetti(count = 80) {
    const container = document.getElementById('confetti-container');
    const colors = ['#f59e0b','#3b82f6','#10b981','#ef4444','#8b5cf6','#f97316','#fcd34d'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.cssText = `
        left: ${Math.random() * 100}%;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        width: ${Math.random() * 10 + 6}px;
        height: ${Math.random() * 10 + 6}px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        animation-duration: ${Math.random() * 2 + 2}s;
        animation-delay: ${Math.random() * 1}s;
      `;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }

  // ============================================================
  // TOAST
  // ============================================================
  function toast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'toastOut 0.3s ease forwards';
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  // ============================================================
  // FULLSCREEN
  // ============================================================
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      document.getElementById('btn-fullscreen').textContent = '⛶';
    } else {
      document.exitFullscreen?.();
    }
  }

  // ============================================================
  // GLOSSAIRE
  // ============================================================
  let glossaireFilter = { text: '', category: 'all' };
  let expandedGlossaireItem = null;

  function renderGlossaire() {
    const list = document.getElementById('glossaire-list');
    if (!list) return;
    const items = GAME_DATA.glossaire.filter(item => {
      const matchText = !glossaireFilter.text ||
        item.terme.toLowerCase().includes(glossaireFilter.text.toLowerCase()) ||
        item.definition.toLowerCase().includes(glossaireFilter.text.toLowerCase());
      const matchCat = glossaireFilter.category === 'all' || item.categorie === glossaireFilter.category;
      return matchText && matchCat;
    });
    list.innerHTML = items.map(item => `
      <div class="glossaire-item ${expandedGlossaireItem === item.id ? 'expanded' : ''}"
           onclick="app.toggleGlossaireItem('${item.id}')">
        <div class="glossaire-term-row">
          <span class="glossaire-term">${item.terme}</span>
          <div style="display:flex;align-items:center;gap:.5rem">
            <span class="glossaire-cat">${item.categorie}</span>
            <span class="glossaire-expand">${expandedGlossaireItem === item.id ? '▲' : '▼'}</span>
          </div>
        </div>
        <div class="glossaire-details">
          <p class="glossaire-def">${item.definition}</p>
          <div class="glossaire-exemple">💡 <em>${item.exemple}</em></div>
          <div class="glossaire-mots">
            ${item.motsClés.map(m => `<span class="mot-cle">${m}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
    if (items.length === 0) list.innerHTML = '<p style="color:var(--gray-500);text-align:center;padding:2rem">Aucun terme trouvé.</p>';
  }

  function toggleGlossaireItem(id) {
    expandedGlossaireItem = expandedGlossaireItem === id ? null : id;
    renderGlossaire();
  }

  function filterGlossaire(text) {
    glossaireFilter.text = text;
    renderGlossaire();
  }

  function filterGlossaireCategory(cat, btn) {
    glossaireFilter.category = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGlossaire();
  }

  function showGlossaire() {
    expandedGlossaireItem = null;
    glossaireFilter = { text: '', category: 'all' };
    renderGlossaire();
    document.getElementById('modal-glossaire').classList.remove('hidden');
    document.getElementById('glossaire-search').value = '';
    document.querySelectorAll('.cat-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
  }

  function hideGlossaire() { document.getElementById('modal-glossaire').classList.add('hidden'); }

  // ============================================================
  // DASHBOARD
  // ============================================================
  function showDashboard() {
    const screen = document.getElementById('screen-dashboard');
    screen.style.display = 'flex';
    screen.style.flexDirection = 'column';

    document.getElementById('dash-player-name').textContent = state.player.name || 'Agent';
    document.getElementById('dash-player-class').textContent = state.player.class || 'Première STMG';
    document.getElementById('dash-score').textContent = state.totalScore;

    const titles = [
      [0, 'Analyste Junior'],
      [500, 'Consultant Stratégique'],
      [1000, 'Directeur Stratégique'],
      [2000, 'Expert en Stratégie'],
      [3000, 'Maître Stratège 🏆']
    ];
    const title = titles.slice().reverse().find(([pts]) => state.totalScore >= pts)?.[1] || 'Analyste Junior';
    document.getElementById('dash-player-title').textContent = title;

    const totalMissions = 8;
    const doneMissions = [
      ...Object.values(state.level1.missions),
      ...Object.values(state.level2.missions)
    ].filter(m => m.done).length + (state.finale.completed ? 1 : 0);
    const pct = Math.round((doneMissions / (totalMissions + 1)) * 100);

    document.getElementById('global-progress-fill').style.width = pct + '%';
    document.getElementById('global-progress-text').textContent = pct + '%';

    // Level 1 missions
    const m1 = document.getElementById('dash-missions1');
    const missions1 = [
      ['1-1', '📝 Quiz — Stratégies de domaine'],
      ['1-2', '🔗 Associer entreprises/stratégies'],
      ['1-3', '🧩 Puzzle SWOT Tesla'],
      ['1-4', '🎭 Jeu de rôle — Décisions']
    ];
    m1.innerHTML = missions1.map(([id, label]) => {
      const done = state.level1.missions[id].done;
      return `<div class="mission-status-item ${done ? 'done' : ''}">
        <span class="mission-status-icon">${done ? '✅' : '⏳'}</span>${label}
      </div>`;
    }).join('');
    document.getElementById('lvl1-progress').style.width = (missions1.filter(([id]) => state.level1.missions[id].done).length / 4 * 100) + '%';
    document.getElementById('lvl1-status').textContent = state.level1.completed ? '✅ Complété' : '🔓 En cours';

    // Level 2 missions
    const m2 = document.getElementById('dash-missions2');
    const missions2 = [
      ['2-1', '📅 Timeline croissance'],
      ['2-2', '🃏 Memory — Concepts'],
      ['2-3', '⚖️ Simulation décisions'],
      ['2-4', '🎬 Cas d\'entreprise LVMH']
    ];
    const lvl2card = document.getElementById('dash-level2');
    lvl2card.classList.toggle('locked', !state.level2.unlocked);
    m2.innerHTML = missions2.map(([id, label]) => {
      const done = state.level2.missions[id].done;
      return `<div class="mission-status-item ${done ? 'done' : ''}">
        <span class="mission-status-icon">${done ? '✅' : '⏳'}</span>${label}
      </div>`;
    }).join('');
    document.getElementById('lvl2-progress').style.width = (missions2.filter(([id]) => state.level2.missions[id].done).length / 4 * 100) + '%';
    document.getElementById('lvl2-status').textContent = !state.level2.unlocked ? '🔒 Verrouillé' : state.level2.completed ? '✅ Complété' : '🔓 En cours';

    // Final
    document.getElementById('dash-level-final').classList.toggle('locked', !state.finale.unlocked);
    document.getElementById('lvlfinal-status').textContent = state.finale.completed ? '✅ Complété' : state.finale.unlocked ? '🔓 En cours' : '🔒 Verrouillé';

    // Badges
    renderBadges('badges-grid');
  }

  function hideDashboard() {
    document.getElementById('screen-dashboard').style.display = 'none';
  }

  function renderBadges(containerId) {
    const allBadges = [
      { id: 'quiz_master', icon: '📝', name: 'Quiz Master', condition: 'Mission 1.1 ≥ 80%' },
      { id: 'strategiste', icon: '🎯', name: 'Stratégiste', condition: 'Niveau 1 complété' },
      { id: 'sherlock', icon: '🔍', name: 'Sherlock', condition: 'SWOT parfait' },
      { id: 'vp', icon: '👔', name: 'VP Stratégie', condition: 'Jeu de rôle 5/5' },
      { id: 'speed', icon: '⚡', name: 'Speed Runner', condition: '<1h30 au total' },
      { id: 'no_hints', icon: '🧠', name: 'Sans Filet', condition: '0 indice utilisé' },
      { id: 'memory_king', icon: '🃏', name: 'Mémoire d\'Éléphant', condition: 'Memory en <16 tentatives' },
      { id: 'champion', icon: '🏆', name: 'Champion', condition: 'Score ≥ 3000 pts' }
    ];
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = allBadges.map(b => `
      <div class="badge-item ${state.badges.includes(b.id) ? 'earned' : ''}">
        <span class="badge-icon">${b.icon}</span>
        <div class="badge-name">${b.name}</div>
      </div>
    `).join('');
  }

  function earnBadge(id) {
    if (state.badges.includes(id)) return;
    state.badges.push(id);
    const badges = {
      quiz_master: '📝 Badge "Quiz Master" débloqué !',
      strategiste: '🎯 Badge "Stratégiste" débloqué !',
      sherlock: '🔍 Badge "Sherlock" débloqué !',
      vp: '👔 Badge "VP Stratégie" débloqué !',
      speed: '⚡ Badge "Speed Runner" débloqué !',
      no_hints: '🧠 Badge "Sans Filet" débloqué !',
      memory_king: '🃏 Badge "Mémoire d\'Éléphant" débloqué !',
      champion: '🏆 Badge "Champion" débloqué !'
    };
    if (badges[id]) toast(badges[id], 'success', 5000);
    saveGame();
  }

  // ============================================================
  // HINTS
  // ============================================================
  const HINTS = {
    '1-1': [
      'Indice 1 : La spécialisation concentre les ressources sur UN seul domaine. La diversification les répartit sur PLUSIEURS.',
      'Indice 2 : La domination par les coûts vise le prix LE PLUS BAS. La différenciation vise la VALEUR PERÇUE la plus haute.',
      'Indice 3 : SWOT = Forces/Faiblesses (interne) + Opportunités/Menaces (externe). BCG = Part de marché vs Croissance.'
    ],
    '1-2': [
      'Indice 1 : Lidl → Coûts. Hermès → Différenciation haut. Michelin → Spécialisation.',
      'Indice 2 : LVMH est dans plusieurs secteurs du luxe = Diversification LIÉE. Bouygues est dans des secteurs sans lien = Diversification CONGLOMÉRALE.',
      'Indice 3 : Zara maîtrise de la conception à la vente = Intégration VERTICALE. Carrefour rachète des concurrents = Intégration HORIZONTALE.'
    ],
    '1-3': [
      'Indice 1 : Forces et Faiblesses sont INTERNES à l\'entreprise. Opportunités et Menaces viennent de l\'EXTÉRIEUR.',
      'Indice 2 : La technologie batterie et le réseau de Superchargeurs sont des FORCES internes de Tesla.',
      'Indice 3 : La concurrence chinoise (BYD) et la volatilité du lithium sont des MENACES externes pour Tesla.'
    ],
    '1-4': [
      'Indice 1 : Analyser si l\'entreprise a les compétences pour diversifier. Si non, la spécialisation est souvent préférable.',
      'Indice 2 : Dans le "ventre mou" du marché, la différenciation est préférable à vouloir concurrencer les discounters sur les prix.',
      'Indice 3 : Pour s\'internationaliser rapidement avec peu de ressources, les alliances et accords de licence sont souvent la meilleure option.'
    ],
    '2-1': [
      'Indice 1 : La croissance interne commence toujours par utiliser les ressources propres (autofinancement). La croissance externe commence par identifier une cible.',
      'Indice 2 : Dans la croissance interne, le recrutement précède l\'investissement productif. Dans la croissance externe, l\'audit précède la négociation.',
      'Indice 3 : La croissance externe se termine par la réalisation des synergies — les gains liés au regroupement des deux entités.'
    ],
    '2-2': [
      'Indice 1 : Alliance = coopération sans fusion, les entreprises restent indépendantes. Fusion = elles ne font plus qu\'une.',
      'Indice 2 : Joint-venture = création d\'une NOUVELLE société commune. OPA = offre d\'achat en bourse.',
      'Indice 3 : Synergie = 1+1=3. Externalisation = confier une activité à un prestataire externe.'
    ],
    '2-3': [
      'Indice 1 : Pour se développer rapidement sans ressources propres suffisantes, la croissance externe ou les accords de licence sont préférables.',
      'Indice 2 : Dans des secteurs très réglementés (pharmacie, taxis), la croissance interne est parfois impossible. La croissance externe est incontournable.',
      'Indice 3 : Pour une startup tech avec une technologie brevetée, les accords de licence permettent de s\'internationaliser sans investir directement.'
    ],
    'finale': [
      'Révélation d\'une lettre dans le mot sélectionné.'
    ]
  };

  function useHint(missionId) {
    const mission = getMissionState(missionId);
    if (!mission) return;
    if (missionId !== 'finale' && mission.hintsLeft <= 0) {
      toast('Plus d\'indices disponibles pour cette mission !', 'warning');
      return;
    }
    if (missionId === 'finale' && state.finale.hintsLeft <= 0) {
      toast('Plus d\'indices disponibles !', 'warning');
      return;
    }

    const hints = HINTS[missionId];
    const usedCount = missionId === 'finale' ? 5 - state.finale.hintsLeft : 3 - mission.hintsLeft;
    const hint = hints[Math.min(usedCount, hints.length - 1)];

    if (missionId === 'finale') {
      state.finale.hintsLeft--;
      revealCrosswordLetter();
    } else {
      mission.hintsLeft--;
      mission.hintsUsed++;
    }

    state.totalScore = Math.max(0, state.totalScore - 50);
    updateHUD();
    updateHintsDisplay(missionId);

    document.getElementById('hint-content').innerHTML = `<p>${hint}</p>`;
    document.getElementById('modal-hint').classList.remove('hidden');
  }

  function hideHint() { document.getElementById('modal-hint').classList.add('hidden'); }

  // ============================================================
  // NIVEAU 1
  // ============================================================
  function startLevel1() {
    updateHUD('Niveau 1', 'Introduction');
    show('intro-level1');
  }

  function launchMission(id) {
    state.currentMission = id;
    const [lvl, num] = id.split('-');
    updateHUD(`Niveau ${lvl}`, `Mission ${id}`);

    const launchers = {
      '1-1': initQuiz,
      '1-2': initDragDrop,
      '1-3': initSwot,
      '1-4': initScenarios,
      '2-1': initTimeline,
      '2-2': initMemory,
      '2-3': initSimulation,
      '2-4': initCasEtude
    };
    launchers[id]?.();
    show('mission-' + id);
  }

  // ============================================================
  // MISSION 1.1 — QUIZ
  // ============================================================
  function initQuiz() {
    const allQ = [...GAME_DATA.quiz_niveau1];
    shuffle(allQ);
    state.quiz = {
      questions: allQ.slice(0, 10),
      currentIndex: 0,
      correctCount: 0,
      wrongAnswers: []
    };
    renderQuestion();
    updateHintsDisplay('1-1');
  }

  function renderQuestion() {
    const q = state.quiz.questions[state.quiz.currentIndex];
    if (!q) return;

    document.getElementById('quiz-question-text').textContent = q.question;
    document.getElementById('quiz-progress-text').textContent =
      `Question ${state.quiz.currentIndex + 1}/${state.quiz.questions.length}`;
    document.getElementById('quiz-progress-fill').style.width =
      (state.quiz.currentIndex / state.quiz.questions.length * 100) + '%';

    const letters = ['A', 'B', 'C', 'D'];
    const opts = document.getElementById('quiz-options');
    const shuffledOpts = q.options.map((text, idx) => ({ text, idx }));
    opts.innerHTML = shuffledOpts.map((opt, i) => `
      <div class="quiz-option" onclick="app.selectAnswer(${opt.idx})" data-idx="${opt.idx}">
        <span class="option-letter">${letters[i]}</span>
        <span>${opt.text}</span>
      </div>
    `).join('');

    document.getElementById('quiz-feedback').classList.add('hidden');
    document.getElementById('btn-next-question').classList.add('hidden');
  }

  function selectAnswer(selectedIdx) {
    const q = state.quiz.questions[state.quiz.currentIndex];
    const options = document.querySelectorAll('.quiz-option');
    const isCorrect = selectedIdx === q.correct;

    options.forEach(opt => {
      opt.classList.add('disabled');
      const idx = parseInt(opt.dataset.idx);
      if (idx === q.correct) opt.classList.add('correct');
      else if (idx === selectedIdx && !isCorrect) opt.classList.add('incorrect');
    });

    const feedback = document.getElementById('quiz-feedback');
    feedback.classList.remove('hidden', 'correct', 'incorrect');
    feedback.classList.add(isCorrect ? 'correct' : 'incorrect');
    feedback.innerHTML = isCorrect
      ? `✅ <strong>Bonne réponse !</strong> ${q.explication}`
      : `❌ <strong>Incorrect.</strong> La bonne réponse est "<em>${q.options[q.correct]}</em>". ${q.explication}`;

    if (isCorrect) {
      state.quiz.correctCount++;
      state.totalScore += 100;
      playSound('correct');
    } else {
      state.quiz.wrongAnswers.push(q);
      playSound('error');
    }
    updateHUD();

    if (state.quiz.currentIndex + 1 < state.quiz.questions.length) {
      document.getElementById('btn-next-question').classList.remove('hidden');
    } else {
      setTimeout(showQuizResults, 1500);
    }
  }

  function nextQuestion() {
    state.quiz.currentIndex++;
    renderQuestion();
  }

  function showQuizResults() {
    const correct = state.quiz.correctCount;
    const total = state.quiz.questions.length;
    const pct = Math.round(correct / total * 100);

    document.getElementById('quiz-score-display').textContent = `${correct}/${total}`;

    const msgs = [
      [100, '🏆 Score parfait ! Vous maîtrisez totalement ce thème !'],
      [80, '⭐ Excellent ! Seulement quelques notions à réviser.'],
      [60, '👍 Bon travail ! Relisez les notions incorrectes.'],
      [0, '💪 Continuez vos efforts ! Relisez le cours et réessayez.']
    ];
    const msg = msgs.find(([min]) => pct >= min)?.[1] || msgs[3][1];
    document.getElementById('quiz-results-message').textContent = msg;

    if (state.quiz.wrongAnswers.length > 0) {
      const wrongDiv = document.getElementById('quiz-wrong-answers');
      wrongDiv.innerHTML = `<h4 style="margin-bottom:.75rem;font-size:.875rem;color:var(--gray-300)">Notions à revoir :</h4>` +
        state.quiz.wrongAnswers.map(q => `
          <div class="wrong-answer-item">
            <strong>✗</strong> ${q.question.substring(0, 60)}...
          </div>
        `).join('');
    }

    if (pct >= 80) earnBadge('quiz_master');

    document.getElementById('quiz-progress-fill').style.width = '100%';
    document.getElementById('quiz-container') && document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');
    state.level1.missions['1-1'].done = true;
    state.level1.missions['1-1'].score = correct * 100;
    saveGame();
  }

  function completeQuiz() {
    launchMission('1-2');
  }

  // ============================================================
  // MISSION 1.2 — DRAG & DROP
  // ============================================================
  function initDragDrop() {
    state.dd = { placed: {}, selectedItem: null };
    const items = shuffle([...GAME_DATA.drag_drop_entreprises]);
    const strategies = [...new Set(items.map(i => i.strategie))];

    const sources = document.getElementById('drag-sources');
    sources.innerHTML = `<div class="drag-sources-label">🏢 Entreprises — Cliquez pour sélectionner, puis cliquez sur la zone cible</div>` +
      items.map(item => `
        <div class="draggable-item" id="drag-${item.id}"
             onclick="app.selectDragItem('${item.id}')"
             draggable="true"
             ondragstart="app.onDragStart(event, '${item.id}')"
             title="${item.indice}">
          <span>${item.logo}</span>
          <span>${item.entreprise}</span>
          <span style="margin-left:auto;font-size:.75rem;color:var(--gray-500)" title="${item.indice}">ℹ</span>
        </div>
      `).join('');

    const targets = document.getElementById('drop-targets');
    targets.innerHTML = strategies.map(strat => `
      <div class="drop-zone" id="zone-${strat.replace(/[^a-zA-Z]/g, '_')}"
           data-strat="${strat}"
           onclick="app.clickDropZone('${strat}')"
           ondragover="event.preventDefault();this.classList.add('drag-over')"
           ondragleave="this.classList.remove('drag-over')"
           ondrop="app.onDrop(event, '${strat}')">
        <span class="drop-zone-label">${strat}</span>
        <div class="drop-zone-content" id="zone-content-${strat.replace(/[^a-zA-Z]/g, '_')}"></div>
      </div>
    `).join('');

    updateHintsDisplay('1-2');
    document.getElementById('dd-feedback').classList.add('hidden');
  }

  function selectDragItem(itemId) {
    if (state.dd.placed[itemId]) return;
    state.dd.selectedItem = itemId;
    document.querySelectorAll('.draggable-item').forEach(el => el.classList.remove('selected'));
    document.getElementById('drag-' + itemId)?.classList.add('selected');
    toast('Cliquez maintenant sur la zone de stratégie correspondante.', 'info', 2000);
  }

  function clickDropZone(strat) {
    if (!state.dd.selectedItem) {
      toast('Sélectionnez d\'abord une entreprise !', 'warning', 2000);
      return;
    }
    dropItem(state.dd.selectedItem, strat);
    state.dd.selectedItem = null;
    document.querySelectorAll('.draggable-item').forEach(el => el.classList.remove('selected'));
  }

  function onDragStart(e, itemId) {
    e.dataTransfer.setData('text/plain', itemId);
  }

  function onDrop(e, strat) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const itemId = e.dataTransfer.getData('text/plain');
    dropItem(itemId, strat);
  }

  function dropItem(itemId, strat) {
    const item = GAME_DATA.drag_drop_entreprises.find(i => i.id === itemId);
    if (!item || state.dd.placed[itemId]) return;

    // Remove from previous zone if any
    Object.keys(state.dd.placed).forEach(id => {
      if (id === itemId) {
        const prevStrat = state.dd.placed[id];
        const prevZoneId = 'zone-content-' + prevStrat.replace(/[^a-zA-Z]/g, '_');
        const chip = document.getElementById('chip-' + id);
        if (chip) chip.remove();
      }
    });

    state.dd.placed[itemId] = strat;
    document.getElementById('drag-' + itemId)?.classList.add('placed');

    const zoneId = 'zone-content-' + strat.replace(/[^a-zA-Z]/g, '_');
    const zoneContent = document.getElementById(zoneId);
    if (zoneContent) {
      const chip = document.createElement('div');
      chip.className = 'dropped-chip';
      chip.id = 'chip-' + itemId;
      chip.innerHTML = `${item.logo} ${item.entreprise} <span onclick="app.removeDropped('${itemId}')">✕</span>`;
      zoneContent.appendChild(chip);
    }
  }

  function removeDropped(itemId) {
    const strat = state.dd.placed[itemId];
    if (!strat) return;
    delete state.dd.placed[itemId];
    document.getElementById('chip-' + itemId)?.remove();
    document.getElementById('drag-' + itemId)?.classList.remove('placed');
  }

  function validateDragDrop() {
    const items = GAME_DATA.drag_drop_entreprises;
    let correct = 0;
    items.forEach(item => {
      const placed = state.dd.placed[item.id];
      const chip = document.getElementById('chip-' + item.id);
      if (chip) {
        if (placed === item.strategie) {
          chip.classList.add('correct');
          chip.querySelector('span')?.remove();
          correct++;
        } else {
          chip.classList.add('incorrect');
        }
      }
    });
    const pct = Math.round(correct / items.length * 100);
    const feedback = document.getElementById('dd-feedback');
    feedback.classList.remove('hidden');
    const points = correct * 75;
    state.totalScore += points;
    updateHUD();

    if (pct >= 75) {
      feedback.className = 'dd-feedback success';
      feedback.innerHTML = `✅ <strong>${correct}/${items.length} entreprises correctement placées !</strong> +${points} points.`;
      playSound('correct');
      state.level1.missions['1-2'].done = true;
      state.level1.missions['1-2'].score = points;
      setTimeout(() => launchMission('1-3'), 2000);
    } else {
      feedback.className = 'dd-feedback partial';
      feedback.innerHTML = `⚠️ <strong>${correct}/${items.length} correctes.</strong> Les erreurs sont surlignées en rouge. Corrigez et réessayez.`;
      playSound('error');
    }
    saveGame();
  }

  // ============================================================
  // MISSION 1.3 — SWOT
  // ============================================================
  function initSwot() {
    state.swot = { placed: {}, selectedElement: null };
    const elements = shuffle([...GAME_DATA.swot_elements.elements]);

    const pool = document.getElementById('swot-pool');
    pool.innerHTML = `<div class="swot-pool-label">🎯 ${GAME_DATA.swot_elements.entreprise} — Cliquez un élément, puis la case SWOT</div>` +
      elements.map(el => `
        <div class="swot-element" id="swot-el-${el.id}"
             onclick="app.selectSwotElement('${el.id}')">
          ${el.icone} ${el.texte}
        </div>
      `).join('');

    ['Force', 'Faiblesse', 'Opportunité', 'Menace'].forEach(zone => {
      document.getElementById('swot-zone-' + zone).innerHTML = '';
    });

    document.querySelectorAll('.swot-zone').forEach(zone => {
      zone.onclick = () => app.placeInSwotZone(zone.dataset.zone);
    });

    updateHintsDisplay('1-3');
  }

  function selectSwotElement(id) {
    if (state.swot.placed[id]) return;
    state.swot.selectedElement = id;
    document.querySelectorAll('.swot-element').forEach(el => el.classList.remove('selected'));
    document.getElementById('swot-el-' + id)?.classList.add('selected');
  }

  function placeInSwotZone(zone) {
    const id = state.swot.selectedElement;
    if (!id) { toast('Sélectionnez d\'abord un élément !', 'warning', 2000); return; }
    const el = GAME_DATA.swot_elements.elements.find(e => e.id === id);
    if (!el) return;

    // Remove previous placement
    if (state.swot.placed[id]) {
      const prev = state.swot.placed[id];
      document.getElementById('swot-placed-' + id)?.remove();
    }

    state.swot.placed[id] = zone;
    document.getElementById('swot-el-' + id)?.classList.add('placed');

    const zoneEl = document.getElementById('swot-zone-' + zone);
    if (zoneEl) {
      const item = document.createElement('div');
      item.className = 'swot-placed-item';
      item.id = 'swot-placed-' + id;
      item.innerHTML = `${el.icone} ${el.texte} <span onclick="app.removeFromSwot('${id}')" style="margin-left:auto">✕</span>`;
      zoneEl.appendChild(item);
    }

    state.swot.selectedElement = null;
    document.querySelectorAll('.swot-element').forEach(el => el.classList.remove('selected'));
  }

  function removeFromSwot(id) {
    delete state.swot.placed[id];
    document.getElementById('swot-placed-' + id)?.remove();
    document.getElementById('swot-el-' + id)?.classList.remove('placed');
  }

  function resetSwot() {
    state.swot = { placed: {}, selectedElement: null };
    initSwot();
  }

  function validateSwot() {
    const elements = GAME_DATA.swot_elements.elements;
    let correct = 0;
    elements.forEach(el => {
      const placed = state.swot.placed[el.id];
      const placedEl = document.getElementById('swot-placed-' + el.id);
      if (placedEl) {
        placedEl.querySelector('span')?.remove();
        if (placed === el.categorie) {
          placedEl.classList.add('correct');
          correct++;
        } else {
          placedEl.classList.add('incorrect');
        }
      }
    });

    const pct = Math.round(correct / elements.length * 100);
    const points = correct * 50;
    state.totalScore += points;
    updateHUD();

    if (pct >= 75) {
      toast(`✅ ${correct}/${elements.length} éléments correctement placés ! +${points} pts`, 'success', 3000);
      playSound('correct');
      if (pct === 100) earnBadge('sherlock');
      state.level1.missions['1-3'].done = true;
      state.level1.missions['1-3'].score = points;
      saveGame();
      setTimeout(() => launchMission('1-4'), 2000);
    } else {
      toast(`⚠️ ${correct}/${elements.length} correctes. Les erreurs sont en rouge.`, 'warning', 3000);
      playSound('error');
    }
  }

  // ============================================================
  // MISSION 1.4 — SCÉNARIOS
  // ============================================================
  function initScenarios() {
    state.scenarios = { currentIndex: 0, correctCount: 0, answered: [] };
    renderScenario();
    updateHintsDisplay('1-4');
  }

  function renderScenario() {
    const sc = GAME_DATA.scenarios[state.scenarios.currentIndex];
    if (!sc) return;

    document.getElementById('scenario-titre').textContent = sc.titre;
    document.getElementById('scenario-contexte').textContent = sc.contexte;
    document.getElementById('scenario-question').textContent = sc.situation;
    document.getElementById('scenario-feedback').classList.add('hidden');

    const opts = document.getElementById('scenario-options');
    opts.innerHTML = sc.options.map(opt => `
      <button class="scenario-option" onclick="app.selectScenarioOption('${opt.id}', ${opt.correct})">
        ${opt.texte}
      </button>
    `).join('');

    // Progress dots
    const dots = document.getElementById('scenario-dots');
    dots.innerHTML = GAME_DATA.scenarios.map((_, i) => `
      <div class="scenario-dot ${i < state.scenarios.currentIndex ? 'done' : i === state.scenarios.currentIndex ? 'active' : ''}"></div>
    `).join('');
    document.getElementById('scenario-progress-text').textContent =
      `Scénario ${state.scenarios.currentIndex + 1}/${GAME_DATA.scenarios.length}`;
  }

  function selectScenarioOption(optId, isCorrect) {
    const sc = GAME_DATA.scenarios[state.scenarios.currentIndex];
    document.querySelectorAll('.scenario-option').forEach(btn => {
      btn.classList.add('disabled');
    });
    event.target.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) {
      state.scenarios.correctCount++;
      state.totalScore += 150;
      playSound('correct');
    } else {
      playSound('error');
    }
    updateHUD();
    state.scenarios.answered.push({ id: sc.id, correct: isCorrect });

    const feedback = document.getElementById('scenario-feedback');
    feedback.classList.remove('hidden');
    feedback.innerHTML = `${isCorrect ? '✅' : '❌'} ${sc.explication}`;

    setTimeout(() => {
      state.scenarios.currentIndex++;
      if (state.scenarios.currentIndex < GAME_DATA.scenarios.length) {
        renderScenario();
      } else {
        completeScenarios();
      }
    }, 3000);
  }

  function completeScenarios() {
    const correct = state.scenarios.correctCount;
    const total = GAME_DATA.scenarios.length;
    if (correct >= total) earnBadge('vp');
    state.level1.missions['1-4'].done = true;
    state.level1.missions['1-4'].score = correct * 150;
    saveGame();

    toast(`🎭 Jeu de rôle terminé ! ${correct}/${total} bons choix !`, 'success', 3000);
    setTimeout(checkLevel1Completion, 1500);
  }

  function checkLevel1Completion() {
    const missions = state.level1.missions;
    const doneMissions = Object.values(missions).filter(m => m.done).length;
    const pct = (doneMissions / 4) * 100;

    if (pct >= 75) {
      state.level1.completed = true;
      playSound('levelup');
      launchConfetti();
      earnBadge('strategiste');
      show('validation-level1');
      animateCode('code-niveau1', GAME_DATA.codes_secrets.niveau1);

      const totalLvl1 = Object.values(missions).reduce((sum, m) => sum + m.score, 0);
      state.level1.score = totalLvl1;
      document.getElementById('validation-stats-1').innerHTML = `
        <div class="stat-item"><div class="stat-value">${doneMissions}/4</div><div class="stat-label">Missions</div></div>
        <div class="stat-item"><div class="stat-value">${Math.round(pct)}%</div><div class="stat-label">Réussite</div></div>
        <div class="stat-item"><div class="stat-value">${totalLvl1}</div><div class="stat-label">Points</div></div>
      `;
      saveGame();
    } else {
      toast(`⚠️ Score insuffisant (${Math.round(pct)}%). Réessayez au moins une mission !`, 'warning', 4000);
    }
  }

  function animateCode(containerId, code) {
    const container = document.querySelector(`#${containerId} .code-chars`);
    if (!container) return;
    container.textContent = '_ '.repeat(code.length);
    let i = 0;
    const interval = setInterval(() => {
      if (i >= code.length) { clearInterval(interval); return; }
      const chars = code.split('').map((c, idx) => idx <= i ? c : '_');
      container.textContent = chars.join(' ');
      i++;
    }, 150);
  }

  // ============================================================
  // NIVEAU 2
  // ============================================================
  function startLevel2() {
    state.level2.unlocked = true;
    state.currentLevel = 2;
    updateHUD('Niveau 2', 'Introduction');
    show('intro-level2');
    saveGame();
  }

  // ============================================================
  // MISSION 2.1 — TIMELINE
  // ============================================================
  function initTimeline() {
    state.timeline = { scenario: 'interne', slots: [], source: [], selectedItem: null };
    setTimelineScenario('interne');
    updateHintsDisplay('2-1');
  }

  function setTimelineScenario(type) {
    state.timeline.scenario = type;
    state.timeline.selectedItem = null;
    document.getElementById('tab-interne').classList.toggle('active', type === 'interne');
    document.getElementById('tab-externe').classList.toggle('active', type === 'externe');

    const data = type === 'interne'
      ? GAME_DATA.timeline_croissance.scenario_interne
      : GAME_DATA.timeline_croissance.scenario_externe;

    const shuffled = shuffle([...data.etapes]);
    state.timeline.source = shuffled;
    state.timeline.slots = new Array(data.etapes.length).fill(null);

    const sourceEl = document.getElementById('timeline-source');
    sourceEl.innerHTML = shuffled.map(etape => `
      <div class="timeline-item" id="tl-item-${etape.id}" onclick="app.selectTimelineItem('${etape.id}')">
        <div class="timeline-phase">${etape.phase}</div>
        <div>${etape.texte}</div>
      </div>
    `).join('');

    const slotsEl = document.getElementById('timeline-slots');
    slotsEl.innerHTML = data.etapes.map((_, i) => `
      <div class="timeline-slot" id="tl-slot-${i}" onclick="app.placeInTimelineSlot(${i})">
        <div class="slot-number">${i + 1}</div>
        <div class="slot-content" id="tl-slot-content-${i}">Étape ${i + 1}</div>
      </div>
    `).join('');
  }

  function selectTimelineItem(id) {
    state.timeline.selectedItem = id;
    document.querySelectorAll('.timeline-item').forEach(el => el.classList.remove('selected'));
    document.getElementById('tl-item-' + id)?.classList.add('selected');
  }

  function placeInTimelineSlot(slotIdx) {
    const id = state.timeline.selectedItem;
    if (!id) { toast('Sélectionnez d\'abord une étape !', 'warning', 2000); return; }

    const etape = state.timeline.source.find(e => e.id === id);
    if (!etape) return;

    // Remove from previous slot
    state.timeline.slots.forEach((placed, i) => {
      if (placed?.id === id) {
        state.timeline.slots[i] = null;
        document.getElementById('tl-slot-content-' + i).textContent = `Étape ${i + 1}`;
        document.getElementById('tl-slot-' + i).classList.remove('filled');
      }
    });

    // Restore item from previous slot if occupying
    const prev = state.timeline.slots[slotIdx];
    if (prev) {
      document.getElementById('tl-item-' + prev.id)?.classList.remove('placed');
    }

    state.timeline.slots[slotIdx] = etape;
    document.getElementById('tl-item-' + id)?.classList.add('placed');
    const slotContent = document.getElementById('tl-slot-content-' + slotIdx);
    slotContent.textContent = etape.texte;
    document.getElementById('tl-slot-' + slotIdx).classList.add('filled');

    state.timeline.selectedItem = null;
    document.querySelectorAll('.timeline-item').forEach(el => el.classList.remove('selected'));
  }

  function resetTimeline() { setTimelineScenario(state.timeline.scenario); }

  function validateTimeline() {
    const type = state.timeline.scenario;
    const data = type === 'interne'
      ? GAME_DATA.timeline_croissance.scenario_interne
      : GAME_DATA.timeline_croissance.scenario_externe;

    let correct = 0;
    state.timeline.slots.forEach((placed, i) => {
      const slot = document.getElementById('tl-slot-' + i);
      slot.classList.remove('correct', 'incorrect');
      if (placed && placed.ordre === i + 1) {
        slot.classList.add('correct');
        correct++;
      } else if (placed) {
        slot.classList.add('incorrect');
      }
    });

    const pct = Math.round(correct / data.etapes.length * 100);
    const points = correct * 80;
    state.totalScore += points;
    updateHUD();

    if (pct >= 75) {
      toast(`✅ ${correct}/${data.etapes.length} étapes dans l'ordre ! +${points} pts`, 'success', 3000);
      playSound('correct');
      state.level2.missions['2-1'].done = true;
      state.level2.missions['2-1'].score = points;
      saveGame();
      setTimeout(() => launchMission('2-2'), 2000);
    } else {
      toast(`⚠️ ${correct}/${data.etapes.length} correctes. Essayez encore !`, 'warning', 3000);
      playSound('error');
    }
  }

  // ============================================================
  // MISSION 2.2 — MEMORY
  // ============================================================
  function initMemory() {
    const allCards = shuffle([...GAME_DATA.memory_cards]);
    state.memory = {
      cards: allCards,
      flipped: [],
      matched: [],
      attempts: 0,
      locked: false
    };
    renderMemoryGrid();
    document.getElementById('memory-pairs').textContent = '0';
    document.getElementById('memory-attempts').textContent = '0';
    document.getElementById('btn-next-memory').style.display = 'none';
  }

  function renderMemoryGrid() {
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = state.memory.cards.map((card, i) => `
      <div class="memory-card" id="mem-card-${i}" onclick="app.flipMemoryCard(${i})">
        <div class="memory-card-inner">
          <div class="memory-card-front">🃏</div>
          <div class="memory-card-back type-${card.type}">${card.texte}</div>
        </div>
      </div>
    `).join('');
  }

  function flipMemoryCard(idx) {
    if (state.memory.locked) return;
    if (state.memory.flipped.includes(idx)) return;
    if (state.memory.matched.includes(idx)) return;

    state.memory.flipped.push(idx);
    document.getElementById('mem-card-' + idx)?.classList.add('flipped');

    if (state.memory.flipped.length === 2) {
      state.memory.locked = true;
      state.memory.attempts++;
      document.getElementById('memory-attempts').textContent = state.memory.attempts;

      const [i1, i2] = state.memory.flipped;
      const c1 = state.memory.cards[i1];
      const c2 = state.memory.cards[i2];

      if (c1.paire === c2.paire) {
        state.memory.matched.push(i1, i2);
        document.getElementById('mem-card-' + i1)?.classList.add('matched');
        document.getElementById('mem-card-' + i2)?.classList.add('matched');
        document.getElementById('memory-pairs').textContent = state.memory.matched.length / 2;
        state.memory.flipped = [];
        state.memory.locked = false;
        playSound('correct');
        state.totalScore += 80;
        updateHUD();

        if (state.memory.matched.length === state.memory.cards.length) {
          setTimeout(completeMemory, 500);
        }
      } else {
        setTimeout(() => {
          document.getElementById('mem-card-' + i1)?.classList.remove('flipped');
          document.getElementById('mem-card-' + i2)?.classList.remove('flipped');
          state.memory.flipped = [];
          state.memory.locked = false;
          playSound('error');
        }, 1000);
      }
    }
  }

  function resetMemory() { initMemory(); }

  function completeMemory() {
    const pairs = state.memory.matched.length / 2;
    const attempts = state.memory.attempts;
    const bonus = Math.max(0, 200 - attempts * 10);
    state.totalScore += bonus;
    updateHUD();

    if (attempts <= 16) earnBadge('memory_king');

    toast(`🎉 Memory complété ! ${pairs}/8 paires. +${bonus} points bonus !`, 'success', 4000);
    playSound('levelup');
    launchConfetti(40);

    state.level2.missions['2-2'].done = true;
    state.level2.missions['2-2'].score = pairs * 80 + bonus;
    saveGame();
    document.getElementById('btn-next-memory').style.display = 'inline-flex';
  }

  // ============================================================
  // MISSION 2.3 — SIMULATION
  // ============================================================
  function initSimulation() {
    state.simulation = { currentIndex: 0, correctCount: 0 };
    renderSimulation();
    updateHintsDisplay('2-3');
  }

  function renderSimulation() {
    const container = document.getElementById('simulation-container');
    container.innerHTML = GAME_DATA.simulation_croissance.map((sim, simIdx) => `
      <div class="simulation-case" id="sim-${simIdx}">
        <div class="simulation-case-header">
          <h4>🏢 ${sim.entreprise}</h4>
          <p class="simulation-contexte">${sim.contexte}</p>
          <div class="simulation-criteres">
            <span class="critere-tag">⏱ ${sim.criteres.temps}</span>
            <span class="critere-tag">💰 ${sim.criteres.budget}</span>
            <span class="critere-tag">⚠️ Risque : ${sim.criteres.risque}</span>
          </div>
        </div>
        <div class="simulation-options-list">
          ${sim.options.map(opt => `
            <div class="simulation-option" onclick="app.selectSimOption(${simIdx}, '${opt.id}', ${!!opt.correct})">
              <div class="sim-option-text">${opt.texte}</div>
              <div class="sim-option-pros">✅ ${opt.avantages}</div>
              <div class="sim-option-cons">⚠️ ${opt.inconvenients}</div>
            </div>
          `).join('')}
        </div>
        <div id="sim-feedback-${simIdx}" class="simulation-feedback" style="display:none"></div>
      </div>
    `).join('');
  }

  function selectSimOption(simIdx, optId, isCorrect) {
    const options = document.querySelectorAll(`#sim-${simIdx} .simulation-option`);
    options.forEach(opt => opt.classList.add('disabled'));
    event.currentTarget.classList.add(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) {
      state.simulation.correctCount++;
      state.totalScore += 200;
      playSound('correct');
    } else {
      playSound('error');
    }
    updateHUD();

    const feedback = document.getElementById('sim-feedback-' + simIdx);
    feedback.style.display = 'block';
    feedback.innerHTML = `${isCorrect ? '✅' : '❌'} ${GAME_DATA.simulation_croissance[simIdx].explication}`;

    const allDone = GAME_DATA.simulation_croissance.every((_, i) =>
      document.querySelector(`#sim-${i} .simulation-option.correct`) ||
      document.querySelector(`#sim-${i} .simulation-option.incorrect`)
    );
    if (allDone) {
      state.level2.missions['2-3'].done = true;
      state.level2.missions['2-3'].score = state.simulation.correctCount * 200;
      saveGame();
      setTimeout(() => launchMission('2-4'), 2000);
    }
  }

  // ============================================================
  // MISSION 2.4 — CAS D'ENTREPRISE
  // ============================================================
  const CASE_QUESTIONS = [
    {
      id: 'cq1',
      question: 'Pourquoi LVMH a-t-il choisi la croissance externe plutôt que la croissance interne pour s\'implanter sur le marché de la joaillerie américaine ?',
      options: [
        { id: 'a', text: 'La croissance interne aurait été impossible légalement', correct: false },
        { id: 'b', text: 'Tiffany apportait une marque iconique et une clientèle fidèle qu\'il aurait fallu des décennies à construire en interne', correct: true },
        { id: 'c', text: 'LVMH manquait de capitaux pour investir en interne', correct: false },
        { id: 'd', text: 'La joaillerie est un marché trop petit pour justifier un développement interne', correct: false }
      ],
      explication: 'La croissance externe permet d\'acquérir rapidement des actifs immatériels (marque, clientèle, image) qu\'il faudrait des décennies à construire en interne. Tiffany avait 184 ans d\'histoire et une notoriété mondiale.'
    },
    {
      id: 'cq2',
      question: 'Le rachat de Tiffany correspond à quelle type de stratégie pour LVMH ?',
      options: [
        { id: 'a', text: 'Diversification conglomérale — nouveau secteur sans lien', correct: false },
        { id: 'b', text: 'Intégration verticale aval', correct: false },
        { id: 'c', text: 'Diversification liée — renforcement du portefeuille luxe', correct: true },
        { id: 'd', text: 'Spécialisation — recentrage sur un DAS', correct: false }
      ],
      explication: 'Il s\'agit d\'une diversification liée : Tiffany est dans le luxe, comme les autres marques LVMH. Le groupe renforce son portefeuille dans un secteur qu\'il connaît, tout en entrant dans un nouveau sous-secteur (joaillerie américaine).'
    },
    {
      id: 'cq3',
      question: 'Les économies réalisées en partageant les coûts logistiques et marketing entre LVMH et Tiffany s\'appellent :',
      options: [
        { id: 'a', text: 'Des économies d\'échelle', correct: false },
        { id: 'b', text: 'Des synergies', correct: true },
        { id: 'c', text: 'De l\'intégration verticale', correct: false },
        { id: 'd', text: 'Des externalités positives', correct: false }
      ],
      explication: 'Les synergies sont les gains créés par le regroupement de deux entités : 1+1=3. En partageant les coûts (logistique, formation, distribution), le groupe LVMH-Tiffany est plus rentable qu\'en restant séparés.'
    }
  ];

  function initCasEtude() {
    state.casEtude = { answers: {}, score: 0 };
    const qContainer = document.getElementById('case-questions');
    qContainer.innerHTML = CASE_QUESTIONS.map((q, qi) => `
      <div class="case-question-item">
        <div class="case-q-text">${qi + 1}. ${q.question}</div>
        <div class="case-q-options">
          ${q.options.map(opt => `
            <button class="case-q-option" onclick="app.selectCaseOption('${q.id}', '${opt.id}', ${opt.correct})">
              ${opt.text}
            </button>
          `).join('')}
        </div>
        <div id="case-fb-${q.id}" style="display:none;margin-top:.75rem;padding:.75rem;background:rgba(255,255,255,.04);border-radius:8px;font-size:.875rem;color:var(--gray-300);line-height:1.6"></div>
      </div>
    `).join('');
  }

  function selectCaseOption(qId, optId, isCorrect) {
    const qEl = document.querySelector(`#case-questions [onclick*="${qId}"]`)?.closest('.case-question-item');
    if (!qEl) return;
    qEl.querySelectorAll('.case-q-option').forEach(opt => opt.classList.add('disabled'));
    event.currentTarget.classList.add(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect && !state.casEtude.answers[qId]) {
      state.casEtude.score++;
      state.totalScore += 150;
      playSound('correct');
    } else if (!isCorrect) {
      playSound('error');
    }
    state.casEtude.answers[qId] = optId;
    updateHUD();

    const q = CASE_QUESTIONS.find(q => q.id === qId);
    const fb = document.getElementById('case-fb-' + qId);
    fb.style.display = 'block';
    fb.innerHTML = `${isCorrect ? '✅' : '❌'} ${q.explication}`;

    const allAnswered = CASE_QUESTIONS.every(q => state.casEtude.answers[q.id]);
    if (allAnswered) {
      state.level2.missions['2-4'].done = true;
      state.level2.missions['2-4'].score = state.casEtude.score * 150;
      saveGame();
      setTimeout(checkLevel2Completion, 2000);
    }
  }

  function checkLevel2Completion() {
    const missions = state.level2.missions;
    const doneMissions = Object.values(missions).filter(m => m.done).length;
    const pct = (doneMissions / 4) * 100;

    if (pct >= 80) {
      state.level2.completed = true;
      playSound('levelup');
      launchConfetti();
      show('validation-level2');
      animateCode('code-niveau2', GAME_DATA.codes_secrets.niveau2);

      const totalLvl2 = Object.values(missions).reduce((sum, m) => sum + m.score, 0);
      state.level2.score = totalLvl2;
      document.getElementById('validation-stats-2').innerHTML = `
        <div class="stat-item"><div class="stat-value">${doneMissions}/4</div><div class="stat-label">Missions</div></div>
        <div class="stat-item"><div class="stat-value">${Math.round(pct)}%</div><div class="stat-label">Réussite</div></div>
        <div class="stat-item"><div class="stat-value">${totalLvl2}</div><div class="stat-label">Points</div></div>
      `;
      saveGame();
    } else {
      toast(`⚠️ Score insuffisant (${Math.round(pct)}%). Réessayez au moins une mission !`, 'warning', 4000);
    }
  }

  // ============================================================
  // MISSION FINALE — MOTS CROISÉS
  // ============================================================
  const CROSSWORD_SIZE = 15;

  // Simplified crossword with pre-placed answers
  const CROSSWORD_WORDS = [
    { mot: 'SPECIALISATION', direction: 'H', row: 0, col: 0, def: 'Stratégie consistant à se concentrer sur un seul DAS pour y atteindre l\'excellence' },
    { mot: 'SWOT', direction: 'V', row: 0, col: 0, def: 'Outil d\'analyse : Forces, Faiblesses, Opportunités, Menaces (sigle)' },
    { mot: 'STRATEGIE', direction: 'H', row: 2, col: 3, def: 'Ensemble de décisions et actions de long terme pour atteindre les objectifs' },
    { mot: 'DAS', direction: 'V', row: 0, col: 6, def: 'Domaine d\'Activité Stratégique : sigle à 3 lettres' },
    { mot: 'ALLIANCE', direction: 'H', row: 4, col: 2, def: 'Accord entre concurrents restant indépendants pour un objectif commun' },
    { mot: 'FUSION', direction: 'V', row: 4, col: 9, def: 'Regroupement de deux entreprises qui n\'en forment qu\'une' },
    { mot: 'BCG', direction: 'H', row: 6, col: 1, def: 'Matrice d\'analyse de portefeuille : Vaches à lait, Vedettes, Dilemmes, Poids morts' },
    { mot: 'SYNERGIE', direction: 'H', row: 7, col: 0, def: 'Gain obtenu quand 1+1=3 dans un regroupement d\'entreprises' },
    { mot: 'ACQUISITION', direction: 'H', row: 9, col: 0, def: 'Prise de contrôle d\'une entreprise par rachat de capital' },
    { mot: 'FRANCHISE', direction: 'H', row: 11, col: 1, def: 'Mode de développement : le franchiseur cède son concept au franchisé' },
    { mot: 'INNOVATION', direction: 'V', row: 7, col: 10, def: 'Création et introduction d\'une nouveauté dans l\'entreprise' },
    { mot: 'RUPTURE', direction: 'H', row: 13, col: 0, def: 'Type d\'innovation qui transforme radicalement un secteur (adj. employé seul)' },
    { mot: 'PARTENARIAT', direction: 'H', row: 14, col: 0, def: 'Accord de coopération entre entreprises non concurrentes' },
    { mot: 'CROISSANCE', direction: 'H', row: 1, col: 5, def: 'Développement de l\'entreprise, peut être interne ou externe' },
    { mot: 'DIVERSIFICATION', direction: 'V', row: 0, col: 14, def: 'Stratégie d\'expansion vers de nouveaux marchés et produits (vertical)' }
  ];

  function startFinalMission() {
    state.finale.unlocked = true;
    state.currentLevel = 3;
    updateHUD('Mission Finale', 'Mots Croisés');
    show('mission-finale');
    initCrossword();
    saveGame();
  }

  function initCrossword() {
    // Build grid
    const grid = Array.from({ length: CROSSWORD_SIZE }, () =>
      Array.from({ length: CROSSWORD_SIZE }, () => ({ active: false, letter: '', answer: '' }))
    );

    // Place words
    CROSSWORD_WORDS.forEach(word => {
      for (let i = 0; i < word.mot.length; i++) {
        const r = word.direction === 'H' ? word.row : word.row + i;
        const c = word.direction === 'H' ? word.col + i : word.col;
        if (r < CROSSWORD_SIZE && c < CROSSWORD_SIZE) {
          grid[r][c].active = true;
          grid[r][c].answer = word.mot[i];
        }
      }
    });

    state.crossword.grid = grid;
    state.crossword.answers = [];
    state.crossword.revealed = [];

    renderCrossword();
    renderClues();
  }

  function renderCrossword() {
    const gridEl = document.getElementById('crossword-grid');
    const { grid } = state.crossword;
    gridEl.style.gridTemplateColumns = `repeat(${CROSSWORD_SIZE}, 36px)`;

    // Number cells
    const numbers = {};
    let num = 1;
    CROSSWORD_WORDS.forEach(word => {
      const key = `${word.row},${word.col}`;
      if (!numbers[key]) { numbers[key] = num++; }
    });

    gridEl.innerHTML = '';
    for (let r = 0; r < CROSSWORD_SIZE; r++) {
      for (let c = 0; c < CROSSWORD_SIZE; c++) {
        const cell = grid[r][c];
        const div = document.createElement('div');
        div.className = 'crossword-cell' + (cell.active ? ' active' : ' black');

        if (cell.active) {
          const key = `${r},${c}`;
          if (numbers[key]) {
            const numEl = document.createElement('span');
            numEl.className = 'cell-number';
            numEl.textContent = numbers[key];
            div.appendChild(numEl);
          }
          const input = document.createElement('input');
          input.className = 'cell-input';
          input.maxLength = 1;
          input.dataset.row = r;
          input.dataset.col = c;
          input.oninput = (e) => {
            e.target.value = e.target.value.toUpperCase().slice(-1);
            grid[r][c].letter = e.target.value;
            moveFocus(r, c, e.target.value);
          };
          div.appendChild(input);
        }
        gridEl.appendChild(div);
      }
    }
  }

  function moveFocus(r, c, value) {
    if (!value) return;
    // Try to move right or down
    const inputs = document.querySelectorAll('.cell-input');
    const current = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
    const next = document.querySelector(`[data-row="${r}"][data-col="${c+1}"]`) ||
                 document.querySelector(`[data-row="${r+1}"][data-col="${c}"]`);
    if (next) next.focus();
  }

  function renderClues() {
    const hClues = document.getElementById('clues-h');
    const vClues = document.getElementById('clues-v');

    // Number the words
    const numbers = {};
    let num = 1;
    CROSSWORD_WORDS.forEach(word => {
      const key = `${word.row},${word.col}`;
      if (!numbers[key]) { numbers[key] = num++; }
    });

    const hWords = CROSSWORD_WORDS.filter(w => w.direction === 'H');
    const vWords = CROSSWORD_WORDS.filter(w => w.direction === 'V');

    hClues.innerHTML = hWords.map(w => `
      <div class="clue-item" onclick="app.focusWord('${w.mot}','H',${w.row},${w.col})">
        <span class="clue-num">${numbers[`${w.row},${w.col}`]}.</span>
        <span>${w.def}</span>
      </div>
    `).join('');

    vClues.innerHTML = vWords.map(w => `
      <div class="clue-item" onclick="app.focusWord('${w.mot}','V',${w.row},${w.col})">
        <span class="clue-num">${numbers[`${w.row},${w.col}`]}.</span>
        <span>${w.def}</span>
      </div>
    `).join('');
  }

  function focusWord(mot, dir, row, col) {
    const input = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (input) input.focus();
  }

  function verifyCrossword() {
    const { grid } = state.crossword;
    let correct = 0, total = 0;
    document.querySelectorAll('.cell-input').forEach(input => {
      const r = parseInt(input.dataset.row);
      const c = parseInt(input.dataset.col);
      const cell = grid[r][c];
      const parent = input.parentElement;
      parent.classList.remove('correct', 'incorrect');
      if (input.value) {
        total++;
        if (input.value.toUpperCase() === cell.answer) {
          parent.classList.add('correct');
          correct++;
        } else {
          parent.classList.add('incorrect');
        }
      }
    });
    toast(`🔍 Vérification : ${correct} lettres correctes sur ${total} saisies.`, 'info', 3000);
  }

  function validateCrossword() {
    const { grid } = state.crossword;
    let correct = 0, total = 0;
    document.querySelectorAll('.cell-input').forEach(input => {
      const r = parseInt(input.dataset.row);
      const c = parseInt(input.dataset.col);
      if (grid[r][c].active) {
        total++;
        if (input.value.toUpperCase() === grid[r][c].answer) correct++;
      }
    });
    const pct = Math.round(correct / total * 100);
    const points = Math.round(pct * 10);
    state.totalScore += points;
    updateHUD();

    if (pct >= 70) {
      state.finale.completed = true;
      state.finale.score = points;
      playSound('levelup');
      launchConfetti(150);
      saveGame();
      toast('🏆 Mission finale accomplie ! Résultats en cours...', 'success', 3000);
      setTimeout(showFinalScreen, 2000);
    } else {
      toast(`⚠️ ${pct}% correcte. Il vous faut au moins 70% pour valider !`, 'warning', 4000);
      verifyCrossword();
    }
  }

  function revealCrosswordLetter() {
    const { grid } = state.crossword;
    const inputs = Array.from(document.querySelectorAll('.cell-input')).filter(input => {
      const r = parseInt(input.dataset.row);
      const c = parseInt(input.dataset.col);
      return !input.value || input.value.toUpperCase() !== grid[r][c].answer;
    });
    if (inputs.length === 0) return;
    const input = inputs[Math.floor(Math.random() * inputs.length)];
    const r = parseInt(input.dataset.row);
    const c = parseInt(input.dataset.col);
    input.value = grid[r][c].answer;
    grid[r][c].letter = grid[r][c].answer;
    input.parentElement.classList.add('revealed');
    toast('💡 Une lettre révélée !', 'info', 2000);
    updateHintsDisplay('finale');
    const el = document.getElementById('hints-remaining-finale');
    if (el) el.textContent = state.finale.hintsLeft;
  }

  // ============================================================
  // ÉCRAN FINAL
  // ============================================================
  function showFinalScreen(timeUp = false) {
    if (state.timerInterval) clearInterval(state.timerInterval);
    hideHUD();
    show('screen-final');
    playSound('levelup');
    launchConfetti(120);
    launchFireworks();

    const totalScore = state.totalScore;
    const timeUsed = 7200 - state.timeLeft;
    const timeBonus = timeUp ? 0 : Math.floor(state.timeLeft / 60) * 10;
    state.totalScore += timeBonus;

    const totalHints = Object.values(state.level1.missions).reduce((s, m) => s + m.hintsUsed, 0) +
      Object.values(state.level2.missions).reduce((s, m) => s + m.hintsUsed, 0);

    const pct = Math.round(state.totalScore / 5000 * 100);
    let msgKey = 'insuffisant';
    if (pct >= 85) msgKey = 'excellent';
    else if (pct >= 65) msgKey = 'bien';
    else if (pct >= 45) msgKey = 'moyen';

    document.getElementById('final-badge').textContent = pct >= 85 ? '🏆' : pct >= 65 ? '⭐' : pct >= 45 ? '👍' : '💪';
    document.getElementById('final-title').textContent = pct >= 85 ? 'Mission Accomplie !' : pct >= 65 ? 'Très Bonne Performance !' : 'Mission Terminée !';
    document.getElementById('final-message').textContent = GAME_DATA.messages.fin_jeu[msgKey];

    if (state.totalScore >= 3000) earnBadge('champion');
    const hintsAll = Object.values({ ...state.level1.missions, ...state.level2.missions }).every(m => m.hintsUsed === 0);
    if (hintsAll) earnBadge('no_hints');
    if (state.timeLeft > 1800) earnBadge('speed');

    const h = Math.floor(timeUsed / 3600);
    const m = Math.floor((timeUsed % 3600) / 60);
    document.getElementById('final-stats').innerHTML = `
      <div class="final-stat"><div class="final-stat-value">${state.totalScore}</div><div class="final-stat-label">Score total</div></div>
      <div class="final-stat"><div class="final-stat-value">${pad(h)}h${pad(m)}</div><div class="final-stat-label">Temps utilisé</div></div>
      <div class="final-stat"><div class="final-stat-value">${totalHints}</div><div class="final-stat-label">Indices utilisés</div></div>
      <div class="final-stat"><div class="final-stat-value">+${timeBonus}</div><div class="final-stat-label">Bonus temps</div></div>
    `;

    renderBadges('final-badges');
    saveGame();
  }

  function launchFireworks() {
    const container = document.getElementById('final-fireworks');
    const colors = ['#f59e0b','#3b82f6','#10b981','#ef4444','#8b5cf6'];
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const fw = document.createElement('div');
        fw.className = 'firework';
        fw.style.cssText = `
          left: ${Math.random() * 100}%;
          top: ${Math.random() * 60}%;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          width: ${Math.random() * 8 + 4}px;
          height: ${Math.random() * 8 + 4}px;
          box-shadow: 0 0 ${Math.random() * 20 + 10}px currentColor;
          animation-duration: ${Math.random() * 1 + 1}s;
        `;
        container.appendChild(fw);
        setTimeout(() => fw.remove(), 2000);
      }, i * 100);
    }
  }

  // ============================================================
  // EXPORT RÉSULTATS
  // ============================================================
  function openSynthese() {
    if (typeof syntheseGenerator !== 'undefined') {
      syntheseGenerator.open(state);
    } else {
      toast('Module de synthèse non disponible.', 'error');
    }
  }

  function exportResults() {
    const now = new Date().toLocaleDateString('fr-FR');
    const totalHints = Object.values(state.level1.missions).reduce((s, m) => s + m.hintsUsed, 0) +
      Object.values(state.level2.missions).reduce((s, m) => s + m.hintsUsed, 0);

    const content = `
ESCAPE GAME MANAGEMENT STMG - THÈME 3
Résultats de ${state.player.name} (${state.player.class})
Date : ${now}
============================================

SCORE TOTAL : ${state.totalScore} points

NIVEAU 1 - Stratégies de domaine
  Mission 1.1 Quiz : ${state.level1.missions['1-1'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level1.missions['1-1'].score} pts
  Mission 1.2 Drag&Drop : ${state.level1.missions['1-2'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level1.missions['1-2'].score} pts
  Mission 1.3 SWOT : ${state.level1.missions['1-3'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level1.missions['1-3'].score} pts
  Mission 1.4 Scénarios : ${state.level1.missions['1-4'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level1.missions['1-4'].score} pts

NIVEAU 2 - Modalités de développement
  Mission 2.1 Timeline : ${state.level2.missions['2-1'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level2.missions['2-1'].score} pts
  Mission 2.2 Memory : ${state.level2.missions['2-2'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level2.missions['2-2'].score} pts
  Mission 2.3 Simulation : ${state.level2.missions['2-3'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level2.missions['2-3'].score} pts
  Mission 2.4 Cas LVMH : ${state.level2.missions['2-4'].done ? '✓ Complété' : '✗ Non complété'} — ${state.level2.missions['2-4'].score} pts

MISSION FINALE Mots Croisés : ${state.finale.completed ? '✓ Complété' : '✗ Non complété'} — ${state.finale.score} pts

INDICES UTILISÉS : ${totalHints}
BADGES OBTENUS : ${state.badges.join(', ') || 'Aucun'}

============================================
Notions clés du Thème 3 à maîtriser :
- Stratégies de domaine (spécialisation, diversification, domination coûts, différenciation)
- Outils d'analyse (SWOT, BCG, DAS)
- Modalités de développement (croissance interne/externe, fusion, acquisition, alliance)
- Innovation (rupture vs incrémentale)
- Business model et modèles économiques
============================================
    `.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resultats_escape_game_${state.player.name.replace(/\s/g,'_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast('📄 Résultats exportés !', 'success');
  }

  function restartGame() {
    if (!confirm('Êtes-vous sûr de vouloir recommencer ? Votre progression sera perdue.')) return;
    localStorage.removeItem('escape_stmg_save');
    location.reload();
  }

  // ============================================================
  // UTILS
  // ============================================================
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ============================================================
  // PUBLIC API
  // ============================================================
  return {
    init,
    startGame,
    loadSave,
    clearSave,
    togglePause,
    toggleMute,
    toggleFullscreen,
    showGlossaire,
    hideGlossaire,
    toggleGlossaireItem,
    filterGlossaire,
    filterGlossaireCategory,
    showDashboard,
    hideDashboard,
    useHint,
    hideHint,
    startLevel1,
    startLevel2,
    startFinalMission,
    launchMission,
    // Quiz
    selectAnswer,
    nextQuestion,
    completeQuiz,
    // Drag Drop
    selectDragItem,
    clickDropZone,
    onDragStart,
    onDrop,
    removeDropped,
    validateDragDrop,
    // SWOT
    selectSwotElement,
    placeInSwotZone,
    removeFromSwot,
    resetSwot,
    validateSwot,
    // Scenarios
    selectScenarioOption,
    // Timeline
    initTimeline,
    setTimelineScenario,
    selectTimelineItem,
    placeInTimelineSlot,
    resetTimeline,
    validateTimeline,
    // Memory
    flipMemoryCard,
    resetMemory,
    completeMemory,
    // Simulation
    selectSimOption,
    // Cas
    selectCaseOption,
    // Crossword
    focusWord,
    verifyCrossword,
    validateCrossword,
    // Final
    openSynthese,
    exportResults,
    restartGame
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  app.init();
  // Show welcome screen
  document.getElementById('screen-welcome').style.display = 'flex';
});
