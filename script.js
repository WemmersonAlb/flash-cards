// ============================================
// Gerenciamento de Dados (LocalStorage)
// ============================================

const DB_KEY = 'flashcards_data';

function saveToLocalStorage(cards) {
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(cards));
        return true;
    } catch (error) {
        console.error('Erro ao salvar no LocalStorage:', error);
        return false;
    }
}

function loadFromLocalStorage() {
    try {
        const data = localStorage.getItem(DB_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Erro ao carregar do LocalStorage:', error);
        return null;
    }
}

// ============================================
// Gerenciamento de Cards
// ============================================

let flashcards = [];
let currentIndex = 0;
let isFlipped = false;

// Elementos do DOM
const importScreen = document.getElementById('import-screen');
const flashcardScreen = document.getElementById('flashcard-screen');
const csvInput = document.getElementById('csv-input');
const importBtn = document.getElementById('import-btn');
const loadExistingBtn = document.getElementById('load-existing-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const addMoreBtn = document.getElementById('add-more-btn');
const deleteBtn = document.getElementById('delete-btn');
const flashcard = document.getElementById('flashcard');
const currentCardSpan = document.getElementById('current-card');
const totalCardsSpan = document.getElementById('total-cards');

// ============================================
// Funções de Parsing e Validação
// ============================================

function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const cards = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const parts = line.split(',').map(part => part.trim());
        
        if (parts.length >= 2) {
            cards.push({
                front: parts[0],
                back: parts[1],
                category: parts[2] || 'Geral'
            });
        }
    }
    
    return cards;
}

// ============================================
// Funções de Exibição
// ============================================

function displayCard(index) {
    if (flashcards.length === 0) return;
    
    const card = flashcards[index];
    const frontContent = flashcard.querySelector('.front .content');
    const frontCategory = flashcard.querySelector('.front .category');
    const backContent = flashcard.querySelector('.back .content');
    const backCategory = flashcard.querySelector('.back .category');
    
    frontContent.textContent = card.front;
    frontCategory.textContent = card.category;
    backContent.textContent = card.back;
    backCategory.textContent = card.category;
    
    currentCardSpan.textContent = index + 1;
    totalCardsSpan.textContent = flashcards.length;
    
    // Reset flip state
    if (isFlipped) {
        flashcard.classList.remove('flipped');
        isFlipped = false;
    }
}

function showFlashcardScreen() {
    importScreen.classList.remove('active');
    flashcardScreen.classList.add('active');
    displayCard(currentIndex);
}

function showImportScreen() {
    flashcardScreen.classList.remove('active');
    importScreen.classList.add('active');
    csvInput.value = '';
}

// ============================================
// Funções de Navegação
// ============================================

function nextCard() {
    if (flashcards.length === 0) return;
    
    flashcard.classList.add('slide-left');
    
    setTimeout(() => {
        currentIndex = (currentIndex + 1) % flashcards.length;
        flashcard.classList.remove('slide-left');
        flashcard.classList.add('slide-in-right');
        displayCard(currentIndex);
        
        setTimeout(() => {
            flashcard.classList.remove('slide-in-right');
        }, 300);
    }, 300);
}

function previousCard() {
    if (flashcards.length === 0) return;
    
    flashcard.classList.add('slide-right');
    
    setTimeout(() => {
        currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
        flashcard.classList.remove('slide-right');
        flashcard.classList.add('slide-in-left');
        displayCard(currentIndex);
        
        setTimeout(() => {
            flashcard.classList.remove('slide-in-left');
        }, 300);
    }, 300);
}

function shuffleCards() {
    if (flashcards.length === 0) return;
    
    // Fisher-Yates shuffle
    for (let i = flashcards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
    }
    
    currentIndex = 0;
    displayCard(currentIndex);
    saveToLocalStorage(flashcards);
}

