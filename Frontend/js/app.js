/* ==========================================================================
   AuraStudy Central Application Controller
   ========================================================================== */

// Unified Subject Registry with corresponding Lucide icons and colors
window.SubjectRegistry = {
    // School
    'Mathematics': { icon: 'calculator', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.15)' },
    'Physics': { icon: 'zap', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)' },
    'Chemistry': { icon: 'flask-conical', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
    'Biology': { icon: 'activity', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)' },
    'English': { icon: 'book-open', color: '#d97706', bg: 'rgba(217, 119, 6, 0.15)' },
    'History': { icon: 'globe', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)' },
    
    // Engineering
    'Discrete Mathematics': { icon: 'calculator', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.15)' },
    'Software Engineering': { icon: 'terminal', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)' },
    'Applied Physics': { icon: 'zap', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)' },
    'Technical Writing': { icon: 'book-open', color: '#d97706', bg: 'rgba(217, 119, 6, 0.15)' },
    'Data Structures': { icon: 'database', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
    
    // Medical
    'Anatomy': { icon: 'heart', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)' },
    'Physiology': { icon: 'activity', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
    'Cell Biology': { icon: 'dna', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)' },
    'Biochemistry': { icon: 'flask-conical', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)' },
    'Pharmacology': { icon: 'pill', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
    
    // Arts & Sciences
    'Literature': { icon: 'feather', color: '#d97706', bg: 'rgba(217, 119, 6, 0.15)' },
    'World History': { icon: 'globe', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)' },
    'Sociology': { icon: 'users', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)' },
    'Microeconomics': { icon: 'trending-up', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
    'Creative Writing': { icon: 'edit-3', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)' },
    
    // Other
    'Business Studies': { icon: 'briefcase', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' },
    'Financial Accounting': { icon: 'dollar-sign', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
    'Introduction to Law': { icon: 'scale', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)' },
    'Marketing': { icon: 'megaphone', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.15)' },
    
    'Other': { icon: 'sparkles', color: '#64748b', bg: 'rgba(100, 116, 139, 0.15)' }
};

window.AcademicTracks = {
    'school': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History'],
    'college_engineering': ['Discrete Mathematics', 'Software Engineering', 'Applied Physics', 'Technical Writing', 'Data Structures'],
    'college_medical': ['Anatomy', 'Physiology', 'Cell Biology', 'Biochemistry', 'Pharmacology'],
    'college_arts': ['Literature', 'World History', 'Sociology', 'Microeconomics', 'Creative Writing'],
    'college_other': ['Business Studies', 'Financial Accounting', 'Introduction to Law', 'Marketing']
};

window.getSubjectMeta = function(subjectName) {
    return window.SubjectRegistry[subjectName] || window.SubjectRegistry['Other'];
};

window.populateSubjectDropdowns = function(subjects) {
    const selectIds = ['note-subject', 'card-subject', 'planner-task-subject'];
    selectIds.forEach(id => {
        const select = document.getElementById(id);
        if (select) {
            select.innerHTML = '';
            subjects.forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                opt.textContent = sub;
                select.appendChild(opt);
            });
            // Append fallback Other option
            const optOther = document.createElement('option');
            optOther.value = 'Other';
            optOther.textContent = 'Other';
            select.appendChild(optOther);
        }
    });
};

window.isUserPremium = function() {
    return !!window.AppStore.isPremium;
};

// Global App State
window.AppStore = {
    notes: [],
    flashcards: [],
    planner: [],
    quizScores: [],
    studyTime: 7200, // Pre-load 2 hours of study time (in seconds)
    isPremium: false,
    
    // Register render callbacks for components
    onStateChangeCallbacks: [],
    
    registerCallback(cb) {
        this.onStateChangeCallbacks.push(cb);
    },
    
    notifyChange() {
        this.save();
        this.updateGlobalMetrics();
        this.onStateChangeCallbacks.forEach(cb => cb());
    },
    
   async save() {
    localStorage.setItem('aurastudy_study_time', JSON.stringify(this.studyTime));
    localStorage.setItem('aurastudy_is_premium', JSON.stringify(this.isPremium));
},
    
   async load() {
    // Load only app settings from localStorage.
    // Notes, Flashcards, Planner and Quiz Scores
    // are loaded separately from the Java backend.

    this.notes = [];
    this.flashcards = [];
    this.planner = [];
    this.quizScores = [];

    this.studyTime = JSON.parse(localStorage.getItem('aurastudy_study_time')) || 7200;
    this.isPremium = JSON.parse(localStorage.getItem('aurastudy_is_premium')) || false;

    // Dynamic subject select population
    const subjects = [
        'Discrete Mathematics',
        'Applied Physics',
        'Cell Biology',
        'Technical Writing',
        'Software Engineering'
    ];

    window.populateSubjectDropdowns(subjects);

    // Update header user role and premium/upgrade UI button
    const userRole = document.getElementById('header-user-role');
    const upgradeBtn = document.getElementById('btn-upgrade-premium');

    if (userRole) {
        userRole.textContent = this.isPremium ? 'Premium Account' : 'Free Account';
    }

    if (upgradeBtn) {
        upgradeBtn.style.display = this.isPremium ? 'none' : 'inline-flex';
    }

    // Trigger all state change callbacks to update UI components
    this.onStateChangeCallbacks.forEach(cb => cb());
},
    
    
    loadSampleData() {
        this.notes = [
            {
                id: 'n1',
                title: "Newton's Laws of Motion",
                subject: 'Applied Physics',
                content: "1. Law of Inertia: An object remains at rest or in uniform motion unless acted on by an external net force.\n2. F = ma: The acceleration of an object is dependent upon the net force acting upon the object and the mass of the object.\n3. Action-Reaction: For every action, there is an equal and opposite reaction.\n\nExamples:\n- Rockets launching: Thrust pushes down, rocket goes up.\n- Ice hockey puck sliding on ice: Inertia maintains its velocity.",
                tags: ['mechanics', 'forces', 'newton'],
                date: new Date(Date.now() - 86400000 * 2).toLocaleDateString() // 2 days ago
            },
            {
                id: 'n2',
                title: "Introduction to JavaScript",
                subject: 'Software Engineering',
                content: "JavaScript is a lightweight, interpreted, or JIT-compiled programming language with first-class functions.\n\nKey Concepts:\n- Variables: let, const, var (deprecated)\n- Scope: block-scope, function-scope\n- DOM Manipulation: document.querySelector()\n- Event Listeners: addEventListener('click', callback)\n- Fetch API: fetch(url).then(res => res.json())\n- Promises and Async/Await syntactic sugar.",
                tags: ['programming', 'js', 'web'],
                date: new Date(Date.now() - 86400000).toLocaleDateString() // 1 day ago
            },
            {
                id: 'n3',
                title: "Mitochondria & Cellular Respiration",
                subject: 'Cell Biology',
                content: "Mitochondria are double-membraned organelles responsible for generating adenosine triphosphate (ATP), the primary energy currency of the cell.\n\nSteps of Cellular Respiration:\n1. Glycolysis: Glucose broken down into pyruvate (Cytoplasm, generates 2 ATP).\n2. Krebs Cycle (Citric Acid Cycle): Occurs in matrix, generates NADH and FADH2.\n3. Electron Transport Chain: Occurs in inner membrane (cristae), creates proton gradient, yields ~32-34 ATP via ATP synthase.",
                tags: ['biology', 'cells', 'energy'],
                date: new Date().toLocaleDateString() // today
            }
        ];
        this.flashcards = [];
        
        this.planner = [];
       this.quizScores = [];
    },
    
    updateGlobalMetrics() {
        // 1. Total study time formatting (Header)
        const hours = Math.floor(this.studyTime / 3600);
        const mins = Math.floor((this.studyTime % 3600) / 60);
        document.getElementById('header-study-time').textContent = `${hours}h ${mins}m`;
        
        // 2. Goal completion ratios
        const totalTasks = this.planner.length;
        const completedTasks = this.planner.filter(t => t.completed).length;
        document.getElementById('header-tasks-done').textContent = `${completedTasks}/${totalTasks}`;
        
        // 3. Notes counter
        document.getElementById('dash-total-notes').textContent = this.notes.length;
        
        // 4. Flashcards counter
        document.getElementById('dash-total-cards').textContent = this.flashcards.length;
        
        // 5. Avg Quiz Score
        if (this.quizScores.length > 0) {
            const sumPercentage = this.quizScores.reduce((acc, curr) => acc + curr.percentage, 0);
            const avg = Math.round(sumPercentage / this.quizScores.length);
            document.getElementById('dash-avg-quiz').textContent = `${avg}%`;
            document.getElementById('dash-quiz-taken').textContent = `${this.quizScores.length} quiz${this.quizScores.length > 1 ? 'zes' : ''} taken`;
        } else {
            document.getElementById('dash-avg-quiz').textContent = 'N/A';
            document.getElementById('dash-quiz-taken').textContent = 'No quizzes taken';
        }
        
        // 6. Completion rate percentage
        if (totalTasks > 0) {
            const percentage = Math.round((completedTasks / totalTasks) * 100);
            document.getElementById('dash-completion-rate').textContent = `${percentage}%`;
            document.getElementById('dash-tasks-ratio').textContent = `${completedTasks} of ${totalTasks} completed`;
        } else {
            document.getElementById('dash-completion-rate').textContent = '0%';
            document.getElementById('dash-tasks-ratio').textContent = '0 of 0 completed';
        }
    }
};
// Application Router & UI Initializer
document.addEventListener('DOMContentLoaded', () => {
    // 1. Load data
    AppStore.load();
    
    // 2. Initialize Lucide Icons
    lucide.createIcons();
    
    // 3. Routing (Tab Switching Logic)
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.page-section');
    
    function switchTab(targetId) {
        // Toggle Active States in Nav
        menuItems.forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // Toggle Active Section
        sections.forEach(sec => {
            if (sec.id === targetId) {
                sec.classList.add('active');
            } else {
                sec.classList.remove('active');
            }
        });
        
        // Re-render views if they register tabs checks
        if (targetId === 'dashboard-section') {
            renderDashboard();
        }
    }
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');
            switchTab(targetId);
            window.location.hash = item.getAttribute('href');
        });
    });
    
    // Listen for hash changes
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash) {
            const matchedItem = Array.from(menuItems).find(item => item.getAttribute('href') === hash);
            if (matchedItem) {
                switchTab(matchedItem.getAttribute('data-target'));
            }
        }
    });
    
    // Load hash link if any on initial entry
    if (window.location.hash) {
        const matchedItem = Array.from(menuItems).find(item => item.getAttribute('href') === window.location.hash);
        if (matchedItem) switchTab(matchedItem.getAttribute('data-target'));
    }
    
    // Dashboard Button Routing overrides
    document.getElementById('dash-view-all-notes').addEventListener('click', () => switchTab('notes-section'));
    document.getElementById('dash-go-to-planner').addEventListener('click', () => switchTab('planner-section'));
    
    // Setup clock timer in header (Update live date)
    function updateHeaderDate() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', options);
    }
    updateHeaderDate();
    
    // Simulated Timer Increments (Increment 1 study second every second)
    setInterval(() => {
        AppStore.studyTime += 1;
        // Throttle saving: save every 30 seconds
        if (AppStore.studyTime % 30 === 0) {
            AppStore.save();
        }
        
        // Live update header study text
        const hours = Math.floor(AppStore.studyTime / 3600);
        const mins = Math.floor((AppStore.studyTime % 3600) / 60);
        document.getElementById('header-study-time').textContent = `${hours}h ${mins}m`;
    }, 1000);
    
    // 4. Initial Render of Dashboard stats
    AppStore.updateGlobalMetrics();
    renderDashboard();
    
    // Global Modal Close triggers
    document.querySelectorAll('.btn-close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        });
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
        bd.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        });
    });

    // Fallback/Direct Premium Modal trigger to ensure "Go Premium" button always opens it
    const fallbackUpgradeBtn = document.getElementById('btn-upgrade-premium');
    const fallbackPremiumModal = document.getElementById('premium-modal');
    if (fallbackUpgradeBtn && fallbackPremiumModal) {
        fallbackUpgradeBtn.addEventListener('click', (e) => {
            console.log('Premium Modal trigger via global listener');
            fallbackPremiumModal.classList.add('active');
        });
    }
});

