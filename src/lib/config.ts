/**
 * Configuration constants for EmberDocs
 * Can be overridden via environment variables
 */

/**
 * Directory path where documentation markdown files are stored on disk
 * Default: 'docs/examples'
 * Override: Set EMBERDOCS_CONTENT_DIR environment variable
 */
export const EMBERDOCS_CONTENT_DIR = process.env.EMBERDOCS_CONTENT_DIR || 'docs/examples';

/**
 * URL route prefix where documentation pages are served
 * Default: '/docs'
 * Override: Set EMBERDOCS_BASE_ROUTE environment variable
 */
export const EMBERDOCS_BASE_ROUTE = process.env.EMBERDOCS_BASE_ROUTE || '/docs';

/**
 * Whether to show the marketing landing page on the root route
 * Default: false (root route redirects to documentation index)
 * Set to 'true' to show the EmberDocs framework marketing landing page
 */
export const EMBERDOCS_SHOW_LANDING = process.env.EMBERDOCS_SHOW_LANDING === 'true';

/**
 * Default author name for documents
 * Used when a document's frontmatter doesn't specify an author
 * Default: undefined (no default author)
 * Override: Set EMBERDOCS_DEFAULT_AUTHOR environment variable
 */
export const EMBERDOCS_DEFAULT_AUTHOR = process.env.EMBERDOCS_DEFAULT_AUTHOR;

/**
 * Company or organization name
 * Used in headers, metadata, and throughout the documentation site
 * Default: undefined
 * Override: Set EMBERDOCS_COMPANY_NAME environment variable
 */
export const EMBERDOCS_COMPANY_NAME = process.env.EMBERDOCS_COMPANY_NAME;

/**
 * Product name
 * Used in headers, metadata, and page titles
 * Default: 'EmberDocs'
 * Override: Set EMBERDOCS_PRODUCT_NAME environment variable
 */
export const EMBERDOCS_PRODUCT_NAME = process.env.EMBERDOCS_PRODUCT_NAME || 'EmberDocs';

/**
 * Primary URL for the company/product
 * Used in links, metadata, and footer
 * Default: undefined
 * Override: Set EMBERDOCS_PRIMARY_URL environment variable
 */
export const EMBERDOCS_PRIMARY_URL = process.env.EMBERDOCS_PRIMARY_URL;

/**
 * Path to custom logo image (relative to /public directory)
 * Supported formats: PNG, SVG, JPG
 * Default: undefined (uses default gradient logo mark)
 * Override: Set EMBERDOCS_LOGO_PATH environment variable
 * Example: /logos/my-logo.png
 */
export const EMBERDOCS_LOGO_PATH = process.env.EMBERDOCS_LOGO_PATH;

/**
 * Header navigation links as JSON object
 * Format: {"Label": "URL", "Another Label": "Another URL"}
 * Default: undefined (uses default links)
 * Override: Set EMBERDOCS_HEADER_LINKS environment variable
 * Example: {"Docs": "/docs", "Features": "/#features", "GitHub": "https://github.com/yourorg"}
 * 
 * @returns Parsed header links object, or undefined if not set or invalid
 * @example
 * // Valid input:
 * // EMBERDOCS_HEADER_LINKS={"Docs": "/docs", "GitHub": "https://github.com/org"}
 * // Returns: { "Docs": "/docs", "GitHub": "https://github.com/org" }
 * 
 * // Invalid input (logs warning):
 * // EMBERDOCS_HEADER_LINKS=invalid json
 * // Returns: undefined
 */
export function getHeaderLinks(): Record<string, string> | undefined {
  const linksStr = process.env.EMBERDOCS_HEADER_LINKS;
  if (!linksStr || linksStr.trim() === '') return undefined;
  try {
    const parsed = JSON.parse(linksStr);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      console.warn('Invalid EMBERDOCS_HEADER_LINKS format. Expected JSON object.');
      return undefined;
    }
    return parsed;
  } catch {
    console.warn('Invalid EMBERDOCS_HEADER_LINKS format. Expected JSON object.');
    return undefined;
  }
}

/**
 * Footer text content (e.g., copyright notice)
 * Default: undefined
 * Override: Set EMBERDOCS_FOOTER_TEXT environment variable
 * Example: "Your Company © 2025"
 */
export const EMBERDOCS_FOOTER_TEXT = process.env.EMBERDOCS_FOOTER_TEXT;

/**
 * Footer links as JSON object
 * Format: {"Label": "URL", "Another Label": "Another URL"}
 * Default: undefined
 * Override: Set EMBERDOCS_FOOTER_LINKS environment variable
 * Example: {"Privacy": "/privacy", "Terms": "/terms", "Contact": "/contact"}
 * 
 * @returns Parsed footer links object, or undefined if not set or invalid
 * @example
 * // Valid input:
 * // EMBERDOCS_FOOTER_LINKS={"Privacy": "/privacy", "Terms": "/terms"}
 * // Returns: { "Privacy": "/privacy", "Terms": "/terms" }
 * 
 * // Invalid input (logs warning):
 * // EMBERDOCS_FOOTER_LINKS=invalid json
 * // Returns: undefined
 */
export function getFooterLinks(): Record<string, string> | undefined {
  const linksStr = process.env.EMBERDOCS_FOOTER_LINKS;
  if (!linksStr || linksStr.trim() === '') return undefined;
  try {
    const parsed = JSON.parse(linksStr);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      console.warn('Invalid EMBERDOCS_FOOTER_LINKS format. Expected JSON object.');
      return undefined;
    }
    return parsed;
  } catch {
    console.warn('Invalid EMBERDOCS_FOOTER_LINKS format. Expected JSON object.');
    return undefined;
  }
}

/**
 * Theme selection for the entire site (landing page and documentation)
 * Default: 'dark' (current default theme)
 * Override: Set EMBERDOCS_THEME environment variable
 * Options: 'dark', 'light', 'monochrome'
 * 
 * The theme applies to both the marketing landing page and all documentation pages.
 * When set, the theme is applied via the `data-theme` attribute on the `<html>` element.
 */
export const EMBERDOCS_THEME = (process.env.EMBERDOCS_THEME || 'dark') as 'dark' | 'light' | 'monochrome';

