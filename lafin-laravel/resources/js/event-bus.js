/**
 * Simple event bus for decoupled pub/sub (e.g. memory viz ↔ memory panel).
 * OOP: one instance per channel/scope (e.g. one for the memory page).
 */
export class EventBus {
    constructor() {
        /** @type {Map<string, Array<(payload: any) => void>>} */
        this._listeners = new Map();
    }

    /**
     * Subscribe to an event.
     * @param {string} eventName
     * @param {(payload: any) => void} handler
     */
    subscribe(eventName, handler) {
        if (!this._listeners.has(eventName)) {
            this._listeners.set(eventName, []);
        }
        this._listeners.get(eventName).push(handler);
    }

    /**
     * Unsubscribe a handler from an event.
     * @param {string} eventName
     * @param {(payload: any) => void} handler
     */
    unsubscribe(eventName, handler) {
        const list = this._listeners.get(eventName);
        if (!list) return;
        const i = list.indexOf(handler);
        if (i !== -1) list.splice(i, 1);
    }

    /**
     * Emit an event; all subscribed handlers are called with payload.
     * @param {string} eventName
     * @param {any} [payload]
     */
    emit(eventName, payload) {
        const list = this._listeners.get(eventName);
        if (!list) return;
        list.forEach((fn) => {
            try {
                fn(payload);
            } catch (e) {
                console.error('[EventBus] handler error:', e);
            }
        });
    }
}
