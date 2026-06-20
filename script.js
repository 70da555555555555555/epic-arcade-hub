// 1. Arcade Hub Navigation
function switchGame(gameType) {
    document.querySelectorAll('.game-window').forEach(window => {
        window.classList.add('hidden');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(`game-${gameType}`).classList.remove('hidden');

    const clickedBtn = Array.from(document.querySelectorAll('.tab-btn')).find(btn => btn.getAttribute('onclick').includes(gameType));
    if (clickedBtn) clickedBtn.classList.add('active');
}

// 2. Laser Duel Logic
let playerScore = 0;
let aiScore = 0;
const weaponEmojis = { laser: '💥', shield: '🛡️', blade: '⚔️' };

function playRPS(playerSelection) {
    const choices = ['laser', 'shield', 'blade'];
    const aiSelection = choices[Math.floor(Math.random() * choices.length)];

    document.getElementById('player-choice-view').textContent = weaponEmojis[playerSelection];
    document.getElementById('ai-choice-view').textContent = weaponEmojis[aiSelection];

    const resultText = document.getElementById('round-result');

    if (playerSelection === aiSelection) {
        resultText.textContent = "🛡️ Quantum Tie! Beams deflected. 🛡️";
        resultText.style.color = "#ffff00";
    } else if (
        (playerSelection === 'laser' && aiSelection === 'blade') ||
        (playerSelection === 'shield' && aiSelection === 'laser') ||
        (playerSelection === 'blade' && aiSelection === 'shield')
    ) {
        playerScore++;
        document.getElementById('player-score').textContent = playerScore;
        resultText.textContent = "💥 Hull Hit! Player scores a point! 💥";
        resultText.style.color = "#00ffcc";
    } else {
        aiScore++;
        document.getElementById('ai-score').textContent = aiScore;
        resultText.textContent = "🚨 Warning! AI Defense Grid scores a hit! 🚨";
        resultText.style.color = "#ff007f";
    }
}

// 3. Cyber Pet Logic
let vitals = { energy: 100, fuel: 100, joy: 100 };
let petAlive = true;

setInterval(() => {
    if (!petAlive) return;

    vitals.energy = Math.max(0, vitals.energy - 4);
    vitals.fuel = Math.max(0, vitals.fuel - 6);
    vitals.joy = Math.max(0, vitals.joy - 5);

    updatePetUI();
    checkPetCondition();
}, 1500);

function updatePetUI() {
    const energyBar = document.getElementById('energy-bar');
    if(!energyBar) return; 
    
    energyBar.style.width = `${vitals.energy}%`;
    document.getElementById('fuel-bar').style.width = `${vitals.fuel}%`;
    document.getElementById('joy-bar').style.width = `${vitals.joy}%`;

    ['energy-bar', 'fuel-bar', 'joy-bar'].forEach(id => {
        const fillElement = document.getElementById(id);
        const currentWidth = parseFloat(fillElement.style.width);
        if (currentWidth < 30) {
            fillElement.style.backgroundColor = '#ff007f';
            fillElement.style.boxShadow = '0 0 8px #ff007f';
        } else {
            fillElement.style.backgroundColor = '#00ffcc';
            fillElement.style.boxShadow = '0 0 8px #00ffcc';
        }
    });
}

function checkPetCondition() {
    const statusMsg = document.getElementById('pet-status-msg');
    const avatar = document.getElementById('pet-avatar');

    if (vitals.energy <= 0 || vitals.fuel <= 0 || vitals.joy <= 0) {
        petAlive = false;
        avatar.textContent = "💥 💀 💥";
        statusMsg.textContent = "SYSTEM CRASH: CRITICAL FAILURE. REBOOT REQUIRED.";
        statusMsg.style.color = "#ff007f";
    } else if (vitals.energy < 30 || vitals.fuel < 30 || vitals.joy < 30) {
        avatar.textContent = "⚠️ 🤖 ⚠️";
        statusMsg.textContent = "WARNING: LOW POWER CEILS!";
        statusMsg.style.color = "#ff007f";
    } else {
        avatar.textContent = "🔋 🤖 🔋";
        statusMsg.textContent = "SYSTEM: OPTIMAL";
        statusMsg.style.color = "#ffff00";
    }
}

function interactPet(action) {
    if (!petAlive) {
        vitals = { energy: 100, fuel: 100, joy: 100 };
        petAlive = true;
        updatePetUI();
        checkPetCondition();
        return;
    }

    if (action === 'charge') vitals.energy = Math.min(100, vitals.energy + 20);
    if (action === 'feed') vitals.fuel = Math.min(100, vitals.fuel + 15);
    if (action === 'play') vitals.joy = Math.min(100, vitals.joy + 25);

    const avatar = document.getElementById('pet-avatar');
    avatar.style.transform = "scale(1.2)";
    setTimeout(() => avatar.style.transform = "scale(1)", 200);

    updatePetUI();
    checkPetCondition();
}

// 4. Synth Drums Logic
let audioCtx = null;
const soundFrequencies = {
    A: { freq: 80, type: 'triangle', duration: 0.4 },  
    S: { freq: 350, type: 'triangle', duration: 0.15 }, 
    D: { freq: 800, type: 'square', duration: 0.05 },   
    F: { freq: 1200, type: 'sawtooth', duration: 0.3 }  
};

function playDrum(key) {
    const uppercaseKey = key.toUpperCase();
    if (!soundFrequencies[uppercaseKey]) return;

    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    const pad = document.getElementById(`pad-${uppercaseKey}`);
    if (pad) {
        pad.classList.add('playing');
        setTimeout(() => pad.classList.remove('playing'), 100);
    }

    const sound = soundFrequencies[uppercaseKey];
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.type = sound.type;
    if (uppercaseKey === 'F') {
        osc.frequency.setValueAtTime(sound.freq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + sound.duration);
    } else {
        osc.frequency.setValueAtTime(sound.freq, audioCtx.currentTime);
    }

    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + sound.duration);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + sound.duration);
}

window.addEventListener('keydown', (e) => {
    const keyStr = e.key.toUpperCase();
    if (['A', 'S', 'D', 'F'].includes(keyStr)) {
        playDrum(keyStr);
    }
});