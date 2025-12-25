'use client';

import { useState, useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markdown';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-yaml';

interface CodeBlockProps {
  code: string;
  language: string;
  highlightedHtml?: string;
}

export function CodeBlock({ code, language }: CodeBlockProps): JSX.Element {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-[8px] overflow-hidden border border-[var(--border)] bg-[var(--code-bg)]">
      <div className="flex items-center justify-between bg-[rgba(0,0,0,0.2)] border-b border-[var(--border)]" style={{ padding: '12px 16px' }}>
        <span className="text-xs font-code text-[var(--text-tertiary)]">{language}</span>
        <button
          onClick={copyCode}
          className="text-xs rounded border border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)] transition-all cursor-pointer"
          style={{ padding: '4px 12px' }}
          aria-label="Copy code to clipboard"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto m-0 font-code text-sm" style={{ padding: '16px', lineHeight: '1.6' }}>
        <code ref={codeRef} className={`language-${language}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
