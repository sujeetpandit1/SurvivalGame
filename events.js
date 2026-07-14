class EventBridge {
    constructor() {
        this.listeners = new Map();
    }

    /**
     * Subscribe to a specific system event
     */
    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    /**
     * Package and emit data uniformly across the engine
     */
    emit(event, payload) {
        if (!this.listeners.has(event)) return;

        const standardizedPacket = {
            header: event,
            timestamp: performance.now(),
            payload: payload
        };

        this.listeners.get(event).forEach(callback => callback(standardizedPacket));
    }
}