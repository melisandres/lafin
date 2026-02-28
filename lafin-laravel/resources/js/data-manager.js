/**
 * Holds pre-rendered archive fragments (image + text HTML) for the current page.
 * Populated from the #archive-fragments-data script (timeline view) or via setFragments().
 */
export class ArchiveDataManager {
    constructor() {
        this.fragments = {};
        if (typeof document === 'undefined') return;

        const el = document.getElementById('archive-fragments-data');
        if (el && el.textContent) {
            try {
                const data = JSON.parse(el.textContent.trim());
                this.fragments = data && typeof data === 'object' ? { ...data } : {};
            } catch (_) {
                this.fragments = {};
            }
        }
    }

    /**
     * Replace fragments (e.g. after receiving from another source).
     * @param {Record<string, { image: string, text: string }>} fragments - Map of index -> { image, text } HTML strings.
     */
    setFragments(fragments) {
        this.fragments = fragments && typeof fragments === 'object' ? { ...fragments } : {};
    }

    /**
     * Get pre-rendered HTML for an archive by index.
     * @param {string|number} index - Archive index (from data-internalid).
     * @returns {{ image: string, text: string }|undefined}
     */
    getFragment(index) {
        const key = String(index);
        return this.fragments[key];
    }

    /**
     * Whether any fragments are available (e.g. we're on a timeline page with data).
     */
    hasFragments() {
        return Object.keys(this.fragments).length > 0;
    }
}
