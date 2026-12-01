export class Grid<T = any> {
    public width: number;
    public height: number;
    public cells: T[];

    constructor(width: number, height: number, initialValue: T) {
        this.width = width;
        this.height = height;
        // Allocates a single contiguous block of memory for performance
        this.cells = new Array(width * height).fill(initialValue);
    }

    // Converts 2D coordinates (x, y) into a 1D array index
    private getIndex(x: number, y: number): number {
        return y * this.width + x;
    }

    // Check if coordinates are inside bounds
    public isValid(x: number, y: number): boolean {
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
    }

    // Get item at coordinates
    public get(x: number, y: number): T | null {
        if (!this.isValid(x, y)) return null;
        return this.cells[this.getIndex(x, y)];
    }

    // Set item at coordinates
    public set(x: number, y: number, value: T): void {
        if (this.isValid(x, y)) {
            this.cells[this.getIndex(x, y)] = value;
        }
    }
}