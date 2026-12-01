interface BaseResource {
    name: string;
    color: string;
}

interface PassableResource extends BaseResource {
    isPassable: true;
    speedMultiplier: number;      // Now required for passable tiles
    energyGiven?: number;
}

interface ImpassableResource extends BaseResource {
    isPassable: false;
}

export type Resource = PassableResource | ImpassableResource;


export const RESOURCE_REGISTRY = {
    grass: {
        name: "Grass",
        color: "#2e8b57",
        isPassable: true,
        speedMultiplier: 1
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
        speedMultiplier: 1,
        energyGiven: 20    // Restores agent energy when harvested
    }
} as const satisfies Record<string, Resource>;