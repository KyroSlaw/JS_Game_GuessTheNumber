// --- PROMĚNNÉ A KONSTANTY ---
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const guessForm = document.getElementById('guessForm');
const guessInput = document.getElementById('guessInput');
const feedback = document.getElementById('feedback');
const rangeInfo = document.getElementById('rangeInfo');
const historyList = document.getElementById('historyList');
const difficultySelect = document.getElementById('difficulty');

let secretNumber;
let attempts = [];
let maxRange;

// Načtení historie při startu
window.onload = renderHistory;

// --- FUNKCE PRO HRU ---

function startGame() {
    maxRange = parseInt(difficultySelect.value);
    secretNumber = Math.floor(Math.random() * maxRange) + 1;
    attempts = [];
    
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    restartBtn.classList.add('hidden');
    guessForm.classList.remove('hidden');
    
    rangeInfo.innerText = `Myslím si číslo od 1 do ${maxRange}.`;
    feedback.innerText = "";
    guessInput.value = "";
    guessInput.classList.remove('error');
}

function handleGuess(e) {
    e.preventDefault();
    const userGuess = guessInput.value.trim();
    const numGuess = parseInt(userGuess);

    // Validace
    if (userGuess === "" || isNaN(numGuess)) {
        guessInput.classList.add('error');
        feedback.innerText = "Zadej prosím platné číslo!";
        feedback.style.color = "red";
        return;
    }

    guessInput.classList.remove('error');
    attempts.push(numGuess);

    if (numGuess === secretNumber) {
        finishGame();
    } else {
        giveHint(numGuess);
    }
    
    guessInput.value = "";
}

function giveHint(guess) {
    const diff = Math.abs(secretNumber - guess);
    let hint = guess < secretNumber ? "Moc nízko! " : "Moc vysoko! ";
    
    if (diff <= 5) { //změnit na procentuální vzdálenost
        hint += "🔥 Úplně hoříš!";
    } else if (diff <= 15) {
        hint += "✨ Přihořívá.";
    } else {
        hint += "❄️ Samá voda.";
    }

    feedback.innerText = hint;
    feedback.style.color = "black";
}

function finishGame() {
    feedback.innerText = `Gratuluji! Uhodl jsi číslo ${secretNumber} na ${attempts.length}. pokus.`;
    feedback.style.color = "green";
    
    guessForm.classList.add('hidden');
    restartBtn.classList.remove('hidden');
    
    saveToHistory();
    renderHistory();
}

// --- PERSISTENCE (LocalStorage) ---

function saveToHistory() {
    const history = JSON.parse(localStorage.getItem('guessGameHistory')) || [];
    const newRecord = {
        date: new Date().toLocaleString(),
        target: secretNumber,
        attemptsCount: attempts.length,
        sequence: [...attempts],
        range: maxRange
    };
    history.unshift(newRecord);
    localStorage.setItem('guessGameHistory', JSON.stringify(history));
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('guessGameHistory')) || [];
    historyList.innerHTML = history.map(game => `
        <div class="history-item">
            <strong>${game.date}</strong> (Rozsah 1-${game.range})<br>
            Cílové číslo: ${game.target} | Počet pokusů: ${game.attemptsCount}<br>
            <small>Pokusy: ${game.sequence.join(', ')}</small>
        </div>
    `).join('');
}

// --- EVENT LISTENERS ---
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
guessForm.addEventListener('submit', handleGuess);