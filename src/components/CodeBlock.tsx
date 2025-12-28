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
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  const copyCode = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Ensure the document is focused before attempting to copy
    // This prevents "Document is not focused" errors
    if (document.hasFocus()) {
      try {
        await navigator.clipboard.writeText(code);
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2000);
        return;
      } catch (err) {
        // Fall through to fallback
        console.warn('Clipboard API failed, trying fallback:', err);
      }
    }
    
    // Fallback: use a temporary textarea (works in more browsers and when document isn't focused)
    try {
      const textArea = document.createElement('textarea');
      textArea.value = code;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      textArea.style.left = '-999999px';
      textArea.style.top = '0';
      textArea.setAttribute('readonly', ''); // Prevent keyboard on mobile
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      // Try execCommand first
      const success = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (success) {
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2000);
      } else {
        setCopyState('failed');
        setTimeout(() => setCopyState('idle'), 2000);
      }
    } catch (fallbackErr) {
      console.error('Copy failed:', fallbackErr);
      setCopyState('failed');
      setTimeout(() => setCopyState('idle'), 2000);
    }
  };

  const getButtonText = () => {
    switch (copyState) {
      case 'copied': return 'Copied!';
      case 'failed': return 'Failed';
      default: return 'Copy';
    }
  };

  return (
    <div className="my-6 rounded-[8px] overflow-hidden border border-[var(--border)] bg-[var(--code-bg)] relative">
      <div className="flex items-center justify-between bg-[rgba(0,0,0,0.2)] border-b border-[var(--border)]" style={{ padding: '12px 16px' }}>
        <span className="text-xs font-code text-[var(--text-tertiary)]">{language}</span>
        <button
          type="button"
          onClick={copyCode}
          className={`text-xs rounded border bg-transparent transition-all cursor-pointer relative z-10 ${
            copyState === 'copied' 
              ? 'border-green-500 text-green-500' 
              : copyState === 'failed'
              ? 'border-red-500 text-red-500'
              : 'border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]'
          }`}
          style={{ padding: '4px 12px' }}
          aria-label="Copy code to clipboard"
        >
          {getButtonText()}
        </button>
      </div>
      <pre 
        className="overflow-x-auto m-0 font-code text-sm" 
        style={{ padding: '16px', lineHeight: '1.6' }}
        suppressHydrationWarning
      >
        <code ref={codeRef} className={`language-${language}`} suppressHydrationWarning>
          {code}
        </code>
      </pre>
    </div>
  );
}
