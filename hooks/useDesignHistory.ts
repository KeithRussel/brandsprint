import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { DesignSystem } from '@/types/design-system';

const MAX_SAVED_DESIGNS = 10; // Free tier limit

export interface SavedDesign extends DesignSystem {
  id: string;
  savedName: string;
  savedAt: string;
}

/**
 * Hook for managing design system history
 * Stores up to 10 saved designs in localStorage
 */
export function useDesignHistory() {
  const [savedDesigns, setSavedDesigns] = useLocalStorage<SavedDesign[]>('brandsprint-design-history', []);

  const saveDesign = useCallback((design: DesignSystem, customName?: string) => {
    const id = design.id || generateId();
    const savedAt = new Date().toISOString();
    const savedName = customName || design.projectTitle;

    const savedDesign: SavedDesign = {
      ...design,
      id,
      savedName,
      savedAt,
    };

    setSavedDesigns((prev) => {
      // Check if already exists
      const existingIndex = prev.findIndex(d => d.id === id);

      if (existingIndex >= 0) {
        // Update existing
        const updated = [...prev];
        updated[existingIndex] = savedDesign;
        return updated;
      } else {
        // Add new, limit to MAX_SAVED_DESIGNS
        const updated = [savedDesign, ...prev];
        return updated.slice(0, MAX_SAVED_DESIGNS);
      }
    });

    return savedDesign;
  }, [setSavedDesigns]);

  const deleteDesign = useCallback((id: string) => {
    setSavedDesigns((prev) => prev.filter(d => d.id !== id));
  }, [setSavedDesigns]);

  const loadDesign = useCallback((id: string): SavedDesign | null => {
    return savedDesigns.find(d => d.id === id) || null;
  }, [savedDesigns]);

  const clearHistory = useCallback(() => {
    setSavedDesigns([]);
  }, [setSavedDesigns]);

  const duplicateDesign = useCallback((id: string, newName?: string) => {
    const design = loadDesign(id);
    if (!design) return null;

    const newDesign = {
      ...design,
      id: undefined, // Will generate new ID
      savedName: newName || `${design.savedName} (Copy)`,
    };

    return saveDesign(newDesign, newDesign.savedName);
  }, [loadDesign, saveDesign]);

  return {
    savedDesigns,
    saveDesign,
    deleteDesign,
    loadDesign,
    clearHistory,
    duplicateDesign,
    maxDesigns: MAX_SAVED_DESIGNS,
    remainingSlots: Math.max(0, MAX_SAVED_DESIGNS - savedDesigns.length),
  };
}

function generateId(): string {
  return `design_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}
