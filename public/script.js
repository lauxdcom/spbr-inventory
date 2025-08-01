class InventoryCounter {
    constructor() {
        this.items = [];
        this.currentIndex = 0;
        this.countedItems = new Set();
        this.today = new Date().toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'numeric', 
            day: 'numeric' 
        });
        
        this.initializeElements();
        this.bindEvents();
        this.loadItems();
    }

    initializeElements() {
        this.elements = {
            productName: document.getElementById('productName'),
            sid: document.getElementById('sid'),
            size: document.getElementById('size'),
            category: document.getElementById('category'),
            currentStock: document.getElementById('currentStock'),
            countInput: document.getElementById('countInput'),
            notesInput: document.getElementById('notesInput'),
            submitBtn: document.getElementById('submitBtn'),
            prevBtn: document.getElementById('prevBtn'),
            nextBtn: document.getElementById('nextBtn'),
            progressFill: document.getElementById('progressFill'),
            progressText: document.getElementById('progressText'),
            itemCard: document.getElementById('itemCard'),
            completionMessage: document.getElementById('completionMessage'),
            loadingOverlay: document.getElementById('loadingOverlay'),
            restartBtn: document.getElementById('restartBtn')
        };
    }

    bindEvents() {
        this.elements.submitBtn.addEventListener('click', () => this.submitCount());
        this.elements.prevBtn.addEventListener('click', () => this.previousItem());
        this.elements.nextBtn.addEventListener('click', () => this.nextItem());
        this.elements.restartBtn.addEventListener('click', () => this.restart());
        
        // Allow Enter key to submit
        this.elements.countInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitCount();
            }
        });

        // Auto-focus on count input when item changes
        this.elements.countInput.addEventListener('input', () => {
            this.elements.submitBtn.disabled = !this.elements.countInput.value;
        });
    }

    async loadItems() {
        try {
            this.showLoading(true);
            const response = await fetch('/api/items');
            if (!response.ok) {
                throw new Error('Failed to load items');
            }
            
            this.items = await response.json();
            this.showLoading(false);
            
            if (this.items.length > 0) {
                this.displayCurrentItem();
                this.updateProgress();
            } else {
                this.showError('No items found in the spreadsheet');
            }
        } catch (error) {
            console.error('Error loading items:', error);
            this.showError('Failed to load inventory data. Please check your Google Sheets connection.');
        }
    }

    displayCurrentItem() {
        if (this.currentIndex >= this.items.length) {
            this.showCompletion();
            return;
        }

        const item = this.items[this.currentIndex];
        
        this.elements.productName.textContent = item['Product Name'] || 'Unknown Product';
        this.elements.sid.textContent = item['SID'] || '-';
        this.elements.size.textContent = item['Size'] ? `${item['Size']} ${item['Size Units'] || ''}` : '-';
        this.elements.category.textContent = item['Category'] || '-';
        this.elements.currentStock.textContent = item['Stock Aug'] || '0';
        
        // Clear previous inputs
        this.elements.countInput.value = '';
        this.elements.notesInput.value = '';
        this.elements.submitBtn.disabled = true;
        
        // Focus on count input
        this.elements.countInput.focus();
        
        this.updateNavigationButtons();
    }

    updateProgress() {
        const total = this.items.length;
        const counted = this.countedItems.size;
        const percentage = total > 0 ? (counted / total) * 100 : 0;
        
        this.elements.progressFill.style.width = `${percentage}%`;
        this.elements.progressText.textContent = `${counted} / ${total}`;
    }

    updateNavigationButtons() {
        this.elements.prevBtn.disabled = this.currentIndex === 0;
        this.elements.nextBtn.disabled = this.currentIndex >= this.items.length - 1;
    }

    async submitCount() {
        const count = parseInt(this.elements.countInput.value);
        const notes = this.elements.notesInput.value.trim();
        
        if (isNaN(count) || count < 0) {
            alert('Please enter a valid count (0 or higher)');
            return;
        }

        const item = this.items[this.currentIndex];
        
        try {
            // Update the count in Google Sheets
            await this.updateItemCount(item, count, notes);
            
            // Mark as counted
            this.countedItems.add(this.currentIndex);
            this.updateProgress();
            
            // Move to next item
            this.nextItem();
            
        } catch (error) {
            console.error('Error updating count:', error);
            alert('Failed to save count. Please try again.');
        }
    }

    async updateItemCount(item, count, notes) {
        const response = await fetch('/api/update-count', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                rowIndex: item.rowIndex,
                newCount: count,
                date: this.today,
                notes: notes
            })
        });

        if (!response.ok) {
            throw new Error('Failed to update count');
        }

        return response.json();
    }

    nextItem() {
        if (this.currentIndex < this.items.length - 1) {
            this.currentIndex++;
            this.displayCurrentItem();
        } else {
            this.showCompletion();
        }
    }

    previousItem() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.displayCurrentItem();
        }
    }

    showCompletion() {
        this.elements.itemCard.style.display = 'none';
        this.elements.completionMessage.style.display = 'block';
    }

    restart() {
        this.currentIndex = 0;
        this.countedItems.clear();
        this.elements.itemCard.style.display = 'block';
        this.elements.completionMessage.style.display = 'none';
        this.displayCurrentItem();
        this.updateProgress();
    }

    showLoading(show) {
        this.elements.loadingOverlay.style.display = show ? 'flex' : 'none';
    }

    showError(message) {
        this.elements.loadingOverlay.innerHTML = `
            <div style="text-align: center;">
                <h3 style="color: #e53e3e; margin-bottom: 20px;">Error</h3>
                <p style="color: #4a5568; margin-bottom: 20px;">${message}</p>
                <button class="btn btn-primary" onclick="location.reload()">Retry</button>
            </div>
        `;
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new InventoryCounter();
}); 