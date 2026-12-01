// ===============================================
// * 1. STARTUP
// ===============================================

import { Simulation } from "../simulation/simulation";
import {
  STARTING_AGENT_COUNT,
  TICK_INTERVAL_MS,
  MAP_WIDTH,
  MAP_HEIGHT,
  TILE_WIDTH,
  TILE_SIZE,
  TILE_HEIGHT,
  AGENT_STARTING_ENERGY,
} from "./config";
import { Agent } from "../entities/humans/agent";
import { Grid } from "../world/grid";
import { Renderer } from "../rendering/renderer";

console.log("DEBUG LOG; GAME IS RUNNING #1");

const grid = new Grid<string>(
  MAP_WIDTH / TILE_SIZE,
  MAP_HEIGHT / TILE_HEIGHT,
  "grass",
);
export const sim = new Simulation(grid);

for (let i = 0; i < STARTING_AGENT_COUNT; i++) {
  const startPos = randomizeAgentStartPositions();
  // Pass the randomized coordinates into your Agent constructor
  const newAgent = new Agent(
    startPos.x,
    startPos.y,
    startPos.vx,
    startPos.vy,
    AGENT_STARTING_ENERGY,
    grid,
  );
  sim.agents.push(newAgent);
}

setInterval(() => {
  sim.tick();
  // renderer.draw(sim.getState()); // Uncomment once renderer is ready
}, TICK_INTERVAL_MS);

// ===============================================
// * 2. CORE FUNCTIONS
// ===============================================

// Interfaces use colons (:) and don't take default values
interface rASPReturnContract {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function randomizeAgentStartPositions(): rASPReturnContract {
  return {
    // Object literals use colons (:) instead of equals (=)
    x: Math.floor(Math.random() * (MAP_WIDTH / TILE_WIDTH)),
    y: Math.floor(Math.random() * (MAP_HEIGHT / TILE_WIDTH)),
    vx: 0,
    vy: 0,
  };
}
export const renderer = new Renderer(grid);

function RAFGameLoop() {
  renderer.renderGrid();
  renderer.renderAgents(sim.agents);
  requestAnimationFrame(RAFGameLoop);
}
requestAnimationFrame(RAFGameLoop);