function deleteCurrentCard() {
    if (flashcards.length === 0) return;
    
    if (flashcards.length === 1) {
        if (confirm('Este é o último card. Deseja excluí-lo e voltar para a tela inicial?')) {
            flashcards = [];
            currentIndex = 0;
            saveToLocalStorage(flashcards);
            showImportScreen();
        }
        return;
    }
    
    if (confirm('Deseja realmente excluir este card?')) {
        flashcard.classList.add('slide-left');
        
        setTimeout(() => {
            flashcards.splice(currentIndex, 1);
            
            // Ajusta o índice se necessário
            if (currentIndex >= flashcards.length) {
                currentIndex = flashcards.length - 1;
            }
            
            flashcard.classList.remove('slide-left');
            flashcard.classList.add('slide-in-right');
            displayCard(currentIndex);
            saveToLocalStorage(flashcards);
            
            setTimeout(() => {
                flashcard.classList.remove('slide-in-right');
            }, 300);
        }, 300);
    }
}

// ============================================
// Funções de Interação com Cards
// ============================================

function flipCard() {
    isFlipped = !isFlipped;
    flashcard.classList.toggle('flipped');
}

// ============================================
// Gerenciamento de Touch/Swipe
// ============================================

let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;
let isDragging = false;

flashcard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
    isDragging = false;
}, { passive: true });

flashcard.addEventListener('touchmove', (e) => {
    isDragging = true;
}, { passive: true });

flashcard.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleGesture();
});

function handleGesture() {
    const swipeThreshold = 50;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    
    // Se for um swipe horizontal
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > swipeThreshold) {
        if (diffX > 0) {
            // Swipe para direita - volta
            previousCard();
        } else {
            // Swipe para esquerda - avança
            nextCard();
        }
    } 
    // Se foi apenas um toque (sem drag significativo)
    else if (!isDragging || (Math.abs(diffX) < 10 && Math.abs(diffY) < 10)) {
        flipCard();
    }
}

// Suporte para mouse (desktop)
flashcard.addEventListener('click', (e) => {
    // Apenas vira o card se não foi um swipe
    if (!isDragging) {
        flipCard();
    }
});

// ============================================
// Event Listeners - Botões
// ============================================

importBtn.addEventListener('click', () => {
    const csvText = csvInput.value.trim();
    
    if (!csvText) {
        alert('Por favor, cole o CSV antes de importar!');
        return;
    }
    
    const newCards = parseCSV(csvText);
    
    if (newCards.length === 0) {
        alert('Nenhum card válido encontrado. Verifique o formato do CSV.');
        return;
    }
    
    flashcards = newCards;
    currentIndex = 0;
    saveToLocalStorage(flashcards);
    showFlashcardScreen();
});

loadExistingBtn.addEventListener('click', () => {
    const savedCards = loadFromLocalStorage();
    
    if (!savedCards || savedCards.length === 0) {
        alert('Nenhum card salvo encontrado!');
        return;
    }
    
    flashcards = savedCards;
    currentIndex = 0;
    showFlashcardScreen();
});

shuffleBtn.addEventListener('click', () => {
    shuffleCards();
});

deleteBtn.addEventListener('click', () => {
    deleteCurrentCard();
});

addMoreBtn.addEventListener('click', () => {
    showImportScreen();
});

// ============================================
// Suporte para Teclado (Desktop)
// ============================================

document.addEventListener('keydown', (e) => {
    if (flashcardScreen.classList.contains('active')) {
        switch(e.key) {
            case 'ArrowLeft':
                previousCard();
                break;
            case 'ArrowRight':
                nextCard();
                break;
            case ' ':
            case 'Enter':
                e.preventDefault();
                flipCard();
                break;
        }
    }
});

// ============================================
// Inicialização
// ============================================

window.addEventListener('load', () => {
    // Verifica se existem cards salvos
    const savedCards = loadFromLocalStorage();
    
    if (savedCards && savedCards.length > 0) {
        // Mostra opção de carregar cards existentes
        loadExistingBtn.style.display = 'block';
    } else {
        loadExistingBtn.style.display = 'none';
    }
});
