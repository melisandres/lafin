import { CONTENT_SLIDE_RUN } from './slide-transition.js';

/**
 * Add memory panel: pill trigger; click opens panel, × closes back to pill.
 * Form steps use the shared slide transition (contentSlide:run) when changing section.
 */
export class AddMemoryPanel {
    constructor(slideBus) {
        this.wrapper = document.getElementById('add-memory-panel');
        this.trigger = this.wrapper?.querySelector('.add-memory-panel__trigger');
        this.panel = this.wrapper?.querySelector('.add-memory-panel__panel');
        this.closeBtn = this.wrapper?.querySelector('.add-memory-panel__close');
        this.body = this.wrapper?.querySelector('.add-memory-panel__body');
        this._slideBus = slideBus;

        if (!this.wrapper || !this.trigger || !this.panel || !this.closeBtn) return;

        this.messages = {
            pillLabel: 'add memory',
            formMemoryLabel: 'Share one of your (imagined?) memories of Lafin',
            formWhenWhereLabel: 'Where or when did this occur? (optional)',
            formSignedAsLabel: 'Signed as (real or imagined)',
            formAgreementLabel: 'I agree that Lafin may use, edit or adapt this memory for display or archival purposes.',
            formFollowUpLabel: 'Email, for follow-up on your memory\'s journey (optional)',
            submitCaption: 'Your memory will appear as a star, near any stars currently selected.',
        };

        this.trigger.textContent = this.messages.pillLabel;
        this.trigger.setAttribute('aria-label', this.messages.pillLabel);

        this._injectForm();

        this.trigger.addEventListener('click', () => this.open());
        this.closeBtn.addEventListener('click', () => this.close());
    }

