// Stan aplikacji
let currentMode = 0;
let currentRound = 1;
let usedCountries = [];
let currentQuestions = [];
let userAnswers = [];

// Funkcje pomocnicze
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getAvailableCountries() {
    return countriesData.filter(c => !usedCountries.includes(c));
}

function selectRandomCountries(count) {
    const available = getAvailableCountries();
    if (available.length < count) {
        // Reset jeśli zabrakło krajów
        usedCountries = [];
        return selectRandomCountries(count);
    }
    
    const shuffled = shuffleArray(available);
    const selected = shuffled.slice(0, count);
    usedCountries.push(...selected);
    return selected;
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Wybór kontynentu i przejście do wyboru trybu
function chooseContinentAndStart(continentKey) {
    if (selectContinent(continentKey)) {
        // Zaktualizuj tytuł ekranu wyboru trybu
        document.getElementById('mode-screen-title').textContent = quizTitle;
        
        // Pokaż ekran wyboru trybu
        showScreen('mode-screen');
    }
}

// Powrót do wyboru kontynentu
function backToContinent() {
    showScreen('continent-screen');
    // Reset danych
    dataLoaded = false;
    selectedContinent = null;
}

// Rozpoczęcie trybu
function startMode(mode) {
    // Sprawdź czy dane zostały załadowane
    if (!dataLoaded || countriesData.length === 0) {
        alert('Please select a continent first!');
        return;
    }
    
    currentMode = mode;
    currentRound = 1;
    usedCountries = [];
    
    const modeNames = ['', 'Match', 'Fill: country', 'Fill: capital'];
    document.getElementById('mode-name').textContent = `Mode ${mode} — ${modeNames[mode]}`;
    
    startRound();
}

// Rozpoczęcie rundy
function startRound() {
    document.getElementById('round-number').textContent = currentRound;
    currentQuestions = selectRandomCountries(3);
    userAnswers = [];
    
    renderQuiz();
    showScreen('quiz-screen');
}

// Renderowanie quizu w zależności od trybu
function renderQuiz() {
    const content = document.getElementById('quiz-content');
    content.innerHTML = '';
    
    if (currentMode === 1) {
        renderMode1();
    } else if (currentMode === 2) {
        renderMode2();
    } else if (currentMode === 3) {
        renderMode3();
    }
}

// Tryb 1: Dopasuj
function renderMode1() {
    const content = document.getElementById('quiz-content');
    
    const leftItems = currentQuestions.map(q => q.country);
    const rightItems = shuffleArray(currentQuestions.map(q => q.capital));
    
    const html = `
        <div class="mode1-container">
            <div class="instructions">
                <p>Match countries to their capitals. Select a country on the left, then click the corresponding capital on the right.</p>
            </div>
            <div class="matching-grid">
                <div class="left-column">
                    ${leftItems.map((country, idx) => `
                        <div class="match-item left" data-index="${idx}">
                            ${country}
                        </div>
                    `).join('')}
                </div>
                <div class="right-column">
                    ${rightItems.map((capital, idx) => `
                        <div class="match-item right" data-capital="${capital}">
                            ${capital}
                        </div>
                    `).join('')}
                </div>
            </div>
            <div id="matches-display" class="matches-display"></div>
        </div>
    `;
    
    content.innerHTML = html;
    
    // Dodaj event listenery do elementów dopasowania
    document.querySelectorAll('.match-item.left').forEach(item => {
        item.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            selectLeft(index);
        });
    });
    
    document.querySelectorAll('.match-item.right').forEach(item => {
        item.addEventListener('click', function() {
            const capital = this.getAttribute('data-capital');
            selectRight(capital);
        });
    });
}

let selectedLeft = null;
let matches = {};

function selectLeft(index) {
    // Usuń poprzednie zaznaczenie
    document.querySelectorAll('.match-item.left').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Zaznacz nowy
    const item = document.querySelector(`.match-item.left[data-index="${index}"]`);
    item.classList.add('selected');
    selectedLeft = index;
}

function selectRight(capital) {
    if (selectedLeft === null) {
        alert('Please select a country on the left first!');
        return;
    }
    
    const country = currentQuestions[selectedLeft].country;
    matches[country] = capital;
    
    // Usuń zaznaczenie
    document.querySelectorAll('.match-item').forEach(item => {
        item.classList.remove('selected');
    });
    selectedLeft = null;
    
    // Pokaż dopasowania
    updateMatchesDisplay();
}

