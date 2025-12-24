'use client';

import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language: string;
  highlightedHtml?: string;
}

export function CodeBlock({ code, language, highlightedHtml }: CodeBlockProps): JSX.Element {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-6 rounded-lg overflow-hidden border border-[var(--border)]">
      <div className="flex items-center justify-between px-4 py-2 bg-[var(--surface)] border-b border-[var(--border)]">
        <span className="text-xs font-mono text-[var(--muted)]">{language}</span>
        <button
          onClick={copyCode}
          className="text-xs px-3 py-1 rounded hover:bg-[var(--bg)] transition-colors"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 bg-[var(--bg)] m-0">
        <code className={`language-${language}`}>
          {highlightedHtml ? (
            <div dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
          ) : (
            code
          )}
        </code>
      </pre>
    </div>
  );
}
