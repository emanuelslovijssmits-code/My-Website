const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let birdY = 250;
let velocity = 0;
const gravity = 0.5;
const jump = -8;

let pipes = [];
let frame = 0;
let score = 0;
let gameOver = false;

function resetGame() {
    birdY = 250;
    velocity = 0;
    pipes = [];
    frame = 0;
    score = 0;
    gameOver = false;
    loop();
}

function drawBird() {
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(100, birdY, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(105, birdY - 5, 3, 0, Math.PI * 2);
    ctx.fill();
}

function drawPipes() {
    ctx.fillStyle = "green";
    pipes.forEach(p => {
        ctx.fillRect(p.x, 0, 50, p.top);
        ctx.fillRect(p.x, p.top + 130, 50, canvas.height);
    });
}

function drawScore() {
    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText("Score: " + score, 10, 30);
}

function collision(pipe) {
    return (
        100 + 15 > pipe.x &&
        100 - 15 < pipe.x + 50 &&
        (birdY - 15 < pipe.top || birdY + 15 > pipe.top + 130)
    );
}

function loop() {
    if (gameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    velocity += gravity;
    birdY += velocity;

    if (frame % 120 === 0) {
        let top = Math.random() * 200 + 50;
        pipes.push({ x: canvas.width, top, passed: false });
    }

    pipes.forEach(p => {
        p.x -= 2;

        if (!p.passed && p.x + 50 < 100) {
            score++;
            p.passed = true;
        }

        if (collision(p)) gameOver = true;
    });

    pipes = pipes.filter(p => p.x > -50);

    if (birdY > canvas.height || birdY < 0) gameOver = true;

    drawPipes();
    drawBird();
    drawScore();

    if (gameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        ctx.font = "32px Arial";
        ctx.fillText("Game Over", 110, 220);
        ctx.font = "20px Arial";
        ctx.fillText("Final Score: " + score, 130, 260);
        ctx.fillText("Press SPACE", 135, 300);
        return;
    }

    frame++;
    requestAnimationFrame(loop);
}

document.addEventListener("keydown", e => {
    if (e.code === "Space") {
        if (gameOver) resetGame();
        velocity = jump;
    }
});

canvas.addEventListener("click", () => velocity = jump);

loop();


