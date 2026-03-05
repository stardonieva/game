// script.js
document.addEventListener('DOMContentLoaded', () => {
    const resultDiv = document.getElementById('result');
    const userHandIcon = document.getElementById('userHand').querySelector('i');
    const botHandIcon = document.getElementById('botHand').querySelector('i');
    const userHandContainer = document.getElementById('userHand');
    const botHandContainer = document.getElementById('botHand');
    const choicesDiv = document.getElementById('choices');
    const choiceButtons = document.querySelectorAll('.choice');
    const restartBtn = document.getElementById('restartBtn');
    const roundInfo = document.getElementById('roundInfo');

    // O'yin holati
    let currentRound = 1;          // 1..3
    let userScore = 0;
    let botScore = 0;
    let isAnimating = false;       // silkitish davom etayotgan bo'lsa tanlov bloklanadi
    const maxRounds = 3;

    // Natija matnlarini chiroyli ko'rsatish
    function updateResultText(text) {
        resultDiv.textContent = text.toUpperCase();
    }

    // Hisob va raundni yangilash
    function updateFooter() {
        roundInfo.textContent = `${currentRound} / 3 | Siz ${userScore} : ${botScore} Bot`;
    }

    // Qo'llarni tosh qilib o'rnatish (silkitish boshlanishi)
    function setHandsToRock() {
        userHandIcon.className = 'fas fa-hand-back-fist';
        botHandIcon.className = 'fas fa-hand-back-fist';
    }

    // Qo'llarni tanlovga qarab o'rnatish
    function setHands(userChoice, botChoice) {
        userHandIcon.className = getIconClass(userChoice);
        botHandIcon.className = getIconClass(botChoice);
    }

    function getIconClass(choice) {
        switch(choice) {
            case 'rock': return 'fas fa-hand-back-fist';
            case 'paper': return 'fas fa-hand';
            case 'scissors': return 'fas fa-hand-scissors';
            default: return 'fas fa-hand-back-fist';
        }
    }

    // Bot tanlovi
    function getBotChoice() {
        const choices = ['rock', 'paper', 'scissors'];
        return choices[Math.floor(Math.random() * 3)];
    }

    // G'olibni aniqlash
    function getWinner(user, bot) {
        if (user === bot) return 'draw';
        if (
            (user === 'rock' && bot === 'scissors') ||
            (user === 'paper' && bot === 'rock') ||
            (user === 'scissors' && bot === 'paper')
        ) {
            return 'user';
        } else {
            return 'bot';
        }
    }

    // Raundni yakunlash (silkitish tugagach chaqiriladi)
    function finishRound(userChoice, botChoice) {
        const winner = getWinner(userChoice, botChoice);
        let resultText = '';

        if (winner === 'user') {
            userScore++;
            resultText = 'SIZ YUTDINGIZ';
        } else if (winner === 'bot') {
            botScore++;
            resultText = 'BOT YUTDI';
        } else {
            resultText = 'DURRANG';
        }

        // Natijani chiqarish
        updateResultText(resultText);
        // Qo'llarni yangilash
        setHands(userChoice, botChoice);
        // Hisobni yangilash
        updateFooter();

        // Raundni oshirish (agar 3 dan kam bo'lsa)
        if (currentRound < maxRounds) {
            currentRound++;
        } else {
            // O'yin tugadi
            resultDiv.textContent = userScore > botScore ? 'SIZ G\'OLIB' : (botScore > userScore ? 'BOT G\'OLIB' : 'DURRANG');
            // Tanlovlarni butunlay o'chirish
            choicesDiv.classList.add('disabled');
        }

        // Animatsiya holatini o'chirish va tanlovlarni qayta yoqish (agar o'yin tugamagan bo'lsa)
        isAnimating = false;
        if (currentRound <= maxRounds && (userScore + botScore) < maxRounds) { // hali raundlar tugamagan bo'lsa
            choicesDiv.classList.remove('disabled');
        }

        // Silkitish klassini olib tashlash
        userHandContainer.classList.remove('shake-long');
        botHandContainer.classList.remove('shake-long');
    }

    // Tanlov bosilganda
    function onChoiceClick(event) {
        if (isAnimating) return; // allaqachon animatsiya ketmoqda
        const choice = event.currentTarget.dataset.choice; // "rock", "paper", "scissors"

        // Agar o'yin tugagan bo'lsa (3 raund to'ldi), hech narsa qilma
        if (currentRound > maxRounds || (userScore + botScore >= maxRounds && currentRound > maxRounds)) return;

        // Animatsiya boshlanishi
        isAnimating = true;
        // Tanlovlarni vaqtincha o'chiramiz
        choicesDiv.classList.add('disabled');
        // Ikkala qo'lni tosh qilib, silkitishni boshlaymiz
        setHandsToRock();
        userHandContainer.classList.add('shake-long');
        botHandContainer.classList.add('shake-long');

        // 3 soniya kutar va yakunlaydi
        setTimeout(() => {
            const botChoice = getBotChoice();
            finishRound(choice, botChoice);
        }, 2000); // 3 sekund
    }

    // Restart
    function restartGame() {
        // Barcha holatni siferlab qayta boshlash
        currentRound = 1;
        userScore = 0;
        botScore = 0;
        isAnimating = false;

        // Natija va qo'llar
        updateResultText('BOSHLASH');
        setHandsToRock();

        // Footerni yangilash
        updateFooter();

        // Tanlovlarni aktivlash va silkitish klassini olib tashlash
        choicesDiv.classList.remove('disabled');
        userHandContainer.classList.remove('shake-long');
        botHandContainer.classList.remove('shake-long');
    }

    // Hodisalarni biriktirish
    choiceButtons.forEach(btn => btn.addEventListener('click', onChoiceClick));
    restartBtn.addEventListener('click', restartGame);

    // Dastlabki footer
    updateFooter();
});