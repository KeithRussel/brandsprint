'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { generateDesignSystem } from '@/services/design-generator';
import { generateVariant, type VariantTheme } from '@/utils/variantGenerator';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useDesignHistory } from '@/hooks/useDesignHistory';
import { useIterationHistory } from '@/hooks/useIterationHistory';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import ProjectForm from '@/components/ProjectForm';
import DesignSystemPreview from '@/components/DesignSystemPreview';
import SavedDesignsGrid from '@/components/SavedDesignsGrid';
import ComparisonView from '@/components/ComparisonView';
import VariantSelector from '@/components/VariantSelector';
import IterationHistory from '@/components/IterationHistory';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import KeyboardShortcutsModal from '@/components/KeyboardShortcutsModal';
import { History, Keyboard } from 'lucide-react';
import type { DesignSystem, GenerateDesignSystemInput } from '@/types/design-system';
import type { SavedDesign } from '@/hooks/useDesignHistory';

export default function HomePage() {
  const [savedDesignSystem, setSavedDesignSystem] = useLocalStorage<DesignSystem | null>('brandsprint-current-design', null);
  const [baseDesignSystem, setBaseDesignSystem] = useState<DesignSystem | null>(savedDesignSystem);
  const [designSystem, setDesignSystem] = useState<DesignSystem | null>(savedDesignSystem);
  const [currentVariant, setCurrentVariant] = useState<VariantTheme>('original');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [compareDesigns, setCompareDesigns] = useState<{ design1: SavedDesign; design2: SavedDesign } | null>(null);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { savedDesigns, saveDesign, deleteDesign, loadDesign, duplicateDesign, maxDesigns } = useDesignHistory();
  const {
    history: iterationHistory,
    currentIndex,
    canUndo,
    canRedo,
    pushState,
    undo,
    redo,
    jumpToState,
    clearHistory: clearIterationHistory,
  } = useIterationHistory();

  useEffect(() => {
    setMounted(true);
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleGenerate = useCallback((input: GenerateDesignSystemInput) => {
    setIsGenerating(true);
    clearIterationHistory(); // Clear history for new design
    timeoutRef.current = setTimeout(() => {
      const generated = generateDesignSystem(input);
      setBaseDesignSystem(generated);
      setDesignSystem(generated);
      setSavedDesignSystem(generated);
      setCurrentVariant('original');
      pushState(generated, 'generate', `Generated design for "${input.projectTitle}"`);
      setIsGenerating(false);
      timeoutRef.current = null;
    }, 800);
  }, [setSavedDesignSystem, clearIterationHistory, pushState]);

  const handleRegenerate = useCallback(() => {
    if (designSystem) {
      handleGenerate({
        projectTitle: designSystem.projectTitle,
        tagline: designSystem.tagline,
        appType: designSystem.appType,
      });
    }
  }, [designSystem, handleGenerate]);

  const handleColorChange = useCallback((mode: 'light' | 'dark', colorKey: string, newColor: string) => {
    if (designSystem) {
      const updatedDesignSystem = {
        ...designSystem,
        colorSystem: {
          ...designSystem.colorSystem,
          [mode]: {
            ...designSystem.colorSystem[mode],
            [colorKey]: newColor,
          },
        },
      };
      setDesignSystem(updatedDesignSystem);
      setSavedDesignSystem(updatedDesignSystem);
      pushState(updatedDesignSystem, 'color-change', `Changed ${colorKey} color in ${mode} mode`);
    }
  }, [designSystem, setSavedDesignSystem, pushState]);

  const handleColorSystemChange = useCallback((refinedColorSystem: { light: any; dark: any }) => {
    if (designSystem) {
      const updatedDesignSystem = {
        ...designSystem,
        colorSystem: refinedColorSystem,
      };
      setDesignSystem(updatedDesignSystem);
      setSavedDesignSystem(updatedDesignSystem);
      // Also update the base design system to preserve refinements when switching variants
      setBaseDesignSystem(updatedDesignSystem);
      pushState(updatedDesignSystem, 'color-refine', 'Refined color system');
    }
  }, [designSystem, setSavedDesignSystem, pushState]);

  const handleSaveDesign = useCallback(() => {
    if (designSystem) {
      saveDesign(designSystem);
    }
  }, [designSystem, saveDesign]);

  const handleLoadDesign = useCallback((id: string) => {
    const loaded = loadDesign(id);
    if (loaded) {
      clearIterationHistory(); // Clear history when loading a different design
      setBaseDesignSystem(loaded);
      setDesignSystem(loaded);
      setSavedDesignSystem(loaded);
      setCurrentVariant('original');
      setShowHistory(false);
      pushState(loaded, 'manual', `Loaded design "${loaded.projectTitle}"`);
    }
  }, [loadDesign, setSavedDesignSystem, clearIterationHistory, pushState]);

  const handleVariantChange = useCallback((variant: VariantTheme) => {
    if (baseDesignSystem) {
      const variantDesign = generateVariant(baseDesignSystem, variant);
      setDesignSystem(variantDesign);
      setCurrentVariant(variant);
      pushState(variantDesign, 'variant', `Switched to ${variant} variant`);
    }
  }, [baseDesignSystem, pushState]);

  const handleDeleteDesign = useCallback((id: string) => {
    deleteDesign(id);
  }, [deleteDesign]);

  const handleDuplicateDesign = useCallback((id: string) => {
    duplicateDesign(id);
  }, [duplicateDesign]);

  const handleCompare = useCallback((design1Id: string, design2Id: string) => {
    const design1 = loadDesign(design1Id);
    const design2 = loadDesign(design2Id);
    if (design1 && design2) {
      setCompareDesigns({ design1, design2 });
    }
  }, [loadDesign]);

  const handleCloseComparison = useCallback(() => {
    setCompareDesigns(null);
  }, []);

  const handleSwapComparison = useCallback(() => {
    if (compareDesigns) {
      setCompareDesigns({
        design1: compareDesigns.design2,
        design2: compareDesigns.design1,
      });
    }
  }, [compareDesigns]);

  const handleUndo = useCallback(() => {
    const previousState = undo();
    if (previousState) {
      setDesignSystem(previousState);
      setSavedDesignSystem(previousState);
      setBaseDesignSystem(previousState);
    }
  }, [undo, setSavedDesignSystem]);

  const handleRedo = useCallback(() => {
    const nextState = redo();
    if (nextState) {
      setDesignSystem(nextState);
      setSavedDesignSystem(nextState);
      setBaseDesignSystem(nextState);
    }
  }, [redo, setSavedDesignSystem]);

  const handleJumpToState = useCallback((index: number) => {
    const state = jumpToState(index);
    if (state) {
      setDesignSystem(state);
      setSavedDesignSystem(state);
      setBaseDesignSystem(state);
    }
  }, [jumpToState, setSavedDesignSystem]);

  const isCurrentDesignSaved = Boolean(designSystem?.id && savedDesigns.some(d => d.id === designSystem.id));

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'z',
      ctrl: true,
      callback: (e) => {
        if (designSystem && canUndo && !isGenerating) {
          e?.preventDefault();
          handleUndo();
        }
      },
      description: 'Undo last change',
    },
    {
      key: 'y',
      ctrl: true,
      callback: (e) => {
        if (designSystem && canRedo && !isGenerating) {
          e?.preventDefault();
          handleRedo();
        }
      },
      description: 'Redo last change',
    },
    {
      key: 'z',
      ctrl: true,
      shift: true,
      callback: (e) => {
        if (designSystem && canRedo && !isGenerating) {
          e?.preventDefault();
          handleRedo();
        }
      },
      description: 'Redo last change (Alt)',
    },
    {
      key: 'g',
      callback: () => {
        if (designSystem && !isGenerating) {
          handleRegenerate();
        }
      },
      description: 'Regenerate design system',
    },
    {
      key: 's',
      callback: () => {
        if (designSystem && !isCurrentDesignSaved && !isGenerating) {
          handleSaveDesign();
        }
      },
      description: 'Save design to history',
    },
    {
      key: 'n',
      callback: () => {
        if (designSystem && !isGenerating) {
          setDesignSystem(null);
          setSavedDesignSystem(null);
        }
      },
      description: 'Start new project',
    },
    {
      key: 'h',
      callback: () => {
        if (designSystem && savedDesigns.length > 0 && !isGenerating) {
          setShowHistory(!showHistory);
        }
      },
      description: 'Toggle history view',
    },
    {
      key: '?',
      shift: true,
      callback: () => {
        setShowShortcutsModal(true);
      },
      description: 'Show keyboard shortcuts',
    },
  ], !compareDesigns);

  if (isGenerating && !designSystem) {
    return <LoadingSkeleton />;
  }

  return (
    <>
      {compareDesigns && (
        <ComparisonView
          design1={compareDesigns.design1}
          design2={compareDesigns.design2}
          onClose={handleCloseComparison}
          onSwap={handleSwapComparison}
        />
      )}

      <KeyboardShortcutsModal
        isOpen={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
      />

      {/* Keyboard Shortcuts Help Button */}
      <button
        onClick={() => setShowShortcutsModal(true)}
        className="fixed bottom-6 right-6 p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all z-40 group"
        aria-label="Show keyboard shortcuts"
        title="Keyboard shortcuts (Shift + ?)"
      >
        <Keyboard className="w-5 h-5" />
        <span className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Shortcuts (Shift + ?)
        </span>
      </button>

      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {!designSystem ? (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h1 className="text-5xl font-bold text-gray-900 mb-4">
                  BrandSprint AI
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Instant font + color system generator based on your project title.
                  Get a complete design starter kit in seconds.
                </p>
              </div>
              <ProjectForm onGenerate={handleGenerate} isGenerating={isGenerating} />

              {mounted && savedDesigns.length > 0 && (
                <div className="mt-16">
                  <SavedDesignsGrid
                    designs={savedDesigns}
                    onLoad={handleLoadDesign}
                    onDelete={handleDeleteDesign}
                    onDuplicate={handleDuplicateDesign}
                    onCompare={handleCompare}
                    maxDesigns={maxDesigns}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    setDesignSystem(null);
                    setSavedDesignSystem(null);
                  }}
                  className="text-purple-600 hover:text-purple-700 font-medium inline-flex items-center gap-2"
                  aria-label="Start a new project"
                >
                  ← Start New Project
                </button>

                {mounted && savedDesigns.length > 0 && (
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    aria-label={showHistory ? 'Hide saved designs' : 'View saved designs'}
                  >
                    <History className="w-4 h-4" />
                    {showHistory ? 'Hide History' : `View History (${savedDesigns.length})`}
                  </button>
                )}
              </div>

              {showHistory ? (
                <SavedDesignsGrid
                  designs={savedDesigns}
                  onLoad={handleLoadDesign}
                  onDelete={handleDeleteDesign}
                  onDuplicate={handleDuplicateDesign}
                  onCompare={handleCompare}
                  maxDesigns={maxDesigns}
                />
              ) : (
                <>
                  {isGenerating ? (
                    <LoadingSkeleton />
                  ) : (
                    <>
                      {/* Iteration History Controls */}
                      {iterationHistory.length > 0 && (
                        <IterationHistory
                          history={iterationHistory}
                          currentIndex={currentIndex}
                          canUndo={canUndo}
                          canRedo={canRedo}
                          onUndo={handleUndo}
                          onRedo={handleRedo}
                          onJumpToState={handleJumpToState}
                        />
                      )}

                      <VariantSelector
                        currentVariant={currentVariant}
                        onVariantChange={handleVariantChange}
                      />
                      <DesignSystemPreview
                        designSystem={designSystem}
                        onRegenerate={handleRegenerate}
                        onColorChange={handleColorChange}
                        onColorSystemChange={handleColorSystemChange}
                        onSave={handleSaveDesign}
                        isSaved={isCurrentDesignSaved}
                      />
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}