export interface Resource {
    name: string;
    color: string;          // What color it paints on the canvas
    isPassable: boolean;    // Can agents walk through it, or is it a wall/obstacle?
    speedMult?: number // Only needed if its passable
    energyGiven?: number;   // Optional: only needed if agents can eat it (like food)
}

export const RESOURCE_REGISTRY = {
    grass: {
        name: "Grass",
        color: "#2e8b57",
        isPassable: true,
    },

    stone: {
        name: "Stone",
        color: "#7f8c8d",
        isPassable: false, // Agents will collide with this and can't walk through it
    },

    apple: {
        name: "Apple",
        color: "#e74c3c",
        isPassable: true,
        energyGiven: 20    // Restores agent energy when harvested
    }
} as const satisfies Record<string, Resource>;