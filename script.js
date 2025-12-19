// 1. 화면 전환 시스템
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function exitGame() {
    showScreen('menu-screen');
    if (snakeInterval) clearInterval(snakeInterval);
}

// 2. 지렁이 게임 로직
const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");
let snake, food, dx, dy, snakeInterval;

function startSnake() {
    snake = [{x: 150, y: 150}];
    food = {x: 100, y: 100};
    dx = 10; dy = 0;
    if(snakeInterval) clearInterval(snakeInterval);
    snakeInterval = setInterval(updateSnake, 100);
}

function updateSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);
    if(head.x === food.x && head.y === food.y) {
        food = {x: Math.floor(Math.random()*29)*10, y: Math.floor(Math.random()*29)*10};
    } else { snake.pop(); }
    
    if(head.x < 0 || head.x >= 300 || head.y < 0 || head.y >= 300) {
        alert("게임 오버!");
        startSnake();
    }

    ctx.fillStyle = "black"; ctx.fillRect(0,0,300,300);
    ctx.fillStyle = "red"; ctx.fillRect(food.x, food.y, 10, 10);
    ctx.fillStyle = "lime"; snake.forEach(part => ctx.fillRect(part.x, part.y, 10, 10));
}

window.addEventListener("keydown", e => {
    if(e.key === "ArrowUp" && dy === 0) { dx=0; dy=-10; }
    if(e.key === "ArrowDown" && dy === 0) { dx=0; dy=10; }
    if(e.key === "ArrowLeft" && dx === 0) { dx=-10; dy=0; }
    if(e.key === "ArrowRight" && dx === 0) { dx=10; dy=0; }
});

// 3. 룰렛 로직
function spinRoulette() {
    const wheel = document.getElementById('wheel');
    const randomDegree = Math.floor(Math.random() * 360) + 1800;
    wheel.style.transform = `rotate(${randomDegree}deg)`;
    
    setTimeout(() => {
        const results = ["당첨!", "꽝!", "보너스!", "다시한번"];
        const finalResult = results[Math.floor(Math.random() * results.length)];
        alert("결과: " + finalResult);
    }, 3000);
}

// 4. 홀짝 도박 로직
let myMoney = 1000;
function playGamble(pick) {
    if(myMoney < 100) { alert("돈이 부족합니다!"); return; }
    
    const num = Math.floor(Math.random() * 10) + 1;
    const result = (num % 2 === 0) ? "짝" : "홀";
    const resultElement = document.getElementById('gamble-result');
    
    if(pick === result) {
        myMoney += 200;
        resultElement.innerText = `결과: ${num}(${result}) - 성공! +200원`;
        resultElement.style.color = "#2ecc71";
    } else {
        myMoney -= 200;
        resultElement.innerText = `결과: ${num}(${result}) - 실패! -200원`;
        resultElement.style.color = "#e74c3c";
    }
    document.getElementById('money').innerText = myMoney;
}