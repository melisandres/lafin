/**
 * View memory panel: toggles between pill (collapsed) and side/bottom panel (expanded).
 * Trigger button opens; close (×) button collapses back to pill.
 */
export class ViewMemoryPanel {
    /**
     * @param {import('./event-bus.js').EventBus} [bus] - Event bus for memory:selected / memory:deselected (used from step 3)
     */
    constructor(bus) {
        this.bus = bus ?? null;
        /** @type {Array<{ id: string, [key: string]: any }>} */
        this.memories = [];
        /** @type {string|null} */
        this.activeMemoryId = null;

        /* Copy – all panel messages in one place */
        this.messages = {
            pillNone: 'select memory',
            pillOne: 'view memory',
            pillMany: 'view memories',
            emptyPanel: 'Select a memory',
            emptyPanelSuffix: 'to view it',
            cardText: (id) => `${id} goes here`,
        };

        this.wrapper = document.getElementById('view-memory-panel');
        this.trigger = this.wrapper?.querySelector('.view-memory-panel__trigger');
        this.panel = this.wrapper?.querySelector('.view-memory-panel__panel');
        this.closeBtn = this.wrapper?.querySelector('.view-memory-panel__close');
        this.cardsContainer = this.wrapper?.querySelector('.view-memory-panel__cards');

        if (!this.wrapper || !this.trigger || !this.panel || !this.closeBtn) return;

        this.trigger.addEventListener('click', () => this.open());
        this.closeBtn.addEventListener('click', () => this.close());

        if (this.bus) {
            this.bus.subscribe('memory:selected', (payload) => this._onMemorySelected(payload));
            this.bus.subscribe('memory:deselected', (payload) => this._onMemoryDeselected(payload));
            this.bus.subscribe('memory:card-focused', (payload) => {
                this.activeMemoryId = payload.id ?? null;
                this._renderCards();
            });
        }
        this._renderCards();
        this._updatePillText();
    }

    /**
     * Set pill label: "select memory" (none), "view memory" (one), "view memories" (multiple).
     */
    _updatePillText() {
        if (!this.trigger) return;
        const n = this.memories.length;
        this.trigger.textContent =
            n === 0 ? this.messages.pillNone : n === 1 ? this.messages.pillOne : this.messages.pillMany;
    }

    /**
     * @param {{ id: string, [key: string]: any }} payload
     */
    _onMemorySelected(payload) {
        this.memories.unshift(payload);
        this._renderCards();
        this._updatePillText();
    }

    /**
     * @param {{ id: string }} payload
     */
    _onMemoryDeselected(payload) {
        this.memories = this.memories.filter((m) => m.id !== payload.id);
        if (this.activeMemoryId === payload.id) {
            this.activeMemoryId = null;
            if (this.bus) this.bus.emit('memory:card-focused', { id: null });
        }
        this._renderCards();
        this._updatePillText();
    }

    /**
     * Render memory cards from this.memories into the panel body.
     */
    _renderCards() {
        if (!this.cardsContainer) return;
        this.cardsContainer.textContent = '';
        if (this.memories.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'view-memory-panel__empty';
            empty.appendChild(document.createTextNode(`${this.messages.emptyPanel} (`));
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('class', 'view-memory-panel__empty-dot');
            svg.setAttribute('viewBox', '0 0 20 20');
            svg.setAttribute('aria-hidden', 'true');
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '10');
            circle.setAttribute('cy', '10');
            circle.setAttribute('r', '6');
            svg.appendChild(circle);
            empty.appendChild(svg);
            empty.appendChild(document.createTextNode(`) ${this.messages.emptyPanelSuffix}`));
            this.cardsContainer.appendChild(empty);
            return;
        }
        this.memories.forEach((m) => {
            const card = document.createElement('div');
            card.className = 'view-memory-panel__card';
            if (m.id === this.activeMemoryId) card.classList.add('view-memory-panel__card--active');
            card.setAttribute('data-memory-id', m.id);
            card.textContent = this.messages.cardText(m.id);
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => this._onCardClick(m.id));
            this.cardsContainer.appendChild(card);
        });
    }

    /**
     * @param {string} id
     */
    _onCardClick(id) {
        this.activeMemoryId = this.activeMemoryId === id ? null : id;
        if (this.bus) this.bus.emit('memory:card-focused', { id: this.activeMemoryId });
        this._renderCards();
    }

    open() {
        if (!this.wrapper || !this.panel || !this.trigger) return;
        this.wrapper.classList.add('view-memory-panel--open');
        this.panel.hidden = false;
        this.trigger.setAttribute('aria-expanded', 'true');
    }

    close() {
        if (!this.wrapper || !this.panel || !this.trigger) return;
        this.wrapper.classList.remove('view-memory-panel--open');
        this.panel.hidden = true;
        this.trigger.setAttribute('aria-expanded', 'false');
    }
}
