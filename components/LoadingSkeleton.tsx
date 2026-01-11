import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export function LoadingSkeleton() {
  const [messageIndex, setMessageIndex] = useState(0);

  const loadingMessages = [
    'Analyzing your project title...',
    'Generating color harmonies...',
    'Selecting perfect font pairings...',
    'Crafting design personality...',
    'Creating component recommendations...',
    'Finalizing your design system...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Loading Message with Animation */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Creating Your Design System
          </h2>
          <p className="text-indigo-600 font-medium animate-pulse">
            {loadingMessages[messageIndex]}
          </p>
        </div>

        {/* Skeletons */}
        <div className="animate-pulse space-y-8">
          {/* Header Skeleton */}
          <div className="text-center space-y-4">
            <div className="h-12 w-3/4 mx-auto bg-gray-200 rounded-lg" />
            <div className="h-6 w-1/2 mx-auto bg-gray-200 rounded-lg" />
          </div>

        {/* Color System Skeleton */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="h-6 w-48 bg-gray-200 rounded-lg mb-6" />

          {/* Light Mode */}
          <div className="space-y-6 mb-8">
            <div className="h-5 w-32 bg-gray-200 rounded-lg" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 rounded-xl" />
              ))}
            </div>
          </div>

          {/* Dark Mode */}
          <div className="space-y-6">
            <div className="h-5 w-32 bg-gray-200 rounded-lg" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 rounded-xl" />
              ))}
            </div>
          </div>
        </div>

        {/* Font Pairing Skeleton */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="h-6 w-48 bg-gray-200 rounded-lg mb-6" />
          <div className="space-y-4">
            <div className="h-12 w-full bg-gray-200 rounded-lg" />
            <div className="h-8 w-full bg-gray-200 rounded-lg" />
            <div className="h-6 w-3/4 bg-gray-200 rounded-lg" />
          </div>
        </div>

        {/* Design Personality Skeleton */}
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="h-6 w-48 bg-gray-200 rounded-lg mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl" />
            ))}
          </div>
        </div>

          {/* Export Panel Skeleton */}
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <div className="h-6 w-48 bg-gray-200 rounded-lg mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FormLoadingState() {
  const [messageIndex, setMessageIndex] = useState(0);

  const loadingMessages = [
    'Preparing your design system...',
    'Analyzing project requirements...',
    'Gathering design inspiration...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-purple-100">
        <div className="flex items-center justify-center mb-6">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
        </div>
        <div className="text-center space-y-3">
          <h3 className="text-lg font-bold text-gray-900">Generating...</h3>
          <p className="text-sm text-indigo-600 font-medium animate-pulse">
            {loadingMessages[messageIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}
