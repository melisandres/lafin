import { CONTENT_SLIDE_RUN } from './slide-transition.js';

/**
 * Tabbed archive text sections within #c-text (e.g. lead vs full content).
 * Constructor calls setup(). Also call setup() after injecting new #c-text HTML (e.g. from ArchiveRefresh).
 * Uses the event bus to request slide transitions (contentSlide:run).
 * @param {import('./event-bus.js').EventBus} eventBus - Event bus with SlideTransition subscribed to contentSlide:run.
 */
export class ArchiveText {
    constructor(eventBus) {
        this._eventBus = eventBus;
        this._clickHandler = this._handleTabClick.bind(this);
        this._delegateAttached = false;
        /** @type {Element|null} Currently active tab (.c-text-tab) */
        this.active = null;
        this.setup();
    }

    /**
     * Ensure one delegated listener on the container, and set initial state for current .c-text-tab elements.
     * Safe to call multiple times (e.g. after replacing #c-text innerHTML).
     */
    setup() {
        const container = document.getElementById('c-text');
        if (!container) return;

        if (!this._delegateAttached) {
            container.addEventListener('click', this._clickHandler);
            this._delegateAttached = true;
        }

        const tabs = container.querySelectorAll('.c-text-tab');
        if (!tabs.length) return;

        this.active = tabs[0];
        tabs[0].classList.add('archive-info-active');
        for (let i = 1; i < tabs.length; i++) {
            tabs[i].nextElementSibling?.classList.add('invisible');
        }
    }

    _handleTabClick(e) {
        const el = e.target.closest('.c-text-tab');
        if (!el) return;

        const lastActive = this.active;
        const nextContent = el.nextElementSibling;

        const finish = () => {
            const cText = document.querySelector('.c-text');
            if (cText) cText.scrollTo({ top: 0, behavior: 'smooth' });
            this.active = el;
            el.classList.add('archive-info-active');
        };

        if (lastActive && lastActive !== el && nextContent) {
            const container = document.getElementById('c-text');
            const tabs = container ? Array.from(container.querySelectorAll('.c-text-tab')) : [];
            const clickedIndex = tabs.indexOf(el);
            const activeIndex = tabs.indexOf(lastActive);
            const direction = clickedIndex < activeIndex ? 'left' : 'right';

            lastActive.classList.remove('archive-info-active');
            const lastContent = lastActive.nextElementSibling;

            this._eventBus.emit(CONTENT_SLIDE_RUN, {
                currentContent: lastContent || undefined,
                nextContent,
                direction,
                onDone: finish,
            });
        } else {
            if (nextContent) nextContent.classList.remove('invisible');
            finish();
        }
    }
}
