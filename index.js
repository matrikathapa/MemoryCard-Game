const cards = document.querySelectorAll('.cards');
const count = document.querySelector('.count');
const movesDisplay = document.querySelector('.moves-value');
const timeDisplay = document.querySelector('.time-value');
const gamePanel = document.querySelector('.game-panel');
const victoryOverlay = document.querySelector('.victory-overlay');
const victoryPanel = document.querySelector('.victory-panel');
const playAgain = document.querySelector('.play-again');
const restart = document.querySelector('.restart');

cards.forEach(card => {
    card.addEventListener("click", flipCard);
    card.addEventListener("keydown", event => {
        if(event.key === 'Enter' || event.key === ' '){
            event.preventDefault();
            flipCard.call(card);
        }
    });
});

let cardArray = Array.from(cards);
shuffle(cardArray)

function shuffle(arr){
    for (let i = arr.length-1; i > 0; i--){
        let num = Math.floor(Math.random() * (i + 1));


        let temp = arr[i];
        arr[i] = arr[num];
        arr[num] = temp;
    }

    return arr;
}


let firstCard = null;
let secondCard = null;
let hasFlippedCard = false;
let lockBoard = false;
let matchedPairs = 0;
let flipTimer;
let moves = 0;
let timerInterval = null;
let timerStartedAt = null;

function updateTimer(){
    const elapsedSeconds = Math.floor((Date.now() - timerStartedAt) / 1000);
    const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
    const seconds = String(elapsedSeconds % 60).padStart(2, '0');
    timeDisplay.textContent = `${minutes}:${seconds}`;
}

function startTimer(){
    if(timerInterval !== null) return;

    timerStartedAt = Date.now();
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer(){
    if(timerInterval !== null){
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function flipCard(){

    if(lockBoard) return;
    if(this.classList.contains('matched') || this === firstCard){
        return;
    }
    

    this.classList.add('flip');
    this.setAttribute('aria-pressed', 'true');
    startTimer();
    

    if(!hasFlippedCard){
        firstCard = this;
        hasFlippedCard = true;
        console.log(firstCard)
    } else{
        moves++;
        movesDisplay.textContent = String(moves).padStart(2, '0');
        secondCard = this;
        hasFlippedCard = false;
        console.log(secondCard)
        matchCards();
    }
    
}


function matchCards(){
    if(firstCard.dataset.value === secondCard.dataset.value){
        console.log('matched')

        firstCard.classList.add('matched');
        secondCard.classList.add('matched');

        counter()
        checkWin();
        resetBoard()
        console.log(matchedPairs)

        
    } else {
        console.log('mismatched')
        lockBoard = true;
        firstCard.classList.add('mismatch');
        secondCard.classList.add('mismatch');

        flipTimer = setTimeout(()=>{
            firstCard.classList.remove('mismatch');
            secondCard.classList.remove('mismatch');
            firstCard.classList.remove('flip')
            secondCard.classList.remove('flip')
            firstCard.setAttribute('aria-pressed', 'false');
            secondCard.setAttribute('aria-pressed', 'false');

            resetBoard()
            lockBoard = false;
        }, 1000)
    }


}

function counter(){
    matchedPairs = matchedPairs + 1;
    count.textContent = `${String(matchedPairs).padStart(2, '0')} / 10`;
}


function resetBoard(){
    firstCard = null;
    secondCard = null;
    hasFlippedCard = false;
}


function checkWin(){
    if(matchedPairs === 10){
        victoryOverlay.hidden = false;
        gamePanel.inert = true;
        playAgain.focus();
        stopTimer();
    } else{
        return;
    }
}

function shuffleCards(){
    const container = document.querySelector('.memory-card');

    shuffle(cardArray);
    for(let card of cardArray){
        container.appendChild(card);
    }
}

shuffleCards();


function resetGame(){

    clearTimeout(flipTimer);
    stopTimer();

    firstCard = null;
    secondCard = null;
    hasFlippedCard = false;
    matchedPairs = 0;
    moves = 0;
    timerStartedAt = null;
    lockBoard = false;

    for(let card of cardArray){
        card.classList.remove('flip', 'matched', 'mismatch');
        card.setAttribute('aria-pressed', 'false');
    }

    victoryOverlay.hidden = true;
    gamePanel.inert = false;
    count.textContent = '00 / 10';
    movesDisplay.textContent = '00';
    timeDisplay.textContent = '00:00';

    shuffleCards();
}

restart.addEventListener("click", ()=>{
    resetGame()
})

playAgain.addEventListener('click', () => {
    restart.click();
    cards[0].focus();
});

victoryPanel.addEventListener('keydown', event => {
    if(event.key === 'Tab'){
        event.preventDefault();
        playAgain.focus();
    }
});


// console.log(shuffle(cards))


// let cardArray = Array.from(cards);

// let cards = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'];

// function shuffle(arr){
//     for(let i = arr.length-1; i > 0; i--){
//         let num = Math.floor(Math.random() * (i + 1));
//         console.log(arr[i], arr[num] = arr[num], arr[i])
//     }

//     // console.log(arr)
// }

// shuffle(cards)