// Render Dashboard (Subject List + Recent Notes + Focus items)
function renderDashboard() {
    // 1. Render Subject Progress list
    const currentUserEmail = localStorage.getItem('studyplan_current_user');
    let subjects = ['Discrete Mathematics', 'Applied Physics', 'Cell Biology', 'Technical Writing', 'Software Engineering'];
    if (currentUserEmail) {
        const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
        const user = users.find(u => u.email.toLowerCase() === currentUserEmail.toLowerCase());
        if (user && user.subjects) {
            subjects = user.subjects;
        }
    }
    
    const container = document.getElementById('subjects-list-container');
    container.innerHTML = '';
    
    subjects.forEach(sub => {
        // Calculate progress stats for this subject
        const notesCount = AppStore.notes.filter(n => n.subject === sub).length;
        const totalFlash = AppStore.flashcards.filter(f => f.subject === sub).length;
        const masteredFlash = AppStore.flashcards.filter(f => f.subject === sub && f.status === 'known').length;
        const totalTasks = AppStore.planner.filter(t => t.subject === sub).length;
        const completedTasks = AppStore.planner.filter(t => t.subject === sub && t.completed).length;
        
        let subProgress = 0;
        if (notesCount > 0) subProgress += Math.min(notesCount * 15, 30);
        if (totalFlash > 0) subProgress += Math.round((masteredFlash / totalFlash) * 35);
        if (totalTasks > 0) subProgress += Math.round((completedTasks / totalTasks) * 35);
        
        // clamp progress between 0 and 100
        subProgress = Math.max(0, Math.min(100, subProgress)) || 10; // default to 10% for visual flavor
        
        const meta = window.getSubjectMeta(sub);
        
        const itemHtml = `
            <div class="subject-item">
                <div class="subject-icon-box" style="background: ${meta.bg}; color: ${meta.color} !important;">
                    <i data-lucide="${meta.icon}" style="width: 18px; height: 18px"></i>
                </div>
                <div class="subject-info-box">
                    <div class="subject-meta">
                        <span class="subject-name">${sub}</span>
                        <span class="subject-val">${subProgress}%</span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${subProgress}%; background: ${meta.color}"></div>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', itemHtml);
    });
    
    // 2. Render Recent Notes List
    const recentNotesContainer = document.getElementById('recent-notes-container');
    recentNotesContainer.innerHTML = '';
    
    // Sort notes or take first 3
    const recentNotes = AppStore.notes.slice(0, 3);
    
    if (recentNotes.length === 0) {
        recentNotesContainer.innerHTML = `<p class="text-center text-muted text-sm py-4">No notes created yet. Go to Notes Manager tab to write one!</p>`;
    } else {
        recentNotes.forEach(note => {
            const meta = window.getSubjectMeta(note.subject);
            const styleString = `background: ${meta.bg}; color: ${meta.color}`;
            const card = document.createElement('div');
            card.className = 'recent-note-card';
            card.innerHTML = `
                <div class="recent-note-details">
                    <h4>${note.title}</h4>
                    <p>Modified: ${note.date}</p>
                </div>
                <span class="note-sub-badge" style="${styleString}">${note.subject}</span>
            `;
            
            // Expand modal on click
            card.addEventListener('click', () => {
                window.location.hash = '#notes';
                setTimeout(() => {
                    // Trigger note reading modal
                    if (window.NotesManager && typeof window.NotesManager.viewNote === 'function') {
                        window.NotesManager.viewNote(note.id);
                    }
                }, 50);
            });
            
            recentNotesContainer.appendChild(card);
        });
    }
    
    // 3. Render Today's Focus Planner Snapshot
    const plannerSnapshotContainer = document.getElementById('planner-snapshot-container');
    plannerSnapshotContainer.innerHTML = '';
    
    const outstandingTasks = AppStore.planner.filter(t => !t.completed).slice(0, 3);
    
    if (outstandingTasks.length === 0) {
        plannerSnapshotContainer.innerHTML = `<p class="text-center text-muted text-sm py-4">All study goals cleared! Nice job.</p>`;
    } else {
        outstandingTasks.forEach(task => {
            const dateStr = task.date ? new Date(task.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : 'No date';
            const item = document.createElement('div');
            item.className = 'snapshot-item';
            item.innerHTML = `
                <div class="snapshot-left">
                    <i data-lucide="circle" class="text-muted" style="width: 14px; height: 14px"></i>
                    <span class="snapshot-title">${task.title}</span>
                </div>
                <div class="snapshot-right">
                    <span class="prio-pill prio-${task.priority}">${task.priority}</span>
                    <span class="text-xs text-muted"><i data-lucide="calendar" style="width: 12px; height: 12px; display: inline-block; vertical-align: text-top; margin-right: 4px;"></i>${dateStr}</span>
                </div>
            `;
            plannerSnapshotContainer.appendChild(item);
        });
    }
    
    lucide.createIcons();
}
// Sync Callback registration
AppStore.registerCallback(renderDashboard);
window.renderDashboard = renderDashboard;

/* ==========================================================================
   Application Initialization & Interactive Elements
   ========================================================================== */

const AppInitializer = {
    init() {
        // Enforce a consistent mock user email to keep dynamic notes/quizzes selectors working flawlessly
        localStorage.setItem('studyplan_current_user', 'scholar@college.edu');
        
        this.bindPaymentFlow();
        this.loadAppData();
    },

    async loadAppData() {
        await window.AppStore.load();
        window.AppStore.updateGlobalMetrics();
        if (typeof renderDashboard === 'function') {
            renderDashboard();
        }
    },

    bindPaymentFlow() {
        const upgradeBtn = document.getElementById('btn-upgrade-premium');
        const confirmUpgradeBtn = document.getElementById('btn-confirm-upgrade');
        const premiumModal = document.getElementById('premium-modal');
        const cancelBtn = document.getElementById('btn-payment-cancel');
        const spinner = document.getElementById('payment-loading-spinner');
        
        // Payment Tabs
        const tabPaymentCard = document.getElementById('tab-payment-card');
        const tabPaymentUpi = document.getElementById('tab-payment-upi');
        const paymentCardForm = document.getElementById('payment-card-form');
        const paymentUpiForm = document.getElementById('payment-upi-form');
        let activePaymentTab = 'card'; // 'card' or 'upi'
        
        if (tabPaymentCard && tabPaymentUpi) {
            tabPaymentCard.addEventListener('click', () => {
                tabPaymentCard.classList.add('active');
                tabPaymentUpi.classList.remove('active');
                if (paymentCardForm) paymentCardForm.style.display = 'block';
                if (paymentUpiForm) paymentUpiForm.style.display = 'none';
                activePaymentTab = 'card';
                const errEl = document.getElementById('payment-error-msg');
                if (errEl) errEl.textContent = '';
            });
            
            tabPaymentUpi.addEventListener('click', () => {
                tabPaymentCard.classList.remove('active');
                tabPaymentUpi.classList.add('active');
                if (paymentCardForm) paymentCardForm.style.display = 'none';
                if (paymentUpiForm) paymentUpiForm.style.display = 'block';
                activePaymentTab = 'upi';
                const errEl = document.getElementById('payment-error-msg');
                if (errEl) errEl.textContent = '';
            });
        }
        
        // Input Masking
        const cardNumInput = document.getElementById('payment-card-number');
        const cardExpiryInput = document.getElementById('payment-card-expiry');
        const cardCvvInput = document.getElementById('payment-card-cvv');
        const upiIdInput = document.getElementById('payment-upi-id');
        
        if (cardNumInput) {
            cardNumInput.addEventListener('input', (e) => {
                let val = e.target.value.replace(/\D/g, '');
                let formatted = '';
                for (let i = 0; i < val.length; i++) {
                    if (i > 0 && i % 4 === 0) formatted += ' ';
                    formatted += val[i];
                }
                e.target.value = formatted;
            });
        }
        
        if (cardExpiryInput) {
            cardExpiryInput.addEventListener('input', (e) => {
                let val = e.target.value.replace(/\D/g, '');
                if (val.length >= 2) {
                    e.target.value = val.slice(0, 2) + '/' + val.slice(2, 4);
                } else {
                    e.target.value = val;
                }
            });
        }
        
        if (cardCvvInput) {
            cardCvvInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
            });
        }
        
        if (upgradeBtn) {
            upgradeBtn.addEventListener('click', () => {
                console.log('Premium Modal trigger via Upgrade Button');
                if (premiumModal) {
                    premiumModal.classList.add('active');
                    // Reset fields
                    if (document.getElementById('payment-card-name')) document.getElementById('payment-card-name').value = '';
                    if (cardNumInput) cardNumInput.value = '';
                    if (cardExpiryInput) cardExpiryInput.value = '';
                    if (cardCvvInput) cardCvvInput.value = '';
                    if (upiIdInput) upiIdInput.value = '';
                    if (document.getElementById('payment-error-msg')) document.getElementById('payment-error-msg').textContent = '';
                    if (spinner) spinner.style.display = 'none';
                    if (confirmUpgradeBtn) confirmUpgradeBtn.disabled = false;
                    if (cancelBtn) cancelBtn.disabled = false;
                    // Reset to card tab
                    if (tabPaymentCard) tabPaymentCard.click();
                }
            });
        }
        
        if (confirmUpgradeBtn) {
            confirmUpgradeBtn.addEventListener('click', () => {
                console.log('Confirm Premium Upgrade clicked');
                const errorBox = document.getElementById('payment-error-msg');
                
                if (errorBox) errorBox.textContent = '';
                
                // 1. Validation
                if (activePaymentTab === 'card') {
                    const cardNameEl = document.getElementById('payment-card-name');
                    const cardName = cardNameEl ? cardNameEl.value.trim() : '';
                    const cardNum = cardNumInput ? cardNumInput.value.replace(/\s/g, '') : '';
                    const cardExpiry = cardExpiryInput ? cardExpiryInput.value.trim() : '';
                    const cardCvv = cardCvvInput ? cardCvvInput.value.trim() : '';
                    
                    if (!cardName) {
                        if (errorBox) errorBox.textContent = 'Please enter Cardholder Name.';
                        return;
                    }
                    if (cardNum.length !== 16) {
                        if (errorBox) errorBox.textContent = 'Card Number must be exactly 16 digits.';
                        return;
                    }
                    if (!cardExpiry || !cardExpiry.includes('/')) {
                        if (errorBox) errorBox.textContent = 'Expiry Date must be in MM/YY format.';
                        return;
                    }
                    const parts = cardExpiry.split('/');
                    const month = parseInt(parts[0], 10);
                    const year = parseInt('20' + parts[1], 10);
                    if (month < 1 || month > 12) {
                        if (errorBox) errorBox.textContent = 'Expiry Month must be between 01 and 12.';
                        return;
                    }
                    const now = new Date();
                    const currentYear = now.getFullYear();
                    const currentMonth = now.getMonth() + 1;
                    if (year < currentYear || (year === currentYear && month < currentMonth)) {
                        if (errorBox) errorBox.textContent = 'Card has already expired.';
                        return;
                    }
                    if (cardCvv.length !== 3) {
                        if (errorBox) errorBox.textContent = 'CVV must be exactly 3 digits.';
                        return;
                    }
                } else {
                    const upiId = upiIdInput ? upiIdInput.value.trim() : '';
                    if (!upiId) {
                        if (errorBox) errorBox.textContent = 'Please enter UPI ID.';
                        return;
                    }
                    if (!/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(upiId)) {
                        if (errorBox) errorBox.textContent = 'Please enter a valid UPI ID (e.g. name@bank).';
                        return;
                    }
                }
                
                // Disable controls and show spinner
                confirmUpgradeBtn.disabled = true;
                if (cancelBtn) cancelBtn.disabled = true;
                if (spinner) spinner.style.display = 'flex';
                
                // Simulate processing delay
                setTimeout(() => {
                    window.AppStore.isPremium = true;
                    
                    // Update header role
                    const userRole = document.getElementById('header-user-role');
                    if (userRole) userRole.textContent = 'Premium Account';
                    if (upgradeBtn) upgradeBtn.style.display = 'none';
                    
                    // Close modal and restore buttons
                    if (premiumModal) premiumModal.classList.remove('active');
                    if (spinner) spinner.style.display = 'none';
                    confirmUpgradeBtn.disabled = false;
                    if (cancelBtn) cancelBtn.disabled = false;
                    
                    // Re-render UI views to reflect unlocked features
                    window.AppStore.notifyChange();
                    
                    // Trigger custom visual toast
                    this.showNotificationToast('Premium Activated!', 'Welcome to Premium Plan! Unlimited tracking features unlocked.');
                }, 1500);
            });
        }
    },

    showNotificationToast(title, body) {
        const container = document.getElementById('simulation-toast-container');
        if (!container) return;
        
        const toastId = 'toast-' + Date.now();
        const toastHtml = `
            <div class="simulated-toast" id="${toastId}" style="border-left-color: #f59e0b;">
                <button class="simulated-toast-close" onclick="document.getElementById('${toastId}').remove()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
                <div class="simulated-toast-icon" style="color: #f59e0b;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
                </div>
                <div class="simulated-toast-content">
                    <div class="simulated-toast-title" style="color: #d97706;">${title}</div>
                    <div class="simulated-toast-body">${body}</div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', toastHtml);
        setTimeout(() => {
            const el = document.getElementById(toastId);
            if (el) el.remove();
        }, 10000);
    }
};

// Start AppInitializer when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AppInitializer.init());
} else {
    AppInitializer.init();
}
