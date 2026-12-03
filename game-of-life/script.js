// Game of Life - Initial Script
// This file will contain the game logic in future iterations

console.log('Game of Life project initialized');

// Update timestamp in footer
function updateTimestamp() {
    const now = new Date();
    const timestampElement = document.getElementById('timestamp');
    if (timestampElement) {
        const formattedTime = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZoneName: 'short'
        });
        timestampElement.textContent = `Page loaded: ${formattedTime}`;
    }
}

// Add click handlers for buttons (disabled for now)
function setupButtonListeners() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            if (!button.disabled) {
                console.log(`Button clicked: ${button.textContent.trim()}`);
            }
        });
    });
}

// Create a 2D boolean grid with all cells dead (false)
function createGrid(width, height) {
    const grid = [];
    for (let y = 0; y < height; y++) {
        const row = [];
        for (let x = 0; x < width; x++) {
            row.push(false);
        }
        grid.push(row);
    }
    return grid;
}

// Count live neighbors for cell at (x, y) with edge handling
function countNeighbors(grid, x, y) {
    const height = grid.length;
    const width = height > 0 ? grid[0].length : 0;
    let count = 0;
    
    // Check all 8 neighboring positions
    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            // Skip the cell itself
            if (dx === 0 && dy === 0) continue;
            
            const nx = x + dx;
            const ny = y + dy;
            
            // Check bounds
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                if (grid[ny][nx]) {
                    count++;
                }
            }
        }
    }
    return count;
}

// Compute next generation using Conway's rules (immutable)
function nextGeneration(grid) {
    const height = grid.length;
    const width = height > 0 ? grid[0].length : 0;
    const newGrid = createGrid(width, height);
    
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const neighbors = countNeighbors(grid, x, y);
            const isAlive = grid[y][x];
            
            // Conway's rules
            if (isAlive) {
                // Survival: 2 or 3 neighbors
                newGrid[y][x] = neighbors === 2 || neighbors === 3;
            } else {
                // Birth: exactly 3 neighbors
                newGrid[y][x] = neighbors === 3;
            }
        }
    }
    return newGrid;
}

// Initialize the application
function init() {
    console.log('Initializing Game of Life application');
    updateTimestamp();
    setupButtonListeners();
    
    // Display a welcome message in console
    console.log(`
    ====================================
    Conway's Game of Life - Project Setup
    ====================================
    Task ID: SAMPLE-001
    Status: Project structure complete
    Next: Implement game logic and UI
    ====================================
    `);
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for testing (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateTimestamp,
        createGrid,
        countNeighbors,
        nextGeneration,
        init
    };
}