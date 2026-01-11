'use client';

import { useState } from 'react';
import { Undo2, Redo2, History, Clock, Palette, Sparkles, Wand2 } from 'lucide-react';
import type { HistoryState } from '@/hooks/useIterationHistory';

interface IterationHistoryProps {
  history: HistoryState[];
  currentIndex: number;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onJumpToState: (index: number) => void;
}

const changeTypeIcons = {
  'generate': Sparkles,
  'color-change': Palette,
  'color-refine': Wand2,
  'variant': Palette,
  'manual': Clock,
};

const changeTypeColors = {
  'generate': 'text-purple-600 bg-purple-100',
  'color-change': 'text-blue-600 bg-blue-100',
  'color-refine': 'text-indigo-600 bg-indigo-100',
  'variant': 'text-pink-600 bg-pink-100',
  'manual': 'text-gray-600 bg-gray-100',
};

function formatTimestamp(timestamp: number, currentIndex: number, index: number): string {
  if (index === currentIndex) return 'Current';

  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (seconds < 60) return `${seconds}s ago`;
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return new Date(timestamp).toLocaleDateString();
}

export default function IterationHistory({
  history,
  currentIndex,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onJumpToState,
}: IterationHistoryProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (history.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Compact Controls */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Iteration History</h3>
          <span className="text-sm text-gray-500">
            ({currentIndex + 1}/{history.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Undo Button */}
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-2 rounded-lg transition-all ${
              canUndo
                ? 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title="Undo (Ctrl+Z)"
            aria-label="Undo last change"
          >
            <Undo2 className="w-5 h-5" />
          </button>

          {/* Redo Button */}
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-2 rounded-lg transition-all ${
              canRedo
                ? 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title="Redo (Ctrl+Y)"
            aria-label="Redo last change"
          >
            <Redo2 className="w-5 h-5" />
          </button>

          {/* Timeline Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isExpanded ? 'Hide Timeline' : 'Show Timeline'}
          </button>
        </div>
      </div>

      {/* Expanded Timeline */}
      {isExpanded && (
        <div className="p-4 bg-gray-50 max-h-96 overflow-y-auto">
          <div className="space-y-2">
            {history.map((state, index) => {
              const Icon = changeTypeIcons[state.changeType];
              const isCurrent = index === currentIndex;
              const isPast = index < currentIndex;
              const isFuture = index > currentIndex;

              return (
                <button
                  key={`${state.timestamp}-${index}`}
                  onClick={() => onJumpToState(index)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all ${
                    isCurrent
                      ? 'bg-indigo-100 border-2 border-indigo-400 shadow-sm'
                      : isPast
                      ? 'bg-white border border-gray-200 hover:bg-gray-50'
                      : 'bg-gray-100 border border-gray-300 opacity-50 hover:opacity-75'
                  }`}
                >
                  {/* Icon */}
                  <div className={`p-2 rounded-lg ${changeTypeColors[state.changeType]}`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className={`font-medium text-sm ${
                        isCurrent ? 'text-indigo-900' : 'text-gray-900'
                      }`}>
                        {state.description}
                      </p>
                      {isCurrent && (
                        <span className="px-2 py-0.5 bg-indigo-600 text-white text-xs rounded-full font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {formatTimestamp(state.timestamp, currentIndex, index)}
                    </div>
                  </div>

                  {/* Indicator Line */}
                  {index < history.length - 1 && (
                    <div className={`absolute left-[26px] top-[52px] w-0.5 h-8 ${
                      index < currentIndex ? 'bg-indigo-300' : 'bg-gray-300'
                    }`} style={{ marginLeft: '14px' }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* History Info */}
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>💡 Tip:</strong> Use <kbd className="px-2 py-0.5 bg-white rounded text-xs font-mono">Ctrl+Z</kbd> to undo and{' '}
              <kbd className="px-2 py-0.5 bg-white rounded text-xs font-mono">Ctrl+Y</kbd> or{' '}
              <kbd className="px-2 py-0.5 bg-white rounded text-xs font-mono">Ctrl+Shift+Z</kbd> to redo changes.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
