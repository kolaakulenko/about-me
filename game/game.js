let randomNumber = Math.floor(Math.random() * 100) + 1;

// элементы интерфейса
const guesses = document.querySelector('.guesses');
const lastResult = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');

const guessForm = document.getElementById('guessForm');
const guessField = document.querySelector('.guessField');
const guessSubmit = document.querySelector('.guessSubmit');

// состояние игры
let guessCount = 1;
let resetButton = null;

// Ввод по Enter (submit) без перезагрузки страницы
guessForm.addEventListener('submit', function (e) {
    e.preventDefault();
    checkGuess();
});


function checkGuess() {
    if (guessField.value === '') {
        lastResult.textContent = 'Введите число!';
        lastResult.style.backgroundColor = 'orange';
        return;
    }

    const userGuess = Number(guessField.value);

    // простая ручная валидация диапазона
    if (userGuess < 1 || userGuess > 100) {
        lastResult.textContent = 'Число должно быть от 1 до 100';
        lastResult.style.backgroundColor = 'orange';
        return;
    }

    if (guessCount === 1) {
        guesses.textContent = 'Previous guesses: ';
    }
    guesses.textContent += userGuess + ' ';

    if (userGuess === randomNumber) {
        lastResult.textContent = 'Congratulations! You got it right!';
        lastResult.style.backgroundColor = 'green';
        lowOrHi.textContent = '';
        setGameOver();
    } else if (guessCount === 10) {
        lastResult.textContent = '!!!GAME OVER!!!';
        lastResult.style.backgroundColor = 'red';
        setGameOver();
    } else {
        lastResult.textContent = 'Wrong!';
        lastResult.style.backgroundColor = 'red';
        if (userGuess < randomNumber) {
            lowOrHi.textContent = 'Last guess was too low!';
        } else {
            lowOrHi.textContent = 'Last guess was too high!';
        }
    }

    guessCount++;
    guessField.value = '';
    guessField.focus();
}

function setGameOver() {
    guessField.disabled = true;
    guessSubmit.disabled = true;
    resetButton = document.createElement('button');
    resetButton.textContent = 'Start new game';
    document.body.appendChild(resetButton);
    resetButton.addEventListener('click', resetGame);
}

function resetGame() {
    guessCount = 1;

    const resetParas = document.querySelectorAll('.resultParas p');
    for (let i = 0; i < resetParas.length; i++) {
        resetParas[i].textContent = '';
    }

    resetButton.parentNode.removeChild(resetButton);

    guessField.disabled = false;
    guessSubmit.disabled = false;
    guessField.value = '';
    guessField.focus();

    lastResult.style.backgroundColor = '';

    // новое число
    randomNumber = Math.floor(Math.random() * 100) + 1;
}