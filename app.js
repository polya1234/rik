// Слайдер
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

// Обработчики событий для кнопок
prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

// Функция для показа предыдущего слайда
function showPreviousSlide() {
    slideIndex = (slideIndex - 1 + slideCount) % slideCount;
    updateSlider();
}

// Функция для показа следующего слайда
function showNextSlide() {
    slideIndex = (slideIndex + 1) % slideCount;
    updateSlider();
}

// Функция для обновления отображения слайдера
function updateSlider() {
    slides.forEach((slide, index) => {
        if (index === slideIndex) {
            slide.style.display = 'block';
        } else {
            slide.style.display = 'none';
        }
    });
}

// Инициализация слайдера
updateSlider();

// Функции для открытия и закрытия изображения в полноэкранном режиме
function openFullscreenImage(element) {
    const fullscreenContainer = document.getElementById('fullscreen-container');
    const fullscreenImage = document.getElementById('fullscreen-image');
    
    fullscreenImage.src = element.src;
    fullscreenContainer.style.display = 'block';
    
    // Добавляем космические звуковые эффекты
    playPortalSound();
}

function closeFullscreenImage() {
    const fullscreenContainer = document.getElementById('fullscreen-container');
    fullscreenContainer.style.display = 'none';
}

function playPortalSound() {
    // Имитация звука портала
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.5);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
}

// Плавная прокрутка страницы и отображение кнопки «Наверх»
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        document.getElementById('scrollToTopButton').style.display = 'block';
    } else {
        document.getElementById('scrollToTopButton').style.display = 'none';
    }
}

// Плавный скроллинг при клике на кнопку "Наверх"
document.getElementById('scrollToTopButton').addEventListener('click', function() {
    scrollToTop();
});

function scrollToTop() {
    const scrollStep = -window.scrollY / 15;
    const scrollInterval = setInterval(function() {
        if (window.scrollY !== 0) {
            window.scrollBy(0, scrollStep);
        } else {
            clearInterval(scrollInterval);
        }
    }, 15);
}

// Автоматическое переключение слайдов с эффектом портала
setInterval(() => {
    slideIndex = (slideIndex + 1) % slideCount;
    updateSlider();
    
    // Добавляем визуальный эффект при смене слайда
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.style.boxShadow = '0 0 30px #00b5cc, inset 0 0 30px rgba(151, 206, 76, 0.5)';
    setTimeout(() => {
        sliderContainer.style.boxShadow = '0 10px 30px rgba(151, 206, 76, 0.4), inset 0 0 30px rgba(0, 181, 204, 0.3)';
    }, 300);
}, 5000);

// Викторина по "Рик и Морти"
const quizData = [
    {
        question: "Как зовут внука Рика?",
        options: ["Морти Смит", "Джерри Смит", "Берд Персон", "Злой Морти"],
        correctAnswer: 0,
        explanation: "Морти Смит - 14-летний внук Рика Санчеза, главный герой сериала."
    },
    {
        question: "Что означает фраза 'Wubba Lubba Dub Dub'?",
        options: ["Я в большой боли, помогите мне", "Я очень счастлив", "Пошли отсюда", "Я голоден"],
        correctAnswer: 0,
        explanation: "На языке Берд-Персонов эта фраза означает 'Я в большой боли, помогите мне'."
    },
    {
        question: "Как называется изобретение Рика для межпространственных путешествий?",
        options: ["Телепорт", "Портальная пушка", "Варп-двигатель", "Гиперпрыжок"],
        correctAnswer: 1,
        explanation: "Портальная пушка (Portal Gun) - устройство, позволяющее Рику и Морти путешествовать по разным измерениям."
    },
    {
        question: "Какое число появляется в названии родного измерения Рика?",
        options: ["C-42", "C-137", "D-99", "X-23"],
        correctAnswer: 1,
        explanation: "Рик Санчез из измерения C-137 - это наш главный Рик."
    },
    {
        question: "Кто такой 'Злой Морти'?",
        options: ["Альтернативная версия Морти", "Клон Рика", "Робот", "Инопланетянин"],
        correctAnswer: 0,
        explanation: "Злой Морти - альтернативная версия Морти из другого измерения, ставшая главным антагонистом."
    },
    {
        question: "Как зовут дочь Рика?",
        options: ["Саммер", "Бет", "Джессика", "Тами"],
        correctAnswer: 1,
        explanation: "Бет Смит (в девичестве Санчез) - дочь Рика, мать Морти и Саммер, работает ветеринарным хирургом."
    },
    {
        question: "Что такое 'Межгалактическая таможня'?",
        options: ["Ресторан", "Правительственная организация", "Космический порт", "Клуб"],
        correctAnswer: 1,
        explanation: "Межгалактическая таможня - правительственная организация, которая следит за незаконными межпространственными путешествиями."
    },
    {
        question: "Как зовут лучшую подругу Саммер?",
        options: ["Джессика", "Тами", "Энни", "Кристин"],
        correctAnswer: 1,
        explanation: "Тами - лучшая подруга Саммер, которая позже становится агентом Галактической Федерации."
    }
];