function updateMatchesDisplay() {
    const display = document.getElementById('matches-display');
    const html = Object.entries(matches).map(([country, capital]) => `
        <div class="match-pair">
            <span class="match-country">${country}</span>
            <span class="match-arrow">→</span>
            <span class="match-capital">${capital}</span>
            <button class="remove-match" data-country="${country}">✕</button>
        </div>
    `).join('');
    
    display.innerHTML = html || '<p class="hint">Your matches will appear here</p>';
    
    // Dodaj event listenery do przycisków usuwania
    document.querySelectorAll('.remove-match').forEach(button => {
        button.addEventListener('click', function() {
            const country = this.getAttribute('data-country');
            removeMatch(country);
        });
    });
}

function removeMatch(country) {
    delete matches[country];
    updateMatchesDisplay();
}

// Tryb 2: Uzupełnij kraj
function renderMode2() {
    const content = document.getElementById('quiz-content');
    
    const html = `
        <div class="fill-container">
            <div class="instructions">
                <p>Fill in the country names based on the given capitals.</p>
            </div>
            ${currentQuestions.map((q, idx) => `
                <div class="fill-item">
                    <label>
                        <span class="fill-label">Capital: <strong>${q.capital}</strong></span>
                        <input type="text" 
                               class="fill-input" 
                               data-index="${idx}" 
                               placeholder="Enter country name..."
                               autocomplete="off">
                    </label>
                </div>
            `).join('')}
        </div>
    `;
    
    content.innerHTML = html;
}

// Tryb 3: Uzupełnij stolicę
function renderMode3() {
    const content = document.getElementById('quiz-content');
    
    const html = `
        <div class="fill-container">
            <div class="instructions">
                <p>Fill in the capital names based on the given countries.</p>
            </div>
            ${currentQuestions.map((q, idx) => `
                <div class="fill-item">
                    <label>
                        <span class="fill-label">Country: <strong>${q.country}</strong></span>
                        <input type="text" 
                               class="fill-input" 
                               data-index="${idx}" 
                               placeholder="Enter capital name..."
                               autocomplete="off">
                    </label>
                </div>
            `).join('')}
        </div>
    `;
    
    content.innerHTML = html;
}

// Sprawdzanie odpowiedzi
function submitAnswers() {
    if (currentMode === 1) {
        if (Object.keys(matches).length < 3) {
            alert('Match all 3 pairs before checking!');
            return;
        }
        userAnswers = currentQuestions.map(q => ({
            country: q.country,
            capital: q.capital,
            userAnswer: matches[q.country] || '',
            correct: matches[q.country] === q.capital
        }));
    } else if (currentMode === 2) {
        const inputs = document.querySelectorAll('.fill-input');
        if (Array.from(inputs).some(input => !input.value.trim())) {
            alert('Fill in all fields before checking!');
            return;
        }
        userAnswers = currentQuestions.map((q, idx) => {
            const userAnswer = inputs[idx].value.trim();
            return {
                country: q.country,
                capital: q.capital,
                userAnswer: userAnswer,
                correct: normalizeString(userAnswer) === normalizeString(q.country)
            };
        });
    } else if (currentMode === 3) {
        const inputs = document.querySelectorAll('.fill-input');
        if (Array.from(inputs).some(input => !input.value.trim())) {
            alert('Fill in all fields before checking!');
            return;
        }
        userAnswers = currentQuestions.map((q, idx) => {
            const userAnswer = inputs[idx].value.trim();
            return {
                country: q.country,
                capital: q.capital,
                userAnswer: userAnswer,
                correct: normalizeString(userAnswer) === normalizeString(q.capital)
            };
        });
    }
    
    showResults();
}

function normalizeString(str) {
    return str.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, ' ')
        .trim();
}

