
import { TILE_SIZE } from "../core/config";
import { RESOURCE_REGISTRY } from "../world/resourceRegistry";
import { Agent } from "../entities/humans/agent";
import { Grid } from "../world/grid";


export class Renderer {
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
private grid: Grid<string>;
    constructor(grid: Grid<string>) {
        this.canvas = document.getElementById("simulationCanvas") as HTMLCanvasElement;
        this.ctx = this.canvas.getContext("2d")!;
        this.grid = grid
    }

    renderGrid() {
        // Loop through every row and column of your grid dimensions
        for (let y = 0; y < this.grid.height; y++) {
            for (let x = 0; x < this.grid.width; x++) {
                
                // 1. Get the tile resource key (e.g., "grass", "stone")
                const tileKey = this.grid.get(x, y);

                // 2. Look up its color from your registry (fallback to pink/magenta if undefined so you spot bugs easily)
                const resource = RESOURCE_REGISTRY[tileKey as keyof typeof RESOURCE_REGISTRY];
                const color = resource ? resource.color : "#ff00ff";

                // 3. Paint the tile square on the canvas
                this.ctx.fillStyle = color;
                this.ctx.fillRect(
                    x * TILE_SIZE, 
                    y * TILE_SIZE, 
                    TILE_SIZE, 
                    TILE_SIZE
                );
            }
        }
    }

// In src/rendering/renderer.ts
public renderAgents(agents: Agent[]) {
    agents.forEach(agent => {
        this.ctx.fillStyle = "#000000";
        this.ctx.fillRect(agent.x * TILE_SIZE, agent.y * TILE_SIZE, TILE_SIZE - 2, TILE_SIZE - 2);
    });
}

    }
