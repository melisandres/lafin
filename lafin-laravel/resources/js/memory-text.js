/**
 * Memory text area: shows selected memories as cards (newest on top).
 * Supports a pill/collapsed state for testing.
 */
export class MemoryTextArea {
    /**
     * @param {HTMLElement} container - Element with id="memory-text-area"
     */
    constructor(container) {
        this.container = container;
        /** @type {Array<{ id: string, text: string }>} Newest first */
        this._memories = [];
        this._pill = container?.querySelector('.memory-text-area__pill');
        this._panel = container?.querySelector('.memory-text-area__panel');
        this._cardsEl = container?.querySelector('.memory-text-area__cards');
        this._boundPillClick = this._handlePillClick.bind(this);
        if (this._pill) this._pill.addEventListener('click', this._boundPillClick);
    }

    _handlePillClick(e) {
        e.preventDefault();
        e.stopPropagation();
        this.toggle();
    }

    /**
     * Add a memory card (prepended so it appears on top).
     * @param {string} nodeId
     * @param {string} text
     */
    addMemory(nodeId, text) {
        this._memories = [{ id: nodeId, text }, ...this._memories.filter((m) => m.id !== nodeId)];
        this._render();
    }

    /**
     * Remove the memory card for the given node.
     * @param {string} nodeId
     */
    removeMemory(nodeId) {
        this._memories = this._memories.filter((m) => m.id !== nodeId);
        this._render();
    }

    _render() {
        if (!this._cardsEl) return;
        this._cardsEl.innerHTML = '';
        for (const m of this._memories) {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.setAttribute('data-memory-id', m.id);
            card.textContent = m.text;
            this._cardsEl.appendChild(card);
        }
    }

    /**
     * Toggle collapsed (pill) vs expanded (panel visible). For testing.
     */
    toggle() {
        if (!this.container) return;
        const collapsed = this.container.classList.toggle('memory-text-area--collapsed');
        if (this._pill) {
            this._pill.setAttribute('aria-expanded', String(!collapsed));
            this._pill.setAttribute('aria-label', collapsed ? 'Show selected memories' : 'Hide selected memories');
        }
    }

    destroy() {
        if (this._pill) this._pill.removeEventListener('click', this._boundPillClick);
    }
}
