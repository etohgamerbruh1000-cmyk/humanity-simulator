export class Simulation {
    public tickCount: number = 0;
    public tickSpeedMultiplier: number = 1;
    public grid: Grid;
    public agents: Agent[] = [];

    private lastTickTime: number = performance.now()
    constructor(grid: Grid) {
        this.grid = grid;
    }

    public tick() {
        const currentTime = performance.now()
const deltaTime = (currentTime - this.lastTickTime) / 1000

        this.lastTickTime = currentTime;


               this.tickCount++;


                this.agents.forEach(agent => {
            // calculate DT

            agent.update(deltaTime);
        });

 
    }
}