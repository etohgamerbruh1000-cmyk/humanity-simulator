import {
  FOOD_SPAWN_AMOUNT,
  FOOD_SPAWN_RATE_TICKS,
  MAP_WIDTH,
  TILE_HEIGHT,
  TILE_SIZE,
  TILE_WIDTH,
} from "../core/config";
import { Grid } from "../world/grid";
import { Agent } from "../entities/humans/agent";

import { RESOURCE_REGISTRY } from "../world/resourceRegistry";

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

  pickRandomPosition(): { randomX: number; randomY: number } {
    const randomX = Math.floor(Math.random() * TILE_WIDTH);
    const randomY = Math.floor(Math.random() * TILE_HEIGHT);
    return { randomX, randomY };
  }

  public tick() {
    const currentTime = performance.now();
    const deltaTime = (currentTime - this.lastTickTime) / 1000;

    this.lastTickTime = currentTime;
    this.tickCount++;

    if (this.tickCount % FOOD_SPAWN_RATE_TICKS === 0) {
      for (let _ = 0; _ < FOOD_SPAWN_AMOUNT; _++) {
        const { randomX, randomY } = this.pickRandomPosition();
        this.grid.set(randomX, randomY, "apple");
      }
    }

    this.agents.forEach((agent) => {
      // Pass deltaTime to your agent update method
      agent.chooseADir();
      agent.energy--;

      agent.update(deltaTime);

      // 1. Convert agent float coordinates to integer grid coordinates
      const tileX = Math.floor(agent.x);
      const tileY = Math.floor(agent.y);

      // 1. Get the tile key from the grid
      const tileKey = this.grid.get(tileX, tileY);

      if (tileKey) {
        // 2. Look up the tile in your registry
        const resource =
          RESOURCE_REGISTRY[tileKey as keyof typeof RESOURCE_REGISTRY];

        // 3. Check if this resource gives energy (meaning it's food!)
        if (resource && "energyGiven" in resource) {
          agent.energy += resource.energyGiven;

          // Turn the food tile back into grass
          this.grid.set(tileX, tileY, "grass");
        }
      }
    });
  }
}
