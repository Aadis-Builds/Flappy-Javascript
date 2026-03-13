const root = getComputedStyle(document.documentElement);
const birdColor = root.getPropertyValue("--birdColor").trim();
const pipeColor = root.getPropertyValue("--pipeColor").trim();
const scoreColor = root.getPropertyValue("--scoreColor").trim();
const scoreFont = root.getPropertyValue("--scoreFont").trim();
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const birdImg = new Image();
birdImg.src = "Player.png"

const birdWidth = 35;
const birdHeight = 34;
let birdY = 300;
const birdX = 400;

let gapY = Math.floor(Math.random() * (600 - 150));
const gapSize = 150;
const pipeWidth = 40;
let pipeX = 800;
let pipeY = 0;
let pipeHeight = gapY;
let pipeHeight2 = (600 - (gapY + 150));
let pipe2Y = gapY + gapSize;

let gapY2 = Math.floor(Math.random() * (600 - 150))
let pipeX2 = 1200
let pipeY2 = 0
let pipe2Y2 = gapY2 + gapSize
let pipe2Height = gapY2
let pipe2Height2 = (600 - (gapY2 + 150))


let velocity = 0;
let gravity = 0.5;
let pipeSpeed = 3;
let jumpForce = -8;
let scored = false;
let score = 0;
let running = true;


function reset() {
    gapY = Math.floor(Math.random() * (600 - 150));
    gapY2 = Math.floor(Math.random() * (600 - 150));
    birdY = 300;
    velocity = 0;
    gravity = 0.5;
    pipeSpeed = 3;
    jumpForce = -8;
    pipeX = 800;
    pipeX2 = 1200
    pipeY = 0;
    score = 0
    scored = false
    running = true;
}

document.addEventListener("keydown", e => {
    if (e.code === "Space" || e.code === "ArrowUp") {
        if (!running) reset();
        else velocity = jumpForce;
    }
});

function update() {
    velocity += gravity;
    birdY += velocity;
    pipeX -= pipeSpeed;
    pipeX2 -= pipeSpeed;

    if (birdY + birdHeight > 600) {
        birdY = 600 - birdHeight;
        running = false;
    }

    if (birdY <= 0) {
        running = false;
    }

    if (pipeX + pipeWidth < 0) {
        gapY = Math.floor(Math.random() * (600 - 150));
        pipeY = 0;
        pipeHeight = gapY;
        pipeHeight2 = (600 - (gapY + gapSize));
        pipe2Y = gapY + gapSize;
        pipeX = 800;
        scored = false;
    }

    if (pipeX2 + pipeWidth < 0) {
        gapY2 = Math.floor(Math.random() * (600 - 150));
        pipeY2 = 0;
        pipe2Height = gapY2;
        pipe2Height2 = 600 - (gapY2 + gapSize);
        pipe2Y2 = gapY2 + gapSize;
        pipeX2 = 800;
        scored = false;        
    }

    if (birdX < pipeX + pipeWidth && birdX + birdWidth > pipeX && birdY < pipeY + pipeHeight && birdY + birdHeight > pipeY) {
        running = false;
    }

    if (birdX < pipeX + pipeWidth && birdX + birdWidth > pipeX && birdY < pipe2Y + pipeHeight2 && birdY + birdHeight > pipe2Y) {
        running = false;
    }

    if (birdX < pipeX2 + pipeWidth &&birdX + birdWidth > pipeX2 &&birdY < pipeY2 + pipe2Height &&birdY + birdHeight > pipeY2) {
        running = false;
    }

    if (birdX < pipeX2 + pipeWidth && birdX + birdWidth > pipeX2 && birdY < pipe2Y2 + pipe2Height2 && birdY + birdHeight > pipe2Y2) {
        running = false;
    } 

    if (!scored && pipeX + pipeWidth < birdX || !scored && pipeX2 + pipeWidth < birdX) {
    score++;
    scored = true;
}
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = birdColor;
    ctx.drawImage(birdImg, birdX, birdY, birdWidth, birdHeight);
    ctx.fillStyle = pipeColor;
    ctx.fillRect(pipeX, pipeY, pipeWidth, pipeHeight);
    ctx.fillRect(pipeX, pipe2Y, pipeWidth, pipeHeight2);

    ctx.fillRect(pipeX2, pipeY2, pipeWidth, pipe2Height)
    ctx.fillRect(pipeX2, pipe2Y2, pipeWidth, pipe2Height2)
    ctx.fillStyle = scoreColor;
    ctx.font = scoreFont;
    ctx.fillText("Score: " + score, 20, 40);
}

function loop() {
    if (running) {
        update();
        draw();
    }
    requestAnimationFrame(loop);
}

loop();