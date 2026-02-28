/**
 * Join Us modal. Attaches click/touch handlers to .join-us and .closebtn,
 * toggling the height of #greyed-out between 0 and 100vh.
 * Safe no-op when required elements are missing.
 */
export class JoinUs {
    constructor() {
        this.joinUs = document.querySelector('.join-us');
        this.closeButton = document.querySelector('.closebtn');
        this.overlay = document.getElementById('greyed-out');

        if (!this.joinUs || !this.closeButton || !this.overlay) {
            return;
        }

        this._boundOpen = this.open.bind(this);
        this._boundClose = this.close.bind(this);

        this.joinUs.addEventListener('click', this._boundOpen);
        this.joinUs.addEventListener('touchend', this._boundOpen);
        this.closeButton.addEventListener('click', this._boundClose);
        this.closeButton.addEventListener('touchend', this._boundClose);
    }

    open() {
        this.overlay.style.height = '100vh';
        this.overlay.classList.add('join-us-open');
    }

    close() {
        this.overlay.style.height = '0vh';
        this.overlay.classList.remove('join-us-open');
    }

    destroy() {
        if (!this.joinUs || !this.closeButton) return;
        this.joinUs.removeEventListener('click', this._boundOpen);
        this.joinUs.removeEventListener('touchend', this._boundOpen);
        this.closeButton.removeEventListener('click', this._boundClose);
        this.closeButton.removeEventListener('touchend', this._boundClose);
    }
}
