import { EMBERDOCS_THEME } from '@/lib/config';

interface CodeSnippetProps {
  theme?: 'dark' | 'light' | 'monochrome';
}

export function CodeSnippet({ theme }: CodeSnippetProps): JSX.Element {
  const currentTheme = theme || EMBERDOCS_THEME;

  // Monochrome theme: Black code preview
  if (currentTheme === 'monochrome') {
    return (
      <div className="code-preview">
        <div className="code-header">
          <div className="code-dot"></div>
          <div className="code-dot"></div>
          <div className="code-dot"></div>
        </div>
        <div className="code-content">
          <span className="code-line code-comment"># Create a new project</span>
          <span className="code-line code-command">$ git clone https://github.com/sturdy-barnacle/emberdocs.git</span>
          <span className="code-line"></span>
          <span className="code-line code-comment"># Start writing</span>
          <span className="code-line code-command">$ cd emberdocs && npm install</span>
          <span className="code-line"></span>
          <span className="code-line code-comment"># Done. Your docs are live.</span>
          <span className="code-line code-command">$ npm run dev</span>
        </div>
      </div>
    );
  }

  // Light theme: Simple code block
  if (currentTheme === 'light') {
    return (
      <div className="code-snippet">
        <div className="comment"># Clone, install, run - that&apos;s it</div>
        <div>
          <span className="command">git clone</span> https://github.com/sturdy-barnacle/emberdocs.git
        </div>
        <div>
          <span className="command">cd</span> emberdocs && <span className="command">npm install</span>
        </div>
        <div>
          <span className="command">npm run</span> dev
        </div>
      </div>
    );
  }

  // Dark theme: Terminal window
  return (
    <div className="terminal">
      <div className="terminal-header">
        <div className="terminal-dot dot-red"></div>
        <div className="terminal-dot dot-yellow"></div>
        <div className="terminal-dot dot-green"></div>
      </div>
      <div className="terminal-body">
        <div className="terminal-line">
          <span className="prompt">$</span>{' '}
          <span className="command">git clone</span> https://github.com/sturdy-barnacle/emberdocs.git
        </div>
        <div className="terminal-line output">Cloning into &apos;emberdocs&apos;...</div>
        <div className="terminal-line output">✓ Repository cloned</div>
        <div className="terminal-line"><br/></div>
        <div className="terminal-line">
          <span className="prompt">$</span>{' '}
          <span className="command">cd</span> emberdocs &&{' '}
          <span className="command">npm install</span>
        </div>
        <div className="terminal-line output">Installing dependencies...</div>
        <div className="terminal-line success">✓ Dependencies installed</div>
        <div className="terminal-line"><br/></div>
        <div className="terminal-line">
          <span className="prompt">$</span>{' '}
          <span className="command">npm run</span> dev
        </div>
        <div className="terminal-line output">Starting development server...</div>
        <div className="terminal-line success">✓ Server running at http://localhost:3000</div>
      </div>
    </div>
  );
}

