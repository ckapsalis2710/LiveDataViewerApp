// AI advice sought on: batch processing with setInterval for high-frequency data
import { useState, useRef, useEffect, useCallback } from 'react';

const BATCH_INTERVAL_MS = 100;
const MAX_ROWS = 300;

export function useDataBuffer() {
  const [rows, setRows] = useState([]);
  const bufferRef = useRef([]);
  const [isPaused, setIsPaused] = useState(false);

  const addData = useCallback((data) => {
    if (!isPaused) {
      bufferRef.current.push(data);
    }
  }, [isPaused]);

  const clearRows = useCallback(() => {
    setRows([]);
    bufferRef.current = [];
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (bufferRef.current.length === 0) return;
      
      const batch = [...bufferRef.current];
      bufferRef.current = [];
      
      setRows(prev => {
        const newRows = [...prev, ...batch];
        if (newRows.length > MAX_ROWS) {
          return newRows.slice(-MAX_ROWS);
        }
        return newRows;
      });
    }, BATCH_INTERVAL_MS);
    
    return () => clearInterval(interval);
  }, []);

  return { rows, addData, clearRows, togglePause, isPaused };
}