// Test file for Game of Life project
const { updateTimestamp, createGrid, countNeighbors, nextGeneration } = require('../script.js');

describe('Game of Life utilities', () => {
  describe('updateTimestamp', () => {
    beforeEach(() => {
      // Mock DOM element
      document.body.innerHTML = '<div id="timestamp"></div>';
    });

    it('should update timestamp element if it exists', () => {
      const timestampElement = document.getElementById('timestamp');
      updateTimestamp();
      expect(timestampElement.textContent).toContain('Page loaded:');
    });

    it('should not throw error if timestamp element does not exist', () => {
      document.body.innerHTML = '';
      expect(() => updateTimestamp()).not.toThrow();
    });
  });

  describe('createGrid', () => {
    it('should create a grid with correct dimensions', () => {
      const grid = createGrid(3, 4);
      expect(grid).toHaveLength(4); // height
      expect(grid[0]).toHaveLength(3); // width
      expect(grid[1]).toHaveLength(3);
      expect(grid[2]).toHaveLength(3);
      expect(grid[3]).toHaveLength(3);
    });

    it('should initialize all cells as dead (false)', () => {
      const grid = createGrid(2, 2);
      expect(grid[0][0]).toBe(false);
      expect(grid[0][1]).toBe(false);
      expect(grid[1][0]).toBe(false);
      expect(grid[1][1]).toBe(false);
    });

    it('should handle 1x1 grid', () => {
      const grid = createGrid(1, 1);
      expect(grid).toHaveLength(1);
      expect(grid[0]).toHaveLength(1);
      expect(grid[0][0]).toBe(false);
    });

    it('should handle zero dimensions (empty grid)', () => {
      const grid = createGrid(0, 0);
      expect(grid).toHaveLength(0);
    });
  });

  describe('countNeighbors', () => {
    // Test grid: 3x3 with center alive
    const grid3x3 = [
      [false, false, false],
      [false, true,  false],
      [false, false, false]
    ];

    it('should count 0 neighbors for isolated cell', () => {
      expect(countNeighbors(grid3x3, 1, 1)).toBe(0);
    });

    it('should count neighbors in all 8 directions', () => {
      const grid = [
        [true,  true,  true],
        [true,  false, true],
        [true,  true,  true]
      ];
      expect(countNeighbors(grid, 1, 1)).toBe(8);
    });

    it('should handle edges (fewer neighbors)', () => {
      // Top-left corner
      expect(countNeighbors(grid3x3, 0, 0)).toBe(1); // only cell (1,1) is alive
      // Top edge
      expect(countNeighbors(grid3x3, 1, 0)).toBe(1);
      // Right edge
      expect(countNeighbors(grid3x3, 2, 1)).toBe(1);
    });

    it('should count diagonal neighbors', () => {
      const grid = [
        [true,  false, false],
        [false, false, false],
        [false, false, true]
      ];
      expect(countNeighbors(grid, 1, 1)).toBe(2); // both diagonals
    });

    it('should handle 1x1 grid (no neighbors)', () => {
      const grid = [[true]];
      expect(countNeighbors(grid, 0, 0)).toBe(0);
    });

    it('should handle empty grid', () => {
      const grid = [];
      expect(countNeighbors(grid, 0, 0)).toBe(0);
    });
  });

  describe('nextGeneration', () => {
    it('should create a new grid (immutable)', () => {
      const grid = createGrid(3, 3);
      const next = nextGeneration(grid);
      expect(next).not.toBe(grid); // different reference
      expect(next).toHaveLength(3);
      expect(next[0]).toHaveLength(3);
    });

    it('should apply underpopulation rule (live cell with <2 neighbors dies)', () => {
      // Single live cell in center
      const grid = [
        [false, false, false],
        [false, true,  false],
        [false, false, false]
      ];
      const next = nextGeneration(grid);
      expect(next[1][1]).toBe(false); // dies
    });

    it('should apply survival rule (live cell with 2 or 3 neighbors lives)', () => {
      // Block pattern (2x2 alive) - each cell has 3 neighbors
      const grid = [
        [true,  true],
        [true,  true]
      ];
      const next = nextGeneration(grid);
      expect(next[0][0]).toBe(true);
      expect(next[0][1]).toBe(true);
      expect(next[1][0]).toBe(true);
      expect(next[1][1]).toBe(true);
    });

    it('should apply overpopulation rule (live cell with >3 neighbors dies)', () => {
      // Center cell with 4 neighbors
      const grid = [
        [true,  true,  true],
        [true,  true,  false],
        [false, false, false]
      ];
      const next = nextGeneration(grid);
      expect(next[1][1]).toBe(false); // dies (4 neighbors)
    });

    it('should apply birth rule (dead cell with exactly 3 neighbors becomes alive)', () => {
      // Blinker pattern vertical -> horizontal
      const grid = [
        [false, true, false],
        [false, true, false],
        [false, true, false]
      ];
      const next = nextGeneration(grid);
      // Should become horizontal line
      expect(next[1][0]).toBe(true);
      expect(next[1][1]).toBe(true);
      expect(next[1][2]).toBe(true);
    });

    it('should handle all dead grid (stays dead)', () => {
      const grid = createGrid(5, 5);
      const next = nextGeneration(grid);
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          expect(next[y][x]).toBe(false);
        }
      }
    });

    it('should handle 1x1 grid (always dies)', () => {
      const grid = [[true]];
      const next = nextGeneration(grid);
      expect(next[0][0]).toBe(false);
    });

    it('should handle empty grid', () => {
      const grid = [];
      const next = nextGeneration(grid);
      expect(next).toEqual([]);
    });
  });

  describe('Edge case tests (Acceptance Criteria)', () => {
    it('should handle borders correctly', () => {
      const grid = createGrid(5, 5);
      // Set top row alive
      for (let x = 0; x < 5; x++) {
        grid[0][x] = true;
      }
      const next = nextGeneration(grid);
      // Corner cell (0,0) has only 1 live neighbor (right) → dies (underpopulation)
      expect(next[0][0]).toBe(false);
      // Edge cell (0,2) has 2 live neighbors (left and right) → survives
      expect(next[0][2]).toBe(true);
      // Edge cell (0,4) has only 1 live neighbor (left) → dies
      expect(next[0][4]).toBe(false);
    });

    it('should handle corners correctly', () => {
      const grid = createGrid(3, 3);
      grid[0][0] = true; // top-left corner
      const next = nextGeneration(grid);
      expect(next[0][0]).toBe(false); // dies (only 0 neighbors)
    });

    it('should maintain grid dimensions', () => {
      const grid = createGrid(7, 4);
      const next = nextGeneration(grid);
      expect(next).toHaveLength(4);
      expect(next[0]).toHaveLength(7);
    });
  });
});