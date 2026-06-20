// 1. Setup our space elements and variables
const grid = document.getElementById('game-grid');
const movesDisplay = document.getElementById('moves-count');
const timeDisplay = document.getElementById('time-count');
const bestScoreDisplay = document.getElementById('best-score');
const restartBtn = document.getElementById('restart-btn');

const spaceEmojis = ['🚀', '🛸', '🪐', '👨‍🚀', '👾', '🌟', '🌍', '🛰️', '🚀', '🛸', '🪐', '👨‍🚀', '👾', '🌟', '🌍', '🛰️'];

let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let timeLeft = 60;
let timerInterval = null;
let isLockBoard = false;
let gameActive = false;

// Load the high score from local browser memory right away
function loadHighScore() {
    const highScore = localStorage.getItem('spaceMatchHighScore');
    if (highScore) {
        bestScoreDisplay.textContent = highScore;
    } else {
        bestScoreDisplay.textContent = "-";
    }
}

// 2. Initialize the Mission!
function startMission() {
    // Clear any active timers
    clearInterval(timerInterval);
    
    grid.innerHTML = ""; 
    flippedCards = [];
    matchedCount = 0;
    moves = 0;
    timeLeft = 60;
    isLockBoard = false;
    gameActive = true;
    
    movesDisplay.textContent = moves;
    timeDisplay.textContent = timeLeft;
    loadHighScore();

    // Shuffle the cards
    const shuffledDeck = spaceEmojis.sort(() => 0.5 - Math.random());

    // Generate HTML for cards
    shuffledDeck.forEach((emoji) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;

        card.innerHTML = `
            <div class="card-front">${emoji}</div>
            <div class="card-back">✨</div>
        `;

        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });

    // Start the game clock countdown
    startTimer();
}

// 3. Countdown Timer Engine
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            gameActive = false;
            isLockBoard = true; // Lock everything
            alert("Mission Failed! 💥 Your ship ran out of fuel. Try again!");
        }
    }, 1000);
}

// 4. Handle Card Flipping Mechanics
function flipCard() {
    if (!gameActive || isLockBoard) return;
    if (this === flippedCards[0]) return;
    if (this.classList.contains('matched')) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        trackMove();
        checkForMatch();
    }
}

// 5. Match Checking Logic
function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.emoji === card2.dataset.emoji;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');
    
    matchedCount += 2;
    flippedCards = [];

    // Victory Check!
    if (matchedCount === spaceEmojis.length) {
        clearInterval(timerInterval); // Stop the countdown immediately
        gameActive = false;

        setTimeout(() => {
            alert(`Mission Accomplished! 🌌 You cleared the grid in ${moves} moves.`);
            checkAndSaveHighScore();
        }, 500);
    }
}

function unflipCards() {
    isLockBoard = true;

    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        flippedCards = [];
        isLockBoard = false;
    }, 1000);
}

function trackMove() {
    moves++;
    movesDisplay.textContent = moves;
}

// 6. High Score Management
function checkAndSaveHighScore() {
    const currentHighScore = localStorage.getItem('spaceMatchHighScore');
    
    // If no high score exists yet, or if current moves are LESS than the old high score
    if (!currentHighScore || moves < parseInt(currentHighScore)) {
        localStorage.setItem('spaceMatchHighScore', moves);
        alert("🎉 New Galaxy Record! High score updated.");
        loadHighScore();
    }
}

restartBtn.addEventListener('click', startMission);

// Boot up the game setup immediately on page load
startMission();