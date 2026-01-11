'use client';

import { X, Copy, Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useClipboard } from '@/hooks/useClipboard';

interface ExportPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  language: 'json' | 'css' | 'javascript' | 'scss';
}

export default function ExportPreviewModal({
  isOpen,
  onClose,
  title,
  content,
  language,
}: ExportPreviewModalProps) {
  const { copied, copy } = useClipboard({ timeout: 2000 });
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    copy(content);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div
        ref={modalRef}
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-slide-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <p className="text-sm text-gray-500 mt-1">Preview and copy the generated code</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              aria-label="Copy code to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="relative">
            <pre className="bg-gray-900 text-gray-100 rounded-lg p-6 overflow-x-auto">
              <code className={`language-${language} text-sm leading-relaxed`}>
                {highlightSyntax(content, language)}
              </code>
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <p className="text-xs text-gray-500 text-center">
            Press <kbd className="px-2 py-1 bg-white border border-gray-300 rounded text-gray-700 font-mono">ESC</kbd> to close
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Simple syntax highlighter for JSON, CSS, SCSS, and JavaScript
 */
function highlightSyntax(code: string, language: 'json' | 'css' | 'javascript' | 'scss'): React.ReactNode {
  if (language === 'json') {
    return highlightJSON(code);
  } else if (language === 'css' || language === 'scss') {
    return highlightCSS(code);
  } else if (language === 'javascript') {
    return highlightJavaScript(code);
  }
  return code;
}

function highlightJSON(code: string): React.ReactNode {
  const lines = code.split('\n');
  return lines.map((line, i) => {
    let highlighted = line;

    // Property names (keys)
    highlighted = highlighted.replace(
      /"([^"]+)":/g,
      '<span class="text-blue-400">"$1"</span>:'
    );

    // String values
    highlighted = highlighted.replace(
      /: "([^"]*)"/g,
      ': <span class="text-green-400">"$1"</span>'
    );

    // Numbers
    highlighted = highlighted.replace(
      /: (\d+\.?\d*)/g,
      ': <span class="text-yellow-400">$1</span>'
    );

    // Booleans and null
    highlighted = highlighted.replace(
      /: (true|false|null)/g,
      ': <span class="text-purple-400">$1</span>'
    );

    return (
      <div key={i} dangerouslySetInnerHTML={{ __html: highlighted }} />
    );
  });
}

function highlightCSS(code: string): React.ReactNode {
  const lines = code.split('\n');
  return lines.map((line, i) => {
    let highlighted = line;

    // Comments (both /* */ and //)
    highlighted = highlighted.replace(
      /(\/\/.*$|\/\*.*?\*\/)/g,
      '<span class="text-gray-500">$1</span>'
    );

    // SCSS variables ($variable)
    highlighted = highlighted.replace(
      /(\$[\w-]+)/g,
      '<span class="text-purple-400">$1</span>'
    );

    // Selectors
    highlighted = highlighted.replace(
      /^([^{:]+)({|$)/g,
      '<span class="text-yellow-400">$1</span>$2'
    );

    // Properties (CSS custom properties and regular properties)
    highlighted = highlighted.replace(
      /(--?[\w-]+):/g,
      '<span class="text-blue-400">$1</span>:'
    );

    // Values (colors, units)
    highlighted = highlighted.replace(
      /: ([^;]+);/g,
      ': <span class="text-green-400">$1</span>;'
    );

    return (
      <div key={i} dangerouslySetInnerHTML={{ __html: highlighted }} />
    );
  });
}

function highlightJavaScript(code: string): React.ReactNode {
  const lines = code.split('\n');
  return lines.map((line, i) => {
    let highlighted = line;

    // Comments
    highlighted = highlighted.replace(
      /(\/\/.*$)/g,
      '<span class="text-gray-500">$1</span>'
    );

    // Keywords
    highlighted = highlighted.replace(
      /\b(module|exports|const|let|var|function|return|if|else|for|while|extends|theme|colors|fontFamily|borderRadius|spacing)\b/g,
      '<span class="text-purple-400">$1</span>'
    );

    // Strings
    highlighted = highlighted.replace(
      /'([^']*)'/g,
      '<span class="text-green-400">\'$1\'</span>'
    );
    highlighted = highlighted.replace(
      /"([^"]*)"/g,
      '<span class="text-green-400">"$1"</span>'
    );

    // Property names
    highlighted = highlighted.replace(
      /(\w+):/g,
      '<span class="text-blue-400">$1</span>:'
    );

    return (
      <div key={i} dangerouslySetInnerHTML={{ __html: highlighted }} />
    );
  });
}
