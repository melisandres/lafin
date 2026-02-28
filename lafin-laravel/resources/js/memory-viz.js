/**
 * D3-based visualization for the Memory Archives page.
 * Expects global `d3` (loaded from CDN on the memory page).
 */
export class MemoryViz {
    /**
     * @param {HTMLElement} container - Element with id="memory-viz"
     */
    constructor(container) {
        this.container = container;
        this.svg = null;
        /** @type {Array<{ x: number, y: number, r: number, selected?: boolean }>|null} */
        this.data = null;
    }

    /**
     * Build and draw the visualization. Safe to call only when d3 is available.
     */
    init() {
        if (typeof d3 === 'undefined') return;
        if (!this.container) return;

        const draw = () => {
            const width = this.container.clientWidth || 800;
            const height = this.container.clientHeight || 400;
            const w = Math.max(width, 100);
            const h = Math.max(height, 100);

            if (this.svg) this.svg.remove();
            this.svg = d3
                .select(this.container)
                .append('svg')
                .attr('width', '100%')
                .attr('height', '100%')
                .attr('viewBox', [0, 0, w, h])
                .attr('preserveAspectRatio', 'xMidYMid meet');

            const n = 50;
            if (!this.data) {
                this.data = d3.range(n).map(() => ({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    r: 2 + Math.random() * 5,
                    selected: false,
                }));
            }
            const data = this.data;

            const circles = this.svg
                .selectAll('circle')
                .data(data)
                .join('circle')
                .attr('cx', (d) => d.x)
                .attr('cy', (d) => d.y)
                .attr('r', (d) => d.r)
                .attr('fill', (d) => (d.selected ? 'var(--memory-selected-fill, rgba(0,0,0,0.4))' : 'rgba(0,0,0,0.12)'))
                .attr('stroke', (d) => (d.selected ? 'var(--memory-selected-stroke, rgba(0,0,0,0.7))' : 'rgba(0,0,0,0.25)'))
                .attr('stroke-width', (d) => (d.selected ? 2 : 1))
                .classed('selected', (d) => !!d.selected)
                .style('cursor', 'pointer');

            circles.on('click', function (event, d) {
                event.stopPropagation();
                d.selected = !d.selected;
                d3.select(this).classed('selected', d.selected);
            });
        };

        const runDraw = () => {
            draw();
            if (!this._resizeObserver) {
                this._resizeObserver = new ResizeObserver(() => draw());
                this._resizeObserver.observe(this.container);
            }
        };

        requestAnimationFrame(runDraw);
    }

    /**
     * Optional: teardown (e.g. clear container) if the view is ever destroyed.
     */
    destroy() {
        if (this._resizeObserver && this.container) {
            this._resizeObserver.unobserve(this.container);
            this._resizeObserver = null;
        }
        if (this.svg) {
            this.svg.remove();
            this.svg = null;
        }
    }
}
