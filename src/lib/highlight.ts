import { codeToHtml } from 'shiki';

export async function highlightCode(code: string, language: string): Promise<string> {
  try {
    const html = await codeToHtml(code, {
      lang: language || 'text',
      theme: 'github-dark',
    });
    return html;
  } catch (error) {
    // Fallback for unsupported languages
    console.warn(`Failed to highlight code for language: ${language}`, error);
    return `<pre><code>${escapeHtml(code)}</code></pre>`;
  }
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
