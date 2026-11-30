export interface SimulationState {
  tickCount: number;
  tickSpeedMultiplier: number; // (x)
  grid: Grid;
  agents: Agent[];
}

export const simulationState = {

  tickCount: 0,
  tickSpeedMultiplier: 1, // (x)
  grid: {} as Grid, // Placeholder: replace with your initialized Grid
  agents: [],
} satisfies SimulationState;

export class Simulation {

public tick() {
    simulationState.tickCount++
    simualtionState.agents.forEach(agent => {
        agent.update(simulationsSTate.grid)
    })
}
}