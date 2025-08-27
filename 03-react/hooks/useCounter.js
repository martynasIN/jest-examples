import { useState, useCallback } from 'react';

/**
 * Custom hook skaičiuokliui
 * @param {number} initialValue - Pradinė reikšmė
 * @returns {Object} Hook reikšmės ir funkcijos
 */
export const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);
  const [history, setHistory] = useState([initialValue]);

  const increment = useCallback(() => {
    setCount(prevCount => {
      const newCount = prevCount + 1;
      setHistory(prevHistory => [...prevHistory, newCount]);
      return newCount;
    });
  }, []);

  const decrement = useCallback(() => {
    setCount(prevCount => {
      const newCount = prevCount - 1;
      setHistory(prevHistory => [...prevHistory, newCount]);
      return newCount;
    });
  }, []);

  const reset = useCallback(() => {
    setCount(initialValue);
    setHistory([initialValue]);
  }, [initialValue]);

  const setValue = useCallback((value) => {
    if (typeof value === 'number') {
      setCount(value);
      setHistory(prevHistory => [...prevHistory, value]);
    }
  }, []);

  const getHistory = useCallback(() => {
    return [...history];
  }, [history]);

  const clearHistory = useCallback(() => {
    setHistory([count]);
  }, [count]);

  const getAverage = useCallback(() => {
    if (history.length === 0) return 0;
    const sum = history.reduce((acc, val) => acc + val, 0);
    return sum / history.length;
  }, [history]);

  const getMax = useCallback(() => {
    if (history.length === 0) return 0;
    return Math.max(...history);
  }, [history]);

  const getMin = useCallback(() => {
    if (history.length === 0) return 0;
    return Math.min(...history);
  }, [history]);

  return {
    count,
    increment,
    decrement,
    reset,
    setValue,
    getHistory,
    clearHistory,
    getAverage,
    getMax,
    getMin,
    historyLength: history.length
  };
};
