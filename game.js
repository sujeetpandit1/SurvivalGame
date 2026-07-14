class GameEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.lastTime = 0;

        // State Store
        this.entities = new Map();
        this.localPlayerId = null;

        // Core Systems Initialization
        this.events = new EventBridge();
        this.ui = new UIManager(this);

        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        requestAnimationFrame((timestamp) => this.loop(timestamp));
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    spawnEntity(id, type, x, y, customProperties = {}) {
        const baseEntity = {
            id,
            type,
            x,
            y,
            health: 100,
            resources: { wood: 0, stone: 0 },
            ...customProperties
        };
        this.entities.set(id, baseEntity);
    }

    update(dt) {
        // Run updates across all stored entities
        this.entities.forEach(entity => {
            if (entity.type === 'resource_node') {
                // Procedural ambient effect animation 
                entity.pulse = (entity.pulse || 0) + dt * 2;
            }
        });
    }

    render() {
        // Clear frame buffer
        this.ctx.fillStyle = '#1e1e1e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawGrid();

        // Render Entities sequentially
        this.entities.forEach(entity => {
            if (entity.type === 'player') {
                this.ctx.fillStyle = '#3498db';
                this.ctx.beginPath();
                this.ctx.arc(entity.x, entity.y, 24, 0, Math.PI * 2);
                this.ctx.fill();
            } else if (entity.type === 'resource_node') {
                const radiusOffset = Math.sin(entity.pulse || 0) * 2;
                this.ctx.fillStyle = '#f1c40f';
                this.ctx.beginPath();
                this.ctx.arc(entity.x, entity.y, 16 + radiusOffset, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });

        // Layer interface elements over objects
        this.ui.draw(this.ctx);
    }

    drawGrid() {
        const size = 64;
        this.ctx.strokeStyle = '#2d2d2d';
        this.ctx.lineWidth = 1;

        for (let x = 0; x < this.canvas.width; x += size) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        for (let y = 0; y < this.canvas.height; y += size) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }

    loop(timestamp) {
        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.update(dt);
        this.render();

        requestAnimationFrame((ts) => this.loop(ts));
    }
}