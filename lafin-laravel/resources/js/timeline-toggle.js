/**
 * Timeline toggle. Opens/closes the timeline drawer on small screens:
 * .timeline-toggle toggles, and clicking the aside.periods background closes it.
 * Safe no-op when required elements are missing.
 */
export class TimelineToggle {
    constructor() {
        this.timeline = document.querySelector('.aside-container');
        this.timelineWithBackground = document.querySelector('aside.periods');
        this.timelineToggle = document.querySelector('.timeline-toggle');

        if (!this.timeline || !this.timelineWithBackground || !this.timelineToggle) {
            return;
        }

        this._boundToggle = this.toggle.bind(this);
        this._boundBackgroundClick = this._handleBackgroundClick.bind(this);

        this.timelineToggle.addEventListener('click', this._boundToggle);
        this.timelineWithBackground.addEventListener('click', this._boundBackgroundClick);
    }

    toggle() {
        if (this.timelineWithBackground.classList.contains('invisible-on-small-screens')) {
            this.timelineToggle.classList.remove('open');
            this.timelineToggle.classList.add('close');
            this.timelineWithBackground.classList.remove('invisible-on-small-screens');
            setTimeout(() => {
                this.timelineWithBackground.classList.remove('transparent');
                this.timeline.classList.remove('off-to-the-right');
            }, 1);
        } else {
            this.timelineToggle.classList.remove('close');
            this.timelineToggle.classList.add('open');
            this.timelineWithBackground.classList.add('transparent');
            this.timeline.classList.add('off-to-the-right');
            setTimeout(() => {
                this.timelineWithBackground.classList.add('invisible-on-small-screens');
            }, 700);
        }
    }

    _handleBackgroundClick(event) {
        if (event.target === this.timelineWithBackground) {
            this.toggle();
        }
    }

    destroy() {
        if (!this.timelineToggle || !this.timelineWithBackground) return;
        this.timelineToggle.removeEventListener('click', this._boundToggle);
        this.timelineWithBackground.removeEventListener('click', this._boundBackgroundClick);
    }
}
