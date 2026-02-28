/**
 * Collapsible archive text sections within #c-text (e.g. lead vs full content).
 * Constructor calls setup(). Also call setup() after injecting new #c-text HTML (e.g. from ArchiveRefresh).
 */
export class ArchiveText {
    constructor() {
        this._clickHandler = this._handleCollapsibleClick.bind(this);
        this._delegateAttached = false;
        /** @type {Element|null} Currently active tab (.collapsible) */
        this.active = null;
        this.setup();
    }

    /**
     * Ensure one delegated listener on the container, and set initial state for current .collapsible elements.
     * Safe to call multiple times (e.g. after replacing #c-text innerHTML).
     */
    setup() {
        const container = document.getElementById('c-text');
        if (!container) return;

        if (!this._delegateAttached) {
            container.addEventListener('click', this._clickHandler);
            this._delegateAttached = true;
        }

        const coll = container.querySelectorAll('.collapsible');
        if (!coll.length) return;

        this.active = coll[0];
        coll[0].classList.add('archive-info-active');
        for (let i = 1; i < coll.length; i++) {
            coll[i].nextElementSibling?.classList.add('invisible');
        }
    }

    _handleCollapsibleClick(e) {
        const el = e.target.closest('.collapsible');
        if (!el) return;

        const lastActive = this.active;
        if (lastActive && lastActive !== el) {
            const container = document.getElementById('c-text');
            const tabs = container ? Array.from(container.querySelectorAll('.collapsible')) : [];
            const clickedIndex = tabs.indexOf(el);
            const activeIndex = tabs.indexOf(lastActive);
            const direction = clickedIndex < activeIndex ? 'left' : 'right';

            lastActive.classList.remove('archive-info-active');
            const lastContent = lastActive.nextElementSibling;
            if (lastContent) {
                lastContent.dataset.exitDirection = direction;
                lastContent.classList.add('content-exiting');
                setTimeout(() => {
                    lastContent.classList.remove('content-exiting');
                    lastContent.classList.add('invisible');
                    delete lastContent.dataset.exitDirection;
                }, 700);
            }

            const nextContent = el.nextElementSibling;
            if (direction === 'left' && nextContent) {
                nextContent.classList.add('content-entering-from-left');
                nextContent.classList.remove('invisible');
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        nextContent.classList.add('content-entering-from-left-visible');
                        setTimeout(() => {
                            nextContent.classList.remove('content-entering-from-left', 'content-entering-from-left-visible');
                        }, 700);
                    });
                });
            } else if (nextContent) {
                nextContent.classList.remove('invisible');
            }
        } else {
            const nextContent = el.nextElementSibling;
            if (nextContent) nextContent.classList.remove('invisible');
        }
        const cText = document.querySelector('.c-text');
        if (cText) cText.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
            this.active = el;
            el.classList.add('archive-info-active');
        }, 1);
    }
}
