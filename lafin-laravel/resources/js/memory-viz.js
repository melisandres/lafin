/**
 * D3-based visualization for the Memory Archives page.
 * Expects global `d3` (loaded from CDN on the memory page).
 */
export class MemoryViz {
    /**
     * @param {import('./event-bus.js').EventBus} [bus] - Event bus for selection events (used in step 2)
     */
    constructor(bus) {
        this.container = document.getElementById('memory-viz');
        this.bus = bus ?? null;
        this.svg = null;
        /** @type {{ x: number, y: number }} */
        this.panTransform = { x: 0, y: 0 };
        /** @type {string|null} */
        this.focusedId = null;
        /** @type {Array<{ id: string, x: number, y: number, r: number, selected?: boolean }>|null} */
        this.data = null;
        this.init();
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

            /* Clamp saved pan to current extent so resize doesn't leave invalid state */
            const maxPanX = w * 0.8;
            const maxPanY = h * 0.8;
            this.panTransform.x = Math.max(-maxPanX, Math.min(maxPanX, this.panTransform.x));
            this.panTransform.y = Math.max(-maxPanY, Math.min(maxPanY, this.panTransform.y));

            if (this.svg) this.svg.remove();
            this.svg = d3
                .select(this.container)
                .append('svg')
                .attr('width', '100%')
                .attr('height', '100%')
                .attr('viewBox', [0, 0, w, h])
                .attr('preserveAspectRatio', 'xMidYMid meet');

            const g = this.svg
                .append('g')
                .attr('class', 'memory-viz__pan')
                .attr(
                    'transform',
                    `translate(${this.panTransform.x},${this.panTransform.y})`
                );

            /* Full-size rect so dragging on empty space pans the viz */
            g.append('rect')
                .attr('width', w)
                .attr('height', h)
                .attr('fill', 'none')
                .attr('pointer-events', 'all')
                .style('cursor', 'grab');

            const n = 50;
            if (!this.data) {
                this.data = d3.range(n).map((i) => ({
                    id: `memory-${i}`,
                    x: Math.random() * w,
                    y: Math.random() * h,
                    r: 2 + Math.random() * 5,
                    selected: false,
                }));
            }
            const data = this.data;

            // Visual circles (small stars)
            const circles = g
                .selectAll('circle.memory-viz__dot')
                .data(data)
                .join('circle')
                .attr('class', 'memory-viz__dot')
                .attr('cx', (d) => d.x)
                .attr('cy', (d) => d.y)
                .attr('r', (d) => d.r)
                .attr('fill', (d) =>
                    d.selected
                        ? 'var(--memory-selected-fill, rgba(0,0,0,0.4))'
                        : 'rgba(0,0,0,0.12)'
                )
                .attr('stroke', (d) =>
                    d.selected
                        ? 'var(--memory-selected-stroke, rgba(0,0,0,0.7))'
                        : 'rgba(0,0,0,0.25)'
                )
                .attr('stroke-width', (d) => (d.selected ? 2 : 1))
                .classed('selected', (d) => !!d.selected)
                .classed('focused', (d) => d.id === this.focusedId)
                // Let the hit area handle pointer events
                .style('pointer-events', 'none');

            // Larger invisible hit areas to make stars easier to tap/click
            const hitAreas = g
                .selectAll('circle.memory-viz__hit')
                .data(data)
                .join('circle')
                .attr('class', 'memory-viz__hit')
                .attr('cx', (d) => d.x)
                .attr('cy', (d) => d.y)
                .attr('r', (d) => d.r + 6) // hit radius larger than visual radius
                .attr('fill', 'transparent')
                .style('cursor', 'pointer');

            hitAreas.on('click', (event, d) => {
                event.stopPropagation();
                d.selected = !d.selected;

                // Update visual styling based on new selection state
                circles
                    .filter((c) => c.id === d.id)
                    .attr('fill', (c) =>
                        c.selected
                            ? 'var(--memory-selected-fill, rgba(0,0,0,0.4))'
                            : 'rgba(0,0,0,0.12)'
                    )
                    .attr('stroke', (c) =>
                        c.selected
                            ? 'var(--memory-selected-stroke, rgba(0,0,0,0.7))'
                            : 'rgba(0,0,0,0.25)'
                    )
                    .attr('stroke-width', (c) => (c.selected ? 2 : 1))
                    .classed('selected', (c) => !!c.selected);

                if (this.bus) {
                    this.bus.emit(
                        d.selected ? 'memory:selected' : 'memory:deselected',
                        { id: d.id, ...d }
                    );
                    if (d.selected) {
                        this.bus.emit('memory:card-focused', { id: d.id });
                    } else if (d.id === this.focusedId) {
                        this.bus.emit('memory:card-focused', { id: null });
                    }
                }
            });

            const zoom = d3
                .zoom()
                .scaleExtent([1, 1])
                .constrain((transform, extent, translateExtent) => {
                    const tx = Math.max(-maxPanX, Math.min(maxPanX, transform.x));
                    const ty = Math.max(-maxPanY, Math.min(maxPanY, transform.y));
                    return d3.zoomIdentity.translate(tx, ty).scale(transform.k);
                })
                .on('zoom', (event) => {
                    this.panTransform = { x: event.transform.x, y: event.transform.y };
                    g.attr('transform', event.transform);
                });

            this.svg.call(zoom).call(zoom.transform, d3.zoomIdentity.translate(this.panTransform.x, this.panTransform.y));

            this.svg.select('.memory-viz__pan rect').on('mousedown', function () {
                d3.select(this).style('cursor', 'grabbing');
            });
            this.svg.on('mouseup mouseleave', () => {
                this.svg?.select('.memory-viz__pan rect').style('cursor', 'grab');
            });
        };

        const runDraw = () => {
            draw();
            if (!this._resizeObserver) {
                this._resizeObserver = new ResizeObserver(() => draw());
                this._resizeObserver.observe(this.container);
            }
        };

        if (this.bus) {
            this.bus.subscribe('memory:card-focused', (payload) => {
                this.focusedId = payload.id ?? null;
                if (this.svg) {
                    this.svg.selectAll('circle.memory-viz__dot').classed('focused', (d) => d.id === this.focusedId);
                }
            });
        }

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
