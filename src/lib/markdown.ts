import { createHighlighter } from 'shiki';

let highlighter: any = null;

export async function highlightCode(code: string, lang: string): Promise<string> {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ['github-light', 'github-dark'],
      langs: ['typescript', 'javascript', 'bash', 'json', 'markdown', 'css', 'html', 'python', 'go', 'rust'],
    });
  }

  try {
    return highlighter.codeToHtml(code, {
      lang: lang || 'text',
      theme: 'github-light',
    });
  } catch (error) {
    // Fallback for unknown languages
    return '<pre><code>' + escapeHtml(code) + '</code></pre>';
  }
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