    /**
     * Build and inject the form into the panel body.
     * Inputs are grouped two per step for the archive-c-text slide pattern.
     * Step 1: memory + when/where; Step 2: signed-as + agreement; Step 3: follow-up email + submit.
     */
    _injectForm() {
        if (!this.body) return;

        const m = this.messages;
        this.body.innerHTML = `
            <div class="add-memory-panel__progress" role="tablist" aria-label="Form sections">
                <button type="button" class="add-memory-panel__progress-tab add-memory-panel__progress-tab--active" role="tab" aria-selected="true" data-step="0">1</button>
                <button type="button" class="add-memory-panel__progress-tab" role="tab" aria-selected="false" data-step="1">2</button>
                <button type="button" class="add-memory-panel__progress-tab" role="tab" aria-selected="false" data-step="2">3</button>
            </div>
            <div class="add-memory-panel__nav-wrap">
                <button type="button" class="add-memory-panel__arrow add-memory-panel__arrow--prev" aria-label="Previous section" disabled>‹</button>
                <form class="add-memory-panel__form">
                    <div class="add-memory-panel__slider" role="tablist">
                        <button type="button" class="c-text-tab add-memory-panel__progress-tab archive-info-active" role="tab" aria-selected="true" data-step="0">1</button>
                        <div class="content add-memory-panel__step">
                            <label for="add-memory-text" class="add-memory-panel__label">${m.formMemoryLabel}</label>
                            <textarea id="add-memory-text" class="add-memory-panel__textarea" name="memory" rows="4"></textarea>
                            <label for="add-memory-when-where" class="add-memory-panel__label">${m.formWhenWhereLabel}</label>
                            <input type="text" id="add-memory-when-where" class="add-memory-panel__input" name="when_where" />
                        </div>
                        <button type="button" class="c-text-tab add-memory-panel__progress-tab" role="tab" aria-selected="false" data-step="1">2</button>
                        <div class="content add-memory-panel__step invisible">
                            <label for="add-memory-signed-as" class="add-memory-panel__label">${m.formSignedAsLabel}</label>
                            <input type="text" id="add-memory-signed-as" class="add-memory-panel__input" name="signed_as" />
                            <div class="add-memory-panel__checkbox-wrap">
                                <input type="checkbox" id="add-memory-agreement" class="add-memory-panel__checkbox" name="agreement" />
                                <label for="add-memory-agreement" class="add-memory-panel__label add-memory-panel__label--checkbox">${m.formAgreementLabel}</label>
                            </div>
                        </div>
                        <button type="button" class="c-text-tab add-memory-panel__progress-tab" role="tab" aria-selected="false" data-step="2">3</button>
                        <div class="content add-memory-panel__step invisible">
                            <label for="add-memory-follow-up" class="add-memory-panel__label">${m.formFollowUpLabel}</label>
                            <input type="email" id="add-memory-follow-up" class="add-memory-panel__input" name="follow_up_email" />
                            <button type="submit" class="add-memory-panel__submit">${m.submitCaption}</button>
                        </div>
                    </div>
                </form>
                <button type="button" class="add-memory-panel__arrow add-memory-panel__arrow--next" aria-label="Next section">›</button>
            </div>
        `;

        this.form = this.body.querySelector('.add-memory-panel__form');
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            /* submit does nothing for now */
        });

        this.currentStepIndex = 0;
        this._slider = this.form.querySelector('.add-memory-panel__slider');
        this._progressTabs = this.body.querySelectorAll('.add-memory-panel__progress .add-memory-panel__progress-tab');
        this._tabsInSlider = this._slider ? Array.from(this._slider.querySelectorAll('.c-text-tab')) : [];
        this._steps = this.form.querySelectorAll('.add-memory-panel__step');
        this._arrowPrev = this.body.querySelector('.add-memory-panel__arrow--prev');
        this._arrowNext = this.body.querySelector('.add-memory-panel__arrow--next');

        this._progressTabs.forEach((tab, i) => {
            tab.addEventListener('click', () => this._goToStep(i));
        });
        this._tabsInSlider.forEach((tab, i) => {
            tab.addEventListener('click', () => this._goToStep(i));
        });
        this._arrowPrev?.addEventListener('click', () => this._goToStep(this.currentStepIndex - 1));
        this._arrowNext?.addEventListener('click', () => this._goToStep(this.currentStepIndex + 1));

        this._updateArrows();
    }

    /**
     * Update arrow visibility/state: disabled (opacity 0, no pointer) when no step in that direction.
     */
    _updateArrows() {
        const atStart = this.currentStepIndex <= 0;
        const atEnd = this.currentStepIndex >= this._steps.length - 1;
        this._arrowPrev?.classList.toggle('add-memory-panel__arrow--disabled', atStart);
        if (atStart) this._arrowPrev?.setAttribute('disabled', 'disabled');
        else this._arrowPrev?.removeAttribute('disabled');
        this._arrowNext?.classList.toggle('add-memory-panel__arrow--disabled', atEnd);
        if (atEnd) this._arrowNext?.setAttribute('disabled', 'disabled');
        else this._arrowNext?.removeAttribute('disabled');
    }

    /**
     * Switch to step by index. Same pattern as archive-text: active state on tab (.archive-info-active),
     * so .archive-info-active + .content drives which step is visible; slide transition moves current/next.
     * @param {number} index - 0, 1, or 2
     */
    _goToStep(index) {
        if (index < 0 || index >= this._steps.length) return;
        if (index === this.currentStepIndex) return;

        const currentContent = this._steps[this.currentStepIndex];
        const nextContent = this._steps[index];
        const direction = index < this.currentStepIndex ? 'left' : 'right';
        const currentTab = currentContent.previousElementSibling;
        const nextTab = nextContent.previousElementSibling;

        const finish = () => {
            this.currentStepIndex = index;
            this._tabsInSlider.forEach((tab, i) => {
                tab.classList.toggle('archive-info-active', i === index);
                tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
            });
            this._progressTabs.forEach((tab, i) => {
                const isActive = i === index;
                tab.classList.toggle('add-memory-panel__progress-tab--active', isActive);
                tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            this._updateArrows();
        };

        if (this._slideBus && currentTab && nextTab) {
            currentTab.classList.remove('archive-info-active');
            this._slideBus.emit(CONTENT_SLIDE_RUN, {
                currentContent,
                nextContent,
                direction,
                onDone: finish,
            });
        } else {
            if (currentTab) currentTab.classList.remove('archive-info-active');
            currentContent.classList.add('invisible');
            nextContent.classList.remove('invisible');
            if (nextTab) nextTab.classList.add('archive-info-active');
            finish();
        }
    }

    open() {
        if (!this.wrapper || !this.panel || !this.trigger) return;
        this.wrapper.classList.add('add-memory-panel--open');
        this.panel.hidden = false;
        this.trigger.setAttribute('aria-expanded', 'true');
    }

    close() {
        if (!this.wrapper || !this.panel || !this.trigger) return;
        this.wrapper.classList.remove('add-memory-panel--open');
        this.panel.hidden = true;
        this.trigger.setAttribute('aria-expanded', 'false');
    }
}