// Wyświetlanie wyników
function showResults() {
    const content = document.getElementById('results-content');
    const correctCount = userAnswers.filter(a => a.correct).length;
    
    let resultsHtml = `
        <div class="score-summary">
            <h2>Score: ${correctCount}/3</h2>
        </div>
        <div class="results-list">
    `;
    
    userAnswers.forEach((answer, idx) => {
        const statusClass = answer.correct ? 'correct' : 'incorrect';
        const statusIcon = answer.correct ? '✓' : '✗';
        
        let answerDisplay = '';
        if (currentMode === 1) {
            answerDisplay = `
                <div class="answer-row">
                    <span class="answer-label">Your answer:</span>
                    <span class="answer-value">${answer.country} → ${answer.userAnswer}</span>
                </div>
            `;
            if (!answer.correct) {
                answerDisplay += `
                    <div class="answer-row correct-answer">
                        <span class="answer-label">Correct pair:</span>
                        <span class="answer-value">${answer.country} → ${answer.capital}</span>
                    </div>
                `;
            }
        } else if (currentMode === 2) {
            answerDisplay = `
                <div class="answer-row">
                    <span class="answer-label">Capital:</span>
                    <span class="answer-value">${answer.capital}</span>
                </div>
                <div class="answer-row">
                    <span class="answer-label">Your answer:</span>
                    <span class="answer-value">${answer.userAnswer}</span>
                </div>
            `;
            if (!answer.correct) {
                answerDisplay += `
                    <div class="answer-row correct-answer">
                        <span class="answer-label">Correct answer:</span>
                        <span class="answer-value">${answer.country}</span>
                    </div>
                `;
            }
        } else if (currentMode === 3) {
            answerDisplay = `
                <div class="answer-row">
                    <span class="answer-label">Country:</span>
                    <span class="answer-value">${answer.country}</span>
                </div>
                <div class="answer-row">
                    <span class="answer-label">Your answer:</span>
                    <span class="answer-value">${answer.userAnswer}</span>
                </div>
            `;
            if (!answer.correct) {
                answerDisplay += `
                    <div class="answer-row correct-answer">
                        <span class="answer-label">Correct answer:</span>
                        <span class="answer-value">${answer.capital}</span>
                    </div>
                `;
            }
        }
        
        resultsHtml += `
            <div class="result-item ${statusClass}">
                <div class="result-header">
                    <span class="result-icon">${statusIcon}</span>
                    <span class="result-number">Question ${idx + 1}</span>
                    <span class="result-status">${answer.correct ? 'Correct' : 'Incorrect'}</span>
                </div>
                <div class="result-details">
                    ${answerDisplay}
                </div>
            </div>
        `;
    });
    
    resultsHtml += '</div>';
    content.innerHTML = resultsHtml;
    
    showScreen('results-screen');
}

// Następna runda
function nextRound() {
    currentRound++;
    matches = {};
    startRound();
}

// Zakończenie quizu
function finishQuiz() {
    showScreen('continent-screen');
    currentMode = 0;
    currentRound = 1;
    usedCountries = [];
    matches = {};
    dataLoaded = false;
    selectedContinent = null;
}

// Wyjście z quizu
function exitQuiz() {
    if (confirm('Are you sure you want to exit? Progress in this round will be lost.')) {
        finishQuiz();
    }
}

// Inicjalizacja event listenerów po załadowaniu DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing event listeners...');
    
    // Przyciski wyboru kontynentu
    document.querySelectorAll('.continent-button').forEach(button => {
        button.addEventListener('click', function() {
            const continent = this.getAttribute('data-continent');
            console.log('Continent clicked:', continent);
            chooseContinentAndStart(continent);
        });
    });
    
    // Przyciski wyboru trybu
    document.querySelectorAll('.mode-button').forEach(button => {
        button.addEventListener('click', function() {
            const mode = parseInt(this.getAttribute('data-mode'));
            console.log('Mode clicked:', mode);
            startMode(mode);
        });
    });
    
    // Przycisk powrotu do wyboru kontynentu
    const backBtn = document.getElementById('back-to-continent-btn');
    if (backBtn) {
        backBtn.addEventListener('click', backToContinent);
    }
    
    // Przycisk sprawdzenia odpowiedzi
    const submitBtn = document.getElementById('submit-button');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitAnswers);
    }
    
    // Przycisk wyjścia z quizu
    const exitBtn = document.getElementById('exit-quiz-btn');
    if (exitBtn) {
        exitBtn.addEventListener('click', exitQuiz);
    }
    
    // Przycisk następnej rundy
    const nextBtn = document.getElementById('next-button');
    if (nextBtn) {
        nextBtn.addEventListener('click', nextRound);
    }
    
    // Przycisk zakończenia quizu
    const finishBtn = document.getElementById('finish-quiz-btn');
    if (finishBtn) {
        finishBtn.addEventListener('click', finishQuiz);
    }
    
    console.log('Event listeners initialized successfully');
});
