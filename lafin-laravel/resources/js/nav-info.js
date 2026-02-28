/**
 * Nav info area. On small screens, the nav shows an info icon (SVG) that toggles
 * the visibility of the page description (.description). Clicking the icon or the
 * description panel toggles between hidden (invisible-on-small-screens) and
 * visible (floating-nav-description) with a slide/opacity transition.
 *
 * Safe no-op when the description or info trigger are missing (e.g. pages
 * without @hasSection('navDescription')).
 */
export class NavInfo {
    constructor(options = {}) {
        const root = options.root ?? document;
        this.description = root.querySelector('.description');
        this.moreInfoNav = root.querySelector('.current-page-with-svg svg');

        if (!this.description || !this.moreInfoNav) {
            return;
        }

        this._boundToggle = this.toggle.bind(this);
        this.moreInfoNav.addEventListener('click', this._boundToggle);
        this.description.addEventListener('click', this._boundToggle);

        // Ensure initial state on small screens: description hidden until user opens it.
        // (Blade already adds invisible-on-small-screens; this guards against DOM changes.)
        if (!this.description.classList.contains('invisible-on-small-screens') &&
            !this.description.classList.contains('floating-nav-description')) {
            this.description.classList.add('invisible-on-small-screens');
        }
    }

    /**
     * Toggle the nav description panel (mobile: slide in/out; desktop unchanged by this).
     */
    toggle() {
        if (this.description.classList.contains('floating-nav-description')) {
            this.description.classList.remove('floating-nav-description');
            setTimeout(() => {
                this.description.classList.add('invisible-on-small-screens');
            }, 500);
        } else {
            this.description.classList.remove('invisible-on-small-screens');
            setTimeout(() => {
                this.description.classList.add('floating-nav-description');
            }, 1);
        }
    }

    destroy() {
        if (!this.description || !this.moreInfoNav) return;
        this.moreInfoNav.removeEventListener('click', this._boundToggle);
        this.description.removeEventListener('click', this._boundToggle);
    }
}
