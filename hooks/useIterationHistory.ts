import { useCallback, useRef, useState } from 'react';
import type { DesignSystem } from '@/types/design-system';

const MAX_HISTORY_SIZE = 50; // Keep last 50 iterations

export interface HistoryState {
  designSystem: DesignSystem;
  timestamp: number;
  changeType: 'generate' | 'color-change' | 'color-refine' | 'variant' | 'manual';
  description: string;
}

/**
 * Hook for managing iteration history within a single design session
 * Provides undo/redo functionality for design changes
 */
export function useIterationHistory() {
  const [history, setHistory] = useState<HistoryState[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const isNavigatingRef = useRef(false);

  /**
   * Add a new state to history
   */
  const pushState = useCallback((
    designSystem: DesignSystem,
    changeType: HistoryState['changeType'],
    description: string
  ) => {
    // Don't add to history if we're navigating (undo/redo)
    if (isNavigatingRef.current) {
      isNavigatingRef.current = false;
      return;
    }

    setHistory((prev) => {
      // Remove any future states if we're not at the end
      const newHistory = currentIndex < prev.length - 1
        ? prev.slice(0, currentIndex + 1)
        : prev;

      // Add new state
      const newState: HistoryState = {
        designSystem: JSON.parse(JSON.stringify(designSystem)), // Deep clone
        timestamp: Date.now(),
        changeType,
        description,
      };

      const updated = [...newHistory, newState];

      // Limit history size
      if (updated.length > MAX_HISTORY_SIZE) {
        return updated.slice(-MAX_HISTORY_SIZE);
      }

      return updated;
    });

    setCurrentIndex((prev) => {
      const newLength = currentIndex < history.length - 1
        ? currentIndex + 2
        : history.length + 1;
      return Math.min(newLength - 1, MAX_HISTORY_SIZE - 1);
    });
  }, [currentIndex, history.length]);

  /**
   * Undo to previous state
   */
  const undo = useCallback((): DesignSystem | null => {
    if (currentIndex > 0) {
      isNavigatingRef.current = true;
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      return history[newIndex].designSystem;
    }
    return null;
  }, [currentIndex, history]);

  /**
   * Redo to next state
   */
  const redo = useCallback((): DesignSystem | null => {
    if (currentIndex < history.length - 1) {
      isNavigatingRef.current = true;
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      return history[newIndex].designSystem;
    }
    return null;
  }, [currentIndex, history]);

  /**
   * Jump to specific history state
   */
  const jumpToState = useCallback((index: number): DesignSystem | null => {
    if (index >= 0 && index < history.length) {
      isNavigatingRef.current = true;
      setCurrentIndex(index);
      return history[index].designSystem;
    }
    return null;
  }, [history]);

  /**
   * Clear all history
   */
  const clearHistory = useCallback(() => {
    setHistory([]);
    setCurrentIndex(-1);
  }, []);

  /**
   * Get current state
   */
  const getCurrentState = useCallback((): HistoryState | null => {
    if (currentIndex >= 0 && currentIndex < history.length) {
      return history[currentIndex];
    }
    return null;
  }, [currentIndex, history]);

  return {
    history,
    currentIndex,
    canUndo: currentIndex > 0,
    canRedo: currentIndex < history.length - 1,
    pushState,
    undo,
    redo,
    jumpToState,
    clearHistory,
    getCurrentState,
  };
}
