import { AllDirections } from "../../types";




export class Agent {
    public x: number
    public y: number
    public vx: number
    public vy: number


    constructor(x: number, y: number, vx: number, vy: number) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
    }

    // * MAIN FUNCTION

    getSpeedMultiplierAt(x: number, y: number): number {
const tileX = Math.floor(x);
    const tileY = Math.floor(y);

    const tileResource = this.grid.get(tileX, tileY)
    const currentSpeedMult =  tileResource?.speedMultiplier ?? 1;
    return currentSpeedMult
    }


    update(deltaTime: number) {
        this.x += this.vx * deltaTime * this.getSpeedMultiplierAt(this.x, this.y)
        this.y += this.vy * deltaTime * this.getSpeedMultiplierAt(this.x, this.y)
    }

    chooseADir(direction?: AllDirections) {
        if (direction) {
            if (direction === "up") {
                this.vx = 0; this.vy = -1; // Up
            } else if (direction === "down") {
                this.vx = 0; this.vy = 1;  // Down
            } else if (direction === "left") {
                this.vx = -1; this.vy = 0; // Left
            } else if (direction === "right") {
                this.vx = 1; this.vy = 0;  // Right
            }
        } else {
            // Generates 0, 1, 2, or 3 safely
            const roll = Math.floor(Math.random() * 4);

            if (roll === 0) {
                this.vx = 0; this.vy = -1; // Up
            } else if (roll === 1) {
                this.vx = 0; this.vy = 1;  // Down
            } else if (roll === 2) {
                this.vx = -1; this.vy = 0; // Left
            } else if (roll === 3) {
                this.vx = 1; this.vy = 0;  // Right
            }
        }
    }

// Checks if this agent's box overlaps with another target box (like an obstacle, food, or another agent)
    checkCollision(targetX: number, targetY: number, targetSize: number = 1, agentSize: number = 1): boolean {
        // AABB box overlap formula
        return (
            this.x < targetX + targetSize &&
            this.x + agentSize > targetX &&
            this.y < targetY + targetSize &&
            this.y + agentSize > targetY
        );
    }

    
}
