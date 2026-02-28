/**
 * Front-end router for timeline deep links: /residency/project/48, /residency/period/49.
 * Backend serves the same page for /residency and /residency/project/48; this script
 * parses the path, selects the archive when type+id are present, and updates the URL
 * when the user clicks an archive (pushState).
 */

export class TimelineRouter {
    static TIMELINE_PAGES = ['fiction', 'history', 'board', 'residency', 'academics', 'presses', 'gallery', 'research'];

    /**
     * @param {string} pathname - e.g. "/residency/project/48"
     * @returns {{ page: string, type: string, id: string } | null}
     */
    static parsePath(pathname) {
        const segments = pathname.replace(/^\/+|\/+$/g, '').split('/');
        if (segments.length < 3) return null;
        const [page, type, idStr] = segments;
        if (!TimelineRouter.TIMELINE_PAGES.includes(page) || !['project', 'period'].includes(type)) return null;
        const id = parseInt(idStr, 10);
        if (Number.isNaN(id) || idStr !== String(id)) return null;
        return { page, type, id: String(id) };
    }

    /**
     * @param {string} page
     * @param {string} type - 'project' | 'period'
     * @param {string|number} id
     * @returns {string} path e.g. "/residency/project/48"
     */
    static buildPath(page, type, id) {
        return `/${page}/${type}/${id}`;
    }

    /**
     * @param {object} options
     * @param {(id: string, options?: { isInitial?: boolean }) => void} options.onSelectId - when route has type+id; isInitial true on first load (don't replace content), false on popstate (replace content)
     * @param {() => string} options.getPage - returns current timeline page (e.g. from data-timeline-page)
     */
    constructor({ onSelectId, getPage }) {
        this.onSelectId = onSelectId;
        this.getPage = getPage;
        this._boundPopstate = this._handlePopstate.bind(this);
    }

    init() {
        const parsed = TimelineRouter.parsePath(window.location.pathname);
        if (parsed) this.onSelectId(parsed.id, { isInitial: true });
        window.addEventListener('popstate', this._boundPopstate);
    }

    _handlePopstate() {
        const parsed = TimelineRouter.parsePath(window.location.pathname);
        if (parsed) this.onSelectId(parsed.id, { isInitial: false });
    }

    /**
     * Update URL to /page/type/id without reload (pushState).
     */
    updateUrl(page, type, id) {
        const path = TimelineRouter.buildPath(page, type, id);
        if (window.location.pathname !== path) {
            window.history.pushState({ timelineArchive: { page, type, id } }, '', path);
        }
    }

    destroy() {
        window.removeEventListener('popstate', this._boundPopstate);
    }
}
