class UIManager {
    constructor(gameInstance) {
        this.game = gameInstance;
    }

    /**
     * Render HUD elements overlaying entity spaces
     */
    draw(ctx) {
        const player = this.game.entities.get(this.game.localPlayerId);
        if (!player) return;

        // Draw Resource HUD Card
        ctx.fillStyle = 'rgba(30, 30, 30, 0.85)';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 2;
        ctx.fillRect(20, 20, 260, 110);
        ctx.strokeRect(20, 20, 260, 110);

        // Render Stats Text
        ctx.fillStyle = '#ffffff';
        ctx.font = '14px "Courier New", monospace';
        ctx.fillText(`ID: ${player.id}`, 35, 45);
        ctx.fillText(`Wood: ${player.resources.wood}`, 35, 70);
        ctx.fillText(`Stone: ${player.resources.stone}`, 35, 95);

        // Draw Health Bar
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(35, 110, 230, 8);
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(35, 110, 230 * (player.health / 100), 8);
    }
}