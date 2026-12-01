import { MAP_WIDTH, TILE_SIZE } from "../core/config";
import { Grid } from "../world/grid";
import { Agent } from "../entities/humans/agent";

export class Simulation {
    public tickCount: number = 0;
    public tickSpeedMultiplier: number = 1;
    
    // Type this as your Grid class instance, using numbers (or resource IDs)
    public grid: Grid<string>;
    public agents: Agent[] = [];

    private lastTickTime: number = performance.now();

    // Constructor should accept the Grid class type
    constructor(grid: Grid<string>) {
        this.grid = grid;

    }

    public tick() {
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTickTime) / 1000;

        this.lastTickTime = currentTime;
        this.tickCount++;

        this.agents.forEach(agent => {
            // Pass deltaTime to your agent update method
            agent.chooseADir()
            agent.update(deltaTime);
            
        });
    }
}