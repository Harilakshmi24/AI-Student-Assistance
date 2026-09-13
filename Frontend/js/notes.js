/* ==========================================================================
   AuraStudy Notes Manager Component
   ========================================================================= */

window.NotesManager = {
   async init() {
    this.cacheElements();
    this.bindEvents();
    this.render();
    await this.loadFromBackend();
},
    
    cacheElements() {
        this.notesGrid = document.getElementById('notes-grid-container');
        this.searchInput = document.getElementById('notes-search-input');
        
        // Modal & Form Elements (Write Mode)
        this.noteModal = document.getElementById('note-modal');
        this.noteForm = document.getElementById('note-modal-form');
        this.btnCreateTrigger = document.getElementById('btn-create-note-modal');
        this.modalTitle = document.getElementById('note-modal-title');
        this.inputEditId = document.getElementById('note-edit-id');
        this.inputTitle = document.getElementById('note-title');
        this.selectSubject = document.getElementById('note-subject');
        this.inputTags = document.getElementById('note-tags');
        this.textContent = document.getElementById('note-content');
        
        // Modal Elements (Read Mode)
        this.viewModal = document.getElementById('view-note-modal');
        this.viewTitle = document.getElementById('view-note-title');
        this.viewSubject = document.getElementById('view-note-subject');
        this.viewTags = document.getElementById('view-note-tags-container');
        this.viewBody = document.getElementById('view-note-body');
        this.viewDate = document.getElementById('view-note-date');
        this.btnEditFromView = document.getElementById('btn-edit-viewed-note');
        this.btnCopy = document.getElementById('btn-copy-note');
        this.btnExport = document.getElementById('btn-export-note');
        
        // Current note ID being viewed in details modal
        this.activeViewedNoteId = null;
    },
    
    bindEvents() {
        // Search trigger
        this.searchInput.addEventListener('input', () => this.render());
        
        // Open Create modal
        this.btnCreateTrigger.addEventListener('click', () => this.openCreateModal());
        
        // Save form submission
        this.noteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveNote();
        });
        
        // Edit from View Modal
        this.btnEditFromView.addEventListener('click', () => {
            if (this.activeViewedNoteId) {
                const noteId = this.activeViewedNoteId;
                this.viewModal.classList.remove('active');
                setTimeout(() => {
                    this.openEditModal(noteId);
                }, 150);
            }
        });

        // Copy Note Content
        if (this.btnCopy) {
            this.btnCopy.addEventListener('click', () => this.copyNote());
        }

        // Export Note Content
        if (this.btnExport) {
            this.btnExport.addEventListener('click', () => this.exportNote());
        }
        
        // Register re-render callback on state change
        AppStore.registerCallback(() => this.render());
    },

    async loadFromBackend() {
    try {
        const response = await fetch('http://localhost:8080/api/notes');

        if (!response.ok) {
            throw new Error('Failed to load notes');
        }

        const notes = await response.json();

        AppStore.notes = notes.map(note => ({
            ...note,
            tags: note.tags
                ? note.tags
                    .split(',')
                    .map(tag => tag.trim())
                    .filter(tag => tag.length > 0)
                : []
        }));

        AppStore.updateGlobalMetrics();
        this.render();

    } catch (error) {
        console.error('Error loading notes from backend:', error);
        alert('Could not connect to Java backend. Please make sure Spring Boot is running on port 8080.');
    }
},
    
    render() {
        this.notesGrid.innerHTML = '';
        const query = this.searchInput.value.trim().toLowerCase();
        
        // Filter Notes
        const filteredNotes = AppStore.notes.filter(note => {
            if (!query) return true;
            
            const titleMatch = note.title.toLowerCase().includes(query);
            const contentMatch = note.content.toLowerCase().includes(query);
            const subjectMatch = note.subject.toLowerCase().includes(query);
            const tagMatch = note.tags.some(tag => tag.toLowerCase().includes(query));
            
            return titleMatch || contentMatch || subjectMatch || tagMatch;
        });
        
        // Render Empty Slate
        if (filteredNotes.length === 0) {
            this.notesGrid.innerHTML = `
                <div class="glass-card" style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-muted);">
                    <i data-lucide="file-warning" style="width: 48px; height: 48px; margin: 0 auto 12px; opacity: 0.5;"></i>
                    <p style="font-size: 15px; font-weight: 500;">No notes match your search.</p>
                    <p style="font-size: 12px; margin-top: 4px;">Try searching for different keywords or create a new note!</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }
        
        // Render Cards
        filteredNotes.forEach(note => {
            const card = document.createElement('div');
            card.className = 'glass-card note-card';
            
            const meta = window.getSubjectMeta(note.subject);
            const colStyle = `background: ${meta.bg}; color: ${meta.color}`;
            const tagsHtml = note.tags.map(tag => `<span class="tag-badge">#${tag}</span>`).join('');
            
            card.innerHTML = `
                <div class="note-card-header">
                    <span class="note-sub-badge" style="${colStyle}">${note.subject}</span>
                    <div class="note-actions">
                        <button class="btn-edit-note" title="Edit Note"><i data-lucide="edit-3" style="width: 14px; height: 14px;"></i></button>
                        <button class="btn-delete-note" title="Delete Note"><i data-lucide="trash-2" style="width: 14px; height: 14px;"></i></button>
                    </div>
                </div>
                <h3 class="note-title-text">${note.title}</h3>
                <p class="note-card-body">${note.content}</p>
                <div class="note-card-footer">
                    <span class="note-date-text">${note.date}</span>
                    <div class="tags-row">${tagsHtml}</div>
                </div>
            `;
            
            // Card triggers:
            // Edit trigger
            card.querySelector('.btn-edit-note').addEventListener('click', (e) => {
                e.stopPropagation();
                this.openEditModal(note.id);
            });
            // Delete trigger
            card.querySelector('.btn-delete-note').addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteNote(note.id);
            });
            // View trigger
            card.addEventListener('click', () => {
                this.viewNote(note.id);
            });
            
            this.notesGrid.appendChild(card);
        });
        
        lucide.createIcons();
    },
    
    openCreateModal() {
        this.modalTitle.textContent = "Create New Note";
        this.inputEditId.value = "";
        this.inputTitle.value = "";
        if (this.selectSubject.options.length > 0) {
            this.selectSubject.selectedIndex = 0;
        } else {
            this.selectSubject.value = "Other";
        }
        this.inputTags.value = "";
        this.textContent.value = "";
        this.noteModal.classList.add('active');
        this.inputTitle.focus();
    },
    
    openEditModal(id) {
        const note = AppStore.notes.find(n => n.id === id);
        if (!note) return;
        
        this.modalTitle.textContent = "Edit Note";
        this.inputEditId.value = note.id;
        this.inputTitle.value = note.title;
        this.selectSubject.value = note.subject;
        this.inputTags.value = note.tags.join(', ');
        this.textContent.value = note.content;
        this.noteModal.classList.add('active');
        this.inputTitle.focus();
    },
    
    viewNote(id) {
        const note = AppStore.notes.find(n => n.id === id);
        if (!note) return;
        
        this.activeViewedNoteId = note.id;
        this.viewTitle.textContent = note.title;
        this.viewSubject.textContent = note.subject;
        
        const meta = window.getSubjectMeta(note.subject);
        this.viewSubject.style.backgroundColor = meta.color;
        
        // Tags rendering
        this.viewTags.innerHTML = note.tags.map(tag => `<span class="tag-badge">#${tag}</span>`).join('');
        this.viewBody.textContent = note.content;
        this.viewDate.textContent = `Last modified: ${note.date}`;
        
        this.viewModal.classList.add('active');
        lucide.createIcons();
    },
    
    async deleteNote(id) {
    if (!confirm("Are you sure you want to delete this note? This action cannot be undone.")) {
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/notes/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete note');
        }

        AppStore.notes = AppStore.notes.filter(
            note => Number(note.id) !== Number(id)
        );

        AppStore.updateGlobalMetrics();
        this.render();

    } catch (error) {
        console.error('Error deleting note:', error);
        alert('Failed to delete note. Please make sure the Java backend is running.');
    }
},
    
    async saveNote() {
    const id = this.inputEditId.value;
    const title = this.inputTitle.value.trim();
    const subject = this.selectSubject.value;
    const rawTags = this.inputTags.value;
    const content = this.textContent.value;

    const tags = rawTags
        .split(',')
        .map(t => t.trim().toLowerCase())
        .filter(t => t.length > 0);

    const noteData = {
        title: title,
        subject: subject,
        content: content,
        tags: tags.join(','),
        date: new Date().toLocaleDateString()
    };

    try {
        let response;

        // UPDATE
        if (id) {
            response = await fetch(
                `http://localhost:8080/api/notes/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(noteData)
                }
            );
        }

        // CREATE
        else {
            response = await fetch(
                'http://localhost:8080/api/notes',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(noteData)
                }
            );
        }

        if (!response.ok) {
            throw new Error('Failed to save note');
        }

        const savedNote = await response.json();

        // Convert backend tags string to frontend array
        savedNote.tags = savedNote.tags
            ? savedNote.tags
                .split(',')
                .map(tag => tag.trim())
                .filter(tag => tag.length > 0)
            : [];

        // UPDATE existing note in AppStore
        if (id) {
            const index = AppStore.notes.findIndex(
                note => Number(note.id) === Number(id)
            );

            if (index !== -1) {
                AppStore.notes[index] = savedNote;
            }
        }

        // CREATE new note in AppStore
        else {
            AppStore.notes.unshift(savedNote);
        }

        AppStore.updateGlobalMetrics();
        this.render();

        this.noteModal.classList.remove('active');

    } catch (error) {
        console.error('Error saving note:', error);

        alert(
            'Failed to save note. Please make sure the Java backend is running on port 8080.'
        );
    }
},

    copyNote() {
        if (!window.isUserPremium()) {
            alert("Premium Feature Locked: Copying notes is only available to Premium Accounts! Please upgrade.");
            document.getElementById('premium-modal').classList.add('active');
            return;
        }
        if (this.activeViewedNoteId) {
            const note = AppStore.notes.find(n => n.id === this.activeViewedNoteId);
            if (note) {
                navigator.clipboard.writeText(note.content)
                    .then(() => {
                        alert("Success: Note content copied to clipboard!");
                    })
                    .catch(err => {
                        console.error("Could not copy text: ", err);
                    });
            }
        }
    },

    exportNote() {
        if (!window.isUserPremium()) {
            alert("Premium Feature Locked: Exporting notes is only available to Premium Accounts! Please upgrade.");
            document.getElementById('premium-modal').classList.add('active');
            return;
        }
        if (this.activeViewedNoteId) {
            const note = AppStore.notes.find(n => n.id === this.activeViewedNoteId);
            if (note) {
                const blob = new Blob([note.content], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = note.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.txt';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }
        }
    }
};

// Initialize component on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    window.NotesManager.init();
});
