/**
 * Shared slide transition (archive-c-text style).
 * - Exit: current content slides out left or right via data-exit-direction.
 * - Enter: direction 'left' → new content enters from the left (content-entering-from-left).
 *         direction 'right' → new content enters from the right (active after 1ms, 120% → 0).
 * Subscribes to contentSlide:run with { currentContent, nextContent, direction, onDone }.
 */
export const SLIDE_DURATION_MS = 700;

export const CONTENT_SLIDE_RUN = 'contentSlide:run';

export class SlideTransition {
    /**
     * @param {import('./event-bus.js').EventBus} eventBus
     */
    constructor(eventBus) {
        if (!eventBus) return;
        this._bus = eventBus;
        this._bus.subscribe(CONTENT_SLIDE_RUN, (payload) => this._run(payload));
    }

    /**
     * Run the transition. Payload: { currentContent: Element, nextContent: Element, direction: 'left'|'right', onDone?: () => void }
     * @param {{ currentContent?: Element, nextContent?: Element, direction?: string, onDone?: () => void }} payload
     */
    _run(payload) {
        const { currentContent, nextContent, direction, onDone } = payload || {};
        if (!nextContent) {
            onDone?.();
            return;
        }

        if (currentContent) {
            currentContent.dataset.exitDirection = direction || '';
            currentContent.classList.add('content-exiting');
            setTimeout(() => {
                currentContent.classList.remove('content-exiting');
                currentContent.classList.add('invisible');
                delete currentContent.dataset.exitDirection;
            }, SLIDE_DURATION_MS);
        }

        if (direction === 'left') {
            nextContent.classList.add('content-entering-from-left');
            nextContent.classList.remove('invisible');
            requestAnimationFrame(() => {
                nextContent.classList.add('content-entering-from-left-visible');
                setTimeout(() => {
                    onDone?.();
                    nextContent.classList.remove('content-entering-from-left', 'content-entering-from-left-visible');
                }, SLIDE_DURATION_MS);
            });
        } else {
            nextContent.classList.remove('invisible');
            setTimeout(() => onDone?.(), 1);
        }
    }
}
