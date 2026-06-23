const canvas = document.querySelector('#jogo');
const ctx = canvas.getContext('2d');

let player1 = {
    x: 50,
    y: 200,
    width: 20,
    height: 100,
    color: "rgb(255, 255, 255)",
    velocidade: 7,
}

let player2 = {
    x: 420,
    y: 200,
    width: 20,
    height: 100,
    color: "rgb(255, 255, 255)",
    velocidade: 7,
}

let bola = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    raio: 8,
    vx: 2,
    vy: 2,
    color: 'rgb(80, 80, 255)'
}

const teclas = {}

document.addEventListener('keydown', (event) => {
    teclas[event.key] = true;
})

document.addEventListener('keyup', (event) => {
    teclas[event.key] = false;
})

function colidiu(bola, player) {
    return (
        bola.x - bola.raio < player.x + player.width && 
        bola.x + bola.raio > player.x &&
        bola.y - bola.raio < player.y + player.height &&
        bola.y + bola.raio > player.y
    )
}

let pontosJogador1 = 0;
let pontosJogador2 = 0;

function desenharPlacar() {
    ctx.font = '40px Arial';
    ctx.fillStyle = 'white';
    ctx.fillText(pontosJogador1, canvas.width / 4, 50);
    ctx.fillText(pontosJogador2, canvas.width * 3 / 4, 50);

    if(pontosJogador1 >= 10  || pontosJogador2 >= 10) {  
        ctx.fillText(pontosJogador1, pontosJogador2)
    }
}

function desenharBola() {
    ctx.beginPath();
    ctx.arc(bola.x, bola.y, bola.raio, 0, Math.PI * 2);
    ctx.fillStyle = bola.color
    ctx.fill()
    ctx.closePath();
}

function reiniciarBola() {
    bola.x = canvas.width / 2;
    bola.y = canvas.height / 2;
    bola.vx *= -1
}

function atualizarBola() {
    bola.x += bola.vx;
    bola.y += bola.vy;
    if(bola.y - bola.raio < 0 || bola.y + bola.raio > canvas.height) {
        bola.vy *= -1;
    }

    if(colidiu(bola, player1)) {
        bola.vx = Math.abs(bola.vx);
        bola.vx *= 1.05;
    }

    if(colidiu(bola, player2)) {
        bola.vx = -Math.abs(bola.vx)
        bola.vx *= 1.05;
    }

    if(bola.x < 0) {
        pontosJogador2++;
        reiniciarBola();
    }

    if(bola.x > canvas.width) {
        pontosJogador1++;
        reiniciarBola();
    }
}

function atualizarTela() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = player1.color;
    ctx.fillRect(player1.x, player1.y, player1.width, player1.height)
    ctx.fillStyle = player2.color;
    ctx.fillRect(player2.x, player2.y, player2.width, player2.height);
    desenharPlacar();
    desenharBola();
}

function loop() {
    if(teclas['w']) player1.y -= player1.velocidade;
    if(teclas['s']) player1.y += player1.velocidade;
    if(teclas['o']) player2.y -= player2.velocidade;
    if(teclas['l']) player2.y += player2.velocidade;

    atualizarBola();
    atualizarTela();
    requestAnimationFrame(loop);
}

atualizarTela();

canvas.addEventListener('click', () => { loop() });