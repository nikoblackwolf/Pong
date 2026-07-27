/********************************************************
 * CONFIGURACIÓN INICIAL
 ********************************************************/

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

/********************************************************
 * PUNTUACIÓN
 ********************************************************/

let scorePlayer1 = 0;
let scorePlayer2 = 0;

/********************************************************
 * CONFIGURACIÓN DE PALETAS
 ********************************************************/

const paddleWidth = 12;
const paddleHeight = 100;
const paddleSpeed = 7;

const player1 = {
    x: 20,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight
};

const player2 = {
    x: canvas.width - 20 - paddleWidth,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight
};

/********************************************************
 * CONFIGURACIÓN DE LA PELOTA
 ********************************************************/

const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    speedX: 5,
    speedY: 5
};

/********************************************************
 * CONTROL DE TECLADO
 ********************************************************/

const keys = {};

document.addEventListener("keydown", (event) => {
    keys[event.key] = true;
});

document.addEventListener("keyup", (event) => {
    keys[event.key] = false;
});

/********************************************************
 * FUNCIONES DE DIBUJO
 ********************************************************/

function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawBall() {
    ctx.fillStyle = "white";

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.closePath();
}

function drawCenterLine() {
    ctx.setLineDash([10, 10]);

    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);

    ctx.strokeStyle = "white";
    ctx.stroke();

    ctx.setLineDash([]);
}

/********************************************************
 * MOVIMIENTO DE PALETAS
 ********************************************************/

function movePaddles() {

    // Jugador 1: A y Z
    if (keys["a"] || keys["A"]) {
        player1.y -= paddleSpeed;
    }

    if (keys["z"] || keys["Z"]) {
        player1.y += paddleSpeed;
    }

    // Jugador 2: Flechas
    if (keys["ArrowUp"]) {
        player2.y -= paddleSpeed;
    }

    if (keys["ArrowDown"]) {
        player2.y += paddleSpeed;
    }

    // Limitar movimiento al canvas

    player1.y = Math.max(
        0,
        Math.min(canvas.height - player1.height, player1.y)
    );

    player2.y = Math.max(
        0,
        Math.min(canvas.height - player2.height, player2.y)
    );
}

/********************************************************
 * REINICIAR PELOTA
 ********************************************************/

function resetBall() {

    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;

    // Cambiar dirección
    ball.speedX = -ball.speedX;

    // Dirección vertical aleatoria
    ball.speedY = Math.random() * 6 - 3;
}

/********************************************************
 * ACTUALIZAR PELOTA
 ********************************************************/

function updateBall() {

    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Rebote arriba y abajo
    if (
        ball.y - ball.radius <= 0 ||
        ball.y + ball.radius >= canvas.height
    ) {
        ball.speedY *= -1;
    }

    // Colisión jugador 1
    if (
        ball.x - ball.radius <= player1.x + player1.width &&
        ball.y >= player1.y &&
        ball.y <= player1.y + player1.height
    ) {
        ball.speedX *= -1;
    }

    // Colisión jugador 2
    if (
        ball.x + ball.radius >= player2.x &&
        ball.y >= player2.y &&
        ball.y <= player2.y + player2.height
    ) {
        ball.speedX *= -1;
    }

    // Punto para jugador 2
    if (ball.x < 0) {
        scorePlayer2++;
        document.getElementById("score2").textContent = scorePlayer2;
        resetBall();
    }

    // Punto para jugador 1
    if (ball.x > canvas.width) {
        scorePlayer1++;
        document.getElementById("score1").textContent = scorePlayer1;
        resetBall();
    }
}

/********************************************************
 * DIBUJAR ESCENA
 ********************************************************/

function draw() {

    drawRect(0, 0, canvas.width, canvas.height, "black");

    drawCenterLine();

    drawRect(
        player1.x,
        player1.y,
        player1.width,
        player1.height,
        "white"
    );

    drawRect(
        player2.x,
        player2.y,
        player2.width,
        player2.height,
        "white"
    );

    drawBall();
}

/********************************************************
 * BUCLE PRINCIPAL DEL JUEGO
 ********************************************************/

function gameLoop() {

    movePaddles();
    updateBall();
    draw();

    requestAnimationFrame(gameLoop);
}

// Iniciar juego
gameLoop();