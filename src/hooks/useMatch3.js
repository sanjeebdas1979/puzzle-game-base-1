import { useState, useEffect, useCallback } from 'react';

const GRID_SIZE = 8;
const CANDY_TYPES = 6;

export const useMatch3 = (onMatch) => {
  const [grid, setGrid] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(25);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize grid
  const initGrid = useCallback(() => {
    const newGrid = [];
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
      newGrid.push(Math.floor(Math.random() * CANDY_TYPES) + 1);
    }
    setGrid(newGrid);
    setScore(0);
    setMoves(25);
  }, []);

  useEffect(() => {
    initGrid();
  }, [initGrid]);

  // Check for matches
  const checkMatches = useCallback((currentGrid) => {
    const matches = new Set();
    
    // Horizontal
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE - 2; c++) {
        const i = r * GRID_SIZE + c;
        if (currentGrid[i] && currentGrid[i] === currentGrid[i+1] && currentGrid[i] === currentGrid[i+2]) {
          matches.add(i);
          matches.add(i + 1);
          matches.add(i + 2);
        }
      }
    }

    // Vertical
    for (let c = 0; c < GRID_SIZE; c++) {
      for (let r = 0; r < GRID_SIZE - 2; r++) {
        const i = r * GRID_SIZE + c;
        const i1 = (r + 1) * GRID_SIZE + c;
        const i2 = (r + 2) * GRID_SIZE + c;
        if (currentGrid[i] && currentGrid[i] === currentGrid[i1] && currentGrid[i] === currentGrid[i2]) {
          matches.add(i);
          matches.add(i1);
          matches.add(i2);
        }
      }
    }

    return Array.from(matches);
  }, []);

  // Process matches and gravity
  const processBoard = useCallback(async () => {
    setIsProcessing(true);
    let currentGrid = [...grid];
    let totalMatches = 0;

    const resolve = async () => {
      const matchIndices = checkMatches(currentGrid);
      if (matchIndices.length === 0) return;

      totalMatches += matchIndices.length;
      
      // Clear matches
      matchIndices.forEach(idx => currentGrid[idx] = 0);
      setGrid([...currentGrid]);
      await new Promise(r => setTimeout(r, 300));

      // Gravity
      for (let c = 0; c < GRID_SIZE; c++) {
        let emptySpot = (GRID_SIZE - 1) * GRID_SIZE + c;
        for (let r = GRID_SIZE - 1; r >= 0; r--) {
          const i = r * GRID_SIZE + c;
          if (currentGrid[i] !== 0) {
            if (i !== emptySpot) {
              currentGrid[emptySpot] = currentGrid[i];
              currentGrid[i] = 0;
            }
            emptySpot -= GRID_SIZE;
          }
        }
        // Fill from top
        for (let r = (emptySpot / GRID_SIZE); r >= 0; r--) {
          const i = Math.floor(r) * GRID_SIZE + c;
          if (currentGrid[i] === 0) {
            currentGrid[i] = Math.floor(Math.random() * CANDY_TYPES) + 1;
          }
        }
      }
      
      setGrid([...currentGrid]);
      setScore(s => s + matchIndices.length * 10);
      await new Promise(r => setTimeout(r, 300));
      await resolve();
    };

    await resolve();
    setIsProcessing(false);
  }, [grid, checkMatches]);

  const swap = useCallback(async (idx1, idx2) => {
    if (moves <= 0 || isProcessing) return;

    const newGrid = [...grid];
    [newGrid[idx1], newGrid[idx2]] = [newGrid[idx2], newGrid[idx1]];
    
    const matches = checkMatches(newGrid);
    if (matches.length > 0) {
      setGrid(newGrid);
      setMoves(m => m - 1);
      // Wait for state to update then process
      setTimeout(processBoard, 100);
    } else {
      // Revert swap visual feedback could be added here
    }
  }, [grid, moves, isProcessing, checkMatches, processBoard]);

  return { grid, score, moves, isProcessing, swap, reset: initGrid };
};
