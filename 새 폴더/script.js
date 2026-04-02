const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score-display');
const timeDisplay = document.getElementById('time-display');
const menuScreen = document.getElementById('menu-screen');
const startBtn = document.getElementById('start-btn');
const title = document.getElementById('title');
const finalScore = document.getElementById('final-score');

let score = 0;
let timeLeft = 30;
let gameInterval;
let poopTimeout;
let gameActive = false;

// 이벤트 리스너: 시작 버튼 클릭 시
startBtn.addEventListener('click', startGame);

// 게임 시작 함수
function startGame() {
    score = 0;
    timeLeft = 30;
    gameActive = true;
    scoreDisplay.innerText = `점수: ${score}`;
    timeDisplay.innerText = `남은시간: ${timeLeft}`;
    
    menuScreen.style.display = 'none';
    
    // 1초마다 시간 감소
    gameInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = `남은시간: ${timeLeft}`;
        
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);

    // 첫 번째 똥 생성
    createPoop();
}

// 똥 생성 함수
function createPoop() {
    if (!gameActive) return;

    // 이전 생성된 똥 제거
    gameArea.innerHTML = '';

    const poop = document.createElement('div');
    poop.classList.add('poop');

    // 똥 종류 결정 (갈색 50%, 진갈색 35%, 황금색 15%)
    const randomType = Math.random();
    let poopType = 'brown';
    let points = 1;
    let emoji = '💩';

    if (randomType < 0.15) {
        poopType = 'gold';
        points = 10; // 황금 똥 보너스 10점!
        emoji = '✨💩✨'; 
        poop.style.fontSize = '30px'; // 텍스트가 길어지므로 폰트 크기 살짝 축소
    } else if (randomType < 0.5) {
        poopType = 'dark-brown';
        points = 2; // 진갈색은 2점
    }

    poop.classList.add(poopType);
    poop.innerText = emoji;

    // 랜덤 위치 계산 (게임 영역을 벗어나지 않게 처리)
    const maxX = gameArea.clientWidth - 60;
    const maxY = gameArea.clientHeight - 60;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    poop.style.left = `${randomX}px`;
    poop.style.top = `${randomY}px`;

    // 똥 클릭 시 이벤트
    poop.addEventListener('mousedown', () => {
        score += points;
        scoreDisplay.innerText = `점수: ${score}`;
        clearTimeout(poopTimeout); // 기존 0.8초 타이머 취소
        createPoop(); // 즉시 다음 똥 생성
    });

    gameArea.appendChild(poop);

    // 0.8초 이내로 클릭 못 하면 사라지고 다음 똥 생성
    poopTimeout = setTimeout(() => {
        if (gameActive) {
            createPoop();
        }
    }, 800); 
}

// 게임 종료 함수
function endGame() {
    gameActive = false;
    clearInterval(gameInterval);
    clearTimeout(poopTimeout);
    gameArea.innerHTML = '';
    
    title.innerText = "게임 종료!";
    finalScore.innerText = `최종 점수: ${score}점`;
    finalScore.style.display = 'block';
    startBtn.innerText = "다시 하기";
    menuScreen.style.display = 'flex';
}