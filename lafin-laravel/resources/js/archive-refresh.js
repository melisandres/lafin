/**
 * Timeline archive-button click: update #c-image and #c-text from pre-rendered fragments.
 * Uses a single delegated listener on the timeline container. Data comes from ArchiveDataManager
 * (populated by the timeline page); no backend fetch.
 * Integrates with TimelineRouter for URL updates (e.g. /residency/project/48).
 */
import { ArchiveDataManager } from './data-manager.js';

/** Duration (ms) for fade out/in; must match CSS transition in general/styles.css */
const ARCHIVE_FADE_MS = 250;

export class ArchiveRefresh {
    constructor(dataManager = null) {
        this.root = document.querySelector('.aside-container');
        if (!this.root) return;

        this.dataManager = dataManager instanceof ArchiveDataManager ? dataManager : new ArchiveDataManager();
        this.router = null;

        this._boundHandleClick = this._handleClick.bind(this);
        this.root.addEventListener('click', this._boundHandleClick);
    }

    setRouter(router) {
        this.router = router;
    }

    _applyFragment(fragment) {
        const imageEl = document.getElementById('c-image');
        const textEl = document.getElementById('c-text');
        if (!imageEl && !textEl) return;

        document.body.classList.add('archive-content-updating');
        const onFadeOutDone = () => {
            if (imageEl && fragment.image != null) imageEl.innerHTML = fragment.image;
            if (textEl && fragment.text != null) {
                textEl.innerHTML = fragment.text;
                if (typeof window.SetUpArchiveText === 'function') {
                    window.SetUpArchiveText();
                }
            }
            document.body.classList.remove('archive-content-updating');
        };
        setTimeout(onFadeOutDone, ARCHIVE_FADE_MS);
    }

    /**
     * Set which archive is active (p-active) without changing content.
     * Use on initial load when the server already rendered the correct content from the URL.
     */
    setActiveArchiveById(id) {
        if (!this.root) return;
        const btn = this.root.querySelector(`.archive-button[data-internalid="${id}"]`);
        if (!btn) return;
        this.root.querySelectorAll('.archive-button.p-active').forEach((b) => b.classList.remove('p-active'));
        btn.classList.add('p-active');
    }

    /**
     * Select and display archive by id (used by router on popstate or when content must be applied).
     */
    selectArchiveById(id) {
        if (!this.root) return;
        const btn = this.root.querySelector(`.archive-button[data-internalid="${id}"]`);
        if (!btn) return;

        this.root.querySelectorAll('.archive-button.p-active').forEach((b) => b.classList.remove('p-active'));
        btn.classList.add('p-active');

        const fragment = this.dataManager.getFragment(id);
        if (fragment) this._applyFragment(fragment);
    }

    _handleClick(e) {
        const btn = e.target.closest('.archive-button');
        if (!btn) return;

        e.preventDefault();
        const id = btn.getAttribute('data-internalid');
        if (id == null) return;

        this.root.querySelectorAll('.archive-button.p-active').forEach((b) => b.classList.remove('p-active'));
        btn.classList.add('p-active');

        const fragment = this.dataManager.getFragment(id);
        if (fragment) {
            this._applyFragment(fragment);
        }

        if (this.router) {
            const page = document.body.getAttribute('data-timeline-page') || '';
            const type = btn.classList.contains('period') ? 'period' : 'project';
            this.router.updateUrl(page, type, id);
        }
    }

    destroy() {
        if (!this.root) return;
        this.root.removeEventListener('click', this._boundHandleClick);
    }
}
