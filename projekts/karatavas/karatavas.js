const canvas = document.getElementById("hangman");
const ctx = canvas.getContext("2d");

const words = [
    "javascript",
    "programmesana",
    "dators",
    "skola",
    "internets",
    "klaviatura",
    "pele",
    "monitors",
    "algoritms",
    "funkcija"
];

let word, guessed, wrong;
const maxWrong = 6;

const wordEl = document.getElementById("word");
const statusEl = document.getElementById("status");
const keyboard = document.getElementById("keyboard");

startGame();

/* ===== GAME SETUP ===== */
function startGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBase();

    word = words[Math.floor(Math.random() * words.length)];
    guessed = Array(word.length).fill("_");
    wrong = 0;

    statusEl.innerText = "";
    keyboard.innerHTML = "";

    updateWord();
    createKeyboard();
}

/* ===== WORD & KEYBOARD ===== */
function updateWord() {
    wordEl.innerText = guessed.join(" ");
}

function createKeyboard() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let l of letters) {
        const btn = document.createElement("div");
        btn.innerText = l;
        btn.className = "key";
        btn.onclick = () => guess(l.toLowerCase(), btn);
        keyboard.appendChild(btn);
    }
}

function guess(letter, btn) {
    if (btn.classList.contains("used")) return;
    btn.classList.add("used");

    let correct = false;

    for (let i = 0; i < word.length; i++) {
        if (word[i] === letter) {
            guessed[i] = letter;
            correct = true;
        }
    }

    if (!correct) {
        wrong++;
        drawHangman(wrong);
    }

    updateWord();
    checkGame();
}

/* ===== GAME STATE ===== */
function checkGame() {
    if (!guessed.includes("_")) {
        statusEl.innerText = "🎉 Tu uzvarēji!";
        disableKeyboard();
    }

    if (wrong >= maxWrong) {
        statusEl.innerText = "💀 Tu zaudēji! Vārds bija: " + word;
        disableKeyboard();
    }
}

function disableKeyboard() {
    document.querySelectorAll(".key").forEach(k =>
        k.classList.add("used")
    );
}

/* ===== DRAWING ===== */
function drawBase() {
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(50, 280);
    ctx.lineTo(250, 280);
    ctx.moveTo(100, 280);
    ctx.lineTo(100, 40);
    ctx.lineTo(200, 40);
    ctx.lineTo(200, 70);
    ctx.stroke();
}

function drawHangman(step) {
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;

    switch (step) {
        case 1: // head
            ctx.beginPath();
            ctx.arc(200, 90, 20, 0, Math.PI * 2);
            ctx.stroke();
            break;
        case 2: // body
            ctx.beginPath();
            ctx.moveTo(200, 110);
            ctx.lineTo(200, 170);
            ctx.stroke();
            break;
        case 3: // left arm
            ctx.beginPath();
            ctx.moveTo(200, 130);
            ctx.lineTo(170, 150);
            ctx.stroke();
            break;
        case 4: // right arm
            ctx.beginPath();
            ctx.moveTo(200, 130);
            ctx.lineTo(230, 150);
            ctx.stroke();
            break;
        case 5: // left leg
            ctx.beginPath();
            ctx.moveTo(200, 170);
            ctx.lineTo(170, 210);
            ctx.stroke();
            break;
        case 6: // right leg (LOSE)
            ctx.beginPath();
            ctx.moveTo(200, 170);
            ctx.lineTo(230, 210);
            ctx.stroke();
            break;
    }
}


