'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeViewerProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
}

export default function CodeViewer({ code, language = 'tsx', showLineNumbers = true }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="relative group">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 rounded-t-lg border-b border-gray-700">
        <span className="text-xs font-mono text-gray-400 uppercase">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1 text-xs font-medium text-gray-300 hover:text-white bg-gray-700 hover:bg-gray-600 rounded transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code Block */}
      <div className="bg-gray-900 rounded-b-lg overflow-x-auto">
        <pre className="p-4 text-sm leading-relaxed">
          <code className="font-mono text-gray-300">
            {showLineNumbers ? (
              <table className="w-full border-collapse">
                <tbody>
                  {lines.map((line, index) => (
                    <tr key={index}>
                      <td className="pr-4 text-right text-gray-600 select-none w-12">
                        {index + 1}
                      </td>
                      <td className="text-gray-300">
                        <SyntaxHighlight line={line} language={language} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              lines.map((line, index) => (
                <div key={index}>
                  <SyntaxHighlight line={line} language={language} />
                </div>
              ))
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}

interface SyntaxHighlightProps {
  line: string;
  language: string;
}

function SyntaxHighlight({ line, language }: SyntaxHighlightProps) {
  // Simple syntax highlighting
  const highlightedLine = line
    // Keywords (blue)
    .replace(
      /\b(const|let|var|function|return|if|else|for|while|import|export|from|class|extends|interface|type|async|await|try|catch|throw|new|this|super|static|public|private|protected|readonly)\b/g,
      '<span class="text-blue-400">$1</span>'
    )
    // Strings (green)
    .replace(
      /(['"`])(.*?)\1/g,
      '<span class="text-green-400">$1$2$1</span>'
    )
    // Comments (gray)
    .replace(
      /(\/\/.*$|\/\*[\s\S]*?\*\/)/g,
      '<span class="text-gray-500">$1</span>'
    )
    // Numbers (orange)
    .replace(
      /\b(\d+)\b/g,
      '<span class="text-orange-400">$1</span>'
    )
    // JSX tags (pink)
    .replace(
      /(&lt;\/?)([a-zA-Z][a-zA-Z0-9]*)/g,
      '$1<span class="text-pink-400">$2</span>'
    )
    // Functions (yellow)
    .replace(
      /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g,
      '<span class="text-yellow-400">$1</span>('
    );

  return <span dangerouslySetInnerHTML={{ __html: highlightedLine || '&nbsp;' }} />;
}
