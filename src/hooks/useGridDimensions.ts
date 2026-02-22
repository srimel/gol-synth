import { useState, useEffect } from 'react';

export const CELL_SIZE = 16;

export function useGridDimensions(cellSize: number): { cols: number; rows: number } {
  const [dims, setDims] = useState(() => ({
    cols: Math.floor(window.innerWidth / cellSize),
    rows: Math.floor(window.innerHeight / cellSize),
  }));

  useEffect(() => {
    const handleResize = () => {
      setDims({
        cols: Math.floor(window.innerWidth / cellSize),
        rows: Math.floor(window.innerHeight / cellSize),
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [cellSize]);

  return dims;
}
