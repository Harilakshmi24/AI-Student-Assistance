/* ==========================================================================
   AuraStudy Quiz Generator Component
   ========================================================================== */

window.QuizManager = {
    // Structured JSON containing quiz data
    quizData: [
        {
            id: 'quiz_js',
            title: 'JavaScript Basics',
            subject: 'Software Engineering',
            duration: 20, // seconds per question
            questions: [
                {
                    q: "Which keyword is used to declare a block-scoped variable in modern JavaScript?",
                    options: ["var", "let", "define", "global"],
                    answer: 1 // index of 'let'
                },
                {
                    q: "What is the return value of 'typeof []' in JavaScript?",
                    options: ["array", "list", "object", "undefined"],
                    answer: 2 // index of 'object'
                },
                {
                    q: "Which method is standard for attaching an event listener to a DOM element?",
                    options: ["listen()", "attachEvent()", "on()", "addEventListener()"],
                    answer: 3
                },
                {
                    q: "What does API stand for in software development?",
                    options: [
                        "Array Program Interpreter",
                        "Application Programming Interface",
                        "Advanced Protocol Interface",
                        "Automated Processing Integration"
                    ],
                    answer: 1
                },
                {
                    q: "Which operator checks for strict equality, matching both value and type?",
                    options: ["==", "=", "===", "equals"],
                    answer: 2
                }
            ]
        },
        {
            id: 'quiz_physics',
            title: 'Physics & Forces',
            subject: 'Applied Physics',
            duration: 20,
            questions: [
                {
                    q: "What is the SI unit of force?",
                    options: ["Joule", "Pascal", "Newton", "Watt"],
                    answer: 2
                },
                {
                    q: "Which Newton's Law states: 'For every action, there is an equal and opposite reaction'?",
                    options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"],
                    answer: 2
                },
                {
                    q: "What is the approximate speed of light in a vacuum?",
                    options: ["300,000 km/s", "150,000 km/s", "3,000 m/s", "30,000 km/h"],
                    answer: 0
                },
                {
                    q: "How is Acceleration defined in mechanics?",
                    options: [
                        "Rate of change of distance",
                        "Rate of change of velocity",
                        "Change of position over displacement",
                        "Force multiplied by speed"
                    ],
                    answer: 1
                },
                {
                    q: "What form of energy does an object possess due to its motion?",
                    options: ["Potential Energy", "Kinetic Energy", "Thermal Energy", "Chemical Energy"],
                    answer: 1
                }
            ]
        },
        {
            id: 'quiz_biology',
            title: 'Cellular Biology',
            subject: 'Cell Biology',
            duration: 20,
            questions: [
                {
                    q: "Which cellular organelle is responsible for ATP synthesis, earning it the title 'powerhouse of the cell'?",
                    options: ["Nucleus", "Ribosome", "Mitochondria", "Lysosome"],
                    answer: 2
                },
                {
                    q: "What is the main energy-carrying molecule produced during cellular respiration?",
                    options: ["Glucose", "Oxygen", "Carbon Dioxide", "ATP"],
                    answer: 3
                },
                {
                    q: "Which type of cell lacks a membrane-bound nucleus?",
                    options: ["Eukaryotic", "Prokaryotic", "Plant Cell", "Fungal Cell"],
                    answer: 1
                },
                {
                    q: "In which part of the cell does Glycolysis take place?",
                    options: ["Mitochondria", "Cytoplasm", "Endoplasmic Reticulum", "Golgi Body"],
                    answer: 1
                },
                {
                    q: "What is the primary organic polymer that makes up plant cell walls?",
                    options: ["Chitin", "Peptidoglycan", "Cellulose", "Starch"],
                    answer: 2
                }
            ]
        },
        {
            id: 'quiz_school_math',
            title: 'Basic Algebra & Geometry',
            subject: 'Mathematics',
            duration: 20,
            questions: [
                {
                    q: "Solve for x: 3x - 5 = 10",
                    options: ["3", "5", "15", "10"],
                    answer: 1
                },
                {
                    q: "What is the area of a circle with radius r?",
                    options: ["2 * pi * r", "pi * r^2", "pi * d", "pi * r"],
                    answer: 1
                },
                {
                    q: "What is the sum of angles in a triangle?",
                    options: ["90 degrees", "180 degrees", "360 degrees", "270 degrees"],
                    answer: 1
                }
            ]
        },
        {
            id: 'quiz_anatomy',
            title: 'Human Anatomy & Systems',
            subject: 'Anatomy',
            duration: 20,
            questions: [
                {
                    q: "What is the largest organ in the human body?",
                    options: ["Liver", "Skin", "Heart", "Lungs"],
                    answer: 1
                },
                {
                    q: "Which organ is responsible for pumping blood throughout the body?",
                    options: ["Kidneys", "Brain", "Heart", "Stomach"],
                    answer: 2
                },
                {
                    q: "How many chambers does the human heart have?",
                    options: ["2", "3", "4", "5"],
                    answer: 2
                }
            ]
        },
        {
            id: 'quiz_literature',
            title: 'Classical Literature & Authors',
            subject: 'Literature',
            duration: 20,
            questions: [
                {
                    q: "Who wrote 'Romeo and Juliet'?",
                    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
                    answer: 1
                },
                {
                    q: "Which epic ancient Greek poem is traditionally attributed to Homer?",
                    options: ["The Odyssey", "The Divine Comedy", "Paradise Lost", "The Aeneid"],
                    answer: 0
                }
            ]
        },
        {
            id: 'quiz_business',
            title: 'Introduction to Business & Marketing',
            subject: 'Business Studies',
            duration: 20,
            questions: [
                {
                    q: "According to economic law, what happens to demand as price goes up?",
                    options: ["Demand increases", "Demand decreases", "Demand stays equal", "Supply decreases"],
                    answer: 1
                },
                {
                    q: "Which of the following is NOT one of the traditional 4 Ps of marketing?",
                    options: ["Product", "Price", "Process", "Promotion"],
                    answer: 2
                }
            ]
        }
    ],
    
    init() {
    this.cacheElements();
    this.bindEvents();
    this.loadCustomQuizzes();
    this.resetState();
    this.loadScoresFromBackend();
    this.render();
},

async loadScoresFromBackend() {
    try {
        const response = await fetch('http://localhost:8080/api/quiz-scores');

        if (!response.ok) {
            throw new Error('Failed to load quiz scores');
        }

        const scores = await response.json();

        AppStore.quizScores = scores.map(score => ({
            id: Number(score.id),
            title: score.title,
            score: score.score,
            total: score.total,
            percentage: Number(score.percentage),
            date: score.date
        }));

        AppStore.updateGlobalMetrics();
        this.render();

    } catch (error) {
        console.error('Error loading quiz scores:', error);
    }
},
    
    cacheElements() {
        // Screens
        this.screenSelect = document.getElementById('quiz-select-screen');
        this.screenPlay = document.getElementById('quiz-play-screen');
        this.screenResult = document.getElementById('quiz-result-screen');
        
        // Containers
        this.quizzesGrid = document.getElementById('quizzes-grid-container');
        
        // Active Quiz HUD
        this.timerBox = document.getElementById('quiz-timer-box');
        this.timerText = document.getElementById('quiz-timer-text');
        this.progressFill = document.getElementById('quiz-progress-fill');
        this.counterText = document.getElementById('quiz-question-counter');
        this.scoreText = document.getElementById('quiz-score-indicator');
        this.questionText = document.getElementById('quiz-question-text');
        this.optionsContainer = document.getElementById('quiz-options-container');
        this.feedbackBox = document.getElementById('quiz-feedback-box');
        
        // Navigation Buttons
        this.btnQuit = document.getElementById('btn-quit-quiz');
        this.btnNext = document.getElementById('btn-next-question');
        
        // Result Screen elements
        this.resTitle = document.getElementById('result-quiz-title');
        this.resPercent = document.getElementById('result-percentage');
        this.resScoreRatio = document.getElementById('result-score-ratio');
        this.resPerformance = document.getElementById('result-performance-text');
        this.btnRestart = document.getElementById('btn-restart-quiz');
        this.btnBackToAll = document.getElementById('btn-back-to-quizzes');
    },
    
    bindEvents() {
        // Quit Quiz mid-way
        this.btnQuit.addEventListener('click', () => {
            if (confirm("Are you sure you want to quit this quiz? Your progress will not be saved.")) {
                this.quitQuiz();
            }
        });
        
        // Next Question
        this.btnNext.addEventListener('click', () => this.loadNextQuestion());
        
        // Restart Quiz from Results
        this.btnRestart.addEventListener('click', () => {
            if (this.currentActiveQuiz) {
                this.startQuiz(this.currentActiveQuiz);
            }
        });
        
        // Back to list from Results
        this.btnBackToAll.addEventListener('click', () => this.quitQuiz());

        // Unlock button event listener
        const creatorUnlockBtn = document.getElementById('btn-creator-unlock');
        if (creatorUnlockBtn) {
            creatorUnlockBtn.addEventListener('click', () => {
                document.getElementById('premium-modal').classList.add('active');
            });
        }
        
        // Add Question button event listener
        const addQuestionBtn = document.getElementById('btn-creator-add-question');
        if (addQuestionBtn) {
            addQuestionBtn.addEventListener('click', () => this.addQuestionCreatorRow());
        }
        
        // Save quiz form submit handler
        const creatorForm = document.getElementById('quiz-creator-form');
        if (creatorForm) {
            creatorForm.addEventListener('submit', (e) => this.saveCustomQuiz(e));
        }
        
        // Register re-render callback on state change (updates high score counts)
        AppStore.registerCallback(() => this.render());
    },
    
    resetState() {
        this.currentActiveQuiz = null;
        this.currentQuestionIdx = 0;
        this.score = 0;
        this.timerInterval = null;
        this.timeLeft = 0;
        this.hasAnswered = false;
    },
    
    render() {
        this.loadCustomQuizzes();
        this.renderQuestionCreatorList();
        
        // Handle Premium Lock Visuals
        const isPremium = window.isUserPremium();
        const overlay = document.getElementById('quiz-creator-overlay');
        const creatorContainer = document.getElementById('quiz-creator-container');
        
        if (overlay && creatorContainer) {
            if (isPremium) {
                overlay.style.display = 'none';
                creatorContainer.style.filter = 'none';
                creatorContainer.style.pointerEvents = 'all';
            } else {
                overlay.style.display = 'flex';
                creatorContainer.style.filter = 'grayscale(30%)';
                const form = document.getElementById('quiz-creator-form');
                if (form) form.style.pointerEvents = 'none';
            }
        }

        this.quizzesGrid.innerHTML = '';
        
        // Filter quizzes based on the current user's tracks/subjects
        const currentUserEmail = localStorage.getItem('studyplan_current_user');
        let userSubjects = null;
        if (currentUserEmail) {
            const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
            const user = users.find(u => u.email.toLowerCase() === currentUserEmail.toLowerCase());
            if (user && user.subjects) {
                userSubjects = user.subjects;
            }
        }

        // Populate custom quiz creator subjects dropdown
        const creatorSubjectSelect = document.getElementById('creator-quiz-subject');
        if (creatorSubjectSelect) {
            creatorSubjectSelect.innerHTML = '';
            const subjects = userSubjects || ['Discrete Mathematics', 'Applied Physics', 'Cell Biology', 'Technical Writing', 'Software Engineering'];
            subjects.forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                opt.textContent = sub;
                creatorSubjectSelect.appendChild(opt);
            });
        }
        
        const filteredQuizzes = this.quizData.filter(quiz => {
            if (!userSubjects) return true; // show all for guest preview
            return userSubjects.includes(quiz.subject);
        });
        
        if (filteredQuizzes.length === 0) {
            this.quizzesGrid.innerHTML = `
                <div class="glass-card" style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-muted);">
                    <i data-lucide="award" style="width: 48px; height: 48px; margin: 0 auto 12px; opacity: 0.5;"></i>
                    <p style="font-size: 15px; font-weight: 500;">No quizzes match your active subjects.</p>
                    <p style="font-size: 12px; margin-top: 4px;">Quizzes are tailored to your profile selections.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        filteredQuizzes.forEach(quiz => {
            // Check high scores from AppStore
            const scores = AppStore.quizScores.filter(s => s.title === quiz.title);
            let highScoreText = "No attempts yet";
            let highScoreVal = 0;
            
            if (scores.length > 0) {
                const maxPercent = Math.max(...scores.map(s => s.percentage));
                highScoreText = `High Score: ${maxPercent}%`;
                highScoreVal = maxPercent;
            }
            
            const card = document.createElement('div');
            card.className = 'glass-card quiz-card';
            
            const meta = window.getSubjectMeta(quiz.subject);
            const styleString = `background: ${meta.bg}; color: ${meta.color}`;
            
            card.innerHTML = `
                <div>
                    <span class="note-sub-badge" style="${styleString}">${quiz.subject}</span>
                    <h3 style="margin-top: 10px;">${quiz.title}</h3>
                    <div class="quiz-card-meta">
                        <span><i data-lucide="help-circle"></i> ${quiz.questions.length} questions</span>
                        <span><i data-lucide="clock"></i> ${quiz.duration}s per q</span>
                    </div>
                </div>
                
                <div class="quiz-card-footer">
                    <span class="high-score-badge ${highScoreVal > 0 ? '' : 'text-muted'}">
                        <i data-lucide="award"></i> ${highScoreText}
                    </span>
                    <button class="btn btn-primary btn-sm btn-start">Take Quiz</button>
                </div>
            `;
            
            card.querySelector('.btn-start').addEventListener('click', () => {
                this.startQuiz(quiz);
            });
            
            this.quizzesGrid.appendChild(card);
        });
        
        lucide.createIcons();
    },
    
    startQuiz(quiz) {
        this.resetState();
        this.currentActiveQuiz = quiz;
        
        // Transition screens
        this.screenSelect.classList.remove('active');
        this.screenResult.classList.remove('active');
        this.screenPlay.classList.add('active');
        
        this.loadQuestion();
    },
    
    loadQuestion() {
        const quiz = this.currentActiveQuiz;
        const qData = quiz.questions[this.currentQuestionIdx];
        
        this.hasAnswered = false;
        this.btnNext.style.display = 'none';
        this.feedbackBox.innerHTML = '';
        this.feedbackBox.className = 'quiz-answer-feedback';
        
        // Progress HUD
        const totalQs = quiz.questions.length;
        const progressPct = ((this.currentQuestionIdx) / totalQs) * 100;
        this.progressFill.style.width = `${progressPct}%`;
        this.counterText.textContent = `Question ${this.currentQuestionIdx + 1} of ${totalQs}`;
        this.scoreText.textContent = `Score: ${this.score}`;
        
        // Question text
        this.questionText.textContent = qData.q;
        
        // Option buttons
        this.optionsContainer.innerHTML = '';
        qData.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.innerHTML = `<span style="font-weight:700; margin-right: 12px; color: var(--text-muted);">${String.fromCharCode(65 + idx)}.</span> ${opt}`;
            
            btn.addEventListener('click', () => this.handleOptionSelection(idx));
            this.optionsContainer.appendChild(btn);
        });
        
        // Start Question Timer
        this.startTimer(quiz.duration);
        lucide.createIcons();
    },
    
    startTimer(seconds) {
        if (this.timerInterval) clearInterval(this.timerInterval);
        
        this.timeLeft = seconds;
        this.timerText.textContent = `${this.timeLeft}s`;
        this.timerBox.style.background = 'rgba(239, 68, 68, 0.1)';
        this.timerBox.style.color = 'var(--danger)';
        
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.timerText.textContent = `${this.timeLeft}s`;
            
            if (this.timeLeft <= 5) {
                // Flash alert styling
                this.timerBox.style.background = 'var(--danger)';
                this.timerBox.style.color = 'white';
            }
            
            if (this.timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.handleTimeOut();
            }
        }, 1000);
    },
    
    handleOptionSelection(selectedIdx) {
        if (this.hasAnswered) return;
        this.hasAnswered = true;
        
        clearInterval(this.timerInterval);
        
        const qData = this.currentActiveQuiz.questions[this.currentQuestionIdx];
        const correctIdx = qData.answer;
        const optionBtns = this.optionsContainer.querySelectorAll('.quiz-option-btn');
        
        // Disable buttons
        optionBtns.forEach(btn => btn.disabled = true);
        
        if (selectedIdx === correctIdx) {
            // Correct answer
            this.score++;
            optionBtns[selectedIdx].classList.add('correct');
            this.feedbackBox.innerHTML = `<i data-lucide="check-circle" style="color:var(--success)"></i> Correct! Great job.`;
            this.feedbackBox.classList.add('correct');
        } else {
            // Wrong answer
            optionBtns[selectedIdx].classList.add('wrong');
            optionBtns[correctIdx].classList.add('correct');
            this.feedbackBox.innerHTML = `<i data-lucide="x-circle" style="color:var(--danger)"></i> Incorrect. Correct is: ${qData.options[correctIdx]}`;
            this.feedbackBox.classList.add('wrong');
        }
        
        // Update live score HUD
        this.scoreText.textContent = `Score: ${this.score}`;
        
        // Show next button
        this.btnNext.style.display = 'inline-flex';
        lucide.createIcons();
    },
    
    handleTimeOut() {
        if (this.hasAnswered) return;
        this.hasAnswered = true;
        
        const qData = this.currentActiveQuiz.questions[this.currentQuestionIdx];
        const correctIdx = qData.answer;
        const optionBtns = this.optionsContainer.querySelectorAll('.quiz-option-btn');
        
        optionBtns.forEach(btn => btn.disabled = true);
        optionBtns[correctIdx].classList.add('correct'); // reveal correct
        
        this.feedbackBox.innerHTML = `<i data-lucide="alert-circle" style="color:var(--danger)"></i> Time expired! The correct answer is: ${qData.options[correctIdx]}`;
        this.feedbackBox.classList.add('wrong');
        
        this.btnNext.style.display = 'inline-flex';
        lucide.createIcons();
    },
    
    loadNextQuestion() {
        this.currentQuestionIdx++;
        const totalQs = this.currentActiveQuiz.questions.length;
        
        if (this.currentQuestionIdx < totalQs) {
            this.loadQuestion();
        } else {
            this.finishQuiz();
        }
    },
    
   async finishQuiz() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        
        const quiz = this.currentActiveQuiz;
        const total = quiz.questions.length;
        const pct = Math.round((this.score / total) * 100);
        
        // Save score to Java backend
const scoreData = {
    title: quiz.title,
    score: this.score,
    total: total,
    percentage: pct,
    date: new Date().toISOString().split('T')[0]
};

try {
    const response = await fetch('http://localhost:8080/api/quiz-scores', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(scoreData)
    });

    if (!response.ok) {
        throw new Error('Failed to save quiz score');
    }

    const savedScore = await response.json();

    AppStore.quizScores.push({
        id: Number(savedScore.id),
        title: savedScore.title,
        score: savedScore.score,
        total: savedScore.total,
        percentage: savedScore.percentage,
        date: savedScore.date
    });

    console.log('Quiz score saved to MySQL:', savedScore);

} catch (error) {
    console.error('Error saving quiz score:', error);
    alert('Quiz completed, but the score could not be saved to the Java backend.');
}
        
        // Render Results
        this.resTitle.textContent = quiz.title;
        this.resPercent.textContent = `${pct}%`;
        this.resScoreRatio.textContent = `${this.score}/${total}`;
        
        // Performance messages
        if (pct === 100) {
            this.resPerformance.innerHTML = "🏆 Perfect score! You have completely mastered this subject. Keep it up!";
        } else if (pct >= 80) {
            this.resPerformance.innerHTML = "🌟 Excellent job! You have a solid understanding of these concepts.";
        } else if (pct >= 50) {
            this.resPerformance.innerHTML = "📖 Decent performance! Re-reading notes or cycling flashcards can help solidify details.";
        } else {
            this.resPerformance.innerHTML = "💪 Don't worry, testing is a learning tool. Review notes, practice flashcards, and try again!";
        }
        
        // Switch screens
        this.screenPlay.classList.remove('active');
        this.screenResult.classList.add('active');
        
        lucide.createIcons();
    },
    
    quitQuiz() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.resetState();
        
        // Switch back to selectors
        this.screenPlay.classList.remove('active');
        this.screenResult.classList.remove('active');
        this.screenSelect.classList.add('active');
        this.render();
    },

    loadCustomQuizzes() {
        const currentUserEmail = localStorage.getItem('studyplan_current_user');
        if (!currentUserEmail) return;
        
        const suffix = '_' + currentUserEmail;
        const customQuizzes = JSON.parse(localStorage.getItem('aurastudy_custom_quizzes' + suffix)) || [];
        
        // Remove old custom quizzes from quizData first, so they don't duplicate on re-loads
        this.quizData = this.quizData.filter(q => !q.isCustom);
        
        // Add custom quizzes
        customQuizzes.forEach(quiz => {
            quiz.isCustom = true;
            this.quizData.push(quiz);
        });
    },

    renderQuestionCreatorList() {
        const list = document.getElementById('creator-questions-list');
        if (!list) return;
        
        // Only render initial template question if empty
        if (list.children.length === 0) {
            this.addQuestionCreatorRow();
        }
    },

    addQuestionCreatorRow() {
        const list = document.getElementById('creator-questions-list');
        if (!list) return;
        
        const qIndex = list.children.length + 1;
        const row = document.createElement('div');
        row.className = 'glass-card creator-question-row';
        row.style.padding = '16px';
        row.style.border = '1px solid var(--glass-border)';
        row.style.position = 'relative';
        
        row.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <h5 style="font-size: 11px; font-weight: 700; color: var(--primary);">Question #${qIndex}</h5>
                ${qIndex > 1 ? '<button type="button" class="btn-delete-creator-q" style="background:transparent; border:none; color:var(--danger); cursor:pointer; font-size:10px; font-weight:600;">Remove</button>' : ''}
            </div>
            <div class="form-group" style="margin-bottom: 8px;">
                <label style="font-size: 10px;">Question Content</label>
                <input type="text" class="creator-q-text" required placeholder="e.g. What is the value of Pi?" style="padding:6px; font-size:12px;">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 10px;">Option A</label>
                    <input type="text" class="creator-opt-a" required placeholder="Option A" style="padding:6px; font-size:12px;">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 10px;">Option B</label>
                    <input type="text" class="creator-opt-b" required placeholder="Option B" style="padding:6px; font-size:12px;">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 10px;">Option C</label>
                    <input type="text" class="creator-opt-c" required placeholder="Option C" style="padding:6px; font-size:12px;">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 10px;">Option D</label>
                    <input type="text" class="creator-opt-d" required placeholder="Option D" style="padding:6px; font-size:12px;">
                </div>
            </div>
            <div class="form-group" style="margin-bottom: 0;">
                <label style="font-size: 10px;">Correct Option</label>
                <select class="creator-correct-answer" required style="padding:6px; font-size:12px;">
                    <option value="0">Option A</option>
                    <option value="1">Option B</option>
                    <option value="2">Option C</option>
                    <option value="3">Option D</option>
                </select>
            </div>
        `;
        
        // Remove button event handler
        const removeBtn = row.querySelector('.btn-delete-creator-q');
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                row.remove();
                this.reindexCreatorQuestions();
            });
        }
        
        list.appendChild(row);
        lucide.createIcons();
    },

    reindexCreatorQuestions() {
        const list = document.getElementById('creator-questions-list');
        if (!list) return;
        
        Array.from(list.children).forEach((row, index) => {
            const h5 = row.querySelector('h5');
            if (h5) h5.textContent = `Question #${index + 1}`;
        });
    },

    saveCustomQuiz(e) {
        e.preventDefault();
        
        if (!window.isUserPremium()) {
            document.getElementById('premium-modal').classList.add('active');
            return;
        }
        
        const titleInput = document.getElementById('creator-quiz-title');
        const subjectSelect = document.getElementById('creator-quiz-subject');
        const questionsList = document.getElementById('creator-questions-list');
        
        const title = titleInput.value.trim();
        const subject = subjectSelect.value;
        
        const qRows = Array.from(questionsList.children);
        if (qRows.length === 0) {
            alert("Error: Please add at least one question to save the quiz.");
            return;
        }
        
        const questions = [];
        for (let i = 0; i < qRows.length; i++) {
            const row = qRows[i];
            const qText = row.querySelector('.creator-q-text').value.trim();
            const optA = row.querySelector('.creator-opt-a').value.trim();
            const optB = row.querySelector('.creator-opt-b').value.trim();
            const optC = row.querySelector('.creator-opt-c').value.trim();
            const optD = row.querySelector('.creator-opt-d').value.trim();
            const correctAns = parseInt(row.querySelector('.creator-correct-answer').value, 10);
            
            if (!qText || !optA || !optB || !optC || !optD) {
                alert("Error: Please fill in all questions and options before saving.");
                return;
            }
            
            questions.push({
                q: qText,
                options: [optA, optB, optC, optD],
                answer: correctAns
            });
        }
        
        const newQuiz = {
            id: 'quiz_custom_' + Date.now(),
            title: title,
            subject: subject,
            duration: 20,
            questions: questions,
            isCustom: true
        };
        
        // Save to localStorage under current user's profile
        const currentUserEmail = localStorage.getItem('studyplan_current_user');
        if (currentUserEmail) {
            const suffix = '_' + currentUserEmail;
            const customQuizzes = JSON.parse(localStorage.getItem('aurastudy_custom_quizzes' + suffix)) || [];
            customQuizzes.push(newQuiz);
            localStorage.setItem('aurastudy_custom_quizzes' + suffix, JSON.stringify(customQuizzes));
        }
        
        // Load custom quizzes
        this.loadCustomQuizzes();
        
        // Reset form
        titleInput.value = '';
        if (subjectSelect.options.length > 0) subjectSelect.selectedIndex = 0;
        questionsList.innerHTML = '';
        this.renderQuestionCreatorList();
        
        // Notify change & alert success
        AppStore.notifyChange();
        alert(`Success: Custom quiz "${title}" has been created!`);
    }
};

// Initialize component on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    window.QuizManager.init();
});
