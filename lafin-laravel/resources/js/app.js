import './bootstrap';
import { Sitemap } from './sitemap-init.js';
import { ArchiveText } from './archive-text.js';
import { ArchiveRefresh } from './archive-refresh.js';
import { TimelineRouter } from './router.js';
import { JoinUs } from './join-us.js';
import { TimelineToggle } from './timeline-toggle.js';
import { NavInfo } from './nav-info.js';
import { MemoryViz } from './memory-viz.js';
import { ViewMemoryPanel } from './view-memory-panel.js';
import { AddMemoryPanel } from './add-memory-panel.js';
import { EventBus } from './event-bus.js';
import { SlideTransition } from './slide-transition.js';
// import { InitNav } from './nav-init.js';

const domReady =
    document.readyState !== 'loading'
        ? Promise.resolve()
        : new Promise((resolve) => document.addEventListener('DOMContentLoaded', resolve));

domReady.then(() => {
    const slideBus = new EventBus();
    new SlideTransition(slideBus);
    const archiveText = new ArchiveText(slideBus);
    window.SetUpArchiveText = () => archiveText.setup();

    new Sitemap();
    const archiveRefresh = new ArchiveRefresh();
    const getPage = () => document.body.getAttribute('data-timeline-page') || '';
    if (getPage()) {
        const router = new TimelineRouter({
            onSelectId: (id, options) => {
                if (options?.isInitial) {
                    archiveRefresh.setActiveArchiveById(id);
                } else {
                    archiveRefresh.selectArchiveById(id);
                }
            },
            getPage,
        });
        router.init();
        archiveRefresh.setRouter(router);
    }
    new JoinUs();
    new TimelineToggle();
    new NavInfo();
    if (document.body.classList.contains('memory')) {
        const memoryBus = new EventBus();
        new MemoryViz(memoryBus);
        new ViewMemoryPanel(memoryBus);
        new AddMemoryPanel(slideBus);
    }
    // new InitNav();
});
