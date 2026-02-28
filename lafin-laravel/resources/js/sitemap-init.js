/**
 * Copy for each sitemap node: key = nodeId, value = { title, description, goto? } for the info-box.
 * goto = route path to navigate to on double-tap (or null for no navigation).
 */
export const SITEMAP_COPY = {
    programs: {
        title: 'Our Programs',
        description: 'Lafin programs are spearheaded by board members, and aim to explore "narrautonomy", the autonomous narrative that escapes its own scaffolding.',
        goto: null,
    },
    link: {
        title: 'Links -> Leaks',
        description: 'Narrautonomy is never singular. Fiction is fragmentary. Both begin to leak when embodied. Lafin is at times a collection of puddles.',
        goto: null,
    },
    us: {
        title: 'Us',
        description: 'Our board of directors is tight knit and loosely woven. A quick overview of our current board structure can be found here.',
        goto: '/board',
    },
    fiction: {
        title: 'Fictions',
        description: "We operate under the premise that fiction is not a category, but a practice. We are, at most, almost entirely fictional, and we do not mean fake.",
        goto: '/fiction',
    },
    research: {
        title: 'Research',
        description: "Lafin experiments with impossible and poetic research practices. We explore the narratives that frame inquiry.",
        goto: '/research',
    },
    secret: {
        title: 'Secret Research',
        description: 'What hides some thoughts from their thinkers? Half of our research happens in the dark.',
        goto: '/research',
    },
    open: {
        title: 'Open Research',
        description: 'Dinner parties, carefully selected strangers, recipes created for research through poetry and ritual. Our research explores shared fictions, private dreams, and the warm texture of their shared bread.',
        goto: null,
    },
    residency: {
        title: 'Residency Program',
        description: "Lafin's residency program aims to stimulate the creation of works that engage with their own narratives, fictions, and the residency context itself--which is a room within a room, a space in someone's home, an impossible space that we might share.",
        goto: '/residency',
    },
    lecture: {
        title: 'Lecture Hall',
        description: "Lafin's thoughts are scattered, circuitous, branching, and self-effacing. A virtual podium in a hall of podiums. We keep a space for silence.",
        goto: null,
    },
    other: {
        title: 'Other Directions',
        description: "Lafin writes direction in the water, prints maps on tissue paper, and has an open-window/closed-door policy. Not every outsider is an intruder.",
        goto: null,
    },
    who: {
        title: 'Who we are',
        description: 'We are a collection of people, ideas and gestures--that are, for the most part, entirely fictional. We live with the possibilities and impossibilities that echo through our narrautonomies and our calls for you to join us.',
        goto: '/history',
    },
    archives: {
        title: 'Residency Archives',
        description: "As Lafin's residency program persists and mutates, Lafin collects archives of residents and their work. A restoration methodology is currently being articulated, for the truthful restoration of our fictional archives.",
        goto: '/residency',
    },
    press: {
        title: 'The Lafin Press',
        description: 'Expensive papers, scratch-and-sniff inks, hand cut-outs and short runs, Lafin sporadically publishes projects we find intriguing. Our books are impossible. We publish like some give CPR, without the medical training, mouthing out "staying alive".',
        goto: '/presses',
    },
    show: {
        title: 'Current Show',
        description: "Lafin's current show is viewable, if you can find it. It is not online.",
        goto: null,
    },
    info: {
        title: 'Information for Visitors',
        description: "In 1998, M. Beauregard hid the gallery under a rock, in the Halifax Public Gardens. When he forgot which rock, he had to rebuild the gallery from scratch. There have been many iterations, but that rock has yet to be found.",
        goto: null,
    },
    map: {
        title: 'Gallery Map',
        description: 'As our gallery travels and may be hard to find, we collect maps of its internal spaces. Maps in need of maps, beckoning each other inward.',
        goto: null,
    },
    gallery: {
        title: 'Gallery',
        description: 'The gallery is a non-traditional space, and changes according to its director. It tends to travel, and has been housed in wallets, hats, handbags, and travel mugs.',
        goto: '/gallery',
    },
    contact: {
        title: 'Contact',
        description: 'Lafin has one email address. Write to us, and we will send it to you.',
        goto: null,
    },
    memory: {
        title: 'Memory Archives',
        description: 'In 1979, F. Mayfield and S. Ruggenbaum created a folder that was sent to each board member. The folder included: instructions, an atypical cadastral map drawn on tracing paper, and an accompanying text that read like a screenplay and was to be torn as per the instructions. We have not been able to find any surviving copies of the accompanying text. But the memory of this moment persists. We collect and restore our memories and yours.',
        goto: '/memory',
    },
    education: {
        title: 'Education Wing',
        description: "Lafin's education wing is away educating itself. Its curriculum is forever provisory. We foster fiction as a shared space for learning through exploration. In our graduate program, students pretend through the narratives they develop together.",
        goto: '/academics',
    },
    liberal: {
        title: 'Liberal',
        description: "Liberally speaking, what's in excess?",
        goto: null,
    },
    arts: {
        title: 'Arts',
        description: "What's \"Arts\"?.",
        goto: null,
    },
    institute: {
        title: 'Institute',
        description: "What's in an institute?",
        goto: null,
    },
    narrative: {
        title: 'Narrative',
        description: "What's in narrative?",
        goto: null,
    },
};

/**
 * Sitemap: finds .lafin-sitemap and its SVG, sets up delegated pointerup and mouseover on .hitbox.
 * Click or tap on a node with goto navigates to that route; hover/over updates the info-box.
 */
export class Sitemap {
    constructor() {
        const container = document.querySelector('.lafin-sitemap');
        const svg = container?.querySelector('svg');
        if (!svg) return;

        this.root = svg;
        this.container = container;
        this.infoBoxTitle = container?.querySelector('.info-box-title');
        this.infoBoxContent = container?.querySelector('[data-cell="info-box"]');

        this._boundPointerUp = this._handlePointerUp.bind(this);
        this._boundHandleMouseOver = this._handleMouseOver.bind(this);
        this.root.addEventListener('pointerup', this._boundPointerUp);
        this.root.addEventListener('mouseover', this._boundHandleMouseOver);
    }

    _updateInfoBox(nodeId) {
        const copy = SITEMAP_COPY[nodeId];
        if (!copy) return;
        if (this.infoBoxTitle) this.infoBoxTitle.textContent = copy.title;
        if (this.infoBoxContent) this.infoBoxContent.textContent = copy.description;
    }

    _getNodeFromEvent(e) {
        const hitbox = e.target.closest('.hitbox');
        if (!hitbox) return null;
        const node = hitbox.closest('.node');
        if (!node) return null;
        const nodeId = (node.id || '').replace(/_node$/, '');
        return { node, nodeId };
    }

    _handlePointerUp(e) {
        const result = this._getNodeFromEvent(e);
        if (!result) return;

        const { nodeId } = result;
        const copy = SITEMAP_COPY[nodeId];
        this._updateInfoBox(nodeId);

        if (copy?.goto) {
            window.location.assign(copy.goto);
        }
    }

    _handleMouseOver(e) {
        const result = this._getNodeFromEvent(e);
        if (result) this._updateInfoBox(result.nodeId);
    }

    destroy() {
        if (!this.root) return;
        this.root.removeEventListener('pointerup', this._boundPointerUp);
        this.root.removeEventListener('mouseover', this._boundHandleMouseOver);
    }
}
