// Orchestrate runtime setup
const engine = new GameEngine('gameViewport');

// Bootstrap map entities
engine.localPlayerId = 'survivor_client';
engine.spawnEntity(engine.localPlayerId, 'player', window.innerWidth / 2, window.innerHeight / 2);

// Spawn distinct resource nodes across the canvas map
engine.spawnEntity('node_01', 'resource_node', 300, 250);
engine.spawnEntity('node_02', 'resource_node', window.innerWidth - 300, window.innerHeight - 250);
engine.spawnEntity('node_03', 'resource_node', 400, window.innerHeight - 200);

// Capture Hardware Inputs
window.addEventListener('keydown', (e) => {
    engine.events.emit('player_movement', { key: e.key.toLowerCase() });
});

// Helper function to check proximity between two objects
function getDistance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

// Bind Event Responses
engine.events.on('player_movement', (packet) => {
    const player = engine.entities.get(engine.localPlayerId);
    if (!player) return;

    const moveDelta = 16;
    switch(packet.payload.key) {
        case 'w': case 'arrowup':    player.y -= moveDelta; break;
        case 's': case 'arrowdown':  player.y += moveDelta; break;
        case 'a': case 'arrowleft':  player.x -= moveDelta; break;
        case 'd': case 'arrowright': player.x += moveDelta; break;
    }

    // --- GAMEPLAY MECHANIC: Harvest nodes on contact ---
    engine.entities.forEach((entity) => {
        if (entity.type === 'resource_node') {
            // Player radius (24) + Node base radius (16) = 40 pixels for contact
            const distance = getDistance(player.x, player.y, entity.x, entity.y);
            
            if (distance < 40) {
                // Add resources to the player container
                player.resources.wood += 10;
                player.resources.stone += 5;
                
                // Relocate the node randomly to simulate respawning elsewhere
                entity.x = Math.random() * (window.innerWidth - 100) + 50;
                entity.y = Math.random() * (window.innerHeight - 100) + 50;
            }
        }
    });
});