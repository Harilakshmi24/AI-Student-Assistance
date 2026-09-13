/* ==========================================================================
   AuraStudy Flashcard Deck Component
   ========================================================================== */

window.FlashcardsManager = {
   async init() {

    this.cacheElements();

    this.bindEvents();

    this.activeCategory = 'All';

    this.currentIndex = 0;

    await this.loadFromBackend();

},
    
    cacheElements() {
        // Categories panel
        this.categoriesContainer = document.getElementById('flashcard-categories');
        
        // Active Deck details
        this.lblDeckName = document.getElementById('current-deck-name');
        this.lblCounter = document.getElementById('deck-card-counter');
        
        // Card HTML Container
        this.flashcardContainer = document.getElementById('active-flashcard-container');
        this.cardWrapper = document.getElementById('main-flashcard');
        this.cardFront = document.getElementById('flashcard-text-front');
        this.cardBack = document.getElementById('flashcard-text-back');
        this.cardSubFront = document.getElementById('flashcard-subject-front');
        this.cardSubBack = document.getElementById('flashcard-subject-back');
        
        // Navigation buttons
        this.btnPrev = document.getElementById('btn-prev-card');
        this.btnNext = document.getElementById('btn-next-card');
        this.btnLearning = document.getElementById('btn-study-again');
        this.btnKnown = document.getElementById('btn-mark-known');
        
        // Add card modal
        this.modal = document.getElementById('flashcard-modal');
        this.btnCreateTrigger = document.getElementById('btn-create-flashcard-modal');
        this.form = document.getElementById('flashcard-modal-form');
        this.selectSubject = document.getElementById('card-subject');
        this.textQuestion = document.getElementById('card-question');
        this.textAnswer = document.getElementById('card-answer');
    },
    
    bindEvents() {
        // Flipping logic
        this.flashcardContainer.addEventListener('click', () => {
            this.cardWrapper.classList.toggle('flipped');
        });
        
        // Navigation buttons
        this.btnPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            this.navigate(-1);
        });
        
        this.btnNext.addEventListener('click', (e) => {
            e.stopPropagation();
            this.navigate(1);
        });
        
        // Mastery adjustments
        this.btnKnown.addEventListener('click', (e) => {
            e.stopPropagation();
            this.markMastery('known');
        });
        
        this.btnLearning.addEventListener('click', (e) => {
            e.stopPropagation();
            this.markMastery('learning');
        });
        
        // Add Card Trigger
        this.btnCreateTrigger.addEventListener('click', () => {
            this.textQuestion.value = "";
            this.textAnswer.value = "";
            this.modal.classList.add('active');
            this.textQuestion.focus();
        });
        
        // Submit handler
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addFlashcard();
        });
        
       
    },

   async loadFromBackend() {
    try {
        const response = await fetch(
            'http://localhost:8080/api/flashcards'
        );

        if (!response.ok) {
            throw new Error('Failed to load flashcards');
        }

        const flashcards = await response.json();

        AppStore.flashcards = flashcards.map(card => ({
            id: Number(card.id),
            question: card.question,
            answer: card.answer,
            subject: card.subject,
            status: card.status
        }));

        this.currentIndex = 0;
        this.render();

        AppStore.updateGlobalMetrics();

    } catch (error) {
        console.error('Error loading flashcards:', error);

        alert(
            'Could not connect to Java backend. Please make sure Spring Boot is running on port 8080.'
        );
    }
},
    
    render() {
        this.renderCategoriesList();
        this.renderActiveDeck();
    },
    
    renderCategoriesList() {
        this.categoriesContainer.innerHTML = '';
        
        // Count totals
        const allCount = AppStore.flashcards.length;
        
        const countMap = {};
        AppStore.flashcards.forEach(card => {
            countMap[card.subject] = (countMap[card.subject] || 0) + 1;
        });
        
        // Fetch dynamic subjects for the current user
        const currentUserEmail = localStorage.getItem('studyplan_current_user');
        let userSubjects = ['Discrete Mathematics', 'Applied Physics', 'Cell Biology', 'Technical Writing', 'Software Engineering'];
        if (currentUserEmail) {
            const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
            const user = users.find(u => u.email.toLowerCase() === currentUserEmail.toLowerCase());
            if (user && user.subjects) {
                userSubjects = user.subjects;
            }
        }
        const categories = ['All', ...userSubjects];
        // Add any additional dynamic topics that aren't in standard lists
        Object.keys(countMap).forEach(k => {
            if (!categories.includes(k)) categories.push(k);
        });
        
        categories.forEach(cat => {
            const count = cat === 'All' ? allCount : (countMap[cat] || 0);
            
            const btn = document.createElement('button');
            btn.className = `category-btn ${this.activeCategory === cat ? 'active' : ''}`;
            btn.innerHTML = `
                <span>${cat}</span>
                <span class="category-count">${count}</span>
            `;
            
            btn.addEventListener('click', () => {
                this.activeCategory = cat;
                this.currentIndex = 0; // reset deck position
                this.cardWrapper.classList.remove('flipped');
                this.render();
            });
            
            this.categoriesContainer.appendChild(btn);
        });
    },
    
    renderActiveDeck() {
        // Filter cards matching category
        const deck = this.getFilteredDeck();
        
        this.lblDeckName.textContent = this.activeCategory === 'All' ? 'All Subjects' : this.activeCategory;
        
        if (deck.length === 0) {
            this.lblCounter.textContent = "0 of 0";
            this.cardFront.textContent = "No flashcards found in this category.";
            this.cardBack.textContent = "Click 'Add Card' to add a card to this subject.";
            this.cardSubFront.textContent = "Empty Deck";
            this.cardSubBack.textContent = "Empty Deck";
            
            this.cardSubFront.style.background = 'rgba(255, 255, 255, 0.05)';
            this.cardSubBack.style.background = 'rgba(255, 255, 255, 0.05)';
            
            this.btnPrev.disabled = true;
            this.btnNext.disabled = true;
            this.btnKnown.disabled = true;
            this.btnLearning.disabled = true;
            return;
        }
        
        this.btnPrev.disabled = false;
        this.btnNext.disabled = false;
        this.btnKnown.disabled = false;
        this.btnLearning.disabled = false;
        
        // Bound index
        if (this.currentIndex >= deck.length) this.currentIndex = 0;
        if (this.currentIndex < 0) this.currentIndex = deck.length - 1;
        
        this.lblCounter.textContent = `${this.currentIndex + 1} of ${deck.length}`;
        
        const card = deck[this.currentIndex];
        
        // Set Subject tags
        this.cardSubFront.textContent = card.subject;
        this.cardSubBack.textContent = card.subject;
        
        // Subject tag colors from Registry
        const meta = window.getSubjectMeta(card.subject);
        this.cardSubFront.style.backgroundColor = meta.color;
        this.cardSubBack.style.backgroundColor = meta.color;
        
        // Set content
        this.cardFront.textContent = card.question;
        this.cardBack.textContent = card.answer;
        
        // Update mastery visual state
        if (card.status === 'known') {
            this.btnKnown.style.background = 'rgba(16, 185, 129, 0.2)';
            this.btnKnown.style.borderColor = 'rgba(16, 185, 129, 0.5)';
            this.btnKnown.style.color = '#10b981';
            
            this.btnLearning.removeAttribute('style');
        } else {
            this.btnLearning.style.background = 'rgba(239, 68, 68, 0.2)';
            this.btnLearning.style.borderColor = 'rgba(239, 68, 68, 0.5)';
            this.btnLearning.style.color = '#ef4444';
            
            this.btnKnown.removeAttribute('style');
        }
    },
    
    getFilteredDeck() {
        if (this.activeCategory === 'All') {
            return AppStore.flashcards;
        }
        return AppStore.flashcards.filter(c => c.subject === this.activeCategory);
    },
    
    navigate(dir) {
        const deck = this.getFilteredDeck();
        if (deck.length === 0) return;
        
        // Flip frontwards before transition to prevent answer leakage
        if (this.cardWrapper.classList.contains('flipped')) {
            this.cardWrapper.classList.remove('flipped');
            setTimeout(() => {
                this.currentIndex += dir;
                this.renderActiveDeck();
            }, 300);
        } else {
            this.currentIndex += dir;
            this.renderActiveDeck();
        }
    },
    
   async markMastery(status) {
    const deck = this.getFilteredDeck();

    if (deck.length === 0) return;

    const card = deck[this.currentIndex];

    try {
        const response = await fetch(
            `http://localhost:8080/api/flashcards/${card.id}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    question: card.question,
                    answer: card.answer,
                    subject: card.subject,
                    status: status
                })
            }
        );

        if (!response.ok) {
            throw new Error('Failed to update flashcard');
        }

        const updatedCard = await response.json();

        const globalIdx = AppStore.flashcards.findIndex(
            fc => Number(fc.id) === Number(card.id)
        );

        if (globalIdx !== -1) {
            AppStore.flashcards[globalIdx] = updatedCard;
        }

        this.render();

        setTimeout(() => {
            this.navigate(1);
        }, 150);

    } catch (error) {
        console.error('Error updating flashcard:', error);

        alert(
            'Failed to update flashcard. Please make sure the Java backend is running.'
        );
    }
},
    
    async addFlashcard() {
    const subject = this.selectSubject.value;
    const question = this.textQuestion.value.trim();
    const answer = this.textAnswer.value.trim();

    if (!question || !answer) {
        alert('Please enter both question and answer.');
        return;
    }

    const cardData = {
        question: question,
        answer: answer,
        subject: subject,
        status: 'learning'
    };

    try {
        const response = await fetch(
            'http://localhost:8080/api/flashcards',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(cardData)
            }
        );

        if (!response.ok) {
            throw new Error('Failed to create flashcard');
        }

        const savedCard = await response.json();

        AppStore.flashcards.push(savedCard);

        if (
            this.activeCategory !== 'All' &&
            this.activeCategory !== subject
        ) {
            this.activeCategory = subject;
        }

        this.currentIndex = this.getFilteredDeck().length - 1;

        this.cardWrapper.classList.remove('flipped');

        this.render();

        this.modal.classList.remove('active');

    } catch (error) {
        console.error('Error creating flashcard:', error);

        alert(
            'Failed to save flashcard. Please make sure the Java backend is running on port 8080.'
        );
    }
}
};
// Initialize component on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    window.FlashcardsManager.init();
});