let currentQuestion = 0;
let userAnswers = Array(quizData.length).fill(null);
let quizCompleted = false;

// Элементы викторины
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('optionsContainer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const prevButtonQuiz = document.getElementById('prevButton');
const nextButtonQuiz = document.getElementById('nextButton');
const submitButton = document.getElementById('submitButton');
const resultContainer = document.getElementById('resultContainer');
const questionContainer = document.getElementById('questionContainer');
const scoreElement = document.getElementById('score');
const resultMessageElement = document.getElementById('resultMessage');
const resultDetailsElement = document.getElementById('resultDetails');
const restartButton = document.getElementById('restartButton');

// Инициализация викторины
function initQuiz() {
    currentQuestion = 0;
    userAnswers = Array(quizData.length).fill(null);
    quizCompleted = false;
    
    loadQuestion();
    updateProgress();
    updateButtons();
    
    resultContainer.classList.add('hidden');
    questionContainer.classList.remove('hidden');
}

// Загрузка вопроса
function loadQuestion() {
    const currentQuizData = quizData[currentQuestion];
    
    questionElement.textContent = currentQuizData.question;
    optionsContainer.innerHTML = '';
    
    currentQuizData.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('quiz-option');
        optionElement.textContent = option;
        
        // Проверка выбранного ответа
        if (userAnswers[currentQuestion] === index) {
            optionElement.classList.add('selected');
        }
        
        // Проверка правильного ответа (если викторина завершена)
        if (quizCompleted && index === currentQuizData.correctAnswer) {
            optionElement.classList.add('correct');
        } else if (quizCompleted && userAnswers[currentQuestion] === index && 
                   userAnswers[currentQuestion] !== currentQuizData.correctAnswer) {
            optionElement.classList.add('incorrect');
        }
        
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
}

// Выбор варианта ответа
function selectOption(index) {
    if (quizCompleted) return;
    
    userAnswers[currentQuestion] = index;
    loadQuestion();
    updateButtons();
    
    // Звуковой эффект при выборе
    playClickSound();
}

function playClickSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Обновление прогресса
function updateProgress() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `Вопрос ${currentQuestion + 1} из ${quizData.length}`;
}

// Обновление кнопок навигации
function updateButtons() {
    prevButtonQuiz.disabled = currentQuestion === 0;
    
    if (currentQuestion === quizData.length - 1) {
        nextButtonQuiz.style.display = 'none';
        submitButton.style.display = 'block';
    } else {
        nextButtonQuiz.style.display = 'block';
        submitButton.style.display = 'none';
    }
    
    nextButtonQuiz.disabled = userAnswers[currentQuestion] === null;
}

// Переход к следующему вопросу
nextButtonQuiz.addEventListener('click', () => {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
        updateProgress();
        updateButtons();
        playPortalSound();
    }
});

// Переход к предыдущему вопросу
prevButtonQuiz.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
        updateProgress();
        updateButtons();
        playPortalSound();
    }
});

// Завершение викторины
submitButton.addEventListener('click', () => {
    quizCompleted = true;
    showResults();
    playVictorySound();
});

function playVictorySound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(200 + i * 100, audioContext.currentTime);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.3);
        }, i * 100);
    }
}

// Показ результатов
function showResults() {
    let score = 0;
    let resultDetailsHTML = '';
    
    quizData.forEach((quizItem, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === quizItem.correctAnswer;
        
        if (isCorrect) score++;
        
        resultDetailsHTML += `
            <div class="result-item">
                <div class="result-question">${index + 1}. ${quizItem.question}</div>
                <div class="result-answer">
                    <strong>Ваш ответ:</strong> ${quizItem.options[userAnswer] || "Нет ответа"}<br>
                    ${isCorrect ? 
                        '<span class="result-correct">✓ Правильно! Wubba Lubba Dub Dub!</span>' : 
                        `<span class="result-incorrect">✗ Неправильно</span>`
                    }<br>
                    <strong>Правильный ответ:</strong> ${quizItem.options[quizItem.correctAnswer]}<br>
                    <em>${quizItem.explanation}</em>
                </div>
            </div>
        `;
    });
    
    scoreElement.textContent = score;
    resultDetailsElement.innerHTML = resultDetailsHTML;
    
    // Определение сообщения в зависимости от результата
    let message = "";
    if (score === 8) {
        message = "Потрясающе! Вы настоящий эксперт по Рику и Морти! Уровень гения! 🧪🎉";
    } else if (score >= 6) {
        message = "Отличный результат! Вы хорошо знаете вселенную Рика и Морти! 🚀";
    } else if (score >= 4) {
        message = "Неплохо! Но нужно больше смотреть сериал! 📺";
    } else {
        message = "Не расстраивайтесь! Время пересмотреть все сезоны! 🔄";
    }
    
    resultMessageElement.textContent = message;
    
    questionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
}

// Перезапуск викторины
restartButton.addEventListener('click', () => {
    initQuiz();
    playPortalSound();
});

// Инициализация викторины при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
    
    // Добавляем эффект при загрузке
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Начальная анимация
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 1s';