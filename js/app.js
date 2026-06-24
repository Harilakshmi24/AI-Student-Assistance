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
    const email = localStorage.getItem('studyplan_current_user');
    if (!email) return false;
    const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    return user ? !!user.isPremium : false;
};

// Global App State
window.AppStore = {
    notes: [],
    flashcards: [],
    planner: [],
    quizScores: [],
    studyTime: 7200, // Pre-load 2 hours of study time (in seconds)
    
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
    
    save() {
        const userSuffix = localStorage.getItem('studyplan_current_user') ? ('_' + localStorage.getItem('studyplan_current_user')) : '';
        localStorage.setItem('aurastudy_notes' + userSuffix, JSON.stringify(this.notes));
        localStorage.setItem('aurastudy_flashcards' + userSuffix, JSON.stringify(this.flashcards));
        localStorage.setItem('aurastudy_planner' + userSuffix, JSON.stringify(this.planner));
        localStorage.setItem('aurastudy_quiz_scores' + userSuffix, JSON.stringify(this.quizScores));
        localStorage.setItem('aurastudy_study_time' + userSuffix, JSON.stringify(this.studyTime));
    },
    
    load() {
        const currentUser = localStorage.getItem('studyplan_current_user');
        const userSuffix = currentUser ? ('_' + currentUser) : '';
        this.notes = JSON.parse(localStorage.getItem('aurastudy_notes' + userSuffix)) || [];
        this.flashcards = JSON.parse(localStorage.getItem('aurastudy_flashcards' + userSuffix)) || [];
        this.planner = JSON.parse(localStorage.getItem('aurastudy_planner' + userSuffix)) || [];
        this.quizScores = JSON.parse(localStorage.getItem('aurastudy_quiz_scores' + userSuffix)) || [];
        
        const savedStudyTime = localStorage.getItem('aurastudy_study_time' + userSuffix);
        this.studyTime = savedStudyTime !== null ? JSON.parse(savedStudyTime) : (currentUser ? 0 : 7200);
        
        // If first launch and no active user session, load initial sample data
        if (!currentUser && this.notes.length === 0 && this.flashcards.length === 0 && this.planner.length === 0) {
            this.loadSampleData();
        }
        
        // Dynamic subject select population
        if (currentUser) {
            const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
            const userObj = users.find(u => u.email.toLowerCase() === currentUser.toLowerCase());
            if (userObj && userObj.subjects) {
                window.populateSubjectDropdowns(userObj.subjects);
            }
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
        
        this.flashcards = [
            {
                id: 'fc1',
                question: "What is the average runtime complexity of searching a value in a Binary Search Tree (BST)?",
                answer: "O(log n) in balanced trees, where n is the number of nodes. In the worst-case (unbalanced/skewed tree), it degrades to O(n).",
                subject: 'Software Engineering',
                status: 'learning' // 'learning' or 'known'
            },
            {
                id: 'fc2',
                question: "Explain the difference between Speed and Velocity in Physics.",
                answer: "Speed is a scalar quantity representing only magnitude (e.g., 50 km/h). Velocity is a vector quantity representing both magnitude AND direction (e.g., 50 km/h North).",
                subject: 'Applied Physics',
                status: 'known'
            },
            {
                id: 'fc3',
                question: "Which blood vessels carry oxygenated blood away from the heart to the rest of the body?",
                answer: "Arteries (specifically the Aorta). The only exception is the pulmonary artery, which carries deoxygenated blood to the lungs.",
                subject: 'Cell Biology',
                status: 'learning'
            }
        ];
        
        this.planner = [
            {
                id: 'p1',
                title: "Complete JavaScript Quiz Generator test run",
                subject: 'Software Engineering',
                priority: 'high',
                date: new Date().toISOString().split('T')[0],
                completed: true
            },
            {
                id: 'p2',
                title: "Revise physics notes on projectile motion equations",
                subject: 'Applied Physics',
                priority: 'medium',
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
                completed: false
            },
            {
                id: 'p3',
                title: "Draw and label mitochondria cellular pathway structures",
                subject: 'Cell Biology',
                priority: 'low',
                date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days
                completed: false
            }
        ];
        
        this.quizScores = [
            {
                id: 'q1',
                title: 'JavaScript Basics',
                score: 4,
                total: 5,
                percentage: 80,
                date: new Date(Date.now() - 86400000).toLocaleDateString()
            }
        ];
        
        this.studyTime = 7800; // 2 hours 10 mins
        this.save();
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
            const userSuffix = localStorage.getItem('studyplan_current_user') ? ('_' + localStorage.getItem('studyplan_current_user')) : '';
            localStorage.setItem('aurastudy_study_time' + userSuffix, JSON.stringify(AppStore.studyTime));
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
   User Authentication & Session Management
   ========================================================================== */

const AuthManager = {
    tempSignupData: null,
    tempLoginEmail: null,
    tempOTP: null,
    otpSource: null, // 'signin' or 'signup'

    init() {
        this.cacheElements();
        this.bindEvents();
        this.checkSession();
    },

    cacheElements() {
        this.authContainer = document.getElementById('auth-container');
        this.appContainer = document.querySelector('.app-container');
        
        // Screens
        this.signinScreen = document.getElementById('signin-screen');
        this.signupScreen = document.getElementById('signup-screen');
        this.otpScreen = document.getElementById('otp-screen');
        this.onboardingScreen = document.getElementById('onboarding-screen');
        
        // Onboarding Steps
        this.onboardStep1 = document.getElementById('onboard-step-1');
        this.onboardStep2 = document.getElementById('onboard-step-2');
        this.onboardStep3 = document.getElementById('onboard-step-3');
        this.onboardLevelSchool = document.getElementById('onboard-level-school');
        this.onboardLevelCollege = document.getElementById('onboard-level-college');
        this.onboardStreamEngineering = document.getElementById('onboard-stream-engineering');
        this.onboardStreamMedical = document.getElementById('onboard-stream-medical');
        this.onboardStreamArts = document.getElementById('onboard-stream-arts');
        this.onboardStreamOther = document.getElementById('onboard-stream-other');
        this.onboardSubjectsContainer = document.getElementById('onboard-subjects-container');
        this.btnOnboardFinish = document.getElementById('btn-onboard-finish');
        this.btnOnboardBackTo1 = document.getElementById('btn-onboard-back-to-1');
        this.btnOnboardBackToPrev = document.getElementById('btn-onboard-back-to-prev');
        this.onboardError = document.getElementById('onboard-error');
        
        // Forms
        this.signinForm = document.getElementById('signin-form');
        this.signupForm = document.getElementById('signup-form');
        this.otpForm = document.getElementById('otp-form');
        
        // Tab buttons
        this.tabSigninBtn = document.getElementById('tab-signin-btn');
        this.tabSignupBtn = document.getElementById('tab-signup-btn');
        
        // Inputs
        this.signinEmail = document.getElementById('signin-email');
        this.signinPassword = document.getElementById('signin-password');
        this.signupEmail = document.getElementById('signup-email');
        this.signupPassword = document.getElementById('signup-password');
        this.signupConfirmPassword = document.getElementById('signup-confirm-password');
        this.otpCode = document.getElementById('otp-code');
        
        // Errors
        this.signinError = document.getElementById('signin-error');
        this.signupError = document.getElementById('signup-error');
        this.otpError = document.getElementById('otp-error');
        
        // Submit buttons
        this.signupSubmitBtn = document.getElementById('btn-signup-submit');
        this.logoutBtn = document.getElementById('btn-logout');
        
        // OTP Back button
        this.otpBackBtn = document.getElementById('btn-otp-back');
    },

    bindEvents() {
        // Tab Switching
        this.tabSigninBtn.addEventListener('click', () => this.switchTab('signin'));
        this.tabSignupBtn.addEventListener('click', () => this.switchTab('signup'));
        
        // Live Password constraint checking
        this.signupPassword.addEventListener('input', () => this.validatePasswordConstraints());
        this.signupConfirmPassword.addEventListener('input', () => this.validatePasswordConstraints());
        this.signupEmail.addEventListener('input', () => this.validatePasswordConstraints());
        
        // Form Submissions
        this.signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignIn();
        });
        
        this.signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignUp();
        });
        
        this.otpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleVerifyOTP();
        });
        
        // OTP Back Button
        this.otpBackBtn.addEventListener('click', () => {
            if (this.otpSource === 'signin') {
                this.switchScreen('signin');
            } else {
                this.switchScreen('signup');
            }
        });
        
        // Onboarding Level selection
        this.onboardLevelSchool.addEventListener('click', () => this.handleSelectLevel('school'));
        this.onboardLevelCollege.addEventListener('click', () => this.handleSelectLevel('college'));
        
        // Onboarding College Stream selection
        this.onboardStreamEngineering.addEventListener('click', () => this.handleSelectStream('engineering'));
        this.onboardStreamMedical.addEventListener('click', () => this.handleSelectStream('medical'));
        this.onboardStreamArts.addEventListener('click', () => this.handleSelectStream('arts'));
        this.onboardStreamOther.addEventListener('click', () => this.handleSelectStream('other'));
        
        // Onboarding Navigation
        this.btnOnboardBackTo1.addEventListener('click', () => this.showOnboardingStep(1));
        this.btnOnboardBackToPrev.addEventListener('click', () => {
            if (this.onboardLevel === 'school') {
                this.showOnboardingStep(1);
            } else {
                this.showOnboardingStep(2);
            }
        });
        
        // Onboarding Finish
        this.btnOnboardFinish.addEventListener('click', () => this.handleFinishOnboarding());
        
        // Logout Button
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Premium Upgrade triggers & Payment flow
        const upgradeBtn = document.getElementById('btn-upgrade-premium');
        const confirmUpgradeBtn = document.getElementById('btn-confirm-upgrade');
        const premiumModal = document.getElementById('premium-modal');
        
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
                console.log('Premium Modal trigger via AuthManager listener');
                if (premiumModal) {
                    premiumModal.classList.add('active');
                    // Reset fields
                    if (document.getElementById('payment-card-name')) document.getElementById('payment-card-name').value = '';
                    if (cardNumInput) cardNumInput.value = '';
                    if (cardExpiryInput) cardExpiryInput.value = '';
                    if (cardCvvInput) cardCvvInput.value = '';
                    if (upiIdInput) upiIdInput.value = '';
                    if (document.getElementById('payment-error-msg')) document.getElementById('payment-error-msg').textContent = '';
                    if (document.getElementById('payment-loading-spinner')) document.getElementById('payment-loading-spinner').style.display = 'none';
                    if (confirmUpgradeBtn) confirmUpgradeBtn.disabled = false;
                    if (document.getElementById('btn-payment-cancel')) document.getElementById('btn-payment-cancel').disabled = false;
                    // Reset to card tab
                    if (tabPaymentCard) tabPaymentCard.click();
                }
            });
        }
        
        if (confirmUpgradeBtn) {
            confirmUpgradeBtn.addEventListener('click', () => {
                console.log('Confirm Premium Upgrade clicked');
                const errorBox = document.getElementById('payment-error-msg');
                const spinner = document.getElementById('payment-loading-spinner');
                const cancelBtn = document.getElementById('btn-payment-cancel');
                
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
                    if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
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
                    const email = localStorage.getItem('studyplan_current_user');
                    if (email) {
                        const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
                        const userIdx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
                        if (userIdx !== -1) {
                            users[userIdx].isPremium = true;
                            localStorage.setItem('studyplan_users', JSON.stringify(users));
                        }
                        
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
                        AppStore.notifyChange();
                        
                        // Trigger custom visual toast
                        this.showNotificationToast('Premium Activated!', 'Welcome to Premium Plan! Unlimited tracking features unlocked.');
                    }
                }, 1500);
            });
        }

        // Password Visibility Toggle
        document.querySelectorAll('.btn-toggle-password').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-target');
                const input = document.getElementById(targetId);
                if (input) {
                    if (input.type === 'password') {
                        input.type = 'text';
                        btn.innerHTML = '<i data-lucide="eye-off"></i>';
                    } else {
                        input.type = 'password';
                        btn.innerHTML = '<i data-lucide="eye"></i>';
                    }
                    lucide.createIcons();
                }
            });
        });
    },

    checkSession() {
        const currentUser = localStorage.getItem('studyplan_current_user');
        if (currentUser) {
            this.loginUserSession(currentUser);
        } else {
            this.showAuthScreen();
        }
    },

    switchTab(tab) {
        this.signinError.textContent = '';
        this.signupError.textContent = '';
        if (tab === 'signin') {
            this.tabSigninBtn.classList.add('active');
            this.tabSignupBtn.classList.remove('active');
            this.signinScreen.classList.add('active');
            this.signupScreen.classList.remove('active');
            this.otpScreen.classList.remove('active');
            this.onboardingScreen.classList.remove('active');
        } else {
            this.tabSigninBtn.classList.remove('active');
            this.tabSignupBtn.classList.add('active');
            this.signinScreen.classList.remove('active');
            this.signupScreen.classList.add('active');
            this.otpScreen.classList.remove('active');
            this.onboardingScreen.classList.remove('active');
        }
    },

    switchScreen(screen) {
        this.otpError.textContent = '';
        this.signupError.textContent = '';
        this.signinError.textContent = '';
        
        this.signinScreen.classList.remove('active');
        this.signupScreen.classList.remove('active');
        this.otpScreen.classList.remove('active');
        this.onboardingScreen.classList.remove('active');
        
        if (screen === 'signin') {
            this.signinScreen.classList.add('active');
        } else if (screen === 'signup') {
            this.signupScreen.classList.add('active');
        } else if (screen === 'otp') {
            this.otpScreen.classList.add('active');
            
            // Adjust Back button text based on OTP verification source
            if (this.otpSource === 'signin') {
                this.otpBackBtn.textContent = 'Back to Sign In';
            } else {
                this.otpBackBtn.textContent = 'Back to Sign Up';
            }
        } else if (screen === 'onboarding') {
            this.onboardingScreen.classList.add('active');
        }
    },

    validatePasswordConstraints() {
        const password = this.signupPassword.value;
        const confirmPassword = this.signupConfirmPassword.value;
        const email = this.signupEmail.value;
        
        const hasLength = password.length >= 8;
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>@$!%*?&_\-+=~`[\]\\/]/.test(password);
        
        this.updateConstraintUI('req-length', hasLength);
        this.updateConstraintUI('req-upper', hasUpper);
        this.updateConstraintUI('req-lower', hasLower);
        this.updateConstraintUI('req-number', hasNumber);
        this.updateConstraintUI('req-special', hasSpecial);
        
        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const passwordsMatch = password === confirmPassword && password.length > 0;
        const allMet = hasLength && hasUpper && hasLower && hasNumber && hasSpecial;
        
        if (allMet && passwordsMatch && isEmailValid) {
            this.signupSubmitBtn.removeAttribute('disabled');
            this.signupError.textContent = '';
        } else {
            this.signupSubmitBtn.setAttribute('disabled', 'true');
            if (password.length > 0 && confirmPassword.length > 0 && !passwordsMatch) {
                this.signupError.textContent = 'Passwords do not match.';
            } else if (email.length > 0 && !isEmailValid) {
                this.signupError.textContent = 'Please enter a valid email address.';
            } else {
                this.signupError.textContent = '';
            }
        }
    },

    updateConstraintUI(elementId, isMet) {
        const el = document.getElementById(elementId);
        if (!el) return;
        const iconWrapper = el.querySelector('i, svg');
        if (isMet) {
            el.classList.add('met');
            if (iconWrapper) {
                iconWrapper.outerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
            }
        } else {
            el.classList.remove('met');
            if (iconWrapper) {
                iconWrapper.outerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle"><circle cx="12" cy="12" r="10"/></svg>`;
            }
        }
    },

    handleSignIn() {
        const email = this.signinEmail.value.trim().toLowerCase();
        const password = this.signinPassword.value;
        
        const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
        const user = users.find(u => u.email.toLowerCase() === email && u.password === password);
        
        if (user) {
            this.otpSource = 'signin';
            this.tempLoginEmail = user.email;
            
            // Generate OTP
            const otp = Math.floor(1000 + Math.random() * 9000).toString();
            this.tempOTP = otp;
            
            // Trigger simulated verification OTP email
            this.showSimulatedEmail(user.email, otp);
            
            // Switch screen to OTP
            this.switchScreen('otp');
            this.otpCode.value = '';
            this.otpCode.focus();
        } else {
            this.signinError.textContent = 'Invalid email or password.';
        }
    },

    handleSignUp() {
        const email = this.signupEmail.value.trim();
        const password = this.signupPassword.value;
        
        const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
        const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (emailExists) {
            this.signupError.textContent = 'This email is already registered.';
            return;
        }
        
        // Store temp signup info
        this.otpSource = 'signup';
        this.tempSignupData = { email, password };
        
        // Generate random 4-digit OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        this.tempOTP = otp;
        
        // Trigger verification email simulation
        this.showSimulatedEmail(email, otp);
        
        // Switch screen to OTP
        this.switchScreen('otp');
        this.otpCode.value = '';
        this.otpCode.focus();
    },

    handleVerifyOTP() {
        const enteredOTP = this.otpCode.value.trim();
        
        if (enteredOTP === this.tempOTP) {
            if (this.otpSource === 'signup') {
                // Route to Onboarding before saving registration details
                this.switchScreen('onboarding');
                this.initOnboarding();
            } else if (this.otpSource === 'signin') {
                // Set current session
                localStorage.setItem('studyplan_current_user', this.tempLoginEmail);
                this.loginUserSession(this.tempLoginEmail);
                
                // Clear temp variables
                this.tempLoginEmail = null;
                this.tempOTP = null;
                this.otpSource = null;
            }
        } else {
            this.otpError.textContent = 'Incorrect verification code. Please try again.';
        }
    },

    initOnboarding() {
        this.onboardLevel = null;
        this.onboardStream = null;
        this.onboardSelectedSubjects = [];
        this.onboardError.textContent = '';
        
        // Reset selected classes on card buttons
        this.onboardLevelSchool.classList.remove('selected');
        this.onboardLevelCollege.classList.remove('selected');
        this.onboardStreamEngineering.classList.remove('selected');
        this.onboardStreamMedical.classList.remove('selected');
        this.onboardStreamArts.classList.remove('selected');
        this.onboardStreamOther.classList.remove('selected');
        
        this.showOnboardingStep(1);
    },

    showOnboardingStep(step) {
        this.onboardStep1.style.display = step === 1 ? 'block' : 'none';
        this.onboardStep2.style.display = step === 2 ? 'block' : 'none';
        this.onboardStep3.style.display = step === 3 ? 'block' : 'none';
    },

    handleSelectLevel(level) {
        this.onboardLevel = level;
        this.onboardLevelSchool.classList.toggle('selected', level === 'school');
        this.onboardLevelCollege.classList.toggle('selected', level === 'college');
        
        if (level === 'school') {
            this.onboardStream = null;
            this.populateOnboardingSubjects('school');
            this.showOnboardingStep(3);
        } else {
            this.showOnboardingStep(2);
        }
    },

    handleSelectStream(stream) {
        this.onboardStream = stream;
        this.onboardStreamEngineering.classList.toggle('selected', stream === 'engineering');
        this.onboardStreamMedical.classList.toggle('selected', stream === 'medical');
        this.onboardStreamArts.classList.toggle('selected', stream === 'arts');
        this.onboardStreamOther.classList.toggle('selected', stream === 'other');
        
        const trackKey = 'college_' + stream;
        this.populateOnboardingSubjects(trackKey);
        this.showOnboardingStep(3);
    },

    populateOnboardingSubjects(trackKey) {
        const subjects = window.AcademicTracks[trackKey] || [];
        this.onboardSelectedSubjects = [...subjects]; // select all by default
        this.btnOnboardFinish.removeAttribute('disabled');
        
        this.onboardSubjectsContainer.innerHTML = '';
        
        subjects.forEach(sub => {
            const label = document.createElement('label');
            label.className = 'onboard-subject-checkbox checked';
            label.innerHTML = `
                <input type="checkbox" checked value="${sub}">
                <div class="checkbox-visual-onboard">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <span class="checkbox-label">${sub}</span>
            `;
            
            const checkbox = label.querySelector('input');
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    if (!this.onboardSelectedSubjects.includes(sub)) {
                        this.onboardSelectedSubjects.push(sub);
                    }
                    label.classList.add('checked');
                } else {
                    this.onboardSelectedSubjects = this.onboardSelectedSubjects.filter(item => item !== sub);
                    label.classList.remove('checked');
                }
                
                // Validate at least 1 subject is selected
                if (this.onboardSelectedSubjects.length > 0) {
                    this.btnOnboardFinish.removeAttribute('disabled');
                    this.onboardError.textContent = '';
                } else {
                    this.btnOnboardFinish.setAttribute('disabled', 'true');
                    this.onboardError.textContent = 'Please select at least one subject to track.';
                }
            });
            
            this.onboardSubjectsContainer.appendChild(label);
        });
        
        lucide.createIcons();
    },

    handleFinishOnboarding() {
        if (this.onboardSelectedSubjects.length === 0) {
            this.onboardError.textContent = 'Please select at least one subject to track.';
            return;
        }
        
        if (this.otpSource === 'signup' && this.tempSignupData) {
            // Enrich user signup profile
            const fullUserData = {
                ...this.tempSignupData,
                education: this.onboardLevel,
                stream: this.onboardStream,
                subjects: this.onboardSelectedSubjects
            };
            
            const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
            users.push(fullUserData);
            localStorage.setItem('studyplan_users', JSON.stringify(users));
            
            // Set current session
            localStorage.setItem('studyplan_current_user', fullUserData.email);
            
            // Log in session
            this.loginUserSession(fullUserData.email);
            
            // Clear temp variables
            this.tempSignupData = null;
            this.tempOTP = null;
            this.otpSource = null;
        }
    },

    loginUserSession(email) {
        // Hide auth screen, show app
        this.authContainer.classList.remove('active');
        this.appContainer.style.display = 'flex';
        
        // Update user elements
        const username = email.split('@')[0];
        const capitalized = username.charAt(0).toUpperCase() + username.slice(1);
        
        const headerUsername = document.getElementById('header-username');
        const headerAvatar = document.getElementById('header-avatar');
        const greeting = document.getElementById('greeting');
        
        if (headerUsername) headerUsername.textContent = capitalized;
        if (headerAvatar) headerAvatar.textContent = capitalized.charAt(0).toUpperCase();
        if (greeting) greeting.textContent = `Welcome back, ${capitalized}!`;
        
        // Update role and upgrade button visibility based on premium flag
        const headerUserRole = document.getElementById('header-user-role');
        const upgradeBtn = document.getElementById('btn-upgrade-premium');
        
        const users = JSON.parse(localStorage.getItem('studyplan_users')) || [];
        const userObj = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        const isPremium = userObj ? !!userObj.isPremium : false;
        
        if (headerUserRole) {
            headerUserRole.textContent = isPremium ? 'Premium Account' : 'Free Account';
        }
        if (upgradeBtn) {
            upgradeBtn.style.display = isPremium ? 'none' : 'inline-flex';
        }
        
        // Re-load AppStore data user-specific
        AppStore.load();
        AppStore.updateGlobalMetrics();
        
        // Re-render dashboard
        if (typeof renderDashboard === 'function') {
            renderDashboard();
        }
        
        // Re-render other components if needed
        // Reinitialize Lucide Icons for dynamic headers
        lucide.createIcons();
    },

    showAuthScreen() {
        this.authContainer.classList.add('active');
        this.appContainer.style.display = 'none';
        this.switchTab('signin');
        this.signinForm.reset();
        this.signupForm.reset();
        this.otpForm.reset();
        
        const upgradeBtn = document.getElementById('btn-upgrade-premium');
        if (upgradeBtn) upgradeBtn.style.display = 'none';
    },

    handleLogout() {
        localStorage.removeItem('studyplan_current_user');
        this.showAuthScreen();
        // Reset AppStore loaded values to default or empty
        AppStore.load();
        // Clear simulated toasts
        document.getElementById('simulation-toast-container').innerHTML = '';
    },

    showSimulatedEmail(email, otp) {
        const container = document.getElementById('simulation-toast-container');
        if (!container) return;
        
        const toastId = 'toast-' + Date.now();
        const toastHtml = `
            <div class="simulated-toast" id="${toastId}">
                <button class="simulated-toast-close" onclick="document.getElementById('${toastId}').remove()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
                <div class="simulated-toast-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div class="simulated-toast-content">
                    <div class="simulated-toast-title">Simulated Incoming Email</div>
                    <div class="simulated-toast-body">
                        <strong>To:</strong> ${email}<br>
                        <strong>Subject:</strong> Your Verification Code<br>
                        Please use the following 4-digit OTP to complete your registration:
                        <div class="simulated-toast-otp">${otp}</div>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', toastHtml);
        
        // Auto remove after 20 seconds
        setTimeout(() => {
            const el = document.getElementById(toastId);
            if (el) el.remove();
        }, 20000);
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

// Start AuthManager when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AuthManager.init());
} else {
    AuthManager.init();
}
