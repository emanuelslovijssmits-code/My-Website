const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const size = 20;
let snake, food, dx, dy, score, gameOver;
let lastTime = 0;
const speed = 12; // smooth & fast

function reset() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];
    food = randomFood();
    dx = size;
    dy = 0;
    score = 0;
    gameOver = false;
}

function randomFood() {
    return {
        x: Math.floor(Math.random() * (canvas.width / size)) * size,
        y: Math.floor(Math.random() * (canvas.height / size)) * size
    };
}

/* ===== DRAWING ===== */

function drawSnake() {
    snake.forEach((part, index) => {
        if (index === 0) drawHead(part);
        else drawBody(part, index);
    });
}

function drawHead(part) {
    ctx.fillStyle = "#2ecc71";
    ctx.fillRect(part.x, part.y, size, size);

    // eyes
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(part.x + 6, part.y + 6, 2, 0, Math.PI * 2);
    ctx.arc(part.x + 14, part.y + 6, 2, 0, Math.PI * 2);
    ctx.fill();
}

function drawBody(part, index) {
    ctx.fillStyle = index % 2 === 0 ? "#27ae60" : "#2ecc71";
    ctx.fillRect(part.x, part.y, size, size);
}

function drawApple(x, y) {
    ctx.fillStyle = "#ff3b3b";
    ctx.beginPath();
    ctx.arc(x + size / 2 - 4, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.arc(x + size / 2 + 4, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#5b3a29";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + size / 2, y + 4);
    ctx.lineTo(x + size / 2, y - 4);
    ctx.stroke();

    ctx.fillStyle = "#00ff88";
    ctx.beginPath();
    ctx.ellipse(
        x + size / 2 + 6,
        y + 4,
        6,
        3,
        Math.PI / 6,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

/* ===== GAME LOOP ===== */

function gameLoop(timestamp) {
    if (timestamp - lastTime > 1000 / speed) {
        update();
        lastTime = timestamp;
    }
    requestAnimationFrame(gameLoop);
}

function update() {
    if (gameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawApple(food.x, food.y);
    drawSnake();

    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.fillText("Score: " + score, 10, 22);

    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    if (head.x === food.x && head.y === food.y) {
        score++;
        food = randomFood();
    } else {
        snake.pop();
    }

    if (
        head.x < 0 || head.y < 0 ||
        head.x >= canvas.width || head.y >= canvas.height ||
        snake.some(p => p.x === head.x && p.y === head.y)
    ) {
        endGame();
        return;
    }

    snake.unshift(head);
}

function endGame() {
    gameOver = true;
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText("Game Over", 120, 170);
    ctx.font = "20px Arial";
    ctx.fillText("Final Score: " + score, 130, 210);
    ctx.fillText("Press SPACE", 135, 250);
}

/* ===== CONTROLS ===== */

document.addEventListener("keydown", e => {
    if (e.code === "Space" && gameOver) reset();

    if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -size; }
    if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = size; }
    if (e.key === "ArrowLeft" && dx === 0) { dx = -size; dy = 0; }
    if (e.key === "ArrowRight" && dx === 0) { dx = size; dy = 0; }
});

reset();
requestAnimationFrame(gameLoop);

