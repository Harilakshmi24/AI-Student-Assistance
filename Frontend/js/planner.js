/* ==========================================================================
   AuraStudy Study Planner Component
   ========================================================================== */

window.PlannerManager = {
    async init() {
    this.cacheElements();
    this.bindEvents();
    this.activeFilter = 'all';

    this.setDefaultDate();
    await this.loadFromBackend();
},

async loadFromBackend() {
    try {
        const response = await fetch('http://localhost:8080/api/planner');

        if (!response.ok) {
            throw new Error('Failed to load planner tasks');
        }

        const tasks = await response.json();

        AppStore.planner = tasks.map(task => ({
            id: Number(task.id),
            title: task.title,
            subject: task.subject,
            priority: task.priority,
            date: task.date,
            completed: Boolean(task.completed)
        }));

        this.render();

        AppStore.updateGlobalMetrics();


    } catch (error) {
        console.error('Error loading planner tasks:', error);
        alert('Could not connect to Java backend. Please make sure Spring Boot is running on port 8080.');
    }
},
    
    cacheElements() {
        // Form Elements
        this.form = document.getElementById('planner-add-form');
        this.inputTitle = document.getElementById('planner-task-title');
        this.selectSubject = document.getElementById('planner-task-subject');
        this.selectPriority = document.getElementById('planner-task-priority');
        this.inputDate = document.getElementById('planner-task-date');
        
        // Progress HUD
        this.progressRing = document.getElementById('planner-progress-ring');
        this.lblPercent = document.getElementById('planner-progress-percent');
        this.lblRatio = document.getElementById('planner-tasks-ratio-label');
        
        // List Elements
        this.itemsContainer = document.getElementById('planner-items-container');
        this.filterButtons = document.querySelectorAll('.btn-filter');
    },
    
    bindEvents() {
        // Form submit
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });
        
        // Filters toggle
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                this.activeFilter = btn.getAttribute('data-filter');
                this.render();
            });
        });
        
        // Register re-render callback on state change
        AppStore.registerCallback(() => this.render());
    },
    
    setDefaultDate() {
        // Pre-fill target date input with today's date
        const today = new Date().toISOString().split('T')[0];
        this.inputDate.value = today;
    },
    
    render() {
        this.renderProgressHUD();
        this.renderTasksList();
    },
    
    renderProgressHUD() {
        const total = AppStore.planner.length;
        const completed = AppStore.planner.filter(t => t.completed).length;
        
        let pct = 0;
        if (total > 0) {
            pct = Math.round((completed / total) * 100);
        }
        
        // SVG Ring Calculation
        // Circumference: 2 * PI * r = 2 * 3.14159 * 50 = 314.159
        const circumference = 314.159;
        const offset = circumference - (pct / 100) * circumference;
        
        this.progressRing.style.strokeDashoffset = offset;
        this.lblPercent.textContent = `${pct}%`;
        this.lblRatio.textContent = `${completed} of ${total} goals completed`;
    },
    
    renderTasksList() {
        this.itemsContainer.innerHTML = '';
        
        // Filter items
        const filtered = AppStore.planner.filter(task => {
            if (this.activeFilter === 'pending') return !task.completed;
            if (this.activeFilter === 'completed') return task.completed;
            return true;
        });
        
        if (filtered.length === 0) {
            this.itemsContainer.innerHTML = `
                <div class="glass-card" style="padding: 30px; text-align: center; color: var(--text-muted);">
                    <i data-lucide="check-circle-2" style="width: 38px; height: 38px; margin: 0 auto 10px; opacity: 0.5;"></i>
                    <p style="font-size: 13px; font-weight: 500;">No goals found here.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        // Render checklist items
        filtered.forEach(task => {
            const dateStr = task.date ? new Date(task.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'No date';
            const item = document.createElement('div');
            item.className = `planner-item ${task.completed ? 'completed' : ''}`;
            
            item.innerHTML = `
                <div class="planner-item-left">
                    <label class="custom-checkbox-wrapper">
                        <input type="checkbox" class="custom-checkbox-input" ${task.completed ? 'checked' : ''}>
                        <div class="checkbox-visual">
                            <i data-lucide="check"></i>
                        </div>
                    </label>
                    <div class="planner-item-text">
                        <span class="planner-item-title">${task.title}</span>
                        <div class="planner-item-details">
                            <span class="note-sub-badge" style="font-size: 8px; padding: 2px 6px; background: rgba(255,255,255,0.05);">${task.subject}</span>
                            <span><i data-lucide="calendar"></i> ${dateStr}</span>
                            <span class="prio-pill prio-${task.priority}" style="font-size: 8px; padding: 1px 6px;">${task.priority}</span>
                        </div>
                    </div>
                </div>
                <div class="planner-item-right">
                    <button class="btn-delete-task" title="Delete Goal">
                        <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                    </button>
                </div>
            `;
            
            // Toggle complete listener
            item.querySelector('.custom-checkbox-input').addEventListener('change', (e) => {
                this.toggleTaskCompletion(task.id, e.target.checked);
            });
            
            // Delete listener
            item.querySelector('.btn-delete-task').addEventListener('click', () => {
                this.deleteTask(task.id);
            });
            
            this.itemsContainer.appendChild(item);
        });
        
        lucide.createIcons();
    },
    
   async toggleTaskCompletion(id, isCompleted) {
    const task = AppStore.planner.find(t => Number(t.id) === Number(id));

    if (!task) {
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/planner/${task.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: task.title,
                subject: task.subject,
                priority: task.priority,
                date: task.date,
                completed: isCompleted
            })
        });

        if (!response.ok) {
            throw new Error('Failed to update planner task');
        }

        const updatedTask = await response.json();

        const index = AppStore.planner.findIndex(
            t => Number(t.id) === Number(id)
        );

        if (index !== -1) {
            AppStore.planner[index] = {
                id: Number(updatedTask.id),
                title: updatedTask.title,
                subject: updatedTask.subject,
                priority: updatedTask.priority,
                date: updatedTask.date,
                completed: Boolean(updatedTask.completed)
            };
        }

        this.render();

    } catch (error) {
        console.error('Error updating planner task:', error);
        alert('Failed to update study goal. Please make sure the Java backend is running.');
    }
},
    
    async deleteTask(id) {
    try {
        const response = await fetch(`http://localhost:8080/api/planner/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete planner task');
        }

        AppStore.planner = AppStore.planner.filter(
            task => Number(task.id) !== Number(id)
        );

        this.render();

    } catch (error) {
        console.error('Error deleting planner task:', error);
        alert('Failed to delete study goal. Please make sure the Java backend is running.');
    }
},
    
    async addTask() {
    if (!window.isUserPremium()) {
        const activeTasksCount = AppStore.planner.filter(t => !t.completed).length;

        if (activeTasksCount >= 5) {
            alert("Study Goal Limit Reached: Free accounts are limited to 5 active study goals. Please upgrade to Premium for unlimited goals!");
            document.getElementById('premium-modal').classList.add('active');
            return;
        }
    }

    const title = this.inputTitle.value.trim();
    const subject = this.selectSubject.value;
    const priority = this.selectPriority.value;
    const date = this.inputDate.value;

    if (!title) {
        alert("Please enter a study goal.");
        return;
    }

    const taskData = {
        title: title,
        subject: subject,
        priority: priority,
        date: date,
        completed: false
    };

    try {
        const response = await fetch('http://localhost:8080/api/planner', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error('Failed to create planner task');
        }

        const savedTask = await response.json();

        AppStore.planner.push({
            id: Number(savedTask.id),
            title: savedTask.title,
            subject: savedTask.subject,
            priority: savedTask.priority,
            date: savedTask.date,
            completed: Boolean(savedTask.completed)
        });

        this.render();

        // Reset form
        this.inputTitle.value = "";

        if (this.selectSubject.options.length > 0) {
            this.selectSubject.selectedIndex = 0;
        } else {
            this.selectSubject.value = "Other";
        }

        this.selectPriority.value = "medium";
        this.setDefaultDate();

    } catch (error) {
        console.error('Error creating planner task:', error);
        alert('Failed to save study goal. Please make sure the Java backend is running on port 8080.');
    }
},
};

// Initialize component on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    window.PlannerManager.init();
});
